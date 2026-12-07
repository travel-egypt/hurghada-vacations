/* Atlantis: click-only adaptive film; pause/stop/finish disposes the player and restores the still. */
(function(){
"use strict";
const hero=document.getElementById("atlantis-flagship-film");if(!hero||!hero.classList.contains("atl-film-hero"))return;
const trigger=hero.querySelector(".atl-film-trigger"),stage=hero.querySelector(".atl-film-stage"),mount=hero.querySelector(".atl-film-player"),close=hero.querySelector(".atl-film-close"),status=hero.querySelector(".atl-film-status"),fallback=hero.querySelector(".atl-film-error-link"),header=document.querySelector("body>header"),copy=hero.querySelector(".hero-content");
const words={"en":{"kicker":"OUR OFFICIAL FILM","title":"Egypt — Beyond the Horizon","description":"Journey from Cairo and the Nile to the desert and Red Sea. Discover Egypt in three cinematic minutes.","runtime":"3:00 · Full HD · English subtitles","youtube":"Watch on YouTube","close":"Pause & return to cover","error":"Film unavailable here. You can still watch it on YouTube.","resume":"Resume the film","play":"Play the film"},"ar":{"kicker":"فيلمنا الرسمي","title":"مصر — ما وراء الأفق","description":"رحلة من القاهرة والنيل إلى الصحراء والبحر الأحمر. اكتشف مصر في ثلاث دقائق سينمائية.","runtime":"٣:٠٠ · Full HD · ترجمة إنجليزية","youtube":"شاهد على يوتيوب","close":"إيقاف مؤقت والعودة للغلاف","error":"تعذر تشغيل الفيلم هنا. يمكنك مشاهدته على يوتيوب.","resume":"استكمل الفيلم","play":"شاهد الفيلم"},"de":{"kicker":"UNSER OFFIZIELLER FILM","title":"Ägypten — jenseits des Horizonts","description":"Eine Reise von Kairo und dem Nil bis zur Wüste und zum Roten Meer. Entdecken Sie Ägypten in drei cineastischen Minuten.","runtime":"3:00 · Full HD · englische Untertitel","youtube":"Auf YouTube ansehen","close":"Pausieren & zurück zum Titelbild","error":"Der Film ist hier nicht verfügbar. Auf YouTube ansehen.","resume":"Film fortsetzen","play":"Film ansehen"},"ru":{"kicker":"НАШ ОФИЦИАЛЬНЫЙ ФИЛЬМ","title":"Египет — за горизонтом","description":"Путешествие от Каира и Нила до пустыни и Красного моря. Откройте Египет за три кинематографические минуты.","runtime":"3:00 · Full HD · английские субтитры","youtube":"Смотреть на YouTube","close":"Пауза и возврат к обложке","error":"Фильм здесь недоступен. Посмотрите его на YouTube.","resume":"Продолжить фильм","play":"Смотреть фильм"},"fr":{"kicker":"NOTRE FILM OFFICIEL","title":"Égypte — au-delà de l’horizon","description":"Un voyage du Caire et du Nil au désert et à la mer Rouge. Découvrez l’Égypte en trois minutes de cinéma.","runtime":"3:00 · Full HD · sous-titres anglais","youtube":"Voir sur YouTube","close":"Pause et retour à l’affiche","error":"Le film est indisponible ici. Regardez-le sur YouTube.","resume":"Reprendre le film","play":"Regarder le film"},"pl":{"kicker":"NASZ OFICJALNY FILM","title":"Egipt — poza horyzontem","description":"Podróż z Kairu i znad Nilu na pustynię i nad Morze Czerwone. Odkryj Egipt w trzy filmowe minuty.","runtime":"3:00 · Full HD · angielskie napisy","youtube":"Obejrzyj na YouTube","close":"Wstrzymaj i wróć do okładki","error":"Film jest tutaj niedostępny. Obejrzyj go na YouTube.","resume":"Wznów film","play":"Obejrzyj film"},"it":{"kicker":"IL NOSTRO FILM UFFICIALE","title":"Egitto — oltre l’orizzonte","description":"Un viaggio dal Cairo e dal Nilo al deserto e al Mar Rosso. Scopri l'Egitto in tre minuti cinematografici.","runtime":"3:00 · Full HD · sottotitoli in inglese","youtube":"Guarda su YouTube","close":"Pausa e torna alla copertina","error":"Il film non è disponibile qui. Guardalo su YouTube.","resume":"Riprendi il film","play":"Guarda il film"},"cs":{"kicker":"NÁŠ OFICIÁLNÍ FILM","title":"Egypt — za obzorem","description":"Cesta z Káhiry a od Nilu až k poušti a Rudému moři. Objevte Egypt ve třech filmových minutách.","runtime":"3:00 · Full HD · anglické titulky","youtube":"Sledovat na YouTube","close":"Pozastavit a zpět na obálku","error":"Film zde není dostupný. Přehrát na YouTube.","resume":"Pokračovat ve filmu","play":"Přehrát film"},"tr":{"kicker":"RESMÎ FİLMİMİZ","title":"Mısır — ufkun ötesinde","description":"Kahire ve Nil'den çöl ve Kızıldeniz'e uzanan bir yolculuk. Mısır'ı üç sinematik dakikada keşfedin.","runtime":"3:00 · Full HD · İngilizce altyazı","youtube":"YouTube'da izle","close":"Duraklat ve kapağa dön","error":"Film burada oynatılamıyor. YouTube’da izleyin.","resume":"Filme devam et","play":"Filmi izle"},"es":{"kicker":"NUESTRA PELÍCULA OFICIAL","title":"Egipto — más allá del horizonte","description":"Un viaje desde El Cairo y el Nilo hasta el desierto y el mar Rojo. Descubre Egipto en tres minutos cinematográficos.","runtime":"3:00 · Full HD · subtítulos en inglés","youtube":"Ver en YouTube","close":"Pausar y volver a la portada","error":"No se puede reproducir aquí. Véalo en YouTube.","resume":"Continuar el vídeo","play":"Ver el vídeo"}};
const videoId="NPwbTxUgvm4";
let player=null,apiPromise=null,open=false,played=false,resumeAt=0,serial=0,error=false,initTimeout=0;
function dict(){return words[document.documentElement.lang.split("-")[0]]||words.en}
function translate(){let w=dict();hero.querySelectorAll("[data-atl-film]").forEach(el=>{const key=el.dataset.atlFilm;if(w[key])el.textContent=key==="play"&&resumeAt>0?w.resume:w[key]});if(error)status.textContent=w.error;let iframe=mount.querySelector("iframe");if(iframe)iframe.title=w.title}
function measure(){if(header)hero.style.setProperty("--atl-film-header",Math.ceil(header.getBoundingClientRect().height)+"px")}
measure();if(header&&"ResizeObserver" in window)new ResizeObserver(measure).observe(header);else window.addEventListener("resize",measure,{passive:true});
if("MutationObserver" in window)new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});translate();
function loadApi(){
 if(window.YT&&typeof window.YT.Player==="function")return Promise.resolve(window.YT);
 if(apiPromise)return apiPromise;
 apiPromise=new Promise((resolve,reject)=>{
   let timer=0,done=false,prior=window.onYouTubeIframeAPIReady,script=document.createElement("script");
   function finish(err){if(done)return;done=true;clearTimeout(timer);if(err){script.remove();apiPromise=null;reject(err)}else resolve(window.YT)}
   window.onYouTubeIframeAPIReady=function(){try{if(typeof prior==="function")prior()}finally{if(window.YT&&typeof window.YT.Player==="function")finish();else finish(Error("YouTube API unavailable"))}};
   script.src="https://www.youtube.com/iframe_api";script.async=true;script.onerror=()=>finish(Error("YouTube API unavailable"));timer=setTimeout(()=>finish(Error("YouTube API timeout")),15000);document.head.appendChild(script);
 });
 return apiPromise;
}
function returnToCover({remember=true,focus=true,failed=false}={}){
 if(!open)return;
 if(remember&&player&&played){try{const time=player.getCurrentTime();if(Number.isFinite(time)&&time>=0)resumeAt=Math.floor(time)}catch(e){}}
 if(!remember)resumeAt=0;
 open=false;played=false;serial++;clearTimeout(initTimeout);
 if(player){try{player.destroy()}catch(e){}player=null}
 // Detaching the iframe immediately ends its embedded playback and background streaming.
 mount.replaceChildren();stage.hidden=true;hero.classList.remove("is-film-open");trigger.setAttribute("aria-expanded","false");copy.removeAttribute("inert");
 error=failed;fallback.hidden=!failed;status.textContent=failed?dict().error:"";translate();
 if(focus&&!document.hidden)trigger.focus({preventScroll:true});
}
function launch(event){
 if(event&&(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
 if(event)event.preventDefault();if(open)return;
 open=true;played=false;error=false;fallback.hidden=true;status.textContent="";let token=++serial;
 stage.hidden=false;hero.classList.add("is-film-open");copy.setAttribute("inert","");trigger.setAttribute("aria-expanded","true");
 const embed=document.createElement("iframe");
 const params=new URLSearchParams({autoplay:"1",enablejsapi:"1",playsinline:"1",rel:"0",origin:location.origin});
 if(resumeAt>0)params.set("start",String(resumeAt));
 embed.title=dict().title;embed.id="atl-film-youtube-player";embed.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";embed.allowFullscreen=true;embed.referrerPolicy="strict-origin-when-cross-origin";
 embed.src="https://www.youtube-nocookie.com/embed/"+videoId+"?"+params.toString();mount.replaceChildren(embed);close.focus({preventScroll:true});
 // The API itself is requested only after the visitor explicitly starts the film.
 initTimeout=setTimeout(()=>{if(open&&serial===token&&!played){returnToCover({failed:true})}},30000);
 loadApi().then(YT=>{
  if(!open||serial!==token||!embed.isConnected)return;
  player=new YT.Player(embed,{
    events:{
      onReady(e){if(!open||serial!==token)return;clearTimeout(initTimeout);try{let state=e.target.getPlayerState();if(state===1)played=true;else if(state!==3)e.target.playVideo()}catch(_){}},
      onStateChange(e){if(!open||serial!==token)return;
        if(e.data===1){played=true;clearTimeout(initTimeout)}
        else if(e.data===0)returnToCover({remember:false});
        else if(e.data===2){let started=played;try{started=started||e.target.getCurrentTime()>0}catch(_){}if(started){played=true;returnToCover()}}
      },
      onError(){if(open&&serial===token)returnToCover({failed:true})},
      onAutoplayBlocked(){if(open&&serial===token)clearTimeout(initTimeout)}
    }
  });
 }).catch(()=>{if(open&&serial===token){clearTimeout(initTimeout);returnToCover({failed:true})}});
}
trigger.addEventListener("click",launch);
trigger.addEventListener("keydown",e=>{if(e.key===" "){e.preventDefault();launch(e)}});
close.addEventListener("click",()=>returnToCover());
document.addEventListener("keydown",e=>{if(open&&e.key==="Escape")returnToCover()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&open)returnToCover({focus:false})});
window.addEventListener("pagehide",()=>{if(open)returnToCover({focus:false})});
if("IntersectionObserver" in window)new IntersectionObserver(([entry])=>{if(open&&!entry.isIntersecting&&!document.fullscreenElement&&!document.webkitFullscreenElement)returnToCover({focus:false})},{threshold:0}).observe(hero);
})();
