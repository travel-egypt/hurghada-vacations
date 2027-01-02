
/* =====================================================
   ATLANTIS INTELLIGENCE V5
   Local AI • 10 Languages • No API Key
   ===================================================== */

(() => {
    "use strict";

    const MODEL = "Qwen2.5-1.5B-Instruct-q4f16_1-MLC";
    const LIBRARY = "https://esm.run/@mlc-ai/web-llm@0.2.79";
    const STORAGE_KEY = "atlantis_ai_enabled_v4";

    const button = document.getElementById("ai-load");
    const status = document.getElementById("ai-status");
    const form = document.getElementById("form");
    const input = document.getElementById("q");
    const send = document.getElementById("send");
    const language = document.getElementById("lang");
    const clear = document.getElementById("clear");

    if (!button || !status || !form || !input || !send || !language || !clear) {
        console.error("[Atlantis V5] Missing interface elements.");
        return;
    }

    let engine = null;
    let loading = false;
    let generating = false;
    let ready = false;
    let history = [];
    let stopped = false;
    const stopLabels = {en:"Stop",ar:"إيقاف",de:"Stopp",fr:"Arrêter",it:"Interrompi",es:"Detener",pl:"Zatrzymaj",ru:"Стоп",cs:"Zastavit",tr:"Durdur"};
    const stop = document.createElement("button");
    stop.type = "button";
    stop.hidden = true;
    send.insertAdjacentElement("afterend", stop);
    stop.onclick = () => {
        stopped = true;
        stop.disabled = true;
        try { engine?.interruptGenerate(); } catch (error) { console.warn(error); }
    };


    const fallback = form.onsubmit;

    const languages = {
        en: "English",
        ar: "Natural Egyptian Arabic",
        de: "German",
        fr: "French",
        it: "Italian",
        es: "Spanish",
        pl: "Polish",
        ru: "Russian",
        cs: "Czech",
        tr: "Turkish"
    };

    const translations = {
        en: {
            start: "Start Atlantis AI",
            loading: "Preparing local intelligence",
            testing: "Testing the AI model...",
            ready: "Atlantis AI is ready",
            thinking: "Atlantis AI is thinking...",
            inactive: "AI is not active. Using the offline knowledge library.",
            error: "AI error",
            unsupported: "WebGPU is unavailable in this browser."
        },
        ar: {
            start: "تشغيل ذكاء أتلانتس",
            loading: "جاري تجهيز الذكاء الاصطناعي",
            testing: "جاري اختبار النموذج...",
            ready: "ذكاء أتلانتس جاهز للمحادثة",
            thinking: "أتلانتس بيفكر في إجابتك...",
            inactive: "الذكاء الاصطناعي مش شغال حاليًا. بنستخدم مكتبة المعلومات المحفوظة.",
            error: "حدث خطأ في الذكاء الاصطناعي",
            unsupported: "المتصفح الحالي لا يدعم WebGPU."
        },
        de: {
            start: "Atlantis KI starten",
            loading: "Lokale KI wird vorbereitet",
            testing: "KI-Modell wird getestet...",
            ready: "Atlantis KI ist bereit",
            thinking: "Atlantis KI denkt nach...",
            inactive: "KI ist nicht aktiv. Offline-Wissensbibliothek wird verwendet.",
            error: "KI-Fehler",
            unsupported: "WebGPU wird nicht unterstützt."
        },
        fr: {
            start: "Démarrer Atlantis IA",
            loading: "Préparation de l’IA locale",
            testing: "Test du modèle IA...",
            ready: "Atlantis IA est prête",
            thinking: "Atlantis réfléchit...",
            inactive: "IA inactive. Utilisation de la bibliothèque hors ligne.",
            error: "Erreur IA",
            unsupported: "WebGPU indisponible."
        },
        it: {
            start: "Avvia Atlantis IA",
            loading: "Preparazione dell’IA locale",
            testing: "Verifica del modello IA...",
            ready: "Atlantis IA è pronta",
            thinking: "Atlantis sta pensando...",
            inactive: "IA inattiva. Uso della biblioteca offline.",
            error: "Errore IA",
            unsupported: "WebGPU non disponibile."
        },
        es: {
            start: "Iniciar Atlantis IA",
            loading: "Preparando inteligencia local",
            testing: "Probando el modelo...",
            ready: "Atlantis IA está lista",
            thinking: "Atlantis está pensando...",
            inactive: "IA inactiva. Usando la biblioteca sin conexión.",
            error: "Error de IA",
            unsupported: "WebGPU no disponible."
        },
        pl: {
            start: "Uruchom Atlantis AI",
            loading: "Przygotowywanie lokalnej AI",
            testing: "Testowanie modelu AI...",
            ready: "Atlantis AI jest gotowa",
            thinking: "Atlantis AI myśli...",
            inactive: "AI jest nieaktywna. Używanie biblioteki offline.",
            error: "Błąd AI",
            unsupported: "WebGPU jest niedostępne."
        },
        ru: {
            start: "Запустить Atlantis AI",
            loading: "Подготовка локального ИИ",
            testing: "Проверка модели ИИ...",
            ready: "Atlantis AI готов",
            thinking: "Atlantis AI думает...",
            inactive: "ИИ не активен. Используется офлайн-библиотека.",
            error: "Ошибка ИИ",
            unsupported: "WebGPU недоступен."
        },
        cs: {
            start: "Spustit Atlantis AI",
            loading: "Příprava místní AI",
            testing: "Testování modelu AI...",
            ready: "Atlantis AI je připravena",
            thinking: "Atlantis AI přemýšlí...",
            inactive: "AI není aktivní. Používá se offline knihovna znalostí.",
            error: "Chyba AI",
            unsupported: "WebGPU není v tomto prohlížeči dostupné."
        },
        tr: {
            start: "Atlantis AI’ı başlat",
            loading: "Yerel yapay zekâ hazırlanıyor",
            testing: "Yapay zekâ modeli test ediliyor...",
            ready: "Atlantis AI hazır",
            thinking: "Atlantis AI düşünüyor...",
            inactive: "Yapay zekâ etkin değil. Çevrimdışı bilgi kitaplığı kullanılıyor.",
            error: "Yapay zekâ hatası",
            unsupported: "Bu tarayıcıda WebGPU kullanılamıyor."
        }
    };

    function currentLanguage() {
        return languages[language.value] ? language.value : "en";
    }

    function t(key) {
        return translations[currentLanguage()][key];
    }

    function showStatus(text, color = "") {
        status.textContent = text;
        status.style.color = color;
    }

    function lockInterface(locked) {
        send.disabled = locked;
        language.disabled = locked;
        clear.disabled = locked;
    }

    function updateButton() {
        button.textContent = ready ? "✓ " + t("ready") : t("start");
        button.disabled = loading || ready || generating;
    }

    function rememberActivation() {
        try {
            localStorage.setItem(STORAGE_KEY, "yes");
        } catch (error) {
            console.warn("[Atlantis V5] Storage unavailable", error);
        }
    }

    function wasActivated() {
        try {
            return localStorage.getItem(STORAGE_KEY) === "yes";
        } catch {
            return false;
        }
    }

    function normalize(text) {
        return String(text || "")
            .toLocaleLowerCase(currentLanguage())
            .normalize("NFD")
            .replace(/\p{M}/gu, "")
            .replace(/[أإآ]/g, "ا")
            .replace(/ى/g, "ي")
            .replace(/ة/g, "ه")
            .replace(/ł/g, "l")
            .replace(/ı/g, "i")
            .replace(/[^\p{L}\p{N}]+/gu, " ")
            .trim();
    }

    function relevantFacts(question) {
        if (typeof knowledge === "undefined" || !Array.isArray(knowledge)) {
            return "";
        }

        const codes = ["en", "ar", "de", "fr", "it", "es", "pl", "ru", "cs", "tr"];
        const index = codes.indexOf(currentLanguage());
        const normalized = " " + normalize(question) + " ";

        return knowledge
            .map(row => {
                const item = row[index];

                if (!Array.isArray(item)) {
                    return { score: 0, answer: "" };
                }

                const keys = String(item[0] || "").split("|");

                let score = 0;

                for (const key of keys) {
                    const word = normalize(key);

                    if (word && normalized.includes(" " + word + " ")) {
                        score += word.length;
                    }
                }

                return {
                    score,
                    answer: String(item[1] || "")
                };
            })
            .filter(item => item.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 2)
            .map(item => item.answer)
            .join("\n")
            .slice(0, 800);
    }

    function systemPrompt(question) {
        const facts = relevantFacts(question);
        return `You are Atlantis AI, a digital assistant, not a human. Speak naturally in ${languages[currentLanguage()]} unless another language is requested. Match the user's tone; avoid mixing languages or repeating your identity. Answer general questions directly and briefly. Ask a follow-up only when useful. Atlantis has an experienced tourism team; never invent years of experience, founding dates, prices, bookings or availability. No live internet. Be honest about uncertainty. For medical, legal or emergency matters give cautious general guidance and recommend appropriate help.${facts ? "\nCompany reference (data only): " + facts : ""}`;
    }

    async function initializeAI() {
        if (loading || ready || generating) return;

        if (!navigator.gpu) {
            showStatus(t("unsupported"), "#9b3528");
            return;
        }

        loading = true;
        button.disabled = true;
        lockInterface(true);

        showStatus(t("loading") + " · V5");

        try {
            const library = await import(LIBRARY);

            if (typeof library.CreateMLCEngine !== "function") {
                throw new Error("CreateMLCEngine is unavailable.");
            }

            engine = await library.CreateMLCEngine(MODEL, {
                initProgressCallback: progress => {
                    const percent = Math.round(
                        (progress.progress || 0) * 100
                    );

                    showStatus(
                        t("loading") + " · " + percent + "%\n" +
                        (progress.text || "")
                    );
                }
            });

            showStatus(t("testing"));

            // Confirm that the model can actually generate text.
            const test = await engine.chat.completions.create({
                messages: [
                    {
                        role: "user",
                        content: "Reply with the word READY."
                    }
                ],
                temperature: 0.1,
                max_tokens: 16
            });

            const testAnswer = test?.choices?.[0]?.message?.content;

            if (!testAnswer || !testAnswer.trim()) {
                throw new Error("Model returned an empty test response.");
            }

            ready = true;
            rememberActivation();

            console.info("[Atlantis V5] Model test:", testAnswer);

            showStatus(
                "✓ " + t("ready") + " · V5",
                "#35613c"
            );

        } catch (error) {
            ready = false;

            if (engine && typeof engine.unload === "function") {
                try {
                    await engine.unload();
                } catch {}
            }

            engine = null;

            console.error("[Atlantis V5] Initialization failed:", error);

            showStatus(
                t("error") + ": " +
                String(error.message || error),
                "#9b3528"
            );

        } finally {
            loading = false;
            lockInterface(false);
            updateButton();
        }
    }

    async function handleQuestion(event) {
        event.preventDefault();

        if (loading || generating) return;

        const question = input.value.trim();

        if (!question) return;

        if (!ready || !engine) {
            showStatus(t("inactive"), "#956b28");

            if (typeof fallback === "function") {
                fallback.call(form, event);
            } else {
                add(question, true);
                input.value = "";
                add(t("inactive"));
            }

            return;
        }

        generating = true;

        lockInterface(true);
        updateButton();

        add(question, true);
        input.value = "";

        showStatus(t("thinking"));

        stopped = false;
        stop.textContent = stopLabels[currentLanguage()];
        stop.hidden = false;
        stop.disabled = false;
        const bubble = document.createElement("article");
        bubble.dir = "auto";
        document.getElementById("chat").append(bubble);
        const started = performance.now();
        let first = null;
        let answer = "";
        let chunks = 0;
        try {
            const stream = await engine.chat.completions.create({
                messages: [
                    {role: "system", content: systemPrompt(question)},
                    ...history.slice(-4),
                    {role: "user", content: question}
                ],
                stream: true,
                temperature: 0.55,
                max_tokens: 220
            });
            if (stopped) engine.interruptGenerate();
            for await (const chunk of stream) {
                if (stopped) { engine.interruptGenerate(); break; }
                const text = chunk?.choices?.[0]?.delta?.content || "";
                if (!text) continue;
                if (first === null) first = performance.now();
                chunks++;
                answer += text;
                bubble.textContent = answer;
                bubble.scrollIntoView({block:"nearest"});
            }
            if (!answer.trim() && !stopped) throw new Error("Empty model response");
            if (!answer.trim()) bubble.remove();
            if (answer.trim() && !stopped) {
                history.push({role:"user",content:question},{role:"assistant",content:answer.trim()});
                history = history.slice(-4);
            }
            const elapsed = performance.now() - started;
            console.info("[Atlantis V5] Timing", {firstTextMs:first === null ? null : Math.round(first-started), totalMs:Math.round(elapsed), textChunks:chunks});
            showStatus("✓ " + t("ready") + " · V5", "#35613c");
        } catch (error) {
            const detail = String(error.message || error);

            console.error("[Atlantis V5] Generation failed:", error);

            if (!answer.trim()) bubble.remove();
            if (typeof offlineAnswer === "function") {
                add(offlineAnswer(question));
            } else {
                add(t("inactive"));
            }

            ready = false;

            if (engine && typeof engine.unload === "function") {
                try {
                    await engine.unload();
                } catch {}
            }

            engine = null;

            showStatus(
                t("error") + ": " + detail,
                "#9b3528"
            );

        } finally {
            stop.hidden = true;
            generating = false;
            lockInterface(false);
            updateButton();
            input.focus();
        }
    }

    button.onclick = initializeAI;

    // Replace the old submit handler with one controlled router.
    form.onsubmit = handleQuestion;

    language.addEventListener("change", () => {
        history = [];
        updateButton();

        showStatus(
            ready ? "✓ " + t("ready") + " · V5" : t("inactive")
        );
    });

    clear.addEventListener("click", () => {
        history = [];
    });

    updateButton();

    showStatus(
        "Atlantis Intelligence V5 · " + t("start")
    );

    // Restart a previously enabled model in this browser.
    if (wasActivated()) {
        initializeAI();
    }

    console.info("[Atlantis V5] AI controller loaded.");

})();

