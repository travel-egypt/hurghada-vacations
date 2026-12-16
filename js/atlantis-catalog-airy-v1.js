/* Reuse the existing accessible menu, without replacing its event handlers or links. */
(function(){
 "use strict";
 function compact(){
  const shell=document.querySelector(".atl-shell.atl-compact-ready:not(.atl-consistent-nav)");
  if(!shell||shell.classList.contains("atl-catalog-nav-ready"))return;
  const brand=shell.querySelector(".atl-brand-row"), actions=shell.querySelector(".atl-compact-actions"), toggle=actions&&actions.querySelector(".atl-menu-toggle");
  if(!brand||!toggle)return;
  const label=toggle.textContent.replace(/^\s*[☰×]\s*/, "").trim()||"Menu";
  toggle.setAttribute("aria-label",label);
  toggle.classList.add("atl-catalog-nav-toggle");
  brand.appendChild(toggle);
  actions.classList.add("atl-catalog-sub-actions");
  // Keep the translated menu label for assistive technology; visually just use its icon.
  function syncIcon(){const text=toggle.getAttribute("aria-expanded")==="true"?"×":"☰";if(toggle.textContent!==text)toggle.textContent=text;}
  syncIcon();
  new MutationObserver(syncIcon).observe(toggle,{attributes:true,attributeFilter:["aria-expanded"]});
  shell.classList.add("atl-catalog-nav-ready");
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",compact,{once:true});else compact();
})();
