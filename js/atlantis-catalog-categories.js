/* Hide the initial full grid while category controls initialize. Keep a no-JS/error fallback. */
(() => {
  const root = document.documentElement;
  if (!root.classList) return;
  root.classList.add("atl-catalog-loading");
  window.setTimeout(() => root.classList.remove("atl-catalog-loading"), 6500);
})();
