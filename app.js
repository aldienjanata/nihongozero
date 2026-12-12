(function () {
  'use strict';

  const STORAGE_KEY = 'nihongo_zero_state_v1';
  const KANA = window.NIHONGO_KANA;
  const STROKES = window.NIHONGO_STROKES || {};
  const DATA = window.NIHONGO_DATA;

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function defaultState() {
    return {
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      showRomaji: true,
      speechRate: 1.0,
      darkMode: false,
      completedDays: [],
      kanaQuizPasses: 0,
      srs: {}, // id -> { reps, intervalMin, ease, dueAt, lapses }
      weakIds: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Gagal menyimpan ke localStorage:', e);
    }
  }

  function recordActivity(xpGain) {
    const today = todayStr();
    if (state.lastStudyDate !== today) {
      if (state.lastStudyDate) {
        const prev = new Date(state.lastStudyDate + 'T00:00:00');
        const curr = new Date(today + 'T00:00:00');
        const diffDays = Math.round((curr - prev) / 86400000);
        state.streak = diffDays === 1 ? state.streak + 1 : 1;
      } else {
        state.streak = 1;
      }
      state.lastStudyDate = today;
    }
    state.xp += xpGain;
    saveState();
    renderTopStats();
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  // TTS Engine (ja-JP): Online HD (/api/tts -> Google TTS) + Fallback Web Speech API
  let jpVoice = null;
  const audioCache = new Map();
  const ttsAudioEl = document.createElement('audio');
  ttsAudioEl.setAttribute('referrerpolicy', 'no-referrer');
  ttsAudioEl.preload = 'auto';
  let activeAudioRequestId = 0;

  function detectJapaneseVoice() {
    const statusEl = document.getElementById('tts-status');
    if (!('speechSynthesis' in window)) {
      statusEl.textContent = 'Audio Online HD aktif (/api/tts). Browser tidak mendukung Web Speech API lokal.';
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja')) || null;
    if (jpVoice) {
      statusEl.textContent = `Audio Online HD (/api/tts) + Suara lokal terdeteksi: ${jpVoice.name} (${jpVoice.lang})`;
    } else {
      statusEl.textContent = 'Menggunakan Audio Online HD (/api/tts). Suara lokal ja-JP Windows/Brave tidak terpasang.';
    }
  }

  if ('speechSynthesis' in window) {
    detectJapaneseVoice();
    window.speechSynthesis.onvoiceschanged = detectJapaneseVoice;
  } else {
    detectJapaneseVoice();
  }

  function speakWithBrowserTTS(text, onEnd) {
    if (!('speechSynthesis' in window)) {
      showToast('Gagal memutar audio. Periksa koneksi internet atau volume perangkat.');
      if (onEnd) onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    if (jpVoice) utter.voice = jpVoice;
    utter.rate = state.speechRate;
    utter.onend = () => { if (onEnd) onEnd(); };
    utter.onerror = () => {
      showToast('Suara browser ja-JP belum tersedia. Pastikan koneksi internet aktif untuk Audio HD.');
      if (onEnd) onEnd();
    };
    setTimeout(() => window.speechSynthesis.speak(utter), 20);
  }

  function playAudioUrl(url, onEnd, onFail) {
    ttsAudioEl.pause();
    ttsAudioEl.currentTime = 0;
    ttsAudioEl.src = url;
    ttsAudioEl.playbackRate = state.speechRate;
    ttsAudioEl.onended = () => {
      ttsAudioEl.onended = null;
      ttsAudioEl.onerror = null;
      if (onEnd) onEnd();
    };
    ttsAudioEl.onerror = () => {
      ttsAudioEl.onended = null;
      ttsAudioEl.onerror = null;
      if (onFail) onFail();
    };
    const p = ttsAudioEl.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (onFail) onFail();
      });
    }
  }

  async function speakJP(text, onEnd) {
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    const reqId = ++activeAudioRequestId;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    ttsAudioEl.pause();

    // 1. Play cached blob URL immediately if already fetched
    if (audioCache.has(cleanText)) {
      playAudioUrl(audioCache.get(cleanText), onEnd, () => speakWithBrowserTTS(cleanText, onEnd));
      return;
    }

    // 2. Try first-party Vercel /api/tts when hosted on http(s)
    if (window.location.protocol.startsWith('http')) {
      try {
        const res = await fetch(`/api/tts?q=${encodeURIComponent(cleanText)}`);
        if (reqId !== activeAudioRequestId) return;
        if (res.ok) {
          const blob = await res.blob();
          if (blob.size > 0) {
            const objUrl = URL.createObjectURL(blob);
            audioCache.set(cleanText, objUrl);
            playAudioUrl(objUrl, onEnd, () => speakWithBrowserTTS(cleanText, onEnd));
            return;
          }
        }
      } catch {
        // Fall through to direct Google TTS / browser TTS
      }
    }

    if (reqId !== activeAudioRequestId) return;

    // 3. Direct Google TTS fallback (works on file:// or local static server without /api)
    const directUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ja&client=tw-ob&q=${encodeURIComponent(cleanText.slice(0, 200))}`;
    playAudioUrl(directUrl, onEnd, () => speakWithBrowserTTS(cleanText, onEnd));
  }

  // Navigation
  function switchTab(tabId) {
    document.querySelectorAll('.nav-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabId}`));
    if (tabId === 'srs') refreshSRSView();
    if (tabId === 'ai') generateAIPrompt('quiz');
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Topbar controls
  function applyPreferences() {
    document.body.classList.toggle('hide-romaji', !state.showRomaji);
    document.body.classList.toggle('dark', state.darkMode);
    document.getElementById('romaji-label').textContent = state.showRomaji ? 'ON' : 'OFF';
    document.getElementById('btn-toggle-romaji').classList.toggle('active', state.showRomaji);
    document.getElementById('speed-label').textContent = state.speechRate === 1 ? '1.0x' : '0.75x';
    document.getElementById('btn-toggle-theme').textContent = state.darkMode ? '☀️' : '🌙';
  }

  document.getElementById('btn-toggle-romaji').addEventListener('click', () => {
    state.showRomaji = !state.showRomaji;
    saveState();
    applyPreferences();
  });

  document.getElementById('btn-toggle-speed').addEventListener('click', () => {
    state.speechRate = state.speechRate === 1.0 ? 0.75 : 1.0;
    saveState();
    applyPreferences();
    showToast(`Kecepatan suara: ${state.speechRate}x`);
  });

  document.getElementById('btn-toggle-theme').addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    saveState();
    applyPreferences();
  });

  function getAllSrsItems() {
    const vocabItems = DATA.vocab.map((v) => ({
      id: v.id,
      deck: v.deck,
      front: v.kanji || v.jp,
      subFront: v.kanji && v.kanji !== v.jp ? `${v.jp} (${v.r})` : v.r,
      audioText: v.jp,
      meaning: v.idn,
      extra: v.kanji && v.kanji !== v.jp ? `Bacaan: ${v.jp}` : '',
      exJp: v.ex,
      exId: v.exId
    }));
    const kanjiItems = DATA.kanji.map((k) => ({
      id: k.id,
      deck: 'kanji',
      front: k.char,
      subFront: `On: ${k.on} | Kun: ${k.kun}`,
      audioText: k.word.split('=')[0].trim(),
      meaning: k.mean,
      extra: `💡 ${k.tip}`,
      exJp: k.word,
      exId: `On: ${k.on} / Kun: ${k.kun}`
    }));
    return [...vocabItems, ...kanjiItems];
  }

  const ALL_SRS_ITEMS = getAllSrsItems();

  function getDueCount(deck = 'all') {
    const now = Date.now();
    return ALL_SRS_ITEMS.filter((item) => {
      if (deck !== 'all' && item.deck !== deck) return false;
      if (deck === 'all' && item.deck === 'kanji') return false; // kanji has its own deck
      const rec = state.srs[item.id];
      return !rec || rec.dueAt <= now;
    }).length;
  }

  function renderTopStats() {
    document.getElementById('stat-streak').textContent = state.streak;
    document.getElementById('stat-xp').textContent = state.xp;
    document.getElementById('srs-due-badge').textContent = getDueCount('all');
  }

  // ==================== 1. ROADMAP ====================
  let currentPhaseFilter = 'all';

  function getCurrentRoadmapDay() {
    for (const item of DATA.roadmap) {
      if (!state.completedDays.includes(item.day)) return item;
    }
    return DATA.roadmap[DATA.roadmap.length - 1];
  }

  function executeRoadmapAction(action) {
    if (!action) return;
    if (action.tab === 'kana') {
      kanaScript = action.sub || 'hiragana';
      kanaRow = action.row || 'a';
      kanaMode = 'learn';
      switchTab('kana');
      renderKana();
    } else if (action.tab === 'srs') {
      activeDeck = action.deck || 'salam';
      switchTab('srs');
      refreshSRSView();
    } else if (action.tab === 'grammar') {
      switchTab('grammar');
      if (typeof action.lesson === 'number') {
        activeGrammarIdx = action.lesson;
        renderGrammarLessons();
      }
    } else if (action.tab === 'roleplay') {
      switchTab('roleplay');
      if (action.id) {
        activeRpId = action.id;
        renderRoleplay();
      }
    } else if (action.tab === 'ai') {
      switchTab('ai');
    }
  }

  function renderRoadmap() {
    const todayItem = getCurrentRoadmapDay();
    document.getElementById('today-title').textContent = `Hari ${todayItem.day}: ${todayItem.title}`;
    document.getElementById('today-desc').textContent = `${todayItem.desc} (Estimasi: ${todayItem.est})`;
    const ul = document.getElementById('today-tasks');
    ul.innerHTML = todayItem.tasks.map((t) => `<li>${t}</li>`).join('');

    document.getElementById('btn-start-today').onclick = () => executeRoadmapAction(todayItem.action);
    document.getElementById('btn-complete-today').onclick = () => {
      if (!state.completedDays.includes(todayItem.day)) {
        state.completedDays.push(todayItem.day);
        recordActivity(30);
        showToast(`Mantap! Hari ${todayItem.day} selesai (+30 XP)`);
        renderRoadmap();
      }
    };

    const doneCount = state.completedDays.length;
    const pct = Math.round((doneCount / DATA.roadmap.length) * 100);
    document.getElementById('roadmap-pct').textContent = `${pct}%`;
    document.getElementById('stat-days-done').textContent = doneCount;
    const mastered = Object.values(state.srs).filter((r) => r.intervalMin >= 1440).length;
    document.getElementById('stat-cards-mastered').textContent = mastered;
    document.getElementById('stat-kana-quiz').textContent = state.kanaQuizPasses;

    const grid = document.getElementById('roadmap-grid');
    const items = DATA.roadmap.filter((d) => currentPhaseFilter === 'all' || String(d.phase) === currentPhaseFilter);
    grid.innerHTML = items
      .map((d) => {
        const isDone = state.completedDays.includes(d.day);
        const isCurrent = d.day === todayItem.day && !isDone;
        return `
          <div class="day-card ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}">
            <div>
              <div class="day-top">
                <strong>Hari ${d.day} • Fase ${d.phase}</strong>
                <span>${isDone ? '✅ Selesai' : d.est}</span>
              </div>
              <h4>${d.title}</h4>
              <p>${d.desc}</p>
            </div>
            <div class="day-actions">
              <button class="btn small primary" data-go-day="${d.day}">Buka</button>
              <button class="btn small secondary" data-toggle-day="${d.day}">${isDone ? 'Batal' : 'Selesai'}</button>
            </div>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-go-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dayObj = DATA.roadmap.find((x) => x.day === Number(btn.dataset.goDay));
        if (dayObj) executeRoadmapAction(dayObj.action);
      });
    });

    grid.querySelectorAll('[data-toggle-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dayNum = Number(btn.dataset.toggleDay);
        const idx = state.completedDays.indexOf(dayNum);
        if (idx >= 0) {
          state.completedDays.splice(idx, 1);
          saveState();
        } else {
          state.completedDays.push(dayNum);
          recordActivity(30);
          showToast(`Hari ${dayNum} ditandai selesai! (+30 XP)`);
        }
        renderRoadmap();
      });
    });
  }

  document.getElementById('phase-filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    currentPhaseFilter = btn.dataset.phase;
    document.querySelectorAll('#phase-filters .chip').forEach((c) => c.classList.toggle('active', c === btn));
    renderRoadmap();
  });

  // ==================== 2. KANA DOJO ====================
  let kanaScript = 'hiragana';
  let kanaMode = 'learn';
  let kanaRow = 'a';
  let activeKanaId = 'a';
  let showGhost = true;

  function renderKana() {
    document.querySelectorAll('#kana-script-switch .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.script === kanaScript));
    document.querySelectorAll('#kana-mode-switch .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === kanaMode));

    const rowSel = document.getElementById('kana-row-selector');
    rowSel.innerHTML = KANA.rows
      .map((r) => `<button class="chip ${r.id === kanaRow ? 'active' : ''}" data-row="${r.id}">${r.label}</button>`)
      .join('');

    rowSel.querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        kanaRow = c.dataset.row;
        const firstInRow = KANA.all.find((k) => k.row === kanaRow);
        if (firstInRow) activeKanaId = firstInRow.id;
        renderKana();
        if (kanaMode === 'quiz') startKanaQuiz();
      });
    });

    document.getElementById('kana-learn-view').classList.toggle('hidden', kanaMode !== 'learn');
    document.getElementById('kana-quiz-view').classList.toggle('hidden', kanaMode !== 'quiz');

    const rowObj = KANA.rows.find((r) => r.id === kanaRow);
    document.getElementById('kana-row-title').textContent = rowObj ? rowObj.label : 'Kana';

    const items = KANA.all.filter((k) => k.row === kanaRow);
    if (!items.some((i) => i.id === activeKanaId) && items.length > 0) {
      activeKanaId = items[0].id;
    }

    const grid = document.getElementById('kana-cards-grid');
    grid.innerHTML = items
      .map((k) => {
        const ch = kanaScript === 'hiragana' ? k.h : k.k;
        return `
          <button class="kana-tile ${k.id === activeKanaId ? 'active' : ''}" data-kid="${k.id}">
            <div class="jp">${ch}</div>
            <div class="rm">${k.r}</div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.kana-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        activeKanaId = tile.dataset.kid;
        renderKanaDetail();
        grid.querySelectorAll('.kana-tile').forEach((t) => t.classList.toggle('active', t.dataset.kid === activeKanaId));
        const item = KANA.all.find((x) => x.id === activeKanaId);
        if (item) speakJP(kanaScript === 'hiragana' ? item.h : item.k);
      });
    });

    renderKanaDetail();
  }

  let strokeAnimToken = 0;

  function getStrokeEntries(ch) {
    const chars = Array.from(String(ch || ''));
    const entries = [];
    let counter = 1;

    chars.forEach((c, idx) => {
      const data = STROKES[c];
      if (!data || !data.p) return;
      let transform = '';
      if (chars.length === 2) {
        transform = idx === 0 ? 'translate(-8, 10) scale(0.72)' : 'translate(42, 34) scale(0.62)';
      }
      data.p.forEach((d, sIdx) => {
        const numInfo = data.n && data.n[sIdx];
        entries.push({
          d,
          transform,
          numX: numInfo ? numInfo[0] : null,
          numY: numInfo ? numInfo[1] : null,
          num: counter++
        });
      });
    });

    return entries;
  }

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs || {}).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function renderStrokeGuide(ch) {
    strokeAnimToken += 1;
    const svg = document.getElementById('stroke-guide-svg');
    const ghost = document.getElementById('canvas-ghost');
    const statusEl = document.getElementById('stroke-anim-status');
    const toggleBtn = document.getElementById('btn-toggle-ghost');
    toggleBtn.textContent = showGhost ? '👁️ Jiplak: ON' : '👁️ Jiplak: OFF';

    svg.style.zIndex = '1';
    svg.innerHTML = '';

    const entries = getStrokeEntries(ch);
    if (entries.length === 0) {
      ghost.textContent = ch;
      ghost.style.opacity = showGhost ? '1' : '0';
      statusEl.textContent = 'Contoh garis tidak tersedia untuk huruf ini.';
      return;
    }

    ghost.style.opacity = '0';
    statusEl.innerHTML = `Total <b>${entries.length} goresan</b>. Ikuti urutan angka atau klik <b>Contoh Tulis</b>.`;

    if (!showGhost) return;

    entries.forEach((entry) => {
      const g = createSvgEl('g', entry.transform ? { transform: entry.transform } : {});
      g.appendChild(createSvgEl('path', { d: entry.d, class: 'stroke-base' }));

      if (entry.numX !== null && entry.numY !== null) {
        const cx = Math.min(102, Math.max(7, entry.numX + 2));
        const cy = Math.min(102, Math.max(7, entry.numY - 3));
        g.appendChild(createSvgEl('circle', { cx, cy, r: 4.5, class: 'stroke-num-bg' }));
        const txt = createSvgEl('text', { x: cx, y: cy, class: 'stroke-num-txt' });
        txt.textContent = entry.num;
        g.appendChild(txt);
      }
      svg.appendChild(g);
    });
  }

  function animateStrokeOrder(ch) {
    const entries = getStrokeEntries(ch);
    const svg = document.getElementById('stroke-guide-svg');
    const statusEl = document.getElementById('stroke-anim-status');
    if (entries.length === 0) {
      showToast('Data urutan goresan belum tersedia.');
      return;
    }

    const token = ++strokeAnimToken;
    svg.style.zIndex = '3';
    svg.innerHTML = '';

    // Background faint outline so learner sees the target shape
    entries.forEach((entry) => {
      const gBg = createSvgEl('g', entry.transform ? { transform: entry.transform } : {});
      gBg.appendChild(createSvgEl('path', { d: entry.d, class: 'stroke-base' }));
      svg.appendChild(gBg);
    });

    const animLayer = createSvgEl('g', {});
    svg.appendChild(animLayer);

    let step = 0;

    function runNextStroke() {
      if (token !== strokeAnimToken) return;
      if (step >= entries.length) {
        statusEl.innerHTML = `✅ Selesai (${entries.length} goresan)! Sekarang coba tulis di kanvas.`;
        setTimeout(() => {
          if (token === strokeAnimToken) renderStrokeGuide(ch);
        }, 1200);
        return;
      }

      const entry = entries[step];
      statusEl.innerHTML = `✍️ <b>Goresan ${entry.num} dari ${entries.length}</b> — ikuti titik merah pelan-pelan...`;

      const gStep = createSvgEl('g', entry.transform ? { transform: entry.transform } : {});
      const pathEl = createSvgEl('path', { d: entry.d, class: 'stroke-anim active-stroke' });
      gStep.appendChild(pathEl);

      // Show stroke number badge at start point
      let numGroup = null;
      if (entry.numX !== null && entry.numY !== null) {
        const cx = Math.min(102, Math.max(7, entry.numX + 2));
        const cy = Math.min(102, Math.max(7, entry.numY - 3));
        numGroup = createSvgEl('g', {});
        numGroup.appendChild(createSvgEl('circle', { cx, cy, r: 4.8, class: 'stroke-num-bg' }));
        const txt = createSvgEl('text', { x: cx, y: cy, class: 'stroke-num-txt' });
        txt.textContent = entry.num;
        numGroup.appendChild(txt);
        gStep.appendChild(numGroup);
      }

      const penDot = createSvgEl('circle', { r: 4.2, class: 'stroke-pen-dot' });
      gStep.appendChild(penDot);
      animLayer.appendChild(gStep);

      const totalLen = Math.max(1, pathEl.getTotalLength());
      pathEl.style.strokeDasharray = `${totalLen}`;
      pathEl.style.strokeDashoffset = `${totalLen}`;

      // Slow readable duration proportional to stroke length (850ms - 1900ms)
      const duration = Math.max(850, Math.min(1900, totalLen * 15));
      const startTime = performance.now();

      function frame(now) {
        if (token !== strokeAnimToken) return;
        const progress = Math.min(1, (now - startTime) / duration);
        // Smooth ease-in-out
        const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        pathEl.style.strokeDashoffset = `${totalLen * (1 - eased)}`;

        const pt = pathEl.getPointAtLength(totalLen * eased);
        penDot.setAttribute('cx', pt.x);
        penDot.setAttribute('cy', pt.y);

        if (progress < 1) {
          requestAnimationFrame(frame);
        } else {
          pathEl.classList.remove('active-stroke');
          penDot.remove();
          step += 1;
          setTimeout(runNextStroke, 450);
        }
      }

      requestAnimationFrame(frame);
    }

    runNextStroke();
  }

  function renderKanaDetail() {
    const item = KANA.all.find((k) => k.id === activeKanaId) || KANA.basic[0];
    const ch = kanaScript === 'hiragana' ? item.h : item.k;
    document.getElementById('kana-active-char').textContent = ch;
    document.getElementById('kana-active-romaji').textContent = item.r;
    document.getElementById('kana-active-tip').textContent = item.tip || '-';
    const mnem = kanaScript === 'hiragana' ? (item.mnemH || item.tip) : (item.mnemK || item.tip);
    document.getElementById('kana-active-mnem').textContent = mnem || 'Perhatikan perubahan tanda petik/kombinasinya.';
    renderStrokeGuide(ch);
    clearKanaCanvas();
  }

  document.getElementById('kana-script-switch').addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    kanaScript = btn.dataset.script;
    renderKana();
    if (kanaMode === 'quiz') startKanaQuiz();
  });

  document.getElementById('kana-mode-switch').addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    kanaMode = btn.dataset.mode;
    renderKana();
    if (kanaMode === 'quiz') startKanaQuiz();
  });

  document.getElementById('btn-speak-kana').addEventListener('click', () => {
    const item = KANA.all.find((k) => k.id === activeKanaId);
    if (item) speakJP(kanaScript === 'hiragana' ? item.h : item.k);
  });

  document.getElementById('btn-play-row').addEventListener('click', () => {
    const items = KANA.all.filter((k) => k.row === kanaRow);
    const text = items.map((k) => (kanaScript === 'hiragana' ? k.h : k.k)).join('、');
    speakJP(text);
  });

  // Canvas drawing
  const canvas = document.getElementById('kana-canvas');
  const ctx = canvas.getContext('2d');
  let drawing = false;

  function clearKanaCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function getCanvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) * canvas.width) / rect.width,
      y: ((clientY - rect.top) * canvas.height) / rect.height
    };
  }

  function startDraw(e) {
    e.preventDefault();
    drawing = true;
    const p = getCanvasPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }

  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = getCanvasPos(e);
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = state.darkMode ? '#eef2f7' : '#1c2430';
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  function endDraw() {
    drawing = false;
  }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  canvas.addEventListener('touchend', endDraw);

  document.getElementById('btn-clear-canvas').addEventListener('click', clearKanaCanvas);
  document.getElementById('btn-animate-stroke').addEventListener('click', () => {
    const item = KANA.all.find((k) => k.id === activeKanaId) || KANA.basic[0];
    const ch = kanaScript === 'hiragana' ? item.h : item.k;
    animateStrokeOrder(ch);
  });
  document.getElementById('btn-toggle-ghost').addEventListener('click', () => {
    showGhost = !showGhost;
    const item = KANA.all.find((k) => k.id === activeKanaId) || KANA.basic[0];
    const ch = kanaScript === 'hiragana' ? item.h : item.k;
    renderStrokeGuide(ch);
  });

  // Kana Quiz
  let kqCorrect = 0;
  let kqWrong = 0;
  let kqCurrent = null;
  let kqLocked = false;

  function getKanaQuizPool() {
    const scope = document.getElementById('kana-quiz-scope').value;
    if (scope === 'row') {
      const list = KANA.all.filter((k) => k.row === kanaRow);
      return list.length >= 4 ? list : KANA.basic.slice(0, 10);
    }
    if (scope === 'basic') return KANA.basic;
    return KANA.all;
  }

  function startKanaQuiz() {
    kqLocked = false;
    const pool = getKanaQuizPool();
    const qType = document.getElementById('kana-quiz-type').value;
    kqCurrent = pool[Math.floor(Math.random() * pool.length)];

    const distractors = [];
    const fallbackPool = pool.length >= 4 ? pool : KANA.basic;
    while (distractors.length < 3) {
      const cand = fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
      if (cand.id !== kqCurrent.id && !distractors.some((d) => d.id === cand.id)) {
        distractors.push(cand);
      }
    }
    const choices = [kqCurrent, ...distractors].sort(() => Math.random() - 0.5);

    const ch = kanaScript === 'hiragana' ? kqCurrent.h : kqCurrent.k;
    const promptEl = document.getElementById('kq-prompt');
    const audioBtn = document.getElementById('kq-audio-btn');
    document.getElementById('kq-feedback').textContent = '';

    if (qType === 'read') {
      promptEl.textContent = ch;
      audioBtn.classList.add('hidden');
    } else if (qType === 'reverse') {
      promptEl.textContent = kqCurrent.r;
      audioBtn.classList.add('hidden');
    } else {
      promptEl.textContent = '🎧';
      audioBtn.classList.remove('hidden');
      audioBtn.onclick = () => speakJP(ch);
      speakJP(ch);
    }

    const optWrap = document.getElementById('kq-options');
    optWrap.innerHTML = choices
      .map((c) => {
        const label = qType === 'read' ? c.r : (kanaScript === 'hiragana' ? c.h : c.k);
        return `<button class="kq-opt" data-cid="${c.id}">${label}</button>`;
      })
      .join('');

    optWrap.querySelectorAll('.kq-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (kqLocked) return;
        kqLocked = true;
        const picked = btn.dataset.cid;
        const ok = picked === kqCurrent.id;
        if (ok) {
          btn.classList.add('correct');
          kqCorrect += 1;
          recordActivity(5);
          document.getElementById('kq-feedback').textContent = `✅ Benar! ${ch} = ${kqCurrent.r}`;
          if ((kqCorrect + kqWrong) % 10 === 0 && kqCorrect > kqWrong) {
            state.kanaQuizPasses += 1;
            saveState();
          }
        } else {
          btn.classList.add('wrong');
          kqWrong += 1;
          optWrap.querySelector(`[data-cid="${kqCurrent.id}"]`)?.classList.add('correct');
          document.getElementById('kq-feedback').textContent = `❌ Kurang tepat. Jawaban benar: ${ch} = ${kqCurrent.r}`;
        }
        speakJP(ch);
        const total = kqCorrect + kqWrong;
        document.getElementById('kq-correct').textContent = kqCorrect;
        document.getElementById('kq-wrong').textContent = kqWrong;
        document.getElementById('kq-acc').textContent = `${total ? Math.round((kqCorrect / total) * 100) : 0}%`;
        setTimeout(() => {
          if (kanaMode === 'quiz') startKanaQuiz();
        }, 1250);
      });
    });
  }

  document.getElementById('btn-start-kana-quiz').addEventListener('click', startKanaQuiz);
  document.getElementById('kana-quiz-type').addEventListener('change', startKanaQuiz);
  document.getElementById('kana-quiz-scope').addEventListener('change', startKanaQuiz);

  // ==================== 3. SRS FLASHCARDS ====================
  let activeDeck = 'salam';
  let srsQueue = [];
  let activeCard = null;
  let cramMode = false;

  function formatInterval(min) {
    if (min < 60) return `${min} menit`;
    if (min < 1440) return `${Math.round(min / 60)} jam`;
    return `${Math.round(min / 1440)} hari`;
  }

  function computeNextSRS(rec, quality) {
    const prev = rec || { reps: 0, intervalMin: 0, ease: 2.5, lapses: 0 };
    let { reps, intervalMin, ease, lapses } = prev;

    if (quality === 1) {
      reps = 0;
      intervalMin = 1;
      lapses += 1;
      ease = Math.max(1.3, ease - 0.2);
    } else if (quality === 2) {
      intervalMin = reps === 0 ? 10 : Math.max(15, Math.round(intervalMin * 1.2));
      reps += 1;
      ease = Math.max(1.3, ease - 0.08);
    } else if (quality === 3) {
      if (reps === 0) intervalMin = 1440;
      else if (reps === 1) intervalMin = 4320;
      else intervalMin = Math.round(intervalMin * ease);
      reps += 1;
    } else {
      if (reps === 0) intervalMin = 5760;
      else intervalMin = Math.round(intervalMin * ease * 1.3);
      reps += 1;
      ease += 0.1;
    }

    return {
      reps,
      intervalMin,
      ease,
      lapses,
      dueAt: Date.now() + intervalMin * 60000
    };
  }

  function buildDeckQueue() {
    const now = Date.now();
    const list = ALL_SRS_ITEMS.filter((item) => {
      if (activeDeck === 'all') return item.deck !== 'kanji';
      return item.deck === activeDeck;
    });
    if (cramMode) return [...list];
    return list.filter((item) => {
      const rec = state.srs[item.id];
      return !rec || rec.dueAt <= now;
    });
  }

  function refreshSRSView() {
    const deckWrap = document.getElementById('deck-selector');
    deckWrap.innerHTML = DATA.decks
      .map((d) => {
        const due = getDueCount(d.id);
        return `<button class="chip ${d.id === activeDeck ? 'active' : ''}" data-deck="${d.id}">${d.icon} ${d.name} (${due})</button>`;
      })
      .join('');

    deckWrap.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDeck = btn.dataset.deck;
        cramMode = false;
        refreshSRSView();
      });
    });

    const deckItems = ALL_SRS_ITEMS.filter((i) => (activeDeck === 'all' ? i.deck !== 'kanji' : i.deck === activeDeck));
    const now = Date.now();
    let dueCount = 0;
    let newCount = 0;
    let masteredCount = 0;
    deckItems.forEach((i) => {
      const r = state.srs[i.id];
      if (!r) {
        newCount += 1;
        dueCount += 1;
      } else {
        if (r.dueAt <= now) dueCount += 1;
        if (r.intervalMin >= 1440) masteredCount += 1;
      }
    });

    document.getElementById('srs-due-count').textContent = dueCount;
    document.getElementById('srs-new-count').textContent = newCount;
    document.getElementById('srs-mastered-count').textContent = masteredCount;
    renderTopStats();

    srsQueue = buildDeckQueue();
    renderVocabBrowser(deckItems);
    showNextCard();
  }

  function renderVocabBrowser(items) {
    const tbl = document.getElementById('vocab-list-table');
    tbl.innerHTML = items
      .map(
        (i) => `
        <div class="vocab-row">
          <strong>${i.front}</strong>
          <span class="romaji-text muted">${i.subFront}</span>
          <span>${i.meaning}</span>
          <button class="btn tiny" data-speak-text="${i.audioText.replace(/"/g, '&quot;')}">🔊</button>
        </div>`
      )
      .join('');

    tbl.querySelectorAll('[data-speak-text]').forEach((b) => {
      b.addEventListener('click', () => speakJP(b.dataset.speakText));
    });
  }

  function showNextCard() {
    const stage = document.getElementById('srs-stage');
    const doneView = document.getElementById('srs-done-view');
    const cardEl = document.getElementById('srs-card');
    cardEl.classList.remove('flipped');
    document.getElementById('srs-reveal-wrap').classList.remove('hidden');
    document.getElementById('srs-rate-wrap').classList.add('hidden');

    if (srsQueue.length === 0) {
      stage.classList.add('hidden');
      doneView.classList.remove('hidden');
      activeCard = null;
      return;
    }

    stage.classList.remove('hidden');
    doneView.classList.add('hidden');
    activeCard = srsQueue[0];

    const deckObj = DATA.decks.find((d) => d.id === activeCard.deck);
    document.getElementById('fc-deck-tag').textContent = deckObj ? deckObj.name : activeCard.deck;
    document.getElementById('fc-front-jp').textContent = activeCard.front;
    document.getElementById('fc-front-romaji').textContent = activeCard.subFront;
    document.getElementById('fc-back-meaning').textContent = activeCard.meaning;
    document.getElementById('fc-back-extra').textContent = activeCard.extra || '';
    document.getElementById('fc-ex-jp').textContent = activeCard.exJp || '';
    document.getElementById('fc-ex-id').textContent = activeCard.exId || '';

    const rec = state.srs[activeCard.id];
    document.getElementById('hint-hard').textContent = `${formatInterval(computeNextSRS(rec, 2).intervalMin)} [2]`;
    document.getElementById('hint-good').textContent = `${formatInterval(computeNextSRS(rec, 3).intervalMin)} [3]`;
    document.getElementById('hint-easy').textContent = `${formatInterval(computeNextSRS(rec, 4).intervalMin)} [4]`;
  }

  function flipCard() {
    if (!activeCard) return;
    const cardEl = document.getElementById('srs-card');
    if (!cardEl.classList.contains('flipped')) {
      cardEl.classList.add('flipped');
      document.getElementById('srs-reveal-wrap').classList.add('hidden');
      document.getElementById('srs-rate-wrap').classList.remove('hidden');
      speakJP(activeCard.audioText);
    }
  }

  function rateCard(quality) {
    if (!activeCard) return;
    const nextRec = computeNextSRS(state.srs[activeCard.id], quality);
    state.srs[activeCard.id] = nextRec;

    if (quality === 1) {
      if (!state.weakIds.includes(activeCard.id)) state.weakIds.push(activeCard.id);
      srsQueue.push(srsQueue.shift());
    } else {
      state.weakIds = state.weakIds.filter((id) => id !== activeCard.id);
      srsQueue.shift();
      recordActivity(quality >= 3 ? 10 : 5);
    }
    saveState();
    refreshSRSView();
  }

  document.getElementById('srs-card').addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    flipCard();
  });
  document.getElementById('btn-srs-flip').addEventListener('click', flipCard);
  document.getElementById('fc-btn-audio').addEventListener('click', (e) => {
    e.stopPropagation();
    if (activeCard) speakJP(activeCard.audioText);
  });
  document.getElementById('fc-btn-ex-audio').addEventListener('click', (e) => {
    e.stopPropagation();
    if (activeCard && activeCard.exJp) speakJP(activeCard.exJp.split('=')[0].trim());
  });
  document.querySelectorAll('.rate-btn').forEach((btn) => {
    btn.addEventListener('click', () => rateCard(Number(btn.dataset.quality)));
  });
  document.getElementById('btn-srs-cram').addEventListener('click', () => {
    cramMode = true;
    refreshSRSView();
  });

  // Keyboard shortcuts for SRS
  window.addEventListener('keydown', (e) => {
    const srsPanel = document.getElementById('tab-srs');
    if (!srsPanel.classList.contains('active') || !activeCard) return;
    if (e.code === 'Space') {
      e.preventDefault();
      flipCard();
    } else if (['1', '2', '3', '4'].includes(e.key)) {
      if (document.getElementById('srs-card').classList.contains('flipped')) {
        rateCard(Number(e.key));
      }
    }
  });

  // ==================== 4. GRAMMAR & PARTICLE LAB ====================
  let activeGrammarIdx = 0;
  let grammarMode = 'lessons';
  let drillList = [...DATA.grammarDrills];
  let drillIdx = 0;
  let drillScore = 0;

  function renderGrammarLessons() {
    const side = document.getElementById('grammar-sidebar');
    side.innerHTML = DATA.grammarLessons
      .map((g, idx) => `<button class="grammar-nav-item ${idx === activeGrammarIdx ? 'active' : ''}" data-gidx="${idx}">${g.title}</button>`)
      .join('');

    side.querySelectorAll('.grammar-nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeGrammarIdx = Number(btn.dataset.gidx);
        renderGrammarLessons();
      });
    });

    const lesson = DATA.grammarLessons[activeGrammarIdx];
    const detail = document.getElementById('grammar-detail');
    detail.innerHTML = `
      <span class="pill-tag">${lesson.tag}</span>
      <h2>${lesson.title}</h2>
      <p>${lesson.summary}</p>
      <div class="formula-box">Pola: ${lesson.formula}</div>
      <h3>Contoh Kalimat</h3>
      ${lesson.examples
        .map(
          (ex) => `
          <div class="example-card">
            <div>
              <div class="ex-jp">${ex.jp}</div>
              <div class="romaji-text muted-small">${ex.r}</div>
              <div>${ex.idn}</div>
            </div>
            <button class="btn small secondary" data-speak-g="${ex.jp.replace(/"/g, '&quot;')}">🔊</button>
          </div>`
        )
        .join('')}
      <div class="guide-banner"><strong>💡 Tips Cepat:</strong> <span>${lesson.tip}</span></div>
    `;

    detail.querySelectorAll('[data-speak-g]').forEach((b) => {
      b.addEventListener('click', () => speakJP(b.dataset.speakG));
    });
  }

  function renderGrammarDrill() {
    document.getElementById('gd-total').textContent = drillList.length;
    document.getElementById('gd-score').textContent = drillScore;
    const stage = document.getElementById('gd-stage');

    if (drillIdx >= drillList.length) {
      stage.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🏆</div>
          <h3>Latihan Selesai! Skor: ${drillScore}/${drillList.length}</h3>
          <p>Hebat! Kamu sudah melatih partikel inti dan urutan kata bahasa Jepang.</p>
          <button id="btn-gd-restart" class="btn primary">🔄 Ulangi Latihan</button>
        </div>
      `;
      document.getElementById('btn-gd-restart').addEventListener('click', resetGrammarDrills);
      return;
    }

    document.getElementById('gd-idx').textContent = drillIdx + 1;
    const item = drillList[drillIdx];

    if (item.type === 'particle') {
      stage.innerHTML = `
        <span class="pill-tag">Pilih Partikel yang Tepat</span>
        <div class="kq-prompt" style="font-size:2rem">${item.prompt}</div>
        <div class="romaji-text muted" style="margin-bottom:6px">${item.r}</div>
        <div style="margin-bottom:14px">Arti: <strong>${item.idn}</strong></div>
        <div class="kq-options">
          ${item.choices.map((c) => `<button class="kq-opt" data-ans="${c}">${c}</button>`).join('')}
        </div>
        <div id="gd-feedback" class="quiz-feedback"></div>
      `;

      let locked = false;
      stage.querySelectorAll('.kq-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          const ok = btn.dataset.ans === item.answer;
          if (ok) {
            btn.classList.add('correct');
            drillScore += 1;
            recordActivity(10);
            document.getElementById('gd-feedback').textContent = `✅ Benar! ${item.explain}`;
          } else {
            btn.classList.add('wrong');
            stage.querySelector(`[data-ans="${item.answer}"]`)?.classList.add('correct');
            document.getElementById('gd-feedback').textContent = `❌ Jawaban benar: "${item.answer}". ${item.explain}`;
          }
          speakJP(item.prompt.replace('___', item.answer));
          setTimeout(() => {
            drillIdx += 1;
            renderGrammarDrill();
          }, 1600);
        });
      });
    } else {
      // Scramble sentence
      const pool = [...item.tiles, ...(item.distractors || [])].sort(() => Math.random() - 0.5);
      const selected = [];

      stage.innerHTML = `
        <span class="pill-tag">Susun Kalimat (Ingat: Kata kerja di belakang!)</span>
        <h3 style="margin:8px 0">"${item.idn}"</h3>
        <div id="scramble-answer" class="scramble-answer"><span class="muted-small">Klik potongan kata di bawah sesuai urutan...</span></div>
        <div id="tile-pool" class="tile-pool"></div>
        <div style="display:flex;gap:8px;justify-content:center">
          <button id="btn-scr-clear" class="btn secondary small">🧹 Ulangi Susunan</button>
          <button id="btn-scr-check" class="btn primary small">✅ Cek Jawaban</button>
        </div>
        <div id="gd-feedback" class="quiz-feedback"></div>
      `;

      function updateScrambleUI() {
        const ansBox = document.getElementById('scramble-answer');
        const poolBox = document.getElementById('tile-pool');
        ansBox.innerHTML = selected.length
          ? selected.map((w, i) => `<button class="word-tile" data-rm="${i}">${w}</button>`).join('')
          : '<span class="muted-small">Klik potongan kata di bawah sesuai urutan...</span>';

        poolBox.innerHTML = pool
          .map((w, idx) => {
            const usedCount = selected.filter((x) => x === w).length;
            const totalCount = pool.slice(0, idx + 1).filter((x) => x === w).length;
            const isUsed = totalCount <= usedCount;
            return `<button class="word-tile" data-add="${w}" ${isUsed ? 'disabled style="opacity:0.35"' : ''}>${w}</button>`;
          })
          .join('');

        ansBox.querySelectorAll('[data-rm]').forEach((b) => {
          b.addEventListener('click', () => {
            selected.splice(Number(b.dataset.rm), 1);
            updateScrambleUI();
          });
        });

        poolBox.querySelectorAll('[data-add]').forEach((b) => {
          b.addEventListener('click', () => {
            selected.push(b.dataset.add);
            updateScrambleUI();
          });
        });
      }

      updateScrambleUI();

      document.getElementById('btn-scr-clear').addEventListener('click', () => {
        selected.length = 0;
        updateScrambleUI();
      });

      document.getElementById('btn-scr-check').addEventListener('click', () => {
        const built = selected.join('');
        const fb = document.getElementById('gd-feedback');
        if (built === item.jp) {
          drillScore += 1;
          recordActivity(15);
          fb.textContent = `✅ Sempurna! ${item.jp}`;
          speakJP(item.jp);
          setTimeout(() => {
            drillIdx += 1;
            renderGrammarDrill();
          }, 1500);
        } else {
          fb.textContent = `❌ Belum pas. Urutan yang benar: ${item.jp}`;
          speakJP(item.jp);
        }
      });
    }
  }

  function resetGrammarDrills() {
    drillList = [...DATA.grammarDrills].sort(() => Math.random() - 0.5);
    drillIdx = 0;
    drillScore = 0;
    renderGrammarDrill();
  }

  document.getElementById('grammar-mode-switch').addEventListener('click', (e) => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    grammarMode = btn.dataset.gmode;
    document.querySelectorAll('#grammar-mode-switch .seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.getElementById('grammar-lessons-view').classList.toggle('hidden', grammarMode !== 'lessons');
    document.getElementById('grammar-drill-view').classList.toggle('hidden', grammarMode !== 'drill');
    if (grammarMode === 'drill') renderGrammarDrill();
  });

  document.getElementById('btn-gd-reset').addEventListener('click', resetGrammarDrills);

  // ==================== 5. ROLEPLAY & SHADOWING ====================
  let activeRpId = DATA.dialogues[0].id;
  let hideSpeakerB = false;

  function renderRoleplay() {
    const listEl = document.getElementById('rp-list');
    listEl.innerHTML = DATA.dialogues
      .map((d) => `<button class="rp-item ${d.id === activeRpId ? 'active' : ''}" data-rpid="${d.id}"><strong>${d.title}</strong><div class="muted-small">${d.level}</div></button>`)
      .join('');

    listEl.querySelectorAll('.rp-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRpId = btn.dataset.rpid;
        renderRoleplay();
      });
    });

    const dlg = DATA.dialogues.find((d) => d.id === activeRpId) || DATA.dialogues[0];
    document.getElementById('rp-level').textContent = dlg.level;
    document.getElementById('rp-title').textContent = dlg.title;
    document.getElementById('rp-context').textContent = dlg.context;

    const linesEl = document.getElementById('rp-lines');
    linesEl.innerHTML = dlg.lines
      .map(
        (ln, i) => `
        <div class="rp-line ${ln.sp === 'B' ? 'sp-b' : ''} ${hideSpeakerB && ln.sp === 'B' ? 'masked' : ''}" id="rp-line-${i}">
          <div>
            <div class="rp-speaker">${ln.name} (${ln.sp === 'B' ? 'Peran Kamu' : 'Lawan Bicara'})</div>
            <div class="rp-jp">${ln.jp}</div>
            <div class="romaji-text muted-small">${ln.r}</div>
            <div class="muted-small">${ln.idn}</div>
          </div>
          <button class="btn small secondary" data-rp-speak="${i}">🔊</button>
        </div>`
      )
      .join('');

    linesEl.querySelectorAll('[data-rp-speak]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.rpSpeak);
        speakJP(dlg.lines[idx].jp);
      });
    });
  }

  document.getElementById('btn-rp-hide-b').addEventListener('click', () => {
    hideSpeakerB = !hideSpeakerB;
    document.getElementById('btn-rp-hide-b').textContent = hideSpeakerB
      ? '👁️ Tampilkan Lagi Teks Kamu'
      : '🙈 Mode Roleplay (Sembunyikan Teks Kamu)';
    renderRoleplay();
  });

  document.getElementById('btn-rp-play-all').addEventListener('click', () => {
    const dlg = DATA.dialogues.find((d) => d.id === activeRpId);
    if (!dlg) return;
    let idx = 0;
    function nextLine() {
      document.querySelectorAll('.rp-line').forEach((el) => el.classList.remove('playing'));
      if (idx >= dlg.lines.length) {
        recordActivity(10);
        return;
      }
      const lineEl = document.getElementById(`rp-line-${idx}`);
      if (lineEl) lineEl.classList.add('playing');
      const text = dlg.lines[idx].jp;
      idx += 1;
      speakJP(text, () => setTimeout(nextLine, 350));
    }
    nextLine();
  });

  // Optional Speech Recognition Check
  document.getElementById('btn-voice-test').addEventListener('click', () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const out = document.getElementById('voice-result');
    if (!SpeechRec) {
      out.textContent = 'Browser ini tidak mendukung SpeechRecognition (coba Chrome/Edge di desktop).';
      return;
    }
    const rec = new SpeechRec();
    rec.lang = 'ja-JP';
    rec.interimResults = false;
    out.textContent = '🎙️ Mendengarkan... ucapkan kalimat Jepang!';
    rec.onresult = (ev) => {
      const transcript = ev.results[0][0].transcript;
      out.textContent = `Terdeteksi: "${transcript}"`;
      recordActivity(10);
    };
    rec.onerror = (ev) => {
      out.textContent = `Izin mikrofon atau suara tidak tertangkap (${ev.error}).`;
    };
    rec.start();
  });

  // ==================== 6. AI TUTOR HUB ====================
  function generateAIPrompt(kind) {
    const todayDay = getCurrentRoadmapDay();
    const masteredCount = Object.values(state.srs).filter((r) => r.intervalMin >= 1440).length;
    const weakWords = state.weakIds
      .map((id) => ALL_SRS_ITEMS.find((x) => x.id === id))
      .filter(Boolean)
      .slice(0, 8)
      .map((x) => `${x.front} (${x.meaning})`);

    const header = `Halo Sensei! Aku belajar bahasa Jepang dari 0 pakai aplikasi NihongoZero.
Progresku saat ini:
- Hari Roadmap: Hari ${todayDay.day} (${todayDay.title})
- Hari selesai: ${state.completedDays.length}/30 | Kartu SRS dikuasai: ${masteredCount} | XP: ${state.xp}
- Mode Romaji: ${state.showRomaji ? 'Masih ON (masih pemula)' : 'Sudah OFF (mulai baca Kana)'}
- Kata yang masih sering lupa: ${weakWords.length ? weakWords.join(', ') : 'Belum ada / lancar'}`;

    let task = '';
    if (kind === 'quiz') {
      task = `Tolong buatkan aku 5 soal latihan cepat (campuran baca Hiragana/Katakana atau kosakata + buat 1 kalimat) yang sesuai level Hari ${todayDay.day}. Tunggu jawabanku dulu baru dikoreksi dan beri penjelasan singkat!`;
    } else if (kind === 'roleplay') {
      task = `Ayo kita roleplay percakapan bahasa Jepang pendek (4-5 giliran) sesuai level Hari ${todayDay.day}! Kamu jadi orang Jepang yang bicara dengan kalimat pendek & sopan (sertakan Hiragana + artinya jika perlu), lalu tunggu balasanku dan koreksi kalau ada partikel yang salah.`;
    } else if (kind === 'weak') {
      task = `Tolong bantu aku menghafal kata-kata yang sering aku lupa di atas dengan cara: 1) jembatan keledai yang unik, dan 2) contoh kalimat super pendek sehari-hari, lalu uji aku satu per satu.`;
    } else {
      task = `Aku mau menulis 3 kalimat bahasa Jepang tentang kegiatanku hari ini. Tolong koreksi tata bahasa & partikelnya dengan ramah, jelaskan kenapa salah/benar, dan beri versi yang paling natural dipakai orang Jepang:\n1. [tulis kalimatmu di sini]\n2. \n3. `;
    }

    document.getElementById('ai-prompt-output').value = `${header}\n\nPermintaan latihan:\n${task}`;
  }

  document.querySelectorAll('.prompt-presets button').forEach((btn) => {
    btn.addEventListener('click', () => generateAIPrompt(btn.dataset.prompt));
  });

  document.getElementById('btn-copy-prompt').addEventListener('click', async () => {
    const ta = document.getElementById('ai-prompt-output');
    try {
      await navigator.clipboard.writeText(ta.value);
      document.getElementById('copy-status').textContent = '✅ Tersalin! Tinggal paste di chat ini.';
    } catch {
      ta.select();
      document.execCommand('copy');
      document.getElementById('copy-status').textContent = '✅ Tersalin!';
    }
  });

  // Export / Import / Reset
  document.getElementById('btn-export-data').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nihongozero-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('input-import-data').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = Object.assign(defaultState(), parsed);
        saveState();
        initUI();
        showToast('Data belajar berhasil dipulihkan!');
      } catch {
        showToast('File backup tidak valid.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-reset-all').addEventListener('click', () => {
    if (confirm('Yakin ingin menghapus semua progres belajar dan mengulang dari Hari 1?')) {
      state = defaultState();
      saveState();
      initUI();
      showToast('Semua progres telah direset.');
    }
  });

  function initUI() {
    applyPreferences();
    renderTopStats();
    renderRoadmap();
    renderKana();
    refreshSRSView();
    renderGrammarLessons();
    renderRoleplay();
    generateAIPrompt('quiz');
  }

  initUI();
})();
