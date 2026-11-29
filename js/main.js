/* ATLANTIS TOURS AND EXPERIENCES — Navigation & premium transitions V2.
   Routes are derived from the checked GitHub file inventory.
   The optional SEO sync workflow refreshes this map from the actual repository. */
(function () {
    "use strict";
    if (window.__ATLANTIS_NAVIGATION_V2__) return;
    window.__ATLANTIS_NAVIGATION_V2__ = true;
    const BASE = "/hurghada-vacations/";
    const LANGUAGES = [
        ["en","English"],["de","Deutsch"],["ru","Русский"],["fr","Français"],
        ["pl","Polski"],["it","Italiano"],["es","Español"],["ar","العربية"],
        ["cs","Čeština"],["tr","Türkçe"]
    ];
    const codes = new Set(LANGUAGES.map(([code]) => code));
    const ROUTES = /* ATLANTIS_ROUTES_BEGIN */{"index.html":{"en":"index.html","de":"de/index.html","ru":"ru/index.html","fr":"fr/index.html","pl":"pl/index.html","it":"it/index.html","es":"es/index.html","ar":"ar/index.html","cs":"cs/index.html","tr":"tr/index.html"},"all-tours.html":{"en":"all-tours.html","de":"de/all-tours.html","ru":"ru/all-tours.html","fr":"fr/all-tours.html","pl":"pl/all-tours.html","it":"it/all-tours.html","es":"es/all-tours.html","ar":"ar/all-tours.html","cs":"cs/all-tours.html","tr":"tr/all-tours.html"},"booking.html":{"en":"booking.html","de":"de/booking.html","ru":"ru/booking.html","fr":"fr/booking.html","pl":"pl/booking.html","it":"it/booking.html","es":"es/booking.html","ar":"ar/booking.html","cs":"cs/booking.html","tr":"tr/booking.html"},"contact.html":{"en":"contact.html","de":"de/contact.html","ru":"ru/contact.html","fr":"fr/contact.html","pl":"pl/contact.html","it":"it/contact.html","es":"es/contact.html","ar":"ar/contact.html","cs":"cs/contact.html","tr":"tr/contact.html"},"stories.html":{"en":"stories.html","de":"de/stories.html","ru":"ru/stories.html","fr":"fr/stories.html","pl":"pl/stories.html","it":"it/stories.html","es":"es/stories.html","ar":"ar/stories.html","cs":"cs/stories.html","tr":"tr/stories.html"},"hurghada.html":{"en":"hurghada.html","de":"de/hurghada.html","ru":"ru/hurghada.html","fr":"fr/hurghada.html","pl":"pl/hurghada.html","it":"it/hurghada.html","es":"es/hurghada.html","ar":"ar/hurghada.html","cs":"cs/hurghada.html","tr":"tr/hurghada.html"},"hurghada-price-guide.html":{"en":"hurghada-price-guide.html","de":"de/hurghada-price-guide.html","ru":"ru/hurghada-price-guide.html","fr":"fr/hurghada-price-guide.html","pl":"pl/hurghada-price-guide.html","it":"it/hurghada-price-guide.html","es":"es/hurghada-price-guide.html","ar":"ar/hurghada-price-guide.html","cs":"cs/hurghada-price-guide.html","tr":"tr/hurghada-price-guide.html"},"features/hurghada-live.html":{"en":"features/hurghada-live.html","de":"de/features/hurghada-live.html","ru":"ru/features/hurghada-live.html","fr":"fr/features/hurghada-live.html","pl":"pl/features/hurghada-live.html","it":"it/features/hurghada-live.html","es":"es/features/hurghada-live.html","ar":"ar/features/hurghada-live.html","cs":"cs/features/hurghada-live.html","tr":"tr/features/hurghada-live.html"},"features/pocket-guide.html":{"en":"features/pocket-guide.html","de":"de/features/pocket-guide.html","ru":"ru/features/pocket-guide.html","fr":"fr/features/pocket-guide.html","pl":"pl/features/pocket-guide.html","it":"it/features/pocket-guide.html","es":"es/features/pocket-guide.html","ar":"ar/features/pocket-guide.html","cs":"cs/features/pocket-guide.html","tr":"tr/features/pocket-guide.html"},"features/red-sea-live.html":{"en":"features/red-sea-live.html","de":"de/features/red-sea-live.html","ru":"ru/features/red-sea-live.html","fr":"fr/features/red-sea-live.html","pl":"pl/features/red-sea-live.html","it":"it/features/red-sea-live.html","es":"es/features/red-sea-live.html","ar":"ar/features/red-sea-live.html","cs":"cs/features/red-sea-live.html","tr":"tr/features/red-sea-live.html"},"price-list.html":{"en":"price-list.html","de":"de/price-list.html","ru":"ru/price-list.html","fr":"fr/price-list.html","pl":"pl/price-list.html","it":"it/price-list.html","es":"es/price-list.html","ar":"ar/price-list.html","cs":"cs/price-list.html","tr":"tr/price-list.html"},"offers.html":{"en":"offers.html","de":"de/offers.html","ru":"ru/offers.html","fr":"fr/offers.html","pl":"pl/offers.html","it":"it/offers.html","es":"es/offers.html","ar":"ar/offers.html","cs":"cs/offers.html","tr":"tr/offers.html"},"atlantis-companion.html":{"en":"atlantis-companion.html","de":"de/atlantis-companion.html","ru":"ru/atlantis-companion.html","fr":"fr/atlantis-companion.html","pl":"pl/atlantis-companion.html","it":"it/atlantis-companion.html","es":"es/atlantis-companion.html","ar":"ar/atlantis-companion.html","cs":"cs/atlantis-companion.html","tr":"tr/atlantis-companion.html"},"atlantis-assistant/assistant.html":{"en":"atlantis-assistant/assistant.html","de":"atlantis-assistant/assistant-de.html","ru":"atlantis-assistant/assistant-ru.html","fr":"atlantis-assistant/assistant-fr.html","pl":"atlantis-assistant/assistant-pl.html","it":"atlantis-assistant/assistant-it.html","es":"atlantis-assistant/assistant-es.html","ar":"atlantis-assistant/assistant-ar.html","cs":"atlantis-assistant/assistant-cs.html","tr":"atlantis-assistant/assistant-tr.html"},"tours/abu-dabbab-bay.html":{"en":"tours/abu-dabbab-bay.html"},"tours/abu-simbel.html":{"en":"tours/abu-simbel.html"},"tours/advanced-open-water.html":{"en":"tours/advanced-open-water.html"},"tours/adventure-diver.html":{"en":"tours/adventure-diver.html"},"tours/airport-and-private-transfers.html":{"en":"tours/airport-and-private-transfers.html"},"tours/alexandria-city-tour.html":{"en":"tours/alexandria-city-tour.html"},"tours/aswan-trip.html":{"en":"tours/aswan-trip.html"},"tours/bedouin-village-experience.html":{"en":"tours/bedouin-village-experience.html"},"tours/bubble-maker.html":{"en":"tours/bubble-maker.html"},"tours/buoyancy.html":{"en":"tours/buoyancy.html"},"tours/cairo-day-trip.html":{"en":"tours/cairo-day-trip.html"},"tours/cairo-museums.html":{"en":"tours/cairo-museums.html"},"tours/daily-diving.html":{"en":"tours/daily-diving.html"},"tours/deep-diver.html":{"en":"tours/deep-diver.html"},"tours/discover-scuba.html":{"en":"tours/discover-scuba.html"},"tours/divemaster.html":{"en":"tours/divemaster.html"},"tours/dolphin-watching-boat-trip.html":{"en":"tours/dolphin-watching-boat-trip.html"},"tours/drift-diver.html":{"en":"tours/drift-diver.html"},"tours/eden-island.html":{"en":"tours/eden-island.html"},"tours/emergency-first-response.html":{"en":"tours/emergency-first-response.html"},"tours/giza-pyramids.html":{"en":"tours/giza-pyramids.html"},"tours/hula-hula-island.html":{"en":"tours/hula-hula-island.html"},"tours/hurghada-city-tour.html":{"en":"tours/hurghada-city-tour.html"},"tours/intro-diving.html":{"en":"tours/intro-diving.html"},"tours/jeep-desert-safari.html":{"en":"tours/jeep-desert-safari.html"},"tours/kitesurfing-and-windsurfing.html":{"en":"tours/kitesurfing-and-windsurfing.html"},"tours/kitesurfing.html":{"en":"tours/kitesurfing.html"},"tours/luxor-day-trip.html":{"en":"tours/luxor-day-trip.html"},"tours/magawish-island.html":{"en":"tours/magawish-island.html"},"tours/mahmya-island.html":{"en":"tours/mahmya-island.html"},"tours/marsaalam-shark-diving.html":{"en":"tours/marsaalam-shark-diving.html"},"tours/night-diver.html":{"en":"tours/night-diver.html"},"tours/nitrox.html":{"en":"tours/nitrox.html"},"tours/open-water-referral.html":{"en":"tours/open-water-referral.html"},"tours/open-water-upgrade.html":{"en":"tours/open-water-upgrade.html"},"tours/open-water.html":{"en":"tours/open-water.html"},"tours/orange-bay.html":{"en":"tours/orange-bay.html"},"tours/paradise-island.html":{"en":"tours/paradise-island.html"},"tours/parasailing.html":{"en":"tours/parasailing.html"},"tours/private-boat---yacht-trips.html":{"en":"tours/private-boat---yacht-trips.html"},"tours/quad-bike-safari.html":{"en":"tours/quad-bike-safari.html"},"tours/reef-snorkeling.html":{"en":"tours/reef-snorkeling.html"},"tours/rescue-diver.html":{"en":"tours/rescue-diver.html"},"tours/scuba-diver.html":{"en":"tours/scuba-diver.html"},"tours/semi-submarine-and-glass-bottom-boat.html":{"en":"tours/semi-submarine-and-glass-bottom-boat.html"},"tours/special-dives.html":{"en":"tours/special-dives.html"},"tours/spider-buggy-safari.html":{"en":"tours/spider-buggy-safari.html"},"tours/wreck-diver.html":{"en":"tours/wreck-diver.html"},"tours/wreck-trips.html":{"en":"tours/wreck-trips.html"}}/* ATLANTIS_ROUTES_END */;
    const byPath = new Map();
    for (const [key,variants] of Object.entries(ROUTES)) {
        for (const [lang,path] of Object.entries(variants)) byPath.set(path,{key,lang});
    }
    function sitePath(pathname) {
        if (!pathname.startsWith(BASE)) return null;
        let path;
        try { path = decodeURI(pathname.slice(BASE.length)); } catch (_) { return null; }
        if (!path) return "index.html";
        if (path.endsWith("/")) path += "index.html";
        return path;
    }
    function describe(path) {
        if (!path) return null;
        if (byPath.has(path)) return byPath.get(path);
        // Recover duplicated locale prefixes and nested feature-page links.
        const parts = path.split("/");
        let lang = "en";
        while (codes.has(parts[0])) { lang = parts.shift(); }
        let key = parts.join("/") || "index.html";
        if (ROUTES[key]) return {key,lang};
        // Only recover exact known page basenames, not arbitrary broken links.
        if (parts.length > 1 && ROUTES[parts[parts.length-1]]) {
            key = parts[parts.length-1];
            return {key,lang};
        }
        const featureIndex = parts.lastIndexOf("features");
        if (featureIndex >= 0 && ROUTES[parts.slice(featureIndex).join("/")]) {
            return {key:parts.slice(featureIndex).join("/"),lang};
        }
        return null;
    }
    const currentPath = sitePath(location.pathname);
    const current = describe(currentPath);
    const pathLang = current ? current.lang : (codes.has(currentPath?.split("/")[0]) ? currentPath.split("/")[0] : "en");
    // The URL, not a previous browser language, determines the current language.
    try { localStorage.setItem("atlantis_lang",pathLang); } catch (_) {}
    const urlFor = (path,search="",hash="") => new URL(BASE+path+search+hash,location.origin).href;
    function routeFor(key,lang) {
        const options = ROUTES[key];
        return options ? options[lang] || options.en || Object.values(options)[0] : null;
    }
    function languageTarget(lang) {
        return current && ROUTES[current.key]?.[lang]
          ? ROUTES[current.key][lang] : routeFor("index.html",lang);
    }
    function explicitLanguage(link) {
        const tag = (link.getAttribute("hreflang") || link.getAttribute("data-lang") || "").toLowerCase();
        if (codes.has(tag)) return tag;
        const label = (link.textContent || "").trim().toLowerCase();
        for (const [code,native] of LANGUAGES) {
            if (label === code || label === native.toLowerCase()) return code;
        }
        return null;
    }
    function rewriteLink(link) {
        const raw = link.getAttribute("href");
        if (!raw || /^(#|mailto:|tel:|javascript:|data:)/i.test(raw) || link.hasAttribute("download")) return;
        let target;
        try { target = new URL(raw,document.baseURI); } catch (_) { return; }
        if (target.origin !== location.origin || !/^https?:$/.test(target.protocol)) return;
        const path = sitePath(target.pathname);
        if (!path) return;
        const info = describe(path);
        if (!info) return; // No guessed destinations.
        const explicit = explicitLanguage(link);
        // Respect an existing explicit cross-language link, and otherwise keep the visitor's language.
        const lang = explicit || (info.lang !== "en" && info.lang !== pathLang && byPath.has(path) ? info.lang : pathLang);
        const route = routeFor(info.key,lang);
        if (!route) return;
        const next = urlFor(route,target.search,target.hash);
        if (target.href !== next) link.href = next;
    }
    function normalizeLinks() {
        document.querySelectorAll("a[href]").forEach(rewriteLink);
    }
    function syncSelector() {
        const select = document.getElementById("atlantisLanguageSelect");
        if (select && select.tagName === "SELECT") {
            for (const [code,name] of LANGUAGES) {
                let option = Array.from(select.options).find(o=>o.value.toLowerCase()===code);
                if (!option) {
                    option = document.createElement("option");
                    option.value=code;
                    option.textContent=code.toUpperCase();
                    select.appendChild(option);
                }
                option.title=name;
            }
            const selected=Array.from(select.options).find(o=>o.value.toLowerCase()===pathLang);
            if (selected) select.value=selected.value;
        }
        document.querySelectorAll(".lang-btn[data-lang]").forEach(button=>{
            const active=button.getAttribute("data-lang").toLowerCase()===pathLang;
            button.classList.toggle("active",active);
            button.setAttribute("aria-pressed",String(active));
        });
    }
    function sync() {
        try { localStorage.setItem("atlantis_lang",pathLang); } catch (_) {}
        document.documentElement.lang=pathLang;
        document.documentElement.dir=pathLang==="ar"?"rtl":"ltr";
        syncSelector();
        normalizeLinks();
    }
    const CONFIG = {logo:BASE+"logo.png",transitionDelay:180,fadeDuration:450,background:"#0A1725",accent:"#C6A66B"};
    const styles=document.createElement("style");
    styles.textContent=`
      #atlantic-page-loader{position:fixed;inset:0;z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at center,#19344A 0%,#0A1725 55%,#07111C 100%);opacity:0;visibility:hidden;pointer-events:none;transition:opacity ${CONFIG.fadeDuration}ms ease,visibility ${CONFIG.fadeDuration}ms ease}
      #atlantic-page-loader.active{opacity:1;visibility:visible;pointer-events:all}
      #atlantic-page-loader .atlantic-loader-logo{width:clamp(115px,17vw,190px);height:auto;max-height:150px;object-fit:contain;filter:drop-shadow(0 8px 30px rgba(198,166,107,.16))}
      #atlantic-page-loader .atlantic-loader-line{width:110px;height:2px;margin-top:35px;overflow:hidden;position:relative;background:rgba(255,255,255,.12)}
      #atlantic-page-loader .atlantic-loader-line::after{content:"";position:absolute;top:0;left:-45%;width:45%;height:100%;background:${CONFIG.accent};animation:atlanticLoaderMove 1.2s ease-in-out infinite}
      #atlantic-page-loader .atlantic-loader-caption{margin-top:18px;color:rgba(255,255,255,.68);font-family:Arial,sans-serif;font-size:10px;font-weight:500;letter-spacing:3px;text-transform:uppercase}
      @keyframes atlanticLoaderMove{0%{left:-45%}100%{left:110%}}
      @media(prefers-reduced-motion:reduce){#atlantic-page-loader,#atlantic-page-loader *{animation-duration:.01ms!important;transition-duration:.01ms!important}}
    `;
    document.head.appendChild(styles);
    function createLoader(){
        if(!document.body||document.getElementById("atlantic-page-loader"))return;
        const node=document.createElement("div");
        node.id="atlantic-page-loader";
        node.setAttribute("aria-hidden","true");
        node.innerHTML=`<img class="atlantic-loader-logo" src="${CONFIG.logo}" alt="Atlantis Tours and Experiences"><div class="atlantic-loader-line"></div><div class="atlantic-loader-caption">Discover The Red Sea</div>`;
        document.body.appendChild(node);
    }
    function showLoader(){
        createLoader();
        const loader=document.getElementById("atlantic-page-loader");
        if (loader) {loader.classList.add("active");loader.setAttribute("aria-hidden","false");}
    }
    function hideLoader(){
        const loader=document.getElementById("atlantic-page-loader");
        if(loader){loader.classList.remove("active");loader.setAttribute("aria-hidden","true");}
    }
    let moving=false;
    function navigate(url) {
        if(moving)return;
        moving=true;showLoader();
        const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        window.setTimeout(()=>location.assign(url),reduced?0:CONFIG.transitionDelay);
        // Do not leave the overlay stuck if the browser cancels navigation.
        window.setTimeout(()=>{moving=false;hideLoader();},3500);
    }
    function chooseLanguage(event,lang){
        if(!codes.has(lang))return;
        const target=languageTarget(lang);
        if(!target)return;
        event.preventDefault();event.stopImmediatePropagation();
        if(lang===pathLang){syncSelector();return;}
        try{localStorage.setItem("atlantis_lang",lang);}catch(_){}
        const equivalent=current && ROUTES[current.key]?.[lang];
        navigate(urlFor(target,equivalent?location.search:"",equivalent?location.hash:""));
    }
    // Capture phase prevents legacy in-place translation from overriding the real URL switch.
    document.addEventListener("change",event=>{
        if(event.target?.id==="atlantisLanguageSelect")chooseLanguage(event,String(event.target.value).toLowerCase());
    },true);
    document.addEventListener("click",event=>{
        if(!(event.target instanceof Element)||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        const button=event.target.closest(".lang-btn[data-lang]");
        if(button){chooseLanguage(event,button.getAttribute("data-lang").toLowerCase());return;}
        const link=event.target.closest("a[href]");
        if(link)rewriteLink(link);
    },true);
    document.addEventListener("click",event=>{
        if(!(event.target instanceof Element)||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        const link=event.target.closest("a[href]");
        if(!link||link.target&&link.target!=="_self"||link.hasAttribute("download"))return;
        const raw=link.getAttribute("href");
        if(!raw||/^(#|mailto:|tel:|javascript:|data:)/i.test(raw))return;
        let target;
        try{target=new URL(raw,document.baseURI);}catch(_){return;}
        if(target.origin!==location.origin||!target.pathname.startsWith(BASE))return;
        if(target.pathname===location.pathname&&target.search===location.search)return;
        // Only animate actual document navigation, not media or downloadable assets.
        if(!target.pathname.endsWith(".html")&&!target.pathname.endsWith("/"))return;
        event.preventDefault();navigate(target.href);
    },false);
    function initialize(){createLoader();sync();}
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initialize,{once:true});
    else initialize();
    window.addEventListener("pageshow",()=>{moving=false;hideLoader();sync();});
})();
