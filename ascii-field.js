(() => {
  const canvas = document.getElementById("ascii-canvas");
  const ctx = canvas.getContext("2d");
  const field = window.paperField;
  const intro = document.querySelector(field ? ".paper-head" : ".intro");
  const column = document.querySelector(field ? "main" : ".reading");
  const button = document.getElementById("formula");
  const figure = document.getElementById("figure");
  const equation = document.getElementById("equation");
  const hint = document.querySelector(".hint");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const { sin, cos, exp, abs, hypot, min, max, PI, tanh, atan2, floor } = Math;
  const clamp = (t, lo = 0, hi = 1) => min(hi, max(lo, t));
  const smooth = t => clamp(t) ** 2 * (3 - 2 * clamp(t));

  // Pure reliable typographic ASCII ink ramp: whisper-light dots -> crisp medium marks -> rich core symbols.
  // Contour mode (03 Deferral & Paper 04) uses indices 0 (·), 4 (-), 5 (+).
  // Density modes (01, 02, Papers 01/02/03/05/06) climb continuously through [0,1,2,4,5,6,7].
  const glyphs = "·.:˙-+×*";
  const densityRamp = [0, 1, 2, 4, 5, 6, 7];
  const atlas = document.createElement("canvas");
  let w, h, dpr, unit, tile, mobile, dark, scroll, copy, reading, plate, hintRect;
  let cx, cy, radius, a, b, c, s, mode = 0, p = 1.15;
  let phase = 0, frame = 0, last = 0, waves = [];
  let pointer, px = 0, py = 0, strength = 0;

  function caption() {
    if (field) return;
    const zh = document.documentElement.lang.startsWith("zh");
    const names = zh
      ? ["二维边缘密度", "薄壳概率密度", "延迟等高线"]
      : ["2D Marginal Density", "Thin-Shell Density", "Deferral Contour"];
    const formula = [
      `ρ(x) ∝ exp(−½‖x‖ₚᵖ)  [p = ${p.toFixed(2)}]`,
      "S₂(K), ‖X‖² ≈ d",
      "tanh(tx)",
    ][mode];
    const label = names[mode] + " · " + formula;
    if (equation.textContent === label) return;
    figure.textContent = "0" + (mode + 1);
    equation.textContent = label;
    button.title = names[mode] + (zh ? " · 点击切换视图" : " · Click to change view");
    button.setAttribute("aria-label", label + (zh ? "，切换视图" : ", change view"));
    hint.hidden = mode !== 0;
  }

  // Three rows of ink at double resolution: row 0 light mist, row 1 medium tone, row 2 crisp semibold core.
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    mobile = w <= 740;
    dark = document.documentElement.dataset.theme === "dark";
    dpr = min(3, devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    unit = mobile ? .84 : max(1, w / 2000);
    tile = Math.ceil(18 * unit * max(2, dpr));
    atlas.width = tile * glyphs.length;
    atlas.height = 3 * tile;
    const pen = atlas.getContext("2d");
    const colors = dark
      ? ["rgb(212,219,230)", "rgb(232,238,247)", "rgb(248,250,255)"]
      : ["rgb(38,42,50)", "rgb(22,25,31)", "rgb(14,16,21)"];
    pen.textAlign = "center";
    pen.textBaseline = "alphabetic";
    colors.forEach((color, row) => {
      pen.fillStyle = color;
      const weight = row === 2 ? "600 " : row === 1 ? "500 " : "400 ";
      for (let i = 0; i < glyphs.length; i++) {
        const scale = i < 4 ? .76 : i < 6 ? .82 : .78;
        pen.font = `${weight}${tile * scale}px Menlo, Consolas, monospace`;
        const m = pen.measureText(glyphs[i]);
        const offset = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
        pen.fillText(glyphs[i], tile * (i + .5), tile * (row + .5) + offset);
      }
    });
    request();
  }

  // Feather each reading measure & bottom captions, keeping open margins at crisp gallery contrast.
  function visibility(x, y) {
    const heroMask = smooth((copy.right + 145 - x) / 165) *
      smooth((y - copy.top + 115) / 120) * smooth((copy.bottom + 115 - y) / 120);
    if (field) {
      const bodyMask = smooth((x - reading.left + 85) / 105) * smooth((reading.right + 85 - x) / 105)
        * smooth((y - plate.top + 84) / 88);
      return (1 - .93 * bodyMask) * (1 - .93 * heroMask) * (.14 + .86 * smooth((y + scroll - 42) / 86));
    }
    const textMask = smooth((reading.right + 96 - x) / 98) *
      smooth((x - reading.left + 52) / 54) * smooth((y - reading.top) / 86);
    const captionMask = smooth((x - plate.left + 86) / 88) *
      smooth((62 - abs(y - plate.top - plate.height / 2)) / 44);
    const hintMask = hintRect && hintRect.width > 0
      ? smooth((hintRect.right + 76 - x) / 78) * smooth((54 - abs(y - hintRect.top - hintRect.height / 2)) / 38)
      : 0;
    return (1 - .87 * heroMask) * (1 - .64 * textMask) * (1 - .90 * captionMask) * (1 - .88 * hintMask) *
      (.24 + .76 * smooth((y + scroll - 46) / 96));
  }

  function stamp(x, y, glyph, alpha, row, angle = 0) {
    if (x < -12 || y < -12 || x > w + 12 || y > h + 12) return;
    for (const wave of waves) {
      const dx = x - wave.x, dy = y - wave.y;
      const front = exp(-(dx * dx + dy * dy) / wave.variance) - exp(-1);
      const pulse = wave.fade * exp(-52 * front * front);
      const shift = .074 * pulse * (1 - 6.5 * front);
      x += dx * shift;
      y += dy * shift;
      alpha += (.64 - alpha) * pulse;
    }
    alpha *= visibility(x, y);
    if (alpha < .018) return;
    const u = dpr * cos(angle), v = dpr * sin(angle);
    ctx.setTransform(u, v, -v, u, x * dpr, y * dpr);
    ctx.globalAlpha = min(1, alpha);
    const size = 18 * unit;
    ctx.drawImage(atlas, glyph * tile, row * tile, tile, tile,
      -size * .5, -size * .5, size, size);
  }

  function tilt(x, y) {
    return strength ? strength * exp(-((x - px) ** 2 + (y - py) ** 2) / (.16 * radius ** 2)) : 0;
  }

  // Deterministic Interleaved Gradient Noise for silky, banding-free, flicker-free spatial dithering.
  function ign(ix, iy) {
    const f = (0.06711056 * ix + 0.00583715 * iy) % 1;
    return (52.9829189 * f) % 1;
  }

  // Slow organic traveling probability-current field so every density cloud visibly breathes & drifts.
  function drift(u, v, speed = 1) {
    const t = phase * speed;
    return 0.145 * sin(2.4 * u - 1.25 * t + 0.75 * v) * cos(2.1 * v + 0.92 * t)
      + 0.095 * cos(3.2 * v - 1.48 * t - 1.35 * u);
  }

  // Shared continuous ASCII concentration renderer (spatial sparsity + optical glyph weight + ink opacity).
  function renderDensity(sampleFn) {
    const dx = 10.8 * unit, dy = 15.2 * unit;
    let iy = 0;
    for (let y = dy * .5; y < h; y += dy, iy++) {
      let ix = 0;
      for (let x = dx * .5; x < w; x += dx, ix++) {
        const u = (x - cx) / radius, v = (y - cy) / radius;
        const g = tilt(x, y);
        const raw = sampleFn(u, v, g, x, y);
        if (raw <= .022) continue;

        const dither = ign(ix, iy);
        const d = clamp(raw);
        // Outer tails thin out smoothly by spatial occupancy; dense cores fill 100% and climb the glyph ramp.
        const occupancy = smooth((d - .02) / .42);
        if (occupancy < .995 && dither > occupancy) continue;

        // Smooth dithered glyph progression: · . : - + x * with zero concentric rings.
        const tone = d ** .88;
        const rampPos = clamp(tone * (densityRamp.length - .15) + (dither - .5) * .95, 0, densityRamp.length - .01);
        const glyph = densityRamp[floor(rampPos)];
        const row = d > .68 || g > .45 ? 2 : d > .34 ? 1 : 0;
        const baseAlpha = dark
          ? (.14 + .56 * (d ** 1.05))
          : (.13 + .48 * (d ** 1.05));
        const pulse = .84 + .16 * sin(phase * 1.55 + u * 2.4 - v * 2.1);
        const alpha = baseAlpha * pulse + .18 * g;
        stamp(x, y, glyph, alpha, row);
      }
    }
  }

  // Mode 01: 2D l_p Marginal Density cloud ρ(x) ∝ exp(−½‖x‖_p^p) with unmistakable shape & slow drift.
  function marginalDensity() {
    const ocx = .052 * sin(phase * .52), ocy = .042 * cos(phase * .44);
    renderDensity((u0, v0, g) => {
      const u = u0 - ocx, v = v0 - ocy;
      const rx = (c * u + s * v) / a;
      const ry = (c * v - s * u) / b;
      const E = .5 * (abs(rx) ** p + abs(ry) ** p);
      // Clean high-contrast peak so diamond (p=1.15) -> circle (p=2) -> squircle (p=5.5) reads unmistakably.
      const base = exp(-1.05 * E);
      const wave = 1 + 1.25 * drift(rx, ry, 1.1);
      const halo = .10 * exp(-.32 * E);
      return clamp((base * wave + halo) * (1 + .32 * g) + .16 * g * exp(-.40 * E));
    });
  }

  // Mode 02: 2D Thin-Shell Probability Density cloud (hollow airy center, glowing breathing annular shell).
  function thinShellDensity() {
    const ocx = .042 * cos(phase * .46), ocy = .036 * sin(phase * .40);
    renderDensity((u0, v0, g) => {
      const u = u0 - ocx, v = v0 - ocy;
      const r = hypot(u, v);
      const th = atan2(v, u);
      const R = .69 + .064 * cos(3 * th - phase * .86) + .040 * sin(5 * th + phase * .66)
        + .045 * sin(phase * .74);
      const sigma = .15 + .028 * cos(2 * th + phase * .62);
      const z = (r - R - .065 * g) / sigma;
      // Traveling azimuthal probability current drifting calmly around the shell.
      const azimuth = .76 + .24 * sin(2 * th - phase * 1.15) * cos(3 * th + phase * .55)
        + .16 * cos(th + phase * .72);
      const shellMass = exp(-.5 * z * z) * azimuth;
      const outerMist = .20 * exp(-.12 * z * z) * (.82 + .18 * sin(3 * th + phase * .92));
      const cavity = smooth((r - .18) / .34);
      const d = (shellMass * 1.02 + outerMist) * (.12 + .88 * cavity);
      return clamp(d * (1 + .28 * g) + .16 * g * exp(-.45 * z * z));
    });
  }

  // Mode 03 (Deferral Contour · tanh(tx)): Keep beloved sweeping contour filaments + smooth gliding flow!
  const ridge = u => -(0.43 + 0.062 * sin(phase * .80)) * tanh((2.18 + .25 * cos(phase * .60)) * u)
    + 0.052 * sin(2.35 * u - phase * 1.28) * exp(-0.28 * u * u);
  const spread = u => 0.104 + 0.056 * tanh(1.75 * u) ** 2 + 0.014 * sin(phase * .95 + u * 1.7);

  function deferralMist() {
    const dx = 12 * unit, dy = 18 * unit;
    let iy = 0;
    for (let y = dy / 2; y < h; y += dy, iy++) {
      let ix = 0;
      for (let x = dx / 2; x < w; x += dx, ix++) {
        const u = (x - cx) / radius, v = (y - cy) / radius;
        const g = tilt(x, y);
        const z = (v - ridge(u) - .09 * g) / spread(u);
        const crest = exp(-8 * z * z);
        const density = 1 / Math.cosh(.50 * z) ** 2 + .18 * exp(-.035 * z * z);
        const dither = ign(ix, iy);
        const tone = clamp(density + .12 * (dither - .5));
        const alpha = ((dark ? .09 : .10) + (dark ? .12 : .13) * tone) *
          smooth(density * 6.5) + .13 * g;
        const glyph = tone > .58 ? 2 : dither < .32 ? 1 : dither > .78 ? 3 : 0;
        stamp(x, y, glyph, alpha + .24 * crest, crest > .5 ? 1 : 0);
      }
    }
  }

  const segments = 320;
  function filament(point, opacity, style, open = false, flowSpeed = 0) {
    const steps = open ? Math.ceil(w / 6) : segments;
    const stepLen = (style === 0 ? 6.2 : style === 2 ? 7.2 : 10.6) * unit;
    let [x, y] = point(0, 0);
    let offset = flowSpeed ? (((-phase * flowSpeed * unit) % stepLen) + stepLen) % stepLen : 0;
    let index = 0;
    for (let i = 1; i <= steps; i++) {
      const [nx, ny] = point(i / steps, i);
      const dx = nx - x, dy = ny - y, length = hypot(dx, dy);
      const angle = atan2(dy, dx);
      while (offset < length) {
        const X = x + dx * offset / length, Y = y + dy * offset / length;
        const g = tilt(X, Y);
        const glint = .78 + .22 * sin(phase * 2.1 - i / steps * 5 * PI + style);
        const alpha = opacity * glint * (dark ? 1.04 : 1);
        const ink = alpha + ((dark ? .76 : .72) - alpha) * g;
        const mark = index % 13 === 0 ? 5 : style === 0 ? 0 : 4;
        stamp(X, Y, mark, ink, g > .42 ? 2 : 1, mark === 4 ? angle : 0);
        offset += stepLen;
        index++;
      }
      offset -= length;
      x = nx;
      y = ny;
    }
  }

  function deferralContours() {
    deferralMist();
    for (let i = -10; i <= 10; i++) {
      const speed = 18 + (abs(i) % 3) * 4;
      filament(t => {
        const x = t * (w + 24) - 12, u = (x - cx) / radius;
        const y = cy + radius * (ridge(u) + .49 * i * spread(u));
        return [x, y + radius * .09 * tilt(x, y)];
      }, (i === 0 ? .66 : .49) * exp(-.021 * i * i), i === 0 ? 2 : i % 2 ? 0 : 1, true, speed);
    }
  }

  function paint(now) {
    frame = 0;
    if (!last) last = now - 33;
    const dt = min(.08, max(0, (now - last) / 1000));
    if (!reduced.matches && dt < 1 / 32) return request();
    last = now;
    const ease = reduced.matches ? 1 : 1 - exp(-dt * 8);
    scroll = scrollY;
    const progress = clamp(scroll / max(1, document.documentElement.scrollHeight - h));
    const target = progress < .26 ? 1.15 + .85 * smooth(progress / .26)
      : 2 + 3.5 * smooth((progress - .26) / .74);
    p += (target - p) * ease;
    // Unmistakable, graceful slow living motion (~10.8s full cycle — visibly alive in <1s, never frantic).
    if (!reduced.matches) phase += dt * .58;
    caption();
    copy = intro.getBoundingClientRect();
    reading = column.getBoundingClientRect();
    plate = (field ? document.querySelector("figure") : button).getBoundingClientRect();
    hintRect = !field && hint && !hint.hidden ? hint.getBoundingClientRect() : null;
    cx = w * (mobile ? .5 : .67);
    cy = mobile ? .5 * h + .19 * h * smooth(reading.top / h) : .48 * h;
    radius = max(1, .52 * min(w, h));
    a = .60 + .075 * sin(phase * .78);
    b = .41 - .055 * cos(phase * .68);
    c = cos(phase * .34 - .38);
    s = sin(phase * .34 - .38);
    if (field) {
      cx = w * (mobile ? .88 : .80);
      cy = copy.bottom * .5 + 42 + scroll * .38;
      radius = min(.35 * w, .44 * h);
      mode = field.mode;
    }
    if (pointer) {
      px += (pointer.x - px) * ease;
      py += (pointer.y - py) * ease;
    }
    strength += ((pointer ? 1 : 0) - strength) * ease;
    if (strength < .001) strength = 0;
    waves = waves.filter(wave => now - wave.start < 2100);
    for (const wave of waves) {
      const age = clamp((now - wave.start) / 2100);
      wave.variance = radius ** 2 * (.001 + 1.65 * age);
      wave.fade = smooth(age * 14) * (1 - smooth(age));
    }
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (field?.draw) {
      field.draw({
        w, h, cx, cy, radius, unit, phase, progress,
        tilt, stamp, filament, renderDensity, drift, clamp, smooth,
      });
    } else {
      [marginalDensity, thinShellDensity, deferralContours][mode]();
    }
    if (!reduced.matches) request();
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function reset() {
    waves = [];
    pointer = null;
    strength = 0;
    request();
  }
  if (button) button.onclick = () => {
    mode = (mode + 1) % 3;
    caption();
    reset();
  };
  addEventListener("pointermove", e => {
    if (reduced.matches || e.pointerType === "touch") return;
    if (e.target.closest("a, button, input, #plot")) {
      pointer = null;
      return;
    }
    pointer = { x: e.clientX, y: e.clientY };
    if (!strength) { px = pointer.x; py = pointer.y; }
  });
  document.documentElement.addEventListener("pointerleave", () => { pointer = null; });
  addEventListener("click", e => {
    if (reduced.matches || e.target.closest("a, button, input, #plot")) return;
    waves = waves.slice(-2);
    waves.push({ x: e.clientX, y: e.clientY, start: performance.now() });
  });
  addEventListener("resize", resize);
  addEventListener("scroll", request, { passive: true });
  document.addEventListener("themechange", resize);
  document.addEventListener("languagechange", () => { caption(); request(); });
  reduced.addEventListener("change", reset);
  new ResizeObserver(request).observe(column);
  document.fonts.ready.then(request);
  resize();
})();
