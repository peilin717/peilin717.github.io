/**
 * ============================================================================
 * High-Performance Poetic Particle & Stardust Canvas (particles.js)
 * ----------------------------------------------------------------------------
 * Algorithmic optimizations:
 * 1. O(N) Uniform Spatial Hash Grid with flat Int16Array linked lists (0 GC)
 * 2. 6-Bucket Alpha Line Batching (<= 6 stroke() draw calls per frame)
 * 3. Pre-baked Offscreen Sprite Atlas (0 per-frame createRadialGradient/bezier)
 * 4. Event-driven cached Reading-Zone Rect (0 DOM layout reads in drawFrame)
 * 5. Adaptive FPS pacing (60fps interactive, 36fps ambient) + dt-normalized motion
 * ============================================================================
 */
(function () {
  "use strict";

  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true }) || canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let enabled = true;
  try {
    const saved = localStorage.getItem("site-particles");
    if (saved === "off") enabled = false;
    else if (saved === "on") enabled = true;
    else if (prefersReduced) enabled = false;
  } catch (e) {
    if (prefersReduced) enabled = false;
  }

  const CONNECT_DIST = 148;
  const CONNECT_DIST2 = CONNECT_DIST * CONNECT_DIST;
  const MOUSE_DIST = 210;
  const MOUSE_DIST2 = MOUSE_DIST * MOUSE_DIST;
  const ALPHA_BUCKETS = 6;
  const MAX_BUCKET_SEGS = 240;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let lastFrameTime = 0;
  let lastInteractTime = 0;
  let darkCached = false;

  let particles = [];
  let trail = [];
  let ripples = [];
  let mouse = { x: -9999, y: -9999, active: false, lastTrailX: -9999, lastTrailY: -9999 };
  let readingRect = null;
  let scrollRectScheduled = false;

  // Spatial Hash Grid (flat arrays — zero per-frame allocations)
  let gridCols = 1;
  let gridRows = 1;
  let gridHead = new Int16Array(1);
  let gridNext = new Int16Array(128);
  let pCellX = new Int16Array(128);
  let pCellY = new Int16Array(128);
  let pMaskCache = new Float32Array(128);

  // Pre-allocated line batch buffers: 4 floats (x1,y1,x2,y2) per segment
  const bucketCoords = [];
  const bucketCounts = new Int32Array(ALPHA_BUCKETS);
  for (let b = 0; b < ALPHA_BUCKETS; b++) {
    bucketCoords.push(new Float32Array(MAX_BUCKET_SEGS * 4));
  }

  // Pre-allocated palette & offscreen sprite caches
  let pal = null;
  let sprites = null;

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function buildPalette(dark) {
    const base = dark
      ? {
          dots: [
            [238, 200, 116],
            [214, 168, 78],
            [248, 240, 214],
            [156, 194, 238]
          ],
          line: [226, 186, 104],
          mouseLine: [246, 216, 140],
          ripple: [232, 194, 110],
          dotAlphaScale: 0.92,
          lineAlpha: 0.24,
          mouseLineAlpha: 0.44,
          glowAlpha: 0.36
        }
      : {
          dots: [
            [164, 118, 38],
            [192, 144, 58],
            [142, 102, 48],
            [46, 78, 120]
          ],
          line: [164, 118, 38],
          mouseLine: [164, 118, 38],
          ripple: [164, 118, 38],
          dotAlphaScale: 0.84,
          lineAlpha: 0.22,
          mouseLineAlpha: 0.40,
          glowAlpha: 0.28
        };

    base.lineStyles = [];
    for (let b = 0; b < ALPHA_BUCKETS; b++) {
      const frac = (b + 0.65) / ALPHA_BUCKETS;
      const a = (frac * base.lineAlpha).toFixed(3);
      base.lineStyles.push("rgba(" + base.line[0] + "," + base.line[1] + "," + base.line[2] + "," + a + ")");
    }
    base.mouseLineStyles = [];
    for (let b = 0; b < 3; b++) {
      const frac = (b + 0.65) / 3;
      const a = (frac * base.mouseLineAlpha).toFixed(3);
      base.mouseLineStyles.push("rgba(" + base.mouseLine[0] + "," + base.mouseLine[1] + "," + base.mouseLine[2] + "," + a + ")");
    }
    base.dotCssPrefix = base.dots.map(function (rgb) {
      return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ",";
    });
    base.ripplePrefix = "rgba(" + base.ripple[0] + "," + base.ripple[1] + "," + base.ripple[2] + ",";
    return base;
  }

  function makeOffscreen(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    return c;
  }

  function buildSprites(p) {
    const orbHalo = [];
    const orbPlain = [];
    const star = [];
    const petal = [];

    for (let idx = 0; idx < p.dots.length; idx++) {
      const rgb = p.dots[idx];
      const prefix = "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ",";

      // 1. Halo orb sprite (64x64, core radius ~ 8px, halo radius ~ 28px)
      const cHalo = makeOffscreen(64);
      const gh = cHalo.getContext("2d");
      const grad = gh.createRadialGradient(32, 32, 0, 32, 32, 28);
      grad.addColorStop(0, prefix + p.glowAlpha.toFixed(3) + ")");
      grad.addColorStop(1, prefix + "0)");
      gh.fillStyle = grad;
      gh.beginPath();
      gh.arc(32, 32, 28, 0, Math.PI * 2);
      gh.fill();
      gh.fillStyle = prefix + "1)";
      gh.beginPath();
      gh.arc(32, 32, 8, 0, Math.PI * 2);
      gh.fill();
      orbHalo.push(cHalo);

      // 2. Plain orb sprite (24x24, core radius 9px)
      const cPlain = makeOffscreen(24);
      const gp = cPlain.getContext("2d");
      gp.fillStyle = prefix + "1)";
      gp.beginPath();
      gp.arc(12, 12, 9, 0, Math.PI * 2);
      gp.fill();
      orbPlain.push(cPlain);

      // 3. 4-point star + halo sprite (64x64, star outer radius 14px, halo 29px)
      const cStar = makeOffscreen(64);
      const gs = cStar.getContext("2d");
      const sgrad = gs.createRadialGradient(32, 32, 0, 32, 32, 29);
      sgrad.addColorStop(0, prefix + p.glowAlpha.toFixed(3) + ")");
      sgrad.addColorStop(1, prefix + "0)");
      gs.fillStyle = sgrad;
      gs.beginPath();
      gs.arc(32, 32, 29, 0, Math.PI * 2);
      gs.fill();
      gs.fillStyle = prefix + "1)";
      gs.beginPath();
      const outerR = 14;
      const innerR = 3.2;
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const px = 32 + Math.cos(a) * rad;
        const py = 32 + Math.sin(a) * rad;
        if (i === 0) gs.moveTo(px, py);
        else gs.lineTo(px, py);
      }
      gs.closePath();
      gs.fill();
      star.push(cStar);

      // 4. Drifting petal sprite (48x48)
      const cPetal = makeOffscreen(48);
      const gpt = cPetal.getContext("2d");
      gpt.translate(24, 24);
      gpt.fillStyle = prefix + "1)";
      gpt.beginPath();
      const pr = 11;
      gpt.moveTo(0, -pr * 1.45);
      gpt.bezierCurveTo(pr * 1.15, -pr * 0.55, pr * 0.95, pr * 0.95, 0, pr * 1.45);
      gpt.bezierCurveTo(-pr * 0.95, pr * 0.95, -pr * 1.15, -pr * 0.55, 0, -pr * 1.45);
      gpt.closePath();
      gpt.fill();
      petal.push(cPetal);
    }

    return { orbHalo: orbHalo, orbPlain: orbPlain, star: star, petal: petal };
  }

  function refreshThemeResources() {
    darkCached = isDark();
    pal = buildPalette(darkCached);
    sprites = buildSprites(pal);
  }

  function updateReadingRect() {
    const mainEl = document.getElementById("main-content");
    if (!mainEl) {
      readingRect = null;
      return;
    }
    const r = mainEl.getBoundingClientRect();
    readingRect = {
      left: r.left - 18,
      right: r.right + 18,
      top: r.top - 12,
      bottom: r.bottom + 12
    };
  }

  function scheduleReadingRectUpdate() {
    if (scrollRectScheduled) return;
    scrollRectScheduled = true;
    window.requestAnimationFrame(function () {
      scrollRectScheduled = false;
      updateReadingRect();
    });
  }

  function getReadingMask(x, y, minAlpha) {
    if (!readingRect) return 1;
    const floor = minAlpha !== undefined ? minAlpha : 0.14;
    const feather = 56;

    const dx = x < readingRect.left ? readingRect.left - x : (x > readingRect.right ? x - readingRect.right : 0);
    const dy = y < readingRect.top ? readingRect.top - y : (y > readingRect.bottom ? y - readingRect.bottom : 0);

    if (dx === 0 && dy === 0) {
      const inLeft = x - readingRect.left;
      const inRight = readingRect.right - x;
      const inTop = y - readingRect.top;
      const inBottom = readingRect.bottom - y;
      let depth = inLeft < inRight ? inLeft : inRight;
      if (inTop < depth) depth = inTop;
      if (inBottom < depth) depth = inBottom;
      const tIn = depth >= 36 ? 1 : depth / 36;
      const mid = (1 + floor) * 0.42;
      return mid - (mid - floor) * tIn;
    }

    if (dx >= feather || dy >= feather) return 1;
    const d2 = dx * dx + dy * dy;
    if (d2 >= feather * feather) return 1;
    const tOut = Math.sqrt(d2) / feather;
    const mid = (1 + floor) * 0.42;
    return mid + (1 - mid) * tOut;
  }

  function pickMarginBiasedX() {
    if (readingRect && width > 960 && Math.random() < 0.64) {
      const leftSpan = Math.max(40, readingRect.left);
      const rightSpan = Math.max(40, width - readingRect.right);
      const total = leftSpan + rightSpan;
      if (Math.random() < leftSpan / total) {
        return Math.random() * leftSpan;
      }
      return readingRect.right + Math.random() * rightSpan;
    }
    return Math.random() * width;
  }

  function createParticle(randomY) {
    const roll = Math.random();
    const kind = roll < 0.22 ? 2 : (roll < 0.42 ? 1 : 0); // 0=orb, 1=star, 2=petal
    const colorIdx = Math.floor(Math.random() * 4);
    const speed = kind === 2 ? 0.20 + Math.random() * 0.28 : 0.14 + Math.random() * 0.24;
    const angle = Math.random() * Math.PI * 2;
    return {
      x: pickMarginBiasedX(),
      y: randomY ? Math.random() * height : -14,
      vx: Math.cos(angle) * speed,
      vy: kind === 2 ? 0.16 + Math.random() * 0.20 : Math.sin(angle) * speed,
      r: kind === 2 ? 3.2 + Math.random() * 2.6 : (kind === 1 ? 2.6 + Math.random() * 2.2 : 1.5 + Math.random() * 2.6),
      kind: kind,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.016,
      colorIdx: colorIdx,
      baseAlpha: 0.44 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.014 + Math.random() * 0.020
    };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    // Cap ambient backdrop DPR at 1.25 — cuts GPU fill-rate by ~60% on Retina with identical softness
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    updateReadingRect();

    gridCols = Math.ceil(width / CONNECT_DIST) + 2;
    gridRows = Math.ceil(height / CONNECT_DIST) + 2;
    const totalCells = gridCols * gridRows;
    if (gridHead.length < totalCells) {
      gridHead = new Int16Array(totalCells);
    }

    const targetCount = Math.max(54, Math.min(86, Math.floor((width * height) / 18500)));
    if (particles.length < targetCount) {
      while (particles.length < targetCount) particles.push(createParticle(true));
    } else if (particles.length > targetCount) {
      particles.length = targetCount;
    }

    if (gridNext.length < targetCount) {
      gridNext = new Int16Array(targetCount + 16);
      pCellX = new Int16Array(targetCount + 16);
      pCellY = new Int16Array(targetCount + 16);
      pMaskCache = new Float32Array(targetCount + 16);
    }
  }

  function pushLineSegment(bucket, x1, y1, x2, y2) {
    const cnt = bucketCounts[bucket];
    if (cnt >= MAX_BUCKET_SEGS) return;
    const arr = bucketCoords[bucket];
    const off = cnt * 4;
    arr[off] = x1;
    arr[off + 1] = y1;
    arr[off + 2] = x2;
    arr[off + 3] = y2;
    bucketCounts[bucket] = cnt + 1;
  }

  function connectPair(i, j, maskA) {
    const a = particles[i];
    const b = particles[j];
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const d2 = dx * dx + dy * dy;
    if (d2 >= CONNECT_DIST2) return;
    const d = Math.sqrt(d2);
    const maskB = pMaskCache[j];
    const mask = maskA < maskB ? maskA : maskB;
    const frac = (1 - d / CONNECT_DIST) * mask;
    if (frac < 0.06) return;
    let bucket = (frac * ALPHA_BUCKETS) | 0;
    if (bucket >= ALPHA_BUCKETS) bucket = ALPHA_BUCKETS - 1;
    pushLineSegment(bucket, a.x, a.y, b.x, b.y);
  }

  function drawFrame(dtScale) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, height);
    if (!enabled) return;

    const n = particles.length;
    const totalCells = gridCols * gridRows;
    gridHead.fill(-1, 0, totalCells);

    // 1. Update particles & populate O(N) spatial hash grid
    for (let i = 0; i < n; i++) {
      const p = particles[i];
      p.phase += p.twinkleSpeed * dtScale;
      p.rot += p.vrot * dtScale;

      if (p.kind === 2) {
        p.vx += Math.sin(p.phase * 0.7) * 0.004 * dtScale;
      }

      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < MOUSE_DIST2 && d2 > 9) {
          const d = Math.sqrt(d2);
          const force = (1 - d / MOUSE_DIST) * 0.026 * dtScale;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
      }

      const damp = dtScale === 1 ? 0.992 : Math.pow(0.992, dtScale);
      p.vx *= damp;
      p.vy *= damp;
      const spd2 = p.vx * p.vx + p.vy * p.vy;
      if (spd2 < 0.0196) {
        p.vx += (Math.random() - 0.5) * 0.035;
        p.vy += (Math.random() - 0.5) * 0.035;
      } else if (spd2 > 1.1025) {
        const inv = 1.05 / Math.sqrt(spd2);
        p.vx *= inv;
        p.vy *= inv;
      }

      p.x += p.vx * dtScale;
      p.y += p.vy * dtScale;

      if (p.x < -18) p.x = width + 18;
      else if (p.x > width + 18) p.x = -18;
      if (p.y < -18) p.y = height + 18;
      else if (p.y > height + 18) p.y = -18;

      if (p.kind !== 2) {
        let cx = ((p.x + 18) / CONNECT_DIST) | 0;
        let cy = ((p.y + 18) / CONNECT_DIST) | 0;
        if (cx < 0) cx = 0; else if (cx >= gridCols) cx = gridCols - 1;
        if (cy < 0) cy = 0; else if (cy >= gridRows) cy = gridRows - 1;
        const cellIdx = cy * gridCols + cx;
        pCellX[i] = cx;
        pCellY[i] = cy;
        pMaskCache[i] = getReadingMask(p.x, p.y, 0.11);
        gridNext[i] = gridHead[cellIdx];
        gridHead[cellIdx] = i;
      }
    }

    // 2. O(N) Spatial-Grid Constellation Batching (<= 6 stroke() calls total!)
    bucketCounts.fill(0);
    for (let i = 0; i < n; i++) {
      if (particles[i].kind === 2) continue;
      const cx = pCellX[i];
      const cy = pCellY[i];
      const maskA = pMaskCache[i];

      // Same cell (only subsequent linked items to avoid duplicate pairs)
      for (let j = gridNext[i]; j !== -1; j = gridNext[j]) {
        connectPair(i, j, maskA);
      }

      // 4 forward neighbor cells: (cx+1, cy), (cx-1, cy+1), (cx, cy+1), (cx+1, cy+1)
      if (cx + 1 < gridCols) {
        for (let j = gridHead[cy * gridCols + cx + 1]; j !== -1; j = gridNext[j]) {
          connectPair(i, j, maskA);
        }
      }
      if (cy + 1 < gridRows) {
        const rowBase = (cy + 1) * gridCols;
        if (cx - 1 >= 0) {
          for (let j = gridHead[rowBase + cx - 1]; j !== -1; j = gridNext[j]) {
            connectPair(i, j, maskA);
          }
        }
        for (let j = gridHead[rowBase + cx]; j !== -1; j = gridNext[j]) {
          connectPair(i, j, maskA);
        }
        if (cx + 1 < gridCols) {
          for (let j = gridHead[rowBase + cx + 1]; j !== -1; j = gridNext[j]) {
            connectPair(i, j, maskA);
          }
        }
      }
    }

    ctx.lineWidth = 0.95;
    for (let b = 0; b < ALPHA_BUCKETS; b++) {
      const cnt = bucketCounts[b];
      if (cnt === 0) continue;
      const arr = bucketCoords[b];
      ctx.strokeStyle = pal.lineStyles[b];
      ctx.beginPath();
      for (let k = 0; k < cnt; k++) {
        const off = k * 4;
        ctx.moveTo(arr[off], arr[off + 1]);
        ctx.lineTo(arr[off + 2], arr[off + 3]);
      }
      ctx.stroke();
    }

    // 2b. Mouse constellation lines (batched into 3 opacity buckets via spatial neighbors)
    if (mouse.active) {
      const mouseMask = getReadingMask(mouse.x, mouse.y, 0.22);
      const mcx = ((mouse.x + 18) / CONNECT_DIST) | 0;
      const mcy = ((mouse.y + 18) / CONNECT_DIST) | 0;
      const minX = Math.max(0, mcx - 2);
      const maxX = Math.min(gridCols - 1, mcx + 2);
      const minY = Math.max(0, mcy - 2);
      const maxY = Math.min(gridRows - 1, mcy + 2);

      bucketCounts[0] = bucketCounts[1] = bucketCounts[2] = 0;
      for (let gy = minY; gy <= maxY; gy++) {
        const rBase = gy * gridCols;
        for (let gx = minX; gx <= maxX; gx++) {
          for (let i = gridHead[rBase + gx]; i !== -1; i = gridNext[i]) {
            const a = particles[i];
            const dx = a.x - mouse.x;
            const dy = a.y - mouse.y;
            const md2 = dx * dx + dy * dy;
            if (md2 >= MOUSE_DIST2) continue;
            const frac = (1 - Math.sqrt(md2) / MOUSE_DIST) * Math.min(1, (pMaskCache[i] + mouseMask) * 0.55);
            if (frac < 0.04) continue;
            let mb = (frac * 3) | 0;
            if (mb > 2) mb = 2;
            pushLineSegment(mb, a.x, a.y, mouse.x, mouse.y);
          }
        }
      }
      for (let b = 0; b < 3; b++) {
        const cnt = bucketCounts[b];
        if (cnt === 0) continue;
        const arr = bucketCoords[b];
        ctx.strokeStyle = pal.mouseLineStyles[b];
        ctx.beginPath();
        for (let k = 0; k < cnt; k++) {
          const off = k * 4;
          ctx.moveTo(arr[off], arr[off + 1]);
          ctx.lineTo(arr[off + 2], arr[off + 3]);
        }
        ctx.stroke();
      }
    }

    // 3. Draw pre-baked sprites (zero createRadialGradient, zero trig loops)
    for (let i = 0; i < n; i++) {
      const p = particles[i];
      const breath = 0.68 + 0.32 * Math.sin(p.phase);
      const zoneMask = p.kind === 2 ? getReadingMask(p.x, p.y, 0.06) : pMaskCache[i];
      const alpha = Math.min(1, p.baseAlpha * breath * pal.dotAlphaScale * zoneMask);
      if (alpha < 0.02) continue;

      ctx.globalAlpha = alpha;
      if (p.kind === 0) {
        if (p.r > 2.0) {
          const size = p.r * 7.6;
          const half = size * 0.5;
          ctx.drawImage(sprites.orbHalo[p.colorIdx], p.x - half, p.y - half, size, size);
        } else {
          const size = p.r * 2.7;
          const half = size * 0.5;
          ctx.drawImage(sprites.orbPlain[p.colorIdx], p.x - half, p.y - half, size, size);
        }
      } else if (p.kind === 1) {
        const size = p.r * 7.6;
        const half = size * 0.5;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.drawImage(sprites.star[p.colorIdx], -half, -half, size, size);
        ctx.restore();
      } else {
        const size = p.r * 4.4;
        const half = size * 0.5;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.drawImage(sprites.petal[p.colorIdx], -half, -half, size, size);
        ctx.restore();
      }
    }

    // 4. Cursor stardust & click-burst sparks (using pre-baked sprites)
    for (let i = trail.length - 1; i >= 0; i--) {
      const sp = trail[i];
      sp.x += sp.vx * dtScale;
      sp.y += sp.vy * dtScale;
      const damp = dtScale === 1 ? 0.96 : Math.pow(0.96, dtScale);
      sp.vx *= damp;
      sp.vy *= damp;
      sp.alpha *= dtScale === 1 ? 0.945 : Math.pow(0.945, dtScale);
      sp.r *= dtScale === 1 ? 0.992 : Math.pow(0.992, dtScale);
      sp.rot += sp.vrot * dtScale;
      if (sp.alpha < 0.02 || sp.r < 0.35) {
        trail.splice(i, 1);
        continue;
      }
      const spMask = getReadingMask(sp.x, sp.y, 0.30);
      ctx.globalAlpha = sp.alpha * spMask;
      if (sp.star) {
        const size = sp.r * 6.8;
        const half = size * 0.5;
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(sp.rot);
        ctx.drawImage(sprites.star[sp.colorIdx], -half, -half, size, size);
        ctx.restore();
      } else {
        const size = sp.r * 2.8;
        const half = size * 0.5;
        ctx.drawImage(sprites.orbPlain[sp.colorIdx], sp.x - half, sp.y - half, size, size);
      }
    }

    // 5. Click ripples
    if (ripples.length > 0) {
      ctx.globalAlpha = 1;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += rp.speed * dtScale;
        rp.alpha *= dtScale === 1 ? 0.955 : Math.pow(0.955, dtScale);
        if (rp.alpha < 0.015 || rp.r > rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.lineWidth = rp.lineWidth;
        ctx.strokeStyle = pal.ripplePrefix + rp.alpha.toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    if (!enabled || document.hidden) {
      rafId = null;
      return;
    }

    const isInteractive =
      trail.length > 0 || ripples.length > 0 || (now - lastInteractTime < 1200);
    const minInterval = isInteractive ? 15 : 27; // ~60fps when interacting, ~36fps ambient

    const elapsed = lastFrameTime ? now - lastFrameTime : 16.67;
    if (elapsed >= minInterval) {
      lastFrameTime = now;
      const dtScale = Math.min(2.5, Math.max(0.5, elapsed / 16.67));
      drawFrame(dtScale);
    }

    rafId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (!enabled || rafId !== null) return;
    lastFrameTime = 0;
    rafId = window.requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, width, height);
  }

  function syncToggleUI() {
    const btn = document.getElementById("particles-toggle");
    if (!btn) return;
    btn.classList.toggle("is-active", enabled);
    btn.setAttribute("aria-pressed", String(enabled));
  }

  window.addEventListener("mousemove", function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
    lastInteractTime = performance.now();

    if (!enabled) return;
    const dx = mouse.x - mouse.lastTrailX;
    const dy = mouse.y - mouse.lastTrailY;
    if (dx * dx + dy * dy > 400) {
      mouse.lastTrailX = mouse.x;
      mouse.lastTrailY = mouse.y;
      trail.push({
        x: mouse.x + (Math.random() - 0.5) * 8,
        y: mouse.y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65 - 0.2,
        r: 1.4 + Math.random() * 1.7,
        alpha: darkCached ? 0.72 : 0.52,
        colorIdx: Math.floor(Math.random() * 4),
        star: Math.random() < 0.35,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.06
      });
      if (trail.length > 42) trail.shift();
    }
  }, { passive: true });

  window.addEventListener("mouseleave", function () {
    mouse.active = false;
  });

  window.addEventListener("click", function (e) {
    if (!enabled) return;
    if (e.target.closest("a, button, input, .pub-drawer")) return;
    lastInteractTime = performance.now();
    const baseA = darkCached ? 0.48 : 0.34;
    ripples.push({ x: e.clientX, y: e.clientY, r: 5, maxR: 112, speed: 2.1, lineWidth: 1.3, alpha: baseA });
    ripples.push({ x: e.clientX, y: e.clientY, r: 2, maxR: 80, speed: 1.45, lineWidth: 0.9, alpha: baseA * 0.72 });
    for (let k = 0; k < 8; k++) {
      const ang = (Math.PI * 2 * k) / 8 + (Math.random() - 0.5) * 0.3;
      const spd = 1.1 + Math.random() * 1.7;
      trail.push({
        x: e.clientX,
        y: e.clientY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 1.8 + Math.random() * 1.8,
        alpha: darkCached ? 0.85 : 0.65,
        colorIdx: k % 4,
        star: k % 2 === 0,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.08
      });
    }
    if (trail.length > 48) trail.splice(0, trail.length - 48);
  }, { passive: true });

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("scroll", scheduleReadingRectUpdate, { passive: true });

  if ("MutationObserver" in window) {
    new MutationObserver(function () {
      if (isDark() !== darkCached) {
        refreshThemeResources();
        if (enabled) drawFrame(0.01);
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (enabled) {
      start();
    }
  });

  const toggleBtn = document.getElementById("particles-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      enabled = !enabled;
      try { localStorage.setItem("site-particles", enabled ? "on" : "off"); } catch (e) {}
      syncToggleUI();
      if (enabled) start();
      else stop();
    });
  }

  refreshThemeResources();
  resize();
  syncToggleUI();
  if (enabled) {
    drawFrame(1);
    start();
  }
})();
