/* Shared device-language entry point. */
;(function(){if(window.__ATLANTIS_LANGUAGE_V1__||document.getElementById("atl-language-loader")||document.querySelector('script[src$="/js/atlantis-language.js"]'))return;const s=document.createElement("script");s.id="atl-language-loader";s.src="/js/atlantis-language.js";s.async=true;document.head.appendChild(s);})();
/* Atlantis official contact network — one accessible set of links for every public page. */
(function () {
  "use strict";
  if (window.__ATLANTIS_CONTACT_NETWORK__) return;
  window.__ATLANTIS_CONTACT_NETWORK__ = true;
  const links = {"site":"https://atlantistoursegypt.com/","email":"mailto:info@atlantistoursegypt.com","whatsapp":"https://wa.me/201557745501","facebook":"https://www.facebook.com/827033793830775","instagram":"https://www.instagram.com/atlantis.tours32/","tiktok":"https://www.tiktok.com/@atlantistours0","youtube":"https://www.youtube.com/@atlantistoursegypt"};
  const words = {"en":["Connect with Atlantis","Email us","Official website","Contact us"],"de":["Kontakt zu Atlantis","E-Mail","Offizielle Website","Kontakt"],"ru":["Связаться с Atlantis","Электронная почта","Официальный сайт","Контакты"],"fr":["Contactez Atlantis","E-mail","Site officiel","Nous contacter"],"pl":["Kontakt z Atlantis","E-mail","Oficjalna strona","Kontakt"],"it":["Contatta Atlantis","E-mail","Sito ufficiale","Contattaci"],"es":["Contacta con Atlantis","Correo electrónico","Sitio web oficial","Contacto"],"ar":["تواصل مع أتلانتس","البريد الإلكتروني","الموقع الرسمي","تواصل معنا"],"cs":["Kontaktujte Atlantis","E-mail","Oficiální web","Kontakt"],"tr":["Atlantis ile iletişime geçin","E-posta","Resmî web sitesi","İletişim"]};
  const css = "#atl-contact-network{box-sizing:border-box;width:min(100%,1100px);max-width:100%;margin:22px auto 12px;padding:20px 22px;background:#102631;color:#e8f1f0;border:1px solid #2b4751;border-radius:16px;clear:both;text-align:start;font:400 15px/1.55 Lato,system-ui,sans-serif;overflow-wrap:anywhere}#atl-contact-network *{box-sizing:border-box}#atl-contact-network .atl-cn-title{margin:0 0 12px;font-size:19px;font-weight:600;color:#e9d2a9}#atl-contact-network .atl-cn-row{display:flex;flex-wrap:wrap;gap:9px;align-items:center}#atl-contact-network a{display:inline-flex;align-items:center;justify-content:center;min-height:42px;max-width:100%;margin:0;padding:9px 13px;background:#173541;color:#eaf3f1;text-decoration:none;border:1px solid #38525d;border-radius:9px;line-height:1.3;font-size:14px;font-weight:500;white-space:normal;overflow-wrap:anywhere}#atl-contact-network a:hover{border-color:#c6a675;color:#f5ddb4}#atl-contact-network a:focus-visible{outline:2px solid #e5bf81;outline-offset:3px}#atl-contact-network a.atl-cn-email{color:#a5e1d9;border-color:#477f7d}#atl-contact-network a.atl-cn-website{color:#efdbb5}.atl-direct-email{max-width:100%;overflow-wrap:anywhere}.atl-booking-email{display:block;margin:10px 0 0;overflow-wrap:anywhere;color:#75c9c5;text-decoration:underline;text-underline-offset:3px}@media(max-width:520px){#atl-contact-network{padding:16px 12px;margin:16px auto 8px;border-radius:12px}#atl-contact-network .atl-cn-title{font-size:17px}#atl-contact-network a{font-size:13px;padding:9px 10px;min-height:40px}#atl-contact-network .atl-cn-email,#atl-contact-network .atl-cn-website{flex:1 1 100%;justify-content:flex-start}}";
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
    // Replace the legacy Facebook share link wherever it appears in public navigation.
    document.querySelectorAll('a[href*="facebook.com/share/19mUP7fJPk"]').forEach(a=>a.href=links.facebook);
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
    const homepage=links.site+(lang==="en"?"":lang+"/index.html");
    const contact=links.site+(lang==="en"?"":lang+"/")+"contact.html";
    const items=[
      [links.email,"info@atlantistoursegypt.com","atl-cn-email",t[1]+": info@atlantistoursegypt.com"],
      [homepage,"atlantistoursegypt.com","atl-cn-website",t[2]],
      [links.whatsapp,"WhatsApp","", "WhatsApp"],
      [links.facebook,"Facebook","", "Facebook"],
      [links.instagram,"Instagram","", "Instagram"],
      [links.tiktok,"TikTok","", "TikTok"],
      [links.youtube,"YouTube","", "YouTube"],
      [contact,t[3],"",t[3]]
    ];
    items.forEach(([href,text,cls,label])=>{
      const a=document.createElement("a");a.href=href;a.textContent=text;a.setAttribute("aria-label",label);
      if(cls)a.className=cls;
      if(/^https:\/\//.test(href)&&!href.startsWith(links.site)){a.target="_blank";a.rel="noopener noreferrer";}
      if(cls==="atl-cn-email"||cls==="atl-cn-website")a.dir="ltr";
      row.appendChild(a);
    });
    section.replaceChildren(title,row);
  }
  function init(){render();new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Site-wide watermark: keep media independent of the shared contact footer. */
;(function(){if(window.__ATLANTIS_MEDIA_WATERMARK__||document.getElementById("atl-media-watermark-loader"))return;const s=document.createElement("script");s.id="atl-media-watermark-loader";const cur=document.currentScript;s.src=cur&&cur.src?new URL("atlantis-watermark.js",cur.src).href:"/js/atlantis-watermark.js";s.async=true;document.head.appendChild(s);})();
