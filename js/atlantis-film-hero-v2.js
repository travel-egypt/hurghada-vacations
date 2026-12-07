/* Atlantis native cinema — source assigned on explicit click only. */
(function(){
"use strict";
const hero=document.getElementById("atlantis-flagship-film");if(!hero||!hero.classList.contains("atl-film-hero"))return;
const trigger=hero.querySelector(".atl-film-trigger"),stage=hero.querySelector(".atl-film-stage"),mount=hero.querySelector(".atl-film-player"),close=hero.querySelector(".atl-film-close"),status=hero.querySelector(".atl-film-status"),header=document.querySelector("body>header"),copy=hero.querySelector(".hero-content");
const words={"en":{"kicker":"OUR OFFICIAL FILM","title":"Egypt — Beyond the Horizon","description":"Journey from Cairo and the Nile to the desert and Red Sea. Discover Egypt in three cinematic minutes.","runtime":"3:00 · Full HD · English subtitles","close":"Pause & return to cover","error":"Unable to play right now. Check your connection and try again.","resume":"Resume the film","play":"Play the film"},"ar":{"kicker":"فيلمنا الرسمي","title":"مصر — ما وراء الأفق","description":"رحلة من القاهرة والنيل إلى الصحراء والبحر الأحمر. اكتشف مصر في ثلاث دقائق سينمائية.","runtime":"٣:٠٠ · Full HD · ترجمة إنجليزية","close":"إيقاف مؤقت والعودة للغلاف","error":"تعذر تشغيل الفيلم الآن. تحقق من اتصال الإنترنت وحاول مرة أخرى.","resume":"استكمل الفيلم","play":"شاهد الفيلم"},"de":{"kicker":"UNSER OFFIZIELLER FILM","title":"Ägypten — jenseits des Horizonts","description":"Eine Reise von Kairo und dem Nil bis zur Wüste und zum Roten Meer. Entdecken Sie Ägypten in drei cineastischen Minuten.","runtime":"3:00 · Full HD · englische Untertitel","close":"Pausieren & zurück zum Titelbild","error":"Der Film kann gerade nicht abgespielt werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.","resume":"Film fortsetzen","play":"Film ansehen"},"ru":{"kicker":"НАШ ОФИЦИАЛЬНЫЙ ФИЛЬМ","title":"Египет — за горизонтом","description":"Путешествие от Каира и Нила до пустыни и Красного моря. Откройте Египет за три кинематографические минуты.","runtime":"3:00 · Full HD · английские субтитры","close":"Пауза и возврат к обложке","error":"Не удалось воспроизвести фильм. Проверьте подключение и попробуйте снова.","resume":"Продолжить фильм","play":"Смотреть фильм"},"fr":{"kicker":"NOTRE FILM OFFICIEL","title":"Égypte — au-delà de l’horizon","description":"Un voyage du Caire et du Nil au désert et à la mer Rouge. Découvrez l’Égypte en trois minutes de cinéma.","runtime":"3:00 · Full HD · sous-titres anglais","close":"Pause et retour à l’affiche","error":"Impossible de lire le film pour le moment. Vérifiez votre connexion et réessayez.","resume":"Reprendre le film","play":"Regarder le film"},"pl":{"kicker":"NASZ OFICJALNY FILM","title":"Egipt — poza horyzontem","description":"Podróż z Kairu i znad Nilu na pustynię i nad Morze Czerwone. Odkryj Egipt w trzy filmowe minuty.","runtime":"3:00 · Full HD · angielskie napisy","close":"Wstrzymaj i wróć do okładki","error":"Nie można teraz odtworzyć filmu. Sprawdź połączenie i spróbuj ponownie.","resume":"Wznów film","play":"Obejrzyj film"},"it":{"kicker":"IL NOSTRO FILM UFFICIALE","title":"Egitto — oltre l’orizzonte","description":"Un viaggio dal Cairo e dal Nilo al deserto e al Mar Rosso. Scopri l'Egitto in tre minuti cinematografici.","runtime":"3:00 · Full HD · sottotitoli in inglese","close":"Pausa e torna alla copertina","error":"Impossibile riprodurre il film al momento. Controlla la connessione e riprova.","resume":"Riprendi il film","play":"Guarda il film"},"cs":{"kicker":"NÁŠ OFICIÁLNÍ FILM","title":"Egypt — za obzorem","description":"Cesta z Káhiry a od Nilu až k poušti a Rudému moři. Objevte Egypt ve třech filmových minutách.","runtime":"3:00 · Full HD · anglické titulky","close":"Pozastavit a zpět na obálku","error":"Film nyní nelze přehrát. Zkontrolujte připojení a zkuste to znovu.","resume":"Pokračovat ve filmu","play":"Přehrát film"},"tr":{"kicker":"RESMÎ FİLMİMİZ","title":"Mısır — ufkun ötesinde","description":"Kahire ve Nil'den çöl ve Kızıldeniz'e uzanan bir yolculuk. Mısır'ı üç sinematik dakikada keşfedin.","runtime":"3:00 · Full HD · İngilizce altyazı","close":"Duraklat ve kapağa dön","error":"Film şu anda oynatılamıyor. Bağlantınızı kontrol edip tekrar deneyin.","resume":"Filme devam et","play":"Filmi izle"},"es":{"kicker":"NUESTRA PELÍCULA OFICIAL","title":"Egipto — más allá del horizonte","description":"Un viaje desde El Cairo y el Nilo hasta el desierto y el mar Rojo. Descubre Egipto en tres minutos cinematográficos.","runtime":"3:00 · Full HD · subtítulos en inglés","close":"Pausar y volver a la portada","error":"No se puede reproducir el vídeo ahora. Comprueba tu conexión e inténtalo de nuevo.","resume":"Continuar el vídeo","play":"Ver el vídeo"}};
let player=null,open=false,played=false,resumeAt=0,error=false;
function dict(){return words[document.documentElement.lang.split("-")[0]]||words.en}
function translate(){const w=dict();hero.querySelectorAll("[data-atl-film]").forEach(el=>{const key=el.dataset.atlFilm;if(w[key])el.textContent=key==="play"&&resumeAt>0?w.resume:w[key]});if(error)status.textContent=w.error;if(player)player.setAttribute("aria-label",w.title);stage.setAttribute("aria-label",w.title)}
function measure(){if(header)hero.style.setProperty("--atl-film-header",Math.ceil(header.getBoundingClientRect().height)+"px")}
measure();if(header&&"ResizeObserver" in window)new ResizeObserver(measure).observe(header);else window.addEventListener("resize",measure,{passive:true});
if("MutationObserver" in window)new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});translate();
function returnToCover({remember=true,focus=true,failed=false}={}){
 if(!open)return;
 const v=player;
 if(remember&&v&&Number.isFinite(v.currentTime)&&v.currentTime>0)resumeAt=v.currentTime;
 if(!remember)resumeAt=0;
 open=false;played=false;player=null;
 // Stop all network loading as well as playback; simply hiding a video is insufficient.
 if(v){v.pause();v.removeAttribute("src");v.load();v.remove()}
 mount.replaceChildren();stage.hidden=true;hero.classList.remove("is-film-open");trigger.setAttribute("aria-expanded","false");copy.removeAttribute("inert");
 error=failed;status.textContent=failed?dict().error:"";translate();
 if(focus&&!document.hidden)trigger.focus({preventScroll:true});
}
function launch(event){
 if(event&&(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
 if(event)event.preventDefault();if(open)return;
 open=true;played=false;error=false;status.textContent="";
 stage.hidden=false;hero.classList.add("is-film-open");copy.setAttribute("inert","");trigger.setAttribute("aria-expanded","true");
 const v=document.createElement("video");player=v;
 v.controls=true;v.playsInline=true;v.preload="none";v.disablePictureInPicture=true;v.setAttribute("playsinline","");v.setAttribute("aria-label",dict().title);
 const active=()=>open&&player===v;
 v.addEventListener("loadedmetadata",()=>{if(active()&&resumeAt>0&&Number.isFinite(v.duration)){try{v.currentTime=Math.min(resumeAt,Math.max(0,v.duration-.25))}catch(_){}}});
 v.addEventListener("playing",()=>{if(active())played=true});
 v.addEventListener("pause",()=>{if(active()&&(played||v.currentTime>0)&&!v.ended)returnToCover()});
 v.addEventListener("ended",()=>{if(active())returnToCover({remember:false})});
 v.addEventListener("error",()=>{if(active())returnToCover({failed:true})});
 mount.replaceChildren(v);v.src=trigger.href;close.focus({preventScroll:true});
 // This directly follows the user gesture; native controls remain available if autoplay is blocked.
 const started=v.play();if(started&&typeof started.catch==="function")started.catch(e=>{if(active()&&e.name!=="NotAllowedError"&&e.name!=="AbortError")returnToCover({failed:true})});
}
trigger.addEventListener("click",launch);
trigger.addEventListener("keydown",e=>{if(e.key===" "){e.preventDefault();launch(e)}});
close.addEventListener("click",()=>returnToCover());
document.addEventListener("keydown",e=>{if(open&&e.key==="Escape")returnToCover()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&open)returnToCover({focus:false})});
window.addEventListener("pagehide",()=>{if(open)returnToCover({focus:false})});
if("IntersectionObserver" in window)new IntersectionObserver(([entry])=>{if(open&&!entry.isIntersecting&&!document.fullscreenElement&&!document.webkitFullscreenElement)returnToCover({focus:false})},{threshold:0}).observe(hero);
})();
