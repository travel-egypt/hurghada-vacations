/* ATLANTIS_COMPANION_V2 - original game and planner engine */

document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  const LANG_KEY = "atlantis_companion_lang_v1";
  const BEST_KEY = "atlantis_reef_best_v1";
  const PLAN_KEY = "atlantis_daily_plan_v1";
  const XP_KEY = "atlantis_companion_xp_v1";
  const SPOTS_KEY = "atlantis_unlocked_spots_v1";
  const PACK_KEY = "atlantis_pack_checked_v1";

  const I18N = ATL_COMPANION_I18N;
  const BASE = "/";
  let currentLang = document.documentElement.lang;
  if (!Object.prototype.hasOwnProperty.call(I18N,currentLang)) currentLang="en";
  function localePath(page) {
    return BASE + (currentLang === "en" ? "" : currentLang + "/") + page;
  }

  let explorerXp = 0;
  try {
    explorerXp = parseInt(localStorage.getItem(XP_KEY) || "0", 10) || 0;
  } catch (e) {}

  let unlockedSpotCount = 1;
  try {
    unlockedSpotCount = Math.max(1, Math.min(5, parseInt(localStorage.getItem(SPOTS_KEY) || "1", 10) || 1));
  } catch (e) {}

  let checkedPack = {};
  try {
    const rawPack = localStorage.getItem(PACK_KEY);
    if (rawPack) checkedPack = JSON.parse(rawPack) || {};
  } catch (e) {}

  const rankBadgeEl = document.getElementById("rankBadge");
  const xpSummaryTextEl = document.getElementById("xpSummaryText");
  const xpBarFillEl = document.getElementById("xpBarFill");
  const hudXpValEl = document.getElementById("hudXpVal");

  function getRankLabel(xp) {
    const ranks = I18N[currentLang].ranks;
    let activeRank = ranks[0].label;
    ranks.forEach(function (r) {
      if (xp >= r.minXp) activeRank = r.label;
    });
    return activeRank;
  }

  function refreshProgressUi() {
    if (hudXpValEl) hudXpValEl.textContent = String(explorerXp);
    if (rankBadgeEl) rankBadgeEl.textContent = getRankLabel(explorerXp);
    const totalSpots = I18N[currentLang].spots.length;
    if (xpSummaryTextEl) {
      xpSummaryTextEl.textContent = explorerXp + " XP · " + unlockedSpotCount + " / " + totalSpots + " " + I18N[currentLang].spotsUnlocked;
    }
    if (xpBarFillEl) {
      const pct = Math.min(100, Math.round((explorerXp % 100) * 1.0));
      xpBarFillEl.style.width = (explorerXp >= 450 ? 100 : pct) + "%";
    }
  }

  function addXp(amount) {
    explorerXp += amount;
    try { localStorage.setItem(XP_KEY, String(explorerXp)); } catch (e) {}
    refreshProgressUi();
  }

  /* SPOT ATLAS */
  const spotAtlasGrid = document.getElementById("spotAtlasGrid");
  const spotTitleEl = document.getElementById("spotTitle");
  const spotDescEl = document.getElementById("spotDesc");
  const activeSpotTourBtn = document.getElementById("activeSpotTourBtn");

  let activeSpotIdx = 0;

  function selectSpot(idx) {
    const spots = I18N[currentLang].spots;
    activeSpotIdx = ((idx % spots.length) + spots.length) % spots.length;
    const spot = spots[activeSpotIdx];
    if (spotTitleEl) spotTitleEl.textContent = spot.title;
    if (spotDescEl) spotDescEl.textContent = spot.desc;
    if (activeSpotTourBtn) activeSpotTourBtn.href = spot.tourUrl;
  }

  function renderSpotAtlas() {
    if (!spotAtlasGrid) return;
    const dict = I18N[currentLang];
    spotAtlasGrid.innerHTML = "";
    dict.spots.forEach(function (spot, idx) {
      const isUnlocked = idx < unlockedSpotCount;
      const card = document.createElement("article");
      card.className = "spot-card " + (isUnlocked ? "" : "locked");

      const top = document.createElement("div");
      top.className = "spot-top";

      const badge = document.createElement("span");
      badge.className = "spot-status " + (isUnlocked ? "unlocked" : "locked");
      badge.textContent = isUnlocked ? dict.statusUnlocked : dict.statusLocked;
      top.appendChild(badge);

      const h3 = document.createElement("h3");
      h3.textContent = spot.title;

      const p = document.createElement("p");
      p.textContent = spot.desc;

      const foot = document.createElement("div");
      foot.className = "spot-footer";

      const link = document.createElement("a");
      link.className = "spot-tour-link";
      link.href = spot.tourUrl;
      link.textContent = dict.exploreTour;

      foot.appendChild(link);
      card.appendChild(top);
      card.appendChild(h3);
      card.appendChild(p);
      card.appendChild(foot);
      spotAtlasGrid.appendChild(card);
    });
  }

  function unlockNextSpot() {
    const total = I18N[currentLang].spots.length;
    if (unlockedSpotCount < total) {
      unlockedSpotCount += 1;
      try { localStorage.setItem(SPOTS_KEY, String(unlockedSpotCount)); } catch (e) {}
    }
    selectSpot(unlockedSpotCount - 1);
    renderSpotAtlas();
    refreshProgressUi();
  }

  /* QUIZ */
  const quizCounterEl = document.getElementById("quizCounter");
  const quizScoreLabelEl = document.getElementById("quizScoreLabel");
  const quizQuestionEl = document.getElementById("quizQuestion");
  const quizOptionsEl = document.getElementById("quizOptions");
  const quizFeedbackEl = document.getElementById("quizFeedback");
  const nextQuizBtn = document.getElementById("nextQuizBtn");

  let quizIndex = 0;
  let quizEarnedXp = 0;
  let quizAnswered = false;

  function renderQuiz() {
    const questions = I18N[currentLang].quiz;
    const qObj = questions[quizIndex % questions.length];
    quizAnswered = false;

    if (quizCounterEl) {
      quizCounterEl.textContent = I18N[currentLang].question + " " + ((quizIndex % questions.length) + 1) + " / " + questions.length;
    }
    if (quizScoreLabelEl) {
      quizScoreLabelEl.textContent = I18N[currentLang].quizXP + ": " + quizEarnedXp;
    }
    if (quizQuestionEl) quizQuestionEl.textContent = qObj.q;
    if (quizFeedbackEl) quizFeedbackEl.textContent = "";

    if (quizOptionsEl) {
      quizOptionsEl.innerHTML = "";
      qObj.opts.forEach(function (optText, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt";
        btn.textContent = optText;
        btn.addEventListener("click", function () {
          if (quizAnswered) return;
          quizAnswered = true;
          const allBtns = quizOptionsEl.querySelectorAll(".quiz-opt");
          allBtns.forEach(function (b) { b.disabled = true; });
          if (idx === qObj.ans) {
            btn.classList.add("correct");
            quizEarnedXp += 30;
            addXp(30);
            if (quizScoreLabelEl) quizScoreLabelEl.textContent = I18N[currentLang].quizXP + ": " + quizEarnedXp;
            if (quizFeedbackEl) quizFeedbackEl.textContent = I18N[currentLang].quizCorrect;
          } else {
            btn.classList.add("wrong");
            if (allBtns[qObj.ans]) allBtns[qObj.ans].classList.add("correct");
            if (quizFeedbackEl) quizFeedbackEl.textContent = I18N[currentLang].quizWrong;
          }
        });
        quizOptionsEl.appendChild(btn);
      });
    }
  }

  if (nextQuizBtn) {
    nextQuizBtn.addEventListener("click", function () {
      quizIndex += 1;
      renderQuiz();
    });
  }

  /* PACKING CHECKLIST */
  const packListEl = document.getElementById("packList");
  function renderPackingList() {
    if (!packListEl) return;
    const items = I18N[currentLang].packItems;
    packListEl.innerHTML = "";
    items.forEach(function (labelText, idx) {
      const key = "item_" + idx;
      const isChecked = Boolean(checkedPack[key]);

      const row = document.createElement("label");
      row.className = "pack-item" + (isChecked ? " checked" : "");

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = isChecked;

      const span = document.createElement("span");
      span.textContent = labelText;

      cb.addEventListener("change", function () {
        checkedPack[key] = cb.checked;
        row.classList.toggle("checked", cb.checked);
        try { localStorage.setItem(PACK_KEY, JSON.stringify(checkedPack)); } catch (e) {}
      });

      row.appendChild(cb);
      row.appendChild(span);
      packListEl.appendChild(row);
    });
  }

  /* PLANNER */
  const morningSelect = document.getElementById("morningSelect");
  const afternoonSelect = document.getElementById("afternoonSelect");
  const eveningSelect = document.getElementById("eveningSelect");
  const planSummaryList = document.getElementById("planSummaryList");
  const planStatusMsg = document.getElementById("planStatusMsg");
  const bookPlanLink = document.getElementById("bookPlanLink");

  let planState = {
    vibe: "relax",
    morning: 0,
    afternoon: 0,
    evening: 0
  };

  try {
    const rawPlan = localStorage.getItem(PLAN_KEY);
    if (rawPlan) {
      const parsed = JSON.parse(rawPlan);
      if (parsed && typeof parsed === "object") {
        planState = Object.assign(planState, parsed);
      }
    }
  } catch (e) {}

  for (const slot of ["morning","afternoon","evening"]) {
    const old = planState[slot];
    let index = Number.isInteger(old) ? old : -1;
    if (index < 0) {
      for (const dict of Object.values(I18N)) {
        const found = dict.options[slot].indexOf(old);
        if (found !== -1) {index = found; break;}
      }
    }
    planState[slot] = Math.max(0,Math.min(I18N.en.options[slot].length-1,index));
  }
  if (!["relax","adventure","desert"].includes(planState.vibe)) planState.vibe="relax";
  function persistPlan() {try {localStorage.setItem(PLAN_KEY,JSON.stringify(planState));}catch(e){}}
  function populateSelects() {
    const dict = I18N[currentLang];
    const map = [
      [morningSelect, dict.options.morning, "morning"],
      [afternoonSelect, dict.options.afternoon, "afternoon"],
      [eveningSelect, dict.options.evening, "evening"]
    ];
    map.forEach(function ([sel, list, key]) {
      if (!sel) return;
      sel.innerHTML = "";
      list.forEach(function (item,index) {
        const opt = document.createElement("option");
        opt.value = String(index);
        opt.textContent = item;
        if (planState[key] === index) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.value = String(planState[key]);
    });
  }

  function renderPlanSummary() {
    const dict = I18N[currentLang];
    const items = [
      [dict.slotMorning, dict.options.morning[planState.morning]],
      [dict.slotAfternoon, dict.options.afternoon[planState.afternoon]],
      [dict.slotEvening, dict.options.evening[planState.evening]]
    ];
    if (planSummaryList) {
      planSummaryList.innerHTML = "";
      items.forEach(function ([label, val]) {
        const li = document.createElement("li");
        const strong = document.createElement("strong");
        strong.textContent = label + ": ";
        li.appendChild(strong);
        li.appendChild(document.createTextNode(val));
        planSummaryList.appendChild(li);
      });
    }
    if (bookPlanLink) {
      // Booking accepts the tours parameter and copies the planned items to the notes.
      // English canonical choice names are retained for the operator in every locale.
      const chosen = ["morning","afternoon","evening"].map(slot => I18N.en.options[slot][planState[slot]]).filter(Boolean).join(", ");
      bookPlanLink.href = localePath("booking.html") + (chosen ? "?tours=" + encodeURIComponent(chosen) : "");
    }
  }

  function applyVibeDefaults(vibe) {
    planState.vibe = vibe;
    if (vibe === "relax") {
      planState.morning = 1;
      planState.afternoon = 0;
      planState.evening = 0;
    } else if (vibe === "adventure") {
      planState.morning = 2;
      planState.afternoon = 2;
      planState.evening = 4;
    } else if (vibe === "desert") {
      planState.morning = 5;
      planState.afternoon = 3;
      planState.evening = 2;
    }
    document.querySelectorAll(".vibe-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.vibe === vibe);
    });
    populateSelects();
    renderPlanSummary();
    persistPlan();
  }

  document.querySelectorAll(".vibe-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (planStatusMsg) planStatusMsg.textContent = "";
      applyVibeDefaults(btn.dataset.vibe);
    });
  });

  [
    [morningSelect, "morning"],
    [afternoonSelect, "afternoon"],
    [eveningSelect, "evening"]
  ].forEach(function ([sel, key]) {
    if (!sel) return;
    sel.addEventListener("change", function () {
      planState[key] = Number(sel.value);
      persistPlan();
      if (planStatusMsg) planStatusMsg.textContent = "";
      renderPlanSummary();
    });
  });

  const savePlanBtn = document.getElementById("savePlanBtn");
  if (savePlanBtn) {
    savePlanBtn.addEventListener("click", function () {
      try {
        localStorage.setItem(PLAN_KEY, JSON.stringify(planState));
      } catch (e) {}
      addXp(15);
      if (planStatusMsg) planStatusMsg.textContent = I18N[currentLang].planSaved;
    });
  }

  /* GAME LOGIC */
  const canvas = document.getElementById("reefCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const scoreVal = document.getElementById("scoreVal");
  const bestVal = document.getElementById("bestVal");
  const pearlsVal = document.getElementById("pearlsVal");
  const startGameBtn = document.getElementById("startGameBtn");
  const pauseGameBtn = document.getElementById("pauseGameBtn");
  const heroPlayBtn = document.getElementById("heroPlayBtn");
  const gameOverlay = document.getElementById("gameOverlay");
  const overlayTitle = document.getElementById("overlayTitle");
  const overlaySub = document.getElementById("overlaySub");
  const overlayPlayBtn = document.getElementById("overlayPlayBtn");
  const upBtn = document.getElementById("upBtn");
  const downBtn = document.getElementById("downBtn");

  let bestScore = 0;
  try {
    bestScore = parseInt(localStorage.getItem(BEST_KEY) || "0", 10) || 0;
  } catch (e) {}

  let game = {
    running: false,
    paused: false,
    hasPlayedOnce: false,
    score: 0,
    pearls: 0,
    subY: 170,
    vy: 0,
    items: [],
    tick: 0
  };

  function syncOverlay() {
    if (!gameOverlay) return;
    if (game.running) {
      gameOverlay.classList.add("hidden");
      return;
    }
    const dict = I18N[currentLang];
    gameOverlay.classList.remove("hidden");
    if (overlayTitle) {
      overlayTitle.textContent = game.hasPlayedOnce ? dict.overlayOverTitle : dict.overlayStartTitle;
    }
    if (overlaySub) {
      overlaySub.textContent = game.hasPlayedOnce ? dict.overlayOverSub : dict.overlayStartSub;
    }
    if (overlayPlayBtn) {
      overlayPlayBtn.textContent = game.hasPlayedOnce ? dict.overlayAgainBtn : dict.overlayPlayBtn;
    }
  }

  function updateHud() {
    if (scoreVal) scoreVal.textContent = String(game.score);
    if (pearlsVal) pearlsVal.textContent = String(game.pearls);
    if (game.score > bestScore) {
      bestScore = game.score;
      try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch (e) {}
    }
    if (bestVal) bestVal.textContent = String(bestScore);
  }

  function startOrRestartGame() {
    game = {
      running: true,
      paused: false,
      hasPlayedOnce: true,
      score: 0,
      pearls: 0,
      subY: canvas ? canvas.height / 2 : 170,
      vy: 0,
      items: [],
      tick: 0
    };
    if (pauseGameBtn) pauseGameBtn.textContent = I18N[currentLang].pauseBtn;
    syncOverlay();
    updateHud();
  }

  function spawnItem() {
    if (!canvas) return;
    const isHazard = Math.random() < 0.36;
    const y = 38 + Math.random() * (canvas.height - 76);
    game.items.push({
      x: canvas.width + 24,
      y: y,
      r: isHazard ? 16 : 12,
      kind: isHazard ? "hazard" : "pearl",
      speed: 3.4 + Math.min(3.5, game.score / 180)
    });
  }

  function drawFrame() {
    if (!canvas || !ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.save();
    ctx.fillStyle = "rgba(22, 197, 206, 0.06)";
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(90 + i * 180, 0);
      ctx.lineTo(150 + i * 180, 0);
      ctx.lineTo(220 + i * 180, h);
      ctx.lineTo(130 + i * 180, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = "#08364f";
    ctx.fillRect(0, h - 24, w, 24);

    game.items.forEach(function (it) {
      ctx.save();
      if (it.kind === "pearl") {
        ctx.fillStyle = "#e8b967";
        ctx.beginPath();
        ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff7dc";
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = "#ff6b6b";
        ctx.beginPath();
        ctx.arc(it.x, it.y, it.r, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    });

    const subX = 88;
    const subY = game.subY;
    ctx.save();
    ctx.fillStyle = "#16c5ce";
    ctx.beginPath();
    ctx.ellipse(subX, subY, 26, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#e8b967";
    ctx.beginPath();
    ctx.arc(subX + 9, subY - 2, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function stepGame() {
    if (game.running && !game.paused && canvas) {
      game.tick += 1;
      game.subY += game.vy;
      if (game.subY < 24) game.subY = 24;
      if (game.subY > canvas.height - 38) game.subY = canvas.height - 38;

      if (game.tick % 46 === 0) spawnItem();

      const subX = 88;
      game.items = game.items.filter(function (it) {
        it.x -= it.speed;
        const dx = it.x - subX;
        const dy = it.y - game.subY;
        const dist = Math.hypot(dx, dy);

        if (dist < it.r + 18) {
          if (it.kind === "pearl") {
            game.pearls += 1;
            game.score += 20;
            addXp(25);
            if (game.pearls % 2 === 0) {
              unlockNextSpot();
            }
            updateHud();
            return false;
          } else {
            game.running = false;
            updateHud();
            syncOverlay();
            return false;
          }
        }
        return it.x > -30;
      });
    }
    drawFrame();
    requestAnimationFrame(stepGame);
  }

  window.addEventListener("keydown", function (e) {
    if (e.target && (e.target.isContentEditable || /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(e.target.tagName))) return;
    if (["ArrowUp", "ArrowDown", "w", "W", "s", "S"].includes(e.key) && game.running) {
      e.preventDefault();
    }
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") game.vy = -4.2;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") game.vy = 4.2;
  });
  window.addEventListener("keyup", function (e) {
    if (["ArrowUp", "ArrowDown", "w", "W", "s", "S"].includes(e.key)) game.vy = 0;
  });

  if (upBtn) {
    upBtn.addEventListener("pointerdown", function (e) { e.preventDefault(); game.vy = -4.2; });
    upBtn.addEventListener("pointerup", function () { game.vy = 0; });
    upBtn.addEventListener("pointerleave", function () { game.vy = 0; });
    upBtn.addEventListener("pointercancel", function () { game.vy = 0; });
  }
  if (downBtn) {
    downBtn.addEventListener("pointerdown", function (e) { e.preventDefault(); game.vy = 4.2; });
    downBtn.addEventListener("pointerup", function () { game.vy = 0; });
    downBtn.addEventListener("pointerleave", function () { game.vy = 0; });
    downBtn.addEventListener("pointercancel", function () { game.vy = 0; });
  }

  if (overlayPlayBtn) {
    overlayPlayBtn.addEventListener("click", function () {
      startOrRestartGame();
    });
  }
  if (startGameBtn) {
    startGameBtn.addEventListener("click", function () {
      startOrRestartGame();
    });
  }
  if (heroPlayBtn) {
    heroPlayBtn.addEventListener("click", function () {
      const panel = document.getElementById("reef-game-panel");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      startOrRestartGame();
    });
  }
  if (pauseGameBtn) {
    pauseGameBtn.addEventListener("click", function () {
      if (!game.running) return;
      game.paused = !game.paused;
      pauseGameBtn.textContent = game.paused ? I18N[currentLang].resumeBtn : I18N[currentLang].pauseBtn;
    });
  }

  function setLanguage(lang) {
    if (!Object.prototype.hasOwnProperty.call(I18N,lang)) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    if (pauseGameBtn && game.running) {
      pauseGameBtn.textContent = game.paused ? dict.resumeBtn : dict.pauseBtn;
    }

    syncOverlay();
    refreshProgressUi();
    selectSpot(Math.min(unlockedSpotCount-1,I18N[lang].spots.length-1));
    renderSpotAtlas();
    renderQuiz();
    renderPackingList();
    populateSelects();
    renderPlanSummary();
    document.querySelectorAll(".vibe-btn").forEach(btn=>btn.classList.toggle("active",btn.dataset.vibe===planState.vibe));
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target=btn.dataset.lang;
      if (!Object.prototype.hasOwnProperty.call(I18N,target)||target===currentLang) return;
      try { localStorage.setItem(LANG_KEY,target); } catch (e) {}
      location.assign(BASE+(target==="en"?"":target+"/")+"atlantis-companion.html"+location.search+location.hash);
    });
  });

  updateHud();
  setLanguage(currentLang);
  stepGame();
});
