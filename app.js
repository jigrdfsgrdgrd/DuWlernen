/* ==========================================================================
   DuW Lernen — App Engine (v2)
   Tabs (Üben · Videos · Themen), 84 randomized cards, explainer video player,
   daily goal ring, localStorage + cookie persistence
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'duw_lernen_progress_v1';
  const COOKIE_KEY = 'duw_prog_v1';
  const ROUND_SIZE = 8;
  const DAILY_GOAL = 8;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 26; // r = 26

  const TOPICS = window.DUW_TOPICS || [];
  const VIDEOS = window.DUW_VIDEOS || [];
  const QUESTIONS = window.DUW_QUESTIONS || [];

  const HERO_POOL = [
    { img: './assets/coins.jpg', caption: 'Drei Münzen, ein Gedanke — jede Runde frisch gemischt' },
    { img: './assets/dice.jpg', caption: 'Kurze Runden für zwischendurch — entspannt zum Ziel' },
    { img: './assets/cafe.jpg', caption: 'Alltagsbeispiele statt trockener Theorie' },
    { img: './assets/atlas-globe.jpg', caption: 'Statistik & Daten Schritt für Schritt verstehen' },
    { img: './assets/handwriting.jpg', caption: 'Bedingte Wahrscheinlichkeit klar im Blick' }
  ];

  // -------------------- Persistence --------------------

  function defaultProgress() {
    return {
      mastered: [],
      missed: [],
      seen: [],
      watchedVideos: [],
      streak: 0,
      lastDate: null,
      todayDate: null,
      todayCount: 0,
      totalAnswered: 0
    };
  }

  function readCookie(name) {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  }

  function writeCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
  }

  function loadProgress() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    if (!raw) raw = readCookie(COOKIE_KEY);
    if (!raw) return defaultProgress();

    try {
      const p = JSON.parse(raw);
      return {
        mastered: Array.isArray(p.mastered) ? p.mastered : [],
        missed: Array.isArray(p.missed) ? p.missed : [],
        seen: Array.isArray(p.seen) ? p.seen : [],
        watchedVideos: Array.isArray(p.watchedVideos) ? p.watchedVideos : [],
        streak: Number.isFinite(p.streak) ? p.streak : 0,
        lastDate: typeof p.lastDate === 'string' ? p.lastDate : null,
        todayDate: typeof p.todayDate === 'string' ? p.todayDate : null,
        todayCount: Number.isFinite(p.todayCount) ? p.todayCount : 0,
        totalAnswered: Number.isFinite(p.totalAnswered) ? p.totalAnswered : 0
      };
    } catch (_) {
      return defaultProgress();
    }
  }

  function saveProgress(prog) {
    const json = JSON.stringify(prog);
    try { localStorage.setItem(STORAGE_KEY, json); } catch (_) {}
    try { writeCookie(COOKIE_KEY, json, 180); } catch (_) {}
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function yesterdayIso() {
    const d = new Date(Date.now() - 864e5);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function bumpDailyActivity(prog) {
    const today = todayIso();
    if (prog.todayDate !== today) {
      prog.todayDate = today;
      prog.todayCount = 0;
    }
    prog.todayCount += 1;

    if (prog.lastDate !== today) {
      if (prog.lastDate === yesterdayIso()) {
        prog.streak = (prog.streak || 0) + 1;
      } else {
        prog.streak = 1;
      }
      prog.lastDate = today;
    }
  }

  function getTodayCount(prog) {
    return prog.todayDate === todayIso() ? (prog.todayCount || 0) : 0;
  }

  // -------------------- Randomization & Deck Builder --------------------

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function buildRound(mode, topicId) {
    let pool = QUESTIONS.slice();
    if (mode === 'topic' && topicId) {
      pool = pool.filter((q) => q.topic === topicId);
    } else if (mode === 'review') {
      const missedSet = new Set(progress.missed);
      pool = pool.filter((q) => missedSet.has(q.id));
      if (pool.length === 0) pool = QUESTIONS.slice();
    }

    const missedSet = new Set(progress.missed);
    const masteredSet = new Set(progress.mastered);
    const seenSet = new Set(progress.seen);

    const missedPool = shuffle(pool.filter((q) => missedSet.has(q.id)));
    const unseenPool = shuffle(pool.filter((q) => !seenSet.has(q.id) && !missedSet.has(q.id)));
    const masteredPool = shuffle(pool.filter((q) => masteredSet.has(q.id) && !missedSet.has(q.id)));

    const target = Math.min(ROUND_SIZE, pool.length);
    const picked = [];
    const pickedIds = new Set();

    function takeFrom(src, maxCount) {
      let taken = 0;
      for (const q of src) {
        if (picked.length >= target || taken >= maxCount) break;
        if (!pickedIds.has(q.id)) {
          picked.push(q);
          pickedIds.add(q.id);
          taken++;
        }
      }
    }

    if (mode === 'review') {
      takeFrom(missedPool, target);
      takeFrom(unseenPool, target);
      takeFrom(masteredPool, target);
    } else {
      takeFrom(missedPool, Math.min(3, Math.ceil(target / 3)));
      takeFrom(unseenPool, target);
      takeFrom(missedPool, target);
      takeFrom(masteredPool, target);
    }

    const finalDeck = shuffle(picked);
    const firstEasyIdx = finalDeck.findIndex((q) => q.easy);
    if (firstEasyIdx > 0) {
      [finalDeck[0], finalDeck[firstEasyIdx]] = [finalDeck[firstEasyIdx], finalDeck[0]];
    }
    return finalDeck;
  }

  // -------------------- State --------------------

  let progress = loadProgress();
  let activeTab = 'home';
  let activeVideo = null;
  let playerReturnTab = 'videos';
  let session = {
    mode: 'mix',
    topicId: null,
    deck: [],
    results: [], // null | 'right' | 'wrong'
    index: 0,
    correctCount: 0,
    answeredCurrent: false
  };

  // -------------------- DOM --------------------

  const el = {
    viewHome: document.getElementById('view-home'),
    viewVideos: document.getElementById('view-videos'),
    viewTopics: document.getElementById('view-topics'),
    viewPlayer: document.getElementById('view-player'),
    viewQuiz: document.getElementById('view-quiz'),
    viewSummary: document.getElementById('view-summary'),
    tabBar: document.getElementById('tab-bar'),
    tabItems: document.querySelectorAll('.tab-item'),

    heroImg: document.getElementById('hero-img'),
    heroCaption: document.getElementById('hero-caption'),
    heroStreakPill: document.getElementById('hero-streak-pill'),
    homeRingFg: document.getElementById('home-ring-fg'),
    homeProgressPct: document.getElementById('home-progress-pct'),
    homeProgressText: document.getElementById('home-progress-text'),
    homeDailyText: document.getElementById('home-daily-text'),
    btnStartMix: document.getElementById('btn-start-mix'),
    btnStartReview: document.getElementById('btn-start-review'),
    reviewBtnLabel: document.getElementById('review-btn-label'),

    btnSeeAllVideos: document.getElementById('btn-see-all-videos'),
    btnSeeAllTopics: document.getElementById('btn-see-all-topics'),
    homeVideoSpotlight: document.getElementById('home-video-spotlight'),
    spotlightImg: document.getElementById('spotlight-img'),
    spotlightDur: document.getElementById('spotlight-dur'),
    spotlightTitle: document.getElementById('spotlight-title'),
    spotlightSub: document.getElementById('spotlight-sub'),
    homeTopicsPreview: document.getElementById('home-topics-preview'),

    videosWatchedBadge: document.getElementById('videos-watched-badge'),
    videosList: document.getElementById('videos-list'),

    topicsTotalBadge: document.getElementById('topics-total-badge'),
    topicsCatalog: document.getElementById('topics-catalog'),

    btnPlayerBack: document.getElementById('btn-player-back'),
    playerTopicLabel: document.getElementById('player-topic-label'),
    playerDuration: document.getElementById('player-duration'),
    videoEl: document.getElementById('video-el'),
    playerTitle: document.getElementById('player-title'),
    playerSub: document.getElementById('player-sub'),
    playerTakeaway: document.getElementById('player-takeaway'),
    btnPracticeFromVideo: document.getElementById('btn-practice-from-video'),

    btnQuizBack: document.getElementById('btn-quiz-back'),
    quizDots: document.getElementById('quiz-dots'),
    quizCounter: document.getElementById('quiz-counter'),
    questionCard: document.getElementById('question-card'),
    cardImg: document.getElementById('card-img'),
    cardTopicPill: document.getElementById('card-topic-pill'),
    cardScenario: document.getElementById('card-scenario'),
    cardQuestion: document.getElementById('card-question'),
    cardVisual: document.getElementById('card-visual'),
    optionsContainer: document.getElementById('options-container'),
    feedbackBox: document.getElementById('feedback-box'),
    feedbackHeadline: document.getElementById('feedback-headline'),
    feedbackText: document.getElementById('feedback-text'),
    btnFeedbackVideo: document.getElementById('btn-feedback-video'),
    btnNext: document.getElementById('btn-next'),

    summaryImg: document.getElementById('summary-img'),
    summaryTitle: document.getElementById('summary-title'),
    summaryScoreLine: document.getElementById('summary-score-line'),
    summaryNote: document.getElementById('summary-note'),
    btnAnotherRound: document.getElementById('btn-another-round'),
    btnSummaryHome: document.getElementById('btn-summary-home'),

    btnOpenInfo: document.getElementById('btn-open-info'),
    btnCloseInfo: document.getElementById('btn-close-info'),
    modalInfo: document.getElementById('modal-info'),
    statMastered: document.getElementById('stat-mastered'),
    statVideos: document.getElementById('stat-videos'),
    statStreak: document.getElementById('stat-streak'),
    btnResetProgress: document.getElementById('btn-reset-progress')
  };

  // -------------------- Navigation --------------------

  function stopVideoPlayback() {
    try {
      el.videoEl.pause();
    } catch (_) {}
  }

  function showView(viewEl, showTabs) {
    stopVideoPlayback();
    [el.viewHome, el.viewVideos, el.viewTopics, el.viewPlayer, el.viewQuiz, el.viewSummary]
      .forEach((v) => v.classList.remove('view-active'));
    viewEl.classList.add('view-active');
    el.tabBar.classList.toggle('hidden', !showTabs);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function switchTab(tabName) {
    activeTab = tabName;
    el.tabItems.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    if (tabName === 'home') {
      renderHome();
      showView(el.viewHome, true);
    } else if (tabName === 'videos') {
      renderVideosList();
      showView(el.viewVideos, true);
    } else if (tabName === 'topics') {
      renderTopicsCatalog();
      showView(el.viewTopics, true);
    }
  }

  // -------------------- Render: Home --------------------

  function renderHome() {
    const hero = HERO_POOL[Math.floor(Math.random() * HERO_POOL.length)];
    el.heroImg.src = hero.img;
    el.heroCaption.textContent = hero.caption;

    const total = QUESTIONS.length;
    const masteredCount = progress.mastered.length;
    const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;

    el.homeProgressText.textContent = `${masteredCount} von ${total} Karten sicher`;
    el.homeProgressPct.textContent = `${pct}%`;

    const offset = RING_CIRCUMFERENCE * (1 - pct / 100);
    el.homeRingFg.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    el.homeRingFg.style.strokeDashoffset = String(offset);

    const todayDone = getTodayCount(progress);
    if (todayDone >= DAILY_GOAL) {
      el.homeDailyText.textContent = `Tagesziel erreicht (${todayDone} Karten heute)`;
    } else {
      el.homeDailyText.textContent = `Heute ${todayDone} von ${DAILY_GOAL} Karten · ca. 3 Minuten`;
    }

    if (progress.streak > 0) {
      const tag = progress.streak === 1 ? 'Tag' : 'Tage';
      el.heroStreakPill.textContent = `${progress.streak} ${tag} am Stück`;
    } else {
      el.heroStreakPill.textContent = 'Jede Runde frisch gemischt';
    }

    if (progress.missed.length > 0) {
      el.btnStartReview.classList.remove('hidden');
      el.reviewBtnLabel.textContent = `Unsichere Karten üben (${progress.missed.length})`;
    } else {
      el.btnStartReview.classList.add('hidden');
    }

    // Featured video: pick first unwatched video, else random
    const watchedSet = new Set(progress.watchedVideos);
    const nextVideo = VIDEOS.find((v) => !watchedSet.has(v.id)) || VIDEOS[Math.floor(Math.random() * VIDEOS.length)];
    if (nextVideo) {
      el.spotlightImg.src = nextVideo.poster;
      el.spotlightDur.textContent = nextVideo.duration;
      el.spotlightTitle.textContent = nextVideo.title;
      el.spotlightSub.textContent = watchedSet.has(nextVideo.id)
        ? 'Bereits angesehen · Nochmal abspielen'
        : 'Mit deutscher Erklärung & Untertiteln';
      el.homeVideoSpotlight.onclick = () => openVideoPlayer(nextVideo, 'home');
    }

    // 4 quick-pick topic cards on Home
    const masteredSet = new Set(progress.mastered);
    el.homeTopicsPreview.innerHTML = '';
    TOPICS.slice(0, 4).forEach((topic) => {
      const qs = QUESTIONS.filter((q) => q.topic === topic.id);
      const done = qs.filter((q) => masteredSet.has(q.id)).length;
      const ratio = qs.length > 0 ? Math.round((done / qs.length) * 100) : 0;

      const btn = document.createElement('button');
      btn.className = 'topic-card';
      btn.type = 'button';
      btn.innerHTML = `
        <div class="topic-thumb">
          <img src="${topic.image}" alt="" loading="lazy" />
        </div>
        <div class="topic-info">
          <span class="topic-name">${topic.title}</span>
          <div class="topic-meta-row">
            <span>${done} / ${qs.length} sicher</span>
            <span>${ratio}%</span>
          </div>
          <div class="topic-mini-bar">
            <div class="topic-mini-fill" style="width: ${ratio}%; background: ${topic.accent || '#27533E'}"></div>
          </div>
        </div>
      `;
      btn.addEventListener('click', () => startSession('topic', topic.id));
      el.homeTopicsPreview.appendChild(btn);
    });
  }

  // -------------------- Render: Videos Tab & Player --------------------

  function renderVideosList() {
    const watchedSet = new Set(progress.watchedVideos);
    el.videosWatchedBadge.textContent = `${watchedSet.size} / ${VIDEOS.length} gesehen`;
    el.videosList.innerHTML = '';

    VIDEOS.forEach((vid) => {
      const watched = watchedSet.has(vid.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'video-card';
      btn.innerHTML = `
        <div class="video-card-media">
          <img src="${vid.poster}" alt="" loading="lazy" />
          <div class="media-scrim"></div>
          <span class="topic-pill">${topicLabel(vid.topic)}</span>
          ${watched ? '<span class="watched-pill">Gesehen ✓</span>' : ''}
          <div class="play-badge" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"></polygon></svg>
          </div>
          <span class="dur-pill">${vid.duration}</span>
        </div>
        <div class="video-card-body">
          <h2 class="video-card-title">${vid.title}</h2>
          <p class="video-card-sub">${vid.subtitle}</p>
        </div>
      `;
      btn.addEventListener('click', () => openVideoPlayer(vid, 'videos'));
      el.videosList.appendChild(btn);
    });
  }

  function openVideoPlayer(vid, returnTo) {
    activeVideo = vid;
    playerReturnTab = returnTo || 'videos';

    el.playerTopicLabel.textContent = topicLabel(vid.topic);
    el.playerDuration.textContent = vid.duration;
    el.playerTitle.textContent = vid.title;
    el.playerSub.textContent = vid.subtitle;
    el.playerTakeaway.textContent = vid.takeaway;

    el.videoEl.poster = vid.poster;
    el.videoEl.src = vid.src;
    el.videoEl.load();

    showView(el.viewPlayer, false);
  }

  el.videoEl.addEventListener('ended', () => {
    if (activeVideo && !progress.watchedVideos.includes(activeVideo.id)) {
      progress.watchedVideos.push(activeVideo.id);
      saveProgress(progress);
    }
  });

  el.videoEl.addEventListener('play', () => {
    // Also mark watched once user plays > half or finishes (helpful on iOS)
    if (activeVideo && !progress.watchedVideos.includes(activeVideo.id)) {
      const checkHalf = () => {
        if (el.videoEl.duration > 0 && el.videoEl.currentTime / el.videoEl.duration >= 0.45) {
          if (!progress.watchedVideos.includes(activeVideo.id)) {
            progress.watchedVideos.push(activeVideo.id);
            saveProgress(progress);
          }
          el.videoEl.removeEventListener('timeupdate', checkHalf);
        }
      };
      el.videoEl.addEventListener('timeupdate', checkHalf);
    }
  });

  // -------------------- Render: Topics Catalog --------------------

  function renderTopicsCatalog() {
    el.topicsTotalBadge.textContent = `${QUESTIONS.length} Karten`;
    const masteredSet = new Set(progress.mastered);
    el.topicsCatalog.innerHTML = '';

    TOPICS.forEach((topic) => {
      const qs = QUESTIONS.filter((q) => q.topic === topic.id);
      const done = qs.filter((q) => masteredSet.has(q.id)).length;
      const ratio = qs.length > 0 ? Math.round((done / qs.length) * 100) : 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'catalog-card';
      btn.innerHTML = `
        <div class="catalog-thumb">
          <img src="${topic.image}" alt="" loading="lazy" />
        </div>
        <div class="catalog-body">
          <h2 class="catalog-title">${topic.title}</h2>
          <p class="catalog-caption">${topic.caption}</p>
          <div class="topic-meta-row" style="margin-bottom: 5px;">
            <span>${done} von ${qs.length} sicher</span>
            <span>${ratio}%</span>
          </div>
          <div class="topic-mini-bar">
            <div class="topic-mini-fill" style="width: ${ratio}%; background: ${topic.accent || '#27533E'}"></div>
          </div>
        </div>
      `;
      btn.addEventListener('click', () => startSession('topic', topic.id));
      el.topicsCatalog.appendChild(btn);
    });
  }

  // -------------------- Quiz Flow --------------------

  function topicLabel(topicId) {
    const found = TOPICS.find((t) => t.id === topicId);
    return found ? found.shortTitle : 'DuW';
  }

  function findVideoForTopic(topicId) {
    if (topicId === 'pandas') return VIDEOS.find((v) => v.id === 'vid-slicing') || null;
    return VIDEOS.find((v) => v.topic === topicId) || null;
  }

  function startSession(mode, topicId) {
    const deck = buildRound(mode, topicId);
    session = {
      mode,
      topicId: topicId || null,
      deck,
      results: new Array(deck.length).fill(null),
      index: 0,
      correctCount: 0,
      answeredCurrent: false
    };
    showView(el.viewQuiz, false);
    renderQuestion();
  }

  function renderDots() {
    el.quizDots.innerHTML = '';
    session.deck.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = 'quiz-dot';
      if (session.results[idx] === 'right') dot.classList.add('is-right');
      else if (session.results[idx] === 'wrong') dot.classList.add('is-wrong');
      else if (idx === session.index) dot.classList.add('is-current');
      el.quizDots.appendChild(dot);
    });
  }

  function renderVisual(visual) {
    if (!visual) {
      el.cardVisual.classList.add('hidden');
      el.cardVisual.innerHTML = '';
      return;
    }

    el.cardVisual.classList.remove('hidden');

    if (visual.type === 'code') {
      const pre = document.createElement('pre');
      pre.className = 'visual-code';
      pre.textContent = visual.code;
      el.cardVisual.innerHTML = '';
      el.cardVisual.appendChild(pre);
    } else if (visual.type === 'table') {
      const headers = visual.headers.map((h) => `<th>${h}</th>`).join('');
      const rows = visual.rows
        .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
        .join('');
      el.cardVisual.innerHTML = `
        <table class="mini-table">
          <thead><tr>${headers}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    } else if (visual.type === 'matrix') {
      const hiSet = new Set(visual.highlight || []);
      const cells = visual.values
        .map((v, i) => `<div class="matrix-cell${hiSet.has(i) ? ' hi' : ''}">${v}</div>`)
        .join('');
      el.cardVisual.innerHTML = `<div class="matrix-grid">${cells}</div>`;
    } else if (visual.type === 'boxplot') {
      el.cardVisual.innerHTML = `
        <div class="mini-boxplot">
          <div class="mini-bp-row">
            <div class="mini-bp-whisker left"></div>
            <div class="mini-bp-box"></div>
            <div class="mini-bp-whisker right"></div>
          </div>
          <div class="mini-bp-labels">
            <span>${visual.q1}</span>
            <span>${visual.med}</span>
            <span>${visual.q3}</span>
          </div>
        </div>
      `;
    }
  }

  function renderQuestion() {
    const q = session.deck[session.index];
    if (!q) {
      renderSummary();
      return;
    }

    session.answeredCurrent = false;
    el.quizCounter.textContent = `${session.index + 1} / ${session.deck.length}`;
    renderDots();

    el.questionCard.style.animation = 'none';
    void el.questionCard.offsetWidth;
    el.questionCard.style.animation = '';

    el.cardImg.src = q.image;
    el.cardTopicPill.textContent = topicLabel(q.topic);
    el.cardScenario.textContent = q.scenario;
    el.cardQuestion.textContent = q.question;

    renderVisual(q.visual);

    const indexedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correct
    }));
    const shuffledOptions = shuffle(indexedOptions);

    el.optionsContainer.innerHTML = '';
    shuffledOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.dataset.correct = opt.isCorrect ? '1' : '0';

      const textSpan = document.createElement('span');
      textSpan.textContent = opt.text;
      const markSpan = document.createElement('span');
      markSpan.className = 'option-mark';
      markSpan.setAttribute('aria-hidden', 'true');

      btn.appendChild(textSpan);
      btn.appendChild(markSpan);
      btn.addEventListener('click', () => handleAnswer(btn, q));
      el.optionsContainer.appendChild(btn);
    });

    el.feedbackBox.classList.add('hidden');
    el.feedbackBox.classList.remove('is-wrong');
    el.btnFeedbackVideo.classList.add('hidden');
    el.btnNext.classList.add('hidden');
  }

  function handleAnswer(selectedBtn, q) {
    if (session.answeredCurrent) return;
    session.answeredCurrent = true;

    const isRight = selectedBtn.dataset.correct === '1';
    session.results[session.index] = isRight ? 'right' : 'wrong';
    renderDots();

    const buttons = el.optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach((btn) => {
      btn.disabled = true;
      const btnCorrect = btn.dataset.correct === '1';
      const mark = btn.querySelector('.option-mark');

      if (btnCorrect) {
        btn.classList.add('is-correct');
        mark.textContent = '✓';
      } else if (btn === selectedBtn && !isRight) {
        btn.classList.add('is-wrong');
        mark.textContent = '×';
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    if (!progress.seen.includes(q.id)) progress.seen.push(q.id);
    progress.totalAnswered += 1;
    bumpDailyActivity(progress);

    if (isRight) {
      session.correctCount += 1;
      if (!progress.mastered.includes(q.id)) progress.mastered.push(q.id);
      progress.missed = progress.missed.filter((id) => id !== q.id);
    } else {
      if (!progress.missed.includes(q.id)) progress.missed.push(q.id);
      progress.mastered = progress.mastered.filter((id) => id !== q.id);
    }
    saveProgress(progress);

    el.feedbackBox.classList.remove('hidden');
    if (isRight) {
      el.feedbackBox.classList.remove('is-wrong');
      el.feedbackHeadline.textContent = 'Genau richtig';
      el.btnFeedbackVideo.classList.add('hidden');
    } else {
      el.feedbackBox.classList.add('is-wrong');
      el.feedbackHeadline.textContent = 'Gut zu wissen';
      const relVid = findVideoForTopic(q.topic);
      if (relVid) {
        el.btnFeedbackVideo.classList.remove('hidden');
        el.btnFeedbackVideo.onclick = () => openVideoPlayer(relVid, 'videos');
      } else {
        el.btnFeedbackVideo.classList.add('hidden');
      }
    }
    el.feedbackText.textContent = q.explanation;

    const isLast = session.index >= session.deck.length - 1;
    el.btnNext.textContent = isLast ? 'Ergebnis ansehen' : 'Weiter';
    el.btnNext.classList.remove('hidden');
  }

  function advanceQuestion() {
    if (!session.answeredCurrent) return;
    session.index += 1;
    if (session.index >= session.deck.length) {
      renderSummary();
    } else {
      renderQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // -------------------- Summary --------------------

  function renderSummary() {
    const total = session.deck.length;
    const right = session.correctCount;
    const ratio = total > 0 ? right / total : 0;

    const summaryPhotos = ['./assets/cafe.jpg', './assets/coins.jpg', './assets/atlas-globe.jpg'];
    el.summaryImg.src = summaryPhotos[Math.floor(Math.random() * summaryPhotos.length)];

    if (ratio === 1) {
      el.summaryTitle.textContent = 'Perfekte Runde';
      el.summaryNote.textContent = 'Alles sitzt – du kannst entspannt noch eine Runde starten oder ein Kurzvideo ansehen.';
    } else if (ratio >= 0.7) {
      el.summaryTitle.textContent = 'Richtig gut gemacht';
      el.summaryNote.textContent = 'Die meisten Fragen liefen schon wie von selbst. Offene Karten mischen wir beim nächsten Mal automatisch wieder unter.';
    } else {
      el.summaryTitle.textContent = 'Starker Einstieg';
      el.summaryNote.textContent = 'Jede unsichere Karte ist jetzt gemerkt – schau gern kurz im Video-Tab vorbei, danach fallen sie ganz leicht.';
    }

    el.summaryScoreLine.textContent = `${right} von ${total} Fragen richtig beantwortet`;
    showView(el.viewSummary, false);
  }

  // -------------------- Info / Settings Sheet --------------------

  function openModal() {
    el.statMastered.textContent = String(progress.mastered.length);
    el.statVideos.textContent = `${progress.watchedVideos.length}/${VIDEOS.length}`;
    el.statStreak.textContent = String(progress.streak || 0);
    el.modalInfo.classList.remove('hidden');
  }

  function closeModal() {
    el.modalInfo.classList.add('hidden');
  }

  // -------------------- Swipe Left in Quiz --------------------

  let touchStartX = 0;
  let touchStartY = 0;

  el.viewQuiz.addEventListener('touchstart', (e) => {
    if (!e.touches.length) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  el.viewQuiz.addEventListener('touchend', (e) => {
    if (!session.answeredCurrent || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (dx < -65 && Math.abs(dy) < 55) advanceQuestion();
  }, { passive: true });

  // -------------------- Events --------------------

  el.tabItems.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  el.btnSeeAllVideos.addEventListener('click', () => switchTab('videos'));
  el.btnSeeAllTopics.addEventListener('click', () => switchTab('topics'));

  el.btnStartMix.addEventListener('click', () => startSession('mix', null));
  el.btnStartReview.addEventListener('click', () => startSession('review', null));

  el.btnPlayerBack.addEventListener('click', () => switchTab(playerReturnTab));
  el.btnPracticeFromVideo.addEventListener('click', () => {
    if (activeVideo) startSession('topic', activeVideo.topic);
  });

  el.btnQuizBack.addEventListener('click', () => switchTab(activeTab));
  el.btnNext.addEventListener('click', advanceQuestion);

  el.btnAnotherRound.addEventListener('click', () => startSession(session.mode, session.topicId));
  el.btnSummaryHome.addEventListener('click', () => switchTab('home'));

  el.btnOpenInfo.addEventListener('click', openModal);
  el.btnCloseInfo.addEventListener('click', closeModal);
  el.modalInfo.addEventListener('click', (e) => {
    if (e.target === el.modalInfo) closeModal();
  });

  el.btnResetProgress.addEventListener('click', () => {
    if (window.confirm('Möchtest du deinen gesamten Lernstand wirklich zurücksetzen?')) {
      progress = defaultProgress();
      saveProgress(progress);
      closeModal();
      switchTab(activeTab);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && el.viewQuiz.classList.contains('view-active') && session.answeredCurrent) {
      advanceQuestion();
    }
  });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  switchTab('home');
})();
