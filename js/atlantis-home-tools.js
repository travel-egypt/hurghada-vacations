(() => {
  "use strict";
  function setup() {
    const shell = document.querySelector("[data-atl-shell]");
    const source = shell?.querySelector(".atl-brand-row > .atl-plan-tools");
    if (!source) return;
    const row = shell.querySelector(".atl-compact-actions");
    const menu = row?.querySelector(".atl-menu-toggle");
    let mobile;
    if (row && menu) {
      mobile = source.cloneNode(true);
      mobile.classList.add("atl-plan-tools-mobile");
      mobile.removeAttribute("id");
      row.append(mobile);
      shell.classList.add("atl-tools-ready");
      mobile.addEventListener("toggle", () => {
        if (mobile.open && menu.getAttribute("aria-expanded") === "true") menu.click();
      });
      menu.addEventListener("click", () => { if (menu.getAttribute("aria-expanded") === "true") mobile.open = false; });
    }
    const instances = [source, mobile].filter(Boolean);
    function openAnchoredTools() {
      if (window.location.hash !== "#digital-tools") return;
      const current = instances.find(control => control.getClientRects().length);
      if (current) current.open = true;
    }
    window.addEventListener("hashchange", openAnchoredTools);
    openAnchoredTools();
    document.addEventListener("click", event => {
      for (const control of instances) if (control.open && !control.contains(event.target)) control.open = false;
    });
    shell.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const current = instances.find(control => control.open && control.getClientRects().length);
      if (!current) return;
      current.open = false;
      current.querySelector("summary")?.focus();
    });
  }
  if (document.readyState !== "complete") document.addEventListener("DOMContentLoaded", setup, {once:true});
  else setup();
})();
