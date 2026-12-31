// MYM-PC Typing Master v1.1 — Interactive Application Controller
// Features: Myanmar3/Pyidaungsu & English QWERTY, Hand Placement Guide, 3-Game Arcade (Sentence Race, Word Rain, Balloon Pop)
(function () {
  'use strict';

  const Engine = window.MyanmarTypingEngine;
  const Curriculum = window.TypingCurriculum;

  // ===================== SOUND SYNTHESIZER (100% OFFLINE) =====================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playKey() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520 + Math.random() * 60, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.032);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.038);
    }

    playError() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(170, now);
      osc.frequency.exponentialRampToValueAtTime(105, now + 0.085);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    }

    playPop() {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.085);
      gain.gain.setValueAtTime(0.085, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    }

    playSuccess() {
      const ctx = this.ensure();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const now = ctx.currentTime + idx * 0.07;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.075, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.27);
      });
    }
  }

  const sound = new SoundEngine();

  const BALLOON_PALETTES = [
    'linear-gradient(145deg, #f59e0b, #c26d08)',
    'linear-gradient(145deg, #10b981, #0a7a5c)',
    'linear-gradient(145deg, #e05a6d, #b0283f)',
    'linear-gradient(145deg, #2b7de9, #1b54a8)',
    'linear-gradient(145deg, #14969e, #0a6369)',
    'linear-gradient(145deg, #d97736, #a34d18)'
  ];

  // ===================== APP STATE =====================
  const state = {
    lang: 'my',            // 'my' | 'en'
    mode: 'lesson',        // 'lesson' | 'timed' | 'custom' | 'game'
    activeGame: 'race',    // 'race' | 'rain' | 'balloon'
    inputMode: 'builtin',  // 'builtin' | 'os'
    theme: 'gold',         // 'gold' | 'jade' | 'sakura'
    showFingers: true,
    soundOn: true,

    lessonIndex: { my: 0, en: 0 },
    timedDuration: 60,
    customText: {
      my: 'မင်္ဂလာပါ။ MYM-PC လက်ကွက်လေ့ကျင့်စက်ဖြင့် မြန်မာစာ နှင့် English စာ နှစ်မျိုးလုံးကို ပျော်ရွှင်စွာ လေ့ကျင့်နိုင်ပါသည်။',
      en: 'Welcome to MYM-PC Typing Master! Practice both Myanmar and English typing with smooth rhythm and high accuracy.'
    },

    // Active typing session state
    targetText: '',
    typedText: '',
    startedAt: null,
    timerId: null,
    finished: false,
    totalKeystrokes: 0,
    errorKeystrokes: 0,
    streak: 0,
    maxStreak: 0,
    missedCounts: {},
    keyElements: {},
    lastEval: null,

    // Persistent progress
    progress: {
      lessonStars: {},
      bestWpm: { my: 0, en: 0 },
      history: [],
      preferences: {}
    },

    // Shared difficulty across arcade games
    arcadeDiff: 'easy', // 'easy' | 'medium' | 'hard'

    // Sub-game 1: Sentence Speed Race
    race: {
      sentence: '',
      typed: '',
      startedAt: null,
      finished: false,
      totalKeys: 0,
      errorKeys: 0,
      botPct: 0,
      botFinished: false,
      rafId: null,
      lastFrame: 0
    },

    // Sub-game 2: Word Rain
    rain: {
      running: false,
      score: 0,
      combo: 0,
      hearts: 5,
      words: [],
      typed: '',
      lockedId: null,
      nextId: 1,
      rafId: null,
      lastFrame: 0,
      spawnTimer: 0
    },

    // Sub-game 3: Balloon Pop
    balloon: {
      running: false,
      score: 0,
      combo: 0,
      hearts: 5,
      items: [],
      typed: '',
      lockedId: null,
      nextId: 1,
      rafId: null,
      lastFrame: 0,
      spawnTimer: 0
    }
  };

  // ===================== DOM REFERENCES =====================
  const $ = (id) => document.getElementById(id);
  const els = {
    btnLangMy: $('btnLangMy'),
    btnLangEn: $('btnLangEn'),
    btnInputMode: $('btnInputMode'),
    inputModeLabel: $('inputModeLabel'),
    btnSound: $('btnSound'),
    btnFingers: $('btnFingers'),
    btnStats: $('btnStats'),
    lessonSidebar: $('lessonSidebar'),
    sidebarTitle: $('sidebarTitle'),
    sidebarProgressText: $('sidebarProgressText'),
    totalStarsBadge: $('totalStarsBadge'),
    lessonList: $('lessonList'),
    typingStage: $('typingStage'),
    gameStage: $('gameStage'),
    activeBadge: $('activeBadge'),
    activeTitle: $('activeTitle'),
    activeSubtitle: $('activeSubtitle'),
    timedOptions: $('timedOptions'),
    customOptions: $('customOptions'),
    customEditorPanel: $('customEditorPanel'),
    customTextarea: $('customTextarea'),
    btnEditCustom: $('btnEditCustom'),
    btnStartCustom: $('btnStartCustom'),
    btnSampleMy: $('btnSampleMy'),
    btnSampleEn: $('btnSampleEn'),
    btnNewPassage: $('btnNewPassage'),
    metricWpm: $('metricWpm'),
    metricAcc: $('metricAcc'),
    metricStreak: $('metricStreak'),
    metricTime: $('metricTime'),
    btnRestart: $('btnRestart'),
    progressFill: $('progressFill'),
    typingCard: $('typingCard'),
    hiddenInput: $('hiddenInput'),
    typingText: $('typingText'),
    guideHandDot: $('guideHandDot'),
    guideFingerText: $('guideFingerText'),
    guideKeyCombo: $('guideKeyCombo'),
    guideTargetChar: $('guideTargetChar'),
    syllableBreakdown: $('syllableBreakdown'),
    breakdownSteps: $('breakdownSteps'),
    keyboardContainer: $('keyboardContainer'),
    handDiagram: $('handDiagram'),
    imeTip: $('imeTip'),

    // Hand Guide Modal
    handGuideModal: $('handGuideModal'),
    btnCloseHandGuide: $('btnCloseHandGuide'),
    btnCloseHandGuideOk: $('btnCloseHandGuideOk'),
    chkFingerColors: $('chkFingerColors'),

    // Arcade Controls
    arcadeStatsBar: $('arcadeStatsBar'),
    btnGameStart: $('btnGameStart'),
    gameScore: $('gameScore'),
    gameCombo: $('gameCombo'),
    gameHearts: $('gameHearts'),

    // Sub-game 1: Race
    racePanel: $('racePanel'),
    raceHeading: $('raceHeading'),
    raceSubheading: $('raceSubheading'),
    raceUserWpm: $('raceUserWpm'),
    raceUserAcc: $('raceUserAcc'),
    raceBotTarget: $('raceBotTarget'),
    racePlayerTrail: $('racePlayerTrail'),
    racePlayerCar: $('racePlayerCar'),
    raceBotTrail: $('raceBotTrail'),
    raceBotCar: $('raceBotCar'),
    raceTypingCard: $('raceTypingCard'),
    raceTypingText: $('raceTypingText'),
    raceHandDot: $('raceHandDot'),
    raceFingerText: $('raceFingerText'),
    raceKeyCombo: $('raceKeyCombo'),
    raceTargetChar: $('raceTargetChar'),
    raceBanner: $('raceBanner'),
    raceBannerTitle: $('raceBannerTitle'),
    raceBannerMeta: $('raceBannerMeta'),
    btnRaceRetry: $('btnRaceRetry'),
    btnRaceNext: $('btnRaceNext'),
    btnRaceNewSentence: $('btnRaceNewSentence'),

    // Sub-game 2: Rain
    rainPanel: $('rainPanel'),
    gameArena: $('gameArena'),
    gameOverlay: $('gameOverlay'),
    gameOverlayTitle: $('gameOverlayTitle'),
    gameOverlayDesc: $('gameOverlayDesc'),
    btnGameOverlayStart: $('btnGameOverlayStart'),
    gameLangTag: $('gameLangTag'),
    gameTypedDisplay: $('gameTypedDisplay'),
    gameNextHint: $('gameNextHint'),

    // Sub-game 3: Balloon Pop
    balloonPanel: $('balloonPanel'),
    balloonArena: $('balloonArena'),
    balloonOverlay: $('balloonOverlay'),
    balloonOverlayTitle: $('balloonOverlayTitle'),
    balloonOverlayDesc: $('balloonOverlayDesc'),
    btnBalloonOverlayStart: $('btnBalloonOverlayStart'),
    balloonLangTag: $('balloonLangTag'),
    balloonTypedDisplay: $('balloonTypedDisplay'),
    balloonNextHint: $('balloonNextHint'),

    // Modals
    resultModal: $('resultModal'),
    resultStars: $('resultStars'),
    resultTitle: $('resultTitle'),
    resultSubtitle: $('resultSubtitle'),
    resWpm: $('resWpm'),
    resAcc: $('resAcc'),
    resCpm: $('resCpm'),
    resTime: $('resTime'),
    weakKeysBox: $('weakKeysBox'),
    weakChips: $('weakChips'),
    btnModalRetry: $('btnModalRetry'),
    btnModalNext: $('btnModalNext'),
    statsModal: $('statsModal'),
    btnCloseStats: $('btnCloseStats'),
    statBestMy: $('statBestMy'),
    statBestEn: $('statBestEn'),
    statTotalSessions: $('statTotalSessions'),
    statAvgAcc: $('statAvgAcc'),
    wpmChart: $('wpmChart'),
    historyList: $('historyList')
  };

  // ===================== PERSISTENCE =====================
  async function loadProgress() {
    let loaded = null;
    try {
      const res = await fetch('/api/progress');
      if (res.ok) loaded = await res.json();
    } catch (_) {}
    if (!loaded) {
      try {
        const raw = localStorage.getItem('mym_typing_progress_v1');
        if (raw) loaded = JSON.parse(raw);
      } catch (_) {}
    }
    if (loaded) {
      state.progress = {
        lessonStars: loaded.lessonStars || {},
        bestWpm: loaded.bestWpm || { my: 0, en: 0 },
        history: Array.isArray(loaded.history) ? loaded.history : [],
        preferences: loaded.preferences || {}
      };
      const p = state.progress.preferences;
      if (p.theme) setTheme(p.theme, false);
      if (p.sound === 'off') setSound(false, false);
      if (p.fingers === 'off') setShowFingers(false, false);
      if (p.inputMode === 'os') setInputMode('os', false);
      if (p.language === 'en') state.lang = 'en';
    }
  }

  function saveProgress() {
    state.progress.preferences = {
      theme: state.theme,
      sound: state.soundOn ? 'on' : 'off',
      fingers: state.showFingers ? 'on' : 'off',
      inputMode: state.inputMode,
      language: state.lang
    };
    try {
      localStorage.setItem('mym_typing_progress_v1', JSON.stringify(state.progress));
    } catch (_) {}
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.progress)
    }).catch(() => {});
  }

  // ===================== KEYBOARD RENDERER =====================
  function buildKeyboard() {
    els.keyboardContainer.innerHTML = '';
    els.keyboardContainer.classList.toggle('en-mode', state.lang === 'en');
    els.keyboardContainer.classList.toggle('show-fingers', state.showFingers);
    state.keyElements = {};

    Engine.KEYBOARD_ROWS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'kb-row';

      row.forEach((k) => {
        const keyEl = document.createElement('button');
        keyEl.type = 'button';
        keyEl.className = 'keycap';
        keyEl.dataset.code = k.code;
        keyEl.dataset.finger = k.finger;
        if (k.wide) keyEl.classList.add(k.wide);
        if (k.special) keyEl.classList.add('special');
        if (k.bump) keyEl.classList.add('bump');

        if (k.special) {
          const mainLabel = state.lang === 'my' ? k.my : k.en;
          keyEl.innerHTML = `<span class="k-main">${escapeHtml(mainLabel)}</span>`;
        } else if (state.lang === 'my') {
          const mainGlyph = Engine.formatKeyLabel(k.my);
          const shiftGlyph = k.myShift && k.myShift !== k.my ? Engine.formatKeyLabel(k.myShift) : '';
          keyEl.innerHTML =
            `<span class="k-en-hint">${escapeHtml(k.en.toUpperCase())}</span>` +
            `<span class="k-shift">${escapeHtml(shiftGlyph)}</span>` +
            `<span class="k-main">${escapeHtml(mainGlyph)}</span>`;
        } else {
          const shiftLabel = /^[a-z]$/.test(k.en) ? '' : k.enShift;
          const mainLabel = /^[a-z]$/.test(k.en) ? k.en.toUpperCase() : k.en;
          keyEl.innerHTML =
            (shiftLabel ? `<span class="k-shift">${escapeHtml(shiftLabel)}</span>` : '') +
            `<span class="k-main">${escapeHtml(mainLabel)}</span>`;
        }

        keyEl.addEventListener('mousedown', (e) => {
          e.preventDefault();
          focusTypingArea();
          const useShift = e.shiftKey || (state.lastEval && state.lastEval.nextHint && state.lastEval.nextHint.code === k.code && state.lastEval.nextHint.shift);
          handleKeystrokeOnTypingStage(k.code, !!useShift, null);
        });

        rowEl.appendChild(keyEl);
        state.keyElements[k.code] = keyEl;
      });

      els.keyboardContainer.appendChild(rowEl);
    });

    updateTargetHighlight();
  }

  function flashPhysicalKey(code, isWrong) {
    const el = state.keyElements[code];
    if (!el) return;
    el.classList.add(isWrong ? 'wrong-flash' : 'pressed');
    clearTimeout(el._flashTimer);
    el._flashTimer = setTimeout(() => {
      el.classList.remove('pressed', 'wrong-flash');
    }, 150);
  }

  function fingerColorVarFor(finger) {
    return {
      L5: 'var(--f-l5)', L4: 'var(--f-l4)', L3: 'var(--f-l3)', L2: 'var(--f-l2)',
      R2: 'var(--f-r2)', R3: 'var(--f-r3)', R4: 'var(--f-r4)', R5: 'var(--f-r5)',
      THUMB: 'var(--f-thumb)'
    }[finger] || 'var(--accent)';
  }

  function updateTargetHighlight() {
    Object.values(state.keyElements).forEach((el) => {
      el.classList.remove('target', 'target-shift');
    });
    els.handDiagram.querySelectorAll('.f-dot').forEach((d) => d.classList.remove('active'));

    const hint = state.lastEval ? state.lastEval.nextHint : null;
    if (!hint || state.finished) {
      els.guideFingerText.textContent = state.lang === 'my' ? 'ပြီးမြောက်ပါပြီ!' : 'Completed!';
      els.guideKeyCombo.textContent = '✓';
      els.guideTargetChar.textContent = '';
      return;
    }

    const keyEl = state.keyElements[hint.code];
    if (keyEl) keyEl.classList.add('target');
    if (hint.shift && hint.shiftCode && state.keyElements[hint.shiftCode]) {
      state.keyElements[hint.shiftCode].classList.add('target-shift');
    }

    els.handDiagram.querySelectorAll(`.f-dot[data-f="${hint.finger}"]`).forEach((d) => {
      d.classList.add('active');
    });

    els.guideFingerText.textContent = `${hint.fingerNameMy} • ${hint.fingerNameEn}`;
    els.guideKeyCombo.textContent = hint.shift ? `Shift + ${hint.englishKey}` : hint.englishKey;
    els.guideTargetChar.textContent = hint.displayChar;
    els.guideHandDot.style.background = fingerColorVarFor(hint.finger);
  }

  // ===================== LESSONS SIDEBAR =====================
  function renderLessonSidebar() {
    const list = Curriculum.LESSONS[state.lang];
    els.sidebarTitle.textContent = state.lang === 'my' ? 'မြန်မာစာ သင်ခန်းစာများ' : 'English Lessons';

    let completedCount = 0;
    let totalStars = 0;
    list.forEach((l) => {
      const s = state.progress.lessonStars[l.id] || 0;
      if (s > 0) completedCount++;
      totalStars += s;
    });

    els.sidebarProgressText.textContent = `${completedCount} / ${list.length} ${state.lang === 'my' ? 'ပြီးမြောက်' : 'completed'}`;
    els.totalStarsBadge.textContent = `★ ${totalStars}`;

    els.lessonList.innerHTML = '';
    list.forEach((lesson, idx) => {
      const stars = state.progress.lessonStars[lesson.id] || 0;
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'lesson-item' + (idx === state.lessonIndex[state.lang] ? ' active' : '');
      item.innerHTML = `
        <div class="lesson-item-top">
          <span class="lesson-num">${escapeHtml(lesson.badge)}</span>
          <span class="lesson-stars">${renderStarsHtml(stars)}</span>
        </div>
        <div class="lesson-item-title">${escapeHtml(lesson.title)}</div>
        <div class="lesson-item-sub">${escapeHtml(lesson.subtitle)}</div>
      `;
      item.addEventListener('click', () => {
        state.lessonIndex[state.lang] = idx;
        loadCurrentModeContent();
        renderLessonSidebar();
        focusTypingArea();
      });
      els.lessonList.appendChild(item);
    });
  }

  function renderStarsHtml(count) {
    let out = '';
    for (let i = 1; i <= 3; i++) {
      out += i <= count ? '★' : '<span class="dim">★</span>';
    }
    return out;
  }

  // ===================== SESSION MANAGEMENT =====================
  function loadCurrentModeContent() {
    stopTimer();
    stopAllGames();

    const isGame = state.mode === 'game';
    els.typingStage.classList.toggle('hidden', isGame);
    els.gameStage.classList.toggle('hidden', !isGame);
    els.lessonSidebar.classList.toggle('hidden', state.mode !== 'lesson');

    els.timedOptions.classList.toggle('hidden', state.mode !== 'timed');
    els.customOptions.classList.toggle('hidden', state.mode !== 'custom');
    els.customEditorPanel.classList.add('hidden');

    els.btnInputMode.classList.toggle('hidden', state.lang !== 'my');
    updateImeTip();

    if (isGame) {
      activateSubGame(state.activeGame);
      return;
    }

    if (state.mode === 'lesson') {
      const lesson = Curriculum.LESSONS[state.lang][state.lessonIndex[state.lang]];
      els.activeBadge.textContent = lesson.badge;
      els.activeTitle.textContent = lesson.title;
      els.activeSubtitle.textContent = lesson.subtitle;
      startSessionWithText(lesson.text);
    } else if (state.mode === 'timed') {
      els.activeBadge.textContent = `${state.timedDuration}s`;
      els.activeTitle.textContent = state.lang === 'my' ? 'အချိန်သတ်မှတ် အမြန်နှုန်းစမ်းသပ်မှု' : 'Timed Speed Test';
      els.activeSubtitle.textContent = state.lang === 'my'
        ? 'စာရိုက်စတင်သည်နှင့် အချိန်စမှတ်ပါမည်'
        : 'Timer begins automatically on your first keystroke';
      startSessionWithText(Curriculum.generateTimedPassage(state.lang, 8));
    } else if (state.mode === 'custom') {
      els.activeBadge.textContent = state.lang === 'my' ? 'စိတ်ကြိုက်' : 'Custom';
      els.activeTitle.textContent = state.lang === 'my' ? 'စိတ်ကြိုက် စာသား လေ့ကျင့်ခန်း' : 'Custom Text Practice';
      els.activeSubtitle.textContent = state.lang === 'my'
        ? 'မိမိကြိုက်နှစ်သက်ရာ စာသားဖြင့် လေ့ကျင့်ပါ'
        : 'Practice with any custom paragraph you choose';
      els.customTextarea.value = state.customText[state.lang];
      startSessionWithText(state.customText[state.lang]);
    }
  }

  function startSessionWithText(text) {
    stopTimer();
    state.targetText = (text || '').trim().replace(/\s+/g, ' ');
    state.typedText = '';
    state.startedAt = null;
    state.finished = false;
    state.totalKeystrokes = 0;
    state.errorKeystrokes = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.missedCounts = {};
    els.hiddenInput.value = '';
    els.typingText.className = 'typing-text ' + (state.lang === 'my' ? 'lang-my' : 'lang-en');

    els.metricWpm.textContent = '0';
    els.metricAcc.textContent = '100%';
    els.metricStreak.textContent = '0';
    els.metricTime.textContent = state.mode === 'timed' ? formatTime(state.timedDuration) : '0:00';
    els.progressFill.style.width = '0%';
    closeModals();

    renderTypingView();
    focusTypingArea();
  }

  function renderTypingView() {
    const ev = Engine.evaluateTyping(state.targetText, state.typedText, state.lang);
    state.lastEval = ev;

    renderClustersToContainer(els.typingText, ev);

    const pct = ev.clusters.length > 0 ? Math.round((ev.completedClusters / ev.clusters.length) * 100) : 0;
    if (state.mode !== 'timed') {
      els.progressFill.style.width = `${pct}%`;
    }

    renderSyllableBreakdown(ev);
    updateTargetHighlight();
    updateLiveMetrics();

    if (ev.isComplete && !state.finished) {
      if (state.mode === 'timed') {
        state.targetText = state.targetText + ' ' + Curriculum.generateTimedPassage(state.lang, 5);
        renderTypingView();
      } else {
        finishSession();
      }
    }
  }

  function renderClustersToContainer(container, ev) {
    const frag = document.createDocumentFragment();
    let activeSpan = null;
    ev.clusters.forEach((cluster, idx) => {
      const span = document.createElement('span');
      const st = ev.statuses[idx] || 'pending';
      span.className = 'ch ' + st + (cluster === ' ' ? ' space-ch' : '');
      span.textContent = cluster;
      if (idx === ev.activeClusterIndex) activeSpan = span;
      frag.appendChild(span);
    });
    container.innerHTML = '';
    container.appendChild(frag);

    if (activeSpan) {
      const offsetTop = activeSpan.offsetTop;
      const viewTop = container.scrollTop;
      const viewHeight = container.clientHeight;
      if (offsetTop > viewTop + viewHeight - 70 || offsetTop < viewTop + 10) {
        container.scrollTo({ top: Math.max(0, offsetTop - 48), behavior: 'smooth' });
      }
    }
  }

  function renderSyllableBreakdown(ev) {
    if (state.lang !== 'my' || ev.isComplete || ev.activeClusterIndex >= ev.clusters.length) {
      els.syllableBreakdown.classList.add('hidden');
      return;
    }

    const cluster = ev.clusters[ev.activeClusterIndex];
    if (!cluster || cluster === ' ') {
      els.syllableBreakdown.classList.add('hidden');
      return;
    }

    const seq = Engine.myanmarClusterToKeyChars(cluster);
    if (seq.length <= 1) {
      els.syllableBreakdown.classList.add('hidden');
      return;
    }

    els.syllableBreakdown.classList.remove('hidden');
    const nextCode = ev.nextHint ? ev.nextHint.code : null;
    const nextShift = ev.nextHint ? ev.nextHint.shift : false;

    let highlightedOne = false;
    els.breakdownSteps.innerHTML = seq.map((ch) => {
      const m = Engine.CHAR_TO_MY_KEY[ch];
      const keyLabel = m ? (m.shift ? `⇧${m.key.enShift}` : m.key.en) : '?';
      const isCurrent = !highlightedOne && m && m.code === nextCode && m.shift === nextShift;
      if (isCurrent) highlightedOne = true;
      return `<span class="b-step${isCurrent ? ' current' : ''}">${escapeHtml(Engine.formatKeyLabel(ch))}<span class="b-k">${escapeHtml(keyLabel)}</span></span>`;
    }).join('');
  }

  // ===================== METRICS & TIMER =====================
  function ensureTimerStarted() {
    if (state.startedAt !== null) return;
    state.startedAt = Date.now();
    state.timerId = setInterval(() => {
      updateLiveMetrics();
      if (state.mode === 'timed') {
        const elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
        const left = Math.max(0, state.timedDuration - elapsed);
        els.metricTime.textContent = formatTime(left);
        els.progressFill.style.width = `${Math.min(100, (elapsed / state.timedDuration) * 100)}%`;
        if (left <= 0 && !state.finished) {
          finishSession();
        }
      }
    }, 250);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function computeMetrics() {
    const elapsedSec = state.startedAt ? Math.max(1, (Date.now() - state.startedAt) / 1000) : 0;
    const minutes = elapsedSec / 60;
    const correctChars = Math.max(0, state.totalKeystrokes - state.errorKeystrokes);
    const cpm = minutes > 0 ? Math.round(correctChars / minutes) : 0;
    const wpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;
    const accuracy = state.totalKeystrokes > 0
      ? Math.max(0, Math.min(100, Math.round((correctChars / state.totalKeystrokes) * 100)))
      : 100;
    return { wpm, cpm, accuracy, elapsedSec: Math.round(elapsedSec) };
  }

  function updateLiveMetrics() {
    const m = computeMetrics();
    els.metricWpm.textContent = String(m.wpm);
    els.metricAcc.textContent = `${m.accuracy}%`;
    els.metricStreak.textContent = String(state.streak);
    if (state.mode !== 'timed') {
      els.metricTime.textContent = formatTime(m.elapsedSec);
    }
  }

  function recordHistory(entry) {
    if (entry.wpm > (state.progress.bestWpm[entry.language] || 0)) {
      state.progress.bestWpm[entry.language] = entry.wpm;
    }
    state.progress.history.push(entry);
    saveProgress();
  }

  function finishSession() {
    state.finished = true;
    stopTimer();
    sound.playSuccess();

    const m = computeMetrics();
    const duration = state.mode === 'timed' ? state.timedDuration : Math.max(1, m.elapsedSec);

    let stars = 1;
    if (m.accuracy >= 95 && m.wpm >= 18) stars = 3;
    else if (m.accuracy >= 88 && m.wpm >= 10) stars = 2;

    let title = els.activeTitle.textContent;
    if (state.mode === 'lesson') {
      const lesson = Curriculum.LESSONS[state.lang][state.lessonIndex[state.lang]];
      const prev = state.progress.lessonStars[lesson.id] || 0;
      if (stars > prev) state.progress.lessonStars[lesson.id] = stars;
      title = lesson.title;
      renderLessonSidebar();
    }

    recordHistory({
      id: `${Date.now()}`,
      timestamp: Date.now(),
      language: state.lang,
      mode: state.mode,
      title,
      wpm: m.wpm,
      cpm: m.cpm,
      accuracy: m.accuracy,
      duration,
      stars
    });

    els.resultStars.innerHTML = renderStarsHtml(stars);
    els.resultTitle.textContent = stars === 3
      ? (state.lang === 'my' ? 'အထူးကောင်းမွန်ပါသည်!' : 'Outstanding Performance!')
      : stars === 2
        ? (state.lang === 'my' ? 'အလွန်ကောင်းပါသည်!' : 'Great Progress!')
        : (state.lang === 'my' ? 'ဆက်လက်ကြိုးစားပါ!' : 'Keep Practicing!');
    els.resultSubtitle.textContent = title;
    els.resWpm.textContent = String(m.wpm);
    els.resAcc.textContent = `${m.accuracy}%`;
    els.resCpm.textContent = String(m.cpm);
    els.resTime.textContent = `${duration}s`;

    const weakEntries = Object.entries(state.missedCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    if (weakEntries.length > 0) {
      els.weakKeysBox.classList.remove('hidden');
      els.weakChips.innerHTML = weakEntries
        .map(([ch, cnt]) => `<span class="weak-chip">${escapeHtml(Engine.formatKeyLabel(ch))} ×${cnt}</span>`)
        .join('');
    } else {
      els.weakKeysBox.classList.add('hidden');
    }

    const hasNextLesson = state.mode === 'lesson' && state.lessonIndex[state.lang] < Curriculum.LESSONS[state.lang].length - 1;
    els.btnModalNext.textContent = hasNextLesson
      ? (state.lang === 'my' ? 'နောက်သင်ခန်းစာ →' : 'Next Lesson →')
      : (state.lang === 'my' ? 'စာသားအသစ် →' : 'New Practice →');

    els.resultModal.classList.remove('hidden');
  }

  // ===================== TYPING INPUT HANDLER =====================
  function applyBufferKey(currentBuf, code, shiftKey, rawKey) {
    if (code === 'Backspace') {
      return state.lang === 'my'
        ? Engine.applyMyanmar3Backspace(currentBuf)
        : currentBuf.slice(0, -1);
    }
    if (state.lang === 'my') {
      return Engine.applyMyanmar3Key(currentBuf, code, shiftKey);
    }
    const keyObj = Engine.CODE_MAP[code];
    if (!keyObj || (keyObj.special && code !== 'Space')) {
      if (rawKey && rawKey.length === 1) return currentBuf + rawKey;
      return null;
    }
    const ch = code === 'Space' ? ' ' : (shiftKey ? keyObj.enShift : keyObj.en);
    return currentBuf + ch;
  }

  function handleKeystrokeOnTypingStage(code, shiftKey, rawKey) {
    if (state.finished) return;
    if (code === 'Escape') {
      loadCurrentModeContent();
      return;
    }
    if (code === 'Backspace') {
      flashPhysicalKey('Backspace', false);
      if (state.typedText.length > 0) {
        state.typedText = applyBufferKey(state.typedText, 'Backspace', false, null);
        sound.playKey();
        renderTypingView();
      }
      return;
    }
    if (['ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight', 'CapsLock', 'Tab', 'Enter'].includes(code)) {
      if (code === 'ShiftLeft' || code === 'ShiftRight') flashPhysicalKey(code, false);
      return;
    }

    const prevHint = state.lastEval ? state.lastEval.nextHint : null;
    const nextBuf = applyBufferKey(state.typedText, code, shiftKey, rawKey);
    if (nextBuf === null) return;

    ensureTimerStarted();
    state.totalKeystrokes++;

    const testEval = Engine.evaluateTyping(state.targetText, nextBuf, state.lang);
    state.typedText = nextBuf;

    if (testEval.hasError) {
      state.errorKeystrokes++;
      state.streak = 0;
      if (prevHint && prevHint.displayChar && prevHint.code !== 'Backspace') {
        const key = prevHint.displayChar;
        state.missedCounts[key] = (state.missedCounts[key] || 0) + 1;
      }
      sound.playError();
      flashPhysicalKey(code, true);
      els.typingCard.classList.remove('shake');
      void els.typingCard.offsetWidth;
      els.typingCard.classList.add('shake');
    } else {
      state.streak++;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      sound.playKey();
      flashPhysicalKey(code, false);
    }

    renderTypingView();
  }

  // ===================== 3-GAME ARCADE CONTROLLER =====================
  function stopAllGames() {
    stopRaceLoop();
    stopRainGame();
    stopBalloonGame();
  }

  function activateSubGame(gameId) {
    stopAllGames();
    state.activeGame = gameId;

    document.querySelectorAll('.arcade-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.game === gameId);
    });

    els.racePanel.classList.toggle('hidden', gameId !== 'race');
    els.rainPanel.classList.toggle('hidden', gameId !== 'rain');
    els.balloonPanel.classList.toggle('hidden', gameId !== 'balloon');

    // Race has its own WPM/Bot header bar; Rain & Balloon use Score/Combo/Hearts
    els.arcadeStatsBar.classList.toggle('hidden', gameId === 'race');

    const tagText = state.lang === 'my'
      ? (state.inputMode === 'builtin' ? 'မြန်မာ (Built-in MM3)' : 'မြန်မာ (OS IME)')
      : 'English (QWERTY)';
    els.gameLangTag.textContent = tagText;
    els.balloonLangTag.textContent = tagText;

    if (gameId === 'race') {
      els.btnGameStart.textContent = state.lang === 'my' ? 'ပြိုင်ပွဲ ပြန်စ ↻' : 'Restart Race ↻';
      initRaceRound(false);
    } else if (gameId === 'rain') {
      resetRainUI();
    } else if (gameId === 'balloon') {
      resetBalloonUI();
    }
  }

  // ---------- SUB-GAME 1: SENTENCE SPEED RACE ----------
  function getBotTargetWpm() {
    return state.arcadeDiff === 'easy' ? 20 : state.arcadeDiff === 'medium' ? 35 : 55;
  }

  function initRaceRound(keepSentence) {
    stopRaceLoop();
    const r = state.race;
    if (!keepSentence || !r.sentence) {
      r.sentence = Curriculum.pickRaceSentence(state.lang, r.sentence);
    }
    r.typed = '';
    r.startedAt = null;
    r.finished = false;
    r.totalKeys = 0;
    r.errorKeys = 0;
    r.botPct = 0;
    r.botFinished = false;
    els.hiddenInput.value = '';

    els.raceBotTarget.textContent = String(getBotTargetWpm());
    els.raceUserWpm.textContent = '0';
    els.raceUserAcc.textContent = '100%';
    els.racePlayerCar.style.left = '2%';
    els.racePlayerTrail.style.width = '2%';
    els.raceBotCar.style.left = '2%';
    els.raceBotTrail.style.width = '2%';
    els.raceBanner.classList.add('hidden');
    els.raceTypingText.className = 'typing-text ' + (state.lang === 'my' ? 'lang-my' : 'lang-en');

    renderRaceView();
    if (state.lang === 'my' && state.inputMode === 'os') {
      els.hiddenInput.focus();
    }
  }

  function startRaceLoop() {
    if (state.race.rafId) return;
    state.race.lastFrame = performance.now();
    state.race.rafId = requestAnimationFrame(raceLoop);
  }

  function stopRaceLoop() {
    if (state.race.rafId) {
      cancelAnimationFrame(state.race.rafId);
      state.race.rafId = null;
    }
  }

  function raceLoop(now) {
    const r = state.race;
    if (!r.startedAt || r.finished) return;
    const dt = Math.min(0.1, (now - r.lastFrame) / 1000);
    r.lastFrame = now;

    // Bot advances steadily based on bot WPM (5 chars = 1 word)
    const totalChars = Math.max(20, r.sentence.length);
    const botCharsPerSec = (getBotTargetWpm() * 5) / 60;
    r.botPct = Math.min(100, r.botPct + (botCharsPerSec * dt / totalChars) * 100);

    const botVisual = 2 + (r.botPct * 0.89);
    els.raceBotCar.style.left = `${botVisual}%`;
    els.raceBotTrail.style.width = `${botVisual + 4}%`;

    // Live user WPM update
    const elapsedMin = Math.max(1 / 60, (Date.now() - r.startedAt) / 60000);
    const correctKeys = Math.max(0, r.totalKeys - r.errorKeys);
    els.raceUserWpm.textContent = String(Math.round((correctKeys / 5) / elapsedMin));

    if (r.botPct >= 100 && !r.botFinished) {
      r.botFinished = true;
    }

    r.rafId = requestAnimationFrame(raceLoop);
  }

  function handleRaceKey(code, shiftKey, rawKey) {
    const r = state.race;
    if (r.finished) {
      if (code === 'Enter') initRaceRound(false);
      return;
    }
    if (code === 'Escape') {
      initRaceRound(true);
      return;
    }
    if (code === 'Backspace') {
      if (r.typed.length > 0) {
        r.typed = applyBufferKey(r.typed, 'Backspace', false, null);
        sound.playKey();
        renderRaceView();
      }
      return;
    }
    if (['ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight', 'CapsLock', 'Tab', 'Enter'].includes(code)) {
      return;
    }

    const nextBuf = applyBufferKey(r.typed, code, shiftKey, rawKey);
    if (nextBuf === null) return;

    if (!r.startedAt) {
      r.startedAt = Date.now();
      startRaceLoop();
    }

    r.totalKeys++;
    const ev = Engine.evaluateTyping(r.sentence, nextBuf, state.lang);
    r.typed = nextBuf;

    if (ev.hasError) {
      r.errorKeys++;
      sound.playError();
      els.raceTypingCard.classList.remove('shake');
      void els.raceTypingCard.offsetWidth;
      els.raceTypingCard.classList.add('shake');
    } else {
      sound.playKey();
    }

    renderRaceView();
  }

  function renderRaceView() {
    const r = state.race;
    const ev = Engine.evaluateTyping(r.sentence, r.typed, state.lang);
    renderClustersToContainer(els.raceTypingText, ev);

    const pct = ev.clusters.length > 0 ? (ev.completedClusters / ev.clusters.length) * 100 : 0;
    const visual = 2 + (pct * 0.89);
    els.racePlayerCar.style.left = `${visual}%`;
    els.racePlayerTrail.style.width = `${visual + 4}%`;

    const correctKeys = Math.max(0, r.totalKeys - r.errorKeys);
    const acc = r.totalKeys > 0 ? Math.round((correctKeys / r.totalKeys) * 100) : 100;
    els.raceUserAcc.textContent = `${acc}%`;

    if (ev.nextHint && !ev.isComplete) {
      els.raceFingerText.textContent = `${ev.nextHint.fingerNameMy} • ${ev.nextHint.fingerNameEn}`;
      els.raceKeyCombo.textContent = ev.nextHint.shift ? `Shift + ${ev.nextHint.englishKey}` : ev.nextHint.englishKey;
      els.raceTargetChar.textContent = ev.nextHint.displayChar;
      els.raceHandDot.style.background = fingerColorVarFor(ev.nextHint.finger);
    }

    if (ev.isComplete && !r.finished) {
      r.finished = true;
      stopRaceLoop();
      sound.playSuccess();

      const elapsedSec = r.startedAt ? Math.max(1, (Date.now() - r.startedAt) / 1000) : 1;
      const wpm = Math.round((correctKeys / 5) / (elapsedSec / 60));
      const cpm = Math.round(correctKeys / (elapsedSec / 60));
      els.raceUserWpm.textContent = String(wpm);

      const playerWon = !r.botFinished;
      els.raceBannerTitle.textContent = playerWon
        ? (state.lang === 'my' ? '🏆 ပထမဆု ရရှိပါပြီ! (You Won!)' : '🏆 1st Place! You Beat the Bot!')
        : (state.lang === 'my' ? '🏁 ပန်းဝင်ပါပြီ! (Bot က အနည်းငယ် စောသွားသည်)' : '🏁 Finished! Beat the Bot Next Round!');
      els.raceBannerMeta.textContent = `${wpm} WPM • ${acc}% Accuracy • ${Math.round(elapsedSec)}s`;
      els.raceBanner.classList.remove('hidden');

      recordHistory({
        id: `${Date.now()}`,
        timestamp: Date.now(),
        language: state.lang,
        mode: 'game',
        title: state.lang === 'my' ? 'စာကြောင်း ပြိုင်ကား ဂိမ်း' : 'Sentence Speed Race',
        wpm,
        cpm,
        accuracy: acc,
        duration: Math.round(elapsedSec),
        stars: playerWon && acc >= 92 ? 3 : playerWon ? 2 : 1
      });
    }
  }

  // ---------- SUB-GAME 2: WORD RAIN ----------
  function resetRainUI() {
    stopRainGame();
    const g = state.rain;
    g.score = 0;
    g.combo = 0;
    g.hearts = 5;
    g.words = [];
    g.typed = '';
    g.lockedId = null;
    syncArcadeScoreHud(0, 0, 5);
    els.gameArena.querySelectorAll('.rain-word, .rain-pop').forEach((n) => n.remove());
    els.gameOverlay.classList.remove('hidden');
    els.gameOverlayTitle.textContent = state.lang === 'my' ? '🌧️ စာလုံးမိုး လက်ကွက်ဂိမ်း' : '🌧️ Word Rain Typing Game';
    els.gameOverlayDesc.textContent = state.lang === 'my'
      ? 'မြန်မာစာလုံးများ အပေါ်မှ ကျဆင်းလာပါမည်။ မြေပြင်မထိခင် အမြန်ရိုက်နှိပ်ပြီး ရမှတ်များ စုဆောင်းပါ!'
      : 'Words float down from the sky. Type them cleanly before they reach the bottom to build combos!';
    renderRainInput();
  }

  function startRainGame() {
    resetRainUI();
    els.gameOverlay.classList.add('hidden');
    els.btnGameStart.textContent = state.lang === 'my' ? 'ပြန်စမည် ↻' : 'Restart ↻';
    const g = state.rain;
    g.running = true;
    g.lastFrame = performance.now();
    g.spawnTimer = 0.2;
    els.hiddenInput.value = '';
    if (state.lang === 'my' && state.inputMode === 'os') els.hiddenInput.focus();
    spawnRainWord();
    g.rafId = requestAnimationFrame(rainLoop);
  }

  function stopRainGame() {
    state.rain.running = false;
    if (state.activeGame === 'rain') {
      els.btnGameStart.textContent = state.lang === 'my' ? 'ဂိမ်းစမည် ▶' : 'Start ▶';
    }
    if (state.rain.rafId) {
      cancelAnimationFrame(state.rain.rafId);
      state.rain.rafId = null;
    }
  }

  function spawnRainWord() {
    const g = state.rain;
    const pool = Curriculum.GAME_WORDS[state.lang][state.arcadeDiff] || Curriculum.GAME_WORDS.en.easy;
    const activeTexts = new Set(g.words.map((w) => w.text));
    const candidates = pool.filter((w) => !activeTexts.has(w));
    const text = (candidates.length ? candidates : pool)[Math.floor(Math.random() * (candidates.length || pool.length))];

    const arenaWidth = Math.max(400, els.gameArena.clientWidth);
    const x = 90 + Math.random() * (arenaWidth - 180);
    const baseSpeed = state.arcadeDiff === 'easy' ? 32 : state.arcadeDiff === 'medium' ? 48 : 66;
    const speed = baseSpeed + Math.min(35, g.score * 0.12);

    const el = document.createElement('div');
    el.className = 'rain-word';
    el.style.left = `${x}px`;
    el.style.top = '-36px';
    el.textContent = text;
    els.gameArena.appendChild(el);

    g.words.push({ id: g.nextId++, text, x, y: -36, speed, el });
  }

  function rainLoop(now) {
    const g = state.rain;
    if (!g.running) return;
    const dt = Math.min(0.08, (now - g.lastFrame) / 1000);
    g.lastFrame = now;

    const spawnInterval = state.arcadeDiff === 'easy' ? 2.5 : state.arcadeDiff === 'medium' ? 1.9 : 1.45;
    g.spawnTimer += dt;
    if (g.spawnTimer >= spawnInterval && g.words.length < 7) {
      g.spawnTimer = 0;
      spawnRainWord();
    }

    const arenaH = els.gameArena.clientHeight || 420;
    for (let i = g.words.length - 1; i >= 0; i--) {
      const w = g.words[i];
      w.y += w.speed * dt;
      w.el.style.top = `${w.y}px`;
      w.el.classList.toggle('danger', w.y > arenaH * 0.72);

      if (w.y > arenaH - 36) {
        w.el.remove();
        g.words.splice(i, 1);
        if (g.lockedId === w.id) {
          g.lockedId = null;
          g.typed = '';
          els.hiddenInput.value = '';
          renderRainInput();
        }
        g.hearts--;
        g.combo = 0;
        sound.playError();
        syncArcadeScoreHud(g.score, g.combo, g.hearts);

        if (g.hearts <= 0) {
          stopRainGame();
          els.gameOverlay.classList.remove('hidden');
          els.gameOverlayTitle.textContent = state.lang === 'my'
            ? `ဂိမ်းပြီးဆုံးပါပြီ! ရမှတ်: ${g.score}`
            : `Game Over! Score: ${g.score}`;
          els.gameOverlayDesc.textContent = state.lang === 'my'
            ? 'ထပ်မံကစားပြီး သင်၏အမြင့်ဆုံးရမှတ်ကို ချိုးဖျက်လိုက်ပါ!'
            : 'Play again to beat your high score and sharpen your reflexes!';
          return;
        }
      }
    }

    g.rafId = requestAnimationFrame(rainLoop);
  }

  function handleRainKey(code, shiftKey, rawKey) {
    const g = state.rain;
    if (!g.running) return;
    if (code === 'Escape') {
      g.typed = '';
      g.lockedId = null;
      renderRainInput();
      updateRainHighlights();
      return;
    }
    if (code === 'Backspace') {
      g.typed = applyBufferKey(g.typed, 'Backspace', false, null);
      if (!g.typed) g.lockedId = null;
      sound.playKey();
      checkRainMatch();
      renderRainInput();
      return;
    }
    if (['ShiftLeft', 'ShiftRight', 'Tab', 'Enter', 'CapsLock'].includes(code)) return;

    const nextBuf = applyBufferKey(g.typed, code, shiftKey, rawKey);
    if (nextBuf === null) return;
    g.typed = nextBuf;
    sound.playKey();
    checkRainMatch();
    renderRainInput();
  }

  function checkRainMatch() {
    const g = state.rain;
    if (!g.typed) {
      g.lockedId = null;
      updateRainHighlights();
      return;
    }

    let target = g.words.find((w) => w.id === g.lockedId);
    if (target && Engine.evaluateTyping(target.text, g.typed, state.lang).hasError) {
      target = null;
    }
    if (!target) {
      const matching = g.words
        .filter((w) => !Engine.evaluateTyping(w.text, g.typed, state.lang).hasError)
        .sort((a, b) => b.y - a.y);
      if (matching.length > 0) {
        target = matching[0];
        g.lockedId = target.id;
      } else {
        g.lockedId = null;
      }
    }

    if (target) {
      const ev = Engine.evaluateTyping(target.text, g.typed, state.lang);
      if (ev.isComplete) {
        g.combo++;
        const pts = 10 + Math.min(40, g.combo * 2);
        g.score += pts;
        syncArcadeScoreHud(g.score, g.combo, g.hearts);
        sound.playPop();

        spawnPopLabel(els.gameArena, target.x, target.y, `+${pts}`);
        target.el.remove();
        g.words = g.words.filter((w) => w.id !== target.id);
        g.typed = '';
        g.lockedId = null;
        els.hiddenInput.value = '';
      }
    }
    updateRainHighlights();
  }

  function updateRainHighlights() {
    const g = state.rain;
    let lockedHint = '';
    g.words.forEach((w) => {
      const isLocked = w.id === g.lockedId;
      w.el.classList.toggle('locked', isLocked);
      if (isLocked) {
        const ev = Engine.evaluateTyping(w.text, g.typed, state.lang);
        const doneStr = ev.clusters.slice(0, ev.completedClusters).join('');
        const restStr = ev.clusters.slice(ev.completedClusters).join('');
        w.el.innerHTML = `<span class="matched">${escapeHtml(doneStr)}</span>${escapeHtml(restStr)}`;
        if (ev.nextHint) {
          lockedHint = `Next: ${ev.nextHint.shift ? 'Shift+' : ''}${ev.nextHint.englishKey} (${ev.nextHint.displayChar})`;
        }
      } else {
        w.el.textContent = w.text;
      }
    });
    els.gameNextHint.textContent = lockedHint;
  }

  function renderRainInput() {
    const clean = state.rain.typed.replace(/\u200B/g, '');
    if (!clean) {
      els.gameTypedDisplay.innerHTML = `<span class="game-placeholder">${state.lang === 'my' ? 'စာလုံးရိုက်ထည့်ပါ... (Esc = ရှင်းမည်)' : 'Type a falling word... (Esc to clear)'}</span>`;
    } else {
      els.gameTypedDisplay.textContent = clean;
    }
  }

  // ---------- SUB-GAME 3: BALLOON POP (ပူဖောင်းဖောက် ဂိမ်း) ----------
  function resetBalloonUI() {
    stopBalloonGame();
    const b = state.balloon;
    b.score = 0;
    b.combo = 0;
    b.hearts = 5;
    b.items = [];
    b.typed = '';
    b.lockedId = null;
    syncArcadeScoreHud(0, 0, 5);
    els.balloonArena.querySelectorAll('.balloon-item, .rain-pop').forEach((n) => n.remove());
    els.balloonOverlay.classList.remove('hidden');
    els.balloonOverlayTitle.textContent = state.lang === 'my' ? '🎈 ပူဖောင်းဖောက် လက်ကွက်ဂိမ်း' : '🎈 Balloon Pop Typing Game';
    els.balloonOverlayDesc.textContent = state.lang === 'my'
      ? 'အောက်မှ တက်လာသော ရောင်စုံပူဖောင်းများထဲမှ စာလုံးများကို အပေါ်သို့ မလွတ်သွားခင် ရိုက်နှိပ်ဖောက်ခွဲပါ! (အလွယ် = တစ်လုံးချင်း ၊ အလတ်/အခက် = စကားလုံး)'
      : 'Colorful balloons float up from below! Type the letter or word inside each balloon before it escapes!';
    renderBalloonInput();
  }

  function startBalloonGame() {
    resetBalloonUI();
    els.balloonOverlay.classList.add('hidden');
    els.btnGameStart.textContent = state.lang === 'my' ? 'ပြန်စမည် ↻' : 'Restart ↻';
    const b = state.balloon;
    b.running = true;
    b.lastFrame = performance.now();
    b.spawnTimer = 0.15;
    els.hiddenInput.value = '';
    if (state.lang === 'my' && state.inputMode === 'os') els.hiddenInput.focus();
    spawnBalloon();
    b.rafId = requestAnimationFrame(balloonLoop);
  }

  function stopBalloonGame() {
    state.balloon.running = false;
    if (state.activeGame === 'balloon') {
      els.btnGameStart.textContent = state.lang === 'my' ? 'ဂိမ်းစမည် ▶' : 'Start ▶';
    }
    if (state.balloon.rafId) {
      cancelAnimationFrame(state.balloon.rafId);
      state.balloon.rafId = null;
    }
  }

  function spawnBalloon() {
    const b = state.balloon;
    const pool = Curriculum.BALLOON_POOLS[state.lang][state.arcadeDiff] || Curriculum.BALLOON_POOLS.en.easy;
    const activeTexts = new Set(b.items.map((w) => w.text));
    const candidates = pool.filter((w) => !activeTexts.has(w));
    const text = (candidates.length ? candidates : pool)[Math.floor(Math.random() * (candidates.length || pool.length))];

    const arenaW = Math.max(400, els.balloonArena.clientWidth);
    const arenaH = els.balloonArena.clientHeight || 420;
    let x = 90 + Math.random() * (arenaW - 180);
    for (let tries = 0; tries < 6; tries++) {
      const candidate = 90 + Math.random() * (arenaW - 180);
      const tooClose = b.items.some((it) => it.y > arenaH - 180 && Math.abs(it.baseX - candidate) < 115);
      if (!tooClose) {
        x = candidate;
        break;
      }
    }
    const baseSpeed = state.arcadeDiff === 'easy' ? 42 : state.arcadeDiff === 'medium' ? 54 : 66;
    const speed = baseSpeed + Math.min(35, b.score * 0.12);
    const bg = BALLOON_PALETTES[Math.floor(Math.random() * BALLOON_PALETTES.length)];

    const el = document.createElement('div');
    el.className = 'balloon-item';
    el.style.left = `${x}px`;
    el.style.top = `${arenaH + 10}px`;
    el.innerHTML = `<div class="balloon-body" style="background:${bg}">${escapeHtml(text)}</div><div class="balloon-knot"></div><div class="balloon-string"></div>`;
    els.balloonArena.appendChild(el);

    b.items.push({
      id: b.nextId++,
      text,
      x,
      baseX: x,
      y: arenaH + 10,
      speed,
      phase: Math.random() * Math.PI * 2,
      el,
      bodyEl: el.querySelector('.balloon-body')
    });
  }

  function balloonLoop(now) {
    const b = state.balloon;
    if (!b.running) return;
    const dt = Math.min(0.08, (now - b.lastFrame) / 1000);
    b.lastFrame = now;

    const spawnInterval = state.arcadeDiff === 'easy' ? 1.6 : state.arcadeDiff === 'medium' ? 1.9 : 2.1;
    b.spawnTimer += dt;
    if (b.spawnTimer >= spawnInterval && b.items.length < 7) {
      b.spawnTimer = 0;
      spawnBalloon();
    }

    for (let i = b.items.length - 1; i >= 0; i--) {
      const item = b.items[i];
      item.y -= item.speed * dt;
      item.phase += dt * 2.1;
      item.x = item.baseX + Math.sin(item.phase) * 14;
      item.el.style.top = `${item.y}px`;
      item.el.style.left = `${item.x}px`;

      if (item.y < -95) {
        // Escaped!
        item.el.remove();
        b.items.splice(i, 1);
        if (b.lockedId === item.id) {
          b.lockedId = null;
          b.typed = '';
          els.hiddenInput.value = '';
          renderBalloonInput();
        }
        b.hearts--;
        b.combo = 0;
        sound.playError();
        syncArcadeScoreHud(b.score, b.combo, b.hearts);

        if (b.hearts <= 0) {
          stopBalloonGame();
          els.balloonOverlay.classList.remove('hidden');
          els.balloonOverlayTitle.textContent = state.lang === 'my'
            ? `🎈 ဂိမ်းပြီးဆုံးပါပြီ! ရမှတ်: ${b.score}`
            : `🎈 Game Over! Score: ${b.score}`;
          els.balloonOverlayDesc.textContent = state.lang === 'my'
            ? 'ပူဖောင်းများကို ပိုမြန်မြန် ဖောက်ခွဲပြီး စံချိန်သစ်တင်လိုက်ပါ!'
            : 'Pop more balloons to set a brand new high score!';
          return;
        }
      }
    }

    b.rafId = requestAnimationFrame(balloonLoop);
  }

  function handleBalloonKey(code, shiftKey, rawKey) {
    const b = state.balloon;
    if (!b.running) return;
    if (code === 'Escape') {
      b.typed = '';
      b.lockedId = null;
      renderBalloonInput();
      updateBalloonHighlights();
      return;
    }
    if (code === 'Backspace') {
      b.typed = applyBufferKey(b.typed, 'Backspace', false, null);
      if (!b.typed) b.lockedId = null;
      sound.playKey();
      checkBalloonMatch();
      renderBalloonInput();
      return;
    }
    if (['ShiftLeft', 'ShiftRight', 'Tab', 'Enter', 'CapsLock'].includes(code)) return;

    const nextBuf = applyBufferKey(b.typed, code, shiftKey, rawKey);
    if (nextBuf === null) return;
    b.typed = nextBuf;
    sound.playKey();
    checkBalloonMatch();
    renderBalloonInput();
  }

  function checkBalloonMatch() {
    const b = state.balloon;
    if (!b.typed) {
      b.lockedId = null;
      updateBalloonHighlights();
      return;
    }

    let target = b.items.find((w) => w.id === b.lockedId);
    if (target && Engine.evaluateTyping(target.text, b.typed, state.lang).hasError) {
      target = null;
    }
    if (!target) {
      // Lock onto highest balloon (closest to escaping top!)
      const matching = b.items
        .filter((w) => !Engine.evaluateTyping(w.text, b.typed, state.lang).hasError)
        .sort((a, c) => a.y - c.y);
      if (matching.length > 0) {
        target = matching[0];
        b.lockedId = target.id;
      } else {
        b.lockedId = null;
        // For single-char easy mode, auto-clear wrong char immediately so player stays snappy!
        if (state.arcadeDiff === 'easy') {
          sound.playError();
          b.typed = '';
        }
      }
    }

    if (target) {
      const ev = Engine.evaluateTyping(target.text, b.typed, state.lang);
      if (ev.isComplete) {
        b.combo++;
        const pts = 10 + Math.min(40, b.combo * 2);
        b.score += pts;
        syncArcadeScoreHud(b.score, b.combo, b.hearts);
        sound.playPop();

        spawnPopLabel(els.balloonArena, target.x, Math.max(24, target.y), `💥 +${pts}`);
        target.el.remove();
        b.items = b.items.filter((w) => w.id !== target.id);
        b.typed = '';
        b.lockedId = null;
        els.hiddenInput.value = '';
      }
    }
    updateBalloonHighlights();
  }

  function updateBalloonHighlights() {
    const b = state.balloon;
    let lockedHint = '';
    b.items.forEach((item) => {
      const isLocked = item.id === b.lockedId;
      item.el.classList.toggle('locked', isLocked);
      if (isLocked) {
        const ev = Engine.evaluateTyping(item.text, b.typed, state.lang);
        const doneStr = ev.clusters.slice(0, ev.completedClusters).join('');
        const restStr = ev.clusters.slice(ev.completedClusters).join('');
        item.bodyEl.innerHTML = `<span class="matched">${escapeHtml(doneStr)}</span>${escapeHtml(restStr)}`;
        if (ev.nextHint) {
          lockedHint = `Next: ${ev.nextHint.shift ? 'Shift+' : ''}${ev.nextHint.englishKey} (${ev.nextHint.displayChar})`;
        }
      } else {
        item.bodyEl.textContent = item.text;
      }
    });
    els.balloonNextHint.textContent = lockedHint;
  }

  function renderBalloonInput() {
    const clean = state.balloon.typed.replace(/\u200B/g, '');
    if (!clean) {
      els.balloonTypedDisplay.innerHTML = `<span class="game-placeholder">${state.lang === 'my' ? 'ပူဖောင်းထဲမှ စာလုံးကို ရိုက်ပါ... (Esc = ရှင်းမည်)' : 'Type a rising balloon... (Esc to clear)'}</span>`;
    } else {
      els.balloonTypedDisplay.textContent = clean;
    }
  }

  function syncArcadeScoreHud(score, combo, hearts) {
    els.gameScore.textContent = String(score);
    els.gameCombo.textContent = `${combo}x`;
    els.gameHearts.textContent = '♥ '.repeat(Math.max(0, hearts)).trim() || '—';
  }

  function spawnPopLabel(container, x, y, text) {
    const pop = document.createElement('div');
    pop.className = 'rain-pop';
    pop.style.left = `${x}px`;
    pop.style.top = `${y}px`;
    pop.textContent = text;
    container.appendChild(pop);
    setTimeout(() => pop.remove(), 660);
  }

  // ===================== GLOBAL KEYBOARD & OS IME SYNC =====================
  window.addEventListener('keydown', (e) => {
    if (document.activeElement === els.customTextarea) return;

    if (!els.handGuideModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeModals();
      return;
    }
    if (!els.resultModal.classList.contains('hidden')) {
      if (e.key === 'Enter') {
        e.preventDefault();
        els.btnModalNext.click();
      } else if (e.key === 'Escape') {
        closeModals();
      }
      return;
    }
    if (!els.statsModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeModals();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    // Myanmar OS IME mode delegates input to hiddenInput
    if (state.lang === 'my' && state.inputMode === 'os') {
      if (e.code === 'Escape') {
        e.preventDefault();
        if (state.mode === 'game') {
          if (state.activeGame === 'race') initRaceRound(true);
          else if (state.activeGame === 'rain') { state.rain.typed = ''; renderRainInput(); }
          else if (state.activeGame === 'balloon') { state.balloon.typed = ''; renderBalloonInput(); }
        } else {
          loadCurrentModeContent();
        }
        return;
      }
      els.hiddenInput.focus();
      return;
    }

    // 3-Game Arcade mode
    if (state.mode === 'game') {
      if (state.activeGame === 'race') {
        if (e.code === 'Space' || e.code === 'Backspace' || e.code === 'Escape' || e.code === 'Enter' || (Engine.CODE_MAP[e.code] && !Engine.CODE_MAP[e.code].special)) {
          e.preventDefault();
          handleRaceKey(e.code, e.shiftKey, e.key);
        }
      } else if (state.activeGame === 'rain' && state.rain.running) {
        if (e.code === 'Space' || e.code === 'Backspace' || e.code === 'Escape' || Engine.CODE_MAP[e.code]) {
          e.preventDefault();
          handleRainKey(e.code, e.shiftKey, e.key);
        }
      } else if (state.activeGame === 'balloon' && state.balloon.running) {
        if (e.code === 'Space' || e.code === 'Backspace' || e.code === 'Escape' || Engine.CODE_MAP[e.code]) {
          e.preventDefault();
          handleBalloonKey(e.code, e.shiftKey, e.key);
        }
      }
      return;
    }

    // Standard Typing Stage
    if (e.code === 'Space' || e.code === 'Backspace' || e.code === 'Escape' || (Engine.CODE_MAP[e.code] && !Engine.CODE_MAP[e.code].special)) {
      e.preventDefault();
      focusTypingArea();
      handleKeystrokeOnTypingStage(e.code, e.shiftKey, e.key);
    }
  });

  els.hiddenInput.addEventListener('input', () => {
    if (!(state.lang === 'my' && state.inputMode === 'os')) {
      els.hiddenInput.value = '';
      return;
    }
    if (state.mode === 'game') {
      if (state.activeGame === 'race' && !state.race.finished) {
        if (!state.race.startedAt) { state.race.startedAt = Date.now(); startRaceLoop(); }
        state.race.totalKeys++;
        state.race.typed = els.hiddenInput.value;
        renderRaceView();
      } else if (state.activeGame === 'rain' && state.rain.running) {
        state.rain.typed = els.hiddenInput.value;
        checkRainMatch();
        renderRainInput();
      } else if (state.activeGame === 'balloon' && state.balloon.running) {
        state.balloon.typed = els.hiddenInput.value;
        checkBalloonMatch();
        renderBalloonInput();
      }
      return;
    }
    if (state.finished) return;
    ensureTimerStarted();
    const nextVal = els.hiddenInput.value;
    if (nextVal.length > state.typedText.length) {
      state.totalKeystrokes += (nextVal.length - state.typedText.length);
    }
    state.typedText = nextVal;
    const ev = Engine.evaluateTyping(state.targetText, state.typedText, state.lang);
    if (ev.hasError) {
      state.errorKeystrokes++;
      state.streak = 0;
      sound.playError();
    } else {
      state.streak++;
      sound.playKey();
    }
    renderTypingView();
  });

  // ===================== MODALS =====================
  function openHandGuideModal() {
    els.chkFingerColors.checked = state.showFingers;
    els.handGuideModal.classList.remove('hidden');
  }

  function openStatsModal() {
    const p = state.progress;
    els.statBestMy.textContent = String(p.bestWpm.my || 0);
    els.statBestEn.textContent = String(p.bestWpm.en || 0);
    els.statTotalSessions.textContent = String(p.history.length);

    const avgAcc = p.history.length > 0
      ? Math.round(p.history.reduce((acc, h) => acc + (h.accuracy || 0), 0) / p.history.length)
      : 0;
    els.statAvgAcc.textContent = `${avgAcc}%`;

    const recent = p.history.slice(-12);
    if (recent.length === 0) {
      els.wpmChart.innerHTML = `<p class="empty-note">လေ့ကျင့်မှု မှတ်တမ်း မရှိသေးပါ — သင်ခန်းစာတစ်ခု စတင်လေ့ကျင့်ပါ!</p>`;
    } else {
      const maxWpm = Math.max(25, ...recent.map((r) => r.wpm || 0));
      els.wpmChart.innerHTML = recent.map((r) => {
        const pct = Math.max(8, Math.round(((r.wpm || 0) / maxWpm) * 100));
        return `<div class="chart-bar-wrap" title="${escapeHtml(r.title)} — ${r.wpm} WPM (${r.accuracy}%)">
          <span class="chart-bar-val">${r.wpm}</span>
          <div class="chart-bar" style="height:${pct}%"></div>
        </div>`;
      }).join('');
    }

    const rev = [...p.history].reverse().slice(0, 15);
    if (rev.length === 0) {
      els.historyList.innerHTML = `<p class="empty-note">No sessions recorded yet.</p>`;
    } else {
      els.historyList.innerHTML = rev.map((r) => `
        <div class="hist-row">
          <div><span class="hist-title">${escapeHtml(r.title)}</span></div>
          <div class="hist-meta">
            <span>${r.language === 'my' ? 'MY' : 'EN'}</span>
            <span><strong>${r.wpm}</strong> WPM</span>
            <span>${r.accuracy}%</span>
            <span>${'★'.repeat(r.stars || 1)}</span>
          </div>
        </div>
      `).join('');
    }

    els.statsModal.classList.remove('hidden');
  }

  function closeModals() {
    els.resultModal.classList.add('hidden');
    els.statsModal.classList.add('hidden');
    els.handGuideModal.classList.add('hidden');
  }

  // ===================== UI PREFERENCES & HELPERS =====================
  function setLanguage(lang) {
    state.lang = lang;
    els.btnLangMy.classList.toggle('active', lang === 'my');
    els.btnLangEn.classList.toggle('active', lang === 'en');
    buildKeyboard();
    renderLessonSidebar();
    loadCurrentModeContent();
    saveProgress();
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.mode-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.mode === mode);
    });
    loadCurrentModeContent();
  }

  function setTheme(theme, persist = true) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('.swatch').forEach((s) => {
      s.classList.toggle('active', s.dataset.theme === theme);
    });
    if (persist) saveProgress();
  }

  function setSound(on, persist = true) {
    state.soundOn = on;
    sound.enabled = on;
    els.btnSound.classList.toggle('active', on);
    if (persist) saveProgress();
  }

  function setShowFingers(on, persist = true) {
    state.showFingers = on;
    els.btnFingers.classList.toggle('active', on);
    els.keyboardContainer.classList.toggle('show-fingers', on);
    if (els.chkFingerColors) els.chkFingerColors.checked = on;
    if (persist) saveProgress();
  }

  function setInputMode(mode, persist = true) {
    state.inputMode = mode;
    els.btnInputMode.classList.toggle('os-mode', mode === 'os');
    els.inputModeLabel.textContent = mode === 'builtin' ? 'Built-in MM3' : 'OS IME';
    updateImeTip();
    if (persist) saveProgress();
  }

  function updateImeTip() {
    if (state.lang === 'en') {
      els.imeTip.innerHTML = `<strong>English QWERTY Touch Typing:</strong> Place index fingers on <code>F</code> and <code>J</code> • Press <code>Esc</code> anytime to restart.`;
    } else if (state.inputMode === 'builtin') {
      els.imeTip.innerHTML = `<strong>Built-in Pyidaungsu / Myanmar3:</strong> Windows ကီးဘုတ် English ထားရုံဖြင့် မြန်မာစာ တိုက်ရိုက်ရိုက်နိုင်သည် (ဥပမာ- <code>a</code>+<code>u</code> = ကေ, <code>Shift+F</code> = ပါဠ်ဆင့်)`;
    } else {
      els.imeTip.innerHTML = `<strong>OS Keyboard / KeyMagic Mode:</strong> သင့်ကွန်ပျူတာ၏ Windows Myanmar Keyboard / KeyMagic ဖြင့် တိုက်ရိုက်ရိုက်နှိပ်နိုင်ပါသည်`;
    }
  }

  function focusTypingArea() {
    els.typingCard.classList.add('focused');
    if (state.lang === 'my' && state.inputMode === 'os') {
      els.hiddenInput.focus();
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = Math.floor(s / 60);
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ===================== EVENT WIRING =====================
  function wireEvents() {
    els.btnLangMy.addEventListener('click', () => setLanguage('my'));
    els.btnLangEn.addEventListener('click', () => setLanguage('en'));

    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    els.btnInputMode.addEventListener('click', () => {
      setInputMode(state.inputMode === 'builtin' ? 'os' : 'builtin');
      if (state.mode === 'game') activateSubGame(state.activeGame);
      else startSessionWithText(state.targetText);
    });

    els.btnSound.addEventListener('click', () => setSound(!state.soundOn));

    // Hand Icon at top & Hand Diagram at bottom BOTH open the Illustrated Hand Placement Guide!
    els.btnFingers.addEventListener('click', openHandGuideModal);
    els.handDiagram.addEventListener('click', openHandGuideModal);
    els.btnCloseHandGuide.addEventListener('click', closeModals);
    els.btnCloseHandGuideOk.addEventListener('click', closeModals);
    els.handGuideModal.addEventListener('click', (e) => {
      if (e.target === els.handGuideModal) closeModals();
    });
    els.chkFingerColors.addEventListener('change', () => {
      setShowFingers(els.chkFingerColors.checked);
    });

    document.querySelectorAll('.swatch').forEach((sw) => {
      sw.addEventListener('click', () => setTheme(sw.dataset.theme));
    });

    els.btnRestart.addEventListener('click', () => {
      if (state.mode === 'timed') loadCurrentModeContent();
      else startSessionWithText(state.targetText);
    });

    document.querySelectorAll('.time-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.time-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        state.timedDuration = Number(chip.dataset.seconds) || 60;
        loadCurrentModeContent();
      });
    });

    els.btnNewPassage.addEventListener('click', () => loadCurrentModeContent());

    els.btnEditCustom.addEventListener('click', () => {
      els.customEditorPanel.classList.toggle('hidden');
      if (!els.customEditorPanel.classList.contains('hidden')) els.customTextarea.focus();
    });

    els.btnSampleMy.addEventListener('click', () => {
      els.customTextarea.value = 'မြန်မာနိုင်ငံသည် ရွှေရောင်တဝင်းဝင်း တောက်ပနေသော စေတီပုထိုးများနှင့် ဖော်ရွေပျူငှာသော ပြည်သူများ နေထိုင်ရာ လှပသော တိုင်းပြည် ဖြစ်ပါသည်။';
    });

    els.btnSampleEn.addEventListener('click', () => {
      els.customTextarea.value = 'Design is not just what it looks like and feels like. Design is how it works. Practice daily for calm, confident typing speed.';
    });

    els.btnStartCustom.addEventListener('click', () => {
      const txt = els.customTextarea.value.trim();
      if (!txt) return;
      const hasMyanmar = /[\u1000-\u109F]/.test(txt);
      const targetLang = hasMyanmar ? 'my' : 'en';
      state.customText[targetLang] = txt;
      els.customEditorPanel.classList.add('hidden');
      if (state.lang !== targetLang) {
        state.lang = targetLang;
        els.btnLangMy.classList.toggle('active', targetLang === 'my');
        els.btnLangEn.classList.toggle('active', targetLang === 'en');
        buildKeyboard();
        renderLessonSidebar();
      }
      startSessionWithText(txt);
    });

    els.typingCard.addEventListener('click', focusTypingArea);

    // 3-Game Arcade Switcher
    document.querySelectorAll('.arcade-tab').forEach((btn) => {
      btn.addEventListener('click', () => activateSubGame(btn.dataset.game));
    });

    document.querySelectorAll('.diff-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.arcadeDiff = btn.dataset.diff;
        if (state.activeGame === 'race') initRaceRound(true);
        else if (state.activeGame === 'rain' && state.rain.running) startRainGame();
        else if (state.activeGame === 'balloon' && state.balloon.running) startBalloonGame();
      });
    });

    els.btnGameStart.addEventListener('click', () => {
      if (state.activeGame === 'race') initRaceRound(false);
      else if (state.activeGame === 'rain') startRainGame();
      else if (state.activeGame === 'balloon') startBalloonGame();
    });

    els.btnGameOverlayStart.addEventListener('click', startRainGame);
    els.btnBalloonOverlayStart.addEventListener('click', startBalloonGame);
    els.btnRaceRetry.addEventListener('click', () => initRaceRound(true));
    els.btnRaceNext.addEventListener('click', () => initRaceRound(false));
    els.btnRaceNewSentence.addEventListener('click', () => initRaceRound(false));

    // Result & Stats Modals
    els.btnModalRetry.addEventListener('click', () => {
      closeModals();
      startSessionWithText(state.targetText);
    });

    els.btnModalNext.addEventListener('click', () => {
      closeModals();
      if (state.mode === 'lesson') {
        const list = Curriculum.LESSONS[state.lang];
        state.lessonIndex[state.lang] = (state.lessonIndex[state.lang] + 1) % list.length;
        renderLessonSidebar();
      }
      loadCurrentModeContent();
    });

    els.btnStats.addEventListener('click', openStatsModal);
    els.btnCloseStats.addEventListener('click', closeModals);
    els.statsModal.addEventListener('click', (e) => {
      if (e.target === els.statsModal) closeModals();
    });
    els.resultModal.addEventListener('click', (e) => {
      if (e.target === els.resultModal) closeModals();
    });

    // Clean desktop lifecycle signals
    fetch('/api/ping').catch(() => {});
    window.addEventListener('beforeunload', () => {
      if (navigator.sendBeacon) navigator.sendBeacon('/api/bye');
    });
  }

  // ===================== BOOTSTRAP =====================
  async function init() {
    wireEvents();
    await loadProgress();
    els.btnLangMy.classList.toggle('active', state.lang === 'my');
    els.btnLangEn.classList.toggle('active', state.lang === 'en');
    buildKeyboard();
    renderLessonSidebar();
    loadCurrentModeContent();
  }

  init();
})();
