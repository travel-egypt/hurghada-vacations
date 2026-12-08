"""Stamp older local Atlantis tour assets once, without touching licensed third-party originals.

Newer Cairo, Paradise, Abu Dabbab batches and produced Atlantis films already have
branding. Keep their pixels, original credits, and media geometry intact.
"""
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter
import argparse
import json
import hashlib
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
MARK = ROOT / "assets/images/abu-dabbab-20261208/atlantis-watermark.webp"
MANIFEST = ROOT / "data/atlantis-permanent-watermark.json"
SCRIPT = ROOT / "js/atlantis-watermark.js"

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def selected():
    images = ROOT / "assets/images"
    videos = ROOT / "assets/videos"
    # Directly hosted legacy tour photos and their optimized display derivatives.
    patterns = ["AbuDabab*.jpeg", "Hula*.jpeg", "IMG-20261117-WA*.jpg",
                "Kitesurfing*.jpeg", "atlantis-abu-dabbab-*-v1.webp",
                "atlantis-hula-*-v1.webp"]
    old_photos = {p for pattern in patterns for p in images.glob(pattern) if p.is_file()}
    # Legacy native tour clips (not the already watermarked cinematic films).
    patterns = ["Abo Dabbab .mp4", "AbuDabab*.mp4", "Eden*.mp4", "Hula*.mp4",
                "Kitesurfing*.mp4", "Mahmeya*.mp4", "Orange.mp4", "orange-bay/*.mp4"]
    old_videos = {p for pattern in patterns for p in videos.glob(pattern) if p.is_file()}
    return sorted(old_photos), sorted(old_videos)

def seal(width, height):
    size = max(30, round(min(width, height) * .22))
    logo = Image.open(MARK).convert("RGBA")
    logo.thumbnail((size,size), Image.Resampling.LANCZOS)
    alpha = logo.getchannel("A").point(lambda v: round(v * .76))
    logo.putalpha(alpha)
    # Soft, transparent shadow for readability on sand and underwater highlights.
    shadow = Image.new("RGBA", logo.size, (2,25,38,0))
    shadow.putalpha(alpha.filter(ImageFilter.GaussianBlur(max(1, size/110))).point(lambda v: round(v*.75)))
    return Image.alpha_composite(shadow,logo)

def photo(path):
    with Image.open(path) as raw:
        im = ImageOps.exif_transpose(raw).convert("RGBA")
        icc = raw.info.get("icc_profile")
    logo = seal(*im.size)
    inset = max(4, round(min(im.size)*.035))
    im.alpha_composite(logo, (im.width-logo.width-inset, im.height-logo.height-inset))
    kwargs = {"icc_profile":icc} if icc else {}
    with tempfile.TemporaryDirectory(dir=path.parent) as td:
        out = Path(td)/path.name
        if path.suffix.lower()==".webp":
            im.convert("RGB").save(out, "WEBP", quality=90, method=5, **kwargs)
        else:
            im.convert("RGB").save(out, "JPEG", quality=92, optimize=True, progressive=True, **kwargs)
        with Image.open(out) as check: assert check.size == im.size
        out.replace(path)

def metadata(path):
    args = ["ffprobe","-v","error","-select_streams","v:0","-show_streams","-show_format","-of","json",str(path)]
    return json.loads(subprocess.check_output(args))

def video(path):
    m = metadata(path); v=m["streams"][0]
    w,h = v["width"],v["height"]
    rotate=next((x.get("rotation",0) for x in v.get("side_data_list",[]) if "rotation" in x),0)
    if abs(int(rotate))%180==90: w,h=h,w
    logo=seal(w,h); inset=max(4,round(min(w,h)*.035))
    with tempfile.TemporaryDirectory(dir=path.parent) as td:
        logo_path=Path(td)/"watermark.png"; out=Path(td)/"branded.mp4"; logo.save(logo_path)
        cmd=["ffmpeg","-hide_banner","-loglevel","error","-y","-i",str(path),"-i",str(logo_path),
             "-filter_complex",f"[0:v][1:v]overlay=W-w-{inset}:H-h-{inset}:format=auto,format=yuv420p[v]",
             "-map","[v]","-map","0:a?","-map_metadata","0","-c:v","libx264","-preset","fast","-crf","22",
             "-threads","3","-c:a","copy","-movflags","+faststart",str(out)]
        subprocess.run(cmd,check=True)
        n=metadata(out); nv=n["streams"][0]
        assert (nv["width"],nv["height"]) == (w,h), (path,"dimensions")
        old_duration=float(m["format"]["duration"]); new_duration=float(n["format"]["duration"])
        assert abs(old_duration-new_duration)<max(.5,old_duration*.02),(path,"duration")
        assert out.stat().st_size<95*1024*1024,(path,"too large for GitHub")
        out.replace(path)

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument("--dry-run",action="store_true")
    ap.add_argument("--only",help="Limit processing to a single filename for local verification.")
    args=ap.parse_args()
    records=json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    images,videos=selected()
    print(f"Selected {len(images)} legacy photos and {len(videos)} legacy videos.")
    for paths,fn in [(images,photo),(videos,video)]:
        for p in paths:
            relative=p.relative_to(ROOT).as_posix()
            if args.only and p.name!=args.only: continue
            old=digest(p)
            if records.get(relative)==old: continue
            print(f"Watermark {relative}",flush=True)
            if args.dry_run: continue
            fn(p)
            records[relative]=digest(p)
    if args.dry_run or args.only: return
    MANIFEST.parent.mkdir(exist_ok=True)
    MANIFEST.write_text(json.dumps(records,sort_keys=True,indent=2)+"\n",encoding="utf-8")
    js=SCRIPT.read_text(encoding="utf-8")
    literal=json.dumps(sorted(records),ensure_ascii=False,separators=(",",":"))
    js,num=re.subn(r'/\* ATL_LEGACY_WM_PATHS \*/\s*\[[^\]]*\]', "/* ATL_LEGACY_WM_PATHS */ "+literal, js,count=1)
    if num!=1: raise RuntimeError("Watermark manifest integration marker missing")
    SCRIPT.write_text(js,encoding="utf-8")

if __name__=="__main__":main()
