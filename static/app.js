/* eslint-disable no-use-before-define */
"use strict";

const APP = {
  data: null,
  cloudMode: false,
  allSentencesStatic: null,
  activeTab: "essentials",
  selectedDay: 1,

  // Section filters
  verbUnit: 1,
  verbChapter: 0,
  verbFilter: "all",
  verbSearch: "",
  verbQuizTense: "all",

  wordMode: "unit", // 'unit' or 'cat'
  wordUnit: 1,
  wordCat: 1,
  wordSearch: "",

  phrasalUnit: 1,
  phrasalSearch: "",

  adjUnit: 1,
  adjSearch: "",

  selectedTenseIdx: 0,
  selectedPatternIdx: 0,

  sentCat: 0,
  sentUnit: 1,
  sentUseUnit: true,
  sentSearch: "",
  sentPage: 1,
  sentCache: { items: [], total: 0, page: 1, per_page: 20 },

  // U.S. Real Estate Sector Hub state
  reSubTab: "questions", // 'questions' | 'objections' | 'vocab' | 'verbs' | 'qwords' | 'script'
  reStageFilter: "all",
  reVocabCat: 0,
  reSearch: "",
  reScriptTimer: null,
  reScriptActiveIdx: -1,

  // Sentence Building Essentials Hub state
  essSubTab: "demonstratives", // 'demonstratives' | 'possessives' | 'ser_estar' | 'prepositions' | 'connectors'

  // Everyday Human Life (7-Day Fast-Track + 12 Categories) state
  evMode: "cat", // 'day' | 'cat'
  evDay: 1,
  evCat: 0, // 0 = all categories, 1..12 = specific category
  evSearch: "",

  // Business & Corporate Spanish Hub state
  bizSubTab: "vocab", // 'vocab' | 'templates'
  bizCat: 0, // 0 = all 5 categories, 1..5 = specific category
  bizSearch: "",

  // Filler Words & Fluency Bridges Hub state
  fillerSubTab: "fillers", // 'fillers' | 'chains'
  fillerCat: 0, // 0 = all 5 categories, 1..5 = specific category
  fillerSearch: "",

  // Real Estate Listening Lab (10 Real-World Cold Calls) state
  reCallId: 1,
  reBlindMode: false,
  reRevealedTurns: {},
  reCallSpeed: 0.96,
  reCallTimer: null,
  reCallActiveIdx: -1,

  // Neural Studio Announcer state
  neuralVoices: [
    { id: "es-MX-JorgeNeural", label: "🇲🇽 Jorge — مذيع مكسيكي طبيعي (Studio Male)", gender: "Male" },
    { id: "es-MX-DaliaNeural", label: "🇲🇽 Dalia — مذيعة مكسيكية طبيعية (Studio Female)", gender: "Female" },
    { id: "es-US-AlonsoNeural", label: "🇺🇸 Alonso — إسباني أمريكي (US Real Estate Male)", gender: "Male" },
    { id: "es-US-PalomaNeural", label: "🇺🇸 Paloma — إسباني أمريكي (US Real Estate Female)", gender: "Female" },
  ],
  selectedVoiceId: localStorage.getItem("mx_neural_voice") || "es-MX-JorgeNeural",
  audioPlayer: null,
  ttsBlobCache: new Map(),
  ttsReqSeq: 0,
  activeSpeakBtn: null,

  // Active quiz / flashcard state
  quiz: null,
  flash: null,
};

const TENSE_LABELS = {
  pres: { ar: "المضارع البسيط", es: "Presente" },
  prog: { ar: "المضارع المستمر", es: "Presente Continuo" },
  pret: { ar: "الماضي البسيط", es: "Pretérito" },
  fut: { ar: "المستقبل البسيط", es: "Futuro" },
};

/* =========================================================================
   UTILITIES & AUDIO ENGINE (Web Speech API - Mexican Spanish es-MX priority)
   ========================================================================= */
