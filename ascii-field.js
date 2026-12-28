(() => {
  const canvas = document.getElementById("ascii-canvas");
  const ctx = canvas.getContext("2d");
  const hero = document.querySelector(".hero");
  const intro = document.querySelector(".intro");
  const column = document.querySelector(".reading");
  const button = document.getElementById("formula");
  const figure = document.getElementById("figure");
  const equation = document.getElementById("equation");
  const hint = document.querySelector(".hint");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const { sin, cos, abs, exp, hypot, min, max, pow, PI } = Math;
  const clamp = x => max(0, min(1, x));
  const smooth = x => clamp(x) ** 2 * (3 - 2 * clamp(x));
  const ridge = (x, width) => clamp(1 - abs(x - Math.round(x)) / width);
  const ramp = " .,:;~+x*o#%@";
  const atlas = document.createElement("canvas");
  let w, h, ratio, dx, dy, size, cols, rows, cells, mobile;
  let mode = 0, phase = 0, last = 0, frame, p = 1.1;
  let tx = 0, ty = 0, aimX = 0, aimY = 0, waves = [];
  let cx, cy, radius, pointer;

  function caption() {
    const zh = document.documentElement.lang.startsWith("zh");
    const names = zh ? ["薄壳与高斯密度曲面", "各向同性薄壳", "逻辑延迟与福克尔–普朗克等高线"]
      : ["Thin shell & Gaussian density", "Isotropic thin shell", "Logistic deferral & Fokker–Planck contours"];
    figure.textContent = "0" + (mode + 1);
    button.title = names[mode] + (zh ? " · 点击切换视图" : " · Click to change view");
    button.setAttribute("aria-label", button.title);
    hint.hidden = mode !== 0;
    updateFormula();
  }

  function updateFormula() {
    const text = [`ρ(x) ∝ exp(−½‖x‖₂ᵖ)  [p = ${p.toFixed(2)}]`,
      "S₂(K)   ‖X‖² ≈ d", "2σ(2tx) − 1 = tanh(tx)"][mode];
    if (equation.textContent !== text) equation.textContent = text;
  }

  // Rasterize each glyph once at native resolution. Blit on integral device pixels.
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    mobile = w <= 740;
    ratio = min(3, devicePixelRatio || 1);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    dx = mobile ? 4.5 : max(5, w / 310);
    dy = dx * 1.56;
    cols = Math.ceil(w / dx);
    rows = Math.ceil(h / dy);
    cells = new Float32Array(cols * rows);
    size = Math.ceil(dy * 1.45 * ratio);
    atlas.width = size * ramp.length;
    atlas.height = size;
    const pen = atlas.getContext("2d");
    pen.fillStyle = document.documentElement.dataset.theme === "dark" ? "#e9eaec" : "#111214";
    pen.font = `${Math.round(dx * 1.83 * ratio)}px Menlo, Consolas, monospace`;
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    for (let i = 1; i < ramp.length; i++) pen.fillText(ramp[i], (i + .5) * size, size / 2);
    request();
  }

  // Orthographic projection. Trace each column from the near edge toward
  // the horizon; only points above its current silhouette can be seen.
  function density(angle) {
    const a = cos(angle), b = sin(angle);
    const pitch = .46 + .045 * sin(angle * 1.7);
    const bank = -.14 * cos(angle * .8);
    const extent = pow(5.5, 1 / p);
    const height = .78 + .046 * cos(angle * 1.2);
    const step = dy / radius / 3;
    // Pan slightly with the tilted mode: near p=1 the mode alone barely
    // moves even though the tail responds strongly to the linear term.
    const pan = .12 * max(0, 2 - p);
    const centerX = cx + pan * radius * tx;
    const centerY = cy + pan * radius * ty;
    const tilt = min(.48, .30 * p);
    const ax = tilt * tx, ay = tilt * ty;
    const shift = pow(2 * hypot(ax, ay) / p, 1 / (p - 1));
    const norm = .5 * (p - 1) * pow(shift, p);
    for (let i = max(0, Math.floor((centerX - radius) / dx)); i < min(cols, (centerX + radius) / dx); i++) {
      const x = (i * dx - centerX) / radius;
      const edge = Math.sqrt(max(0, 1 - x*x));
      let horizon = rows, prev = 0;
      for (let y = edge; y >= -edge; y -= step) {
        const r = hypot(x, y);
        const energy = .5 * pow(extent * r, p) - extent * (ax*x + ay*y) + norm;
        const z = exp(-energy);
        const row = Math.round((centerY + radius * (pitch*y + bank*x - height*z)) / dy);
        if (row < horizon) {
          const theta = Math.atan2(y, x) - angle;
          // Nested density levels. At zero tilt the volume rank is proportional to r^d.
          const level = pow(2 * max(0, energy), 1 / p) / extent;
          const lines = ridge(8 * level + 7 * (1 - z), .18);
          const meridian = ridge(theta * 16 / PI, .17) * smooth(r * 6);
          const light = .5 + .5 * (a*x + b*y) / (r + .001);
          const base = .105 + .29 * light + .11 * z;
          const ink = smooth((1 - r) * 3.4) *
            (base + .77 * lines + .29 * meridian + .46 * pow(z, 6));
          // Fill projection gaps on steep slopes.
          for (let j = max(0, row); j < min(horizon, rows); j++) {
            if (horizon === rows && j > row) break;
            cells[j * cols + i] = j === row ? ink : (prev + ink) / 2;
          }
          horizon = row;
          prev = ink;
        }
      }
    }

    // A normalized section of the l_p shell. For density exp(-r^p/2)
    // the radial mass r^(d-1) exp(-r^p/2) peaks at r*=(2(d-1)/p)^(1/p).
    const d = 64, star = pow(2 * (d - 1) / p, 1 / p);
    const scale = radius * .86 / star;
    // Relative shell width from the curvature of the radial log-mass.
    const width = 1 / Math.sqrt((d - 1) * p);
    for (let u = 0; u < 2 * PI; u += .0025) {
      const X = cos(u), Y = sin(u);
      const R = scale * star / pow(pow(abs(X), p) + pow(abs(Y), p), 1 / p);
      const x = R * (a*X - b*Y), y = R * (b*X + a*Y);
      const i = Math.round((cx + x) / dx);
      const j = Math.round((cy + pitch*y - .105*radius + bank*x) / dy);
      if (i < 0 || i >= cols || j < 0 || j >= rows) continue;
      const k = j * cols + i;
      if (y < 0 && cells[k] > .25) continue;
      cells[k] = .89 + .11 * cos(4*u);
      const band = max(1, Math.round(width * R * pitch / dy));
      for (let n = 1; n <= band && j + n < rows; n++) {
        const index = k + n * cols;
        cells[index] = max(.47 * exp(-2 * (n / band) ** 2), cells[index]);
      }
    }
  }

  function shell(x, y, angle) {
    const r2 = x*x + y*y;
    if (r2 > 1) return 0;
    const depth = Math.sqrt(1 - r2);
    const t = .44 + .45 * ty;
    let value = 0;
    for (const z of [-depth, depth]) {
      const lat = Math.asin(min(1, max(-1, y*cos(t) - z*sin(t))));
      const lon = Math.atan2(x, z*cos(t) + y*sin(t)) + angle + tx;
      const mesh = ridge(lat * 12, .21) + ridge(lon * 12, .2);
      value += (z < 0 ? .23 : .53) * mesh;
    }
    return .12 + .16 * (1 - x) + .55 * exp(-depth * 6) + value;
  }

  function flow(x, y, angle) {
    // Unit-rate Ornstein–Uhlenbeck flow in coordinates (u,v) straightening
    // the decision ridge. A Gaussian packet relaxes to unit variance.
    const u = 3.6*x - tx, v = 5*y - ty + 1.14 * Math.tanh((1.5 + tx) * u);
    const time = 1.1 + .9 * sin(angle * 2);
    const variance = 1 - .88 * exp(-2*time);
    const energy = .5 * ((u / 1.6) ** 2 + v*v / variance);
    return smooth((1 - abs(x)) * 4) * (.87 * exp(-v*v * 22) +
      exp(-energy * .17) * (.19 + .88 * ridge(Math.sqrt(energy) * 5, .18)));
  }

  function paint(now) {
    frame = 0;
    const dt = min(.08, (now - last) / 1000);
    if (!reduced.matches && dt < 1 / 32) return request();
    last = now;
    const top = hero.getBoundingClientRect();
    const copy = intro.getBoundingClientRect();
    const reading = column.getBoundingClientRect();
    const scroll = smooth((h - reading.top) / (.8*h));
    const progress = clamp(scrollY / max(1, document.documentElement.scrollHeight - h));
    const target = progress < .26 ? 1.1 + .9 * smooth(progress / .26) : 2 + 4 * smooth((progress - .26) / .74);
    const ease = reduced.matches ? 1 : 1 - exp(-dt * 8);
    p += (target - p) * ease;
    tx += (aimX - tx) * ease;
    ty += (aimY - ty) * ease;
    if (!reduced.matches) phase += dt * .19;
    updateFormula();

    const bottom = min(h, top.bottom);
    cx = mobile ? w/2 : .69*w + scroll * .055*w;
    cy = mobile ? (copy.bottom + bottom) / 2 + 4 : .59*h;
    radius = mobile ? min(.5*w, max(1, (bottom - copy.bottom - 65) * .61)) : min(.30*w, .505*h);
    if (mode === 1) {
      radius = min(radius * .82, mobile ? max(1, (bottom - copy.bottom - 80) / 2) : h*.355);
      cy = mobile ? cy - 24 : h*.5;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (mobile && bottom <= 58) return;
    cells.fill(0);
    const angle = phase + .19;
    if (!mode) density(angle);
    waves = waves.filter(wave => now - wave.start < 1800);
    for (let j = 0; j < rows; j++) {
      const y = j * dy;
      for (let i = 0; i < cols; i++) {
        const x = i * dx;
        const u = (x - cx) / radius, v = (y - cy) / radius;
        let ink = mode === 0 ? cells[j * cols + i] : mode === 1 ? shell(u, v, angle) : flow(u, v, angle);
        if (pointer) ink += .32 * exp(-((x-pointer.x)**2 + (y-pointer.y)**2) / 2400);
        for (const wave of waves) {
          // Isolines of K_t(r)/K_t(0) travel outward like sqrt(t).
          const age = (now - wave.start) / 1800;
          const t = max(1, age * radius**2 * .35);
          const r2 = (x-wave.x)**2 + (y-wave.y)**2;
          const kernel = exp(-r2 / (4*t)) / (4*PI*t);
          const front = kernel * (4*PI*t) - exp(-1);
          ink += (1 - age) * (exp(-600 * front**2) - .45 * exp(-240 * (front - .085)**2));
        }
        if (ink < .065) continue;
        // Keep the actual reading measure empty. No layer covers the glyphs.
        const clear = mobile ? smooth((y-copy.bottom)/32) * smooth((bottom-58-y)/24)
          : smooth((x-copy.right+16)/75) * smooth((y-84)/55) * smooth((h-82-y)/50);
        const margin = smooth((x-reading.right-12)/105);
        const alpha = clear * (1 - scroll * (1 - .52 * margin)) *
          (mobile || y < reading.top ? 1 : margin);
        if (alpha < .01) continue;
        const glyph = Math.round(clamp(ink) * (ramp.length - 1));
        ctx.globalAlpha = alpha * (.24 + .76 * clamp(ink));
        ctx.drawImage(atlas, glyph*size, 0, size, size,
          Math.round(x*ratio-size/2), Math.round(y*ratio-size/2), size, size);
      }
    }
    if (!reduced.matches) request();
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function reset() {
    aimX = aimY = 0;
    waves = [];
    pointer = null;
    request();
  }
  button.onclick = () => {
    mode = (mode + 1) % 3;
    caption();
    reset();
  };
  addEventListener("pointermove", e => {
    if (reduced.matches || e.pointerType === "touch") return;
    if (e.target.closest("a, button, summary") || e.clientY < 84 || e.clientY > h - 82) {
      aimX = aimY = 0;
      pointer = null;
      return;
    }
    pointer = { x: e.clientX, y: e.clientY };
    const x = (pointer.x - cx) / radius, y = (pointer.y - cy) / radius;
    const scale = max(1, hypot(x, y));
    aimX = x / scale;
    aimY = y / scale;
  });
  document.documentElement.addEventListener("pointerleave", reset);
  addEventListener("click", e => {
    if (reduced.matches || e.target.closest("a, button, summary")) return;
    waves = waves.slice(-2);
    waves.push({ x: e.clientX, y: e.clientY, start: performance.now() });
    request();
  });
  addEventListener("resize", resize);
  addEventListener("scroll", request, { passive: true });
  document.addEventListener("themechange", resize);
  document.addEventListener("languagechange", () => { caption(); request(); });
  reduced.addEventListener("change", reset);
  new ResizeObserver(request).observe(hero);
  document.fonts.ready.then(request);
  caption();
  resize();
})();
