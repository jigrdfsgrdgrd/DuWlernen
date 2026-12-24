/* ==========================================================================
   DuW Lernen — App Engine
   Smart weighted randomization, localStorage + cookie persistence, iOS UX
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'duw_lernen_progress_v1';
  const COOKIE_KEY = 'duw_prog_v1';
  const ROUND_SIZE = 8;

  const TOPICS = window.DUW_TOPICS || [];
  const QUESTIONS = window.DUW_QUESTIONS || [];

  const HERO_POOL = [
    { img: './assets/coins.jpg', caption: 'Drei Münzen, ein Gedanke — jede Runde frisch gemischt' },
    { img: './assets/dice.jpg', caption: 'Kurze Runden für zwischendurch — entspannt zum Ziel' },
    { img: './assets/cafe.jpg', caption: 'Alltagsbeispiele statt trockener Theorie' },
    { img: './assets/atlas-globe.jpg', caption: 'Statistik & Daten Schritt für Schritt verstehen' },
    { img: './assets/handwriting.jpg', caption: 'Bedingte Wahrscheinlichkeit klar im Blick' }
  ];

  // -------------------- Persistence (localStorage + Cookie Backup) --------------------

  function defaultProgress() {
    return {
      mastered: [],   // array of question IDs answered right most recently
      missed: [],     // array of question IDs to prioritize
      seen: [],       // all seen question IDs
      streak: 0,
      lastDate: null, // YYYY-MM-DD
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
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (_) {}

    if (!raw) {
      raw = readCookie(COOKIE_KEY);
    }

    if (!raw) return defaultProgress();

    try {
      const parsed = JSON.parse(raw);
      return {
        mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
        missed: Array.isArray(parsed.missed) ? parsed.missed : [],
        seen: Array.isArray(parsed.seen) ? parsed.seen : [],
        streak: Number.isFinite(parsed.streak) ? parsed.streak : 0,
        lastDate: typeof parsed.lastDate === 'string' ? parsed.lastDate : null,
        totalAnswered: Number.isFinite(parsed.totalAnswered) ? parsed.totalAnswered : 0
      };
    } catch (_) {
      return defaultProgress();
    }
  }

  function saveProgress(prog) {
    const json = JSON.stringify(prog);
    try {
      localStorage.setItem(STORAGE_KEY, json);
    } catch (_) {}
    try {
      // Compact cookie backup (keeps well within 4KB limit)
      writeCookie(COOKIE_KEY, json, 180);
    } catch (_) {}
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function yesterdayIso() {
    const d = new Date(Date.now() - 864e5);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function bumpStreak(prog) {
    const today = todayIso();
    if (prog.lastDate === today) return;
    if (prog.lastDate === yesterdayIso()) {
      prog.streak = (prog.streak || 0) + 1;
    } else {
      prog.streak = 1;
    }
    prog.lastDate = today;
  }

  // -------------------- Shuffle & Smart Round Selection --------------------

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
      // Mix missed (up to 3), unseen (majority), and a light touch of mastered for variety
      takeFrom(missedPool, Math.min(3, Math.ceil(target / 3)));
      takeFrom(unseenPool, target);
      takeFrom(missedPool, target);
      takeFrom(masteredPool, target);
    }

    // Shuffle final selection, then gently float an approachable card to slot 0 for a motivating start
    const finalDeck = shuffle(picked);
    const firstEasyIdx = finalDeck.findIndex((q) => q.easy);
    if (firstEasyIdx > 0) {
      [finalDeck[0], finalDeck[firstEasyIdx]] = [finalDeck[firstEasyIdx], finalDeck[0]];
    }
    return finalDeck;
  }

  // -------------------- State --------------------

  let progress = loadProgress();
  let session = {
    mode: 'mix',
    topicId: null,
    deck: [],
    index: 0,
    correctCount: 0,
    answeredCurrent: false
  };

  // -------------------- DOM References --------------------

  const el = {
    viewHome: document.getElementById('view-home'),
    viewQuiz: document.getElementById('view-quiz'),
    viewSummary: document.getElementById('view-summary'),

    heroImg: document.getElementById('hero-img'),
    heroCaption: document.getElementById('hero-caption'),
    homeProgressText: document.getElementById('home-progress-text'),
    homeStreakText: document.getElementById('home-streak-text'),
    homeProgressPct: document.getElementById('home-progress-pct'),
    homeProgressFill: document.getElementById('home-progress-fill'),
    btnStartMix: document.getElementById('btn-start-mix'),
    btnStartReview: document.getElementById('btn-start-review'),
    reviewBtnLabel: document.getElementById('review-btn-label'),
    topicsList: document.getElementById('topics-list'),

    btnQuizBack: document.getElementById('btn-quiz-back'),
    quizProgressFill: document.getElementById('quiz-progress-fill'),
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
    statSeen: document.getElementById('stat-seen'),
    statStreak: document.getElementById('stat-streak'),
    btnResetProgress: document.getElementById('btn-reset-progress')
  };

  // -------------------- View Switching --------------------

  function showView(viewEl) {
    [el.viewHome, el.viewQuiz, el.viewSummary].forEach((v) => v.classList.remove('view-active'));
    viewEl.classList.add('view-active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // -------------------- Home Rendering --------------------

  function renderHome() {
    const hero = HERO_POOL[Math.floor(Math.random() * HERO_POOL.length)];
    el.heroImg.src = hero.img;
    el.heroCaption.textContent = hero.caption;

    const total = QUESTIONS.length;
    const masteredCount = progress.mastered.length;
    const pct = total > 0 ? Math.round((masteredCount / total) * 100) : 0;

    el.homeProgressText.textContent = `${masteredCount} von ${total} Karten sicher`;
    el.homeProgressPct.textContent = `${pct}%`;
    el.homeProgressFill.style.width = `${pct}%`;

    if (progress.streak > 0) {
      const tag = progress.streak === 1 ? 'Tag' : 'Tage';
      el.homeStreakText.textContent = `${progress.streak} ${tag} am Stück geübt`;
    } else if (progress.seen.length > 0) {
      el.homeStreakText.textContent = `${progress.seen.length} Fragen schon angeschaut`;
    } else {
      el.homeStreakText.textContent = 'Bereit für eine entspannte 3-Minuten-Runde';
    }

    if (progress.missed.length > 0) {
      el.btnStartReview.classList.remove('hidden');
      const n = progress.missed.length;
      el.reviewBtnLabel.textContent = `Unsichere Karten üben (${n})`;
    } else {
      el.btnStartReview.classList.add('hidden');
    }

    const masteredSet = new Set(progress.mastered);
    el.topicsList.innerHTML = '';

    TOPICS.forEach((topic) => {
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
            <div class="topic-mini-fill" style="width: ${ratio}%"></div>
          </div>
        </div>
      `;
      btn.addEventListener('click', () => startSession('topic', topic.id));
      el.topicsList.appendChild(btn);
    });
  }

  // -------------------- Quiz Flow --------------------

  function startSession(mode, topicId) {
    session = {
      mode,
      topicId: topicId || null,
      deck: buildRound(mode, topicId),
      index: 0,
      correctCount: 0,
      answeredCurrent: false
    };
    showView(el.viewQuiz);
    renderQuestion();
  }

  function topicLabel(topicId) {
    const found = TOPICS.find((t) => t.id === topicId);
    return found ? found.shortTitle : 'DuW';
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
    }
  }

  function renderQuestion() {
    const q = session.deck[session.index];
    if (!q) {
      renderSummary();
      return;
    }

    session.answeredCurrent = false;

    const total = session.deck.length;
    el.quizCounter.textContent = `${session.index + 1} / ${total}`;
    el.quizProgressFill.style.width = `${(session.index / total) * 100}%`;

    // Re-trigger subtle entrance animation on the card
    el.questionCard.style.animation = 'none';
    void el.questionCard.offsetWidth;
    el.questionCard.style.animation = '';

    el.cardImg.src = q.image;
    el.cardTopicPill.textContent = topicLabel(q.topic);
    el.cardScenario.textContent = q.scenario;
    el.cardQuestion.textContent = q.question;

    renderVisual(q.visual);

    // Shuffle options so user never memorizes answer slot A/B/C/D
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
    el.btnNext.classList.add('hidden');
  }

  function handleAnswer(selectedBtn, q) {
    if (session.answeredCurrent) return;
    session.answeredCurrent = true;

    const isRight = selectedBtn.dataset.correct === '1';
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

    // Update persistent progress
    if (!progress.seen.includes(q.id)) {
      progress.seen.push(q.id);
    }
    progress.totalAnswered += 1;
    bumpStreak(progress);

    if (isRight) {
      session.correctCount += 1;
      if (!progress.mastered.includes(q.id)) {
        progress.mastered.push(q.id);
      }
      progress.missed = progress.missed.filter((id) => id !== q.id);
    } else {
      if (!progress.missed.includes(q.id)) {
        progress.missed.push(q.id);
      }
      progress.mastered = progress.mastered.filter((id) => id !== q.id);
    }
    saveProgress(progress);

    // Feedback
    el.feedbackBox.classList.remove('hidden');
    if (isRight) {
      el.feedbackBox.classList.remove('is-wrong');
      el.feedbackHeadline.textContent = 'Genau richtig';
    } else {
      el.feedbackBox.classList.add('is-wrong');
      el.feedbackHeadline.textContent = 'Gut zu wissen';
    }
    el.feedbackText.textContent = q.explanation;

    const isLast = session.index >= session.deck.length - 1;
    el.btnNext.textContent = isLast ? 'Ergebnis ansehen' : 'Weiter';
    el.btnNext.classList.remove('hidden');

    // Fill progress bar for the just-completed question
    el.quizProgressFill.style.width = `${((session.index + 1) / session.deck.length) * 100}%`;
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
      el.summaryNote.textContent = 'Alles sitzt – du kannst entspannt die nächste kurze Runde starten oder eine Pause machen.';
    } else if (ratio >= 0.7) {
      el.summaryTitle.textContent = 'Richtig gut gemacht';
      el.summaryNote.textContent = 'Die meisten Fragen liefen schon wie von selbst. Die offenen Karten mischen wir beim nächsten Mal automatisch wieder unter.';
    } else {
      el.summaryTitle.textContent = 'Starker Einstieg';
      el.summaryNote.textContent = 'Jede falsche Karte ist jetzt gemerkt und taucht später wieder auf, bis sie genauso leicht fällt.';
    }

    el.summaryScoreLine.textContent = `${right} von ${total} Fragen richtig beantwortet`;
    showView(el.viewSummary);
  }

  // -------------------- Info / Settings Sheet --------------------

  function openModal() {
    el.statMastered.textContent = String(progress.mastered.length);
    el.statSeen.textContent = String(progress.seen.length);
    el.statStreak.textContent = String(progress.streak || 0);
    el.modalInfo.classList.remove('hidden');
  }

  function closeModal() {
    el.modalInfo.classList.add('hidden');
  }

  // -------------------- Touch Swipe Left for Next Card --------------------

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
    if (dx < -65 && Math.abs(dy) < 55) {
      advanceQuestion();
    }
  }, { passive: true });

  // -------------------- Event Bindings --------------------

  el.btnStartMix.addEventListener('click', () => startSession('mix', null));
  el.btnStartReview.addEventListener('click', () => startSession('review', null));
  el.btnQuizBack.addEventListener('click', () => {
    renderHome();
    showView(el.viewHome);
  });
  el.btnNext.addEventListener('click', advanceQuestion);

  el.btnAnotherRound.addEventListener('click', () => startSession(session.mode, session.topicId));
  el.btnSummaryHome.addEventListener('click', () => {
    renderHome();
    showView(el.viewHome);
  });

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
      renderHome();
    }
  });

  // Keyboard support for quick testing / laptop use
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && el.viewQuiz.classList.contains('view-active') && session.answeredCurrent) {
      advanceQuestion();
    }
  });

  // Register Service Worker for offline iPhone PWA support
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initial render
  renderHome();
})();
