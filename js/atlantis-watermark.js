/* Atlantis official transparent media seal.
 * Non-interactive, responsive branding for photos, covers, galleries and video players.
 * No changes to sources, captions, lazy loading or native controls.
 */
;(function () {
  "use strict";
  if (window.__ATLANTIS_MEDIA_WATERMARK__) return;
  window.__ATLANTIS_MEDIA_WATERMARK__ = true;
  const scriptUrl = document.currentScript && document.currentScript.src;
  const logo = new URL("../assets/images/abu-dabbab-20261208/atlantis-watermark.webp", scriptUrl || new URL("/js/atlantis-watermark.js", location.href)).href;
  const itemSelector = 'img,video,iframe[src*="youtube"],iframe[src*="vimeo"],iframe[src*="stream"],iframe[src*="videodelivery"]';
  const bgSelector = '[style*="url("], [class*="hero"], [class*="banner"], [class*="cover"], [class*="photo"], [class*="image"], [class*="media"], [class*="thumb"], [class*="slide"], [class*="visual"], [class*="gallery"], [class*="card"], [class*="bg"]';
  const ui = '[data-atl-watermark-off],#atl-contact-network, .atl-shell, .atl-footer-shell, .brand, .atl-brand-seal, .site-logo, .logo, .leaflet-container, .mapboxgl-map';
  const badges = new Map();
  const permanentlyStamped = new Set(/* ATL_LEGACY_WM_PATHS */ ["assets/images/AbuDabab.jpeg","assets/images/AbuDabab1.jpeg","assets/images/AbuDabab10.jpeg","assets/images/AbuDabab11.jpeg","assets/images/AbuDabab12.jpeg","assets/images/AbuDabab13.jpeg","assets/images/AbuDabab14.jpeg","assets/images/AbuDabab15.jpeg","assets/images/AbuDabab16.jpeg","assets/images/AbuDabab2.jpeg","assets/images/AbuDabab3.jpeg","assets/images/AbuDabab4.jpeg","assets/images/AbuDabab5.jpeg","assets/images/AbuDabab6.jpeg","assets/images/AbuDabab7.jpeg","assets/images/AbuDabab8.jpeg","assets/images/AbuDabab9.jpeg","assets/images/Hula (10).jpeg","assets/images/Hula (11).jpeg","assets/images/Hula (12).jpeg","assets/images/Hula (13).jpeg","assets/images/Hula (14).jpeg","assets/images/Hula (15).jpeg","assets/images/Hula (16).jpeg","assets/images/Hula (17).jpeg","assets/images/Hula (18).jpeg","assets/images/Hula (19).jpeg","assets/images/Hula (2).jpeg","assets/images/Hula (21).jpeg","assets/images/Hula (3).jpeg","assets/images/Hula (4).jpeg","assets/images/Hula (5).jpeg","assets/images/Hula (6).jpeg","assets/images/Hula (7).jpeg","assets/images/Hula (8).jpeg","assets/images/Hula (9).jpeg","assets/images/Hula(2).jpeg","assets/images/Hula.jpeg","assets/images/IMG-20261117-WA0011.jpg","assets/images/IMG-20261117-WA0012.jpg","assets/images/IMG-20261117-WA0013(1).jpg","assets/images/IMG-20261117-WA0013.jpg","assets/images/IMG-20261117-WA0014.jpg","assets/images/IMG-20261117-WA0015(1).jpg","assets/images/IMG-20261117-WA0015.jpg","assets/images/IMG-20261117-WA0016.jpg","assets/images/IMG-20261117-WA0017(1).jpg","assets/images/IMG-20261117-WA0017.jpg","assets/images/IMG-20261117-WA0018.jpg","assets/images/Kitesurfing3.jpeg","assets/images/Kitesurfing4.jpeg","assets/images/atlantis-abu-dabbab-480-v1.webp","assets/images/atlantis-abu-dabbab-960-v1.webp","assets/images/atlantis-hula-480-v1.webp","assets/images/atlantis-hula-960-v1.webp","assets/videos/Abo Dabbab .mp4","assets/videos/AbuDabab17.mp4","assets/videos/AbuDabab18.mp4","assets/videos/AbuDabab19.mp4","assets/videos/Eden.mp4","assets/videos/Eden2.mp4","assets/videos/Eden3.mp4","assets/videos/Hula (2).mp4","assets/videos/Hula (3).mp4","assets/videos/Hula (4).mp4","assets/videos/Hula.mp4","assets/videos/Kitesurfing1.mp4","assets/videos/Kitesurfing2.mp4","assets/videos/Mahmeya1.mp4","assets/videos/Mahmeya2.mp4","assets/videos/Mahmeya3.mp4","assets/videos/Mahmeya4.mp4","assets/videos/Orange.mp4","assets/videos/orange-bay/13f4d064-d446-44e7-8ee4-6e960a34d10d.mp4"]);
  const style = document.createElement("style");
  style.textContent = '.atl-wm-badge{position:absolute!important;display:block!important;box-sizing:border-box!important;pointer-events:none!important;user-select:none!important;z-index:3!important;opacity:.65!important;background:transparent url("' + logo + '") center/contain no-repeat!important;filter:drop-shadow(0 1px 2px rgba(0,20,30,.65));margin:0!important;padding:0!important;border:0!important;transform:none!important;overflow:hidden!important}.atl-film-cover>.atl-wm-badge{z-index:1!important}.atl-wm-badge[hidden]{display:none!important}';
  document.head.appendChild(style);
  const pending = new Set();
  let frame = 0;
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(es => { for (const e of es) schedule(e.target); }) : null;
  function schedule(el) {
    if (el instanceof Element && !el.classList.contains("atl-wm-badge")) pending.add(el);
    if (!frame) frame = requestAnimationFrame(flush);
  }
  function addBranch(el) {
    if (!(el instanceof Element) || el.classList.contains("atl-wm-badge")) return;
    if (el.matches(itemSelector + "," + bgSelector)) schedule(el);
    el.querySelectorAll(itemSelector + "," + bgSelector).forEach(schedule);
  }
  function source(el) {
    if (el.tagName === "VIDEO") return el.currentSrc || el.getAttribute("src") || el.querySelector("source")?.getAttribute("src") || el.poster || "";
    return el.currentSrc || el.getAttribute("src") || el.getAttribute("data-src") || "";
  }
  function isUI(el, src) {
    if (el.closest(ui)) return true;
    let path = src;
    try { path = decodeURIComponent(new URL(src, document.baseURI).pathname); } catch (_) {}
    return /(?:^|[/_-])(?:logo|icon|favicon|flag|avatar|watermark|sprite)(?:[./_-]|$)|\/pwa\/|assistant-\d+\.png|\.svg$/i.test(path);
  }
  function embedded(src) {
    // These media sets already carry the actual Atlantis seal on their pixels.
    let pathname = ""; try { pathname = decodeURIComponent(new URL(src, document.baseURI).pathname).replace(/^\//, ""); } catch (_) {}
    if (permanentlyStamped.has(pathname)) return true;
    return /\/(?:cairo-20261208|paradise-20261208|abu-dabbab-20261208)\/|atlantis-(?:stories-ep01|red-sea-cinematic|red-sea-in-motion|egypt-beyond)/i.test(src);
  }
  function remove(el) {
    const b = badges.get(el);
    if (b) { b.remove(); badges.delete(el); }
  }
  function parentFor(el) {
    let p = el.parentElement;
    if (p?.tagName === "PICTURE") p = p.parentElement;
    return p;
  }
  function photoBackground(el, cs) {
    if (el.matches(itemSelector) || el.closest(ui) || el === document.body || el === document.documentElement) return false;
    // Only image backgrounds, not gradients, vector illustrations or interface decoration.
    function photo(v) { return /url\(/i.test(v) && !/\.(?:svg|ico)(?:["')?#]|$)|(?:logo|icon|flag|watermark|sprite)[._-]/i.test(v); }
    if (photo(cs.backgroundImage)) return true;
    if (!/hero|banner|cover|visual|photo|image|slide/i.test(el.className?.toString() || "")) return false;
    return ["::before", "::after"].some(p => {
      const st = getComputedStyle(el, p);
      return st.content !== "none" && photo(st.backgroundImage);
    });
  }
  function position(el) {
    if (!el.isConnected) { remove(el); return; }
    if (ro && !badges.has(el)) ro.observe(el);
    const rect = el.getBoundingClientRect();
    const media = el.matches(itemSelector), video = el.tagName === "VIDEO" || el.tagName === "IFRAME";
    const cs = getComputedStyle(el);
    const src = media ? source(el) : "";
    if (rect.width < 64 || rect.height < 54 || cs.visibility === "hidden" || cs.display === "none" || (media ? isUI(el, src) : !photoBackground(el, cs))) { remove(el); return; }
    if (media && el.tagName === "IMG" && !src) { remove(el); return; }
    // Retain existing burned-in branding when it is fully visible; restore it when a cover crop hides it.
    let left = rect.left, top = rect.top, w = rect.width, h = rect.height;
    const nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight;
    const crop = !!(nw && nh && cs.objectFit === "cover" && (1 - Math.min((nw / nh) / (w / h), (w / h) / (nw / nh))) / 2 > .095);
    if (media && embedded(src) && !crop && !(el.tagName === "IMG" && /atl-film-cover/.test(el.parentElement?.className || ""))) { remove(el); return; }
    if (media && /abu-dabbab-20261208\/(?:turtle-seagrass|turtle-facing-camera|turtle-surface)\.webp/.test(src) && el.parentElement?.matches('.at-media-grid button,.dabbab-gallery button') && document.querySelector('[data-atl-abu-watermark]')) { remove(el); return; }
    if (media && nw && nh && (cs.objectFit === "contain" || cs.objectFit === "scale-down")) {
      const ratio = Math.min(w / nw, h / nh, cs.objectFit === "scale-down" ? 1 : Infinity);
      const cw = nw * ratio, ch = nh * ratio;
      left += (w - cw) / 2; top += (h - ch) / 2; w = cw; h = ch;
    }
    // Prefer the actual media parent. Absolute positioning does not change card grids, captions or links.
    const host = media ? parentFor(el) : el;
    if (!host || !host.isConnected) { remove(el); return; }
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    let b = badges.get(el);
    if (!b || b.parentElement !== host) {
      if (b) b.remove();
      b = document.createElement("span");
      b.className = "atl-wm-badge";
      b.setAttribute("aria-hidden", "true");
      b.setAttribute("role", "presentation");
      badges.set(el, b);
      host.appendChild(b);
    }
    const hr = host.getBoundingClientRect();
    const sx = host.offsetWidth ? hr.width / host.offsetWidth : 1;
    const sy = host.offsetHeight ? hr.height / host.offsetHeight : 1;
    const size = Math.min(132, Math.max(27, Math.min(w,h) * .235));
    const pad = Math.max(4, Math.min(14, size * .09));
    const x = left + w - size - pad;
    const y = video ? top + pad : top + h - size - pad;
    const vals = {left:(x - hr.left) / (sx || 1) - host.clientLeft + host.scrollLeft,top:(y - hr.top) / (sy || 1) - host.clientTop + host.scrollTop,width:size/(sx || 1),height:size/(sy || 1)};
    for (const [k,v] of Object.entries(vals)) { const value = Math.round(v*10)/10 + "px"; if (b.style[k] !== value) b.style[k] = value; }
  }
  function flush() {
    frame = 0;
    const batch = Array.from(pending);
    pending.clear();
    for (const el of batch) { try { position(el); } catch (_) { /* An unavailable picture must not interrupt navigation. */ } }
    for (const [el,b] of badges) if (!el.isConnected || !b.isConnected) { remove(el); ro?.unobserve(el); }
  }
  function init() {
    addBranch(document.body);
    // Dynamic tour galleries, language changes, responsive pictures and lightboxes.
    new MutationObserver(records => {
      for (const r of records) {
        if (r.target instanceof Element && r.target.classList.contains("atl-wm-badge")) continue;
        if (r.type === "attributes") {
          schedule(r.target);
          if (r.attributeName !== "src" && r.attributeName !== "srcset" && r.attributeName !== "poster") r.target.querySelectorAll(itemSelector).forEach(schedule);
        } else {
          r.addedNodes.forEach(addBranch);
          if (r.removedNodes.length) schedule(r.target);
        }
      }
    }).observe(document.body, {subtree:true, childList:true, attributes:true, attributeFilter:["src","srcset","poster","class","style","hidden","open"]});
    for (const type of ["load","loadedmetadata","playing","transitionend"]) document.addEventListener(type,e => {if(e.target instanceof Element) schedule(e.target);}, true);
    window.addEventListener("resize",()=>addBranch(document.body),{passive:true});
    document.addEventListener("fullscreenchange",()=>addBranch(document.body));
    window.addEventListener("pageshow",()=>addBranch(document.body));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
})();
