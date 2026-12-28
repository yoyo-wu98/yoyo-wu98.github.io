(() => {
  const canvas = document.getElementById("ascii-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });
  const coordEl = document.getElementById("coord-readout");
  const fpsEl = document.getElementById("fps-readout");
  const modeButtons = Array.from(document.querySelectorAll(".mode-btn"));
  const motionToggle = document.getElementById("motion-toggle");

  // Graduated ASCII density ramp from void to peak luminance
  const RAMP_SHELL = "  .,:;-~=+*#%@";
  const RAMP_FLOW = "  .·-:;=+*#%@";
  const RAMP_WAVE = "  .`':;~=+x#%@";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = reducedMotion;
  let mode = "shell";
  let width = 0;
  let height = 0;
  let dpr = 1;
  let cols = 0;
  let rows = 0;
  const cellW = 11;
  const cellH = 18;

  const pointer = {
    x: 0.64,
    y: 0.36,
    tx: 0.64,
    ty: 0.36,
    vx: 0,
    vy: 0,
    active: false,
  };

  const ripples = [];
  let t = 0;
  let scrollNorm = 0;
  let rafId = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = '400 12px "Fragment Mono", ui-monospace, Menlo, monospace';
    ctx.textBaseline = "top";
    cols = Math.ceil(width / cellW) + 1;
    rows = Math.ceil(height / cellH) + 1;
  }

  function updateMotionLabel() {
    if (!motionToggle) return;
    motionToggle.textContent = paused ? "Resume" : "Pause";
    motionToggle.setAttribute("aria-pressed", String(paused));
    if (fpsEl) {
      fpsEl.textContent = mode + " · " + (paused ? "static" : "live");
    }
  }

  function fieldShell(nx, ny, time, px, py) {
    // Projected high-dimensional isotropic shell + cursor curvature perturbation
    const cx = nx - (0.64 + 0.08 * Math.sin(time * 0.27));
    const cy = (ny - (0.42 + scrollNorm * 0.16)) * (height / Math.max(width, 1));
    const dx = nx - px;
    const dy = (ny - py) * (height / Math.max(width, 1));
    const pDist = Math.hypot(dx, dy);

    const r = Math.hypot(cx, cy);
    const angle = Math.atan2(cy, cx);
    // Thin shell concentrates around r ~ 0.29 with rotating harmonic ripples
    const shellR = 0.28 + 0.025 * Math.cos(3 * angle - time * 0.6) + 0.014 * Math.sin(5 * angle + time * 0.4);
    const shellBand = Math.exp(-Math.pow((r - shellR) / 0.068, 2));
    const outerRing = 0.45 * Math.exp(-Math.pow((r - shellR * 1.62) / 0.09, 2));
    const lattice = 0.22 * (0.5 + 0.5 * Math.sin(cx * 22 + time * 0.7) * Math.cos(cy * 22 - time * 0.5));
    const cursorHalo = Math.exp(-pDist * pDist * 26) * (0.62 + 0.38 * Math.sin(pDist * 38 - time * 3.2));

    let v = shellBand * 0.78 + outerRing + lattice * (0.35 + shellBand * 0.5) + cursorHalo * 0.72;
    return { val: Math.min(1, v), hot: cursorHalo };
  }

  function fieldFlow(nx, ny, time, px, py) {
    // Non-normal saddle + rotating vortex streamlines deflected by cursor
    const x = (nx - 0.55) * 3.4;
    const y = (ny - 0.5) * 3.4 * (height / Math.max(width, 1));
    const dx = nx - px;
    const dy = (ny - py) * (height / Math.max(width, 1));
    const pDist = Math.hypot(dx, dy);

    const psi =
      Math.sin(x * 1.7 + Math.cos(y * 1.4 - time * 0.5)) *
      Math.cos(y * 1.9 - Math.sin(x * 1.3 + time * 0.45));
    const shear = Math.sin((x + y * 1.2) * 3.1 - time * 0.9) * 0.35;
    const vortex = Math.exp(-pDist * pDist * 24) * Math.sin(pDist * 42 - time * 3.5);
    const v = 0.42 + 0.34 * psi + 0.18 * shear + 0.55 * Math.abs(vortex);
    return { val: Math.max(0, Math.min(1, v)), hot: Math.exp(-pDist * pDist * 24) };
  }

  function fieldWave(nx, ny, time, px, py) {
    // Dual-source spectral interference lattice
    const aspect = height / Math.max(width, 1);
    const d1 = Math.hypot(nx - 0.32, (ny - 0.38) * aspect);
    const d2 = Math.hypot(nx - 0.76, (ny - 0.62) * aspect);
    const dp = Math.hypot(nx - px, (ny - py) * aspect);

    const w1 = Math.sin(d1 * 34 - time * 1.25);
    const w2 = Math.sin(d2 * 30 - time * 0.95 + 1.1);
    const wp = Math.exp(-dp * dp * 20) * Math.cos(dp * 44 - time * 3.0);

    const v = 0.38 + 0.28 * (w1 + w2) * 0.5 + 0.55 * Math.abs(wp);
    return { val: Math.max(0, Math.min(1, v)), hot: Math.exp(-dp * dp * 22) };
  }

  function render() {
    // Deep slate background (never pure #000)
    ctx.fillStyle = "#16191e";
    ctx.fillRect(0, 0, width, height);

    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;

    const ramp = mode === "shell" ? RAMP_SHELL : mode === "flow" ? RAMP_FLOW : RAMP_WAVE;
    const rampMax = ramp.length - 1;
    const aspect = height / Math.max(width, 1);

    // Decay click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].age += 0.018;
      if (ripples[i].age > 1.35) ripples.splice(i, 1);
    }

    for (let r = 0; r < rows; r++) {
      const ny = (r * cellH) / height;
      const pyPos = r * cellH;
      for (let c = 0; c < cols; c++) {
        const nx = (c * cellW) / width;

        let res;
        if (mode === "shell") res = fieldShell(nx, ny, t, pointer.x, pointer.y);
        else if (mode === "flow") res = fieldFlow(nx, ny, t, pointer.x, pointer.y);
        else res = fieldWave(nx, ny, t, pointer.x, pointer.y);

        let val = res.val;
        let hot = res.hot;

        for (let k = 0; k < ripples.length; k++) {
          const rp = ripples[k];
          const rd = Math.hypot(nx - rp.x, (ny - rp.y) * aspect);
          const ring = Math.exp(-Math.pow((rd - rp.age * 0.58) / 0.042, 2)) * (1 - rp.age / 1.35);
          if (ring > 0.02) {
            val = Math.min(1, val + ring * 0.72);
            hot = Math.min(1, hot + ring * 0.9);
          }
        }

        const idx = Math.floor(val * rampMax);
        if (idx <= 1) continue;
        const ch = ramp[idx];

        if (hot > 0.36) {
          // Warm vermilion-amber signal highlights only near active cursor/ripple
          const alpha = Math.min(0.86, 0.24 + hot * 0.58);
          ctx.fillStyle = `rgba(227, 134, 68, ${alpha.toFixed(3)})`;
        } else {
          // Restrained cool slate-chalk glyphs
          const alpha = Math.min(0.42, 0.07 + val * 0.29);
          ctx.fillStyle = `rgba(188, 198, 212, ${alpha.toFixed(3)})`;
        }
        ctx.fillText(ch, c * cellW, pyPos);
      }
    }
  }

  function tick() {
    if (!paused) {
      t += 0.016;
      render();
      rafId = requestAnimationFrame(tick);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    render();
  });

  window.addEventListener("pointermove", (e) => {
    pointer.tx = e.clientX / Math.max(width, 1);
    pointer.ty = e.clientY / Math.max(height, 1);
    pointer.active = true;
    if (coordEl) {
      coordEl.textContent = `x ${pointer.tx.toFixed(2)} · y ${pointer.ty.toFixed(2)}`;
    }
    if (paused) render();
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    ripples.push({
      x: e.clientX / Math.max(width, 1),
      y: e.clientY / Math.max(height, 1),
      age: 0,
    });
    if (ripples.length > 4) ripples.shift();
    if (paused) render();
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollNorm = window.scrollY / maxS;
    if (paused) render();
  }, { passive: true });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode || "shell";
      modeButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateMotionLabel();
      render();
    });
  });

  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      paused = !paused;
      updateMotionLabel();
      if (!paused) tick();
      else cancelAnimationFrame(rafId);
    });
  }

  resize();
  updateMotionLabel();
  render();
  if (!paused) tick();
})();
