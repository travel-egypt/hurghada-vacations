const ATL_OFFLINE_LABELS={"en":["Download both guides in 10 languages","Preparing guides in this language…","Both guides in this language are ready offline.","Downloading all languages…","Both guides are ready offline in all 10 languages.","Could not save every file. Reconnect and try again.","Offline guides are unavailable in this browser.","You are offline.","Open the saved Pocket Guide","Open the saved Price Guide","Return online to open this page.","Pocket Guide","Price Guide"],"de":["Beide Reiseführer in 10 Sprachen herunterladen","Reiseführer in dieser Sprache werden vorbereitet…","Beide Reiseführer sind in dieser Sprache offline verfügbar.","Alle Sprachen werden heruntergeladen…","Beide Reiseführer sind in allen 10 Sprachen offline verfügbar.","Nicht alle Dateien konnten gespeichert werden. Verbinden und erneut versuchen.","Offline-Reiseführer sind in diesem Browser nicht verfügbar.","Sie sind offline.","Gespeicherten Sprachführer öffnen","Gespeicherten Preisführer öffnen","Stellen Sie eine Internetverbindung her, um diese Seite zu öffnen.","Sprachführer","Preisführer"],"ru":["Скачать оба путеводителя на 10 языках","Подготовка путеводителей на этом языке…","Оба путеводителя на этом языке доступны офлайн.","Загрузка всех языков…","Оба путеводителя доступны офлайн на всех 10 языках.","Не удалось сохранить все файлы. Подключитесь к интернету и повторите попытку.","В этом браузере офлайн-путеводители недоступны.","Вы не в сети.","Открыть сохранённый разговорник","Открыть сохранённый справочник цен","Подключитесь к интернету, чтобы открыть эту страницу.","Разговорник","Цены в Хургаде"],"fr":["Télécharger les deux guides en 10 langues","Préparation des guides dans cette langue…","Les deux guides dans cette langue sont disponibles hors ligne.","Téléchargement de toutes les langues…","Les deux guides sont disponibles hors ligne dans les 10 langues.","Certains fichiers n’ont pas été enregistrés. Reconnectez-vous et réessayez.","Les guides hors ligne ne sont pas disponibles dans ce navigateur.","Vous êtes hors ligne.","Ouvrir le guide de poche enregistré","Ouvrir le guide des prix enregistré","Reconnectez-vous pour ouvrir cette page.","Guide de poche","Guide des prix"],"pl":["Pobierz oba poradniki w 10 językach","Przygotowywanie poradników w tym języku…","Oba poradniki w tym języku są dostępne offline.","Pobieranie wszystkich języków…","Oba poradniki są dostępne offline we wszystkich 10 językach.","Nie udało się zapisać wszystkich plików. Połącz się z internetem i spróbuj ponownie.","Poradniki offline są niedostępne w tej przeglądarce.","Jesteś offline.","Otwórz zapisany przewodnik językowy","Otwórz zapisany przewodnik cenowy","Połącz się z internetem, aby otworzyć tę stronę.","Rozmówki","Ceny w Hurghadzie"],"it":["Scarica entrambe le guide in 10 lingue","Preparazione delle guide in questa lingua…","Entrambe le guide in questa lingua sono disponibili offline.","Download di tutte le lingue…","Entrambe le guide sono disponibili offline in tutte le 10 lingue.","Non è stato possibile salvare tutti i file. Riconnettiti e riprova.","Le guide offline non sono disponibili in questo browser.","Sei offline.","Apri il frasario salvato","Apri la guida prezzi salvata","Riconnettiti per aprire questa pagina.","Frasario","Guida prezzi"],"es":["Descargar ambas guías en 10 idiomas","Preparando las guías en este idioma…","Ambas guías en este idioma están disponibles sin conexión.","Descargando todos los idiomas…","Ambas guías están disponibles sin conexión en los 10 idiomas.","No se pudieron guardar todos los archivos. Conéctate y vuelve a intentarlo.","Las guías sin conexión no están disponibles en este navegador.","No tienes conexión.","Abrir la guía de bolsillo guardada","Abrir la guía de precios guardada","Conéctate a internet para abrir esta página.","Guía de bolsillo","Guía de precios"],"ar":["تحميل الدليلين بالعشر لغات","جاري تجهيز الدليلين بهذه اللغة…","الدليلان بهذه اللغة متاحان بدون إنترنت.","جاري تحميل جميع اللغات…","الدليلان متاحان بدون إنترنت بالعشر لغات.","تعذر حفظ بعض الملفات. اتصل بالإنترنت وحاول مرة أخرى.","الأدلة بدون إنترنت غير متاحة في هذا المتصفح.","أنت غير متصل بالإنترنت.","افتح دليل المحادثات المحفوظ","افتح دليل الأسعار المحفوظ","اتصل بالإنترنت لفتح هذه الصفحة.","دليل المحادثات","دليل الأسعار"],"cs":["Stáhnout oba průvodce v 10 jazycích","Připravuji průvodce v tomto jazyce…","Oba průvodci v tomto jazyce jsou dostupní offline.","Stahování všech jazyků…","Oba průvodci jsou dostupní offline ve všech 10 jazycích.","Některé soubory se nepodařilo uložit. Připojte se a zkuste to znovu.","Offline průvodci nejsou v tomto prohlížeči k dispozici.","Jste offline.","Otevřít uloženou konverzační příručku","Otevřít uložený průvodce cenami","Připojte se k internetu a otevřete tuto stránku.","Konverzace","Průvodce cenami"],"tr":["Her iki rehberi 10 dilde indir","Bu dildeki rehberler hazırlanıyor…","Her iki rehber bu dilde çevrimdışı kullanılabilir.","Tüm diller indiriliyor…","Her iki rehber 10 dilde çevrimdışı kullanılabilir.","Bazı dosyalar kaydedilemedi. Bağlanıp yeniden deneyin.","Çevrimdışı rehberler bu tarayıcıda kullanılamıyor.","Çevrimdışısınız.","Kaydedilen konuşma rehberini aç","Kaydedilen fiyat rehberini aç","Bu sayfayı açmak için internete bağlanın.","Konuşma rehberi","Fiyat rehberi"]};
/* Atlantis guide offline manager: no expensive site-wide precache. */
(() => {
  "use strict";
  const base="/hurghada-vacations/";
  const box=document.querySelector("[data-atl-offline]");
  if(!box)return;
  const button=box.querySelector("button"),status=box.querySelector("[role=status]");
  const lang=document.documentElement.lang;
  const messages=ATL_OFFLINE_LABELS[lang]||ATL_OFFLINE_LABELS.en;
  const show=(index)=>{status.textContent=messages[index];};
  const supported=("serviceWorker" in navigator)&&window.isSecureContext;
  if(!supported){button.disabled=true;show(6);return;}
  let activeJob=null;
  async function getRegistration(){
    let r=await navigator.serviceWorker.getRegistration(base);
    if(!navigator.onLine&&r?.active)return r;
    try{r=await navigator.serviceWorker.register(base+"service-worker.js",{scope:base});}catch(error){if(!r?.active)throw error;}

    // On an already-installed site, request an update and wait for the installing
    // worker to activate. The guide remains usable when an update fails offline.
    if(navigator.onLine)try{await r.update()}catch(_){}
    const candidate=r.installing||r.waiting;
    if(candidate&&candidate.state!=="activated"&&candidate.state!=="redundant"){
      await new Promise(resolve=>{
        let timer;
        const done=()=>{clearTimeout(timer);candidate.removeEventListener("statechange",change);resolve();};
        const change=()=>{if(candidate.state==="activated"||candidate.state==="redundant")done();};
        candidate.addEventListener("statechange",change);
        timer=setTimeout(done,30000);change();
      });
    }
    if(r.active)return r;
    return await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(new Error("Service worker not active")),45000))]);
  }
  async function request(mode){
    const r=await getRegistration();
    // Use the newly registered active worker, not an old controlling worker.
    const worker=r.active;
    if(!worker)throw new Error("No active worker");
    return await new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timer=setTimeout(()=>{channel.port1.close();reject(new Error("Offline preparation timed out"));},300000);
      channel.port1.onmessage=e=>{
        if(e.data?.type!=="ATL_GUIDE_RESULT")return;
        clearTimeout(timer);channel.port1.close();resolve(e.data);
      };
      worker.postMessage({type:"ATL_GUIDE_SAVE",mode,lang},[channel.port2]);
    });
  }
  async function save(mode){
    if(activeJob)return activeJob;
    button.disabled=true;show(mode==="all"?3:1);
    activeJob=(async()=>{
      try{
        const result=await request(mode);
        if(!result.ok)show(5);
        else show(result.all?4:2);
        box.dataset.state=result.ok?(result.all?"all":"locale"):"error";
      }catch(error){show(5);box.dataset.state="error";}
      finally{button.disabled=false;activeJob=null;}
    })();
    return activeJob;
  }
  button.addEventListener("click",()=>save("all"));
  // Automatically save only the two guides in the current language.
  // Full 20-page download requires the visitor's explicit action.
  const start=()=>{if("requestIdleCallback" in window)requestIdleCallback(()=>save("locale"),{timeout:1800});else setTimeout(()=>save("locale"),500);};
  if(document.readyState==="complete")start();else window.addEventListener("load",start,{once:true});
})();
