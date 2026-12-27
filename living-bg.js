/* ==========================================================================
   DuW Lernen — Living Editorial Backgrounds Engine
   Transforms the 9 classical editorial photographs into calm, living scenes:
   - Subtle GPU Ken Burns camera drift
   - Scene-choreographed HTML5 canvas atmospherics (raindrops, warm steam,
     golden sunbeams, floating dust motes, ceramic & brass light glints)
   - Cross-fading blurred ambient page backdrop synced to the active photo
   ========================================================================== */

(function () {
  'use strict';

  const ANIM_KEY = 'duw_anim_bg_v1';

  let enabled = true;
  try {
    const saved = localStorage.getItem(ANIM_KEY);
    if (saved === '0') enabled = false;
    else if (saved === null && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      enabled = false;
    }
  } catch (_) {}

  // Identify which editorial scene a given image URL corresponds to
  function detectScene(src) {
    if (!src) return 'sunbeams';
    if (src.includes('rain-window')) return 'rain';
    if (src.includes('cafe')) return 'cafe';
    if (src.includes('coins')) return 'coins';
    if (src.includes('marbles')) return 'marbles';
    if (src.includes('handwriting')) return 'lens';
    if (src.includes('grid-tiles')) return 'tiles';
    if (src.includes('study-books')) return 'books';
    if (src.includes('atlas-globe')) return 'globe';
    if (src.includes('dice')) return 'dice';
    if (src.includes('hourglass')) return 'hourglass';
    if (src.includes('crystal')) return 'crystal';
    return 'sunbeams';
  }

  // -------------------- Particle / Atmosphere Factories --------------------

  function createRainState() {
    const drops = [];
    for (let i = 0; i < 28; i++) {
      drops.push({
        x: Math.random(),
        y: Math.random(),
        len: 0.06 + Math.random() * 0.11,
        speed: 0.09 + Math.random() * 0.16,
        r: 1.2 + Math.random() * 1.6,
        wobble: Math.random() * Math.PI * 2,
        alpha: 0.36 + Math.random() * 0.38
      });
    }
    const steam = [];
    for (let i = 0; i < 9; i++) {
      steam.push({
        phase: Math.random(),
        xOff: (Math.random() - 0.5) * 0.04,
        sway: 0.012 + Math.random() * 0.015,
        size: 10 + Math.random() * 16
      });
    }
    return { drops, steam };
  }

  function createSteamState() {
    const wisps = [];
    for (let i = 0; i < 12; i++) {
      wisps.push({
        phase: Math.random(),
        xOff: (Math.random() - 0.5) * 0.045,
        sway: 0.014 + Math.random() * 0.018,
        size: 12 + Math.random() * 18
      });
    }
    const motes = createMotes(12);
    return { wisps, motes };
  }

  function createMotes(count) {
    const motes = [];
    for (let i = 0; i < count; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.35) * 0.018,
        vy: -0.008 - Math.random() * 0.015,
        r: 1.2 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.38
      });
    }
    return motes;
  }

  function createCoinsState() {
    return {
      motes: createMotes(14),
      glints: [
        { x: 0.38, y: 0.62, phase: 0.4, speed: 0.48 },
        { x: 0.52, y: 0.39, phase: 2.3, speed: 0.42 },
        { x: 0.63, y: 0.55, phase: 4.1, speed: 0.52 }
      ]
    };
  }

  function buildStateFor(scene) {
    if (scene === 'rain') return createRainState();
    if (scene === 'cafe') return createSteamState();
    if (scene === 'coins') return createCoinsState();
    if (scene === 'hourglass') {
      const grains = [];
      for (let i = 0; i < 16; i++) {
        grains.push({
          phase: Math.random(),
          xOff: (Math.random() - 0.5) * 0.014,
          r: 1.0 + Math.random() * 1.1
        });
      }
      return { motes: createMotes(12), grains };
    }
    if (scene === 'crystal') {
      return {
        motes: createMotes(14),
        prisms: [
          { x: 0.48, y: 0.44, phase: 0.3, speed: 0.42 },
          { x: 0.58, y: 0.56, phase: 2.1, speed: 0.36 },
          { x: 0.39, y: 0.52, phase: 4.0, speed: 0.48 }
        ]
      };
    }
    return { motes: createMotes(16) };
  }

  // -------------------- Scene Renderers --------------------

  function drawSoftMotes(ctx, w, h, motes, t, dt, tint) {
    for (const m of motes) {
      m.x = (m.x + m.vx * dt + 1) % 1;
      m.y = (m.y + m.vy * dt + 1) % 1;
      const pulse = 0.55 + 0.45 * Math.sin(t * 1.1 + m.phase);
      const px = m.x * w;
      const py = m.y * h;
      const rad = m.r * (0.9 + 0.2 * pulse);
      const grad = ctx.createRadialGradient(px, py, 0, px, py, rad * 2.4);
      grad.addColorStop(0, `rgba(${tint}, ${(m.alpha * pulse).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${tint}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, rad * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawSunbeams(ctx, w, h, t, warmRgba) {
    ctx.save();
    const sway = Math.sin(t * 0.32) * w * 0.06;
    for (let i = 0; i < 2; i++) {
      const startX = w * (0.12 + i * 0.34) + sway * (i === 0 ? 1 : -0.7);
      const beamW = w * (0.28 + i * 0.08);
      const grad = ctx.createLinearGradient(startX, 0, startX + w * 0.24, h);
      const a = 0.09 + 0.05 * Math.sin(t * 0.45 + i * 1.8);
      grad.addColorStop(0, `rgba(${warmRgba}, ${a.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${warmRgba}, ${(a * 0.45).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${warmRgba}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(startX, 0);
      ctx.lineTo(startX + beamW, 0);
      ctx.lineTo(startX + beamW + w * 0.32, h);
      ctx.lineTo(startX + w * 0.22, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSteam(ctx, w, h, wisps, cxNorm, cyNorm, t, dt) {
    for (const s of wisps) {
      s.phase = (s.phase + dt * 0.17) % 1;
      const p = s.phase;
      const fade = Math.sin(p * Math.PI);
      const px = (cxNorm + s.xOff + Math.sin(p * 4.5 + t * 0.8) * (s.sway || 0.014)) * w;
      const py = (cyNorm - p * 0.34) * h;
      const rad = s.size * (0.8 + p * 1.3);
      if (!Number.isFinite(px) || !Number.isFinite(py) || !Number.isFinite(rad) || rad <= 0) continue;
      const grad = ctx.createRadialGradient(px, py, 0, px, py, rad);
      grad.addColorStop(0, `rgba(255, 252, 246, ${(0.34 * fade).toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(255, 250, 242, ${(0.14 * fade).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 251, 244, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawGlint(ctx, px, py, radius, alpha) {
    if (alpha <= 0.01) return;
    const grad = ctx.createRadialGradient(px, py, 0, px, py, radius);
    grad.addColorStop(0, `rgba(255, 250, 232, ${alpha.toFixed(3)})`);
    grad.addColorStop(0.45, `rgba(255, 236, 194, ${(alpha * 0.38).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(255, 236, 194, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle editorial brass star cross when gleam peaks
    if (alpha > 0.16) {
      const arm = radius * 0.52;
      ctx.save();
      ctx.strokeStyle = `rgba(255, 251, 238, ${(alpha * 0.7).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(px - arm, py);
      ctx.lineTo(px + arm, py);
      ctx.moveTo(px, py - arm);
      ctx.lineTo(px, py + arm);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawSceneFrame(inst, t, dt) {
    const { ctx, w, h, scene, state } = inst;
    ctx.clearRect(0, 0, w, h);

    if (scene === 'rain') {
      // Subtle trickling droplets on upper window panes (y: 0..0.78)
      ctx.lineCap = 'round';
      for (const d of state.drops) {
        d.y += d.speed * dt;
        if (d.y > 0.78) {
          d.y = -0.05;
          d.x = Math.random();
        }
        const px = (d.x + Math.sin(t * 1.4 + d.wobble) * 0.003) * w;
        const py = d.y * h;
        const tail = d.len * h;
        const grad = ctx.createLinearGradient(px, py - tail, px, py);
        grad.addColorStop(0, 'rgba(255, 253, 248, 0)');
        grad.addColorStop(1, `rgba(255, 252, 245, ${d.alpha.toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = d.r;
        ctx.beginPath();
        ctx.moveTo(px, py - tail);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 253, 248, ${(d.alpha * 1.25).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, d.r * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      // Delicate tea steam above ceramic cup on right sill
      drawSteam(ctx, w, h, state.steam, 0.63, 0.66, t, dt);
      return;
    }

    if (scene === 'cafe') {
      // Rising espresso steam over cup (upper-left center) + gentle sunlit sway
      drawSunbeams(ctx, w, h, t, '255, 240, 210');
      drawSteam(ctx, w, h, state.wisps, 0.39, 0.34, t, dt);
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 244, 220');
      return;
    }

    if (scene === 'coins') {
      drawSunbeams(ctx, w, h, t, '255, 236, 192');
      for (const g of state.glints) {
        const wave = Math.max(0, Math.sin(t * g.speed + g.phase));
        const sharp = wave * wave * wave;
        drawGlint(ctx, g.x * w, g.y * h, 26 + sharp * 18, 0.36 * sharp);
      }
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 240, 204');
      return;
    }

    if (scene === 'lens') {
      // Soft caustic gleam moving across the brass magnifying glass
      drawSunbeams(ctx, w, h, t, '255, 242, 214');
      const gx = (0.58 + Math.sin(t * 0.55) * 0.04) * w;
      const gy = (0.46 + Math.cos(t * 0.45) * 0.03) * h;
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.9);
      drawGlint(ctx, gx, gy, 34, 0.24 * pulse);
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 246, 224');
      return;
    }

    if (scene === 'tiles') {
      // Diagonal warm ceramic sheen gliding slowly over the 3x3 tiles
      const sweep = ((t * 0.14) % 1.8) - 0.4;
      const sx = sweep * w;
      const grad = ctx.createLinearGradient(sx - w * 0.28, 0, sx + w * 0.28, h);
      grad.addColorStop(0, 'rgba(255, 249, 238, 0)');
      grad.addColorStop(0.5, 'rgba(255, 249, 238, 0.18)');
      grad.addColorStop(1, 'rgba(255, 249, 238, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 246, 228');
      return;
    }

    if (scene === 'books') {
      drawSunbeams(ctx, w, h, t, '255, 238, 200');
      const bx = (0.45 + Math.sin(t * 0.5) * 0.07) * w;
      const by = 0.35 * h;
      drawGlint(ctx, bx, by, 30, 0.22 * (0.5 + 0.5 * Math.sin(t * 0.75)));
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 244, 218');
      return;
    }

    if (scene === 'hourglass') {
      drawSunbeams(ctx, w, h, t, '255, 239, 204');
      for (const gr of state.grains) {
        gr.phase = (gr.phase + dt * 0.45) % 1;
        const px = (0.5 + gr.xOff) * w;
        const py = (0.46 + gr.phase * 0.26) * h;
        const a = Math.sin(gr.phase * Math.PI) * 0.55;
        ctx.fillStyle = `rgba(244, 224, 178, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, gr.r, 0, Math.PI * 2);
        ctx.fill();
      }
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 245, 220');
      return;
    }

    if (scene === 'crystal') {
      drawSunbeams(ctx, w, h, t, '255, 246, 226');
      for (const pr of state.prisms) {
        const wave = Math.max(0, Math.sin(t * pr.speed + pr.phase));
        const sharp = wave * wave * wave;
        drawGlint(ctx, pr.x * w, pr.y * h, 28 + sharp * 20, 0.34 * sharp);
      }
      drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 249, 235');
      return;
    }

    // marbles, globe, dice, fallback: warm breathing morning sunbeams + drifting sunlit motes
    drawSunbeams(ctx, w, h, t, '255, 240, 208');
    drawSoftMotes(ctx, w, h, state.motes, t, dt, '255, 245, 222');
  }

  // -------------------- Ambient Full-Page Blurred Photo Backdrop --------------------

  const ambientEl = document.createElement('div');
  ambientEl.className = 'ambient-backdrop';
  ambientEl.setAttribute('aria-hidden', 'true');
  ambientEl.innerHTML = '<div class="ambient-layer is-a"></div><div class="ambient-layer is-b"></div>';
  document.body.prepend(ambientEl);

  const layerA = ambientEl.querySelector('.is-a');
  const layerB = ambientEl.querySelector('.is-b');
  let activeLayer = 'a';
  let currentAmbientSrc = '';

  function setAmbientPhoto(src) {
    if (!src || src === currentAmbientSrc) return;
    currentAmbientSrc = src;
    const next = activeLayer === 'a' ? layerB : layerA;
    const prev = activeLayer === 'a' ? layerA : layerB;
    next.style.backgroundImage = `url("${src}")`;
    next.classList.add('is-visible');
    prev.classList.remove('is-visible');
    activeLayer = activeLayer === 'a' ? 'b' : 'a';
  }

  // -------------------- Managed Living Media Slots --------------------

  const slots = [];

  function attachSlot(containerSelector, imgSelector) {
    const container = document.querySelector(containerSelector);
    const img = document.querySelector(imgSelector);
    if (!container || !img) return;

    container.classList.add('living-media');
    img.classList.add('living-img');

    const canvas = document.createElement('canvas');
    canvas.className = 'living-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    // Insert right after the img so scrim & badges stay crisp on top
    img.insertAdjacentElement('afterend', canvas);

    const ctx = canvas.getContext('2d');
    const scene = detectScene(img.getAttribute('src'));
    const inst = {
      container,
      img,
      canvas,
      ctx,
      w: 320,
      h: 160,
      scene,
      state: buildStateFor(scene)
    };

    function syncScene() {
      const src = img.getAttribute('src') || '';
      const nextScene = detectScene(src);
      if (nextScene !== inst.scene) {
        inst.scene = nextScene;
        inst.state = buildStateFor(nextScene);
      }
      // If this container's view is active, sync ambient backdrop too
      const parentView = container.closest('.view');
      if (parentView && parentView.classList.contains('view-active')) {
        setAmbientPhoto(src);
      }
    }

    const obs = new MutationObserver(syncScene);
    obs.observe(img, { attributes: true, attributeFilter: ['src'] });

    slots.push(inst);
  }

  function resizeSlots() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const s of slots) {
      const rect = s.container.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) continue;
      const nw = Math.round(rect.width * dpr);
      const nh = Math.round(rect.height * dpr);
      if (s.canvas.width !== nw || s.canvas.height !== nh) {
        s.canvas.width = nw;
        s.canvas.height = nh;
      }
      s.w = nw;
      s.h = nh;
    }
  }

  // -------------------- Animation Loop --------------------

  let rafId = null;
  let lastTs = 0;

  function tick(ts) {
    if (!enabled) {
      rafId = null;
      return;
    }
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
    lastTs = ts;
    const t = ts / 1000;

    if (!document.hidden) {
      for (const s of slots) {
        const parentView = s.container.closest('.view');
        if (parentView && !parentView.classList.contains('view-active')) continue;
        const rect = s.container.getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) continue;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const nw = Math.round(rect.width * dpr);
        const nh = Math.round(rect.height * dpr);
        if (s.canvas.width !== nw || s.canvas.height !== nh) {
          s.canvas.width = nw;
          s.canvas.height = nh;
          s.w = nw;
          s.h = nh;
        }
        drawSceneFrame(s, t, dt);
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  function applyEnabledState(next) {
    enabled = Boolean(next);
    document.documentElement.classList.toggle('living-off', !enabled);
    try { localStorage.setItem(ANIM_KEY, enabled ? '1' : '0'); } catch (_) {}

    if (enabled) {
      lastTs = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    } else {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      for (const s of slots) {
        s.ctx.clearRect(0, 0, s.w, s.h);
      }
    }
  }

  function init() {
    attachSlot('#view-home .hero-media', '#hero-img');
    attachSlot('#view-quiz .card-media', '#card-img');
    attachSlot('#view-summary .summary-media', '#summary-img');

    const heroImg = document.getElementById('hero-img');
    if (heroImg && heroImg.getAttribute('src')) {
      setAmbientPhoto(heroImg.getAttribute('src'));
    }

    resizeSlots();
    window.addEventListener('resize', resizeSlots, { passive: true });
    applyEnabledState(enabled);
  }

  // Expose tiny clean API for app.js
  window.DUW_LIVING = {
    isEnabled: () => enabled,
    setEnabled: applyEnabledState,
    setAmbient: setAmbientPhoto,
    refreshActive() {
      const activeView = document.querySelector('.view.view-active');
      if (!activeView) return;
      const img = activeView.querySelector('.living-img');
      if (img && img.getAttribute('src')) {
        setAmbientPhoto(img.getAttribute('src'));
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