function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtRich(str) {
  return esc(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function stripAccents(str) {
  return String(str ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function normalizeEs(str) {
  return String(str ?? "")
    .toLowerCase()
    .replace(/[¿?¡!.,;:()"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanForSpeech(text) {
  return String(text ?? "")
    .replace(/\+\s*inf\.?/gi, "")
    .replace(/\+\s*gerundio/gi, "")
    .replace(/\(de\)/gi, "de")
    .replace(/\(con\)/gi, "con")
    .replace(/\s*\(hay\)/gi, ", hay")
    .replace(/\s*\(vestidor\)/gi, ", o vestidor")
    .replace(/\s*\(tablaroca\)/gi, ", o tablaroca")
    .replace(/\s*\(las tejas\)/gi, ", las tejas")
    .replace(/\s*\(bóiler\)/gi, ", o bóiler")
    .replace(/\s*\(habla español\)/gi, ", habla español")
    .replace(/\s*\(fría\s*\/\s*natural\)/gi, ", fría o natural")
    .replace(/\s*\(con leche\s*\/\s*negro\)/gi, ", con leche o negro")
    .replace(/\s*\(conmigo\s*\/\s*contigo\)/gi, ", conmigo, contigo")
    .replace(/\s*\(a\s*\+\s*el\s*=\s*al\)/gi, ", al")
    .replace(/\s*\(de\s*\+\s*el\s*=\s*del\)/gi, ", del")
    .replace(/\s*\(del baño y la cocina\)/gi, " del baño y la cocina")
    .replace(/\s*\(nueva\s*\/\s*desgastada\s*\/\s*manchada\)/gi, ", nueva, desgastada o manchada")
    .replace(/\s*\(de granito o cuarzo\)/gi, " de granito o cuarzo")
    .replace(/\s*\(dos unidades\)/gi, ", dos unidades")
    .replace(/[→•]/g, "/")
    .replace(/\([^)]*\)/g, "")
    .replace(/\$\s*(\d[\d,]*)/g, "$1 dólares")
    .replace(/\s+/g, " ")
    .trim();
}

function clearSpeakingHighlight() {
  if (APP.activeSpeakBtn) {
    APP.activeSpeakBtn.classList.remove("is-speaking");
    APP.activeSpeakBtn = null;
  }
}

function stopCurrentAudio() {
  APP.ttsReqSeq += 1;
  if (APP.audioPlayer) {
    APP.audioPlayer.pause();
    APP.audioPlayer.currentTime = 0;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  clearSpeakingHighlight();
}

function initVoices() {
  if (APP.data?.neural_voices?.length) {
    APP.neuralVoices = APP.data.neural_voices;
  }
  const sel = document.getElementById("voice-select");
  if (!sel) return;
  sel.innerHTML = "";

  APP.neuralVoices.forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v.id;
    opt.textContent = v.label;
    sel.appendChild(opt);
  });

  if (!APP.neuralVoices.some((v) => v.id === APP.selectedVoiceId)) {
    APP.selectedVoiceId = APP.neuralVoices[0].id;
  }
  sel.value = APP.selectedVoiceId;

  if (!sel.dataset.bound) {
    sel.dataset.bound = "1";
    sel.addEventListener("change", (e) => {
      APP.selectedVoiceId = e.target.value;
      localStorage.setItem("mx_neural_voice", APP.selectedVoiceId);
      speakEs("¡Hola! Ahora escuchas una voz natural en español para practicar tu pronunciación.");
    });
  }

  const testBtn = document.getElementById("btn-test-audio");
  if (testBtn && !testBtn.dataset.bound) {
    testBtn.dataset.bound = "1";
    testBtn.addEventListener("click", () => {
      speakEs("¡Hola! Bienvenido a la Academia de Español Mexicano. No puedo esperar para practicar contigo.");
    });
  }
}

async function fetchTtsObjectUrl(rawText, voiceId, speedMode) {
  const cleaned = cleanForSpeech(rawText);
  if (!cleaned) return "";
  const key = `${voiceId}|${speedMode}|${cleaned}`;
  if (APP.ttsBlobCache.has(key)) {
    return APP.ttsBlobCache.get(key);
  }
  const params = new URLSearchParams({
    text: cleaned,
    voice: voiceId,
    speed: speedMode,
  });
  const res = await fetch(`/api/tts?${params.toString()}`);
  if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
  const blob = await res.blob();
  const objUrl = URL.createObjectURL(blob);
  APP.ttsBlobCache.set(key, objUrl);
  return objUrl;
}

function prefetchTts(rawText, voiceId = APP.selectedVoiceId, speedMode = "normal") {
  fetchTtsObjectUrl(rawText, voiceId, speedMode).catch(() => {});
}

async function speakEs(rawText, rate = 0.96, options = {}) {
  const text = cleanForSpeech(rawText);
  if (!text) return null;

  const speedMode = rate < 0.8 ? "slow" : "normal";
  const voiceId = options.voiceId || APP.selectedVoiceId || "es-MX-JorgeNeural";
  const reqId = ++APP.ttsReqSeq;

  if (APP.audioPlayer) {
    APP.audioPlayer.pause();
    APP.audioPlayer.currentTime = 0;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  clearSpeakingHighlight();
  if (options.btnEl) {
    APP.activeSpeakBtn = options.btnEl;
    options.btnEl.classList.add("is-speaking");
  }

  try {
    const objUrl = await fetchTtsObjectUrl(text, voiceId, speedMode);
    if (reqId !== APP.ttsReqSeq || !objUrl) return null;

    if (!APP.audioPlayer) {
      APP.audioPlayer = new Audio();
    }
    const player = APP.audioPlayer;
    player.src = objUrl;

    return await new Promise((resolve) => {
      const done = () => {
        if (reqId === APP.ttsReqSeq) clearSpeakingHighlight();
        if (options.onEnd) options.onEnd();
        resolve(player);
      };
      player.onended = done;
      player.onerror = done;
      player.play().catch(done);
    });
  } catch (err) {
    console.warn("Neural TTS unavailable, skipping English SAPI fallback:", err);
    if (reqId === APP.ttsReqSeq) clearSpeakingHighlight();
    showToast("⚠️ تعذّر تشغيل الصوت الطبيعي — تأكد من اتصال الإنترنت لأول استماع للكلمة.");
    if (options.onEnd) options.onEnd();
    return null;
  }
}

window.speakEs = speakEs;

function showToast(msg) {
  const box = document.getElementById("toast-container");
  if (!box) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom(arr, n, excludeFn = null) {
  const pool = excludeFn ? arr.filter((x) => !excludeFn(x)) : arr.slice();
  return shuffle(pool).slice(0, n);
}

/* =========================================================================
   API & PROGRESS HELPERS (DUAL MODE: CLOUD STATIC + LOCALSTORAGE / LOCAL PYTHON)
   ========================================================================= */
const LOCAL_STATE_KEY = "mx_spanish_academy_state_v1";

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultLocalState() {
  return {
    profile: {
      xp: 0,
      streak: 1,
      last_study_date: getTodayIso(),
      current_day: 1,
    },
    mastered: {},
    unit_scores: {},
    mistakes: [],
    completed_days: [],
    next_mistake_id: 1,
  };
}

function loadLocalProgressState() {
  try {
    const raw = localStorage.getItem(LOCAL_STATE_KEY);
    if (!raw) return getDefaultLocalState();
    const parsed = JSON.parse(raw);
    const def = getDefaultLocalState();
    return {
      profile: { ...def.profile, ...(parsed.profile || {}) },
      mastered: parsed.mastered || {},
      unit_scores: parsed.unit_scores || {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      completed_days: Array.isArray(parsed.completed_days) ? parsed.completed_days : [],
      next_mistake_id: Number(parsed.next_mistake_id || 1),
    };
  } catch {
    return getDefaultLocalState();
  }
}

function saveLocalProgressState(state) {
  try {
    localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Failed to persist state to localStorage:", err);
  }
}

function touchLocalStreakAndXp(state, addXp) {
  const todayS = getTodayIso();
  const lastS = state.profile.last_study_date || "";
  if (lastS && lastS !== todayS) {
    const diffDays = Math.round((new Date(todayS) - new Date(lastS)) / 86400000);
    if (diffDays === 1) {
      state.profile.streak = (state.profile.streak || 1) + 1;
    } else if (diffDays > 1) {
      state.profile.streak = 1;
    }
  } else if (!lastS) {
    state.profile.streak = 1;
  }
  state.profile.last_study_date = todayS;
  state.profile.xp = Math.max(0, (state.profile.xp || 0) + addXp);
}

function handleCloudProgressPost(url, body) {
  const state = loadLocalProgressState();

  if (url === "/api/progress/item") {
    const itype = String(body.item_type || "");
    const iid = String(Number(body.item_id || 0));
    const status = String(body.status || "learned");
    if (!state.mastered[itype]) state.mastered[itype] = {};
    const prev = state.mastered[itype][iid];
    if (status === "none") {
      delete state.mastered[itype][iid];
    } else {
      state.mastered[itype][iid] = status;
      if (!prev && status === "learned") {
        touchLocalStreakAndXp(state, 5);
      }
    }
    saveLocalProgressState(state);
    return state;
  }

  if (url === "/api/progress/quiz") {
    const section = String(body.section || "verbs");
    const unitKey = String(Number(body.unit_num || 1));
    const score = Number(body.score || 0);
    const totalQ = Math.max(1, Number(body.total_q || 1));
    const mistakes = Array.isArray(body.mistakes) ? body.mistakes : [];
    const xpGain = score * 10 + (score >= Math.floor(totalQ * 0.7) ? 25 : 10);

    if (!state.unit_scores[section]) state.unit_scores[section] = {};
    const prevRow = state.unit_scores[section][unitKey];
    if (prevRow) {
      state.unit_scores[section][unitKey] = {
        best: Math.max(prevRow.best || 0, score),
        total: totalQ,
        attempts: (prevRow.attempts || 0) + 1,
      };
    } else {
      state.unit_scores[section][unitKey] = {
        best: score,
        total: totalQ,
        attempts: 1,
      };
    }

    for (const m of mistakes) {
      const pAr = String(m.prompt_ar || "").trim();
      const tEs = String(m.target_es || "").trim();
      const hint = String(m.hint || "").trim();
      if (!pAr || !tEs) continue;
      const existing = state.mistakes.find(
        (x) => x.section === section && x.prompt_ar === pAr && x.target_es === tEs
      );
      if (existing) {
        existing.wrong_count = (existing.wrong_count || 1) + 1;
        existing.hint = hint;
      } else {
        state.mistakes.push({
          id: state.next_mistake_id++,
          section,
          prompt_ar: pAr,
          target_es: tEs,
          hint,
          wrong_count: 1,
        });
      }
    }
    state.mistakes.sort((a, b) => (b.wrong_count - a.wrong_count) || (b.id - a.id));
    if (state.mistakes.length > 150) state.mistakes.length = 150;

    touchLocalStreakAndXp(state, xpGain);
    saveLocalProgressState(state);
    return { xp_gained: xpGain, state };
  }

  if (url === "/api/progress/mistake/resolve") {
    const mid = Number(body.id || 0);
    state.mistakes = state.mistakes.filter((m) => Number(m.id) !== mid);
    touchLocalStreakAndXp(state, 10);
    saveLocalProgressState(state);
    return state;
  }

  if (url === "/api/progress/day") {
    const dayNum = Math.max(1, Math.min(30, Number(body.day_num || 1)));
    const completed = Boolean(body.completed ?? true);
    if (completed) {
      if (!state.completed_days.includes(dayNum)) {
        state.completed_days.push(dayNum);
        state.completed_days.sort((a, b) => a - b);
      }
      state.profile.current_day = Math.min(30, dayNum + 1);
      touchLocalStreakAndXp(state, 50);
    } else {
      state.completed_days = state.completed_days.filter((d) => d !== dayNum);
    }
    saveLocalProgressState(state);
    return state;
  }

  return state;
}

async function apiPost(url, body) {
  if (APP.cloudMode) {
    return handleCloudProgressPost(url, body);
  }
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

function isLearned(type, id) {
  return APP.data?.state?.mastered?.[type]?.[String(id)] === "learned";
}

function countLearned(type) {
  const map = APP.data?.state?.mastered?.[type] || {};
  return Object.values(map).filter((v) => v === "learned").length;
}

function getUnitScore(section, unitNum) {
  return APP.data?.state?.unit_scores?.[section]?.[String(unitNum)] || null;
}

async function toggleLearned(type, id, rerender = true) {
  const next = isLearned(type, id) ? "none" : "learned";
  const newState = await apiPost("/api/progress/item", {
    item_type: type,
    item_id: id,
    status: next,
  });
  APP.data.state = newState;
  updateHeaderAndBadges();
  if (next === "learned") showToast("⚡ +5 XP — تمت إضافته إلى محفوظاتك!");
  if (rerender) renderActiveTab();
}
window.toggleLearned = toggleLearned;

async function markBulkLearned(type, ids) {
  for (const id of ids) {
    if (!isLearned(type, id)) {
      APP.data.state = await apiPost("/api/progress/item", {
        item_type: type,
        item_id: id,
        status: "learned",
      });
    }
  }
  updateHeaderAndBadges();
  showToast(`تم تحديد ${ids.length} عنصراً كمحفوظ!`);
  renderActiveTab();
}

function updateHeaderAndBadges() {
  if (!APP.data) return;
  const st = APP.data.state;
  document.getElementById("stat-streak").textContent = st.profile.streak;
  document.getElementById("stat-xp").textContent = st.profile.xp.toLocaleString();

  const vLearned = countLearned("verb");
  const wLearned = countLearned("word");
  const pLearned = countLearned("phrasal");
  const aLearned = countLearned("adjective");
  const sLearned = countLearned("sentence");
  const reLearned =
    countLearned("re_q") +
    countLearned("re_obj") +
    countLearned("re_vocab") +
    countLearned("re_verb");
  const evLearned = countLearned("everyday");
  const bizLearned = countLearned("business");
  const filLearned = countLearned("filler");
  const callLearned = countLearned("re_call");
  const reBundle = APP.data.realestate;
  const reTotal = reBundle
    ? reBundle.questions.length +
      reBundle.objections.length +
      reBundle.vocab.length +
      reBundle.verbs.length
    : 341;
  const evTotal = APP.data.everyday_life?.items?.length || 250;
  const bizTotal = APP.data.business_spanish?.items?.length || 73;
  const filTotal = APP.data.fillers_fluency?.items?.length || 38;
  const callTotal = APP.data.re_listening?.total_calls || 10;
  const totalMastered =
    vLearned +
    wLearned +
    pLearned +
    aLearned +
    sLearned +
    reLearned +
    evLearned +
    bizLearned +
    filLearned +
    callLearned;

  document.getElementById("stat-mastered").textContent = totalMastered.toLocaleString();
  document.getElementById("badge-plan").textContent = `يوم ${st.profile.current_day}/30`;
  const reBadge = document.getElementById("badge-realestate");
  if (reBadge) reBadge.textContent = `${reLearned}/${reTotal}`;
  const reListenBadge = document.getElementById("badge-re-listening");
  if (reListenBadge) reListenBadge.textContent = `${callLearned}/${callTotal}`;
  const evBadge = document.getElementById("badge-everyday");
  if (evBadge) evBadge.textContent = `${evLearned}/${evTotal}`;
  const bizBadge = document.getElementById("badge-business");
  if (bizBadge) bizBadge.textContent = `${bizLearned}/${bizTotal}`;
  const filBadge = document.getElementById("badge-fillers");
  if (filBadge) filBadge.textContent = `${filLearned}/${filTotal}`;
  document.getElementById("badge-verbs").textContent = `${vLearned}/500`;
  document.getElementById("badge-words").textContent = `${wLearned}/1000`;
  document.getElementById("badge-phrasals").textContent = `${pLearned}/100`;
  document.getElementById("badge-adjectives").textContent = `${aLearned}/100`;
  document.getElementById("badge-sentences").textContent = `${sLearned}/5000`;
  document.getElementById("badge-mistakes").textContent = String(st.mistakes.length);
}

/* =========================================================================
   AUDIO BUTTON HTML HELPER
   ========================================================================= */
function audioButtonsHtml(esText, customVoice = "") {
  const safeAttr = esc(esText);
  const voiceAttr = customVoice ? ` data-voice="${esc(customVoice)}"` : "";
  return `
    <span style="display:inline-flex; gap:5px; align-items:center;">
      <button type="button" class="audio-btn" data-speak="${safeAttr}" data-rate="0.96"${voiceAttr} title="اسمع النطق الطبيعي">🔊 نطق</button>
      <button type="button" class="audio-btn slow-btn" data-speak="${safeAttr}" data-rate="0.68"${voiceAttr} title="اسمع النطق البطيء">🐢 بطيء</button>
    </span>
  `;
}

/* =========================================================================
   MAIN VIEW ROUTER
   ========================================================================= */
function switchTab(tab) {
  stopReScriptPlayback();
  stopReListeningPlayback();
  APP.activeTab = tab;
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tab);
  });
  renderActiveTab();
}

function renderActiveTab() {
  const root = document.getElementById("view-root");
  if (!APP.data || !root) return;

  if (APP.activeTab === "plan") renderPlanView(root);
  else if (APP.activeTab === "realestate") renderRealEstateView(root);
  else if (APP.activeTab === "re_listening") renderReListeningView(root);
  else if (APP.activeTab === "essentials") renderEssentialsView(root);
  else if (APP.activeTab === "everyday") renderEverydayView(root);
  else if (APP.activeTab === "business") renderBusinessView(root);
  else if (APP.activeTab === "fillers") renderFillersView(root);
  else if (APP.activeTab === "verbs") renderVerbsView(root);
  else if (APP.activeTab === "words") renderWordsView(root);
  else if (APP.activeTab === "phrasals") renderPhrasalsView(root);
  else if (APP.activeTab === "adjectives") renderAdjectivesView(root);
  else if (APP.activeTab === "tenses") renderTensesView(root);
  else if (APP.activeTab === "patterns") renderPatternsView(root);
  else if (APP.activeTab === "sentences") renderSentencesView(root);
  else if (APP.activeTab === "review") renderReviewView(root);
}

/* =========================================================================
   1. 30-DAY CUMULATIVE MASTERY & 3-WAVE SPACED REPETITION EXAM ARENA
   Mixes ALL 12 sections of the Academy every single day with 3x spaced repetition!
   ========================================================================= */
function getDaySlice(arr, day, totalDays = 30) {
  if (!arr || !arr.length) return [];
  if (arr.length < totalDays) {
    return [arr[(day - 1) % arr.length], arr[(day + 9) % arr.length]];
  }
  const start = Math.floor(((day - 1) * arr.length) / totalDays);
  const end = Math.max(start + 1, Math.floor((day * arr.length) / totalDays));
  return arr.slice(start, end);
}

function getSpaced3WaveDays(day) {
  const w1 = day; // Wave 1: Primary Day focus (1st exposure)
  const w2 = ((day + 19) % 30) + 1; // Wave 2: +10 day cycle (2nd repetition)
  const w3 = ((day + 9) % 30) + 1; // Wave 3: +20 day cycle (3rd repetition)
  return [w1, w2, w3];
}

function getSpacedDayPool(arr, day) {
  if (!arr || !arr.length) return { primary: [], review: [], combined: [] };
  const [w1, w2, w3] = getSpaced3WaveDays(day);
  const primary = getDaySlice(arr, w1);
  const rev1 = getDaySlice(arr, w2);
  const rev2 = getDaySlice(arr, w3);
  const seen = new Set();
  const combined = [];
  // Weight primary items twice as rich while guaranteeing Wave 2 & Wave 3 repetition
  [...primary, ...rev1, ...rev2].forEach((item) => {
    const key = item?.id ?? item?.num ?? JSON.stringify(item);
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(item);
    }
  });
  return { primary, review: [...rev1, ...rev2], combined };
}

const ESS_TOPICS_CYCLE = [
  { key: "demonstratives", ar: "أسماء الإشارة (este / esta / esto) مع المذكر والمؤنث" },
  { key: "colors", ar: "الألوان مع المذكر والمؤنث (ده لونه كذا / دي لونها كذا)" },
  { key: "calendar_time", ar: "الأيام، الأسابيع، الشهور، السنين، والساعة" },
  { key: "possessives", ar: "صفات وضمائر الملكية (بتاعي/بتاعتها)" },
  { key: "tu_te", ar: "الفرق بين (tu / tú / te / ti) وضمائر المفعول" },
  { key: "ser_estar", ar: "الفرق بين SER و ESTAR" },
  { key: "prepositions", ar: "حروف الجر والاتجاهات (فوق/تحت/قدام/ورا)" },
  { key: "connectors", ar: "أدوات ربط الكلام ومعادلة الجملة" },
];

function renderPlanView(root) {
  const doneDays = new Set(APP.data.state.completed_days || []);
  const d = APP.selectedDay;
  const isDayDone = doneDays.has(d);
  const dayScore = getUnitScore("plan", d);

  let passedCount = 0;
  let daysHtml = "";
  for (let i = 1; i <= 30; i++) {
    const done = doneDays.has(i);
    const active = i === d;
    const sc = getUnitScore("plan", i);
    const passed = sc && sc.best >= Math.ceil(sc.total * 0.75);
    if (done || passed) passedCount += 1;

    daysHtml += `
      <div class="day-node ${done || passed ? "day-done" : ""} ${active ? "day-active" : ""}" onclick="selectPlanDay(${i})">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong style="font-size:1.05rem;">اليوم ${i}</strong>
          <span style="font-size:0.8rem;">
            ${done || passed ? "✅ مجتاز" : i === APP.data.state.profile.current_day ? "🔥 التالي" : "🔒 جاهز"}
          </span>
        </div>
        <div style="font-size:0.78rem; color:var(--muted); min-height:20px;">
          ${sc ? `أفضل نتيجة: <strong style="color:#87ceff;">${sc.best}/${sc.total}</strong> (${sc.attempts}×)` : "اختبار شامل لكل الأقسام"}
        </div>
        <button type="button" class="btn btn-sm ${active ? "btn-primary" : "btn-outline"}"
                style="width:100%; margin-top:4px;"
                onclick="event.stopPropagation(); APP.selectedDay=${i}; startDayExam(${i}, 36);">
          🚀 البدء
        </button>
      </div>
    `;
  }

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>🗓️ تحدي الـ 30 يوماً — الاختبار النهائي التفاعلي الشامل</h2>
        <p>اضغط على اليوم ثم اضغط <strong>«البدء»</strong> لتدخل مباشرة في الاختبار التفاعلي (اختيارات • كتابة وإملاء • إكمال جمل • توصيل عمودين • بناء جمل • استماع) مع تكرار المعلومة بأكثر من طريقة لتثبيتها 100%!</p>
      </div>
      <div style="text-align:left;">
        <div style="font-size:1.55rem; font-weight:900; color:#ffd166;">${passedCount} / 30 يوماً</div>
        <small style="color:#b9d3f5;">مجتاز بنجاح</small>
      </div>
    </section>

    <section class="plan-start-spotlight">
      <div style="display:flex; flex-direction:column; gap:8px; max-width:680px;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="tag tag-irreg">اليوم المختار: اليوم ${d} من 30</span>
          ${
            dayScore
              ? `<span class="tag tag-opp">🏆 أفضل درجة: ${dayScore.best}/${dayScore.total} (${Math.round((dayScore.best / dayScore.total) * 100)}%) • عدد المرات: ${dayScore.attempts}×</span>`
              : `<span class="tag tag-reg">جاهز للاختبار</span>`
          }
          ${isDayDone ? `<span class="tag" style="background:rgba(16,185,129,0.2); color:#6ee7b7;">✅ مكتمل</span>` : ""}
        </div>

        <h3 style="font-size:1.55rem; font-weight:900; color:#ffffff;">
          اختبار اليوم ${d} الشامل (Duolingo &amp; Busuu Interactive Mode)
        </h3>
        <p style="color:var(--muted); font-size:0.93rem;">
          يشمل كل الأقسام (الأفعال وتصريفاتها، الأزمنة، الملكية و <span class="es-text">tu/te/tú</span> و <span class="es-text">Ser/Estar</span> وحروف الجر، الكلمات اليومية، البيزنس، كلمات الطلاقة، الفريزال فيربز، الصفات، القوالب، والعقارات وسماعي المكالمات) — ويتكرر العنصر الواحد داخل الجلسة بـ <strong>3 طرق مختلفة</strong> (اختيار ← توصيل/إكمال جملة ← كتابة باليد) لتثبيت الإملاء والفهم!
        </p>
      </div>

      <div style="display:flex; flex-direction:column; align-items:stretch; gap:8px; min-width:215px;">
        <button type="button" class="btn-start-big" onclick="startDayExam(${d}, 36)">
          <span>🚀</span>
          <span>البدء — اليوم ${d}</span>
        </button>
        ${
          isDayDone
            ? `<button type="button" class="btn btn-outline btn-sm" onclick="completeDay(${d}, false)">↩️ إعادة فتح اليوم</button>`
            : ""
        }
      </div>
    </section>

    <section class="toolbar-card">
      <h3 style="font-size:1.08rem;">اختر اليوم واضغط «البدء» فوراً (اليوم 1 ← اليوم 30):</h3>
      <div class="days-grid">${daysHtml}</div>
    </section>
  `;
}

window.selectPlanDay = (day) => {
  APP.selectedDay = day;
  renderActiveTab();
};
window.jumpToVerbUnit = (u) => {
  APP.verbUnit = u;
  APP.verbChapter = 0;
  APP.verbSearch = "";
  switchTab("verbs");
};
window.jumpToWordUnit = (u) => {
  APP.wordMode = "unit";
  APP.wordUnit = u;
  APP.wordSearch = "";
  switchTab("words");
};
window.openTenseIdx = (idx) => {
  APP.selectedTenseIdx = idx;
  switchTab("tenses");
};
window.openPatternIdx = (idx) => {
  APP.selectedPatternIdx = idx;
  switchTab("patterns");
};
window.completeDay = async (day, completed) => {
  APP.data.state = await apiPost("/api/progress/day", { day_num: day, completed });
  if (completed) {
    APP.selectedDay = Math.min(30, day + 1);
    showToast(`🎉 أحسنت! أتممت اليوم ${day} وحصلت على +50 XP!`);
  }
  updateHeaderAndBadges();
  renderActiveTab();
};

/* =========================================================================
   2. 500 VERBS VIEW (4 TENSES + FLASHCARDS + QUIZ EVERY 20 VERBS)
   ========================================================================= */
function renderVerbsView(root) {
  const totalUnits = 25; // 25 x 20 = 500
  let unitPills = "";
  for (let u = 1; u <= totalUnits; u++) {
    const sc = getUnitScore("verbs", u);
    const passed = sc && sc.best >= Math.ceil(sc.total * 0.7);
    const sIdx = (u - 1) * 20 + 1;
    const eIdx = u * 20;
    unitPills += `
      <button class="unit-pill ${APP.verbUnit === u && !APP.verbSearch && APP.verbChapter === 0 ? "active" : ""} ${passed ? "passed" : ""}"
              onclick="selectVerbUnit(${u})">
        <span>وحدة ${u} (${sIdx}–${eIdx})</span>
        ${sc ? `<small>[${sc.best}/${sc.total}]</small>` : ""}
      </button>
    `;
  }

  let list = APP.data.verbs;
  const q = APP.verbSearch.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (v) =>
        v.infinitive.includes(q) ||
        v.arabic.includes(q) ||
        Object.values(v.tables).some((arr) => arr.some((f) => f.toLowerCase().includes(q)))
    );
  } else if (APP.verbChapter > 0) {
    list = list.filter((v) => v.chapter_num === APP.verbChapter);
  } else {
    const start = (APP.verbUnit - 1) * 20;
    list = list.slice(start, start + 20);
  }

  if (APP.verbFilter === "mx") list = list.filter((v) => v.is_mx);
  else if (APP.verbFilter === "irreg") list = list.filter((v) => v.badge_ar !== "قياسي");
  else if (APP.verbFilter === "unlearned") list = list.filter((v) => !isLearned("verb", v.num));

  const unitStart = (APP.verbUnit - 1) * 20 + 1;
  const unitEnd = APP.verbUnit * 20;
  const unitVerbs = APP.data.verbs.slice(unitStart - 1, unitEnd);
  const unitLearnedCount = unitVerbs.filter((v) => isLearned("verb", v.num)).length;
  const unitScore = getUnitScore("verbs", APP.verbUnit);

  const cardsHtml = list
    .map((v) => {
      const learned = isLearned("verb", v.num);
      const SPOKEN_PRONOUNS = ["Yo", "Tú", "Usted", "Nosotros", "Ustedes", "Ellos"];
      const rowsHtml = APP.data.pronouns
        .map((p, rIdx) => {
          const isPlur = rIdx >= 3;
          return `
            <tr class="${rIdx === 3 ? "plural-start" : ""}">
              <td class="${isPlur ? "num-cell-plur" : "num-cell-sing"}">${esc(p.num_ar)}</td>
              <td class="pron-cell">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  <span style="color:var(--muted); font-size:0.82rem;">${esc(p.ar)}</span>
                  <strong class="es-text" style="font-size:0.88rem;">${esc(p.es)}</strong>
                </div>
              </td>
              ${["pres", "prog", "pret", "fut"]
                .map((tk) => {
                  const form = v.tables[tk][rIdx];
                  const spokenCtx = form.includes("(hay)")
                    ? "Hay. Usted ha."
                    : `${SPOKEN_PRONOUNS[rIdx]} ${form}.`;
                  return `
                    <td>
                      <button type="button" class="conj-form-btn" data-speak="${esc(spokenCtx)}" data-rate="0.95" title="اضغط لسماع النطق في سياق الضمير (${SPOKEN_PRONOUNS[rIdx]})">
                        <span>${esc(form)}</span>
                        <small style="opacity:0.45;">🔊</small>
                      </button>
                    </td>
                  `;
                })
                .join("")}
            </tr>
          `;
        })
        .join("");

      return `
        <article class="verb-card ${learned ? "is-learned" : ""}">
          <div class="verb-card-hdr">
            <div class="verb-title-left">
              <span class="verb-num-badge">#${String(v.num).padStart(3, "0")}</span>
              <span class="verb-inf es-text">${esc(v.display_inf)}</span>
              <span class="tag ${v.badge_ar === "قياسي" ? "tag-reg" : "tag-irreg"}">${esc(v.badge_ar)}</span>
              ${v.is_mx ? '<span class="tag tag-mx">MX مكسيكي</span>' : ""}
              ${audioButtonsHtml(v.infinitive)}
            </div>
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
              <span class="verb-ar-meaning">${esc(v.arabic)}</span>
              <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('verb', ${v.num})">
                ${learned ? "✓ حفظته" : "☆ أضف للمحفوظ"}
              </button>
            </div>
          </div>
          <div class="conj-table-wrap">
            <table class="conj-table">
              <thead>
                <tr>
                  <th>العدد</th>
                  <th>الضمير • Pronombre</th>
                  <th>المضارع • Presente</th>
                  <th>المستمر • Continuo</th>
                  <th>الماضي • Pretérito</th>
                  <th>المستقبل • Futuro</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </article>
      `;
    })
    .join("");

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>⚡ مدرب أشهر 500 فعل في اللهجة المكسيكية</h2>
        <p>مصرفة كاملة مع المفرد والجمع في 4 أزمنة (المضارع، المضارع المستمر، الماضي، المستقبل) — اضغط على أي تصريف لسماع نطقه، وامتحن نفسك بعد كل 20 فعل!</p>
      </div>
    </section>

    <section class="toolbar-card">
      <div class="unit-pills-bar">${unitPills}</div>

      <div class="filter-row">
        <input type="search" class="input-search" placeholder="ابحث عن أي فعل بالعربي أو الإسباني أو أي تصريف (مثلاً: يحاول، platicar، platiqué)..."
               value="${esc(APP.verbSearch)}" oninput="onVerbSearch(this.value)" />
        <select class="select-box" onchange="onVerbChapter(this.value)">
          <option value="0" ${APP.verbChapter === 0 ? "selected" : ""}>عرض حسب وحدات الـ 20 فعل</option>
          ${APP.data.verb_chapters
            .map(
              (c) =>
                `<option value="${c.num}" ${APP.verbChapter === c.num ? "selected" : ""}>${esc(c.title_ar)}</option>`
            )
            .join("")}
        </select>
        <select class="select-box" onchange="onVerbFilter(this.value)">
          <option value="all" ${APP.verbFilter === "all" ? "selected" : ""}>كل الأفعال</option>
          <option value="mx" ${APP.verbFilter === "mx" ? "selected" : ""}>الأفعال المكسيكية (MX)</option>
          <option value="irreg" ${APP.verbFilter === "irreg" ? "selected" : ""}>الشاذة وتغيّر الجذر</option>
          <option value="unlearned" ${APP.verbFilter === "unlearned" ? "selected" : ""}>غير المحفوظة بعد</option>
        </select>
      </div>

      <div class="unit-action-banner">
        <div>
          <strong>الوحدة ${APP.verbUnit}: الأفعال #${unitStart} – #${unitEnd}</strong>
          <span style="color:var(--muted); font-size:0.86rem; margin-right:10px;">
            حفظت ${unitLearnedCount}/20 فعل ${unitScore ? `• أفضل نتيجة امتحان: ${unitScore.best}/${unitScore.total}` : ""}
          </span>
        </div>
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <select class="select-box" style="padding:5px 10px; font-size:0.83rem;" onchange="APP.verbQuizTense = this.value">
            <option value="all" ${APP.verbQuizTense === "all" ? "selected" : ""}>امتحان في الأزمنة الـ 4</option>
            <option value="pres" ${APP.verbQuizTense === "pres" ? "selected" : ""}>المضارع البسيط فقط</option>
            <option value="prog" ${APP.verbQuizTense === "prog" ? "selected" : ""}>المضارع المستمر فقط</option>
            <option value="pret" ${APP.verbQuizTense === "pret" ? "selected" : ""}>الماضي البسيط فقط</option>
            <option value="fut" ${APP.verbQuizTense === "fut" ? "selected" : ""}>المستقبل فقط</option>
          </select>
          <button class="btn btn-outline btn-sm" onclick="startVerbFlashcards(${APP.verbUnit})">🃏 مراجعة الـ 20 فعل</button>
          <button class="btn btn-primary btn-sm" onclick="startVerbUnitQuiz(${APP.verbUnit})">🏆 امتحان الـ 20 فعل</button>
          <button class="btn btn-gold btn-sm" onclick="markUnitVerbsLearned(${APP.verbUnit})">✓ حفظت الوحدة</button>
        </div>
      </div>
    </section>

    <div style="display:flex; flex-direction:column; gap:16px;">
      ${cardsHtml || '<div class="toolbar-card">لا توجد أفعال مطابقة لبحثك.</div>'}
    </div>
  `;
}

window.selectVerbUnit = (u) => {
  APP.verbUnit = u;
  APP.verbChapter = 0;
  APP.verbSearch = "";
  renderActiveTab();
};
window.onVerbSearch = (val) => {
  APP.verbSearch = val;
  renderActiveTab();
};
window.onVerbChapter = (val) => {
  APP.verbChapter = Number(val);
  APP.verbSearch = "";
  renderActiveTab();
};
window.onVerbFilter = (val) => {
  APP.verbFilter = val;
  renderActiveTab();
};
window.markUnitVerbsLearned = (u) => {
  const slice = APP.data.verbs.slice((u - 1) * 20, u * 20).map((v) => v.num);
  markBulkLearned("verb", slice);
};

/* =========================================================================
   3. 1,000 WORDS VIEW (20 CATEGORIES + 50 UNITS OF 20 WORDS)
   ========================================================================= */
function renderWordsView(root) {
  let pillsHtml = "";
  for (let u = 1; u <= 50; u++) {
    const sc = getUnitScore("words", u);
    const passed = sc && sc.best >= Math.ceil(sc.total * 0.7);
    pillsHtml += `
      <button class="unit-pill ${APP.wordMode === "unit" && APP.wordUnit === u && !APP.wordSearch ? "active" : ""} ${passed ? "passed" : ""}"
              onclick="selectWordUnit(${u})">
        <span>وحدة ${u}</span>
        ${sc ? `<small>[${sc.best}/${sc.total}]</small>` : ""}
      </button>
    `;
  }

  let list = APP.data.words;
  const q = APP.wordSearch.trim().toLowerCase();
  if (q) {
    list = list.filter((w) => w.es.toLowerCase().includes(q) || w.ar.includes(q));
  } else if (APP.wordMode === "cat") {
    list = list.filter((w) => w.cat_num === APP.wordCat);
  } else {
    list = list.filter((w) => w.unit === APP.wordUnit);
  }

  const activeQuizUnit = APP.wordMode === "cat" ? (APP.wordCat - 1) * 2 + 1 : APP.wordUnit;
  const currentPool = list.slice(0, 50);
  const learnedInPool = currentPool.filter((w) => isLearned("word", w.id)).length;

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>📚 أشهر 1000 كلمة في الإسبانية المكسيكية</h2>
        <p>مقسمة إلى 20 تصنيفاً شاملة (أيام الأسبوع، الشهور، التواريخ، الأعمار، العائلة، الصفات الحلو والوحش، المطبخ المكسيكي، السفر، العمل، التكنولوجيا) + 50 امتحاناً!</p>
      </div>
    </section>

    <section class="toolbar-card">
      <div class="unit-pills-bar">${pillsHtml}</div>
      <div class="filter-row">
        <input type="search" class="input-search" placeholder="ابحث في الـ 1000 كلمة بالعربي أو الإسباني..."
               value="${esc(APP.wordSearch)}" oninput="APP.wordSearch = this.value; renderActiveTab();" />
        <select class="select-box" onchange="selectWordCat(this.value)">
          <option value="0" ${APP.wordMode === "unit" ? "selected" : ""}>تصفح بوحدات الـ 20 كلمة (50 وحدة)</option>
          ${APP.data.word_categories
            .map(
              (c) =>
                `<option value="${c.num}" ${APP.wordMode === "cat" && APP.wordCat === c.num ? "selected" : ""}>${esc(c.title_ar)} (50 كلمة)</option>`
            )
            .join("")}
        </select>
      </div>

      <div class="unit-action-banner">
        <div>
          <strong>${APP.wordMode === "cat" ? esc(APP.data.word_categories[APP.wordCat - 1].title_ar) : `الوحدة ${APP.wordUnit} (20 كلمة)`}</strong>
          <span style="color:var(--muted); font-size:0.86rem; margin-right:8px;">محفوظ: ${learnedInPool}/${currentPool.length}</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" onclick="startVocabFlashcards('words')">🃏 بطاقات المراجعة</button>
          <button class="btn btn-primary btn-sm" onclick="startVocabQuiz('words', ${activeQuizUnit})">🏆 امتحان على هذه المجموعة</button>
          <button class="btn btn-gold btn-sm" onclick="markPoolWordsLearned()">✓ حفظت المجموعة</button>
        </div>
      </div>
    </section>

    <div class="cards-grid">
      ${list
        .map((w) => {
          const learned = isLearned("word", w.id);
          return `
            <div class="item-card ${learned ? "is-learned" : ""}">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <span style="font-size:0.75rem; color:var(--muted); font-weight:700;">#${w.id} • ${esc(w.cat_ar.replace(/^\d+\.\s*/, ""))}</span>
                  ${w.is_mx ? '<span class="tag tag-mx">MX</span>' : ""}
                </div>
                <div class="item-es-big es-text">${esc(w.es)}</div>
                <div class="item-ar-big" style="margin-top:4px;">${esc(w.ar)}</div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px;">
                ${audioButtonsHtml(w.es)}
                <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('word', ${w.id})">
                  ${learned ? "✓ محفوظ" : "☆ حفظ"}
                </button>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

window.selectWordUnit = (u) => {
  APP.wordMode = "unit";
  APP.wordUnit = u;
  APP.wordSearch = "";
  renderActiveTab();
};
window.selectWordCat = (val) => {
  const n = Number(val);
  if (n === 0) {
    APP.wordMode = "unit";
  } else {
    APP.wordMode = "cat";
    APP.wordCat = n;
  }
  APP.wordSearch = "";
  renderActiveTab();
};
window.markPoolWordsLearned = () => {
  const list =
    APP.wordMode === "cat"
      ? APP.data.words.filter((w) => w.cat_num === APP.wordCat)
      : APP.data.words.filter((w) => w.unit === APP.wordUnit);
  markBulkLearned("word", list.map((w) => w.id));
};

/* =========================================================================
   4. 100 PHRASAL VERBS VIEW
   ========================================================================= */
function renderPhrasalsView(root) {
  let pills = "";
  for (let u = 1; u <= 5; u++) {
    const sc = getUnitScore("phrasals", u);
    const passed = sc && sc.best >= Math.ceil(sc.total * 0.7);
    pills += `
      <button class="unit-pill ${APP.phrasalUnit === u && !APP.phrasalSearch ? "active" : ""} ${passed ? "passed" : ""}"
              onclick="APP.phrasalUnit=${u}; APP.phrasalSearch=''; renderActiveTab();">
        <span>وحدة ${u} (${(u - 1) * 20 + 1}–${u * 20})</span>
        ${sc ? `<small>[${sc.best}/${sc.total}]</small>` : ""}
      </button>
    `;
  }

  let list = APP.data.phrasals;
  const q = APP.phrasalSearch.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (p) =>
        p.es.toLowerCase().includes(q) ||
        p.ar.includes(q) ||
        p.ex_es.toLowerCase().includes(q)
    );
  } else {
    list = list.filter((p) => p.unit === APP.phrasalUnit);
  }

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>🧩 أشهر 100 فريزال فيرب وتعبير فعلي في الإسبانية المكسيكية</h2>
        <p>التراكيب الفعلية اليومية التي تجعلك تتحدث كأهل المكسيك (مثل echarle ganas, ponerse las pilas, darse cuenta, acabar de) مع أمثلة حقيقية مسموعة وامتحان لكل 20 تعبير!</p>
      </div>
    </section>

    <section class="toolbar-card">
      <div class="unit-pills-bar">${pills}</div>
      <div class="filter-row">
        <input type="search" class="input-search" placeholder="ابحث في الفريزال فيربز بالعربي أو الإسباني..."
               value="${esc(APP.phrasalSearch)}" oninput="APP.phrasalSearch = this.value; renderActiveTab();" />
      </div>
      <div class="unit-action-banner">
        <strong>الوحدة ${APP.phrasalUnit}: التراكيب الفعلية (${(APP.phrasalUnit - 1) * 20 + 1}–${APP.phrasalUnit * 20})</strong>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" onclick="startVocabFlashcards('phrasals')">🃏 مراجعة البطاقات</button>
          <button class="btn btn-primary btn-sm" onclick="startVocabQuiz('phrasals', ${APP.phrasalUnit})">🏆 امتحان الـ 20 فريزال فيرب</button>
        </div>
      </div>
    </section>

    <div class="cards-grid">
      ${list
        .map((p) => {
          const learned = isLearned("phrasal", p.id);
          return `
            <div class="item-card ${learned ? "is-learned" : ""}">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:0.78rem; color:var(--muted); font-weight:800;">#${p.id}</span>
                  ${p.is_mx ? '<span class="tag tag-mx">MX مكسيكي</span>' : ""}
                </div>
                <div class="item-es-big es-text" style="margin-top:4px;">${esc(p.es)}</div>
                <div class="item-ar-big" style="margin:4px 0 8px;">${esc(p.ar)}</div>
                <div class="item-example-box">
                  <div class="es-text" style="font-weight:800; color:var(--emerald-800);">${esc(p.ex_es)}</div>
                  <div style="color:var(--muted); margin-top:2px;">${esc(p.ex_ar)}</div>
                  <div style="margin-top:6px;">
                    <button type="button" class="audio-btn" data-speak="${esc(p.ex_es)}" data-rate="0.94">🔊 اسمع الجملة</button>
                  </div>
                </div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                ${audioButtonsHtml(p.es)}
                <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('phrasal', ${p.id})">
                  ${learned ? "✓ محفوظ" : "☆ حفظ"}
                </button>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

/* =========================================================================
   5. 100 ADJECTIVES VIEW (الحلو والوحش + المذكر والمؤنث + العكس)
   ========================================================================= */
function renderAdjectivesView(root) {
  let pills = "";
  for (let u = 1; u <= 5; u++) {
    const sc = getUnitScore("adjectives", u);
    const passed = sc && sc.best >= Math.ceil(sc.total * 0.7);
    pills += `
      <button class="unit-pill ${APP.adjUnit === u && !APP.adjSearch ? "active" : ""} ${passed ? "passed" : ""}"
              onclick="APP.adjUnit=${u}; APP.adjSearch=''; renderActiveTab();">
        <span>وحدة ${u} (${(u - 1) * 20 + 1}–${u * 20})</span>
        ${sc ? `<small>[${sc.best}/${sc.total}]</small>` : ""}
      </button>
    `;
  }

  let list = APP.data.adjectives;
  const q = APP.adjSearch.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (a) =>
        a.es.toLowerCase().includes(q) ||
        a.ar.includes(q) ||
        a.opposite_es.toLowerCase().includes(q)
    );
  } else {
    list = list.filter((a) => a.unit === APP.adjUnit);
  }

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>🎨 أشهر 100 صفة وأضدادها في الإسبانية المكسيكية</h2>
        <p>الحلو والوحش، المذكر والمؤنث، والعكس لكل صفة مع جمل يومية حقيقية مسموعة وامتحانات بعد كل 20 صفة!</p>
      </div>
    </section>

    <section class="toolbar-card">
      <div class="unit-pills-bar">${pills}</div>
      <div class="filter-row">
        <input type="search" class="input-search" placeholder="ابحث في الصفات بالعربي أو الإسباني..."
               value="${esc(APP.adjSearch)}" oninput="APP.adjSearch = this.value; renderActiveTab();" />
      </div>
      <div class="unit-action-banner">
        <strong>الوحدة ${APP.adjUnit}: الصفات (${(APP.adjUnit - 1) * 20 + 1}–${APP.adjUnit * 20})</strong>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" onclick="startVocabFlashcards('adjectives')">🃏 مراجعة البطاقات</button>
          <button class="btn btn-primary btn-sm" onclick="startVocabQuiz('adjectives', ${APP.adjUnit})">🏆 امتحان الـ 20 صفة</button>
        </div>
      </div>
    </section>

    <div class="cards-grid">
      ${list
        .map((a) => {
          const learned = isLearned("adjective", a.id);
          return `
            <div class="item-card ${learned ? "is-learned" : ""}">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  <span style="font-size:0.76rem; color:var(--muted); font-weight:700;">#${a.id} • ${esc(a.category_ar)}</span>
                  ${a.is_mx ? '<span class="tag tag-mx">MX</span>' : ""}
                </div>
                <div class="item-es-big es-text" style="margin-top:4px;">${esc(a.es)}</div>
                <div class="item-ar-big" style="margin:3px 0 6px;">${esc(a.ar)}</div>
                <div style="margin-bottom:8px;">
                  <span class="tag tag-opp">↔ العكس: <span class="es-text" style="margin:0 4px;">${esc(a.opposite_es)}</span> (${esc(a.opposite_ar)})</span>
                </div>
                <div class="item-example-box">
                  <div class="es-text" style="font-weight:800; color:var(--emerald-800);">${esc(a.ex_es)}</div>
                  <div style="color:var(--muted);">${esc(a.ex_ar)}</div>
                  <div style="margin-top:5px;">
                    <button type="button" class="audio-btn" data-speak="${esc(a.ex_es)}" data-rate="0.94">🔊 اسمع المثال</button>
                  </div>
                </div>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                ${audioButtonsHtml(a.masc)}
                <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('adjective', ${a.id})">
                  ${learned ? "✓ محفوظ" : "☆ حفظ"}
                </button>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

/* =========================================================================
   6. 6 CORE TENSES EXPLAINED IN ARABIC VIEW
   ========================================================================= */
function renderTensesView(root) {
  const lessons = APP.data.tenses;
  const t = lessons[APP.selectedTenseIdx] || lessons[0];

  const tabsHtml = lessons
    .map(
      (les, idx) => `
      <button class="unit-pill ${idx === APP.selectedTenseIdx ? "active" : ""}"
              onclick="APP.selectedTenseIdx=${idx}; renderActiveTab();">
        ${esc(les.title_ar)}
      </button>
    `
    )
    .join("");

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>⏳ شرح أشهر 6 أزمنة في اللغة الإسبانية بالعربي</h2>
        <p>المضارع البسيط • المضارع المستمر • الماضي البسيط • المستقبل • المضارع التام • الماضي التام — شرح مبسط بالعربية مع أساسيات التصريف وأمثلة مكسيكية حقيقية واختبار لكل زمن!</p>
      </div>
    </section>

    <section class="toolbar-card">
      <div class="unit-pills-bar">${tabsHtml}</div>
    </section>

    <article class="lesson-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
        <div>
          <span class="tag tag-reg es-text">${esc(t.title_es)}</span>
          <h3 style="font-size:1.5rem; margin-top:4px; color:var(--emerald-900);">${esc(t.title_ar)}</h3>
          <p style="color:var(--emerald-700); font-weight:700;">${esc(t.tagline_ar)}</p>
        </div>
        <button class="btn btn-primary" onclick="startTenseQuiz(${APP.selectedTenseIdx})">🏆 اختبر فهمك لهذا الزمن</button>
      </div>

      <p style="font-size:1rem; background:var(--emerald-50); padding:13px 16px; border-radius:10px;">
        ${fmtRich(t.summary_ar)}
      </p>

      <div>
        <h4 style="margin-bottom:8px; color:var(--emerald-800);">📌 متى نستخدم هذا الزمن؟</h4>
        <ul style="padding-right:20px; display:flex; flex-direction:column; gap:6px;">
          ${t.when_to_use_ar.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
      </div>

      <div>
        <h4 style="margin-bottom:8px; color:var(--emerald-800);">🛠️ قاعدة وأساسيات التصريف:</h4>
        <p style="margin-bottom:8px; font-weight:700;">${esc(t.formula_ar)}</p>
        <div class="conj-table-wrap">
          <table class="conj-table">
            <thead>
              <tr>
                <th>الضمير</th>
                <th>أفعال -AR (Hablar)</th>
                <th>أفعال -ER (Comer)</th>
                <th>أفعال -IR (Vivir / Escribir)</th>
              </tr>
            </thead>
            <tbody>
              ${t.endings_table
                .map(
                  (row) => `
                <tr>
                  <td style="font-weight:800;">${esc(row.pronoun)}</td>
                  <td class="es-text" style="font-weight:700;">${esc(row.ar)}</td>
                  <td class="es-text" style="font-weight:700;">${esc(row.er)}</td>
                  <td class="es-text" style="font-weight:700;">${esc(row.ir)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="callout-tip">
        <strong>💡 الشواذ والملاحظات المهمة:</strong>
        <p style="margin-top:4px;">${esc(t.irregulars_note_ar)}</p>
      </div>

      <div class="callout-tip" style="background:var(--crimson-soft); border-right-color:var(--crimson);">
        <strong>🇲🇽 سر اللهجة المكسيكية:</strong>
        <p style="margin-top:4px;">${esc(t.mx_tip_ar)}</p>
      </div>

      <div>
        <h4 style="margin-bottom:8px; color:var(--emerald-800);">🔑 الكلمات الدالة على الزمن:</h4>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${t.markers
            .map(
              ([mEs, mAr]) =>
                `<span class="tag tag-reg" style="font-size:0.85rem; padding:5px 11px;"><strong class="es-text">${esc(mEs)}</strong> &nbsp;=&nbsp; ${esc(mAr)}</span>`
            )
            .join("")}
        </div>
      </div>

      <div>
        <h4 style="margin-bottom:10px; color:var(--emerald-800);">🔊 أمثلة حقيقية من الحياة اليومية في المكسيك:</h4>
        <div class="cards-grid">
          ${t.examples
            .map(
              (ex) => `
            <div class="item-card">
              <div>
                <div class="es-text" style="font-weight:800; font-size:1.05rem; color:var(--emerald-900);">${esc(ex.es)}</div>
                <div style="color:var(--muted); margin-top:4px; font-weight:700;">${esc(ex.ar)}</div>
              </div>
              <div>${audioButtonsHtml(ex.es)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </article>
  `;
}

/* =========================================================================
   7. LINGO-STYLE CONVERSATIONAL PATTERNS VIEW
   ========================================================================= */
function renderPatternsView(root) {
  const patterns = APP.data.patterns;
  const p = patterns[APP.selectedPatternIdx] || patterns[0];

  const pills = patterns
    .map(
      (pat, idx) => `
      <button class="unit-pill ${idx === APP.selectedPatternIdx ? "active" : ""}"
              onclick="APP.selectedPatternIdx=${idx}; renderActiveTab();">
        قالب #${pat.id}
      </button>
    `
    )
    .join("");

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>🗣️ أشهر 15 قالب محادثة جاهز في الإسبانية (طريقة Lingo Patterns)</h2>
        <p>تعلّم القالب مرة واحدة وبدّل الفعل أو الكلمة لتكوّن عشرات الجمل الصحيحة فوراً (مثل: «لما أخلص الشغل هعمل كذا»، «If I were you / لو كنت مكانك»، «نفسي أعمل كذا»، «لسه عامل كذا»)!</p>
      </div>
    </section>

    <section class="toolbar-card">
      <div class="unit-pills-bar">${pills}</div>
    </section>

    <article class="lesson-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
        <div>
          <span class="tag tag-mx">قالب محادثة #${p.id}</span>
          <h3 class="es-text" style="font-size:1.4rem; margin-top:6px; color:var(--emerald-900);">${esc(p.title_es)}</h3>
          <p style="font-size:1.1rem; font-weight:800; color:var(--crimson); margin-top:2px;">${esc(p.title_ar)}</p>
        </div>
        <button class="btn btn-primary" onclick="startPatternQuiz(${APP.selectedPatternIdx})">🏆 تدرّب على بناء جمل القالب</button>
      </div>

      <div class="callout-tip">
        <strong>🧠 شرح القالب وسر تركيب الجملة:</strong>
        <p style="margin-top:4px;">${fmtRich(p.rule_ar)}</p>
      </div>

      <h4 style="color:var(--emerald-800);">🔊 جمل تطبيقية حقيقية على نفس القالب (اضغط للاستماع والترديد):</h4>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${p.variations
          .map(
            (v, i) => `
          <div class="sentence-row">
            <div>
              <div class="es-text" style="font-weight:900; font-size:1.08rem; color:var(--emerald-900);">${i + 1}. ${esc(v.es)}</div>
              <div style="color:var(--muted); font-weight:700; margin-top:2px;">${esc(v.ar)}</div>
            </div>
            <div>${audioButtonsHtml(v.es)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </article>
  `;
}

/* =========================================================================
   8. 5,000 DAILY SENTENCES VIEW (SERVER-PAGINATED + SEARCH + WORD-BANK QUIZ)
   ========================================================================= */
async function loadSentencesAndRender() {
  if (APP.cloudMode) {
    if (!APP.allSentencesStatic) {
      const sRes = await fetch("/data/sentences_5000.json");
      APP.allSentencesStatic = await sRes.json();
    }
    const q = APP.sentSearch.trim().toLowerCase();
    let perPage = 20;
    let page = Math.max(1, APP.sentPage || 1);
    let filtered = APP.allSentencesStatic;

    if (q) {
      if (APP.sentCat > 0) {
        filtered = filtered.filter((s) => s.cat_num === APP.sentCat);
      }
      filtered = filtered.filter(
        (s) => s.es.toLowerCase().includes(q) || s.ar.toLowerCase().includes(q)
      );
    } else if (APP.sentUseUnit) {
      filtered = filtered.filter((s) => s.unit === APP.sentUnit);
      page = 1;
    } else {
      if (APP.sentCat > 0) {
        filtered = filtered.filter((s) => s.cat_num === APP.sentCat);
      }
      perPage = 25;
    }

    const total = filtered.length;
    const start = (page - 1) * perPage;
    APP.sentCache = {
      items: filtered.slice(start, start + perPage),
      total,
      page,
      per_page: perPage,
    };
    if (APP.activeTab === "sentences") {
      renderSentencesDom(document.getElementById("view-root"));
    }
    return;
  }

  const params = new URLSearchParams();
  if (APP.sentSearch.trim()) {
    params.set("q", APP.sentSearch.trim());
    if (APP.sentCat > 0) params.set("cat", String(APP.sentCat));
    params.set("page", String(APP.sentPage));
    params.set("per_page", "20");
  } else if (APP.sentUseUnit) {
    params.set("unit", String(APP.sentUnit));
    params.set("per_page", "20");
  } else {
    params.set("cat", String(APP.sentCat));
    params.set("page", String(APP.sentPage));
    params.set("per_page", "25");
  }
  const res = await fetch(`/api/sentences?${params.toString()}`);
  APP.sentCache = await res.json();
  if (APP.activeTab === "sentences") {
    renderSentencesDom(document.getElementById("view-root"));
  }
}

function renderSentencesView(root) {
  root.innerHTML = '<div class="toolbar-card">جاري تحميل الجمل...</div>';
  loadSentencesAndRender();
}

function renderSentencesDom(root) {
  if (!root) return;
  const { items, total, page, per_page } = APP.sentCache;
  const totalPages = Math.max(1, Math.ceil(total / per_page));

  let unitOptions = "";
  for (let u = 1; u <= 250; u++) {
    const sc = getUnitScore("sentences", u);
    const label = `الوحدة ${u} (الجمل ${(u - 1) * 20 + 1}–${u * 20})${sc ? ` ✓ [${sc.best}/${sc.total}]` : ""}`;
    unitOptions += `<option value="${u}" ${APP.sentUnit === u ? "selected" : ""}>${label}</option>`;
  }

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>💬 موسوعة أشهر 5,000 جملة يومية في الإسبانية المكسيكية</h2>
        <p>مقسمة إلى 10 مواقف حياتية و250 وحدة تدريبية (20 جملة لكل وحدة) مع النطق الصوتي الطبيعي والبطيء وامتحان ترتيب وبناء الجمل على طريقة Duolingo!</p>
      </div>
    </section>

    <section class="toolbar-card">
      <div class="filter-row">
        <input type="search" class="input-search" id="sent-search-input"
               placeholder="ابحث في الـ 5000 جملة بالعربي أو الإسباني (مثلاً: مطار، تاكو، trabajo، cuando termine)..."
               value="${esc(APP.sentSearch)}"
               onkeydown="if(event.key==='Enter'){APP.sentSearch=this.value; APP.sentPage=1; loadSentencesAndRender();}" />
        <button class="btn btn-outline btn-sm" onclick="APP.sentSearch=document.getElementById('sent-search-input').value; APP.sentPage=1; loadSentencesAndRender();">🔍 بحث</button>

        <select class="select-box" onchange="onSelectSentCategory(this.value)">
          <option value="0" ${APP.sentUseUnit ? "selected" : ""}>التصفح بوحدات الـ 20 جملة (250 وحدة)</option>
          ${APP.data.sentence_categories
            .map(
              (c) =>
                `<option value="${c.num}" ${!APP.sentUseUnit && APP.sentCat === c.num ? "selected" : ""}>${esc(c.title_ar)} (500 جملة)</option>`
            )
            .join("")}
        </select>

        ${
          APP.sentUseUnit && !APP.sentSearch
            ? `<select class="select-box" onchange="APP.sentUnit=Number(this.value); loadSentencesAndRender();">${unitOptions}</select>`
            : ""
        }
      </div>

      <div class="unit-action-banner">
        <div>
          <strong>${
            APP.sentSearch
              ? `نتائج البحث: ${total} جملة`
              : APP.sentUseUnit
              ? `الوحدة التدريبية ${APP.sentUnit} (20 جملة)`
              : `${esc(APP.data.sentence_categories[APP.sentCat - 1]?.title_ar || "")} (${total} جملة)`
          }</strong>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${
            APP.sentUseUnit && !APP.sentSearch
              ? `
                <button class="btn btn-outline btn-sm" onclick="APP.sentUnit=Math.max(1, APP.sentUnit-1); loadSentencesAndRender();">→ الوحدة السابقة</button>
                <button class="btn btn-outline btn-sm" onclick="APP.sentUnit=Math.min(250, APP.sentUnit+1); loadSentencesAndRender();">الوحدة التالية ←</button>
              `
              : ""
          }
          <button class="btn btn-primary btn-sm" onclick="startSentenceBuilderQuiz()">🏆 امتحان بناء واستماع الجمل المعروضة</button>
        </div>
      </div>
    </section>

    <div style="display:flex; flex-direction:column; gap:10px;">
      ${items
        .map((s) => {
          const learned = isLearned("sentence", s.id);
          return `
            <div class="sentence-row ${learned ? "is-learned" : ""}">
              <div style="flex:1; min-width:240px;">
                <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">#${s.id} • ${esc(s.cat_ar)}</div>
                <div class="es-text" style="font-size:1.08rem; font-weight:900; color:var(--emerald-900); margin-top:2px;">${esc(s.es)}</div>
                <div style="font-size:0.96rem; font-weight:700; color:var(--ink); margin-top:2px;">${esc(s.ar)}</div>
              </div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                ${audioButtonsHtml(s.es)}
                <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleSentenceLearned(${s.id})">
                  ${learned ? "✓ حفظتها" : "☆ حفظ"}
                </button>
              </div>
            </div>
          `;
        })
        .join("")}
    </div>

    ${
      (!APP.sentUseUnit || APP.sentSearch) && totalPages > 1
        ? `
      <div class="toolbar-card" style="flex-direction:row; justify-content:center; align-items:center; gap:12px;">
        <button class="btn btn-outline btn-sm" ${page <= 1 ? "disabled" : ""} onclick="APP.sentPage--; loadSentencesAndRender();">السابق</button>
        <strong>صفحة ${page} من ${totalPages}</strong>
        <button class="btn btn-outline btn-sm" ${page >= totalPages ? "disabled" : ""} onclick="APP.sentPage++; loadSentencesAndRender();">التالي</button>
      </div>
    `
        : ""
    }
  `;
}

window.onSelectSentCategory = (val) => {
  const n = Number(val);
  APP.sentSearch = "";
  APP.sentPage = 1;
  if (n === 0) {
    APP.sentUseUnit = true;
  } else {
    APP.sentUseUnit = false;
    APP.sentCat = n;
  }
  loadSentencesAndRender();
};

window.toggleSentenceLearned = async (sid) => {
  await toggleLearned("sentence", sid, false);
  renderSentencesDom(document.getElementById("view-root"));
};

/* =========================================================================
   9. SMART MISTAKE REVIEW & CUSTOM EXAM ARENA VIEW
   ========================================================================= */
function renderReviewView(root) {
  const mistakes = APP.data.state.mistakes || [];

  root.innerHTML = `
    <section class="hero-banner">
      <div>
        <h2>🧠 بنك مراجعة الأخطاء والامتحان الشامل المخصص</h2>
        <p>أي سؤال تخطئ فيه في أي اختبار يُحفظ هنا تلقائياً لتراجعه وتتقنه، كما يمكنك تصميم امتحان مخصص في أي قسم تريده!</p>
      </div>
    </section>

    <section class="lesson-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <h3>🔥 بنك الأخطاء المسجلة (${mistakes.length})</h3>
          <p style="color:var(--muted); font-size:0.9rem;">أجب عنها بشكل صحيح في جلسة تصفية الأخطاء لإزالتها وكسب +10 XP عن كل نقطة!</p>
        </div>
        ${
          mistakes.length
            ? `<button class="btn btn-primary" onclick="startMistakesDrill()">🚀 ابدأ جلسة تصفية الأخطاء الآن</button>`
            : ""
        }
      </div>

      ${
        mistakes.length === 0
          ? `<div style="padding:18px; background:var(--emerald-50); border-radius:12px; font-weight:700; color:var(--emerald-800);">🎉 رائع! سجل أخطائك نظيف تماماً حالياً. خذ امتحانات في الأفعال أو الكلمات أو الجمل لاختبار مستواك!</div>`
          : `<div style="display:flex; flex-direction:column; gap:8px;">
              ${mistakes
                .slice(0, 25)
                .map(
                  (m) => `
                <div class="sentence-row">
                  <div>
                    <span class="tag tag-irreg">${esc(m.section)}</span>
                    <div style="font-weight:700; margin-top:4px;">${esc(m.prompt_ar)}</div>
                    <div class="es-text" style="font-weight:900; color:var(--emerald-800);">الإجابة: ${esc(m.target_es)}</div>
                  </div>
                  <div style="display:flex; gap:6px; align-items:center;">
                    ${audioButtonsHtml(m.target_es)}
                    <button class="btn btn-outline btn-sm" onclick="resolveMistakeManual(${m.id})">✓ أتقنتها</button>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>`
      }
    </section>

    <section class="lesson-card">
      <h3>🎯 مصمم الامتحانات المخصصة</h3>
      <p style="color:var(--muted); font-size:0.9rem;">اختر القسم الذي تريد التدرب عليه اليوم وعدد الأسئلة وابدأ الاختبار فوراً:</p>
      <div class="filter-row">
        <select id="custom-exam-sec" class="select-box">
          <option value="mixed">امتحان شامل مختلط (أفعال + كلمات + فريزال + صفات)</option>
          <option value="essentials">🧱 امتحان أساسيات تكوين الجمل (هذا/هذه + الملكية + Ser/Estar + حروف الجر)</option>
          <option value="everyday">🌍 امتحان كلمات وتعبيرات الحياة اليومية (البيت + الشارع + الموبايل + الفلوس)</option>
          <option value="business">💼 امتحان إسبانية البيزنس والشركات (الإيميلات + التكست + المكتب + HR)</option>
          <option value="fillers">🎙️ امتحان كلمات الطلاقة وملء الفراغ (Filler Words &amp; Fluency Bridges)</option>
          <option value="re_listening">🎧 امتحان السماعي لمكالمات العقارات الحقيقية (Real Cold Calls Audio)</option>
          <option value="realestate">🏠 امتحان العقارات الأمريكية الشامل (أسئلة + ردود + اعتراضات + مصطلحات)</option>
          <option value="verbs">تصريفات الأفعال الـ 500 (الأزمنة الـ 4)</option>
          <option value="words">الكلمات الـ 1000</option>
          <option value="phrasals">الفريزال فيربز الـ 100</option>
          <option value="adjectives">الصفات الـ 100 وأضدادها</option>
        </select>
        <select id="custom-exam-cnt" class="select-box">
          <option value="15">15 سؤالاً</option>
          <option value="20" selected>20 سؤالاً</option>
          <option value="30">30 سؤالاً</option>
        </select>
        <button class="btn btn-gold" onclick="startCustomExam()">🏆 ابدأ الامتحان المخصص</button>
      </div>
    </section>
  `;
}

window.resolveMistakeManual = async (id) => {
  APP.data.state = await apiPost("/api/progress/mistake/resolve", { id });
  updateHeaderAndBadges();
  renderActiveTab();
};

/* =========================================================================
   FLASHCARD TRAINER MODAL
   ========================================================================= */
function openModal() {
  document.getElementById("trainer-modal").classList.remove("hidden");
}

function closeModal() {
  stopCurrentAudio();
  document.getElementById("trainer-modal").classList.add("hidden");
  APP.quiz = null;
  APP.flash = null;
}
window.closeModal = closeModal;

function launchFlashcards(title, cards) {
  if (!cards.length) return;
  APP.flash = { title, cards, idx: 0, flipped: false };
  openModal();
  renderFlashcardModal(true);
}

function renderFlashcardModal(autoSpeak = true) {
  const f = APP.flash;
  if (!f) return;
  const card = f.cards[f.idx];
  const body = document.getElementById("trainer-modal-body");

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
      <strong>🃏 ${esc(f.title)} (${f.idx + 1} / ${f.cards.length})</strong>
      <button class="btn btn-outline btn-sm" onclick="closeModal()">✕ إغلاق</button>
    </div>

    <div class="quiz-progress-track">
      <div class="quiz-progress-fill" style="width:${((f.idx + 1) / f.cards.length) * 100}%"></div>
    </div>

    <div class="flashcard-stage" onclick="flipFlashcard()">
      <span class="tag tag-reg">${f.flipped ? "المعنى والتفاصيل (اضغط للقلب)" : "الكلمة / الفعل بالإسبانية (اضغط لإظهار المعنى)"}</span>
      <div class="es-text" style="font-size:1.85rem; font-weight:900; color:var(--emerald-900);">${esc(card.front_es)}</div>
      ${
        f.flipped
          ? `
            <div style="font-size:1.3rem; font-weight:800; color:var(--crimson);">${esc(card.back_ar)}</div>
            ${card.extra_html || ""}
          `
          : `<small style="color:var(--muted);">اضغط على البطاقة لإظهار الترجمة والتصريفات</small>`
      }
    </div>

    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
      <div>${audioButtonsHtml(card.speak_es || card.front_es)}</div>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-outline" ${f.idx === 0 ? "disabled" : ""} onclick="stepFlashcard(-1)">السابق</button>
        ${
          card.item_type && card.item_id
            ? `<button class="btn btn-gold" onclick="markFlashLearnedAndNext()">✓ حفظته والتالي</button>`
            : ""
        }
        <button class="btn btn-primary" onclick="stepFlashcard(1)">${f.idx + 1 === f.cards.length ? "إنهاء المراجعة 🎉" : "التالي ←"}</button>
      </div>
    </div>
  `;
  if (f.idx + 1 < f.cards.length) {
    const nextCard = f.cards[f.idx + 1];
    prefetchTts(nextCard.speak_es || nextCard.front_es);
  }
  if (autoSpeak) {
    speakEs(card.speak_es || card.front_es, 0.96);
  }
}

window.flipFlashcard = () => {
  if (!APP.flash) return;
  APP.flash.flipped = !APP.flash.flipped;
  renderFlashcardModal(false);
};

window.stepFlashcard = (delta) => {
  if (!APP.flash) return;
  const next = APP.flash.idx + delta;
  if (next >= APP.flash.cards.length) {
    showToast("🎉 أحسنت! أتممت مراجعة البطاقات.");
    closeModal();
    return;
  }
  APP.flash.idx = Math.max(0, next);
  APP.flash.flipped = false;
  renderFlashcardModal();
};

window.markFlashLearnedAndNext = async () => {
  if (!APP.flash) return;
  const c = APP.flash.cards[APP.flash.idx];
  if (c.item_type && c.item_id && !isLearned(c.item_type, c.item_id)) {
    await toggleLearned(c.item_type, c.item_id, false);
  }
  window.stepFlashcard(1);
};

window.startVerbFlashcards = (unitNum) => {
  const slice = APP.data.verbs.slice((unitNum - 1) * 20, unitNum * 20);
  const cards = slice.map((v) => ({
    front_es: v.display_inf,
    speak_es: v.infinitive,
    back_ar: v.arabic,
    item_type: "verb",
    item_id: v.num,
    extra_html: `
      <div class="es-text" style="font-size:0.9rem; color:var(--muted); margin-top:6px;">
        <strong>Yo:</strong> ${esc(v.tables.pres[0])} • ${esc(v.tables.prog[0])} • ${esc(v.tables.pret[0])} • ${esc(v.tables.fut[0])}
      </div>
    `,
  }));
  launchFlashcards(`بطاقات الأفعال — الوحدة ${unitNum}`, cards);
};

window.startVocabFlashcards = (section) => {
  let cards = [];
  let title = "";
  if (section === "words") {
    const list =
      APP.wordMode === "cat"
        ? APP.data.words.filter((w) => w.cat_num === APP.wordCat)
        : APP.data.words.filter((w) => w.unit === APP.wordUnit);
    title = `بطاقات الكلمات (${list.length})`;
    cards = list.map((w) => ({
      front_es: w.es,
      speak_es: w.es,
      back_ar: w.ar,
      item_type: "word",
      item_id: w.id,
    }));
  } else if (section === "phrasals") {
    const list = APP.data.phrasals.filter((p) => p.unit === APP.phrasalUnit);
    title = `بطاقات الفريزال فيربز — الوحدة ${APP.phrasalUnit}`;
    cards = list.map((p) => ({
      front_es: p.es,
      speak_es: p.es,
      back_ar: p.ar,
      item_type: "phrasal",
      item_id: p.id,
      extra_html: `<div class="es-text" style="font-size:0.92rem; color:var(--emerald-800);">${esc(p.ex_es)}</div><div>${esc(p.ex_ar)}</div>`,
    }));
  } else if (section === "adjectives") {
    const list = APP.data.adjectives.filter((a) => a.unit === APP.adjUnit);
    title = `بطاقات الصفات — الوحدة ${APP.adjUnit}`;
    cards = list.map((a) => ({
      front_es: a.es,
      speak_es: a.masc,
      back_ar: `${a.ar} (العكس: ${a.opposite_es})`,
      item_type: "adjective",
      item_id: a.id,
      extra_html: `<div class="es-text" style="font-size:0.92rem; color:var(--emerald-800);">${esc(a.ex_es)}</div>`,
    }));
  }
  launchFlashcards(title, cards);
};

window.startDayFlashcards = (day) => {
  const re = APP.data.realestate;
  const vCards = getSpacedDayPool(APP.data.verbs, day).combined.slice(0, 8).map((v) => ({
    front_es: v.display_inf,
    speak_es: v.infinitive,
    back_ar: `[⚡ فعل] ${v.arabic}`,
    item_type: "verb",
    item_id: v.num,
    extra_html: `<div class="es-text" style="font-size:0.9rem; color:var(--muted); margin-top:4px;">Yo: ${esc(v.tables.pres[0])} • ${esc(v.tables.prog[0])} • ${esc(v.tables.pret[0])} • ${esc(v.tables.fut[0])}</div>`,
  }));
  const reQCards = getSpacedDayPool(re?.questions || [], day).combined.slice(0, 5).map((q) => ({
    front_es: q.q_es,
    speak_es: q.q_es,
    back_ar: `[🏠 سؤال عقارات] ${q.q_ar}`,
    item_type: "re_q",
    item_id: q.id,
    extra_html: `<div class="es-text" style="font-size:0.86rem; color:var(--emerald-900); margin-top:5px;">رد مالك: “${esc(q.replies[0].es)}”</div>`,
  }));
  const reVocCards = getSpacedDayPool(re?.vocab || [], day).combined.slice(0, 6).map((v) => ({
    front_es: v.es,
    speak_es: v.es,
    back_ar: `[🏘️ مصطلح عقاري] ${v.ar} (${v.en})`,
    item_type: "re_vocab",
    item_id: v.id,
  }));
  const evCards = getSpacedDayPool(APP.data.everyday_life?.items || [], day).combined.slice(0, 6).map((x) => ({
    front_es: x.es,
    speak_es: x.es,
    back_ar: `[🌍 حياة يومية] ${x.ar}`,
    item_type: "everyday",
    item_id: x.id,
    extra_html: `<div class="es-text" style="font-size:0.88rem; color:var(--emerald-900); margin-top:4px;">“${esc(x.ex_es)}”</div>`,
  }));
  const bizCards = getSpacedDayPool(APP.data.business_spanish?.items || [], day).combined.slice(0, 4).map((b) => ({
    front_es: b.es,
    speak_es: b.es,
    back_ar: `[💼 بيزنس وشركات] ${b.ar} (${b.en})`,
    item_type: "business",
    item_id: b.id,
  }));
  const filCards = getSpacedDayPool(APP.data.fillers_fluency?.items || [], day).combined.slice(0, 4).map((f) => ({
    front_es: f.es,
    speak_es: f.es,
    back_ar: `[🎙️ كلمة طلاقة] ${f.ar}\n🇺🇸 ${f.en}`,
    item_type: "filler",
    item_id: f.id,
  }));
  const pCards = getSpacedDayPool(APP.data.phrasals, day).combined.slice(0, 4).map((p) => ({
    front_es: p.es,
    speak_es: p.es,
    back_ar: `[🧩 فريزال فيرب] ${p.ar}`,
    item_type: "phrasal",
    item_id: p.id,
  }));
  const aCards = getSpacedDayPool(APP.data.adjectives, day).combined.slice(0, 4).map((a) => ({
    front_es: a.es,
    speak_es: a.masc,
    back_ar: `[🎨 صفة] ${a.ar} (العكس: ${a.opposite_es})`,
    item_type: "adjective",
    item_id: a.id,
  }));
  const wCards = getSpacedDayPool(APP.data.words, day).combined.slice(0, 6).map((w) => ({
    front_es: w.es,
    speak_es: w.es,
    back_ar: `[📚 كلمة شائعة] ${w.ar}`,
    item_type: "word",
    item_id: w.id,
  }));
  launchFlashcards(
    `مراجعة البطاقات الشاملة لليوم ${day} (ميكس كل الأقسام + تكرار متباعد)`,
    shuffle([...vCards, ...reQCards, ...reVocCards, ...evCards, ...bizCards, ...filCards, ...pCards, ...aCards, ...wCards])
  );
};

/* =========================================================================
   DUOLINGO / BUSUU INTERACTIVE QUIZ ENGINE
   Supports:
     - 'mcq'      : 4-option multiple choice
     - 'type'     : Written Spanish input with clickable accent keyboard & smart reflexive/accent checking
     - 'listen'   : Audio listening prompt + 4 choices
     - 'wordbank' : Duolingo-style scrambled word tiles sentence builder
   ========================================================================= */
function buildVerbQuestions(verbsPool, count = 18, tenseFilter = "all") {
  const tenseKeys = tenseFilter === "all" ? ["pres", "prog", "pret", "fut"] : [tenseFilter];
  const questions = [];
  const shuffledVerbs = shuffle(verbsPool);

  for (let i = 0; i < count; i++) {
    const v = shuffledVerbs[i % shuffledVerbs.length];
    const tKey = tenseKeys[i % tenseKeys.length];
    const tInfo = TENSE_LABELS[tKey];
    const pIdx = Math.floor(Math.random() * 6);
    const pron = APP.data.pronouns[pIdx];
    const correctForm = v.tables[tKey][pIdx];

    // Alternate question modes: Conjugation MCQ (50%), Written Conjugation (30%), Listening / Meaning (20%)
    const roll = i % 5;

    if (roll === 0 || roll === 2) {
      // Conjugation MCQ using distractors from the SAME verb across other pronouns/tenses!
      const allFormsOfVerb = [];
      ["pres", "prog", "pret", "fut"].forEach((tk) => {
        v.tables[tk].forEach((f) => {
          if (f !== correctForm && !allFormsOfVerb.includes(f)) allFormsOfVerb.push(f);
        });
      });
      const distractors = pickRandom(allFormsOfVerb, 3);
      questions.push({
        kind: "mcq",
        isEsOptions: true,
        prompt_ar: `ما تصريف الفعل «${v.display_inf}» (${v.arabic.split("(")[0].trim()}) مع الضمير «${pron.es} — ${pron.ar}» في زمن ${tInfo.ar} (${tInfo.es})؟`,
        speak_on_load: "",
        answer: correctForm,
        alt_answers: [],
        options: shuffle([correctForm, ...distractors]),
        hint: `${pron.es} + ${v.display_inf} (${tInfo.ar})`,
      });
    } else if (roll === 1 || roll === 3) {
      // Written conjugation question!
      // Accept alternative reflexive placement for Present Continuous (e.g., 'estoy bañándome' as well as 'me estoy bañando')
      const alts = [];
      if (tKey === "prog" && v.infinitive.endswith ? false : tKey === "prog" && v.infinitive.endsWith("se")) {
        const parts = correctForm.split(" "); // [clitic, estar, gerund]
        if (parts.length === 3) {
          alts.push(`${parts[1]} ${parts[2]}${parts[0]}`);
        }
      }
      questions.push({
        kind: "type",
        prompt_ar: `اكتب تصريف الفعل «${v.display_inf}» (${v.arabic.split("(")[0].trim()}) مع الضمير «${pron.es} (${pron.ar})» في زمن ${tInfo.ar}:`,
        sub_prompt_es: `${pron.es} ___`,
        answer: correctForm,
        alt_answers: alts,
        hint: `الفعل: ${v.display_inf} | الزمن: ${tInfo.es}`,
      });
    } else {
      // Listening + Meaning question
      const wrongVerbs = pickRandom(APP.data.verbs, 3, (x) => x.num === v.num);
      questions.push({
        kind: "listen",
        speak_text: `${pron.es.split("/")[0].trim()} ${correctForm}`,
        prompt_ar: `🔊 اسمع النطق وحدد المعنى والزمن الصحيح لهذه الصيغة (${pron.es.split("/")[0].trim()} ...):`,
        answer: `${v.arabic.split("/")[0].trim()} — (${tInfo.ar})`,
        options: shuffle([
          `${v.arabic.split("/")[0].trim()} — (${tInfo.ar})`,
          ...wrongVerbs.map((wv, idx) => {
            const otherT = TENSE_LABELS[["pres", "pret", "fut", "prog"][idx % 4]].ar;
            return `${wv.arabic.split("/")[0].trim()} — (${otherT})`;
          }),
        ]),
        target_es_for_bank: correctForm,
        hint: `${correctForm} (${v.display_inf})`,
      });
    }
  }
  return questions;
}

function buildVocabQuestions(items, allItems, sectionName, count = 16) {
  const pool = shuffle(items);
  const questions = [];
  const totalQ = Math.min(count, pool.length * 2);

  for (let i = 0; i < totalQ; i++) {
    const item = pool[i % pool.length];
    const cleanEs = item.masc || item.es.split("/")[0].replace(/\+\s*inf\.?/i, "").trim();
    const others = pickRandom(allItems, 3, (x) => x.id === item.id);
    const mode = i % 4;

    if (mode === 0) {
      // Arabic -> Spanish MCQ
      questions.push({
        kind: "mcq",
        isEsOptions: true,
        prompt_ar: `ما المقابل الإسباني لـ: «${item.ar}»؟`,
        answer: item.es,
        options: shuffle([item.es, ...others.map((o) => o.es)]),
        hint: item.ar,
      });
    } else if (mode === 1) {
      // Listening -> Arabic MCQ
      questions.push({
        kind: "listen",
        speak_text: item.ex_es || cleanEs,
        prompt_ar: `🔊 اسمع الكلمة / التعبير واختر المعنى الصحيح:`,
        answer: item.ar,
        options: shuffle([item.ar, ...others.map((o) => o.ar)]),
        target_es_for_bank: item.es,
        hint: item.es,
      });
    } else if (mode === 2 && sectionName === "adjectives") {
      // Opposite quiz for Adjectives!
      questions.push({
        kind: "mcq",
        isEsOptions: true,
        prompt_ar: `ما عكس (ضد) الصفة «${item.es}» (${item.ar})؟`,
        answer: item.opposite_es,
        options: shuffle([item.opposite_es, ...others.map((o) => o.opposite_es)]),
        hint: `عكس ${item.es}`,
      });
    } else {
      // Typing test!
      questions.push({
        kind: "type",
        prompt_ar: `اكتب بالإسبانية: «${item.ar}»`,
        sub_prompt_es: item.ex_es ? `مثال: ${item.ex_ar}` : "",
        answer: cleanEs,
        alt_answers: [item.es, item.fem || ""].filter(Boolean),
        hint: `تبدأ بـ: ${cleanEs.slice(0, 2)}...`,
      });
    }
  }
  return questions;
}

function buildSentenceWordBankQuestions(sentencesPool, count = 12) {
  const chosen = shuffle(sentencesPool).slice(0, Math.min(count, sentencesPool.length));
  return chosen.map((s, idx) => {
    const tokens = s.es.split(/\s+/).filter(Boolean);
    if (idx % 3 === 2 && sentencesPool.length >= 4) {
      // Listening comprehension MCQ
      const distractors = pickRandom(sentencesPool, 3, (x) => x.id === s.id);
      return {
        kind: "listen",
        speak_text: s.es,
        prompt_ar: "🔊 اسمع الجملة الإسبانية واختر ترجمتها العربية الصحيحة:",
        answer: s.ar,
        options: shuffle([s.ar, ...distractors.map((d) => d.ar)]),
        target_es_for_bank: s.es,
        hint: s.es,
      };
    }
    // Duolingo Word-Bank Sentence Builder!
    const extraWords = ["no", "muy", "ayer", "siempre", "casa", "tengo"].filter(
      (w) => !tokens.some((t) => normalizeEs(t) === w)
    );
    const tileObjs = shuffle([...tokens, ...extraWords.slice(0, 2)]).map((word, tId) => ({
      id: tId,
      word,
    }));
    return {
      kind: "wordbank",
      prompt_ar: `رتّب الكلمات لتكوين الجملة الإسبانية الصحيحة:\n«${s.ar}»`,
      answer: s.es,
      tokens,
      tiles: tileObjs,
      selectedTileIds: [],
      hint: s.ar,
    };
  });
}

function launchQuiz(config) {
  APP.quiz = {
    title: config.title,
    section: config.section,
    unit_num: config.unit_num || 1,
    questions: config.questions,
    idx: 0,
    score: 0,
    answered: false,
    lastCorrect: false,
    lastFeedback: "",
    mistakes: [],
    isMistakeDrill: Boolean(config.isMistakeDrill),
  };
  openModal();
  renderQuizStep();
}

function renderQuizStep() {
  const qz = APP.quiz;
  if (!qz) return;
  const body = document.getElementById("trainer-modal-body");

  if (qz.idx >= qz.questions.length) {
    renderQuizSummary(body);
    return;
  }

  const q = qz.questions[qz.idx];
  const pct = (qz.idx / qz.questions.length) * 100;

  let interactionHtml = "";

  if (q.kind === "mcq" || q.kind === "listen") {
    interactionHtml = `
      ${
        q.kind === "listen"
          ? `
        <div style="display:flex; justify-content:center; gap:10px; margin:6px 0;">
          <button type="button" class="btn btn-gold" data-speak="${esc(q.speak_text)}" data-rate="0.95">🔊 اسمع مرة أخرى</button>
          <button type="button" class="btn btn-outline" data-speak="${esc(q.speak_text)}" data-rate="0.68">🐢 اسمع ببطء</button>
        </div>
      `
          : ""
      }
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(230px, 1fr)); gap:10px;">
        ${q.options
          .map((opt, oIdx) => {
            let cls = "quiz-option";
            if (q.isEsOptions) cls += " es-text";
            if (qz.answered) {
              if (opt === q.answer) cls += " opt-correct";
              else if (opt === q.chosen) cls += " opt-wrong";
            }
            return `
              <button type="button" class="${cls}" ${qz.answered ? "disabled" : ""}
                      onclick="submitMcqAnswer(${oIdx})">
                ${esc(opt)}
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  } else if (q.kind === "type") {
    const accents = ["á", "é", "í", "ó", "ú", "ü", "ñ", "¿", "¡"];
    interactionHtml = `
      ${q.sub_prompt_es ? `<div class="es-text" style="text-align:center; font-weight:800; color:var(--muted);">${esc(q.sub_prompt_es)}</div>` : ""}
      <input type="text" id="quiz-type-input" class="quiz-input" placeholder="اكتب الإجابة بالإسبانية هنا..."
             value="${esc(q.typedValue || "")}" ${qz.answered ? "disabled" : ""}
             onkeydown="if(event.key==='Enter'){submitTypedAnswer();}" autocomplete="off" />
      <div class="accent-kb">
        ${accents
          .map(
            (ch) =>
              `<button type="button" class="accent-key" ${qz.answered ? "disabled" : ""} onclick="insertAccentChar('${ch}')">${ch}</button>`
          )
          .join("")}
      </div>
      ${
        !qz.answered
          ? `<button type="button" class="btn btn-primary" onclick="submitTypedAnswer()">تحقق من الإجابة ✓</button>`
          : ""
      }
    `;
  } else if (q.kind === "wordbank") {
    const selectedWords = q.selectedTileIds.map((tid) => q.tiles.find((t) => t.id === tid));
    interactionHtml = `
      <div class="word-bank-answer">
        ${
          selectedWords.length === 0
            ? `<span style="color:var(--muted); font-family:'Cairo',sans-serif; direction:rtl; width:100%; text-align:center;">اضغط على الكلمات بالأسفل لترتيب الجملة...</span>`
            : selectedWords
                .map(
                  (t) =>
                    `<button type="button" class="word-tile" ${qz.answered ? "disabled" : ""} onclick="removeWordTile(${t.id})">${esc(t.word)}</button>`
                )
                .join("")
        }
      </div>
      <div class="word-bank-pool">
        ${q.tiles
          .map((t) => {
            const used = q.selectedTileIds.includes(t.id);
            return `<button type="button" class="word-tile ${used ? "tile-used" : ""}" ${qz.answered ? "disabled" : ""} onclick="pickWordTile(${t.id})">${esc(t.word)}</button>`;
          })
          .join("")}
      </div>
      ${
        !qz.answered
          ? `<button type="button" class="btn btn-primary" onclick="submitWordBankAnswer()">تحقق من الجملة ✓</button>`
          : ""
      }
    `;
  } else if (q.kind === "cloze") {
    const accents = ["á", "é", "í", "ó", "ú", "ü", "ñ", "¿", "¡"];
    const blankHtml = qz.answered
      ? `<span class="cloze-blank cloze-filled-ok">${esc(q.answer)}</span>`
      : `<span class="cloze-blank">${esc(q.typedValue || q.chosen || "______")}</span>`;
    const renderedSent = esc(q.sentence_before) + blankHtml + esc(q.sentence_after);

    interactionHtml = `
      <div class="cloze-sentence-box">
        <div class="es-text" style="font-size:1.24rem; font-weight:900; color:var(--ink);">
          ${renderedSent}
        </div>
        <div style="font-size:0.95rem; color:var(--muted); font-weight:700;">
          ${esc(q.sentence_ar)}
        </div>
      </div>
      ${
        q.cloze_mode === "type"
          ? `
            <input type="text" id="quiz-type-input" class="quiz-input" placeholder="اكتب الكلمة أو التصريف الناقص لإكمال الجملة..."
                   value="${esc(q.typedValue || "")}" ${qz.answered ? "disabled" : ""}
                   onkeydown="if(event.key==='Enter'){submitTypedAnswer();}" autocomplete="off" />
            <div class="accent-kb">
              ${accents
                .map(
                  (ch) =>
                    `<button type="button" class="accent-key" ${qz.answered ? "disabled" : ""} onclick="insertAccentChar('${ch}')">${ch}</button>`
                )
                .join("")}
            </div>
            ${!qz.answered ? `<button type="button" class="btn btn-primary" onclick="submitTypedAnswer()">تحقق من الإكمال ✓</button>` : ""}
          `
          : `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:10px;">
              ${q.options
                .map((opt, oIdx) => {
                  let cls = "quiz-option es-text";
                  if (qz.answered) {
                    if (opt === q.answer) cls += " opt-correct";
                    else if (opt === q.chosen) cls += " opt-wrong";
                  }
                  return `
                    <button type="button" class="${cls}" ${qz.answered ? "disabled" : ""} onclick="submitMcqAnswer(${oIdx})">
                      ${esc(opt)}
                    </button>
                  `;
                })
                .join("")}
            </div>
          `
      }
    `;
  } else if (q.kind === "match") {
    interactionHtml = `
      <div class="match-columns">
        <div class="match-col">
          <div class="match-col-hdr">🇪🇸 العمود الأول (الإسبانية — اضغط للتوصيل)</div>
          ${q.leftItems
            .map((it) => {
              const solved = q.matchedIds.includes(it.id);
              const sel = q.selectedLeft === it.id;
              const wrong = q.wrongLeft === it.id;
              let cls = "match-tile es-text";
              if (solved) cls += " match-solved";
              else if (wrong) cls += " match-wrong";
              else if (sel) cls += " match-selected";
              return `
                <button type="button" class="${cls}" ${solved || qz.answered ? "disabled" : ""}
                        onclick="selectMatchLeft(${it.id})">
                  ${solved ? "✓ " : ""}${esc(it.es)}
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="match-col">
          <div class="match-col-hdr">🇸🇦 العمود الثاني (المعنى بالعربي)</div>
          ${q.rightItems
            .map((it) => {
              const solved = q.matchedIds.includes(it.id);
              const sel = q.selectedRight === it.id;
              const wrong = q.wrongRight === it.id;
              let cls = "match-tile";
              if (solved) cls += " match-solved";
              else if (wrong) cls += " match-wrong";
              else if (sel) cls += " match-selected";
              return `
                <button type="button" class="${cls}" ${solved || qz.answered ? "disabled" : ""}
                        onclick="selectMatchRight(${it.id})">
                  ${solved ? "✓ " : ""}${esc(it.ar)}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  body.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
      <strong>🏆 ${esc(qz.title)}</strong>
      <div style="display:flex; align-items:center; gap:10px;">
        <span class="tag tag-reg">سؤال ${qz.idx + 1} / ${qz.questions.length}</span>
        <button class="btn btn-outline btn-sm" onclick="closeModal()">✕ خروج</button>
      </div>
    </div>

    <div class="quiz-progress-track">
      <div class="quiz-progress-fill" style="width:${pct}%"></div>
    </div>

    ${
      q.cat_badge
        ? `<div style="display:flex; justify-content:center;"><span class="tag tag-opp" style="font-size:0.8rem; padding:3px 12px;">${esc(q.cat_badge)}</span></div>`
        : ""
    }

    <div style="font-size:1.15rem; font-weight:800; white-space:pre-line; text-align:center; padding:6px 0;">
      ${esc(q.prompt_ar)}
    </div>

    ${interactionHtml}

    ${
      qz.answered
        ? `
      <div class="quiz-feedback ${qz.lastCorrect ? "fb-ok" : "fb-err"}">
        <div>${qz.lastFeedback}</div>
      </div>
      <button type="button" class="btn btn-primary" id="btn-next-q" onclick="nextQuizQuestion()">
        ${qz.idx + 1 === qz.questions.length ? "عرض النتيجة النهائية 🏁" : "السؤال التالي ←"}
      </button>
    `
        : ""
    }
  `;

  if (!qz.answered) {
    // Prefetch next listen question in background for zero-lag playback
    const nextListen = qz.questions.slice(qz.idx + 1, qz.idx + 3).find((x) => x.kind === "listen" && x.speak_text);
    if (nextListen) prefetchTts(nextListen.speak_text);

    if (q.kind === "listen" && q.speak_text) {
      speakEs(q.speak_text, 0.95);
    } else if (q.kind === "type" || (q.kind === "cloze" && q.cloze_mode === "type")) {
      setTimeout(() => document.getElementById("quiz-type-input")?.focus(), 40);
    }
  }
}

function recordQuizAnswer(isCorrect, feedbackHtml, spokenEs) {
  const qz = APP.quiz;
  const q = qz.questions[qz.idx];
  qz.answered = true;
  qz.lastCorrect = isCorrect;
  qz.lastFeedback = feedbackHtml;

  if (isCorrect) {
    qz.score += 1;
    if (q.mistakeId) {
      apiPost("/api/progress/mistake/resolve", { id: q.mistakeId }).then((st) => {
        APP.data.state = st;
        updateHeaderAndBadges();
      });
    }
  } else {
    qz.mistakes.push({
      prompt_ar: q.prompt_ar,
      target_es: q.target_es_for_bank || q.answer,
      hint: q.hint || "",
    });
  }

  if (spokenEs) speakEs(spokenEs, 0.95);
  renderQuizStep();
}

window.submitMcqAnswer = (oIdx) => {
  const qz = APP.quiz;
  if (!qz || qz.answered) return;
  const q = qz.questions[qz.idx];
  const chosen = q.options[oIdx];
  q.chosen = chosen;
  const ok = chosen === q.answer;
  const speakTarget =
    q.kind === "cloze" && q.full_sentence_es
      ? q.full_sentence_es
      : q.kind === "listen"
      ? q.speak_text
      : q.isEsOptions
      ? q.answer
      : "";
  recordQuizAnswer(
    ok,
    ok
      ? `✅ إجابة صحيحة وممتازة! (${esc(q.full_sentence_es || q.answer)})`
      : `❌ ليست هذه! الإجابة الصحيحة هي: <strong class="es-text">${esc(q.answer)}</strong>`,
    speakTarget
  );
};

window.insertAccentChar = (ch) => {
  const inp = document.getElementById("quiz-type-input");
  if (!inp) return;
  const start = inp.selectionStart ?? inp.value.length;
  const end = inp.selectionEnd ?? inp.value.length;
  inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
  inp.focus();
  inp.setSelectionRange(start + 1, start + 1);
};

window.submitTypedAnswer = () => {
  const qz = APP.quiz;
  if (!qz || qz.answered) return;
  const q = qz.questions[qz.idx];
  const inp = document.getElementById("quiz-type-input");
  const val = inp ? inp.value : "";
  q.typedValue = val;

  const userNorm = normalizeEs(val);
  const validTargets = [q.answer, ...(q.alt_answers || [])];
  const exactMatch = validTargets.some((t) => normalizeEs(t) === userNorm);
  const accentOnlyMatch =
    !exactMatch &&
    userNorm.length > 0 &&
    validTargets.some((t) => stripAccents(normalizeEs(t)) === stripAccents(userNorm));

  const spokenOnCheck = q.full_sentence_es || q.answer;
  if (exactMatch) {
    recordQuizAnswer(true, `✅ ممتاز! كتابة دقيقة 100%: <strong class="es-text">${esc(spokenOnCheck)}</strong>`, spokenOnCheck);
  } else if (accentOnlyMatch) {
    recordQuizAnswer(
      true,
      `✅ صحيحة! انتبه فقط لعلامة النبرة (التيلدي): <strong class="es-text">${esc(spokenOnCheck)}</strong>`,
      spokenOnCheck
    );
  } else {
    recordQuizAnswer(
      false,
      `❌ الإجابة الصحيحة هي: <strong class="es-text">${esc(q.answer)}</strong>${q.full_sentence_es ? `<div class="es-text" style="margin-top:4px;">${esc(q.full_sentence_es)}</div>` : ""}`,
      spokenOnCheck
    );
  }
};

function evaluateMatchSelection() {
  const qz = APP.quiz;
  const q = qz?.questions?.[qz.idx];
  if (!q || q.selectedLeft === null || q.selectedRight === null) return;

  if (q.selectedLeft === q.selectedRight) {
    q.matchedIds.push(q.selectedLeft);
    q.selectedLeft = null;
    q.selectedRight = null;
    if (q.matchedIds.length === q.leftItems.length) {
      recordQuizAnswer(
        !q.hadWrongTry,
        q.hadWrongTry
          ? "✅ أكملت توصيل جميع الأزواج الخمسة! (تم تسجيل الملاحظة للمراجعة لتثبيتها)"
          : "✅ توصيل رائع وصحيح 100% من أول محاولة!",
        ""
      );
      return;
    }
    renderQuizStep();
  } else {
    q.hadWrongTry = true;
    q.wrongLeft = q.selectedLeft;
    q.wrongRight = q.selectedRight;
    q.selectedLeft = null;
    q.selectedRight = null;
    renderQuizStep();
    setTimeout(() => {
      q.wrongLeft = null;
      q.wrongRight = null;
      if (APP.quiz && !APP.quiz.answered) renderQuizStep();
    }, 450);
  }
}

window.selectMatchLeft = (id) => {
  const q = APP.quiz?.questions?.[APP.quiz.idx];
  if (!q || APP.quiz.answered || q.matchedIds.includes(id)) return;
  q.selectedLeft = q.selectedLeft === id ? null : id;
  const item = q.leftItems.find((x) => x.id === id);
  if (item && q.selectedLeft === id) speakEs(item.speak_es || item.es, 0.96);
  renderQuizStep();
  evaluateMatchSelection();
};

window.selectMatchRight = (id) => {
  const q = APP.quiz?.questions?.[APP.quiz.idx];
  if (!q || APP.quiz.answered || q.matchedIds.includes(id)) return;
  q.selectedRight = q.selectedRight === id ? null : id;
  renderQuizStep();
  evaluateMatchSelection();
};

window.pickWordTile = (tid) => {
  const q = APP.quiz?.questions?.[APP.quiz.idx];
  if (!q || APP.quiz.answered) return;
  if (!q.selectedTileIds.includes(tid)) {
    q.selectedTileIds.push(tid);
    const tile = q.tiles.find((t) => t.id === tid);
    if (tile) speakEs(tile.word, 1.0);
    renderQuizStep();
  }
};

window.removeWordTile = (tid) => {
  const q = APP.quiz?.questions?.[APP.quiz.idx];
  if (!q || APP.quiz.answered) return;
  q.selectedTileIds = q.selectedTileIds.filter((id) => id !== tid);
  renderQuizStep();
};

window.submitWordBankAnswer = () => {
  const qz = APP.quiz;
  if (!qz || qz.answered) return;
  const q = qz.questions[qz.idx];
  const built = q.selectedTileIds.map((id) => q.tiles.find((t) => t.id === id)?.word || "").join(" ");
  const ok = normalizeEs(built) === normalizeEs(q.answer);
  recordQuizAnswer(
    ok,
    ok
      ? `✅ تركيب ممتاز للجملة! <span class="es-text">${esc(q.answer)}</span>`
      : `❌ الترتيب الصحيح هو: <strong class="es-text">${esc(q.answer)}</strong>`,
    q.answer
  );
};

window.nextQuizQuestion = () => {
  if (!APP.quiz) return;
  APP.quiz.idx += 1;
  APP.quiz.answered = false;
  renderQuizStep();
};

async function renderQuizSummary(body) {
  const qz = APP.quiz;
  const pct = Math.round((qz.score / qz.questions.length) * 100);

  let xpGained = 0;
  if (!qz.isMistakeDrill) {
    const resp = await apiPost("/api/progress/quiz", {
      section: qz.section,
      unit_num: qz.unit_num,
      score: qz.score,
      total_q: qz.questions.length,
      mistakes: qz.mistakes,
    });
    xpGained = resp.xp_gained;
    APP.data.state = resp.state;
    updateHeaderAndBadges();
  }

  body.innerHTML = `
    <div style="text-align:center; padding:14px 0; display:flex; flex-direction:column; align-items:center; gap:12px;">
      <div style="font-size:3.2rem;">${pct >= 80 ? "🏆" : pct >= 60 ? "👏" : "💪"}</div>
      <h3 style="font-size:1.5rem;">انتهى الاختبار: ${esc(qz.title)}</h3>
      <div style="font-size:2rem; font-weight:900; color:var(--emerald-800);">
        ${qz.score} / ${qz.questions.length} (${pct}%)
      </div>
      ${xpGained ? `<div class="tag tag-irreg" style="font-size:1rem; padding:6px 16px;">⚡ ربحت +${xpGained} XP!</div>` : ""}
      <p style="color:var(--muted);">
        ${
          qz.mistakes.length === 0
            ? "أداء خرافي بدون أي خطأ!"
            : `تم حفظ ${qz.mistakes.length} نقطة في «بنك مراجعة الأخطاء» لتثبيتها لاحقاً.`
        }
      </p>
      <div style="display:flex; gap:10px; margin-top:8px; flex-wrap:wrap; justify-content:center;">
        ${
          qz.section === "plan"
            ? `
              <button class="btn btn-outline" onclick="startDayExam(${qz.unit_num}, ${qz.questions.length})">🔄 أعد امتحان اليوم ${qz.unit_num} بأسئلة متجددة</button>
              ${
                pct >= 75 && !(APP.data.state.completed_days || []).includes(qz.unit_num)
                  ? `<button class="btn btn-gold" onclick="closeModal(); completeDay(${qz.unit_num}, true);">✅ اعتمد اليوم ${qz.unit_num} كمكتمل (+50 XP)</button>`
                  : ""
              }
            `
            : ""
        }
        <button class="btn btn-primary" onclick="closeModal(); renderActiveTab();">متابعة المذاكرة ✓</button>
      </div>
    </div>
  `;
}

/* =========================================================================
   QUIZ LAUNCHER SHORTCUTS FOR EVERY SECTION
   ========================================================================= */
window.startVerbUnitQuiz = (unitNum) => {
  const pool = APP.data.verbs.slice((unitNum - 1) * 20, unitNum * 20);
  const qs = buildVerbQuestions(pool, 20, APP.verbQuizTense);
  launchQuiz({
    title: `امتحان الأفعال — الوحدة ${unitNum} (20 سؤال تصريف ومعاني)`,
    section: "verbs",
    unit_num: unitNum,
    questions: qs,
  });
};

window.startVocabQuiz = (section, unitNum) => {
  if (section === "words") {
    const pool =
      APP.wordMode === "cat"
        ? APP.data.words.filter((w) => w.cat_num === APP.wordCat)
        : APP.data.words.filter((w) => w.unit === unitNum);
    launchQuiz({
      title: `امتحان الكلمات (${pool.length} كلمة)`,
      section: "words",
      unit_num: unitNum,
      questions: buildVocabQuestions(pool, APP.data.words, "words", 20),
    });
  } else if (section === "phrasals") {
    const pool = APP.data.phrasals.filter((p) => p.unit === unitNum);
    launchQuiz({
      title: `امتحان الفريزال فيربز — الوحدة ${unitNum}`,
      section: "phrasals",
      unit_num: unitNum,
      questions: buildVocabQuestions(pool, APP.data.phrasals, "phrasals", 20),
    });
  } else if (section === "adjectives") {
    const pool = APP.data.adjectives.filter((a) => a.unit === unitNum);
    launchQuiz({
      title: `امتحان الصفات وأضدادها — الوحدة ${unitNum}`,
      section: "adjectives",
      unit_num: unitNum,
      questions: buildVocabQuestions(pool, APP.data.adjectives, "adjectives", 20),
    });
  }
};

window.startTenseQuiz = (tenseIdx) => {
  const t = APP.data.tenses[tenseIdx];
  const qs = t.quiz.map((q) => ({
    kind: "mcq",
    isEsOptions: true,
    prompt_ar: q.q,
    answer: q.answer,
    options: shuffle(q.options),
    hint: t.title_ar,
  }));
  launchQuiz({
    title: `اختبار ${t.title_ar}`,
    section: "tenses",
    unit_num: tenseIdx + 1,
    questions: qs,
  });
};

window.startPatternQuiz = (patIdx) => {
  const pat = APP.data.patterns[patIdx];
  const qs = buildSentenceWordBankQuestions(
    pat.variations.map((v, i) => ({ id: i + 1, es: v.es, ar: v.ar })),
    pat.variations.length
  );
  launchQuiz({
    title: `تدريب القالب #${pat.id}: ${pat.title_ar}`,
    section: "patterns",
    unit_num: pat.id,
    questions: qs,
  });
};

window.startSentenceBuilderQuiz = () => {
  const items = APP.sentCache.items || [];
  if (!items.length) return;
  launchQuiz({
    title: `امتحان بناء واستماع الجمل — الوحدة ${APP.sentUnit}`,
    section: "sentences",
    unit_num: APP.sentUnit,
    questions: buildSentenceWordBankQuestions(items, 14),
  });
};

function tagWithBadge(questions, badge) {
  return questions.map((q) => ({ ...q, cat_badge: q.cat_badge || badge }));
}

function makeMatchBoardQuestion(pairs, badge, promptAr = "🔗 وصّل كل عنصر في العمود الإسباني بمعناه الصحيح في العمود العربي:") {
  const cleanPairs = pairs.slice(0, 5).map((p, idx) => ({
    id: idx + 1,
    es: p.es,
    speak_es: p.speak_es || p.es,
    ar: p.ar,
  }));
  return {
    kind: "match",
    cat_badge: badge,
    prompt_ar: promptAr,
    leftItems: shuffle(cleanPairs),
    rightItems: shuffle(cleanPairs),
    matchedIds: [],
    selectedLeft: null,
    selectedRight: null,
    wrongLeft: null,
    wrongRight: null,
    hadWrongTry: false,
    answer: cleanPairs[0].es,
    target_es_for_bank: cleanPairs[0].es,
    hint: cleanPairs[0].ar,
  };
}

function makeSentenceClozeQuestion(sentenceEs, sentenceAr, targetWord, distractors, mode, badge, promptHintAr = "") {
  const idx = sentenceEs.toLowerCase().indexOf(targetWord.toLowerCase());
  if (idx === -1) return null;
  const actualToken = sentenceEs.slice(idx, idx + targetWord.length);
  const before = sentenceEs.slice(0, idx);
  const after = sentenceEs.slice(idx + targetWord.length);
  return {
    kind: "cloze",
    cloze_mode: mode, // 'type' or 'options'
    isEsOptions: true,
    cat_badge: badge,
    prompt_ar:
      mode === "type"
        ? `✍️ أكمل الجملة بكتابة الكلمة / الفعل الناقص بالإسبانية:${promptHintAr ? `\n(${promptHintAr})` : ""}`
        : `🧩 اختر الكلمة الصحيحة لإكمال الجملة الإسبانية:${promptHintAr ? `\n(${promptHintAr})` : ""}`,
    sentence_before: before,
    sentence_after: after,
    sentence_ar: sentenceAr,
    full_sentence_es: sentenceEs,
    answer: actualToken,
    alt_answers: [targetWord],
    options: mode === "options" ? shuffle([actualToken, ...distractors.slice(0, 3)]) : [],
    hint: promptHintAr || sentenceAr,
  };
}

function buildComprehensive30DayExam(day, totalCount = 36) {
  // We split the session into 3 progressive waves (Wave A -> Wave B -> Wave C)
  // so anchor verbs, phrasal verbs, vocabulary, and real estate items repeat IN 3 DIFFERENT FORMATS
  // inside the SAME session (e.g., Wave A: Option/MCQ -> Wave B: 2-Column Matching or Cloze -> Wave C: Handwritten Spelling or Sentence Builder)!
  const waveA = [];
  const waveB = [];
  const waveC = [];

  // --- ANCHOR GROUP 1: Verbs & Conjugations (3 formats for the SAME anchor verbs!) ---
  const verbPool = shuffle(getSpacedDayPool(APP.data.verbs, day).combined);
  const anchorVerbs = verbPool.slice(0, 5);
  const tenseKeys = ["pres", "prog", "pret", "fut"];

  // Format 1 (Wave A): Multiple-Choice Option for anchor verbs 0..2
  anchorVerbs.slice(0, 3).forEach((v, i) => {
    const tKey = tenseKeys[(day + i) % 4];
    const tInfo = TENSE_LABELS[tKey];
    const pIdx = (day + i * 2) % 6;
    const pron = APP.data.pronouns[pIdx];
    const correctForm = v.tables[tKey][pIdx];
    const otherForms = [];
    tenseKeys.forEach((tk) =>
      v.tables[tk].forEach((f) => {
        if (f !== correctForm && !otherForms.includes(f)) otherForms.push(f);
      })
    );
    waveA.push({
      kind: "mcq",
      isEsOptions: true,
      cat_badge: "⚡ تصريف الأفعال (مرحلة 1: اختيار)",
      prompt_ar: `اختر تصريف الفعل «${v.display_inf}» (${v.arabic.split("(")[0].trim()}) مع الضمير «${pron.es} — ${pron.ar}» في ${tInfo.ar}:`,
      answer: correctForm,
      options: shuffle([correctForm, ...pickRandom(otherForms, 3)]),
      hint: `${pron.es} + ${v.display_inf}`,
    });

    // Format 3 (Wave C): SAME verb + pronoun + tense comes back later for HANDWRITTEN SPELLING!
    const alts = [];
    if (tKey === "prog" && v.infinitive.endsWith("se")) {
      const parts = correctForm.split(" ");
      if (parts.length === 3) alts.push(`${parts[1]} ${parts[2]}${parts[0]}`);
    }
    waveC.push({
      kind: "type",
      cat_badge: "✍️ تثبيت إملاء الأفعال (مرحلة 3: كتابة باليد)",
      prompt_ar: `اكتب بإيدك تصريف الفعل «${v.display_inf}» (${v.arabic.split("(")[0].trim()}) مع «${pron.es} (${pron.ar})» في ${tInfo.ar}:`,
      sub_prompt_es: `${pron.es.split("/")[0].trim()} ______`,
      answer: correctForm,
      alt_answers: alts,
      hint: `${v.display_inf} (${tInfo.es})`,
    });
  });

  // Format 2 (Wave B): 2-Column Matching Board featuring those SAME 5 anchor verbs!
  const spokenProns = ["Yo", "Tú", "Usted", "Nosotros", "Ustedes", "Ellos"];
  waveB.push(
    makeMatchBoardQuestion(
      anchorVerbs.map((v, idx) => {
        const tk = tenseKeys[(day + idx) % 4];
        const pIdx = (day + idx * 2) % 6;
        const form = v.tables[tk][pIdx];
        return {
          es: `${spokenProns[pIdx]} ${form}`,
          speak_es: `${spokenProns[pIdx]} ${form}.`,
          ar: `${APP.data.pronouns[pIdx].ar.split("/")[0]} — ${v.arabic.split("/")[0].split("(")[0].trim()} (${TENSE_LABELS[tk].ar.replace(" البسيط", "")})`,
        };
      }),
      "🔗 توصيل الأفعال وتصريفاتها (مرحلة 2: Matching)",
      "🔗 وصّل كل تصريف فعل في العمود الإسباني بمعناه وزمنه الصحيح:"
    )
  );

  // --- ANCHOR GROUP 2: Phrasal Verbs & Everyday Expressions (MCQ -> Cloze Blank -> Matching / Typing) ---
  const phrPool = shuffle(getSpacedDayPool(APP.data.phrasals, day).combined);
  const anchorPhr = phrPool.slice(0, 2);
  const evItems = APP.data.everyday_life?.items || [];
  const anchorEv = shuffle(getSpacedDayPool(evItems, day).combined).slice(0, 3);

  // Wave A: MCQ recognition on Phrasal + Everyday
  anchorPhr.forEach((p) => {
    const others = pickRandom(APP.data.phrasals, 3, (x) => x.id === p.id);
    waveA.push({
      kind: "mcq",
      isEsOptions: true,
      cat_badge: "🧩 الفريزال فيربز والتعبيرات",
      prompt_ar: `ما التركيب الفعلي المقابل لـ: «${p.ar}»؟`,
      answer: p.es,
      options: shuffle([p.es, ...others.map((o) => o.es)]),
      hint: p.ex_ar,
    });
  });

  // Wave B: 2-Column Matching combining those SAME Phrasal Verbs + Everyday items!
  waveB.push(
    makeMatchBoardQuestion(
      [
        ...anchorPhr.map((p) => ({
          es: p.es.replace(/\+\s*inf\.?/i, "").trim(),
          ar: p.ar.split("(")[0].trim(),
        })),
        ...anchorEv.map((e) => ({
          es: e.es.split("/")[0].replace(/\(.*?\)/g, "").trim(),
          ar: e.ar.split("(")[0].trim(),
        })),
      ],
      "🔗 توصيل التعبيرات وكلمات الحياة اليومية (Matching)"
    )
  );

  // Wave C: Fill-in-the-Blank Sentence Completion (Cloze) & Handwritten Typing on those SAME Everyday items!
  anchorEv.slice(0, 2).forEach((e, idx) => {
    const primaryWord = e.es.split("/")[0].replace(/\(.*?\)/g, "").trim();
    const distractorWords = pickRandom(evItems, 3, (x) => x.id === e.id).map((x) =>
      x.es.split("/")[0].replace(/\(.*?\)/g, "").trim()
    );
    const clozeQ = makeSentenceClozeQuestion(
      e.ex_es,
      e.ex_ar,
      primaryWord,
      distractorWords,
      idx === 0 ? "type" : "options",
      "✍️ إكمال الجمل اليومية (Fill in the Blank)",
      e.ar
    );
    if (clozeQ) {
      waveC.push(clozeQ);
    } else {
      waveC.push({
        kind: "type",
        cat_badge: "✍️ كتابة كلمات الحياة اليومية",
        prompt_ar: `اكتب بالإسبانية: «${e.ar}»`,
        sub_prompt_es: `مثال: ${e.ex_ar}`,
        answer: primaryWord,
        alt_answers: e.es.split("/").map((s) => s.replace(/\(.*?\)/g, "").trim()),
        hint: e.en,
      });
    }
  });

  // --- ANCHOR GROUP 3: U.S. Real Estate, House Interior Parts, Objections & Live Call Listening ---
  const re = APP.data.realestate;
  const anchorReVoc = shuffle(getSpacedDayPool(re.vocab, day).combined).slice(0, 5);
  const anchorReQ = shuffle(getSpacedDayPool(re.questions, day).combined)[0];
  const anchorReObj = shuffle(getSpacedDayPool(re.objections, day).combined)[0];

  // Wave A: Real Estate Vocab MCQ + Seller Objection Rebuttal
  if (anchorReVoc[0]) {
    const v0 = anchorReVoc[0];
    const others = pickRandom(re.vocab, 3, (x) => x.id === v0.id);
    waveA.push({
      kind: "mcq",
      isEsOptions: true,
      cat_badge: "🏘️ عقارات أمريكا وأجزاء البيت",
      prompt_ar: `ما المصطلح الإسباني لـ: «${v0.en} — ${v0.ar}»؟`,
      answer: v0.es,
      options: shuffle([v0.es, ...others.map((x) => x.es)]),
      hint: v0.en,
    });
  }
  if (anchorReObj) {
    const others = pickRandom(re.objections, 3, (x) => x.id === anchorReObj.id);
    const reb = anchorReObj.rebuttals[day % anchorReObj.rebuttals.length];
    waveA.push({
      kind: "mcq",
      isEsOptions: true,
      cat_badge: "🛡️ الرد على اعتراضات الملاك (Rebuttals)",
      prompt_ar: `قال لك المالك: “${anchorReObj.obj_es}” (${anchorReObj.obj_ar})\nما أنسب رد عليه؟`,
      answer: reb.es,
      options: shuffle([reb.es, ...others.map((x) => x.rebuttals[0].es)]),
      hint: reb.ar,
    });
  }

  // Wave B: 2-Column Matching of 5 Real Estate & House Interior terms (including v0 again!) + Real Call Audio Listening
  waveB.push(
    makeMatchBoardQuestion(
      anchorReVoc.map((v) => ({
        es: v.es.split("/")[0].replace(/\(.*?\)/g, "").trim(),
        ar: `${v.ar.split("(")[0].trim()} (${v.en.split("/")[0].trim()})`,
      })),
      "🔗 توصيل مصطلحات العقارات وأجزاء البيت (Matching)"
    )
  );

  const callIdx = ((day - 1) % (APP.data.re_listening?.calls?.length || 1)) + 1;
  waveB.push(
    ...tagWithBadge(
      buildReListeningExamQuestions(callIdx, 2).slice(0, 2),
      `🎧 سماعي مكالمات العقارات الحقيقية`
    )
  );

  // Wave C: Handwritten Spelling of v0 + Word-Bank Sentence Building of Caller Question!
  if (anchorReVoc[0]) {
    const cleanV0 = anchorReVoc[0].es.split("/")[0].replace(/\(.*?\)/g, "").trim();
    waveC.push({
      kind: "type",
      cat_badge: "✍️ تثبيت كتابة مصطلحات العقارات",
      prompt_ar: `اكتب المصطلح العقاري بالإسبانية:\n«${anchorReVoc[0].ar}» (${anchorReVoc[0].en})`,
      sub_prompt_es: `يبدأ بـ: ${cleanV0.slice(0, 4)}...`,
      answer: cleanV0,
      alt_answers: anchorReVoc[0].es.split("/").map((s) => s.replace(/\(.*?\)/g, "").trim()),
      hint: anchorReVoc[0].en,
    });
  }
  if (anchorReQ) {
    const qTokens = anchorReQ.q_es.split(/\s+/).filter(Boolean);
    if (qTokens.length <= 14) {
      const extra = ["precio", "casa", "mes", "agente"].filter(
        (w) => !qTokens.some((t) => normalizeEs(t) === w)
      );
      waveC.push({
        kind: "wordbank",
        cat_badge: "📞 تكوين سؤال الكولد كولينج",
        prompt_ar: `رتّب الكلمات لتكوين سؤال الكولر الصحيح:\n«${anchorReQ.q_ar}»`,
        answer: anchorReQ.q_es,
        tokens: qTokens,
        tiles: shuffle([...qTokens, ...extra.slice(0, 2)]).map((word, tid) => ({ id: tid, word })),
        selectedTileIds: [],
        hint: anchorReQ.q_en,
      });
    }
  }

  // --- ANCHOR GROUP 4: Sentence Essentials (tu/tú/te/ti, Ser/Estar, Demonstratives, Possessives, Prepositions) ---
  const essTopic1 = ESS_TOPICS_CYCLE[(day - 1) % ESS_TOPICS_CYCLE.length].key;
  const essTopic2 = ESS_TOPICS_CYCLE[(day + 2) % ESS_TOPICS_CYCLE.length].key;
  waveA.push(
    ...tagWithBadge(
      buildEssentialsExamQuestions(essTopic1, 2),
      "🧱 أساسيات الجملة (هذا/هذه • الملكية • tu/te • Ser/Estar)"
    )
  );
  waveB.push(
    ...tagWithBadge(
      buildEssentialsExamQuestions(essTopic2, 2),
      "🧱 مراجعة أساسيات الجملة وحروف الجر"
    )
  );

  // Cloze Fill-in-the-blank specifically drilling Ser/Estar, Prepositions & tu/te/tú in Wave C!
  const grammarClozeBank = [
    { es: "Te envío el contrato a tu correo electrónico.", ar: "هبعت لك العقد على إيميلك.", target: "tu", opts: ["tú", "te", "ti"], hint: "ملكية قبل الاسم correo" },
    { es: "Hoy estoy muy ocupado en la oficina.", ar: "النهارده أنا مشغول جداً في المكتب.", target: "estoy", opts: ["soy", "eres", "está"], hint: "حالة مؤقتة ومكان (Estar)" },
    { es: "Estos libros están encima de mi escritorio.", ar: "هذه الكتب فوق مكتبي.", target: "Estos", opts: ["Este", "Estas", "Esto"], hint: "اسم إشارة مذكر جمع قريب" },
    { es: "Vengo del hospital y voy a la farmacia.", ar: "أنا جاي من المستشفى ورايح للصيدلية.", target: "del", opts: ["al", "por", "sin"], hint: "من (de + el)" },
    { es: "Esta propiedad es nuestra y los documentos son míos.", ar: "هذا العقار بتاعنا والمستندات بتاعتي.", target: "nuestra", opts: ["nuestro", "nos", "nuestros"], hint: "ملكية لمؤنث مفرد propiedad" },
    { es: "Compré este café caliente para ti.", ar: "اشتريت هذه القهوة الساخنة عشانك.", target: "ti", opts: ["te", "tu", "tú"], hint: "ضمير بعد حرف الجر para" },
    { es: "Este carro es negro y esta casa es blanca.", ar: "هذه السيارة سوداء وهذا البيت لونه أبيض.", target: "blanca", opts: ["blanco", "blancos", "blancas"], hint: "لون لمؤنث مفرد casa" },
    { es: "Son las tres y media de la tarde.", ar: "الساعة ثلاثة ونصف عصراً.", target: "Son", opts: ["Es", "Está", "Están"], hint: "الساعة الجمع (2 إلى 12)" },
  ];
  const gCloze = grammarClozeBank[(day - 1) % grammarClozeBank.length];
  const builtGCloze = makeSentenceClozeQuestion(
    gCloze.es,
    gCloze.ar,
    gCloze.target,
    gCloze.opts,
    "type",
    "✍️ إكمال قواعد الجملة الصحيحة",
    gCloze.hint
  );
  if (builtGCloze) waveC.push(builtGCloze);

  // --- ANCHOR GROUP 5: Tenses, Lingo Patterns, 1000 Words, Adjectives, Business & Filler Words ---
  const t1 = APP.data.tenses[(day - 1) % APP.data.tenses.length];
  waveA.push({
    kind: "mcq",
    isEsOptions: true,
    cat_badge: "⏳ الأزمنة ونهايات الأفعال",
    prompt_ar: t1.quiz[day % t1.quiz.length].q,
    answer: t1.quiz[day % t1.quiz.length].answer,
    options: shuffle(t1.quiz[day % t1.quiz.length].options),
    hint: t1.title_ar,
  });

  const pat1 = APP.data.patterns[(day - 1) % APP.data.patterns.length];
  waveB.push(
    ...tagWithBadge(
      buildSentenceWordBankQuestions(
        pat1.variations.map((v, i) => ({ id: i + 1, es: v.es, ar: v.ar })),
        2
      ),
      "🗣️ قوالب المحادثة وبناء الجمل (Lingo)"
    )
  );

  // 1,000 Words + Adjectives (MCQ in Wave A -> Matching/Typing in Wave C!)
  const anchorWords = shuffle(getSpacedDayPool(APP.data.words, day).combined).slice(0, 3);
  const anchorAdjs = shuffle(getSpacedDayPool(APP.data.adjectives, day).combined).slice(0, 2);

  if (anchorWords[0]) {
    const w0 = anchorWords[0];
    const others = pickRandom(APP.data.words, 3, (x) => x.id === w0.id);
    waveA.push({
      kind: "listen",
      cat_badge: "📚 الكلمات الـ 1000 (استماع)",
      speak_text: w0.es,
      prompt_ar: "🔊 اسمع الكلمة واختر معناها الصحيح:",
      answer: w0.ar,
      options: shuffle([w0.ar, ...others.map((o) => o.ar)]),
      target_es_for_bank: w0.es,
      hint: w0.es,
    });
    const cleanW0 = w0.es.split("/")[0].replace(/\(.*?\)/g, "").trim();
    waveC.push({
      kind: "type",
      cat_badge: "✍️ تثبيت إملاء الكلمات",
      prompt_ar: `اكتب الكلمة بالإسبانية: «${w0.ar}»`,
      sub_prompt_es: "",
      answer: cleanW0,
      alt_answers: w0.es.split("/").map((s) => s.trim()),
      hint: `${cleanW0.slice(0, 2)}...`,
    });
  }

  if (anchorAdjs[0]) {
    const a0 = anchorAdjs[0];
    const others = pickRandom(APP.data.adjectives, 3, (x) => x.id === a0.id);
    waveA.push({
      kind: "mcq",
      isEsOptions: true,
      cat_badge: "🎨 الصفات وأضدادها",
      prompt_ar: `ما عكس (ضد) الصفة «${a0.es}» (${a0.ar})؟`,
      answer: a0.opposite_es,
      options: shuffle([a0.opposite_es, ...others.map((o) => o.opposite_es)]),
      hint: a0.ar,
    });
  }

  // Business Spanish + Filler Words across Wave B & Wave C
  const bizItems = APP.data.business_spanish?.items || [];
  const filItems = APP.data.fillers_fluency?.items || [];
  const dayBiz = shuffle(getSpacedDayPool(bizItems, day).combined).slice(0, 2);
  const dayFil = shuffle(getSpacedDayPool(filItems, day).combined).slice(0, 2);

  waveB.push(
    ...tagWithBadge(buildEverydayOrBusinessQuestions(dayBiz, bizItems, 2), "💼 إسبانية البيزنس والشركات")
  );
  waveC.push(
    ...tagWithBadge(buildFillersExamQuestions(dayFil, filItems, 2), "🎙️ كلمات الطلاقة (Filler Words)")
  );

  // Final Matching Board in Wave C mixing Words + Adjectives + Business + Fillers!
  const mixedFinalPairs = [
    ...anchorWords.slice(0, 2).map((w) => ({ es: w.es.split("/")[0].trim(), ar: w.ar })),
    ...anchorAdjs.slice(0, 1).map((a) => ({ es: a.masc, ar: a.ar })),
    ...dayBiz.slice(0, 1).map((b) => ({ es: b.es.split("/")[0].replace(/\(.*?\)/g, "").trim(), ar: b.ar.split("(")[0].trim() })),
    ...dayFil.slice(0, 1).map((f) => ({ es: f.es.split("/")[0].replace(/\(.*?\)/g, "").trim(), ar: f.ar.split("(")[0].trim() })),
  ];
  if (mixedFinalPairs.length >= 4) {
    waveC.push(
      makeMatchBoardQuestion(
        mixedFinalPairs,
        "🔗 توصيل شامل للتثبيت النهائي (كلمات + صفات + بيزنس + طلاقة)"
      )
    );
  }

  // Also inject up to 2 saved mistakes from past exams
  const savedMistakes = (APP.data.state.mistakes || []).slice(0, 2).map((m) => ({
    kind: "type",
    mistakeId: m.id,
    cat_badge: "🔁 مراجعة خطأ سابق لتثبيته",
    prompt_ar: m.prompt_ar,
    sub_prompt_es: m.hint ? `تلميح: ${m.hint}` : "",
    answer: m.target_es,
    alt_answers: [],
    hint: m.hint,
  }));
  waveC.push(...savedMistakes);

  // Keep Wave A -> Wave B -> Wave C order (each internally shuffled!) so repeated anchor items are naturally spaced apart!
  const orderedWaves = [...shuffle(waveA), ...shuffle(waveB), ...shuffle(waveC)];
  return orderedWaves.slice(0, totalCount);
}

window.startDayExam = (day, count = 36) => {
  const qs = buildComprehensive30DayExam(day, count);
  launchQuiz({
    title: `اختبار اليوم ${day} التفاعلي الشامل`,
    section: "plan",
    unit_num: day,
    questions: qs,
  });
};

window.startMistakesDrill = () => {
  const mistakes = APP.data.state.mistakes || [];
  if (!mistakes.length) return;
  const qs = mistakes.slice(0, 20).map((m) => ({
    kind: "type",
    mistakeId: m.id,
    prompt_ar: m.prompt_ar,
    sub_prompt_es: m.hint ? `تلميح: ${m.hint}` : "",
    answer: m.target_es,
    alt_answers: [],
    hint: m.hint,
  }));
  launchQuiz({
    title: "جلسة تصفية الأخطاء الذكية",
    section: "review",
    unit_num: 1,
    questions: qs,
    isMistakeDrill: true,
  });
};

window.startCustomExam = () => {
  const sec = document.getElementById("custom-exam-sec").value;
  const cnt = Number(document.getElementById("custom-exam-cnt").value) || 20;
  let qs = [];
  if (sec === "verbs") {
    qs = buildVerbQuestions(APP.data.verbs, cnt, "all");
  } else if (sec === "words") {
    qs = buildVocabQuestions(pickRandom(APP.data.words, cnt), APP.data.words, "words", cnt);
  } else if (sec === "phrasals") {
    qs = buildVocabQuestions(pickRandom(APP.data.phrasals, cnt), APP.data.phrasals, "phrasals", cnt);
  } else if (sec === "adjectives") {
    qs = buildVocabQuestions(pickRandom(APP.data.adjectives, cnt), APP.data.adjectives, "adjectives", cnt);
  } else if (sec === "realestate") {
    qs = buildRealEstateExamQuestions("comprehensive", cnt);
  } else if (sec === "essentials") {
    qs = buildEssentialsExamQuestions("all", cnt);
  } else if (sec === "everyday") {
    qs = buildEverydayOrBusinessQuestions(APP.data.everyday_life.items, APP.data.everyday_life.items, cnt);
  } else if (sec === "business") {
    qs = buildEverydayOrBusinessQuestions(APP.data.business_spanish.items, APP.data.business_spanish.items, cnt);
  } else if (sec === "fillers") {
    qs = buildFillersExamQuestions(APP.data.fillers_fluency.items, APP.data.fillers_fluency.items, cnt);
  } else if (sec === "re_listening") {
    qs = buildReListeningExamQuestions(0, cnt);
  } else {
    const q1 = buildVerbQuestions(APP.data.verbs, Math.ceil(cnt * 0.4), "all");
    const q2 = buildVocabQuestions(pickRandom(APP.data.words, 15), APP.data.words, "words", Math.floor(cnt * 0.3));
    const q3 = buildVocabQuestions(pickRandom(APP.data.phrasals, 10), APP.data.phrasals, "phrasals", Math.floor(cnt * 0.15));
    const q4 = buildVocabQuestions(pickRandom(APP.data.adjectives, 10), APP.data.adjectives, "adjectives", Math.max(2, cnt - q1.length - q2.length - q3.length));
    qs = shuffle([...q1, ...q2, ...q3, ...q4]);
  }
  launchQuiz({
    title: `امتحان مخصص (${qs.length} سؤالاً)`,
    section: sec,
    unit_num: 99,
    questions: qs,
  });
};

/* =========================================================================
   10. U.S. REAL ESTATE COLD CALLING & ACQUISITIONS HUB
   ========================================================================= */
function stopReScriptPlayback() {
  if (APP.reScriptTimer) {
    clearTimeout(APP.reScriptTimer);
    APP.reScriptTimer = null;
  }
  APP.reScriptActiveIdx = -1;
  stopCurrentAudio();
}

function renderRealEstateView(root) {
  const re = APP.data.realestate;
  if (!re) {
    root.innerHTML = `<div class="toolbar-card">لم يتم تحميل بيانات العقارات بعد. أعد تشغيل السيرفر المحلي.</div>`;
    return;
  }

  const sub = APP.reSubTab;
  const q = APP.reSearch.trim().toLowerCase();

  const subTabsMeta = [
    { key: "questions", ico: "📞", label: "أسئلة التأهيل + 3 ردود للمالك", count: `${re.questions.length}×3` },
    { key: "objections", ico: "🛡️", label: "الـ 39 اعتراض + 3 ردود Rebuttals", count: `${re.objections.length}×3` },
    { key: "vocab", ico: "🏘️", label: "مصطلحات العقارات الأمريكية", count: re.vocab.length },
    { key: "verbs", ico: "⚡", label: "أفعال العقارات والمكالمات", count: re.verbs.length },
    { key: "qwords", ico: "❓", label: "أدوات الاستفهام والانتقال والفويسميل", count: re.question_words.length },
    { key: "script", ico: "🎙️", label: "سكريبت المكالمة الكامل Role-Play", count: re.full_script.length },
  ];

  const subTabsHtml = subTabsMeta
    .map(
      (t) => `
      <button type="button" class="re-subtab-btn ${sub === t.key ? "active" : ""}" onclick="selectReSubTab('${t.key}')">
        <span>${t.ico}</span>
        <span>${esc(t.label)}</span>
        <span class="re-subtab-count">${esc(t.count)}</span>
      </button>
    `
    )
    .join("");

  let bodyHtml = "";

  if (sub === "questions") {
    const stages = Array.from(new Set(re.questions.map((item) => item.stage_ar)));
    let list = re.questions;
    if (APP.reStageFilter !== "all") {
      list = list.filter((item) => item.stage_ar === APP.reStageFilter);
    }
    if (q) {
      list = list.filter(
        (item) =>
          item.q_es.toLowerCase().includes(q) ||
          item.q_en.toLowerCase().includes(q) ||
          item.q_ar.includes(q) ||
          item.replies.some((r) => r.es.toLowerCase().includes(q) || r.ar.includes(q))
      );
    }

    const qLearned = re.questions.filter((item) => isLearned("re_q", item.id)).length;
    const sc = getUnitScore("re_questions", 1);

    bodyHtml = `
      <section class="toolbar-card">
        <div class="filter-row">
          <input type="search" class="input-search"
                 placeholder="ابحث في أسئلة الكولد كولينج أو ردود الـ Homeowner (مثلاً: how soon، vender، precio، hipoteca، المستأجرين)..."
                 value="${esc(APP.reSearch)}" oninput="onReSearch(this.value)" />
          <select class="select-box" onchange="APP.reStageFilter = this.value; renderActiveTab();">
            <option value="all" ${APP.reStageFilter === "all" ? "selected" : ""}>كل مراحل المكالمة (12 مرحلة — ${re.questions.length} سؤالاً)</option>
            ${stages
              .map(
                (st) =>
                  `<option value="${esc(st)}" ${APP.reStageFilter === st ? "selected" : ""}>${esc(st)}</option>`
              )
              .join("")}
          </select>
        </div>

        <div class="unit-action-banner">
          <div>
            <strong>📞 أسئلة الكولر وتأهيل البائع (4 Pillars + العقود + الموعد) + 3 إجابات محتملة لكل سؤال</strong>
            <span style="color:var(--muted); font-size:0.85rem; margin-right:8px;">
              أتقنت ${qLearned}/${re.questions.length} سؤالاً ${sc ? `• أفضل نتيجة: ${sc.best}/${sc.total}` : ""}
            </span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="startRealEstateFlashcards('questions')">🃏 بطاقات الأسئلة والردود</button>
            <button class="btn btn-primary btn-sm" onclick="startRealEstateQuiz('questions')">🏆 امتحان الأسئلة وفهم ردود المالك</button>
          </div>
        </div>
      </section>

      <div style="display:flex; flex-direction:column; gap:16px;">
        ${
          list
            .map((item) => {
              const learned = isLearned("re_q", item.id);
              return `
                <article class="re-qa-card ${learned ? "is-learned" : ""}">
                  <div class="re-qa-header">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <span class="verb-num-badge">سؤال #${item.id}</span>
                        <span class="tag tag-reg">${esc(item.stage_ar)}</span>
                        <span class="tag tag-opp es-text">${esc(item.stage_en)}</span>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        ${audioButtonsHtml(item.q_es)}
                        <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('re_q', ${item.id})">
                          ${learned ? "✓ محفوظ" : "☆ حفظ السؤال"}
                        </button>
                      </div>
                    </div>

                    <div class="es-text" style="font-size:1.22rem; font-weight:900; color:var(--emerald-900);">
                      🗣️ ${esc(item.q_es)}
                    </div>
                    <div style="font-size:1.02rem; font-weight:700; color:var(--ink);">
                      ${esc(item.q_ar)}
                    </div>
                    <div class="re-en-sub">🇺🇸 Caller: ${esc(item.q_en)}</div>
                  </div>

                  <div class="re-replies-grid">
                    ${item.replies
                      .map(
                        (rep, rIdx) => `
                        <div class="re-reply-box ${rIdx === 1 ? "reply-alt-2" : rIdx === 2 ? "reply-alt-3" : ""}">
                          <div>
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                              <span class="tag ${rIdx === 0 ? "tag-reg" : rIdx === 1 ? "tag-irreg" : "tag-opp"}">
                                رد المالك المحتمل (${rIdx + 1})
                              </span>
                              ${audioButtonsHtml(rep.es)}
                            </div>
                            <div class="es-text" style="font-size:1rem; font-weight:800; color:var(--ink); margin-top:4px;">
                              “${esc(rep.es)}”
                            </div>
                          </div>
                          <div style="font-size:0.9rem; color:var(--muted); font-weight:700; border-top:1px dashed var(--border); padding-top:6px;">
                            ${esc(rep.ar)}
                          </div>
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                </article>
              `;
            })
            .join("") || '<div class="toolbar-card">لا توجد أسئلة مطابقة لبحثك.</div>'
        }
      </div>
    `;
  } else if (sub === "objections") {
    let list = re.objections;
    if (q) {
      list = list.filter(
        (o) =>
          o.obj_es.toLowerCase().includes(q) ||
          o.obj_en.toLowerCase().includes(q) ||
          o.obj_ar.includes(q) ||
          o.rebuttals.some((r) => r.es.toLowerCase().includes(q) || r.ar.includes(q))
      );
    }
    const objLearned = re.objections.filter((o) => isLearned("re_obj", o.id)).length;
    const sc = getUnitScore("re_objections", 1);

    bodyHtml = `
      <section class="toolbar-card">
        <div class="callout-tip">
          <strong>💡 قاعدة التعامل الاحترافي مع الاعتراضات (4-Step Formula):</strong>
          1) <strong>تقبّل كلام المالك بهدوء</strong> (<span class="es-text">Lo entiendo / Tiene todo el sentido</span>) ←
          2) <strong>افهم السبب الحقيقي</strong> ←
          3) <strong>رد بجملة بسيطة بدون جدال</strong> ←
          4) <strong>اختم بسؤال واحد لطيف للخطوة الجاية</strong>! (ومع طلب الـ <strong>DNC</strong> احترم رغبته فوراً وأنهِ المكالمة بأدب).
        </div>

        <div class="filter-row">
          <input type="search" class="input-search"
                 placeholder="ابحث في الـ 39 اعتراض أو الردود (مثلاً: not interested، realtor، wholesaler، scam، DNC، oferta baja)..."
                 value="${esc(APP.reSearch)}" oninput="onReSearch(this.value)" />
        </div>

        <div class="unit-action-banner">
          <div>
            <strong>🛡️ جميع اعتراضات البائعين الـ 39 + 3 ردود إسبانية ذكية (Rebuttals) لكل اعتراض</strong>
            <span style="color:var(--muted); font-size:0.85rem; margin-right:8px;">
              أتقنت ${objLearned}/${re.objections.length} اعتراضاً ${sc ? `• أفضل نتيجة: ${sc.best}/${sc.total}` : ""}
            </span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="startRealEstateFlashcards('objections')">🃏 بطاقات الاعتراضات</button>
            <button class="btn btn-primary btn-sm" onclick="startRealEstateQuiz('objections')">🏆 امتحان الرد على الاعتراضات</button>
          </div>
        </div>
      </section>

      <div style="display:flex; flex-direction:column; gap:16px;">
        ${
          list
            .map((o) => {
              const learned = isLearned("re_obj", o.id);
              return `
                <article class="re-qa-card ${learned ? "is-learned" : ""}">
                  <div class="re-obj-header">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <span class="tag tag-mx">اعتراض #${o.id}</span>
                        <span class="re-en-sub">🇺🇸 Homeowner: “${esc(o.obj_en)}”</span>
                      </div>
                      <div style="display:flex; align-items:center; gap:8px;">
                        ${audioButtonsHtml(o.obj_es)}
                        <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('re_obj', ${o.id})">
                          ${learned ? "✓ محفوظ" : "☆ حفظ"}
                        </button>
                      </div>
                    </div>
                    <div class="es-text" style="font-size:1.2rem; font-weight:900; color:var(--crimson);">
                      ✋ “${esc(o.obj_es)}”
                    </div>
                    <div style="font-size:1rem; font-weight:700;">${esc(o.obj_ar)}</div>
                  </div>

                  <div class="re-replies-grid">
                    ${o.rebuttals
                      .map(
                        (reb, rIdx) => `
                        <div class="re-reply-box ${rIdx === 1 ? "reply-alt-2" : rIdx === 2 ? "reply-alt-3" : ""}">
                          <div>
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                              <span class="tag ${rIdx === 0 ? "tag-reg" : rIdx === 1 ? "tag-irreg" : "tag-opp"}">
                                رد مقترح Rebuttal (${rIdx + 1})
                              </span>
                              ${audioButtonsHtml(reb.es)}
                            </div>
                            <div class="es-text" style="font-size:0.98rem; font-weight:800; color:var(--emerald-900); margin-top:4px;">
                              “${esc(reb.es)}”
                            </div>
                          </div>
                          <div style="font-size:0.89rem; color:var(--muted); font-weight:700; border-top:1px dashed var(--border); padding-top:6px;">
                            ${esc(reb.ar)}
                          </div>
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                </article>
              `;
            })
            .join("") || '<div class="toolbar-card">لا توجد اعتراضات مطابقة لبحثك.</div>'
        }
      </div>
    `;
  } else if (sub === "vocab") {
    let list = re.vocab;
    if (APP.reVocabCat > 0) {
      list = list.filter((v) => v.cat_num === APP.reVocabCat);
    }
    if (q) {
      list = list.filter(
        (v) =>
          v.es.toLowerCase().includes(q) ||
          v.en.toLowerCase().includes(q) ||
          v.ar.includes(q)
      );
    }
    const vocLearned = list.filter((v) => isLearned("re_vocab", v.id)).length;

    bodyHtml = `
      <section class="toolbar-card">
        <div class="unit-pills-bar">
          <button class="unit-pill ${APP.reVocabCat === 0 ? "active" : ""}" onclick="APP.reVocabCat = 0; renderActiveTab();">
            كل الأقسام (${re.vocab.length})
          </button>
          ${re.vocab_categories
            .map(
              (c) => `
              <button class="unit-pill ${APP.reVocabCat === c.num ? "active" : ""}" onclick="APP.reVocabCat = ${c.num}; renderActiveTab();">
                <span>${esc(c.title_ar)}</span>
                <small>(${c.count})</small>
              </button>
            `
            )
            .join("")}
        </div>

        <div class="filter-row">
          <input type="search" class="input-search"
                 placeholder="ابحث بالإسباني أو الإنجليزي أو العربي (مثلاً: Escrow، Title Company، As-is، Mortgage، Probate، HVAC، DNC)..."
                 value="${esc(APP.reSearch)}" oninput="onReSearch(this.value)" />
        </div>

        <div class="unit-action-banner">
          <div>
            <strong>🏘️ قاموس مصطلحات العقارات الأمريكية (${list.length} مصطلحاً في العرض الحالي)</strong>
            <span style="color:var(--muted); font-size:0.85rem; margin-right:8px;">محفوظ: ${vocLearned}/${list.length}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="startRealEstateFlashcards('vocab')">🃏 بطاقات المصطلحات</button>
            <button class="btn btn-primary btn-sm" onclick="startRealEstateQuiz('vocab')">🏆 امتحان مصطلحات العقارات</button>
            <button class="btn btn-gold btn-sm" onclick="markReVocabPoolLearned()">✓ حفظت هذه المجموعة</button>
          </div>
        </div>
      </section>

      <div class="cards-grid">
        ${
          list
            .map((v) => {
              const learned = isLearned("re_vocab", v.id);
              return `
                <div class="item-card ${learned ? "is-learned" : ""}">
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                      <span style="font-size:0.74rem; color:var(--muted); font-weight:800;">#${v.id} • ${esc(v.cat_ar.replace(/^\d+\.\s*/, ""))}</span>
                      <span class="tag tag-opp es-text">${esc(v.en)}</span>
                    </div>
                    <div class="item-es-big es-text">${esc(v.es)}</div>
                    <div class="item-ar-big" style="margin-top:5px;">${esc(v.ar)}</div>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                    ${audioButtonsHtml(v.es)}
                    <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('re_vocab', ${v.id})">
                      ${learned ? "✓ محفوظ" : "☆ حفظ"}
                    </button>
                  </div>
                </div>
              `;
            })
            .join("") || '<div class="toolbar-card">لا توجد مصطلحات مطابقة لبحثك.</div>'
        }
      </div>
    `;
  } else if (sub === "verbs") {
    let list = re.verbs;
    if (q) {
      list = list.filter(
        (v) =>
          v.inf.toLowerCase().includes(q) ||
          v.en.toLowerCase().includes(q) ||
          v.ar.includes(q) ||
          v.ex_es.toLowerCase().includes(q)
      );
    }
    const vbLearned = re.verbs.filter((v) => isLearned("re_verb", v.id)).length;

    bodyHtml = `
      <section class="toolbar-card">
        <div class="callout-tip">
          <strong>🎩 ملاحظة مهمة لمكالمات العقارات في أمريكا:</strong>
          عند التحدث مع ملاك العقارات (Homeowners) نستخدم دائماً صيغة الاحترام <strong>Usted (حضرتك)</strong>، وخصوصاً صيغة الطلب المهذب <strong>Condicional</strong> مثل:
          <span class="es-text" style="font-weight:800;">¿Consideraría usted vender...?</span> (هل تفكر حضرتك في البيع...؟).
        </div>

        <div class="filter-row">
          <input type="search" class="input-search"
                 placeholder="ابحث في أفعال العقارات (مثلاً: vender، liquidar، heredar، desalojar، agendar، DNC)..."
                 value="${esc(APP.reSearch)}" oninput="onReSearch(this.value)" />
        </div>

        <div class="unit-action-banner">
          <div>
            <strong>⚡ أهم 40 فعلاً لمكالمات العقارات والاستحواذ (مصرفة مع Usted + جملة حقيقية من المكالمة)</strong>
            <span style="color:var(--muted); font-size:0.85rem; margin-right:8px;">محفوظ: ${vbLearned}/${re.verbs.length}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="startRealEstateFlashcards('verbs')">🃏 بطاقات أفعال العقارات</button>
            <button class="btn btn-primary btn-sm" onclick="startRealEstateQuiz('verbs')">🏆 امتحان أفعال العقارات</button>
          </div>
        </div>
      </section>

      <div class="cards-grid">
        ${list
          .map((v) => {
            const learned = isLearned("re_verb", v.id);
            return `
              <div class="item-card ${learned ? "is-learned" : ""}">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <span class="verb-num-badge">#${v.id}</span>
                    <span class="tag tag-opp es-text">${esc(v.en)}</span>
                  </div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <div class="item-es-big es-text">${esc(v.inf)}</div>
                    ${audioButtonsHtml(v.inf.split("/")[0])}
                  </div>
                  <div class="item-ar-big" style="margin:4px 0 8px;">${esc(v.ar)}</div>

                  <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:5px; background:var(--emerald-50); padding:7px; border-radius:8px; text-align:center; font-size:0.8rem; margin-bottom:8px;">
                    <div>
                      <div style="color:var(--muted); font-size:0.72rem;">مضارع (Usted)</div>
                      <strong class="es-text" style="cursor:pointer;" data-speak="usted ${esc(v.usted_pres)}">${esc(v.usted_pres)} 🔊</strong>
                    </div>
                    <div>
                      <div style="color:var(--muted); font-size:0.72rem;">ماضي (Usted)</div>
                      <strong class="es-text" style="cursor:pointer;" data-speak="usted ${esc(v.usted_pret)}">${esc(v.usted_pret)} 🔊</strong>
                    </div>
                    <div>
                      <div style="color:var(--muted); font-size:0.72rem;">مهذب (¿...ía?)</div>
                      <strong class="es-text" style="cursor:pointer; color:var(--crimson);" data-speak="usted ${esc(v.usted_cond)}">${esc(v.usted_cond)} 🔊</strong>
                    </div>
                  </div>

                  <div class="item-example-box">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                      <div class="es-text" style="font-weight:800; color:var(--emerald-900);">${esc(v.ex_es)}</div>
                      <button type="button" class="audio-btn" data-speak="${esc(v.ex_es)}" data-rate="0.94">🔊</button>
                    </div>
                    <div style="color:var(--muted); margin-top:3px;">${esc(v.ex_ar)}</div>
                  </div>
                </div>

                <div style="display:flex; justify-content:flex-end;">
                  <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('re_verb', ${v.id})">
                    ${learned ? "✓ محفوظ" : "☆ حفظ الفعل"}
                  </button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  } else if (sub === "qwords") {
    bodyHtml = `
      <section class="toolbar-card">
        <div>
          <strong>❓ أدوات الاستفهام العقارية + جمل الانتقال اللطيفة (Transitions) ورسائل البريد الصوتي (Voicemails)</strong>
          <p style="color:var(--muted); font-size:0.88rem; margin-top:4px;">
            تعلّم كيف تبدأ كل سؤال في مكالمة العقارات بأداة الاستفهام الصحيحة مع أمثلة مسموعة جاهزة للاستخدام فوراً.
          </p>
        </div>
      </section>

      <div style="display:flex; flex-direction:column; gap:14px;">
        ${re.question_words
          .map(
            (qw) => `
            <article class="lesson-card">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                <div>
                  <span class="tag tag-irreg">مجموعة #${qw.id}</span>
                  <h3 class="es-text" style="font-size:1.3rem; color:var(--emerald-900); margin-top:4px;">${esc(qw.word_es)}</h3>
                  <div style="font-weight:800; font-size:1rem;">${esc(qw.word_ar)} <span class="re-en-sub">(${esc(qw.word_en)})</span></div>
                </div>
                ${audioButtonsHtml(qw.word_es.replace(/\.\.\./g, ""))}
              </div>
              <p style="color:var(--muted); font-size:0.92rem;">${esc(qw.usage_ar)}</p>
              <div style="display:flex; flex-direction:column; gap:8px;">
                ${qw.examples
                  .map(
                    (ex) => `
                    <div class="sentence-row" style="background:var(--bg);">
                      <div>
                        <div class="es-text" style="font-weight:900; font-size:1.03rem; color:var(--emerald-900);">${esc(ex.es)}</div>
                        <div style="color:var(--muted); font-size:0.9rem;">${esc(ex.ar)}</div>
                      </div>
                      ${audioButtonsHtml(ex.es)}
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    `;
  } else if (sub === "script") {
    const isPlaying = APP.reScriptTimer !== null || APP.reScriptActiveIdx >= 0;
    bodyHtml = `
      <section class="toolbar-card">
        <div class="unit-action-banner">
          <div>
            <strong>🎙️ محاكاة مكالمة كولد كولينج عقارية كاملة (من الفتح والتحقق حتى تأهيل الـ 4 Pillars وحجز الموعد)</strong>
            <p style="color:var(--muted); font-size:0.86rem; margin-top:3px;">
              استمع للمحادثة كاملة بالتتابع لتدريب أذنك ولسانك، أو اضغط على أي جملة لسماعها بسرعة طبيعية أو بطيئة.
            </p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${
              isPlaying
                ? `<button class="btn btn-danger btn-sm" onclick="stopScriptAutoPlay()">⏹ إيقاف التشغيل التلقائي</button>`
                : `<button class="btn btn-gold btn-sm" onclick="playFullReScript(0)">▶️ تشغيل المكالمة بالكامل خطوة بخطوة</button>`
            }
            <button class="btn btn-primary btn-sm" onclick="startRealEstateQuiz('comprehensive')">🏆 الامتحان الشامل للمكالمة والعقارات</button>
          </div>
        </div>
      </section>

      <div class="re-script-wrap">
        ${re.full_script
          .map((turn, idx) => {
            const isCaller = turn.role === "CALLER";
            const active = APP.reScriptActiveIdx === idx;
            return `
              <div class="re-bubble ${isCaller ? "bubble-caller" : "bubble-owner"} ${active ? "bubble-playing" : ""}">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
                  <span class="tag ${isCaller ? "tag-reg" : "tag-irreg"}">
                    ${isCaller ? "🎧 أنت (Cold Caller)" : "🏠 صاحب العقار (Homeowner)"} • ${esc(turn.stage)}
                  </span>
                  ${audioButtonsHtml(turn.es)}
                </div>
                <div class="es-text" style="font-size:1.1rem; font-weight:900; color:var(--ink); margin-top:3px;">
                  ${esc(turn.es)}
                </div>
                <div style="font-size:0.93rem; color:var(--muted); font-weight:700;">
                  ${esc(turn.ar)}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  root.innerHTML = `
    <section class="hero-banner re-hero">
      <div>
        <h2>🏠 قسم العقارات الأمريكية • U.S. Real Estate Cold Calling</h2>
        <p>دليلك الكامل لمكالمات العقارات والاستحواذ في أمريكا بالإسبانية: 42 سؤال تأهيل (مع 3 ردود محتملة للمالك لكل سؤال)، الـ 39 اعتراضاً مع 3 ردود لكل اعتراض، 189 مصطلحاً عقارياً، 40 فعلاً، وسكريبت كامل مسموع!</p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-outline" onclick="switchTab('re_listening')">🎧 افتح مختبر سماعي المكالمات الحقيقية (10 مكالمات) ←</button>
        <button class="btn btn-gold" onclick="startRealEstateQuiz('comprehensive')">🏆 الامتحان الشامل للعقارات (25 سؤالاً)</button>
      </div>
    </section>

    <section class="toolbar-card">
      <div class="re-subtabs">${subTabsHtml}</div>
    </section>

    ${bodyHtml}
  `;
}

window.selectReSubTab = (key) => {
  stopReScriptPlayback();
  APP.reSubTab = key;
  APP.reSearch = "";
  renderActiveTab();
};

window.onReSearch = (val) => {
  APP.reSearch = val;
  renderActiveTab();
};

window.markReVocabPoolLearned = () => {
  const re = APP.data.realestate;
  const list =
    APP.reVocabCat > 0 ? re.vocab.filter((v) => v.cat_num === APP.reVocabCat) : re.vocab;
  markBulkLearned("re_vocab", list.map((v) => v.id));
};

window.playFullReScript = (idx = 0) => {
  const script = APP.data?.realestate?.full_script || [];
  if (idx >= script.length) {
    stopReScriptPlayback();
    renderActiveTab();
    showToast("🎉 انتهت محاكاة المكالمة بالكامل!");
    return;
  }
  if (APP.reScriptTimer) {
    clearTimeout(APP.reScriptTimer);
    APP.reScriptTimer = null;
  }
  APP.reScriptActiveIdx = idx;
  renderActiveTab();

  // Prefetch next line so the conversation flows seamlessly like a real phone call!
  const callerVoice = APP.selectedVoiceId || "es-MX-JorgeNeural";
  const isCallerFemale = callerVoice.includes("Dalia") || callerVoice.includes("Paloma");
  const ownerVoice = isCallerFemale ? "es-US-AlonsoNeural" : "es-US-PalomaNeural";

  if (idx + 1 < script.length) {
    const nextTurn = script[idx + 1];
    prefetchTts(nextTurn.es, nextTurn.role === "CALLER" ? callerVoice : ownerVoice, "normal");
  }

  const turn = script[idx];
  const turnVoice = turn.role === "CALLER" ? callerVoice : ownerVoice;

  speakEs(turn.es, 0.96, {
    voiceId: turnVoice,
    onEnd: () => {
      if (APP.reScriptActiveIdx === idx) {
        APP.reScriptTimer = setTimeout(() => window.playFullReScript(idx + 1), 420);
      }
    },
  });
};

window.stopScriptAutoPlay = () => {
  stopReScriptPlayback();
  renderActiveTab();
};

window.startRealEstateFlashcards = (mode) => {
  const re = APP.data?.realestate;
  if (!re) return;
  if (mode === "questions") {
    const pool =
      APP.reStageFilter !== "all"
        ? re.questions.filter((q) => q.stage_ar === APP.reStageFilter)
        : re.questions;
    const cards = pool.map((q) => ({
      front_es: q.q_es,
      speak_es: q.q_es,
      back_ar: `${q.q_ar} (${q.q_en})`,
      item_type: "re_q",
      item_id: q.id,
      extra_html: `
        <div style="text-align:right; width:100%; margin-top:8px; font-size:0.86rem; background:var(--surface-inset); padding:10px; border-radius:10px; border:1px solid var(--border);">
          <strong>أشهر 3 ردود من الـ Homeowner:</strong>
          ${q.replies
            .map(
              (r, i) =>
                `<div style="margin-top:4px;"><span class="es-text" style="font-weight:800; color:var(--emerald-900);">${i + 1}. ${esc(r.es)}</span> — <span style="color:var(--muted);">${esc(r.ar)}</span></div>`
            )
            .join("")}
        </div>
      `,
    }));
    launchFlashcards("بطاقات أسئلة العقارات وردود المالك", cards);
  } else if (mode === "objections") {
    const cards = re.objections.map((o) => ({
      front_es: o.obj_es,
      speak_es: o.obj_es,
      back_ar: `${o.obj_ar} (“${o.obj_en}”)`,
      item_type: "re_obj",
      item_id: o.id,
      extra_html: `
        <div style="text-align:right; width:100%; margin-top:8px; font-size:0.86rem; background:var(--surface-inset); padding:10px; border-radius:10px; border:1px solid var(--border);">
          <strong>أفضل 3 ردود مقترحة (Rebuttals):</strong>
          ${o.rebuttals
            .map(
              (r, i) =>
                `<div style="margin-top:4px;"><span class="es-text" style="font-weight:800; color:var(--emerald-900);">${i + 1}. ${esc(r.es)}</span> — <span style="color:var(--muted);">${esc(r.ar)}</span></div>`
            )
            .join("")}
        </div>
      `,
    }));
    launchFlashcards("بطاقات الـ 39 اعتراضاً والردود عليها", cards);
  } else if (mode === "vocab") {
    const pool =
      APP.reVocabCat > 0 ? re.vocab.filter((v) => v.cat_num === APP.reVocabCat) : re.vocab;
    const cards = pool.map((v) => ({
      front_es: v.es,
      speak_es: v.es.split("/")[0],
      back_ar: `${v.ar} — (${v.en})`,
      item_type: "re_vocab",
      item_id: v.id,
    }));
    launchFlashcards(`بطاقات مصطلحات العقارات (${cards.length})`, cards);
  } else if (mode === "verbs") {
    const cards = re.verbs.map((v) => ({
      front_es: v.inf,
      speak_es: v.inf.split("/")[0],
      back_ar: `${v.ar} (${v.en})`,
      item_type: "re_verb",
      item_id: v.id,
      extra_html: `
        <div class="es-text" style="font-size:0.9rem; color:var(--emerald-800); margin-top:4px;">
          Usted: <strong>${esc(v.usted_pres)}</strong> • <strong>${esc(v.usted_pret)}</strong> • <strong>${esc(v.usted_cond)}</strong>
        </div>
        <div class="es-text" style="font-size:0.92rem; margin-top:4px;">“${esc(v.ex_es)}”</div>
        <div style="font-size:0.85rem; color:var(--muted);">${esc(v.ex_ar)}</div>
      `,
    }));
    launchFlashcards("بطاقات أفعال العقارات الـ 40", cards);
  }
};

function buildRealEstateExamQuestions(mode, count = 18) {
  const re = APP.data.realestate;
  const out = [];

  const makeQuestionDrill = (n) => {
    const pool = shuffle(
      APP.reStageFilter !== "all" && mode === "questions"
        ? re.questions.filter((x) => x.stage_ar === APP.reStageFilter)
        : re.questions
    );
    const qs = [];
    for (let i = 0; i < n; i++) {
      const item = pool[i % pool.length];
      const others = pickRandom(re.questions, 3, (x) => x.id === item.id);
      const roll = i % 3;
      if (roll === 0) {
        // Caller Question Arabic/English -> Spanish MCQ
        qs.push({
          kind: "mcq",
          isEsOptions: true,
          prompt_ar: `📞 كيف تسأل صاحب العقار بالإسبانية:\n«${item.q_ar}»\n(${item.q_en})`,
          answer: item.q_es,
          options: shuffle([item.q_es, ...others.map((o) => o.q_es)]),
          hint: item.stage_ar,
        });
      } else if (roll === 1) {
        // Listen to one of the 3 Homeowner replies -> Understand what they said in Arabic!
        const rep = item.replies[i % item.replies.length];
        const wrongReplies = others.map((o) => o.replies[0].ar);
        qs.push({
          kind: "listen",
          speak_text: rep.es,
          prompt_ar: `🔊 سألت المالك: «${item.q_ar}»\nاسمع ردّ الـ Homeowner واختر المعنى الصحيح لما قاله:`,
          answer: rep.ar,
          options: shuffle([rep.ar, ...wrongReplies]),
          target_es_for_bank: rep.es,
          hint: rep.es,
        });
      } else {
        // Word-bank sentence builder for short/medium caller questions (or MCQ if long)
        const tokens = item.q_es.split(/\s+/).filter(Boolean);
        if (tokens.length <= 13) {
          const extra = ["precio", "casa", "hoy", "agente", "mes"].filter(
            (w) => !tokens.some((t) => normalizeEs(t) === w)
          );
          const tiles = shuffle([...tokens, ...extra.slice(0, 2)]).map((word, tid) => ({
            id: tid,
            word,
          }));
          qs.push({
            kind: "wordbank",
            prompt_ar: `📞 رتّب الكلمات لتكوين سؤال الكولر بالإسبانية:\n«${item.q_ar}»`,
            answer: item.q_es,
            tokens,
            tiles,
            selectedTileIds: [],
            hint: item.q_en,
          });
        } else {
          qs.push({
            kind: "mcq",
            isEsOptions: true,
            prompt_ar: `📞 اختر الصياغة الإسبانية الصحيحة لهذا السؤال (${item.stage_en}):\n«${item.q_ar}»`,
            answer: item.q_es,
            options: shuffle([item.q_es, ...others.map((o) => o.q_es)]),
            hint: item.q_en,
          });
        }
      }
    }
    return qs;
  };

  const makeObjectionDrill = (n) => {
    const pool = shuffle(re.objections);
    const qs = [];
    for (let i = 0; i < n; i++) {
      const o = pool[i % pool.length];
      const others = pickRandom(re.objections, 3, (x) => x.id === o.id);
      if (i % 2 === 0) {
        const reb = o.rebuttals[i % o.rebuttals.length];
        const wrongRebs = others.map((x) => x.rebuttals[0].es);
        qs.push({
          kind: "mcq",
          isEsOptions: true,
          prompt_ar: `🛡️ قال لك صاحب العقار:\n“${o.obj_es}”\n(${o.obj_ar})\nما أفضل رد احترافي (Rebuttal) عليه بالإسبانية؟`,
          answer: reb.es,
          options: shuffle([reb.es, ...wrongRebs]),
          hint: reb.ar,
        });
      } else {
        qs.push({
          kind: "listen",
          speak_text: o.obj_es,
          prompt_ar: "🔊 اسمع اعتراض صاحب العقار في المكالمة وحدد ماذا يقصد:",
          answer: `${o.obj_ar} (${o.obj_en})`,
          options: shuffle([
            `${o.obj_ar} (${o.obj_en})`,
            ...others.map((x) => `${x.obj_ar} (${x.obj_en})`),
          ]),
          target_es_for_bank: o.obj_es,
          hint: o.obj_es,
        });
      }
    }
    return qs;
  };

  const makeReVocabDrill = (n) => {
    const basePool =
      APP.reVocabCat > 0 && mode === "vocab"
        ? re.vocab.filter((v) => v.cat_num === APP.reVocabCat)
        : re.vocab;
    const pool = shuffle(basePool);
    const qs = [];
    for (let i = 0; i < Math.min(n, pool.length * 2); i++) {
      const v = pool[i % pool.length];
      const others = pickRandom(re.vocab, 3, (x) => x.id === v.id);
      const cleanPrimary = v.es.split("/")[0].replace(/\(.*?\)/g, "").trim();
      const roll = i % 4;
      if (roll === 0 || roll === 2) {
        qs.push({
          kind: "mcq",
          isEsOptions: true,
          prompt_ar: `🏘️ ما المقابل الإسباني لمصطلح العقارات الأمريكي:\n«${v.en} — ${v.ar}»؟`,
          answer: v.es,
          options: shuffle([v.es, ...others.map((x) => x.es)]),
          hint: v.en,
        });
      } else if (roll === 1) {
        qs.push({
          kind: "listen",
          speak_text: cleanPrimary,
          prompt_ar: "🔊 اسمع المصطلح العقاري بالإسبانية واختر معناه الصحيح:",
          answer: `${v.ar} (${v.en})`,
          options: shuffle([
            `${v.ar} (${v.en})`,
            ...others.map((x) => `${x.ar} (${x.en})`),
          ]),
          target_es_for_bank: v.es,
          hint: v.es,
        });
      } else {
        qs.push({
          kind: "type",
          prompt_ar: `🏘️ اكتب المصطلح العقاري بالإسبانية:\n«${v.ar}» (${v.en})`,
          sub_prompt_es: `تلميح: يبدأ بـ "${cleanPrimary.slice(0, 4)}..."`,
          answer: cleanPrimary,
          alt_answers: v.es.split("/").map((s) => s.replace(/\(.*?\)/g, "").trim()),
          hint: v.en,
        });
      }
    }
    return qs;
  };

  const makeReVerbDrill = (n) => {
    const pool = shuffle(re.verbs);
    const qs = [];
    for (let i = 0; i < n; i++) {
      const v = pool[i % pool.length];
      const others = pickRandom(re.verbs, 3, (x) => x.id === v.id);
      const roll = i % 3;
      if (roll === 0) {
        qs.push({
          kind: "mcq",
          isEsOptions: true,
          prompt_ar: `⚡ كيف تصرّف الفعل «${v.inf}» (${v.ar} — ${v.en}) بصيغة الطلب المهذب (Condicional) مع «Usted» في المكالمة؟`,
          answer: v.usted_cond,
          options: shuffle([
            v.usted_cond,
            v.usted_pres,
            v.usted_pret,
            others[0].usted_cond,
          ]),
          hint: `Usted + ${v.inf}`,
        });
      } else if (roll === 1) {
        qs.push({
          kind: "listen",
          speak_text: v.ex_es,
          prompt_ar: "🔊 اسمع هذه الجملة من مكالمة العقارات واختر معناها الصحيح:",
          answer: v.ex_ar,
          options: shuffle([v.ex_ar, ...others.map((x) => x.ex_ar)]),
          target_es_for_bank: v.ex_es,
          hint: v.inf,
        });
      } else {
        const primaryInf = v.inf.split("/")[0].trim();
        qs.push({
          kind: "type",
          prompt_ar: `⚡ اكتب الفعل الإسباني المقابل لـ: «${v.ar}» (${v.en})`,
          sub_prompt_es: `مثال: ${v.ex_ar}`,
          answer: primaryInf,
          alt_answers: v.inf.split("/").map((s) => s.trim()),
          hint: `Usted: ${v.usted_pres}`,
        });
      }
    }
    return qs;
  };

  if (mode === "questions") return makeQuestionDrill(count);
  if (mode === "objections") return makeObjectionDrill(count);
  if (mode === "vocab") return makeReVocabDrill(count);
  if (mode === "verbs") return makeReVerbDrill(count);

  // Comprehensive Real Estate Exam (25 questions across all 4 pillars)
  const total = Math.max(16, count);
  const nQ = Math.ceil(total * 0.32);
  const nO = Math.ceil(total * 0.28);
  const nV = Math.ceil(total * 0.24);
  const nVb = Math.max(3, total - nQ - nO - nV);
  out.push(
    ...makeQuestionDrill(nQ),
    ...makeObjectionDrill(nO),
    ...makeReVocabDrill(nV),
    ...makeReVerbDrill(nVb)
  );
  return shuffle(out);
}

window.startRealEstateQuiz = (mode) => {
  const titles = {
    questions: "امتحان أسئلة الكولر وفهم ردود المالك (Homeowner)",
    objections: "امتحان الرد على اعتراضات البائعين (39 Objections)",
    vocab: "امتحان مصطلحات العقارات الأمريكية",
    verbs: "امتحان أفعال المكالمات والعقارات (صيغة Usted)",
    comprehensive: "الامتحان الشامل للعقارات الأمريكية بالإسبانية (25 سؤالاً)",
  };
  const count = mode === "comprehensive" ? 25 : 18;
  launchQuiz({
    title: titles[mode] || titles.comprehensive,
    section: `re_${mode}`,
    unit_num: mode === "vocab" ? APP.reVocabCat || 1 : 1,
    questions: buildRealEstateExamQuestions(mode, count),
  });
};

/* =========================================================================
   11. SENTENCE BUILDING ESSENTIALS HUB (أساسيات تكوين الجمل من الألف للياء)
   ========================================================================= */
function renderEssentialsView(root) {
  const ess = APP.data.grammar_essentials;
  if (!ess) {
    root.innerHTML = `<div class="toolbar-card">يرجى تحديث الصفحة لتحميل أساسيات تكوين الجمل.</div>`;
    return;
  }

  const sub = APP.essSubTab;
  const tabs = [
    { key: "demonstratives", ico: "👉", label: "أسماء الإشارة (este / esta / esto)", count: "مذكر • مؤنث • وقت" },
    { key: "colors", ico: "🎨", label: "الألوان (ده لونه كذا / دي لونها كذا)", count: "مذكر ومؤنث وجمع" },
    { key: "calendar_time", ico: "🗓️", label: "الأيام، الشهور، السنين، والساعة", count: "التقويم والوقت" },
    { key: "possessives", ico: "🔑", label: "ضمائر الملكية (بتاعي / بتاعتها / بتاعنا)", count: "قبل وبعد الاسم" },
    { key: "tu_te", ico: "🆚", label: "الفرق بين (tu / tú / te / ti) وضمائر المفعول", count: "4 عائلات منفصلة" },
    { key: "ser_estar", ico: "⚖️", label: "الفرق بين SER و ESTAR", count: "كل الحالات بالعربي" },
    { key: "prepositions", ico: "🧭", label: "حروف الجر والاتجاهات (فوق/تحت/قدام/ورا)", count: "25 أداة ومكان" },
    { key: "connectors", ico: "🔗", label: "البديهيات وأدوات ربط الكلام", count: "معادلة الجملة" },
  ];

  const tabsHtml = tabs
    .map(
      (t) => `
      <button type="button" class="re-subtab-btn ${sub === t.key ? "active" : ""}" onclick="APP.essSubTab='${t.key}'; renderActiveTab();">
        <span>${t.ico}</span>
        <span>${esc(t.label)}</span>
        <span class="re-subtab-count">${esc(t.count)}</span>
      </button>
    `
    )
    .join("");

  let contentHtml = "";

  if (sub === "demonstratives") {
    const d = ess.demonstratives;
    contentHtml = `
      <section class="lesson-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <h3>👉 أسماء الإشارة في الإسبانية (هذا، هذه، هذان، هاتان، ذلك، تلك، أولئك)</h3>
          <button class="btn btn-primary btn-sm" onclick="startEssentialsQuiz('demonstratives')">🏆 اختبار أسماء الإشارة</button>
        </div>
        <p style="line-height:1.75;">${fmtRich(d.intro_ar)}</p>
        <div class="callout-tip">
          ${d.golden_tips_ar.map((tip) => `<div style="margin-bottom:4px;">• ${fmtRich(tip)}</div>`).join("")}
        </div>
      </section>

      ${d.distance_groups
        .map(
          (grp) => `
          <section class="lesson-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <div>
                <h3 style="color:var(--emerald-900);">${esc(grp.title_ar)}</h3>
                <p style="color:var(--muted); font-size:0.9rem;">${esc(grp.rule_ar)}</p>
              </div>
              <span class="tag tag-reg es-text">${esc(grp.title_es)}</span>
            </div>

            <div class="conj-table-wrap">
              <table class="ess-table">
                <thead>
                  <tr>
                    <th>النوع والعدد</th>
                    <th>اسم الإشارة</th>
                    <th>مثال يومي مسموع</th>
                    <th>الترجمة</th>
                    <th>الصوت</th>
                  </tr>
                </thead>
                <tbody>
                  ${grp.forms
                    .map(
                      (f) => `
                      <tr>
                        <td><strong>${esc(f.gender_ar)}</strong></td>
                        <td>
                          <button type="button" class="conj-form-btn" data-speak="${esc(f.es)}" style="font-size:1.1rem; font-weight:900; color:var(--emerald-900);">
                            ${esc(f.es)} 🔊
                          </button>
                        </td>
                        <td class="es-text" style="font-weight:800;">${esc(f.example_es)}</td>
                        <td>${esc(f.example_ar)}</td>
                        <td>${audioButtonsHtml(f.example_es)}</td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>
        `
        )
        .join("")}

      ${
        d.gender_guide
          ? `
        <section class="lesson-card">
          <h3>🔍 كيف تعرف الكلمة مذكرة أم مؤنثة لتختار (este vs esta vs esto) صح 100%؟</h3>
          <div class="cards-grid">
            ${d.gender_guide
              .map(
                (g) => `
                <div class="item-card">
                  <div>
                    <strong style="color:var(--emerald-900); font-size:1.03rem;">${esc(g.type_ar)}</strong>
                    <p style="font-size:0.86rem; color:var(--muted); margin:6px 0 10px;">${fmtRich(g.rule_ar)}</p>
                    <div style="display:flex; flex-direction:column; gap:7px;">
                      ${g.examples
                        .map(
                          (ex) => `
                          <div class="item-example-box">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                              <span class="es-text" style="font-weight:900; color:var(--ink);">${esc(ex.es)}</span>
                              <button type="button" class="audio-btn" data-speak="${esc(ex.es)}">🔊</button>
                            </div>
                            <div style="color:var(--muted); font-size:0.83rem; margin-top:3px;">${esc(ex.ar)}</div>
                          </div>
                        `
                        )
                        .join("")}
                    </div>
                  </div>
                </div>
              `
              )
              .join("")}
          </div>
        </section>
      `
          : ""
      }

      ${
        d.pointing_time_examples
          ? `
        <section class="lesson-card">
          <h3>🗓️ الإشارة بـ (este / esta) إلى الأيام والأسابيع والشهور والسنين والأوقات:</h3>
          <div class="cards-grid">
            ${d.pointing_time_examples
              .map(
                (pt) => `
                <div class="item-card">
                  <div>
                    <div class="item-es-big es-text">${esc(pt.es)}</div>
                    <div style="color:var(--muted); font-weight:700; margin-top:5px;">${esc(pt.ar)}</div>
                  </div>
                  <div>${audioButtonsHtml(pt.es)}</div>
                </div>
              `
              )
              .join("")}
          </div>
        </section>
      `
          : ""
      }
    `;
  } else if (sub === "colors") {
    const cg = ess.colors_gender;
    contentHtml = `
      <section class="lesson-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <h3>🎨 الألوان في الإسبانية وكيف تقول (ده لونه كذا ودي لونها كذا ودول لونهم كذا)</h3>
          <button class="btn btn-primary btn-sm" onclick="startEssentialsQuiz('colors')">🏆 اختبار الألوان مع المذكر والمؤنث</button>
        </div>
        <p style="white-space:pre-line; line-height:1.8;">${fmtRich(cg.intro_ar)}</p>
      </section>

      <section class="lesson-card">
        <h3 style="color:var(--emerald-900);">1. الألوان التي تتغير بين المذكر والمؤنث والجمع (-o / -a / -os / -as)</h3>
        <div class="conj-table-wrap">
          <table class="ess-table">
            <thead>
              <tr>
                <th>اللون بالعربي</th>
                <th>مذكر مفرد (Este)</th>
                <th>مؤنث مفرد (Esta)</th>
                <th>مذكر جمع (Estos)</th>
                <th>مؤنث جمع (Estas)</th>
                <th>مثال: ده لونه كذا ودي لونها كذا</th>
              </tr>
            </thead>
            <tbody>
              ${cg.changing_colors
                .map(
                  (c) => `
                  <tr>
                    <td><strong>${esc(c.ar)}</strong></td>
                    <td class="es-text" style="font-weight:900;">${esc(c.m_s)}</td>
                    <td class="es-text" style="font-weight:900; color:var(--crimson);">${esc(c.f_s)}</td>
                    <td class="es-text" style="font-weight:900;">${esc(c.m_p)}</td>
                    <td class="es-text" style="font-weight:900; color:var(--crimson);">${esc(c.f_p)}</td>
                    <td>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div>
                          <div class="es-text" style="font-weight:800;">${esc(c.ex_es)}</div>
                          <div style="color:var(--muted); font-size:0.85rem;">${esc(c.ex_ar)}</div>
                        </div>
                        ${audioButtonsHtml(c.ex_es)}
                      </div>
                    </td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-card">
        <h3 style="color:var(--emerald-900);">2. الألوان المحايدة (تصلح للمذكر والمؤنث بنفس الكلمة بدون تغيير!)</h3>
        <div class="conj-table-wrap">
          <table class="ess-table">
            <thead>
              <tr>
                <th>اللون بالعربي</th>
                <th>مفرد (مذكر ومؤنث!)</th>
                <th>جمع (مذكر ومؤنث)</th>
                <th>مثال مسموع</th>
              </tr>
            </thead>
            <tbody>
              ${cg.neutral_colors
                .map(
                  (c) => `
                  <tr>
                    <td><strong>${esc(c.ar)}</strong></td>
                    <td class="es-text" style="font-weight:900; color:var(--emerald-900);">${esc(c.sing)}</td>
                    <td class="es-text" style="font-weight:900;">${esc(c.plur)}</td>
                    <td>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div>
                          <div class="es-text" style="font-weight:800;">${esc(c.ex_es)}</div>
                          <div style="color:var(--muted); font-size:0.85rem;">${esc(c.ex_ar)}</div>
                        </div>
                        ${audioButtonsHtml(c.ex_es)}
                      </div>
                    </td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-card">
        <h3>🗣️ قوالب جاهزة للسؤال ووصف لون أي شيء حولك:</h3>
        <div class="cards-grid">
          ${cg.color_patterns
            .map(
              (cp) => `
              <div class="item-card">
                <div>
                  <div class="item-es-big es-text">${esc(cp.es)}</div>
                  <div style="color:var(--muted); font-weight:700; margin-top:5px;">${esc(cp.ar)}</div>
                </div>
                <div>${audioButtonsHtml(cp.es.replace(/\(.*?\)/g, ""))}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  } else if (sub === "calendar_time") {
    const ct = ess.calendar_time;
    contentHtml = `
      <section class="lesson-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <h3>🗓️ الأيام، الأسابيع، الشهور الـ 12، الفصول، السنين، وقراءة الساعة</h3>
          <button class="btn btn-primary btn-sm" onclick="startEssentialsQuiz('calendar_time')">🏆 اختبار الأيام والشهور والساعة</button>
        </div>
        <p style="white-space:pre-line; line-height:1.8;">${fmtRich(ct.intro_ar)}</p>
      </section>

      <div class="two-col-compare">
        <section class="lesson-card">
          <h3 style="color:var(--emerald-900);">📅 أيام الأسبوع الـ 7 (كلها مذكرة مع el / este)</h3>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${ct.days_of_week
              .map(
                (dw) => `
                <div class="sentence-row">
                  <div>
                    <div class="es-text" style="font-weight:900; font-size:1.06rem; color:var(--emerald-900);">${esc(dw.es)}</div>
                    <div style="color:var(--muted); font-size:0.88rem; font-weight:700;">${esc(dw.ar)}</div>
                  </div>
                  ${audioButtonsHtml(dw.es)}
                </div>
              `
              )
              .join("")}
          </div>
        </section>

        <section class="lesson-card">
          <h3 style="color:var(--emerald-900);">🌦️ الشهور الـ 12 والفصول الـ 4 (تأخذ حرف الجر en)</h3>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${ct.months_and_seasons
              .map(
                (ms) => `
                <div class="sentence-row">
                  <div>
                    <div class="es-text" style="font-weight:900; font-size:1.04rem; color:var(--emerald-900);">${esc(ms.es)}</div>
                    <div style="color:var(--muted); font-size:0.88rem; font-weight:700;">${esc(ms.ar)}</div>
                  </div>
                  ${audioButtonsHtml(ms.es)}
                </div>
              `
              )
              .join("")}
          </div>
        </section>
      </div>

      <section class="lesson-card">
        <h3>📆 الأسابيع، السنين، وكيف تنطق التاريخ الكامل:</h3>
        <div class="cards-grid">
          ${ct.weeks_years_dates
            .map(
              (wy) => `
              <div class="item-card">
                <div>
                  <div class="item-es-big es-text" style="font-size:1.06rem;">${esc(wy.es)}</div>
                  <div style="color:var(--muted); font-weight:700; margin-top:5px;">${esc(wy.ar)}</div>
                </div>
                <div>${audioButtonsHtml(wy.es.replace(/\(.*?\)/g, ""))}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="lesson-card">
        <h3>⌚ قراءة الساعة والوقت والمواعيد (¿Qué hora es? / ¿A qué hora?):</h3>
        <div class="cards-grid">
          ${ct.clock_expressions
            .map(
              (ce) => `
              <div class="item-card">
                <div>
                  <div class="item-es-big es-text" style="font-size:1.06rem;">${esc(ce.es)}</div>
                  <div style="color:var(--muted); font-weight:700; margin-top:5px;">${esc(ce.ar)}</div>
                </div>
                <div>${audioButtonsHtml(ce.es.replace(/\(.*?\)/g, ""))}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  } else if (sub === "possessives") {
    const p = ess.possessives;
    contentHtml = `
      <section class="lesson-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <h3>🔑 صفات وضمائر الملكية الكاملة (بتاعي، بتاعك، بتاعه، بتاعتها، بتاعنا، بتاعتهم)</h3>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="APP.essSubTab='tu_te'; renderActiveTab();">🆚 افتح قسم الفرق بين (tu / tú / te / ti) ←</button>
            <button class="btn btn-primary btn-sm" onclick="startEssentialsQuiz('possessives')">🏆 اختبار ضمائر الملكية</button>
          </div>
        </div>
        <p style="white-space:pre-line; line-height:1.75;">${fmtRich(p.intro_ar)}</p>
        <div class="callout-tip">
          <strong>⚠️ انتبه للفرق المهم جداً بين <span class="es-text">tu</span> و <span class="es-text">tú</span> و <span class="es-text">te</span> و <span class="es-text">ti</span>:</strong>
          <strong><span class="es-text">tu / tus</span></strong> = بتاعك قبل الاسم (<span class="es-text">tu casa</span> بيتك) •
          <strong><span class="es-text">tú</span></strong> (بنبرة) = أنتَ كفاعل (<span class="es-text">tú hablas</span>) •
          <strong><span class="es-text">te</span></strong> = ضمير مفعول قبل الأفعال فقط (<span class="es-text">te llamo</span> أكلمك / <span class="es-text">te mando</span> أبعتلك) •
          <strong><span class="es-text">ti</span></strong> = بعد حروف الجر (<span class="es-text">para ti</span> عشانك).
          اضغط على تبويب <strong>«🆚 الفرق بين (tu / tú / te / ti)»</strong> بالأعلى لدراسة كل عائلة منفصلة مع اختبارها الخاص!
        </div>
      </section>

      <section class="lesson-card">
        <h3 style="color:var(--emerald-900);">أولاً: صفات الملكية قبل الاسم (أخويا، أخوه، أختها، بيتنا، مفاتيحك)</h3>
        <div class="conj-table-wrap">
          <table class="ess-table">
            <thead>
              <tr>
                <th>المالك</th>
                <th>قبل المفرد</th>
                <th>قبل الجمع</th>
                <th>مثال تطبيقي</th>
                <th>الصوت</th>
              </tr>
            </thead>
            <tbody>
              ${p.before_noun_table
                .map(
                  (r) => `
                  <tr>
                    <td><strong>${esc(r.owner_ar)}</strong></td>
                    <td class="es-text" style="font-weight:900; font-size:1.05rem; color:var(--emerald-900);">${esc(r.sing)}</td>
                    <td class="es-text" style="font-weight:900; font-size:1.05rem; color:var(--crimson);">${esc(r.plur)}</td>
                    <td>
                      <div class="es-text" style="font-weight:800;">${esc(r.ex_es)}</div>
                      <div style="color:var(--muted); font-size:0.88rem;">${esc(r.ex_ar)}</div>
                    </td>
                    <td>${audioButtonsHtml(r.ex_es)}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-card">
        <h3 style="color:var(--emerald-900);">ثانياً: ضمائر الملكية بعد الاسم أو وحدها (ده بتاعي، دي بتاعتي، دول بتوعنا، بتاعتها...)</h3>
        <div class="conj-table-wrap">
          <table class="ess-table">
            <thead>
              <tr>
                <th>المعنى بالعربي</th>
                <th>مذكر مفرد</th>
                <th>مؤنث مفرد</th>
                <th>مذكر جمع</th>
                <th>مؤنث جمع</th>
                <th>مثال مسموع</th>
              </tr>
            </thead>
            <tbody>
              ${p.after_noun_table
                .map(
                  (r) => `
                  <tr>
                    <td><strong>${esc(r.owner_ar)}</strong></td>
                    <td class="es-text" style="font-weight:900;">${esc(r.m_s)}</td>
                    <td class="es-text" style="font-weight:900; color:var(--crimson);">${esc(r.f_s)}</td>
                    <td class="es-text" style="font-weight:900;">${esc(r.m_p)}</td>
                    <td class="es-text" style="font-weight:900; color:var(--crimson);">${esc(r.f_p)}</td>
                    <td>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <div>
                          <div class="es-text" style="font-weight:800;">${esc(r.ex_es)}</div>
                          <div style="color:var(--muted); font-size:0.86rem;">${esc(r.ex_ar)}</div>
                        </div>
                        ${audioButtonsHtml(r.ex_es)}
                      </div>
                    </td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="lesson-card">
        <h3>👨‍👩‍👧‍👦 كيف نفرّق بين (أخوه / أخوها / أخته / أختها / بيت حضرتك) لأن كلهم يأخذون «su»؟</h3>
        <div class="cards-grid">
          ${p.family_clarification_examples
            .map(
              (ex) => `
              <div class="item-card">
                <div>
                  <div class="es-text" style="font-size:1.08rem; font-weight:900; color:var(--emerald-900);">${esc(ex.es)}</div>
                  <div style="margin-top:4px; font-weight:700;">${esc(ex.ar)}</div>
                </div>
                <div>${audioButtonsHtml(ex.es)}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  } else if (sub === "tu_te") {
    const tt = ess.tu_te_pronouns;
    contentHtml = `
      <section class="lesson-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <h3>🆚 الدليل المفصّل: الفرق بين (tu / tú / te / ti) وعائلات الضمائر المتشابهة</h3>
          <button class="btn btn-primary btn-sm" onclick="startEssentialsQuiz('tu_te')">🏆 اختبار الفرق بين (tu / tú / te / ti)</button>
        </div>
        <p style="line-height:1.75;">${fmtRich(tt.intro_ar)}</p>
        <div class="callout-tip" style="white-space:pre-line; line-height:1.8;">${fmtRich(tt.golden_shortcut_ar)}</div>
      </section>

      ${tt.families
        .map(
          (fam) => `
          <section class="lesson-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <div>
                <span class="tag tag-irreg">${esc(fam.badge_ar)}</span>
                <h3 style="color:var(--emerald-900); margin-top:5px;">${esc(fam.title_ar)}</h3>
                <p style="color:var(--muted); font-size:0.9rem;">${esc(fam.subtitle_ar)}</p>
              </div>
              <button class="btn btn-outline btn-sm" onclick="startEssentialsQuiz('tu_te')">🎯 تدرب على هذا القسم</button>
            </div>

            <div class="conj-table-wrap">
              <table class="ess-table">
                <thead>
                  <tr>
                    <th>الكلمة</th>
                    <th>وظيفتها ومعناها الدقيق</th>
                    <th>متى تستخدمها؟</th>
                    <th>مثال واضح مسموع</th>
                  </tr>
                </thead>
                <tbody>
                  ${fam.rows
                    .map(
                      (r) => `
                      <tr>
                        <td>
                          <button type="button" class="conj-form-btn" data-speak="${esc(r.word_es.replace(/\(.*?\)/g, ""))}" style="font-size:1.08rem; font-weight:900; color:var(--emerald-900);">
                            ${esc(r.word_es)} 🔊
                          </button>
                        </td>
                        <td><strong>${esc(r.role_ar)}</strong></td>
                        <td style="color:var(--muted); font-size:0.88rem;">${esc(r.rule_ar)}</td>
                        <td>
                          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                            <div>
                              <div class="es-text" style="font-weight:800; color:var(--ink);">${esc(r.ex_es)}</div>
                              <div style="color:var(--muted); font-size:0.86rem;">${esc(r.ex_ar)}</div>
                            </div>
                            ${audioButtonsHtml(r.ex_es)}
                          </div>
                        </td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>
        `
        )
        .join("")}

      <section class="lesson-card">
        <h3>💡 جمل تجمعهم معاً في نفس السطر حتى ترى الفرق بعينك وتسمعه بأذنك:</h3>
        <div class="cards-grid">
          ${tt.side_by_side_pairs
            .map(
              (p) => `
              <div class="item-card">
                <div>
                  <div class="item-es-big es-text">${esc(p.es)}</div>
                  <div style="margin-top:6px; font-size:0.93rem; color:var(--muted); font-weight:700;">${esc(p.ar)}</div>
                </div>
                <div>${audioButtonsHtml(p.es)}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  } else if (sub === "ser_estar") {
    const se = ess.ser_estar;
    contentHtml = `
      <section class="lesson-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <h3>⚖️ الدليل الكامل: متى أستخدم فعل SER ومتى أستخدم فعل ESTAR؟</h3>
          <button class="btn btn-primary btn-sm" onclick="startEssentialsQuiz('ser_estar')">🏆 اختبار SER vs ESTAR</button>
        </div>
        <p style="white-space:pre-line; line-height:1.75;">${fmtRich(se.intro_ar)}</p>

        <div class="conj-table-wrap">
          <table class="ess-table">
            <thead>
              <tr>
                <th>الضمير</th>
                <th>تصريف SER (الهوية والصفات الثابتة)</th>
                <th>تصريف ESTAR (المكان والحالة المؤقتة)</th>
              </tr>
            </thead>
            <tbody>
              ${se.conjugation_compare
                .map(
                  (c) => `
                  <tr>
                    <td><strong>${esc(c.pron)}</strong></td>
                    <td>
                      <button type="button" class="conj-form-btn" data-speak="${esc(c.pron.split("(")[0].trim())} ${esc(c.ser)}." style="font-weight:900; color:var(--emerald-900);">
                        ${esc(c.ser)} 🔊
                      </button>
                    </td>
                    <td>
                      <button type="button" class="conj-form-btn" data-speak="${esc(c.pron.split("(")[0].trim())} ${esc(c.estar)}." style="font-weight:900; color:var(--crimson);">
                        ${esc(c.estar)} 🔊
                      </button>
                    </td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <div class="two-col-compare">
        <section class="lesson-card" style="border-color:var(--emerald-600);">
          <h3 style="color:var(--emerald-900);">🟢 الـ 7 حالات التي نستخدم فيها SER دائماً</h3>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${se.ser_cases
              .map(
                (c) => `
                <div class="item-example-box">
                  <div style="font-weight:800; color:var(--emerald-900); margin-bottom:4px;">${esc(c.case_ar)}</div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span class="es-text" style="font-weight:900;">${esc(c.ex_es)}</span>
                    ${audioButtonsHtml(c.ex_es)}
                  </div>
                  <div style="color:var(--muted); margin-top:3px;">${esc(c.ex_ar)}</div>
                </div>
              `
              )
              .join("")}
          </div>
        </section>

        <section class="lesson-card" style="border-color:var(--gold);">
          <h3 style="color:#fcd34d;">🟡 الـ 5 حالات التي نستخدم فيها ESTAR دائماً</h3>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${se.estar_cases
              .map(
                (c) => `
                <div class="item-example-box" style="border-right-color:var(--gold);">
                  <div style="font-weight:800; color:#fcd34d; margin-bottom:4px;">${esc(c.case_ar)}</div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <span class="es-text" style="font-weight:900;">${esc(c.ex_es)}</span>
                    ${audioButtonsHtml(c.ex_es)}
                  </div>
                  <div style="color:var(--muted); margin-top:3px;">${esc(c.ex_ar)}</div>
                </div>
              `
              )
              .join("")}
          </div>
        </section>
      </div>

      <section class="lesson-card">
        <h3>🔥 صفات شهيرة يتغير معناها تماماً حسب استخدام SER أو ESTAR!</h3>
        <div class="conj-table-wrap">
          <table class="ess-table">
            <thead>
              <tr>
                <th>الصفة</th>
                <th>مع SER</th>
                <th>مع ESTAR</th>
                <th>مثال يوضح الفرق</th>
              </tr>
            </thead>
            <tbody>
              ${se.meaning_changers
                .map(
                  (m) => `
                  <tr>
                    <td class="es-text" style="font-weight:900;">${esc(m.adj)}</td>
                    <td style="font-weight:700; color:var(--emerald-900);">${esc(m.with_ser)}</td>
                    <td style="font-weight:700; color:var(--crimson);">${esc(m.with_estar)}</td>
                    <td>
                      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                        <span class="es-text" style="font-weight:800;">${esc(m.ex_es)}</span>
                        ${audioButtonsHtml(m.ex_es)}
                      </div>
                    </td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  } else if (sub === "prepositions") {
    const ps = ess.prepositions_spatial;
    contentHtml = `
      <section class="lesson-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <h3>🧭 حروف الجر الأساسية (to, from, on, in, with, por, para)</h3>
          <button class="btn btn-primary btn-sm" onclick="startEssentialsQuiz('prepositions')">🏆 اختبار حروف الجر والمكان</button>
        </div>
        <div class="cards-grid">
          ${ps.prepositions
            .map(
              (p) => `
              <div class="item-card">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                    <span class="item-es-big es-text">${esc(p.es)}</span>
                    <span class="tag tag-opp es-text">${esc(p.en)}</span>
                  </div>
                  <div class="item-ar-big">${esc(p.ar)}</div>
                  <p style="font-size:0.84rem; color:var(--muted); margin:6px 0;">${fmtRich(p.rule_ar)}</p>
                  <div class="item-example-box">
                    <div class="es-text" style="font-weight:800; color:var(--emerald-900);">${esc(p.ex_es)}</div>
                    <div style="color:var(--muted); margin-top:2px;">${esc(p.ex_ar)}</div>
                  </div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  ${audioButtonsHtml(p.ex_es)}
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="lesson-card">
        <h3>📍 الاتجاهات والمكان (فوق، تحت، بالجنب، قدام، ورا، جوه، بره، هنا، هناك، يمين، شمال)</h3>
        <div class="cards-grid">
          ${ps.spatial_words
            .map(
              (sw) => `
              <div class="item-card">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                    <span class="item-es-big es-text">${esc(sw.es)}</span>
                    <span class="tag tag-reg es-text">${esc(sw.en)}</span>
                  </div>
                  <div class="item-ar-big" style="margin-bottom:6px;">${esc(sw.ar)}</div>
                  <div class="item-example-box">
                    <div class="es-text" style="font-weight:800; color:var(--emerald-900);">${esc(sw.ex_es)}</div>
                    <div style="color:var(--muted); margin-top:2px;">${esc(sw.ex_ar)}</div>
                  </div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
                  ${audioButtonsHtml(sw.es)}
                  <button type="button" class="audio-btn" data-speak="${esc(sw.ex_es)}">🔊 الجملة</button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  } else if (sub === "connectors") {
    const cb = ess.connectors_basics;
    contentHtml = `
      <section class="lesson-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <h3>🔗 القواعد البديهية الـ 4 لتكون جملتك صحيحة من أول كلمة لآخر كلمة</h3>
          <button class="btn btn-primary btn-sm" onclick="startEssentialsQuiz('connectors')">🏆 اختبار بناء وربط الجمل</button>
        </div>
        <div class="two-col-compare">
          ${cb.sentence_rules_ar
            .map(
              (r) => `
              <div class="item-card" style="background:var(--emerald-50); border-color:var(--border-strong);">
                <div>
                  <strong style="color:var(--emerald-900); font-size:1.02rem;">${esc(r.title_ar)}</strong>
                  <p style="margin-top:6px; font-size:0.9rem; line-height:1.7;">${fmtRich(r.body_ar)}</p>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <section class="lesson-card">
        <h3>🗣️ أهم 15 أداة لربط الكلام والانتقال الطبيعي بين الجمل</h3>
        <div class="cards-grid">
          ${cb.connectors
            .map(
              (c) => `
              <div class="item-card">
                <div>
                  <div class="item-es-big es-text">${esc(c.es)}</div>
                  <div class="item-ar-big" style="margin:4px 0 8px;">${esc(c.ar)}</div>
                  <div class="item-example-box">
                    <div class="es-text" style="font-weight:800; color:var(--emerald-900);">${esc(c.ex_es)}</div>
                    <div style="color:var(--muted); margin-top:3px;">${esc(c.ex_ar)}</div>
                  </div>
                </div>
                <div>${audioButtonsHtml(c.ex_es)}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </section>
    `;
  }

  root.innerHTML = `
    <section class="hero-banner ess-hero">
      <div>
        <h2>🧱 أساسيات تكوين الجمل الصحيحة بالإسبانية</h2>
        <p>كل الأساسيات البديهية لبناء جملة سليمة 100% بسهولة: أسماء الإشارة (هذا/هذه/هؤلاء)، الملكية (بتاعي/بتاعتها/بتاعنا)، متى تقول Ser ومتى تقول Estar، حروف الجر، والاتجاهات (فوق/تحت/قدام/ورا)!</p>
      </div>
      <button class="btn btn-gold" onclick="startEssentialsQuiz('all')">🏆 الامتحان الشامل للأساسيات (25 سؤالاً)</button>
    </section>

    <section class="toolbar-card">
      <div class="re-subtabs">${tabsHtml}</div>
    </section>

    ${contentHtml}
  `;
}

function buildEssentialsExamQuestions(topic = "all", count = 20) {
  const ess = APP.data.grammar_essentials;
  const banks = {
    demonstratives: ess.demonstratives.quiz,
    colors: ess.colors_gender?.quiz || [],
    calendar_time: ess.calendar_time?.quiz || [],
    possessives: ess.possessives.quiz,
    tu_te: ess.tu_te_pronouns?.quiz || [],
    ser_estar: ess.ser_estar.quiz,
    prepositions: ess.prepositions_spatial.quiz,
    connectors: ess.connectors_basics.quiz,
  };

  let rawPool = [];
  if (topic !== "all" && banks[topic]) {
    rawPool = banks[topic];
  } else {
    rawPool = [
      ...banks.demonstratives,
      ...banks.colors,
      ...banks.calendar_time,
      ...banks.possessives,
      ...banks.tu_te,
      ...banks.ser_estar,
      ...banks.prepositions,
      ...banks.connectors,
    ];
  }

  const qs = shuffle(rawPool)
    .slice(0, Math.min(count, rawPool.length))
    .map((q) => {
      const hasArabicOpt = /[\u0600-\u06FF]/.test(q.answer);
      return {
        kind: "mcq",
        isEsOptions: !hasArabicOpt,
        prompt_ar: q.q,
        answer: q.answer,
        options: shuffle(q.options),
        hint: "أساسيات تكوين الجملة",
      };
    });

  // Add 3 Duolingo Word-Bank sentence building questions from spatial/connector examples!
  if (topic === "all" || topic === "connectors" || topic === "prepositions") {
    const sampleSents = [
      ...ess.prepositions_spatial.spatial_words.map((x, idx) => ({ id: idx + 1, es: x.ex_es, ar: x.ex_ar })),
      ...ess.connectors_basics.connectors.map((x, idx) => ({ id: idx + 100, es: x.ex_es, ar: x.ex_ar.split("(")[0].trim() })),
    ];
    const wb = buildSentenceWordBankQuestions(sampleSents, 4).filter((x) => x.kind === "wordbank");
    return shuffle([...qs.slice(0, Math.max(8, count - wb.length)), ...wb]);
  }
  return qs;
}

window.startEssentialsQuiz = (topic) => {
  const titles = {
    demonstratives: "اختبار أسماء الإشارة (este / esta / esto مع المذكر والمؤنث والوقت)",
    colors: "اختبار الألوان ووصف المذكر والمؤنث (ده لونه كذا / دي لونها كذا)",
    calendar_time: "اختبار الأيام، الأسابيع، الشهور، السنين، والساعة",
    possessives: "اختبار صفات وضمائر الملكية (بتاعي / بتاعتها / بتاعنا)",
    tu_te: "اختبار الفرق بين (tu / tú / te / ti) وضمائر المفعول",
    ser_estar: "اختبار الفرق بين SER و ESTAR",
    prepositions: "اختبار حروف الجر والاتجاهات والمكان",
    connectors: "اختبار بناء وربط الجمل الصحيحة",
    all: "الامتحان الشامل لأساسيات الجرامر وتكوين الجمل",
  };
  launchQuiz({
    title: titles[topic] || titles.all,
    section: `ess_${topic}`,
    unit_num: 1,
    questions: buildEssentialsExamQuestions(topic, topic === "all" ? 25 : 12),
  });
};

/* =========================================================================
   12. EVERYDAY HUMAN VOCABULARY & EXPRESSIONS HUB (خطة 7 أيام • 12 قسماً)
   ========================================================================= */
function renderEverydayView(root) {
  const ev = APP.data.everyday_life;
  if (!ev) return;

  const q = APP.evSearch.trim().toLowerCase();
  let list = ev.items;
  if (q) {
    list = list.filter(
      (x) =>
        x.es.toLowerCase().includes(q) ||
        x.en.toLowerCase().includes(q) ||
        x.ar.includes(q) ||
        x.ex_es.toLowerCase().includes(q)
    );
  } else if (APP.evMode === "day") {
    list = list.filter((x) => x.day === APP.evDay);
  } else if (APP.evCat > 0) {
    list = list.filter((x) => x.cat_num === APP.evCat);
  }

  const dayPillsHtml = [1, 2, 3, 4, 5, 6, 7]
    .map((d) => {
      const dayCats = ev.categories.filter((c) => c.day === d);
      const dayItems = ev.items.filter((x) => x.day === d);
      const learnedCnt = dayItems.filter((x) => isLearned("everyday", x.id)).length;
      const done = learnedCnt === dayItems.length && dayItems.length > 0;
      return `
        <button type="button" class="unit-pill ${APP.evMode === "day" && APP.evDay === d && !q ? "active" : ""} ${done ? "passed" : ""}"
                onclick="APP.evMode='day'; APP.evDay=${d}; APP.evSearch=''; renderActiveTab();">
          <span>🗓️ اليوم ${d} (${dayCats.map((c) => c.ico).join("")})</span>
          <small>${learnedCnt}/${dayItems.length}</small>
        </button>
      `;
    })
    .join("");

  const catPillsHtml = `
    <button type="button" class="unit-pill ${APP.evMode === "cat" && APP.evCat === 0 && !q ? "active" : ""}"
            onclick="APP.evMode='cat'; APP.evCat=0; APP.evSearch=''; renderActiveTab();">
      كل الـ 14 قسماً (${ev.items.length})
    </button>
    ${ev.categories
      .map(
        (c) => `
        <button type="button" class="unit-pill ${APP.evMode === "cat" && APP.evCat === c.num && !q ? "active" : ""}"
                onclick="APP.evMode='cat'; APP.evCat=${c.num}; APP.evSearch=''; renderActiveTab();">
          <span>${c.ico} ${esc(c.title_ar)}</span>
          <small>(${c.count})</small>
        </button>
      `
      )
      .join("")}
  `;

  const learnedInList = list.filter((x) => isLearned("everyday", x.id)).length;
  const activeTitle =
    APP.evMode === "day"
      ? `خطة الأسبوع السريعة — اليوم ${APP.evDay} (${list.length} كلمة وتعبير)`
      : APP.evCat > 0
      ? ev.categories.find((c) => c.num === APP.evCat)?.title_ar
      : `كل كلمات وتعبيرات الحياة اليومية (${list.length})`;

  root.innerHTML = `
    <section class="hero-banner ev-hero">
      <div>
        <h2>🌍 موسوعة كلمات وتعبيرات الحياة اليومية (تتقنها في 7 أيام!)</h2>
        <p>كل الكلمات العادية والتعبيرات اليومية في 12 قسماً منفصلاً: الوقت (إمبارح/أول إمبارح/كمان 5 أيام)، كلام الشارع، الأماكن، مكونات البيت، الأجهزة الكهربائية، المواصلات، الفلوس والدفع، اللبس، الجسم، الموبايل والأبليكيشنز، والأكل والطبيعة!</p>
      </div>
    </section>

    <section class="toolbar-card">
      <div>
        <strong style="font-size:0.86rem; color:var(--emerald-900);">⚡ خريطة الإتقان السريع في أسبوع واحد (7 أيام):</strong>
        <div class="unit-pills-bar" style="margin-top:6px;">${dayPillsHtml}</div>
      </div>

      <div>
        <strong style="font-size:0.86rem; color:var(--emerald-900);">📂 أو اختر التصنيف الذي تريد مذاكرته منفصلاً:</strong>
        <div class="unit-pills-bar" style="margin-top:6px;">${catPillsHtml}</div>
      </div>

      <div class="filter-row">
        <input type="search" class="input-search"
               placeholder="ابحث بالعربي أو الإسباني أو الإنجليزي (مثلاً: نظارة، غسالة، ثلاجة، مروحة، بلاي ستور، الحساب كام، أول إمبارح، بنتك عاملة إيه)..."
               value="${esc(APP.evSearch)}" oninput="APP.evSearch = this.value; renderActiveTab();" />
      </div>

      <div class="unit-action-banner">
        <div>
          <strong>${esc(activeTitle)}</strong>
          <span style="color:var(--muted); font-size:0.85rem; margin-right:8px;">محفوظ: ${learnedInList}/${list.length}</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-outline btn-sm" onclick="startEverydayFlashcards()">🃏 بطاقات مراجعة المجموعة</button>
          <button class="btn btn-primary btn-sm" onclick="startEverydayQuiz()">🏆 امتحان وبناء جمل المجموعة</button>
          <button class="btn btn-gold btn-sm" onclick="markEverydayPoolLearned()">✓ حفظت هذه المجموعة</button>
        </div>
      </div>
    </section>

    <div class="cards-grid">
      ${
        list
          .map((item) => {
            const learned = isLearned("everyday", item.id);
            return `
              <div class="item-card ${learned ? "is-learned" : ""}">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                    <span style="font-size:0.74rem; color:var(--muted); font-weight:800;">${item.ico} يوم ${item.day} • ${esc(item.cat_ar.replace(/^\d+\.\s*/, ""))}</span>
                    <span class="tag tag-opp es-text">${esc(item.en)}</span>
                  </div>
                  <div class="item-es-big es-text">${esc(item.es)}</div>
                  <div class="item-ar-big" style="margin:4px 0 8px;">${esc(item.ar)}</div>

                  <div class="item-example-box">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                      <span class="es-text" style="font-weight:800; color:var(--emerald-900);">${esc(item.ex_es)}</span>
                      <button type="button" class="audio-btn" data-speak="${esc(item.ex_es)}">🔊</button>
                    </div>
                    <div style="color:var(--muted); margin-top:3px;">${esc(item.ex_ar)}</div>
                  </div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                  ${audioButtonsHtml(item.es)}
                  <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('everyday', ${item.id})">
                    ${learned ? "✓ محفوظ" : "☆ حفظ"}
                  </button>
                </div>
              </div>
            `;
          })
          .join("") || '<div class="toolbar-card">لا توجد نتائج مطابقة لبحثك.</div>'
      }
    </div>
  `;
}

function getCurrentEverydayPool() {
  const ev = APP.data.everyday_life;
  if (APP.evMode === "day") return ev.items.filter((x) => x.day === APP.evDay);
  if (APP.evCat > 0) return ev.items.filter((x) => x.cat_num === APP.evCat);
  return ev.items;
}

window.markEverydayPoolLearned = () => {
  markBulkLearned("everyday", getCurrentEverydayPool().map((x) => x.id));
};

window.startEverydayFlashcards = () => {
  const pool = getCurrentEverydayPool();
  const cards = pool.map((x) => ({
    front_es: x.es,
    speak_es: x.es,
    back_ar: `${x.ar} (${x.en})`,
    item_type: "everyday",
    item_id: x.id,
    extra_html: `
      <div class="es-text" style="font-size:0.95rem; font-weight:800; color:var(--emerald-900); margin-top:6px;">“${esc(x.ex_es)}”</div>
      <div style="font-size:0.88rem; color:var(--muted);">${esc(x.ex_ar)}</div>
    `,
  }));
  launchFlashcards(`بطاقات الحياة اليومية (${cards.length})`, cards);
};

function buildEverydayOrBusinessQuestions(pool, allItems, count = 18) {
  const shuffled = shuffle(pool);
  const questions = [];
  const total = Math.min(count, shuffled.length * 2);

  for (let i = 0; i < total; i++) {
    const item = shuffled[i % shuffled.length];
    const others = pickRandom(allItems, 3, (x) => x.id === item.id);
    const cleanPrimary = item.es.split("/")[0].replace(/\(.*?\)/g, "").trim();
    const roll = i % 4;

    if (roll === 0) {
      questions.push({
        kind: "mcq",
        isEsOptions: true,
        prompt_ar: `ما المقابل الإسباني لـ:\n«${item.ar}» (${item.en})؟`,
        answer: item.es,
        options: shuffle([item.es, ...others.map((o) => o.es)]),
        hint: item.en,
      });
    } else if (roll === 1) {
      questions.push({
        kind: "listen",
        speak_text: item.ex_es,
        prompt_ar: "🔊 اسمع الجملة الإسبانية واختر معناها الصحيح:",
        answer: item.ex_ar,
        options: shuffle([item.ex_ar, ...others.map((o) => o.ex_ar)]),
        target_es_for_bank: item.ex_es,
        hint: item.es,
      });
    } else if (roll === 2) {
      const tokens = item.ex_es.split(/\s+/).filter(Boolean);
      if (tokens.length <= 12) {
        const extra = ["hoy", "casa", "muy", "aquí", "tengo"].filter(
          (w) => !tokens.some((t) => normalizeEs(t) === w)
        );
        const tiles = shuffle([...tokens, ...extra.slice(0, 2)]).map((word, tid) => ({
          id: tid,
          word,
        }));
        questions.push({
          kind: "wordbank",
          prompt_ar: `رتّب الكلمات لتكوين الجملة الصحيحة:\n«${item.ex_ar}»`,
          answer: item.ex_es,
          tokens,
          tiles,
          selectedTileIds: [],
          hint: item.es,
        });
      } else {
        questions.push({
          kind: "mcq",
          isEsOptions: true,
          prompt_ar: `اختر الجملة الإسبانية الصحيحة لـ:\n«${item.ex_ar}»`,
          answer: item.ex_es,
          options: shuffle([item.ex_es, ...others.map((o) => o.ex_es)]),
          hint: item.es,
        });
      }
    } else {
      questions.push({
        kind: "type",
        prompt_ar: `اكتب بالإسبانية: «${item.ar}» (${item.en})`,
        sub_prompt_es: `تلميح: تبدأ بـ "${cleanPrimary.slice(0, 3)}..."`,
        answer: cleanPrimary,
        alt_answers: item.es.split("/").map((s) => s.replace(/\(.*?\)/g, "").trim()),
        hint: item.en,
      });
    }
  }
  return questions;
}

window.startEverydayQuiz = () => {
  const pool = getCurrentEverydayPool();
  launchQuiz({
    title:
      APP.evMode === "day"
        ? `امتحان الحياة اليومية — اليوم ${APP.evDay}`
        : "امتحان كلمات وتعبيرات الحياة اليومية",
    section: "everyday",
    unit_num: APP.evMode === "day" ? APP.evDay : APP.evCat || 1,
    questions: buildEverydayOrBusinessQuestions(pool, APP.data.everyday_life.items, 18),
  });
};

/* =========================================================================
   13. BUSINESS & CORPORATE SPANISH HUB (إسبانية البيزنس والشركات والمكتب)
   ========================================================================= */
function renderBusinessView(root) {
  const bz = APP.data.business_spanish;
  if (!bz) return;

  const sub = APP.bizSubTab;
  const q = APP.bizSearch.trim().toLowerCase();

  let bodyHtml = "";

  if (sub === "vocab") {
    let list = bz.items;
    if (APP.bizCat > 0) list = list.filter((x) => x.cat_num === APP.bizCat);
    if (q) {
      list = list.filter(
        (x) =>
          x.es.toLowerCase().includes(q) ||
          x.en.toLowerCase().includes(q) ||
          x.ar.includes(q) ||
          x.ex_es.toLowerCase().includes(q)
      );
    }
    const learnedInList = list.filter((x) => isLearned("business", x.id)).length;

    bodyHtml = `
      <section class="toolbar-card">
        <div class="unit-pills-bar">
          <button type="button" class="unit-pill ${APP.bizCat === 0 ? "active" : ""}" onclick="APP.bizCat=0; renderActiveTab();">
            كل أقسام البيزنس (${bz.items.length})
          </button>
          ${bz.categories
            .map(
              (c) => `
              <button type="button" class="unit-pill ${APP.bizCat === c.num ? "active" : ""}" onclick="APP.bizCat=${c.num}; renderActiveTab();">
                <span>${c.ico} ${esc(c.title_ar)}</span>
                <small>(${c.count})</small>
              </button>
            `
            )
            .join("")}
        </div>

        <div class="filter-row">
          <input type="search" class="input-search"
                 placeholder="ابحث في مصطلحات البيزنس (مثلاً: email، send، texting، motivated seller، CRM، HR، manager، chair، dialer)..."
                 value="${esc(APP.bizSearch)}" oninput="APP.bizSearch = this.value; renderActiveTab();" />
        </div>

        <div class="unit-action-banner">
          <div>
            <strong>💼 مصطلحات وتعبيرات الشركات والمكتب (${list.length} مصطلحاً وعبارة)</strong>
            <span style="color:var(--muted); font-size:0.85rem; margin-right:8px;">محفوظ: ${learnedInList}/${list.length}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="startBusinessFlashcards()">🃏 بطاقات البيزنس</button>
            <button class="btn btn-primary btn-sm" onclick="startBusinessQuiz()">🏆 امتحان إسبانية البيزنس</button>
            <button class="btn btn-gold btn-sm" onclick="markBusinessPoolLearned()">✓ حفظت المجموعة</button>
          </div>
        </div>
      </section>

      <div class="cards-grid">
        ${
          list
            .map((item) => {
              const learned = isLearned("business", item.id);
              return `
                <div class="item-card ${learned ? "is-learned" : ""}">
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                      <span style="font-size:0.74rem; color:var(--muted); font-weight:800;">${item.ico} ${esc(item.cat_ar.replace(/^\d+\.\s*/, ""))}</span>
                      <span class="tag tag-opp es-text">${esc(item.en)}</span>
                    </div>
                    <div class="item-es-big es-text">${esc(item.es)}</div>
                    <div class="item-ar-big" style="margin:4px 0 8px;">${esc(item.ar)}</div>

                    <div class="item-example-box">
                      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                        <span class="es-text" style="font-weight:800; color:var(--emerald-900);">${esc(item.ex_es)}</span>
                        <button type="button" class="audio-btn" data-speak="${esc(item.ex_es)}">🔊</button>
                      </div>
                      <div style="color:var(--muted); margin-top:3px;">${esc(item.ex_ar)}</div>
                    </div>
                  </div>

                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                    ${audioButtonsHtml(item.es)}
                    <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('business', ${item.id})">
                      ${learned ? "✓ محفوظ" : "☆ حفظ"}
                    </button>
                  </div>
                </div>
              `;
            })
            .join("") || '<div class="toolbar-card">لا توجد نتائج مطابقة لبحثك.</div>'
        }
      </div>
    `;
  } else {
    bodyHtml = `
      <section class="toolbar-card">
        <div>
          <strong>📨 10 قوالب جاهزة للإيميلات، رسائل الـ SMS للـ Motivated Sellers، ورسائل المدير والـ HR والدعم الفني</strong>
          <p style="color:var(--muted); font-size:0.88rem; margin-top:4px;">
            اضغط على <strong>🔊 نطق</strong> لسماع القالب بصوت المذيع الطبيعي، أو <strong>📋 نسخ الرسالة</strong> لاستخدامها فوراً في شغلك!
          </p>
        </div>
      </section>

      <div style="display:flex; flex-direction:column; gap:14px;">
        ${bz.templates
          .map(
            (t) => `
            <article class="template-card">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div>
                  <span class="tag tag-irreg">${esc(t.channel)}</span>
                  <strong style="font-size:1.05rem; margin-right:8px;">${esc(t.title_ar)}</strong>
                </div>
                <div style="display:flex; gap:6px; align-items:center;">
                  ${audioButtonsHtml(t.body_es)}
                  <button type="button" class="btn btn-outline btn-sm" onclick="copyBizTemplate(${t.id})">📋 نسخ الرسالة</button>
                </div>
              </div>
              <div class="template-subject es-text">Asunto / Tema: ${esc(t.subject_es)}</div>
              <div class="es-text" style="font-size:1.04rem; font-weight:800; color:var(--ink); line-height:1.65;">
                ${esc(t.body_es)}
              </div>
              <div style="color:var(--muted); font-size:0.91rem; border-top:1px dashed var(--border); padding-top:8px;">
                ${esc(t.body_ar)}
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    `;
  }

  root.innerHTML = `
    <section class="hero-banner biz-hero">
      <div>
        <h2>💼 إسبانية البيزنس والشركات • Business &amp; Office Spanish</h2>
        <p>كل ما تحتاجه للتحدث والكتابة باحترافية داخل الشركة: مصطلحات الإيميلات والـ Sending والـ Texting والمكالمات، التعامل مع المدير والـ Motivated Sellers، الـ HR، مكتب العمل والكرسي والسيستمز، وقوالب رسائل جاهزة!</p>
      </div>
      <button class="btn btn-gold" onclick="startBusinessQuiz()">🏆 امتحان البيزنس الشامل</button>
    </section>

    <section class="toolbar-card">
      <div class="re-subtabs">
        <button type="button" class="re-subtab-btn ${sub === "vocab" ? "active" : ""}" onclick="APP.bizSubTab='vocab'; renderActiveTab();">
          <span>💼</span>
          <span>مصطلحات وتعبيرات الشركات والمكتب (5 أقسام)</span>
          <span class="re-subtab-count">${bz.items.length}</span>
        </button>
        <button type="button" class="re-subtab-btn ${sub === "templates" ? "active" : ""}" onclick="APP.bizSubTab='templates'; renderActiveTab();">
          <span>📨</span>
          <span>قوالب الإيميلات والـ SMS ورسائل المدير الجاهزة</span>
          <span class="re-subtab-count">${bz.templates.length}</span>
        </button>
      </div>
    </section>

    ${bodyHtml}
  `;
}

function getCurrentBusinessPool() {
  const bz = APP.data.business_spanish;
  return APP.bizCat > 0 ? bz.items.filter((x) => x.cat_num === APP.bizCat) : bz.items;
}

window.markBusinessPoolLearned = () => {
  markBulkLearned("business", getCurrentBusinessPool().map((x) => x.id));
};

window.copyBizTemplate = (tid) => {
  const t = APP.data.business_spanish.templates.find((x) => x.id === tid);
  if (!t) return;
  navigator.clipboard?.writeText(t.body_es);
  showToast("📋 تم نسخ النص الإسباني الاحترافي للحافظة!");
};

window.startBusinessFlashcards = () => {
  const pool = getCurrentBusinessPool();
  const cards = pool.map((x) => ({
    front_es: x.es,
    speak_es: x.es,
    back_ar: `${x.ar} (${x.en})`,
    item_type: "business",
    item_id: x.id,
    extra_html: `
      <div class="es-text" style="font-size:0.95rem; font-weight:800; color:var(--emerald-900); margin-top:6px;">“${esc(x.ex_es)}”</div>
      <div style="font-size:0.88rem; color:var(--muted);">${esc(x.ex_ar)}</div>
    `,
  }));
  launchFlashcards(`بطاقات إسبانية البيزنس (${cards.length})`, cards);
};

window.startBusinessQuiz = () => {
  const pool = getCurrentBusinessPool();
  launchQuiz({
    title: "امتحان إسبانية البيزنس والشركات والمكتب",
    section: "business",
    unit_num: APP.bizCat || 1,
    questions: buildEverydayOrBusinessQuestions(pool, APP.data.business_spanish.items, 18),
  });
};

/* =========================================================================
   14. SPANISH FILLER WORDS & FLUENCY BRIDGES HUB (كلمات الطلاقة وكسر الصمت)
   ========================================================================= */
function renderFillersView(root) {
  const fl = APP.data.fillers_fluency;
  if (!fl) {
    root.innerHTML = `<div class="toolbar-card">يرجى تحديث الصفحة لتحميل قسم كلمات الطلاقة.</div>`;
    return;
  }

  const sub = APP.fillerSubTab;
  const q = APP.fillerSearch.trim().toLowerCase();
  let bodyHtml = "";

  if (sub === "fillers") {
    let list = fl.items;
    if (APP.fillerCat > 0) list = list.filter((x) => x.cat_num === APP.fillerCat);
    if (q) {
      list = list.filter(
        (x) =>
          x.es.toLowerCase().includes(q) ||
          x.en.toLowerCase().includes(q) ||
          x.ar.includes(q) ||
          x.ex_es.toLowerCase().includes(q)
      );
    }
    const learnedInList = list.filter((x) => isLearned("filler", x.id)).length;

    bodyHtml = `
      <section class="toolbar-card">
        <div class="callout-tip">
          <strong>🎯 سر الطلاقة التلقائية بدون صمت محرج:</strong>
          المتحدث الطلق لا يُكوّن الجملة كلها قبل أن يفتح فمه! بل يبدأ فوراً بجسر طلاقة يمنحه 3 ثوانٍ مريحة مثل:
          <span class="es-text" style="font-weight:900;">“¡Buena pregunta! Mmm, a ver, yo diría que...”</span>
          أو <span class="es-text" style="font-weight:900;">“Entiendo lo que dices, pero déjame decirte algo...”</span>
          ثم يُكمل فكرته بهدوء وثقة!
        </div>

        <div class="unit-pills-bar">
          <button type="button" class="unit-pill ${APP.fillerCat === 0 ? "active" : ""}" onclick="APP.fillerCat=0; renderActiveTab();">
            كل كلمات وجسور الطلاقة (${fl.items.length})
          </button>
          ${fl.categories
            .map(
              (c) => `
              <button type="button" class="unit-pill ${APP.fillerCat === c.num ? "active" : ""}" onclick="APP.fillerCat=${c.num}; renderActiveTab();">
                <span>${c.ico} ${esc(c.title_ar)}</span>
                <small>(${c.count})</small>
              </button>
            `
            )
            .join("")}
        </div>

        <div class="filter-row">
          <input type="search" class="input-search"
                 placeholder="ابحث بالإنجليزي أو الإسباني أو العربي (مثلاً: I would say، good question، top of my mind، so you mean، stuff like that، خليني أفكر)..."
                 value="${esc(APP.fillerSearch)}" oninput="APP.fillerSearch = this.value; renderActiveTab();" />
        </div>

        <div class="unit-action-banner">
          <div>
            <strong>🎙️ تعبيرات وجسور الطلاقة وكسر الصمت (${list.length} تعبيراً في العرض الحالي)</strong>
            <span style="color:var(--muted); font-size:0.85rem; margin-right:8px;">محفوظ: ${learnedInList}/${list.length}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="startFillersFlashcards()">🃏 بطاقات الطلاقة السريعة</button>
            <button class="btn btn-primary btn-sm" onclick="startFillersQuiz()">🏆 امتحان كلمات الطلاقة</button>
            <button class="btn btn-gold btn-sm" onclick="markFillersPoolLearned()">✓ حفظت هذه المجموعة</button>
          </div>
        </div>
      </section>

      <div class="cards-grid">
        ${
          list
            .map((item) => {
              const learned = isLearned("filler", item.id);
              return `
                <div class="item-card ${learned ? "is-learned" : ""}">
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                      <span style="font-size:0.74rem; color:var(--muted); font-weight:800;">#${item.id} • ${item.ico} ${esc(item.cat_ar.replace(/^\d+\.\s*/, ""))}</span>
                    </div>
                    <div class="en-trigger-pill es-text" style="margin-bottom:7px;">
                      🇺🇸 ${esc(item.en)}
                    </div>
                    <div class="item-es-big es-text">${esc(item.es)}</div>
                    <div class="item-ar-big" style="margin:5px 0 9px; font-size:0.95rem;">${esc(item.ar)}</div>

                    <div class="item-example-box">
                      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px;">
                        <span class="es-text" style="font-weight:800; color:var(--emerald-900);">“${esc(item.ex_es)}”</span>
                        <button type="button" class="audio-btn" data-speak="${esc(item.ex_es)}">🔊</button>
                      </div>
                      <div style="color:var(--muted); margin-top:3px;">${esc(item.ex_ar)}</div>
                    </div>
                  </div>

                  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
                    ${audioButtonsHtml(item.es)}
                    <button class="btn btn-sm ${learned ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('filler', ${item.id})">
                      ${learned ? "✓ محفوظ" : "☆ حفظ"}
                    </button>
                  </div>
                </div>
              `;
            })
            .join("") || '<div class="toolbar-card">لا توجد تعبيرات مطابقة لبحثك.</div>'
        }
      </div>
    `;
  } else {
    bodyHtml = `
      <section class="toolbar-card">
        <div>
          <strong>🔗 8 سلاسل تفكير جاهزة لإنقاذ الصمت (5-Second Thinking Chains)</strong>
          <p style="color:var(--muted); font-size:0.89rem; margin-top:4px;">
            تعلّم كيف تدمج 2 أو 3 من كلمات الطلاقة وراء بعض بسلاسة تامة لتكسب <strong>4 إلى 5 ثوانٍ كاملة</strong> ترتّب فيها جملتك بالإسباني وأنت تتحدث بثقة المتحدث الأصلي!
          </p>
        </div>
      </section>

      <div style="display:flex; flex-direction:column; gap:14px;">
        ${fl.chains
          .map(
            (ch) => `
            <article class="template-card">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div>
                  <span class="tag tag-irreg">موقف #${ch.id}</span>
                  <strong style="font-size:1.03rem; margin-right:8px;">${esc(ch.situation_ar)}</strong>
                </div>
                <div style="display:flex; gap:6px; align-items:center;">
                  ${audioButtonsHtml(ch.chain_es)}
                  <button type="button" class="btn btn-outline btn-sm" onclick="copyFluencyChain(${ch.id})">📋 نسخ</button>
                </div>
              </div>
              <div class="en-trigger-pill es-text">🇺🇸 ${esc(ch.en_equiv)}</div>
              <div class="es-text" style="font-size:1.12rem; font-weight:900; color:var(--emerald-900); line-height:1.65;">
                “${esc(ch.chain_es)}”
              </div>
              <div style="color:var(--muted); font-size:0.93rem; font-weight:700; border-top:1px dashed var(--border); padding-top:8px;">
                ${esc(ch.chain_ar)}
              </div>
            </article>
          `
          )
          .join("")}
      </div>
    `;
  }

  root.innerHTML = `
    <section class="hero-banner fil-hero">
      <div>
        <h2>🎙️ كلمات ملء الفراغ وجسور الطلاقة • Filler Words &amp; Fluency</h2>
        <p>تخلّص من الوقوف أو الصمت أثناء التفكير! تعبيرات طبيعية مثل (I would say • Good question • Let me put the right words • So you mean • Stuff like that • فاهمك بس خليني أقولك) لتتحدث الإسبانية براحة وطلاقة!</p>
      </div>
      <button class="btn btn-gold" onclick="startFillersQuiz()">🏆 امتحان الطلاقة التلقائية</button>
    </section>

    <section class="toolbar-card">
      <div class="re-subtabs">
        <button type="button" class="re-subtab-btn ${sub === "fillers" ? "active" : ""}" onclick="APP.fillerSubTab='fillers'; renderActiveTab();">
          <span>🎙️</span>
          <span>كلمات وجسور الطلاقة وسط الكلام (5 مجموعات)</span>
          <span class="re-subtab-count">${fl.items.length}</span>
        </button>
        <button type="button" class="re-subtab-btn ${sub === "chains" ? "active" : ""}" onclick="APP.fillerSubTab='chains'; renderActiveTab();">
          <span>🔗</span>
          <span>سلاسل إنقاذ الصمت الكاملة (5 ثوانٍ تفكير)</span>
          <span class="re-subtab-count">${fl.chains.length}</span>
        </button>
      </div>
    </section>

    ${bodyHtml}
  `;
}

function getCurrentFillersPool() {
  const fl = APP.data.fillers_fluency;
  return APP.fillerCat > 0 ? fl.items.filter((x) => x.cat_num === APP.fillerCat) : fl.items;
}

window.markFillersPoolLearned = () => {
  markBulkLearned("filler", getCurrentFillersPool().map((x) => x.id));
};

window.copyFluencyChain = (cid) => {
  const ch = APP.data.fillers_fluency.chains.find((x) => x.id === cid);
  if (!ch) return;
  navigator.clipboard?.writeText(ch.chain_es);
  showToast("📋 تم نسخ سلسلة الطلاقة للحافظة!");
};

window.startFillersFlashcards = () => {
  const pool = getCurrentFillersPool();
  const cards = pool.map((x) => ({
    front_es: x.es,
    speak_es: x.es,
    back_ar: `${x.ar}\n🇺🇸 ${x.en}`,
    item_type: "filler",
    item_id: x.id,
    extra_html: `
      <div class="es-text" style="font-size:0.96rem; font-weight:800; color:var(--emerald-900); margin-top:6px;">“${esc(x.ex_es)}”</div>
      <div style="font-size:0.88rem; color:var(--muted);">${esc(x.ex_ar)}</div>
    `,
  }));
  launchFlashcards(`بطاقات كلمات الطلاقة (${cards.length})`, cards);
};

function buildFillersExamQuestions(pool, allItems, count = 18) {
  const shuffled = shuffle(pool);
  const questions = [];
  const total = Math.min(count, shuffled.length * 2);

  for (let i = 0; i < total; i++) {
    const item = shuffled[i % shuffled.length];
    const others = pickRandom(allItems, 3, (x) => x.id === item.id);
    const roll = i % 3;

    if (roll === 0) {
      // English + Arabic conversational thought -> Spanish Filler MCQ
      questions.push({
        kind: "mcq",
        isEsOptions: true,
        prompt_ar: `🎙️ تريد أن تملأ الصمت وتقول بالإسبانية:\n“${item.en}”\n(${item.ar.split("(")[0].trim()})`,
        answer: item.es,
        options: shuffle([item.es, ...others.map((o) => o.es)]),
        hint: item.en,
      });
    } else if (roll === 1) {
      // Listen to real sentence containing the filler -> Choose Arabic meaning
      questions.push({
        kind: "listen",
        speak_text: item.ex_es,
        prompt_ar: "🔊 اسمع هذه الجملة الطبيعية مع كلمة الطلاقة واختر معناها الصحيح:",
        answer: item.ex_ar,
        options: shuffle([item.ex_ar, ...others.map((o) => o.ex_ar)]),
        target_es_for_bank: item.ex_es,
        hint: item.es,
      });
    } else {
      // Word-Bank Sentence Builder on the spoken example sentence!
      const tokens = item.ex_es.split(/\s+/).filter(Boolean);
      if (tokens.length <= 13) {
        const extra = ["pues", "hoy", "casa", "pero"].filter(
          (w) => !tokens.some((t) => normalizeEs(t) === w)
        );
        const tiles = shuffle([...tokens, ...extra.slice(0, 2)]).map((word, tid) => ({
          id: tid,
          word,
        }));
        questions.push({
          kind: "wordbank",
          prompt_ar: `🎙️ رتّب الكلمات لتكوين الجملة الطبيعية باستخدام جسر الطلاقة:\n«${item.ex_ar}»`,
          answer: item.ex_es,
          tokens,
          tiles,
          selectedTileIds: [],
          hint: item.en,
        });
      } else {
        questions.push({
          kind: "mcq",
          isEsOptions: true,
          prompt_ar: `🎙️ أي جملة تستخدم جسر الطلاقة المناسب لقول:\n«${item.ex_ar}»؟`,
          answer: item.ex_es,
          options: shuffle([item.ex_es, ...others.map((o) => o.ex_es)]),
          hint: item.en,
        });
      }
    }
  }
  return questions;
}

window.startFillersQuiz = () => {
  const pool = getCurrentFillersPool();
  launchQuiz({
    title: "امتحان كلمات ملء الفراغ وجسور الطلاقة (Filler Words)",
    section: "fillers",
    unit_num: APP.fillerCat || 1,
    questions: buildFillersExamQuestions(pool, APP.data.fillers_fluency.items, 18),
  });
};

/* =========================================================================
   15. REAL ESTATE COLD CALLING LISTENING LAB (10 FULL REAL-WORLD CALLS)
   ========================================================================= */
function stopReListeningPlayback() {
  if (APP.reCallTimer) {
    clearTimeout(APP.reCallTimer);
    APP.reCallTimer = null;
  }
  APP.reCallActiveIdx = -1;
  stopCurrentAudio();
}

function renderReListeningView(root) {
  const lab = APP.data.re_listening;
  if (!lab || !lab.calls?.length) {
    root.innerHTML = `<div class="toolbar-card">يرجى تحديث الصفحة لتحميل مختبر سماعي مكالمات العقارات.</div>`;
    return;
  }

  const call = lab.calls.find((c) => c.id === APP.reCallId) || lab.calls[0];
  const isPlaying = APP.reCallTimer !== null || APP.reCallActiveIdx >= 0;
  const callDone = isLearned("re_call", call.id);
  const callScore = getUnitScore("re_listening", call.id);

  const callPillsHtml = lab.calls
    .map((c) => {
      const done = isLearned("re_call", c.id);
      const sc = getUnitScore("re_listening", c.id);
      return `
        <button type="button" class="unit-pill ${c.id === call.id ? "active" : ""} ${done ? "passed" : ""}"
                onclick="selectReListeningCall(${c.id})">
          <span>📞 مكالمة #${c.id}</span>
          <small class="es-text">${esc(c.scenario_tag.split("•")[0].trim())}</small>
          ${sc ? `<small>[${sc.best}/${sc.total}]</small>` : done ? "<small>✓</small>" : ""}
        </button>
      `;
    })
    .join("");

  const dialogueHtml = call.turns
    .map((turn, idx) => {
      const isCaller = turn.role === "CALLER";
      const active = APP.reCallActiveIdx === idx;
      const turnVoice = isCaller ? call.caller_voice : call.owner_voice;
      const turnKey = `${call.id}_${idx}`;
      const isBlurred = APP.reBlindMode && !APP.reRevealedTurns[turnKey];

      return `
        <div class="re-bubble ${isCaller ? "bubble-caller" : "bubble-owner"} ${active ? "bubble-playing" : ""}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="tag ${isCaller ? "tag-reg" : "tag-irreg"}">
                ${isCaller ? "🎧 الكولر (Cold Caller)" : `🏠 المالك (${esc(call.owner_name)})`} • جملة #${idx + 1}
              </span>
              ${
                isBlurred
                  ? `<span class="blind-hint-pill" onclick="revealBlindTurn('${turnKey}')">👁️ إظهار نص هذه الجملة</span>`
                  : ""
              }
            </div>
            <div style="display:flex; gap:6px; align-items:center;">
              <button type="button" class="audio-btn" onclick="playReListeningCall(${idx})" title="تشغيل المكالمة متصلة بداية من هذه الجملة">▶️ من هنا</button>
              ${audioButtonsHtml(turn.es, turnVoice)}
            </div>
          </div>

          <div class="${isBlurred ? "blind-hidden-box" : ""}" onclick="${isBlurred ? `revealBlindTurn('${turnKey}')` : ""}">
            <div class="es-text" style="font-size:1.1rem; font-weight:900; color:var(--ink); margin-top:4px;">
              ${esc(turn.es)}
            </div>
            <div style="font-size:0.92rem; color:var(--muted); font-weight:700; margin-top:3px;">
              ${esc(turn.ar)}
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const n = call.summary_notes;

  root.innerHTML = `
    <section class="hero-banner re-listen-hero">
      <div>
        <h2>🎧 مختبر السماعي لمكالمات العقارات الأمريكية الحقيقية</h2>
        <p>10 مكالمات كولد كولينج كاملة بصوتين حقيقيين (Cold Caller ↔ Homeowner) تشمل الاعتراضات والردود، سبب البيع، الـ Timeline (How soon)، تفاصيل حالة البيت من الداخل (البلاط، السجاد، الحمام، المطبخ، الدهان، النظافة، التجديدات)، القرض والسعر، وحجز الموعد!</p>
      </div>
      <button class="btn btn-gold" onclick="startAllCallsListeningExam()">🏆 الامتحان السماعي الشامل للعقارات (20 مقطعاً)</button>
    </section>

    <section class="toolbar-card">
      <div class="unit-pills-bar">${callPillsHtml}</div>

      <div class="unit-action-banner">
        <div>
          <span class="tag tag-opp es-text" style="margin-bottom:4px;">${esc(call.scenario_tag)}</span>
          <h3 style="font-size:1.15rem; margin-top:4px;">${esc(call.title_ar)}</h3>
          <div class="re-en-sub">${esc(call.title_en)} ${callScore ? `• أفضل نتيجة سماعي: ${callScore.best}/${callScore.total}` : ""}</div>
        </div>

        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          ${
            isPlaying
              ? `<button class="btn btn-danger btn-sm" onclick="stopReListeningAuto()">⏹ إيقاف المكالمة</button>`
              : `<button class="btn btn-primary btn-sm" onclick="playReListeningCall(0)">▶️ شغّل المكالمة كاملة (صوتين)</button>`
          }
          <select class="select-box" style="padding:5px 10px; font-size:0.82rem;" onchange="APP.reCallSpeed = parseFloat(this.value)">
            <option value="0.96" ${APP.reCallSpeed > 0.8 ? "selected" : ""}>⚡ سرعة مكالمة طبيعية (1.0x)</option>
            <option value="0.72" ${APP.reCallSpeed <= 0.8 ? "selected" : ""}>🐢 سرعة هادئة لتدريب الأذن (0.7x)</option>
          </select>
          <button class="btn btn-outline btn-sm" onclick="toggleBlindListeningMode()">
            ${APP.reBlindMode ? "👁️ إظهار كل النصوص" : "🙈 وضع السماعي الأعمى (إخفاء النص)"}
          </button>
          <button class="btn btn-gold btn-sm" onclick="startCallListeningQuiz(${call.id})">🏆 اختبر فهمك السماعي للمكالمة</button>
          <button class="btn btn-sm ${callDone ? "btn-primary" : "btn-outline"}" onclick="toggleLearned('re_call', ${call.id})">
            ${callDone ? "✓ أتقنت المكالمة" : "☆ تم سماعها"}
          </button>
        </div>
      </div>
    </section>

    <div class="re-script-wrap">${dialogueHtml}</div>

    <section class="lesson-card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <h3>📋 ملخص استخراج ملاحظات الـ CRM من هذه المكالمة (Lead Intake Notes)</h3>
        <span class="tag tag-reg">${APP.reBlindMode ? "مخفي مؤقتاً أثناء وضع السماعي الأعمى" : "جاهز للمراجعة"}</span>
      </div>

      <div class="intake-notes-grid ${APP.reBlindMode ? "blind-hidden-box" : ""}">
        <div class="intake-note-item"><strong>1. الدافع وسبب البيع (Motivation)</strong><span>${esc(n.motivation)}</span></div>
        <div class="intake-note-item"><strong>2. المدة والوقت (How Soon / Timeline)</strong><span>${esc(n.timeline)}</span></div>
        <div class="intake-note-item"><strong>3. حالة البيت من الداخل والخارج (Condition)</strong><span>${esc(n.condition)}</span></div>
        <div class="intake-note-item"><strong>4. الإشغال والمستأجرون (Occupancy)</strong><span>${esc(n.occupancy)}</span></div>
        <div class="intake-note-item"><strong>5. السعر والقرض العقاري (Price &amp; Mortgage)</strong><span>${esc(n.price_mortgage)}</span></div>
        <div class="intake-note-item"><strong>6. الخطوة التالية (Next Step / Disposition)</strong><span>${esc(n.next_step)}</span></div>
      </div>

      <h4 style="margin-top:6px; color:var(--emerald-900);">🔑 أهم المصطلحات والردود المسموعة في هذه المكالمة:</h4>
      <div class="cards-grid">
        ${call.key_terms
          .map(
            (kt) => `
            <div class="item-card">
              <div>
                <div class="item-es-big es-text" style="font-size:1.05rem;">${esc(kt[0])}</div>
                <div style="color:var(--muted); font-size:0.9rem; font-weight:700; margin-top:4px;">${esc(kt[1])}</div>
              </div>
              <div>${audioButtonsHtml(kt[0], call.owner_voice)}</div>
            </div>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

window.selectReListeningCall = (cid) => {
  stopReListeningPlayback();
  APP.reCallId = cid;
  APP.reRevealedTurns = {};
  renderActiveTab();
};

window.toggleBlindListeningMode = () => {
  APP.reBlindMode = !APP.reBlindMode;
  APP.reRevealedTurns = {};
  renderActiveTab();
};

window.revealBlindTurn = (turnKey) => {
  APP.reRevealedTurns[turnKey] = true;
  renderActiveTab();
};

window.stopReListeningAuto = () => {
  stopReListeningPlayback();
  renderActiveTab();
};

window.playReListeningCall = (idx = 0) => {
  const lab = APP.data.re_listening;
  const call = lab?.calls?.find((c) => c.id === APP.reCallId);
  if (!call) return;

  if (idx >= call.turns.length) {
    stopReListeningPlayback();
    renderActiveTab();
    showToast(`🎉 انتهت المكالمة #${call.id}! اختبر فهمك السماعي الآن.`);
    return;
  }

  if (APP.reCallTimer) {
    clearTimeout(APP.reCallTimer);
    APP.reCallTimer = null;
  }
  APP.reCallActiveIdx = idx;
  renderActiveTab();

  const speedMode = APP.reCallSpeed < 0.8 ? "slow" : "normal";
  if (idx + 1 < call.turns.length) {
    const nxt = call.turns[idx + 1];
    const nxtVoice = nxt.role === "CALLER" ? call.caller_voice : call.owner_voice;
    prefetchTts(nxt.es, nxtVoice, speedMode);
  }

  const cur = call.turns[idx];
  const curVoice = cur.role === "CALLER" ? call.caller_voice : call.owner_voice;
  speakEs(cur.es, APP.reCallSpeed, {
    voiceId: curVoice,
    onEnd: () => {
      if (APP.reCallActiveIdx === idx) {
        APP.reCallTimer = setTimeout(() => window.playReListeningCall(idx + 1), 420);
      }
    },
  });
};

function buildReListeningExamQuestions(callId = 0, count = 20) {
  const lab = APP.data.re_listening;
  const re = APP.data.realestate;
  const qs = [];

  if (callId > 0) {
    const call = lab.calls.find((c) => c.id === callId) || lab.calls[0];
    // 1. All 3 call audio comprehension questions
    call.quiz.forEach((q) => {
      qs.push({
        kind: "listen",
        speak_text: q.listen_es,
        prompt_ar: q.q_ar,
        answer: q.answer,
        options: shuffle(q.options),
        target_es_for_bank: q.listen_es,
        hint: call.title_ar,
      });
    });
    // 2. Listen to random turns from the call -> understand exact meaning in Arabic
    const otherTurns = shuffle(call.turns);
    otherTurns.slice(0, 5).forEach((t) => {
      const distractors = pickRandom(
        lab.calls.flatMap((c) => c.turns),
        3,
        (x) => x.es === t.es
      );
      qs.push({
        kind: "listen",
        speak_text: t.es,
        prompt_ar: `🔊 اسمع هذه الجملة من المكالمة (${t.role === "CALLER" ? "الكولر" : "صاحب العقار"}) واختر معناها الدقيق:`,
        answer: t.ar,
        options: shuffle([t.ar, ...distractors.map((d) => d.ar)]),
        target_es_for_bank: t.es,
        hint: call.scenario_tag,
      });
    });
    // 3. Key terms from the call (Audio -> Arabic)
    call.key_terms.forEach((kt) => {
      const wrongVocab = pickRandom(re.vocab, 3);
      qs.push({
        kind: "listen",
        speak_text: kt[0],
        prompt_ar: "🔊 اسمع هذا المصطلح العقاري من المكالمة وحدد معناه:",
        answer: kt[1],
        options: shuffle([kt[1], ...wrongVocab.map((w) => w.ar)]),
        target_es_for_bank: kt[0],
        hint: kt[0],
      });
    });
    return qs;
  }

  // Comprehensive Audio-Only Real Estate Listening Exam across all 10 calls + homeowner replies + objections!
  const allCallQs = shuffle(lab.calls.flatMap((c) => c.quiz)).slice(0, Math.ceil(count * 0.55));
  allCallQs.forEach((q) => {
    qs.push({
      kind: "listen",
      speak_text: q.listen_es,
      prompt_ar: q.q_ar,
      answer: q.answer,
      options: shuffle(q.options),
      target_es_for_bank: q.listen_es,
      hint: "مكالمة عقارية حقيقية",
    });
  });

  // Add pure audio Homeowner Replies (Condition, Tiles, Carpet, Paint, Timeline, Price)
  const replyQuestions = shuffle(re.questions).slice(0, Math.ceil(count * 0.25));
  replyQuestions.forEach((item, idx) => {
    const rep = item.replies[idx % item.replies.length];
    const wrong = pickRandom(re.questions, 3, (x) => x.id === item.id).map((x) => x.replies[0].ar);
    qs.push({
      kind: "listen",
      speak_text: rep.es,
      prompt_ar: `🔊 سألت المالك عن (${item.stage_ar}) فردّ عليك بهذا الصوت — ماذا قال؟`,
      answer: rep.ar,
      options: shuffle([rep.ar, ...wrong]),
      target_es_for_bank: rep.es,
      hint: item.stage_en,
    });
  });

  // Add pure audio Homeowner Objections -> Pick best Spanish Rebuttal!
  const objPool = shuffle(re.objections).slice(0, Math.max(3, count - qs.length));
  objPool.forEach((o, idx) => {
    const reb = o.rebuttals[idx % o.rebuttals.length];
    const wrongRebs = pickRandom(re.objections, 3, (x) => x.id === o.id).map((x) => x.rebuttals[0].es);
    qs.push({
      kind: "listen",
      isEsOptions: true,
      speak_text: o.obj_es,
      prompt_ar: "🔊 اسمع اعتراض صاحب العقار في المكالمة، واختر أنسب رد احترافي (Rebuttal) بالإسبانية ترد به فوراً:",
      answer: reb.es,
      options: shuffle([reb.es, ...wrongRebs]),
      target_es_for_bank: o.obj_es,
      hint: o.obj_ar,
    });
  });

  return shuffle(qs).slice(0, count);
}

window.startCallListeningQuiz = (callId) => {
  stopReListeningPlayback();
  launchQuiz({
    title: `اختبار الفهم السماعي — مكالمة عقارية #${callId}`,
    section: "re_listening",
    unit_num: callId,
    questions: buildReListeningExamQuestions(callId, 12),
  });
};

window.startAllCallsListeningExam = () => {
  stopReListeningPlayback();
  launchQuiz({
    title: "الامتحان السماعي الشامل لمكالمات العقارات الأمريكية (20 مقطعاً صوتياً)",
    section: "re_listening",
    unit_num: 99,
    questions: buildReListeningExamQuestions(0, 20),
  });
};

/* =========================================================================
   BOOTSTRAP & EVENT DELEGATION
   ========================================================================= */
document.addEventListener("click", (e) => {
  const speakBtn = e.target.closest("[data-speak]");
  if (speakBtn) {
    e.stopPropagation();
    const txt = speakBtn.getAttribute("data-speak");
    const rate = parseFloat(speakBtn.getAttribute("data-rate") || "0.96");
    const customVoice = speakBtn.getAttribute("data-voice") || "";
    speakEs(txt, rate, { btnEl: speakBtn, voiceId: customVoice || undefined });
  }
});

async function loadAcademyBootstrapData() {
  const isLocalHost =
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

  if (isLocalHost) {
    try {
      const res = await fetch("/api/bootstrap");
      const ctype = res.headers.get("content-type") || "";
      if (res.ok && ctype.includes("application/json")) {
        APP.cloudMode = false;
        return await res.json();
      }
    } catch {
      // Fall back to static bundle + localStorage (e.g., netlify dev)
    }
  }

  APP.cloudMode = true;
  const staticRes = await fetch("/data/bootstrap_static.json");
  if (!staticRes.ok) {
    throw new Error(`Failed to load static curriculum data (HTTP ${staticRes.status})`);
  }
  const staticData = await staticRes.json();
  staticData.state = loadLocalProgressState();
  return staticData;
}

async function bootstrap() {
  document.querySelectorAll("#main-nav .nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  try {
    APP.data = await loadAcademyBootstrapData();
    initVoices();
    APP.selectedDay = APP.data.state.profile.current_day || 1;
    updateHeaderAndBadges();
    renderActiveTab();
  } catch (err) {
    console.error(err);
    document.getElementById("view-root").innerHTML = `
      <div class="lesson-card">حدث خطأ أثناء تحميل بيانات الأكاديمية. يرجى تحديث الصفحة والمحاولة مرة أخرى.</div>
    `;
  }
}

window.addEventListener("DOMContentLoaded", bootstrap);