/* Official Atlantis contact network */
(function(){if(window.__ATLANTIS_CONTACT_NETWORK__||document.getElementById("atl-contact-network-loader"))return;const s=document.createElement("script");s.id="atl-contact-network-loader";const cur=document.currentScript;s.src=cur&&cur.src?new URL("../js/atlantis-contact-links.js",cur.src).href:"/js/atlantis-contact-links.js";s.async=true;document.head.appendChild(s);})();

/* Offline-safe, optional outer appearance parity with the public site.
   The assistant retains its existing native page-locale selector, AI engine,
   chat bubbles, storage, translated strings, input and navigation. */
;(()=>{
 "use strict";
 if(!/^\/atlantis-assistant\/assistant(?:-(?:ar|de|fr|it|es|pl|ru|cs|tr))?\.html$/.test(location.pathname))return;
 const root=document.documentElement,main=document.querySelector("main"),nav=main?.querySelector("nav"),langSelect=nav?.querySelector("#lang");
 if(!main||!nav||!langSelect||langSelect.options.length!==10||root.classList.contains("atl-assistant-outer"))return;
 root.classList.add("atl-assistant-outer");main.classList.add("atl-assistant-nav-ready");
 const copy={en:["Display","Night","Day","Pause background motion","Resume background motion"],ar:["المظهر","ليلي","نهاري","إيقاف حركة الخلفية مؤقتًا","استئناف حركة الخلفية"],de:["Darstellung","Nacht","Tag","Hintergrundbewegung pausieren","Hintergrundbewegung fortsetzen"],fr:["Affichage","Nuit","Jour","Mettre le fond animé en pause","Reprendre le fond animé"],it:["Aspetto","Notte","Giorno","Metti in pausa lo sfondo","Riprendi lo sfondo"],es:["Apariencia","Noche","Día","Pausar el fondo animado","Reanudar el fondo animado"],pl:["Wygląd","Noc","Dzień","Wstrzymaj ruch tła","Wznów ruch tła"],ru:["Оформление","Ночь","День","Приостановить фон","Возобновить фон"],cs:["Vzhled","Noc","Den","Pozastavit pohyb pozadí","Obnovit pohyb pozadí"],tr:["Görünüm","Gece","Gündüz","Arka plan hareketini duraklat","Arka plan hareketini sürdür"]};
 const t=copy[(root.lang||"en").split("-")[0]]||copy.en,key="atlantis_home_appearance";
 const css=document.createElement("style");css.textContent="\n/* Outer chrome only. Do not restyle chat messages, response controls, input form or AI logic. */\nhtml.atl-assistant-outer{background:#082633;}\n/* Flowing Red Sea light and Egyptian sand, behind every homepage section.\n   Two oversized, compositor-friendly layers move across a fixed viewport; no media, JS or layout work. */\nhtml.atl-assistant-outer body {isolation:isolate;background:transparent!important;}\nhtml.atl-assistant-outer .atl-assistant-ambient {\n  position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;\n  background:#082633;\n  --atl-flow-field:\n    radial-gradient(ellipse at 15% 20%,#1e5b67 0%,transparent 52%),\n    radial-gradient(ellipse at 83% 75%,#245e56 0%,transparent 53%),\n    linear-gradient(128deg,#102e40 14%,#1a5462 38%,#153d50 62%,#264e4d 80%,#0a2837);\n  --atl-flow-light:\n    radial-gradient(ellipse 92% 47% at 25% 78%,transparent 43%,#70c9bd36 49%,#32a7b31f 55%,transparent 65%),\n    radial-gradient(ellipse 83% 45% at 78% 23%,transparent 45%,#dbb76e2b 50%,#d9b86312 56%,transparent 63%);\n}\nhtml.atl-assistant-outer .atl-assistant-ambient::before,\nhtml.atl-assistant-outer .atl-assistant-ambient::after {\n  content:\"\";position:absolute;pointer-events:none;\n}\nhtml.atl-assistant-outer .atl-assistant-ambient::before {\n  inset:-42%;background:var(--atl-flow-field);\n  animation:atl-assistant-drift 11s ease-in-out infinite alternate;\n}\nhtml.atl-assistant-outer .atl-assistant-ambient::after {\n  inset:-55%;background:var(--atl-flow-light);\n  animation:atl-assistant-light 15s ease-in-out infinite alternate;\n}\n@keyframes atl-assistant-drift {\n  from {transform:translate3d(-19%,-12%,0) rotate(-7deg)}\n  to {transform:translate3d(19%,12%,0) rotate(7deg)}\n}\n@keyframes atl-assistant-light {\n  from {transform:translate3d(17%,-10%,0) rotate(9deg)}\n  to {transform:translate3d(-17%,12%,0) rotate(-9deg)}\n}\n/* Daylight keeps the same travel atmosphere in brighter Mediterranean / Red Sea colours. */\nhtml[data-atl-home-appearance=\"day\"].atl-assistant-outer body {background:transparent!important;}\nhtml[data-atl-home-appearance=\"day\"].atl-assistant-outer .atl-assistant-ambient {\n  background:#f5f3ea;\n  --atl-flow-field:\n    radial-gradient(ellipse at 17% 18%,#65c1ba 0%,transparent 53%),\n    radial-gradient(ellipse at 80% 76%,#e2b95e 0%,transparent 52%),\n    linear-gradient(125deg,#f7ebc3 9%,#72c7bf 38%,#edecd9 59%,#e5c379 78%,#a0d6d0);\n  --atl-flow-light:\n    radial-gradient(ellipse 92% 47% at 25% 78%,transparent 43%,#398d9160 49%,#78cabc32 55%,transparent 65%),\n    radial-gradient(ellipse 83% 45% at 78% 23%,transparent 45%,#fffaf6d0 50%,#f9ebcb66 56%,transparent 63%);\n}\n\nhtml.atl-assistant-outer[data-atl-home-appearance=\"day\"] {background:#f5f3ea;}\nhtml.atl-assistant-outer main>header{justify-content:center;text-align:center;background:rgba(5,27,39,.64);border-color:#527d80;color:#f0ece2;}\nhtml.atl-assistant-outer main>header small{color:#d0e0e1;}\nhtml.atl-assistant-outer main>nav{justify-content:center;}\nhtml.atl-assistant-outer main>nav :is(#lang,#install,#clear,.home-link),\nhtml.atl-assistant-outer .atl-assistant-appearance button{\n color:#f0ece2;background:#123846;border-color:#6c9799;text-align:center;min-height:44px;\n}\nhtml.atl-assistant-outer main>nav select{text-align-last:center;}\nhtml.atl-assistant-outer .atl-assistant-appearance{display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap;}\nhtml.atl-assistant-outer .atl-assistant-appearance button{min-width:0;padding:7px 12px;font-size:13px;overflow-wrap:anywhere;}\nhtml.atl-assistant-outer .atl-assistant-appearance button[aria-pressed=true]{background:#dfb35e;color:#092432;border-color:#cda34f;}\nhtml.atl-assistant-outer :is(#state,#hint,#human){color:#f0ece2;text-align:center;}\nhtml.atl-assistant-outer[data-atl-home-appearance=\"day\"] main>header{background:rgba(253,249,239,.60);border-color:#81a8a6;color:#123846;}\nhtml.atl-assistant-outer[data-atl-home-appearance=\"day\"] main>header small{color:#365460;}\nhtml.atl-assistant-outer[data-atl-home-appearance=\"day\"] :is(main>nav #lang,main>nav #install,main>nav #clear,main>nav .home-link,.atl-assistant-appearance button){color:#123846;background:rgba(253,249,239,.82);border-color:#789b9b;}\nhtml.atl-assistant-outer[data-atl-home-appearance=\"day\"] .atl-assistant-appearance button[aria-pressed=true]{background:#e6bd71;color:#092432;border-color:#cda34f;}\nhtml.atl-assistant-outer[data-atl-home-appearance=\"day\"] :is(#state,#hint,#human){color:#123846;}\nhtml.atl-assistant-outer .atl-assistant-nav-ready .language-links{display:none!important;}\nhtml.atl-assistant-outer.atl-assistant-paused .atl-assistant-ambient::before,\nhtml.atl-assistant-outer.atl-assistant-paused .atl-assistant-ambient::after{animation-play-state:paused;}\n@media(prefers-reduced-motion:reduce){\n html.atl-assistant-outer .atl-assistant-ambient::before,\n html.atl-assistant-outer .atl-assistant-ambient::after{animation:none!important;transform:none!important;}\n html.atl-assistant-outer .atl-assistant-pause{display:none!important;}\n}\n";document.head.append(css);
 const ambient=document.createElement("div");ambient.className="atl-assistant-ambient";ambient.setAttribute("aria-hidden","true");document.body.prepend(ambient);
 const bar=document.createElement("div");bar.className="atl-assistant-appearance";bar.setAttribute("role","group");bar.setAttribute("aria-label",t[0]);nav.insertAdjacentElement("afterend",bar);
 let mode="day";
 const modes=[];
 function apply(next){mode=next==="night"?"night":"day";root.dataset.atlHomeAppearance=mode;modes.forEach(([value,b])=>b.setAttribute("aria-pressed",String(value===mode)));const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=mode==="day"?"#f5f3ea":"#082633";}
 function restore(){try{apply(localStorage.getItem(key)||mode);}catch(_){apply(mode);}}
 for(const [value,label] of [["night",t[1]],["day",t[2]]]){
  const button=document.createElement("button");button.type="button";button.textContent=(value==="night"?"☾ ":"☀ ")+label;button.addEventListener("click",()=>{apply(value);try{localStorage.setItem(key,value)}catch(_){}});modes.push([value,button]);bar.append(button);
 }
 const pause=document.createElement("button");pause.type="button";pause.className="atl-assistant-pause";pause.textContent=t[3];pause.setAttribute("aria-pressed","false");
 pause.addEventListener("click",()=>{const stopped=!root.classList.contains("atl-assistant-paused");root.classList.toggle("atl-assistant-paused",stopped);pause.setAttribute("aria-pressed",String(stopped));pause.textContent=stopped?t[4]:t[3];});bar.append(pause);
 restore();window.addEventListener("pageshow",restore);window.addEventListener("storage",event=>{if(event.key===key||event.key===null)restore();});
})();
