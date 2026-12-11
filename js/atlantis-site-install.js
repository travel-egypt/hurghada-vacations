(() => {
  "use strict";
  let offer = null, prompting = false;
  const installed = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const hide = () => { const box = document.querySelector("[data-atl-site-install]"); if (box) box.hidden = true; };
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    if (!installed() && !prompting) offer = event;
  });
  window.addEventListener("appinstalled", () => { offer = null; hide(); });
  function setup() {
    const box = document.querySelector("[data-atl-site-install]");
    const details = box?.querySelector("details");
    if (!details) return;
    if (installed()) { hide(); return; }
    details.querySelector("summary").addEventListener("click", async click => {
      if (!offer) return; // Native disclosure provides manual instructions without a browser prompt.
      click.preventDefault();
      if (prompting) return;
      const current = offer; offer = null; prompting = true;
      try {
        await current.prompt();
        const choice = await current.userChoice;
        if (choice?.outcome === "accepted") hide();
        else details.open = true;
      } catch (_) { details.open = true; }
      finally { prompting = false; }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup, {once:true});
  else setup();
})();

(() => {
  "use strict";
  const buttons = [...document.querySelectorAll("[data-atl-home-theme]")];
  if (!buttons.length) return;
  const key = "atlantis_home_appearance";
  function apply(mode) {
    document.documentElement.dataset.atlHomeAppearance = mode;
    for (const btn of buttons) btn.setAttribute("aria-pressed", String(btn.dataset.atlHomeTheme === mode));
  }
  try { apply(localStorage.getItem(key) === "day" ? "day" : "night"); } catch (_) { apply("night"); }
  for (const btn of buttons) btn.addEventListener("click", () => {
    const mode = btn.dataset.atlHomeTheme === "day" ? "day" : "night";
    apply(mode);
    try { localStorage.setItem(key, mode); } catch (_) {}
  });
})();
