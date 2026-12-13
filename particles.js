/**
 * ============================================================================
 * Poetic Interactive Particle & Stardust Canvas (particles.js)
 * ----------------------------------------------------------------------------
 * - Lush, visible orbs, 4-point star sparkles, drifting petals & constellations
 *   framing the outer margins & open areas of the page.
 * - Feathered Reading-Zone Mask: smoothly dims particles & lines to a quiet
 *   whisper as they pass behind the main text column (#main-content), keeping
 *   reading contrast 100% crisp without any hard box edges.
 * ============================================================================
 */
(function () {
  "use strict";

  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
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

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let particles = [];
  let trail = [];
  let ripples = [];
  let mouse = { x: -9999, y: -9999, active: false, lastTrailX: -9999, lastTrailY: -9999 };
  let readingRect = null;

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function updateReadingRect() {
    const mainEl = document.getElementById("main-content");
    if (!mainEl) {
      readingRect = null;
      return;
    }
    const r = mainEl.getBoundingClientRect();
    // Slight inward/outward padding so text margins stay completely calm
    readingRect = {
      left: r.left - 18,
      right: r.right + 18,
      top: r.top - 12,
      bottom: r.bottom + 12
    };
  }

  /**
   * Returns a smooth multiplier in [0.12, 1.0]:
   * - 1.0 outside the right reading column (full rich visuals in margins)
   * - Smoothly feathered over 56px at the edges
   * - ~0.12 (0.08 for petals) inside the reading column so text stays pristine
   */
  function getReadingMask(x, y, minAlpha) {
    if (!readingRect) return 1;
    const floor = minAlpha !== undefined ? minAlpha : 0.14;
    const feather = 56;

    // Signed distance outside readingRect (<= 0 means inside)
    const dx = Math.max(readingRect.left - x, 0, x - readingRect.right);
    const dy = Math.max(readingRect.top - y, 0, y - readingRect.bottom);
    const distOut = Math.hypot(dx, dy);

    if (distOut >= feather) return 1;
    if (distOut <= 0) {
      // Smoothly taper slightly deeper inside so edge never looks abrupt
      const inLeft = x - readingRect.left;
      const inRight = readingRect.right - x;
      const inTop = y - readingRect.top;
      const inBottom = readingRect.bottom - y;
      const depth = Math.min(inLeft, inRight, inTop, inBottom);
      const tIn = Math.min(1, depth / 36);
      const mid = (1 + floor) * 0.42;
      return mid - (mid - floor) * tIn;
    }
    const tOut = distOut / feather;
    const mid = (1 + floor) * 0.42;
    return mid + (1 - mid) * tOut;
  }

  function getPalette() {
    if (isDark()) {
      return {
        dots: [
          [238, 200, 116], // luminous gilded gold
          [214, 168, 78],  // rich antique amber gold
          [248, 240, 214], // warm champagne starlight
          [156, 194, 238]  // quiet astral indigo accent
        ],
        line: [226, 186, 104],
        mouseLine: [246, 216, 140],
        ripple: [232, 194, 110],
        dotAlphaScale: 0.94,
        lineAlpha: 0.25,
        mouseLineAlpha: 0.46,
        glowAlpha: 0.36
      };
    }
    return {
      dots: [
        [164, 118, 38],  // burnished antique gold
        [192, 144, 58],  // warm gilded gold
        [142, 102, 48],  // quiet bronze ink
        [46, 78, 120]    // scholarly indigo accent
      ],
      line: [164, 118, 38],
      mouseLine: [164, 118, 38],
      ripple: [164, 118, 38],
      dotAlphaScale: 0.84,
      lineAlpha: 0.23,
      mouseLineAlpha: 0.42,
      glowAlpha: 0.28
    };
  }

  function pickMarginBiasedX() {
    // Bias ~62% of particles toward left/right outer margins & sidebar area
    if (readingRect && width > 960 && Math.random() < 0.62) {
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
    const kind = roll < 0.22 ? "petal" : (roll < 0.40 ? "star" : "orb");
    const colorIdx = Math.floor(Math.random() * 4);
    const speed = kind === "petal" ? 0.20 + Math.random() * 0.30 : 0.14 + Math.random() * 0.26;
    const angle = Math.random() * Math.PI * 2;
    return {
      x: pickMarginBiasedX(),
      y: randomY ? Math.random() * height : -14,
      vx: Math.cos(angle) * speed,
      vy: kind === "petal" ? 0.16 + Math.random() * 0.22 : Math.sin(angle) * speed,
      r: kind === "petal" ? 3.2 + Math.random() * 2.8 : (kind === "star" ? 2.6 + Math.random() * 2.4 : 1.5 + Math.random() * 2.8),
      kind: kind,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.018,
      colorIdx: colorIdx,
      baseAlpha: 0.44 + Math.random() * 0.50,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.014 + Math.random() * 0.022
    };
  }

  function drawFourPointStar(x, y, r, rot, colorStr) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = colorStr;
    ctx.beginPath();
    const inner = r * 0.28;
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r * 1.65 : inner;
      const a = (i * Math.PI) / 4;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPetal(x, y, r, rot, colorStr) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = colorStr;
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.45);
    ctx.bezierCurveTo(r * 1.15, -r * 0.55, r * 0.95, r * 0.95, 0, r * 1.45);
    ctx.bezierCurveTo(-r * 0.95, r * 0.95, -r * 1.15, -r * 0.55, 0, -r * 1.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    updateReadingRect();

    const targetCount = Math.max(76, Math.min(120, Math.floor((width * height) / 13800)));
    if (particles.length < targetCount) {
      while (particles.length < targetCount) particles.push(createParticle(true));
    } else if (particles.length > targetCount) {
      particles.length = targetCount;
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    if (!enabled) return;

    updateReadingRect();
    const pal = getPalette();
    const connectDist = 152;
    const mouseDist = 220;

    // 1. Update particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += p.twinkleSpeed;
      p.rot += p.vrot;

      if (p.kind === "petal") {
        p.vx += Math.sin(p.phase * 0.7) * 0.004;
      }

      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < mouseDist * mouseDist && d2 > 9) {
          const d = Math.sqrt(d2);
          const force = (1 - d / mouseDist) * 0.028;
          p.vx += (dx / d) * force;
          p.vy += (dy / d) * force;
        }
      }

      p.vx *= 0.992;
      p.vy *= 0.992;
      const speed = Math.hypot(p.vx, p.vy);
      if (speed < 0.14) {
        p.vx += (Math.random() - 0.5) * 0.04;
        p.vy += (Math.random() - 0.5) * 0.04;
      } else if (speed > 1.05) {
        p.vx = (p.vx / speed) * 1.05;
        p.vy = (p.vy / speed) * 1.05;
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -18) p.x = width + 18;
      if (p.x > width + 18) p.x = -18;
      if (p.y < -18) p.y = height + 18;
      if (p.y > height + 18) p.y = -18;
    }

    // 2. Gossamer constellations (feathered cleanly around reading column)
    ctx.lineWidth = 0.95;
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      if (a.kind === "petal") continue;
      const maskA = getReadingMask(a.x, a.y, 0.10);

      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        if (b.kind === "petal") continue;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < connectDist * connectDist) {
          const d = Math.sqrt(d2);
          const maskMid = Math.min(maskA, getReadingMask((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, 0.10));
          const alpha = (1 - d / connectDist) * pal.lineAlpha * maskMid;
          if (alpha < 0.012) continue;
          ctx.strokeStyle =
            "rgba(" + pal.line[0] + "," + pal.line[1] + "," + pal.line[2] + "," + alpha.toFixed(3) + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      if (mouse.active) {
        const mx = a.x - mouse.x;
        const my = a.y - mouse.y;
        const md2 = mx * mx + my * my;
        if (md2 < mouseDist * mouseDist) {
          const md = Math.sqrt(md2);
          const mouseMask = getReadingMask(mouse.x, mouse.y, 0.22);
          const mAlpha = (1 - md / mouseDist) * pal.mouseLineAlpha * Math.min(1, (maskA + mouseMask) * 0.55);
          if (mAlpha >= 0.015) {
            ctx.strokeStyle =
              "rgba(" + pal.mouseLine[0] + "," + pal.mouseLine[1] + "," + pal.mouseLine[2] + "," + mAlpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
    }

    // 3. Draw luminous orbs, 4-point stars, and drifting petals
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const rgb = pal.dots[p.colorIdx];
      const breath = 0.68 + 0.32 * Math.sin(p.phase);
      // Petals fade even more softly behind reading text (0.06) so they never distract
      const zoneMask = getReadingMask(p.x, p.y, p.kind === "petal" ? 0.06 : 0.13);
      const alpha = Math.min(1, p.baseAlpha * breath * pal.dotAlphaScale * zoneMask);
      if (alpha < 0.015) continue;

      const fill = "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + alpha.toFixed(3) + ")";

      if (p.kind === "petal") {
        drawPetal(p.x, p.y, p.r, p.rot, fill);
      } else if (p.kind === "star") {
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.8);
        halo.addColorStop(0, "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + (alpha * pal.glowAlpha).toFixed(3) + ")");
        halo.addColorStop(1, "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ",0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.8, 0, Math.PI * 2);
        ctx.fill();
        drawFourPointStar(p.x, p.y, p.r, p.rot, fill);
      } else {
        if (p.r > 2.0) {
          const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
          halo.addColorStop(0, "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + (alpha * pal.glowAlpha).toFixed(3) + ")");
          halo.addColorStop(1, "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ",0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Draw cursor stardust & click-burst sparks (lightly softened over text)
    for (let i = trail.length - 1; i >= 0; i--) {
      const sp = trail[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= 0.96;
      sp.vy *= 0.96;
      sp.alpha *= 0.945;
      sp.r *= 0.992;
      sp.rot += sp.vrot;
      if (sp.alpha < 0.02 || sp.r < 0.3) {
        trail.splice(i, 1);
        continue;
      }
      const rgb = pal.dots[sp.colorIdx];
      const spMask = getReadingMask(sp.x, sp.y, 0.30);
      const color = "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + (sp.alpha * spMask).toFixed(3) + ")";
      if (sp.star) {
        drawFourPointStar(sp.x, sp.y, sp.r, sp.rot, color);
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Draw double-ring ink/water click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += rp.speed;
      rp.alpha *= 0.955;
      if (rp.alpha < 0.015 || rp.r > rp.maxR) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.lineWidth = rp.lineWidth;
      ctx.strokeStyle =
        "rgba(" + pal.ripple[0] + "," + pal.ripple[1] + "," + pal.ripple[2] + "," + rp.alpha.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function loop() {
    drawFrame();
    if (enabled && !document.hidden) {
      rafId = window.requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function start() {
    if (!enabled || rafId !== null) return;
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

    if (!enabled) return;
    const dist = Math.hypot(mouse.x - mouse.lastTrailX, mouse.y - mouse.lastTrailY);
    if (dist > 18) {
      mouse.lastTrailX = mouse.x;
      mouse.lastTrailY = mouse.y;
      trail.push({
        x: mouse.x + (Math.random() - 0.5) * 8,
        y: mouse.y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65 - 0.2,
        r: 1.4 + Math.random() * 1.8,
        alpha: isDark() ? 0.72 : 0.52,
        colorIdx: Math.floor(Math.random() * 4),
        star: Math.random() < 0.35,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.06
      });
      if (trail.length > 60) trail.shift();
    }
  }, { passive: true });

  window.addEventListener("mouseleave", function () {
    mouse.active = false;
  });

  window.addEventListener("click", function (e) {
    if (!enabled) return;
    if (e.target.closest("a, button, input, .pub-drawer")) return;
    const baseA = isDark() ? 0.48 : 0.34;
    ripples.push({ x: e.clientX, y: e.clientY, r: 5, maxR: 115, speed: 2.1, lineWidth: 1.3, alpha: baseA });
    ripples.push({ x: e.clientX, y: e.clientY, r: 2, maxR: 82, speed: 1.45, lineWidth: 0.9, alpha: baseA * 0.72 });
    for (let k = 0; k < 10; k++) {
      const ang = (Math.PI * 2 * k) / 10 + (Math.random() - 0.5) * 0.3;
      const spd = 1.1 + Math.random() * 1.8;
      trail.push({
        x: e.clientX,
        y: e.clientY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 1.8 + Math.random() * 2.0,
        alpha: isDark() ? 0.88 : 0.68,
        colorIdx: k % 4,
        star: k % 2 === 0,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.08
      });
    }
  }, { passive: true });

  window.addEventListener("resize", resize);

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

  resize();
  syncToggleUI();
  if (enabled) {
    drawFrame();
    start();
  }
})();
