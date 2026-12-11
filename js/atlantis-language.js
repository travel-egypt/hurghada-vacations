/* Atlantis language matching — local browser/device preferences, no geolocation or API. */
(function () {
  "use strict";
  if (window.__ATLANTIS_LANGUAGE_V1__) return;
  window.__ATLANTIS_LANGUAGE_V1__ = true;
  const supported = new Set(["en","de","ru","fr","pl","it","es","ar","cs","tr"]);
  const preferenceKey = "atlantis_language_choice_v1";
  const attemptKey = "atlantis_language_redirect_v1";
  const normalise = value => String(value || "").toLowerCase().split(/[-_]/)[0];
  const valid = value => supported.has(normalise(value)) ? normalise(value) : "";
  function get(store, key) { try { return window[store].getItem(key) || ""; } catch (_) { return ""; } }
  function set(store, key, value) { try { window[store].setItem(key, value); return true; } catch (_) { return false; } }
  function remember(code) {
    if (!supported.has(code)) return;
    set("localStorage", preferenceKey, code);
    set("sessionStorage", preferenceKey, code);
  }
  function preferred() {
    return valid(get("localStorage", preferenceKey)) || valid(get("sessionStorage", preferenceKey));
  }
  function pathLanguage(path) {
    const first = path.match(/^\/(de|ru|fr|pl|it|es|ar|cs|tr)(?:\/|$)/);
    const assistant = path.match(/\/assistant-(de|ru|fr|pl|it|es|ar|cs|tr)\.html$/);
    return first ? first[1] : assistant ? assistant[1] : "en";
  }
  function deviceLanguage() {
    const ordered = Array.from(navigator.languages || []);
    if (navigator.language) ordered.push(navigator.language);
    return ordered.map(valid).find(Boolean) || "en";
  }
  // Persist only explicit choices, not the language of every page visited.
  document.addEventListener("click", event => {
    const target = event.target && event.target.closest && event.target.closest("a[data-atl-lang],a[hreflang],.lang-btn[data-lang]");
    if (!target) return;
    const code = valid(target.getAttribute("data-atl-lang") || target.getAttribute("hreflang") || target.getAttribute("data-lang"));
    if (code) remember(code);
  }, true);
  document.addEventListener("change", event => {
    const el = event.target;
    if (!el || el.tagName !== "SELECT") return;
    if (location.pathname.startsWith("/atlantis-assistant/") || (el.closest && el.closest("form"))) return; // chat/booking language fields aren't site preferences
    const known = ["atlantisLanguageSelect","lang","langSelect","languageSelect"].includes(el.id);
    const options = Array.from(el.options || []).map(option => valid(option.value));
    const localePicker = options.length >= 3 && options.every(Boolean) && options.includes("en");
    if (!known && !localePicker) return;
    const code = valid(el.value);
    if (code) remember(code);
  }, true);
  function matchLanding() {
    if (navigator.onLine === false) return;
    const pageLanguage = pathLanguage(location.pathname);
    if (valid(document.documentElement.lang) !== pageLanguage) return;
    let navigation;
    try { navigation = performance.getEntriesByType("navigation")[0]; } catch (_) {}
    if (navigation && ["reload","back_forward"].includes(navigation.type)) return;
    let internal = null;
    try { if (document.referrer) { const from = new URL(document.referrer); if (from.origin === location.origin) internal = from; } } catch (_) {}
    // Keep explicitly localized landing URLs in the requested language.
    // Older links to English pages can still inherit the language of the previous page.
    if (pageLanguage !== "en") return;
    const saved = preferred();
    const choice = internal ? (saved === "en" ? "en" : pathLanguage(internal.pathname)) : (saved || deviceLanguage());
    if (choice === pageLanguage) return;
    // Only follow an explicitly declared same-page language alternate; never guess a path.
    const alternate = Array.from(document.querySelectorAll('link[rel="alternate"][hreflang][href]'))
      .find(link => normalise(link.getAttribute("hreflang")) === choice);
    if (!alternate) return;
    let destination;
    try { destination = new URL(alternate.getAttribute("href"), location.href); } catch (_) { return; }
    if (destination.origin !== location.origin || !/^https?:$/.test(destination.protocol) ||
        pathLanguage(destination.pathname) !== choice || destination.pathname === location.pathname) return;
    // A redirect to English can carry the original localized page as its referrer.
    // Treat home-page URLs with and without index.html as equivalent.
    const pagePath = path => path.replace(/\/index\.html$/, "/");
    if (internal && pagePath(internal.pathname) === pagePath(destination.pathname)) return;
    destination.search = location.search;
    destination.hash = location.hash;
    // Guard against a bad alternate or an unexpected server redirect loop.
    const previous = get("sessionStorage", attemptKey);
    const signature = location.pathname + "|" + destination.pathname;
    if (previous) {
      try { const a = JSON.parse(previous); if (a.signature === signature && Date.now() - a.at < 30000) return; } catch (_) {}
    }
    set("sessionStorage", attemptKey, JSON.stringify({signature,at:Date.now()}));
    location.replace(destination.href);
  }
  matchLanding();
})();
