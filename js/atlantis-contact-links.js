/* Shared device-language entry point. */
;(function(){if(window.__ATLANTIS_LANGUAGE_V1__||document.getElementById("atl-language-loader")||document.querySelector('script[src$="/js/atlantis-language.js"]'))return;const s=document.createElement("script");s.id="atl-language-loader";s.src="/js/atlantis-language.js";s.async=true;document.head.appendChild(s);})();
/* Atlantis official contact network — one accessible set of links for every public page. */
(function () {
  "use strict";
  if (window.__ATLANTIS_CONTACT_NETWORK__) return;
  window.__ATLANTIS_CONTACT_NETWORK__ = true;
  const links = {"site":"https://atlantistoursegypt.com/","email":"mailto:info@atlantistoursegypt.com","whatsapp":"https://wa.me/201557745501","facebook":"https://www.facebook.com/827033793830775","instagram":"https://www.instagram.com/atlantis.tours32/","tiktok":"https://www.tiktok.com/@atlantistours0","youtube":"https://www.youtube.com/@atlantistoursegypt"};
  // Brand glyphs from Simple Icons (CC0 1.0; https://github.com/simple-icons/simple-icons/tree/develop/icons).
  // The trademarks identify the actual official account destinations; no third-party assets are loaded.
  const socialPaths = {"whatsapp":"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z","facebook":"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z","instagram":"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077","tiktok":"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z","youtube":"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"};
  function socialIcon(key) {
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");
    const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d",socialPaths[key]);path.setAttribute("fill","currentColor");svg.appendChild(path);return svg;
  }
  const words = {"en":["Connect with Atlantis","Email us","Official website","Contact us"],"de":["Kontakt zu Atlantis","E-Mail","Offizielle Website","Kontakt"],"ru":["Связаться с Atlantis","Электронная почта","Официальный сайт","Контакты"],"fr":["Contactez Atlantis","E-mail","Site officiel","Nous contacter"],"pl":["Kontakt z Atlantis","E-mail","Oficjalna strona","Kontakt"],"it":["Contatta Atlantis","E-mail","Sito ufficiale","Contattaci"],"es":["Contacta con Atlantis","Correo electrónico","Sitio web oficial","Contacto"],"ar":["تواصل مع أتلانتس","البريد الإلكتروني","الموقع الرسمي","تواصل معنا"],"cs":["Kontaktujte Atlantis","E-mail","Oficiální web","Kontakt"],"tr":["Atlantis ile iletişime geçin","E-posta","Resmî web sitesi","İletişim"]};
  const css = "#atl-contact-network{box-sizing:border-box;width:min(100%,1100px);max-width:100%;margin:22px auto 12px;padding:20px 22px;background:#102631;color:#e8f1f0;border:1px solid #2b4751;border-radius:16px;clear:both;text-align:start;font:400 15px/1.55 Lato,system-ui,sans-serif;overflow-wrap:anywhere}#atl-contact-network *{box-sizing:border-box}#atl-contact-network .atl-cn-title{margin:0 0 12px;font-size:19px;font-weight:600;color:#e9d2a9}#atl-contact-network .atl-cn-row{display:flex;flex-wrap:wrap;gap:9px;align-items:center}#atl-contact-network a{display:inline-flex;align-items:center;justify-content:center;min-height:42px;max-width:100%;margin:0;padding:9px 13px;background:#173541;color:#eaf3f1;text-decoration:none;border:1px solid #38525d;border-radius:9px;line-height:1.3;font-size:14px;font-weight:500;white-space:normal;overflow-wrap:anywhere}#atl-contact-network a:hover{border-color:#c6a675;color:#f5ddb4}#atl-contact-network a:focus-visible{outline:2px solid #e5bf81;outline-offset:3px}#atl-contact-network a.atl-cn-email{color:#a5e1d9;border-color:#477f7d}#atl-contact-network a.atl-cn-website{color:#efdbb5}.atl-direct-email{max-width:100%;overflow-wrap:anywhere}.atl-booking-email{display:block;margin:10px 0 0;overflow-wrap:anywhere;color:#75c9c5;text-decoration:underline;text-underline-offset:3px}@media(max-width:520px){#atl-contact-network{padding:16px 12px;margin:16px auto 8px;border-radius:12px}#atl-contact-network .atl-cn-title{font-size:17px}#atl-contact-network a{font-size:13px;padding:9px 10px;min-height:40px}#atl-contact-network .atl-cn-email,#atl-contact-network .atl-cn-website{flex:1 1 100%;justify-content:flex-start}}#atl-contact-network a.atl-cn-social{width:44px;height:44px;min-width:44px;min-height:44px;flex:0 0 44px;padding:0;position:relative}html[data-atl-home-appearance=day] #atl-contact-network a.atl-cn-social{background:#173541!important;border-color:#38525d!important}#atl-contact-network .atl-cn-social svg{display:block;width:22px;height:22px;flex:none;color:var(--atl-cn-brand,#eaf3f1)}#atl-contact-network .atl-cn-social-whatsapp{--atl-cn-brand:#25d366}#atl-contact-network .atl-cn-social-facebook{--atl-cn-brand:#83b6ff}#atl-contact-network .atl-cn-social-instagram{--atl-cn-brand:#ff9cc6}#atl-contact-network .atl-cn-social-tiktok{--atl-cn-brand:#fff}#atl-contact-network .atl-cn-social-youtube{--atl-cn-brand:#ff6d6d}#atl-contact-network .atl-cn-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}";
  function locale() {
    const path = location.pathname.match(/^\/(de|ru|fr|pl|it|es|ar|cs|tr)(?:\/|$)/);
    const assistant = location.pathname.match(/assistant-(de|ru|fr|pl|it|es|ar|cs|tr)\.html$/);
    const language = (document.documentElement.lang || "").toLowerCase().split("-")[0];
    return path ? path[1] : assistant ? assistant[1] : (words[language] ? language : "en");
  }
  function render() {
    if (!document.body) return;
    const lang=locale(), t=words[lang];
    if (!document.getElementById("atl-contact-network-style")) {
      const style=document.createElement("style");style.id="atl-contact-network-style";style.textContent=css;document.head.appendChild(style);
    }
    // Keep legacy social navigation destinations aligned with the canonical profiles.
    document.querySelectorAll('a[href*="facebook.com/share/19mUP7fJPk"]').forEach(a=>a.href=links.facebook);
    document.querySelectorAll('a[href^="https://www.tiktok.com/@atlantistours0?"]').forEach(a=>a.href=links.tiktok);
    let section=document.getElementById("atl-contact-network");
    if (section && section.dataset.locale===lang) return;
    if (!section) {
      section=document.createElement("section");section.id="atl-contact-network";section.setAttribute("aria-labelledby","atl-cn-heading");
      const oldSocial=document.querySelector("footer .footer-social");
      const footer=document.querySelector(".atl-footer-shell") || document.querySelector("footer");
      if(oldSocial) {
        oldSocial.replaceChildren(section);
      } else if(footer) {
        footer.insertAdjacentElement("beforebegin",section);
      } else if(document.querySelector("main.card")) {
        document.querySelector("main.card").appendChild(section);
      } else {
        document.body.appendChild(section);
      }
    }
    section.dataset.locale=lang;
    section.lang=lang;section.dir=lang==="ar"?"rtl":"ltr";
    const title=document.createElement("h2");title.className="atl-cn-title";title.id="atl-cn-heading";title.textContent=t[0];
    const row=document.createElement("div");row.className="atl-cn-row";
    const contact=links.site+(lang==="en"?"":lang+"/")+"contact.html";
    const items=[
      [links.email,"info@atlantistoursegypt.com","atl-cn-email",t[1]+": info@atlantistoursegypt.com"],
      [links.whatsapp,"WhatsApp","atl-cn-social atl-cn-social-whatsapp", "WhatsApp", "whatsapp"],
      [links.facebook,"Facebook","atl-cn-social atl-cn-social-facebook", "Facebook", "facebook"],
      [links.instagram,"Instagram","atl-cn-social atl-cn-social-instagram", "Instagram", "instagram"],
      [links.tiktok,"TikTok","atl-cn-social atl-cn-social-tiktok", "TikTok", "tiktok"],
      [links.youtube,"YouTube","atl-cn-social atl-cn-social-youtube", "YouTube", "youtube"],
      [contact,t[3],"",t[3]]
    ];
    items.forEach(([href,text,cls,label,icon])=>{
      const a=document.createElement("a");a.href=href;a.setAttribute("aria-label",label);
      if(cls)a.className=cls;
      if(icon){
        a.title=label;a.appendChild(socialIcon(icon));
        const name=document.createElement("span");name.className="atl-cn-sr";name.textContent=text;a.appendChild(name);
      }else{a.textContent=text;}
      if(/^https:\/\//.test(href)&&!href.startsWith(links.site)){a.target="_blank";a.rel="noopener noreferrer";}
      if(cls==="atl-cn-email")a.dir="ltr";
      row.appendChild(a);
    });
    section.replaceChildren(title,row);
  }
  function init(){render();new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Site-wide watermark: keep media independent of the shared contact footer. */
;(function(){if(window.__ATLANTIS_MEDIA_WATERMARK__||document.getElementById("atl-media-watermark-loader"))return;const s=document.createElement("script");s.id="atl-media-watermark-loader";const cur=document.currentScript;s.src=cur&&cur.src?new URL("atlantis-watermark.js",cur.src).href:"/js/atlantis-watermark.js";s.async=true;document.head.appendChild(s);})();

/* Keep the older public library and inspiration pages on the same customer shell.
   Their actual reader/film logic is not touched. Only exact public routes opt in. */
;(()=>{
 "use strict";
 const path=location.pathname.replace(/^\/(?:ar|de|ru|fr|pl|it|es|cs|tr)\//,"/");
 const library=path==="/stories.html",inspiration=location.pathname==="/travel-inspiration.html";
 if(!library&&!inspiration)return;
 function init(){
  if(document.querySelector("[data-atl-shell]"))return;
  const root=document.documentElement,lang=(root.lang||"en").split("-")[0];
  const old=library?document.querySelector("body>header.mast"):document.querySelector("body>header");
  const brand=library?old?.querySelector(".brand"):old?.querySelector("nav b a");
  const oldNav=library?document.querySelector("body>nav.nav"):null;
  const links=library?[...(old?.querySelectorAll(".langs a[hreflang]")||[])]:[];
  if(!old||!brand||(library&&links.length!==10))return;
  root.classList.add("atl-unified",library?"atl-library":"atl-inspiration");
  const names={en:"English",ar:"العربية",de:"Deutsch",fr:"Français",es:"Español",it:"Italiano",pl:"Polski",cs:"Čeština",ru:"Русский",tr:"Türkçe"};
  const labels={en:"Choose language",ar:"اختر اللغة",de:"Sprache wählen",fr:"Choisir la langue",es:"Elegir idioma",it:"Scegli la lingua",pl:"Wybierz język",cs:"Zvolte jazyk",ru:"Выбрать язык",tr:"Dil seçin"};
  const el=(tag,cls)=>{const n=document.createElement(tag);n.className=cls;return n;};
  const shell=el("div","atl-shell");shell.dataset.atlShell="1";shell.setAttribute("role","banner");
  const quick=el("div","atl-quick"),menu=el("nav","atl-menu"),row=el("div","atl-brand-row"),slot=el("div","atl-controls");slot.dataset.atlControls="1";
  if(inspiration){
   const title=brand.textContent;const logo=document.createElement("img");logo.src="/assets/images/atlantis-logo-ui-144-v1.webp";logo.alt="Atlantis";logo.width=46;logo.height=46;const span=document.createElement("span");span.textContent=title;brand.replaceChildren(logo,span);
   // This page is genuinely English-only; no invented translated page URLs.
   const a=document.createElement("a");a.href="/travel-inspiration.html";a.lang="en";a.hreflang="en";a.setAttribute("aria-current","page");links.push(a);
  }
  brand.classList.add("atl-brand-link");row.append(brand,slot);
  const details=el("details","atl-language"),summary=document.createElement("summary"),list=document.createElement("ul");
  summary.textContent=lang.toUpperCase();summary.setAttribute("aria-label",labels[lang]||labels.en);
  for(const a of links){const code=a.hreflang;a.textContent=names[code]||a.textContent;a.dataset.atlLang=code;const li=document.createElement("li");li.append(a);list.append(li);}
  details.append(summary,list);row.append(details);shell.append(quick,row,menu);
  old.before(shell);old.hidden=true;if(oldNav)oldNav.hidden=true;
  // Existing language hrefs and canonical metadata remain exactly as published.
  for(const href of ["/css/atlantis-unified.css","/css/atlantis-legacy-public.css"]){
   if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(l=>l.getAttribute("href")===href)){
    const l=document.createElement("link");l.rel="stylesheet";l.href=href;document.head.append(l);
   }
  }
  if(!document.querySelector('script[src$="/js/atlantis-unified.js"]')){
   const s=document.createElement("script");s.src="/js/atlantis-unified.js";s.async=false;document.head.append(s);
  }
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
