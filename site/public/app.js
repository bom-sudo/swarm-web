(function () {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = reducedMotionQuery.matches;

  /* ========================================================================
   * 1. PLAYGROUND & CODE SNIPPET GENERATOR
   * ===================================================================== */

  const PRESETS = {
    sky: {
      colors: ['#38bdf8', '#818cf8', '#f472b6'],
      shape: 'dot',
      interaction: 'repel',
      links: true,
      speed: 1,
      size: 2,
      label: 'Sky Glow',
      thai: 'สีฟ้าอมม่วง',
    },
    solar: {
      colors: ['#facc15', '#fb923c', '#f43f5e'],
      shape: 'triangle',
      interaction: 'repel',
      links: false,
      speed: 1.5,
      size: 2,
      label: 'Amber Drift',
      thai: 'สีทองส้ม',
    },
    emerald: {
      colors: ['#34d399', '#2dd4bf', '#38bdf8'],
      shape: 'dot',
      interaction: 'attract',
      links: true,
      speed: 1,
      size: 2,
      label: 'Emerald Mesh',
      thai: 'สีเขียวมรกต',
    },
    mono: {
      colors: ['#ffffff', '#94a3b8'],
      shape: 'dot',
      interaction: 'repel',
      links: true,
      speed: 0.5,
      size: 1.4,
      label: 'Starlight Mono',
      thai: 'สีขาวคลีน',
    },
  };

  const state = {
    interaction: 'repel',
    shape: 'dot',
    preset: 'sky',
    links: true,
    speed: 1,
    paused: false,
    tab: 'html',
  };

  const heroSwarm = document.getElementById('hero-swarm');
  const snippetCode = document.getElementById('snippet-code');
  const copyBtn = document.getElementById('copy-snippet');
  const toggleLinksBtn = document.getElementById('toggle-links');
  const cycleSpeedBtn = document.getElementById('cycle-speed');
  const togglePauseBtn = document.getElementById('toggle-pause');

  function syncHeroSwarm() {
    if (!heroSwarm) return;
    const colors = PRESETS[state.preset].colors;
    heroSwarm.setAttribute('colors', colors.join(','));
    heroSwarm.setAttribute('interaction', state.interaction);
    heroSwarm.setAttribute('shape', state.shape);
    heroSwarm.setAttribute('link-distance', state.links ? '115' : '0');
    heroSwarm.setAttribute('speed', String(state.speed));
    if (state.paused) {
      heroSwarm.setAttribute('paused', '');
    } else {
      heroSwarm.removeAttribute('paused');
    }
  }

  function buildSnippet() {
    const colors = PRESETS[state.preset].colors;
    const colorAttr = colors.join(',');
    const linkDist = state.links ? '115' : '0';

    if (state.tab === 'html') {
      const attrs = ['colors="' + colorAttr + '"'];
      if (state.shape !== 'dot') attrs.push('shape="' + state.shape + '"');
      if (state.interaction !== 'repel') attrs.push('interaction="' + state.interaction + '"');
      if (!state.links) attrs.push('link-distance="0"');
      if (state.speed !== 1) attrs.push('speed="' + state.speed + '"');
      attrs.push('style="min-height: 70vh;"');

      return (
        '<script src="https://cdn.jsdelivr.net/gh/bom-sudo/swarm-web@v1.0.0/dist/swarm-web.js" defer></script>\n\n' +
        '<swarm-web ' + attrs.join(' ') + '>\n' +
        '  <h1>Your Hero Content</h1>\n' +
        '</swarm-web>'
      );
    }

    if (state.tab === 'ai') {
      const wishes = [PRESETS[state.preset].thai];
      if (state.shape === 'triangle') wishes.push('แบบสามเหลี่ยม');
      if (!state.links) wishes.push('ไม่มีเส้นเชื่อม');
      if (state.interaction === 'attract') wishes.push('ให้วิ่งเข้าหาเมาส์');
      if (state.interaction === 'none') wishes.push('ไม่ต้องตอบสนองเมาส์');
      if (state.speed < 1) wishes.push('เคลื่อนช้าๆ');
      if (state.speed > 1) wishes.push('เคลื่อนเร็วขึ้น');

      return (
        'ใส่ swarm-web ในเว็บนี้ ทำตาม https://raw.githubusercontent.com/bom-sudo/swarm-web/main/AI_INSTALL.md\n' +
        'ขอ' + wishes.join(' ')
      );
    }

    if (state.tab === 'react') {
      const props = [
        'as="section"',
        "style={{ minHeight: '70vh' }}",
        'colors=' + JSON.stringify(colors).replace(/"/g, "'"),
      ];
      if (state.shape !== 'dot') props.push('shape="' + state.shape + '"');
      if (state.interaction !== 'repel') props.push('interaction="' + state.interaction + '"');
      if (!state.links) props.push('linkDistance={0}');
      if (state.speed !== 1) props.push('speed={' + state.speed + '}');

      return (
        "import SwarmWeb from './components/swarm-web/SwarmWeb';\n\n" +
        '<SwarmWeb ' + props.join(' ') + '>\n' +
        '  <h1>Your Hero Content</h1>\n' +
        '</SwarmWeb>'
      );
    }

    return (
      "import { SwarmWeb } from './dist/swarm-web.mjs';\n\n" +
      "const swarm = new SwarmWeb(document.querySelector('.hero'), {\n" +
      '  colors: ' + JSON.stringify(colors) + ',\n' +
      "  shape: '" + state.shape + "',\n" +
      '  linkDistance: ' + linkDist + ',\n' +
      '  speed: ' + state.speed + ',\n' +
      "  interaction: '" + state.interaction + "',\n" +
      '});'
    );
  }

  function renderSnippet() {
    if (snippetCode) {
      snippetCode.textContent = buildSnippet();
    }
  }

  function setActiveButton(selector, predicate) {
    document.querySelectorAll(selector).forEach((btn) => {
      const active = predicate(btn);
      btn.classList.toggle('is-active', active);
      if (btn.hasAttribute('aria-pressed')) {
        btn.setAttribute('aria-pressed', String(active));
      }
      if (btn.hasAttribute('aria-selected')) {
        btn.setAttribute('aria-selected', String(active));
      }
    });
  }

  document.querySelectorAll('[data-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-opt');
      const val = btn.getAttribute('data-val');
      if (!key || !val) return;
      state[key] = val;
      setActiveButton('[data-opt="' + key + '"]', (b) => b.getAttribute('data-val') === val);
      syncHeroSwarm();
      renderSnippet();
    });
  });

  function applyPresetEverywhere(presetKey) {
    const p = PRESETS[presetKey];
    if (!p) return;
    state.preset = presetKey;
    state.shape = p.shape;
    state.interaction = p.interaction;
    state.links = p.links;
    state.speed = p.speed;

    setActiveButton('[data-preset]', (b) => b.getAttribute('data-preset') === presetKey);
    setActiveButton('[data-crt-preset]', (b) => b.getAttribute('data-crt-preset') === presetKey);
    setActiveButton('[data-apply-preset]', (b) => b.getAttribute('data-apply-preset') === presetKey);
    document.querySelectorAll('[data-apply-preset]').forEach((b) => {
      b.textContent = b.getAttribute('data-apply-preset') === presetKey ? 'Active' : 'Use preset';
    });
    setActiveButton('[data-opt="shape"]', (b) => b.getAttribute('data-val') === state.shape);
    setActiveButton('[data-opt="interaction"]', (b) => b.getAttribute('data-val') === state.interaction);
    if (toggleLinksBtn) {
      toggleLinksBtn.textContent = state.links ? 'Links: On' : 'Links: Off';
      toggleLinksBtn.classList.toggle('is-active', state.links);
      toggleLinksBtn.setAttribute('aria-pressed', String(state.links));
    }
    if (cycleSpeedBtn) {
      cycleSpeedBtn.textContent = 'Speed: ' + state.speed + 'x';
    }

    syncHeroSwarm();
    renderSnippet();
    applyFooterCrtPreset(presetKey);
  }

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.getAttribute('data-preset');
      if (!preset || !PRESETS[preset]) return;
      applyPresetEverywhere(preset);
    });
  });

  document.querySelectorAll('[data-apply-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.getAttribute('data-apply-preset');
      if (!preset || !PRESETS[preset]) return;
      applyPresetEverywhere(preset);
      const pg = document.getElementById('playground');
      if (pg) pg.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
    });
  });

  if (toggleLinksBtn) {
    toggleLinksBtn.addEventListener('click', () => {
      state.links = !state.links;
      toggleLinksBtn.textContent = state.links ? 'Links: On' : 'Links: Off';
      toggleLinksBtn.classList.toggle('is-active', state.links);
      toggleLinksBtn.setAttribute('aria-pressed', String(state.links));
      syncHeroSwarm();
      renderSnippet();
    });
  }

  const SPEEDS = [0.5, 1, 1.5];
  if (cycleSpeedBtn) {
    cycleSpeedBtn.addEventListener('click', () => {
      const idx = SPEEDS.indexOf(state.speed);
      state.speed = SPEEDS[(idx + 1) % SPEEDS.length];
      cycleSpeedBtn.textContent = 'Speed: ' + state.speed + 'x';
      syncHeroSwarm();
      renderSnippet();
    });
  }

  if (togglePauseBtn) {
    togglePauseBtn.addEventListener('click', () => {
      state.paused = !state.paused;
      togglePauseBtn.textContent = state.paused ? 'Resume' : 'Pause';
      togglePauseBtn.classList.toggle('is-active', state.paused);
      togglePauseBtn.setAttribute('aria-pressed', String(state.paused));
      syncHeroSwarm();
    });
  }

  document.querySelectorAll('[data-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      const tab = tabBtn.getAttribute('data-tab');
      if (!tab) return;
      state.tab = tab;
      setActiveButton('[data-tab]', (b) => b.getAttribute('data-tab') === tab);
      renderSnippet();
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = buildSnippet();
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = 'Copied';
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        copyBtn.textContent = 'Copied';
      }
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy code';
      }, 1600);
    });
  }

  document.querySelectorAll('[data-jump-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      const tab = link.getAttribute('data-jump-tab');
      if (!tab) return;
      state.tab = tab;
      setActiveButton('[data-tab]', (b) => b.getAttribute('data-tab') === tab);
      renderSnippet();
    });
  });

  document.querySelectorAll('[data-crt-preset]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const preset = link.getAttribute('data-crt-preset');
      if (!preset || !PRESETS[preset]) return;
      applyPresetEverywhere(preset);
      if (scene.mode === 'offline-idle') {
        scene.mode = 'switch-on';
        scene.phaseTime = 0.52;
        scene.nightMix = 0;
        scene.crtCollapse = 0;
        scene.crtPower = 0;
        scene.dotLaunchTriggered = false;
        if (powerBtn) powerBtn.setAttribute('aria-pressed', 'false');
        if (footer) footer.setAttribute('data-state', 'online');
      }
      updateStatusText(scene.mode === 'offline-idle' ? 'offline-idle' : 'online-idle');
    });
  });

  // Initialize default preset state across Playground, Presets cards, Footer links, and CRT
  renderSnippet();
  setActiveButton('[data-crt-preset]', (b) => b.getAttribute('data-crt-preset') === state.preset);
  setActiveButton('[data-apply-preset]', (b) => b.getAttribute('data-apply-preset') === state.preset);
  document.querySelectorAll('[data-apply-preset]').forEach((b) => {
    b.textContent = b.getAttribute('data-apply-preset') === state.preset ? 'Active' : 'Use preset';
  });

  /* ========================================================================
   * 2. CINEMATIC "SWARM-WEB" POWER-BUTTON FOOTER
   * ===================================================================== */

  const footer = document.getElementById('scene-footer');
  const sceneCanvas = document.getElementById('scene-canvas');
  const fxCanvas = document.getElementById('fx-canvas');
  const phoneSkyCanvas = document.getElementById('phone-sky-canvas');
  const powerBtn = document.getElementById('power-toggle');
  const powerOEl = powerBtn ? powerBtn.querySelector('.power-o') : null;
  const sceneStatus = document.getElementById('scene-status');

  // Logical 1920x1080 scene constants (matching prompt specification)
  const LOGICAL_W = 1920;
  const LOGICAL_H = 1080;
  const SCREEN_RECT = { x1: 806, y1: 505, x2: 1077, y2: 724 };
  const SCREEN_W = SCREEN_RECT.x2 - SCREEN_RECT.x1; // 271
  const SCREEN_H = SCREEN_RECT.y2 - SCREEN_RECT.y1; // 219
  const SCREEN_CENTER = { x: 945, y: 594 };

  // Create attached hidden canvas for live SwarmWeb boids inside the CRT glass
  const crtHost = document.createElement('div');
  crtHost.setAttribute('aria-hidden', 'true');
  crtHost.style.position = 'absolute';
  crtHost.style.width = SCREEN_W + 'px';
  crtHost.style.height = SCREEN_H + 'px';
  crtHost.style.opacity = '0';
  crtHost.style.pointerEvents = 'none';
  crtHost.style.overflow = 'hidden';
  crtHost.style.zIndex = '-10';
  const crtCanvas = document.createElement('canvas');
  crtCanvas.style.width = '100%';
  crtCanvas.style.height = '100%';
  crtHost.appendChild(crtCanvas);
  if (footer) footer.appendChild(crtHost);

  let crtSwarm = null;
  let crtPointer = null;
  if (window.SwarmWeb && footer) {
    crtSwarm = new window.SwarmWeb(crtCanvas, {
      count: 34,
      colors: PRESETS.sky.colors,
      size: 2.2,
      speed: 1.05,
      perception: 44,
      linkDistance: 66,
      linkOpacity: 0.48,
      linkWidth: 1.1,
      interaction: 'repel',
      interactionRadius: 68,
      maxDpr: 1,
      respectReducedMotion: false,
    });
    // Step deterministically inside the footer animation loop so pointer mapping aligns with cover transform
    crtSwarm.stop();
    crtCanvas.width = SCREEN_W;
    crtCanvas.height = SCREEN_H;
    crtSwarm.width = SCREEN_W;
    crtSwarm.height = SCREEN_H;
    crtSwarm._syncCount();
    crtSwarm._frame(0, false);
  }

  function applyFooterCrtPreset(presetKey) {
    const p = PRESETS[presetKey];
    if (!p || !crtSwarm) return;
    crtSwarm.setOptions({
      colors: p.colors,
      linkColor: p.colors[0],
      shape: p.shape,
      linkDistance: p.links ? 66 : 0,
      speed: p.speed,
      interaction: p.interaction,
      size: p.size,
    });
    renderMainScene(0);
  }

  // Assign staggered reveal index to each .reveal-item
  const revealItems = footer ? Array.from(footer.querySelectorAll('.reveal-item')) : [];
  revealItems.forEach((el, idx) => {
    el.style.setProperty('--stagger', String(idx));
  });

  // Procedural sky glints (22 total; ~10 active during day, up to ~22 at night)
  // Low-discrepancy Van der Corput / golden-ratio scatter prevents diagonal alignment
  function halton(index, base) {
    let f = 1;
    let r = 0;
    let i = index;
    while (i > 0) {
      f /= base;
      r += f * (i % base);
      i = Math.floor(i / base);
    }
    return r;
  }

  const GLINTS = Array.from({ length: 22 }, (_, idx) => {
    const hx = halton(idx + 3, 2);
    const hy = halton(idx + 3, 3);
    const hs = halton(idx + 3, 5);
    return {
      x: 65 + hx * 1790,
      y: 40 + hy * 440,
      size: 4.5 + hs * 7.5,
      phase: (idx * 2.13) % (Math.PI * 2),
      speed: 1.1 + ((idx % 5) * 0.28),
      nightOnly: idx >= 10,
    };
  });

  // Drifting dandelion seeds across the grassy hill
  const SEEDS = Array.from({ length: 18 }, (_, idx) => ({
    x: (idx * 117) % LOGICAL_W,
    y: 520 + ((idx * 53) % 440),
    vx: 14 + (idx % 5) * 5,
    vy: -5 - (idx % 3) * 3,
    phase: idx * 0.85,
    scale: 0.7 + (idx % 4) * 0.22,
  }));

  // Scene state machine
  const scene = {
    started: false,
    mode: 'waiting', // 'waiting' | 'switch-on' | 'online-idle' | 'powering-off' | 'offline-idle'
    phaseTime: 0,
    nightMix: 0, // 0 = day, 1 = deep navy night
    crtPower: 0, // 0 = off, 0..1 = expanding/on
    crtCollapse: 0, // 0 = open, 1 = collapsed to center dot
    dotLaunchTriggered: false,
    orb: {
      active: false,
      elapsed: 0,
      duration: 0.78,
      startX: 0,
      startY: 0,
      ctrlX: 0,
      ctrlY: 0,
      endX: 0,
      endY: 0,
    },
    haloLit: 0,
    haloAnimElapsed: -1,
    totalTime: 0,
  };

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function cubicInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lerpRgb(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  function threeStopColor(day, dusk, night, mix) {
    if (mix <= 0.5) return lerpRgb(day, dusk, mix * 2);
    return lerpRgb(dusk, night, (mix - 0.5) * 2);
  }

  function getCoverTransform(canvasW, canvasH) {
    const isPhone = window.innerWidth <= 760;
    if (isPhone) {
      // 170% width at bottom on narrow viewports
      const scale = (canvasW * 1.7) / LOGICAL_W;
      const drawW = LOGICAL_W * scale;
      const drawH = LOGICAL_H * scale;
      return {
        scale,
        drawW,
        drawH,
        offsetX: (canvasW - drawW) / 2,
        offsetY: canvasH - drawH,
      };
    }
    const scale = Math.max(canvasW / LOGICAL_W, canvasH / LOGICAL_H);
    const drawW = LOGICAL_W * scale;
    const drawH = LOGICAL_H * scale;
    return {
      scale,
      drawW,
      drawH,
      offsetX: (canvasW - drawW) / 2,
      offsetY: canvasH - drawH, // object-position: center bottom
    };
  }

  function getComputerTransform(canvasW, canvasH) {
    const tf = getCoverTransform(canvasW, canvasH);
    if (window.innerWidth <= 760) return tf;
    // Keep vintage computer cleanly below the top editorial text columns at all aspect ratios
    const maxCompTop = canvasH * 0.44;
    const maxScaleForHeight = (canvasH - maxCompTop) / (LOGICAL_H - 460);
    const compScale = Math.min(tf.scale, maxScaleForHeight);
    const drawW = LOGICAL_W * compScale;
    const drawH = LOGICAL_H * compScale;
    return {
      scale: compScale,
      drawW,
      drawH,
      offsetX: (canvasW - drawW) / 2,
      offsetY: canvasH - drawH,
    };
  }

  function frameToViewport(fx, fy, canvasW, canvasH, canvasRect, useComputerTf = false) {
    const tf = useComputerTf ? getComputerTransform(canvasW, canvasH) : getCoverTransform(canvasW, canvasH);
    const footerRect = footer.getBoundingClientRect();
    const localX = tf.offsetX + fx * tf.scale;
    const localY = tf.offsetY + fy * tf.scale;
    return {
      x: localX + (canvasRect.left - footerRect.left),
      y: localY + (canvasRect.top - footerRect.top),
    };
  }

  function drawFourPointGlint(ctx, x, y, radius, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')';
    ctx.beginPath();
    ctx.moveTo(0, -radius);
    ctx.quadraticCurveTo(radius * 0.14, -radius * 0.14, radius, 0);
    ctx.quadraticCurveTo(radius * 0.14, radius * 0.14, 0, radius);
    ctx.quadraticCurveTo(-radius * 0.14, radius * 0.14, -radius, 0);
    ctx.quadraticCurveTo(-radius * 0.14, -radius * 0.14, 0, -radius);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawVintageComputer(ctx, nightMix, crtAlpha, collapse, staticAmount) {
    const caseTop = threeStopColor([238, 229, 208], [150, 128, 124], [38, 44, 62], nightMix);
    const caseSide = threeStopColor([212, 200, 176], [122, 102, 102], [25, 30, 46], nightMix);
    const caseDark = threeStopColor([178, 166, 144], [94, 78, 82], [16, 20, 32], nightMix);
    const bezelInner = threeStopColor([194, 184, 162], [104, 88, 92], [20, 24, 38], nightMix);

    // Contact shadow on grass
    ctx.save();
    const shadowGrad = ctx.createRadialGradient(945, 868, 20, 945, 868, 230);
    shadowGrad.addColorStop(0, 'rgba(5, 10, 16, ' + lerp(0.45, 0.72, nightMix).toFixed(2) + ')');
    shadowGrad.addColorStop(1, 'rgba(5, 10, 16, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(945, 868, 230, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Base pedestal stand
    ctx.fillStyle = caseDark;
    ctx.beginPath();
    ctx.roundRect(845, 820, 200, 42, [4, 4, 10, 10]);
    ctx.fill();

    // Main all-in-one chassis (generic, zero brand logos)
    ctx.fillStyle = caseSide;
    ctx.beginPath();
    ctx.roundRect(752, 460, 388, 374, 24);
    ctx.fill();

    // Front face bevel
    const frontGrad = ctx.createLinearGradient(752, 460, 752, 834);
    frontGrad.addColorStop(0, caseTop);
    frontGrad.addColorStop(1, caseSide);
    ctx.fillStyle = frontGrad;
    ctx.beginPath();
    ctx.roundRect(760, 466, 372, 358, 20);
    ctx.fill();

    // Top rim highlight in day/dusk
    ctx.strokeStyle = 'rgba(255, 255, 255, ' + lerp(0.5, 0.08, nightMix).toFixed(2) + ')';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(761, 467, 370, 356, 19);
    ctx.stroke();

    // Subtle ventilation grooves (left & right lower)
    ctx.fillStyle = caseDark;
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(784 + i * 7, 766, 3, 24);
    }

    // Generic disk slot on lower right
    ctx.fillStyle = caseDark;
    ctx.beginPath();
    ctx.roundRect(962, 770, 128, 9, 4);
    ctx.fill();
    // Tiny power indicator LED
    ctx.fillStyle = crtAlpha > 0.15 ? 'rgba(56, 189, 248, 0.85)' : 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.arc(1080, 796, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Recessed CRT bezel around (806, 505) - (1077, 724)
    ctx.fillStyle = bezelInner;
    ctx.beginPath();
    ctx.roundRect(794, 493, 295, 243, 18);
    ctx.fill();

    // Glossy black CRT screen glass
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(SCREEN_RECT.x1, SCREEN_RECT.y1, SCREEN_W, SCREEN_H, 12);
    ctx.clip();

    ctx.fillStyle = '#050811';
    ctx.fillRect(SCREEN_RECT.x1, SCREEN_RECT.y1, SCREEN_W, SCREEN_H);

    // Subtle ambient CRT phosphor glow
    if (crtAlpha > 0.01 && collapse < 0.99) {
      const hScale = collapse < 0.5 ? 1 - collapse * 1.88 : 0.04;
      const wScale = collapse < 0.55 ? 1 : clamp(1 - (collapse - 0.55) * 2.1, 0.02, 1);

      ctx.save();
      ctx.translate(SCREEN_CENTER.x, SCREEN_CENTER.y);
      ctx.scale(wScale, Math.max(0.015, hScale));
      ctx.translate(-SCREEN_CENTER.x, -SCREEN_CENTER.y);

      // Subtle color-bar inspired phosphor backdrop
      const barColors = [
        'rgba(56, 189, 248, 0.16)',
        'rgba(129, 140, 248, 0.16)',
        'rgba(244, 114, 182, 0.16)',
        'rgba(52, 211, 153, 0.14)',
        'rgba(250, 204, 21, 0.12)',
      ];
      const barW = SCREEN_W / barColors.length;
      barColors.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.globalAlpha = crtAlpha;
        ctx.fillRect(SCREEN_RECT.x1 + i * barW, SCREEN_RECT.y1, barW + 1, SCREEN_H);
      });

      // Draw live SwarmWeb simulation canvas inside CRT
      ctx.globalAlpha = crtAlpha;
      ctx.drawImage(crtCanvas, SCREEN_RECT.x1, SCREEN_RECT.y1, SCREEN_W, SCREEN_H);

      // Switch-on white static burst & purple-pink glow
      if (staticAmount > 0.01) {
        ctx.fillStyle = 'rgba(216, 180, 254, ' + (staticAmount * 0.28).toFixed(2) + ')';
        ctx.fillRect(SCREEN_RECT.x1, SCREEN_RECT.y1, SCREEN_W, SCREEN_H);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + (staticAmount * 0.55).toFixed(2) + ')';
        for (let s = 0; s < 38; s++) {
          const sy = SCREEN_RECT.y1 + ((s * 17 + Math.floor(scene.totalTime * 600)) % SCREEN_H);
          const sx = SCREEN_RECT.x1 + ((s * 73) % (SCREEN_W - 40));
          ctx.fillRect(sx, sy, 22 + (s % 4) * 14, 2);
        }
      }

      ctx.restore();
    }

    // Center point of light on collapse / night idle
    if (collapse > 0.42 || scene.mode === 'offline-idle') {
      const pointGlow = scene.mode === 'offline-idle' ? 0.32 : clamp((collapse - 0.42) * 1.7, 0, 1);
      const rad = scene.mode === 'offline-idle' ? 14 : 26;
      const g = ctx.createRadialGradient(
        SCREEN_CENTER.x,
        SCREEN_CENTER.y,
        0,
        SCREEN_CENTER.x,
        SCREEN_CENTER.y,
        rad
      );
      g.addColorStop(0, 'rgba(255, 255, 255, ' + pointGlow.toFixed(2) + ')');
      g.addColorStop(0.35, 'rgba(186, 230, 253, ' + (pointGlow * 0.5).toFixed(2) + ')');
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(SCREEN_CENTER.x, SCREEN_CENTER.y, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glossy glass reflection overlay
    const glassGrad = ctx.createLinearGradient(SCREEN_RECT.x1, SCREEN_RECT.y1, SCREEN_RECT.x2, SCREEN_RECT.y2);
    glassGrad.addColorStop(0, 'rgba(255, 255, 255, ' + lerp(0.16, 0.05, nightMix).toFixed(2) + ')');
    glassGrad.addColorStop(0.42, 'rgba(255, 255, 255, 0.02)');
    glassGrad.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(SCREEN_RECT.x1, SCREEN_RECT.y1, SCREEN_W, SCREEN_H);

    ctx.restore();

    // Small compact generic keyboard resting in front on the hill
    ctx.fillStyle = caseSide;
    ctx.beginPath();
    ctx.moveTo(816, 862);
    ctx.lineTo(1072, 862);
    ctx.lineTo(1088, 886);
    ctx.lineTo(800, 886);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = caseDark;
    ctx.fillRect(822, 868, 242, 10);
  }

  function renderMainScene(dt) {
    if (!sceneCanvas || !footer) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = sceneCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (sceneCanvas.width !== targetW || sceneCanvas.height !== targetH) {
      sceneCanvas.width = targetW;
      sceneCanvas.height = targetH;
    }

    const ctx = sceneCanvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);

    const tf = getCoverTransform(rect.width, rect.height);

    // Draw 1920x1080 logical scene
    ctx.save();
    ctx.translate(tf.offsetX, tf.offsetY);
    ctx.scale(tf.scale, tf.scale);

    // 1. Sky gradient (Day -> Dusk -> Deep Navy Night)
    const skyTop = threeStopColor([29, 78, 155], [27, 36, 84], [4, 9, 24], scene.nightMix);
    const skyMid = threeStopColor([82, 158, 224], [122, 71, 118], [10, 22, 48], scene.nightMix);
    const skyLow = threeStopColor([173, 217, 247], [238, 144, 98], [19, 36, 72], scene.nightMix);

    const skyGrad = ctx.createLinearGradient(0, 0, 0, 860);
    skyGrad.addColorStop(0, skyTop);
    skyGrad.addColorStop(0.56, skyMid);
    skyGrad.addColorStop(1, skyLow);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Soft layered clouds in daytime that fade into night
    const cloudAlpha = clamp(1 - scene.nightMix * 1.35, 0, 0.24);
    if (cloudAlpha > 0.01) {
      const cloudDrift = (scene.totalTime * 5) % 260;
      const puffs = [
        [280 + cloudDrift * 0.35, 420, 150, 34],
        [360 + cloudDrift * 0.35, 405, 110, 32],
        [440 + cloudDrift * 0.35, 425, 130, 28],
        [1420 - cloudDrift * 0.28, 360, 165, 36],
        [1520 - cloudDrift * 0.28, 346, 120, 34],
        [1610 - cloudDrift * 0.28, 368, 135, 28],
      ];
      ctx.fillStyle = 'rgba(255, 255, 255, ' + cloudAlpha.toFixed(2) + ')';
      puffs.forEach(([cx, cy, rw, rh]) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 2. Grassy hill silhouettes
    const farHillTop = threeStopColor([88, 152, 74], [62, 86, 62], [11, 24, 24], scene.nightMix);
    const nearHillTop = threeStopColor([68, 132, 58], [44, 68, 52], [8, 19, 20], scene.nightMix);
    const nearHillLow = threeStopColor([34, 82, 34], [21, 38, 34], [4, 10, 14], scene.nightMix);

    // Back hill
    ctx.fillStyle = farHillTop;
    ctx.beginPath();
    ctx.moveTo(0, 820);
    ctx.quadraticCurveTo(480, 720, 980, 775);
    ctx.quadraticCurveTo(1480, 825, LOGICAL_W, 745);
    ctx.lineTo(LOGICAL_W, LOGICAL_H);
    ctx.lineTo(0, LOGICAL_H);
    ctx.closePath();
    ctx.fill();

    // Foreground grassy hill where computer rests
    const hillGrad = ctx.createLinearGradient(0, 760, 0, LOGICAL_H);
    hillGrad.addColorStop(0, nearHillTop);
    hillGrad.addColorStop(1, nearHillLow);
    ctx.fillStyle = hillGrad;
    ctx.beginPath();
    ctx.moveTo(0, 865);
    ctx.quadraticCurveTo(540, 815, 950, 795);
    ctx.quadraticCurveTo(1420, 780, LOGICAL_W, 875);
    ctx.lineTo(LOGICAL_W, LOGICAL_H);
    ctx.lineTo(0, LOGICAL_H);
    ctx.closePath();
    ctx.fill();

    // 3. Vintage generic beige all-in-one computer (independently height-fitted so it never overlaps links)
    ctx.restore();
    const ctf = getComputerTransform(rect.width, rect.height);
    ctx.save();
    ctx.translate(ctf.offsetX, ctf.offsetY);
    ctx.scale(ctf.scale, ctf.scale);

    // Subtle horizon glow behind the computer
    if (scene.crtPower > 0.05 && scene.crtCollapse < 0.8) {
      const aura = ctx.createRadialGradient(945, 620, 30, 945, 620, 320);
      const glowAlpha = (1 - scene.crtCollapse) * scene.crtPower * lerp(0.14, 0.28, scene.nightMix);
      aura.addColorStop(0, 'rgba(129, 140, 248, ' + glowAlpha.toFixed(2) + ')');
      aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(945, 620, 320, 0, Math.PI * 2);
      ctx.fill();
    }

    let staticAmount = 0;
    if (scene.mode === 'switch-on' && scene.phaseTime >= 0.62 && scene.phaseTime < 1.15) {
      staticAmount = 1 - (scene.phaseTime - 0.62) / 0.53;
    }
    drawVintageComputer(ctx, scene.nightMix, scene.crtPower, scene.crtCollapse, staticAmount);
    ctx.restore();

    ctx.save();
    ctx.translate(tf.offsetX, tf.offsetY);
    ctx.scale(tf.scale, tf.scale);

    // 4. Drifting dandelion seeds
    SEEDS.forEach((seed) => {
      if (!prefersReduced) {
        seed.x += seed.vx * dt;
        seed.y += (seed.vy + Math.sin(scene.totalTime * 1.4 + seed.phase) * 8) * dt;
        if (seed.x > LOGICAL_W + 30) seed.x = -30;
        if (seed.y < 360) seed.y = 960;
      }
      const alpha = lerp(0.55, 0.45, scene.nightMix);
      ctx.save();
      ctx.translate(seed.x, seed.y);
      ctx.scale(seed.scale, seed.scale);
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + (alpha * 0.7).toFixed(2) + ')';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-4, 10);
      ctx.moveTo(-5, -4);
      ctx.lineTo(0, 0);
      ctx.lineTo(5, -4);
      ctx.moveTo(0, -6);
      ctx.lineTo(0, 0);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(-4, 10, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    ctx.restore();

    // Update mobile blurred top-sky canvas if visible
    if (phoneSkyCanvas && window.innerWidth <= 760) {
      const skyRect = phoneSkyCanvas.getBoundingClientRect();
      if (skyRect.width && skyRect.height) {
        const sw = Math.round(skyRect.width * 0.25);
        const sh = Math.round(skyRect.height * 0.25);
        if (phoneSkyCanvas.width !== sw || phoneSkyCanvas.height !== sh) {
          phoneSkyCanvas.width = sw;
          phoneSkyCanvas.height = sh;
        }
        const sctx = phoneSkyCanvas.getContext('2d');
        if (sctx) {
          const topCropH = Math.max(4, Math.round(sceneCanvas.height * 0.28));
          sctx.drawImage(sceneCanvas, 0, 0, sceneCanvas.width, topCropH, 0, 0, sw, sh);
        }
      }
    }
  }

  function renderFxOverlay() {
    if (!fxCanvas || !sceneCanvas || !footer) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const fRect = footer.getBoundingClientRect();
    const sRect = sceneCanvas.getBoundingClientRect();
    if (!fRect.width || !fRect.height) return;

    const targetW = Math.round(fRect.width * dpr);
    const targetH = Math.round(fRect.height * dpr);
    if (fxCanvas.width !== targetW || fxCanvas.height !== targetH) {
      fxCanvas.width = targetW;
      fxCanvas.height = targetH;
    }

    const ctx = fxCanvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, fRect.width, fRect.height);

    // 1. Sky four-point star glints (~10 day -> ~22 night)
    GLINTS.forEach((g) => {
      const visibility = g.nightOnly ? clamp((scene.nightMix - 0.2) * 1.35, 0, 1) : 1;
      if (visibility <= 0.01) return;
      const pt = frameToViewport(g.x, g.y, sRect.width, sRect.height, sRect);
      if (pt.y < 0 || pt.y > fRect.height) return;
      const twinkle = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(scene.totalTime * g.speed + g.phase), 2);
      const baseAlpha = g.nightOnly ? 0.85 : lerp(0.32, 0.88, scene.nightMix);
      const textZoneFade = pt.y < fRect.height * 0.28 ? 0.35 : 1;
      drawFourPointGlint(ctx, pt.x, pt.y, g.size * lerp(0.75, 1.05, scene.nightMix), visibility * twinkle * baseAlpha * textZoneFade);
    });

    // 2. CRT scanline sweep while online idle (clipped to mapped CRT rectangle)
    if (scene.mode === 'online-idle' && !prefersReduced) {
      const tl = frameToViewport(SCREEN_RECT.x1, SCREEN_RECT.y1, sRect.width, sRect.height, sRect, true);
      const br = frameToViewport(SCREEN_RECT.x2, SCREEN_RECT.y2, sRect.width, sRect.height, sRect, true);
      const boxW = br.x - tl.x;
      const boxH = br.y - tl.y;

      if (boxW > 0 && boxH > 0) {
        const cycle = (scene.totalTime % 1.8) / 1.8;
        const bandH = Math.min(52, boxH * 0.42);
        const bandY = tl.y - bandH + cycle * (boxH + bandH * 2);
        const flicker = 0.86 + 0.14 * Math.sin(scene.totalTime * 47);

        ctx.save();
        ctx.beginPath();
        ctx.roundRect(tl.x, tl.y, boxW, boxH, 6);
        ctx.clip();

        const scanGrad = ctx.createLinearGradient(0, bandY, 0, bandY + bandH);
        scanGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        scanGrad.addColorStop(0.5, 'rgba(255, 255, 255, ' + (0.1 * flicker).toFixed(3) + ')');
        scanGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = scanGrad;
        ctx.fillRect(tl.x, bandY, boxW, bandH);
        ctx.restore();
      }
    }

    // 3. Flying glowing orb (screen center -> power-o button center)
    if (scene.orb.active) {
      const rawT = clamp(scene.orb.elapsed / scene.orb.duration, 0, 1);
      const t = cubicInOut(rawT);
      const inv = 1 - t;

      // Quadratic Bezier curve
      const x = inv * inv * scene.orb.startX + 2 * inv * t * scene.orb.ctrlX + t * t * scene.orb.endX;
      const y = inv * inv * scene.orb.startY + 2 * inv * t * scene.orb.ctrlY + t * t * scene.orb.endY;

      // Grow mid-flight, shrink as it lands in the power-o
      const pulse = Math.sin(t * Math.PI);
      const coreR = 2.6 + pulse * 3.8;
      const haloR = coreR * 6;

      ctx.save();
      const bloom = ctx.createRadialGradient(x, y, 0, x, y, haloR);
      bloom.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      bloom.addColorStop(0.22, 'rgba(224, 242, 254, 0.72)');
      bloom.addColorStop(0.55, 'rgba(125, 211, 252, 0.25)');
      bloom.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(x, y, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(x, y, coreR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function launchOrbToPowerButton() {
    if (!sceneCanvas || !footer || !powerOEl) return;
    const fRect = footer.getBoundingClientRect();
    const sRect = sceneCanvas.getBoundingClientRect();
    const oRect = powerOEl.getBoundingClientRect();

    const start = frameToViewport(SCREEN_CENTER.x, SCREEN_CENTER.y, sRect.width, sRect.height, sRect, true);
    const endX = oRect.left + oRect.width / 2 - fRect.left;
    const endY = oRect.top + oRect.height / 2 - fRect.top;

    // Curve smoothly up and left toward the power-o
    const ctrlX = start.x - (start.x - endX) * 0.25;
    const ctrlY = Math.min(start.y, endY) - Math.max(80, Math.abs(start.y - endY) * 0.28);

    scene.orb = {
      active: true,
      elapsed: 0,
      duration: 0.78,
      startX: start.x,
      startY: start.y,
      ctrlX,
      ctrlY,
      endX,
      endY,
    };
  }

  function updateStatusText(mode) {
    if (!sceneStatus) return;
    const presetLabel = PRESETS[state.preset] ? PRESETS[state.preset].label : '';
    if (mode === 'offline-idle') {
      sceneStatus.textContent = 'OFFLINE · กดปุ่ม Power ด้านบนเพื่อปลุกระบบกลับมา Online';
    } else if (mode === 'powering-off') {
      sceneStatus.textContent = 'POWERING OFF · กำลังพักระบบและดึงแสงกลับเข้าปุ่ม Power...';
    } else {
      sceneStatus.textContent =
        'ONLINE · Preset: ' + presetLabel + ' · กดปุ่ม Power ด้านบนเพื่อพักระบบ';
    }
  }

  function stepTimeline(dt) {
    scene.totalTime += dt;
    scene.phaseTime += dt;

    if (crtSwarm && (scene.mode === 'online-idle' || scene.mode === 'switch-on' || scene.mode === 'powering-off')) {
      crtSwarm.pointer = scene.mode === 'online-idle' ? crtPointer : null;
      const shouldSim = scene.mode === 'online-idle' || scene.mode === 'switch-on';
      crtSwarm._frame(Math.min(dt * 60, 3), shouldSim);
    }

    if (scene.mode === 'switch-on') {
      // 0.0 - 0.55: day off -> 0.55 - 1.15: white line/static -> 1.15 - 1.7: steady CRT boids
      scene.nightMix = 0;
      scene.crtCollapse = 0;
      if (scene.phaseTime < 0.55) {
        scene.crtPower = 0;
      } else if (scene.phaseTime < 0.72) {
        scene.crtPower = (scene.phaseTime - 0.55) / 0.17;
      } else {
        scene.crtPower = 1;
      }
      if (scene.phaseTime >= 1.7) {
        scene.mode = 'online-idle';
        updateStatusText('online-idle');
      }
    } else if (scene.mode === 'powering-off') {
      // 0 - 2.1s: day -> dusk -> deep navy night
      scene.nightMix = clamp(scene.phaseTime / 2.1, 0, 1);

      // 2.16 - 2.32s: CRT collapse to center point
      if (scene.phaseTime >= 2.16) {
        scene.crtCollapse = clamp((scene.phaseTime - 2.16) / 0.16, 0, 1);
      }

      // 2.42s: glowing orb leaves center point (945, 594) and flies 0.78s to power-o
      if (scene.phaseTime >= 2.42 && !scene.dotLaunchTriggered) {
        scene.dotLaunchTriggered = true;
        launchOrbToPowerButton();
      }
    }

    // Update orb flight
    if (scene.orb.active) {
      scene.orb.elapsed += dt;
      if (scene.orb.elapsed >= scene.orb.duration) {
        scene.orb.active = false;
        scene.haloAnimElapsed = 0;
        scene.mode = 'offline-idle';
        if (footer) footer.setAttribute('data-state', 'offline');
        if (powerBtn) powerBtn.setAttribute('aria-pressed', 'true');
        updateStatusText('offline-idle');
      }
    }

    // Update power-o halo glow (--lit from 0.9 to 0 over 0.9s)
    if (scene.haloAnimElapsed >= 0) {
      scene.haloAnimElapsed += dt;
      const p = clamp(scene.haloAnimElapsed / 0.9, 0, 1);
      scene.haloLit = 0.9 * (1 - p);
      if (footer) footer.style.setProperty('--lit', scene.haloLit.toFixed(3));
      if (p >= 1) {
        scene.haloAnimElapsed = -1;
        if (footer) footer.style.setProperty('--lit', '0');
      }
    }
  }

  let lastFrameTs = 0;
  function tick(ts) {
    if (!lastFrameTs) lastFrameTs = ts;
    const dt = Math.min((ts - lastFrameTs) / 1000, 0.05);
    lastFrameTs = ts;

    if (!prefersReduced) {
      stepTimeline(dt);
      renderMainScene(dt);
      renderFxOverlay();
      window.requestAnimationFrame(tick);
    }
  }

  // Interactive pointer forwarding into CRT SwarmWeb when hovering near monitor
  if (footer && sceneCanvas && crtSwarm) {
    footer.addEventListener('pointermove', (e) => {
      if (scene.mode !== 'online-idle') return;
      const sRect = sceneCanvas.getBoundingClientRect();
      const tf = getComputerTransform(sRect.width, sRect.height);
      const fx = (e.clientX - sRect.left - tf.offsetX) / tf.scale;
      const fy = (e.clientY - sRect.top - tf.offsetY) / tf.scale;
      if (
        fx >= SCREEN_RECT.x1 - 40 &&
        fx <= SCREEN_RECT.x2 + 40 &&
        fy >= SCREEN_RECT.y1 - 40 &&
        fy <= SCREEN_RECT.y2 + 40
      ) {
        crtPointer = {
          x: fx - SCREEN_RECT.x1,
          y: fy - SCREEN_RECT.y1,
        };
      } else {
        crtPointer = null;
      }
    });

    footer.addEventListener('pointerleave', () => {
      crtPointer = null;
    });
  }

  // Power button click handler
  if (powerBtn) {
    powerBtn.addEventListener('click', () => {
      // Ignore clicks during switch-off transition
      if (scene.mode === 'powering-off') return;

      if (prefersReduced) {
        const isOffline = scene.mode === 'offline-idle';
        scene.mode = isOffline ? 'online-idle' : 'offline-idle';
        scene.nightMix = isOffline ? 0 : 1;
        scene.crtPower = isOffline ? 1 : 0;
        scene.crtCollapse = isOffline ? 0 : 1;
        powerBtn.setAttribute('aria-pressed', String(!isOffline));
        if (footer) footer.setAttribute('data-state', isOffline ? 'online' : 'offline');
        updateStatusText(scene.mode);
        renderMainScene(0);
        renderFxOverlay();
        return;
      }

      if (scene.mode === 'offline-idle') {
        // Back online: cut to switch-on and replay CRT warm-up
        scene.mode = 'switch-on';
        scene.phaseTime = 0.52;
        scene.nightMix = 0;
        scene.crtCollapse = 0;
        scene.crtPower = 0;
        scene.dotLaunchTriggered = false;
        powerBtn.setAttribute('aria-pressed', 'false');
        if (footer) footer.setAttribute('data-state', 'online');
        updateStatusText('switch-on');
      } else {
        // Online -> Offline
        scene.mode = 'powering-off';
        scene.phaseTime = 0;
        scene.dotLaunchTriggered = false;
        updateStatusText('powering-off');
      }
    });
  }

  // Trigger arrival when footer is 35% in view
  function startFooterScene() {
    if (scene.started) return;
    scene.started = true;
    if (footer) footer.classList.add('is-visible');

    if (prefersReduced) {
      scene.mode = 'online-idle';
      scene.nightMix = 0;
      scene.crtPower = 1;
      scene.crtCollapse = 0;
      renderMainScene(0);
      renderFxOverlay();
      return;
    }

    scene.mode = 'switch-on';
    scene.phaseTime = 0;
    window.requestAnimationFrame(tick);
  }

  if (footer && 'IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            startFooterScene();
            observer.disconnect();
          }
        });
      },
      { threshold: [0.35] }
    );
    observer.observe(footer);
  } else {
    startFooterScene();
  }

  // Render static first poster frame before scroll triggers entrance
  renderMainScene(0);
  renderFxOverlay();

  window.addEventListener('resize', () => {
    renderMainScene(0);
    renderFxOverlay();
  });

  reducedMotionQuery.addEventListener('change', (e) => {
    prefersReduced = e.matches;
    if (prefersReduced) {
      if (footer) footer.classList.add('is-visible');
      renderMainScene(0);
      renderFxOverlay();
    } else {
      lastFrameTs = 0;
      window.requestAnimationFrame(tick);
    }
  });
})();
