(() => {
  const canvas = document.getElementById("ascii-canvas");
  const ctx = canvas.getContext("2d");
  const intro = document.querySelector(".intro");
  const column = document.querySelector(".reading");
  const button = document.getElementById("formula");
  const figure = document.getElementById("figure");
  const equation = document.getElementById("equation");
  const hint = document.querySelector(".hint");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const { sin, cos, exp, abs, hypot, min, max, PI, tanh } = Math;
  const clamp = t => min(1, max(0, t));
  const smooth = t => clamp(t) ** 2 * (3 - 2 * clamp(t));
  const glyphs = "·.:˙-+";
  const atlas = document.createElement("canvas");
  let w, h, dpr, unit, tile, mobile, dark, scroll, copy, reading, plate;
  let cx, cy, radius, a, b, c, s, mode = 0, p = 1.15;
  let phase = 0, frame = 0, last = 0, waves = [];
  let pointer, px = 0, py = 0, strength = 0;

  function caption() {
    const zh = document.documentElement.lang.startsWith("zh");
    const names = zh ? ["二维边缘分布", "薄壳投影", "延迟等值线"]
      : ["2D Marginal", "Thin-Shell Projection", "Deferral Contour"];
    const formula = [`ρ(x) ∝ exp(−½‖x‖ₚᵖ)  [p = ${p.toFixed(2)}]`,
      "S₂(K), ‖X‖² ≈ d", "tanh(tx)"][mode];
    const label = names[mode] + " · " + formula;
    if (equation.textContent === label) return;
    figure.textContent = "0" + (mode + 1);
    equation.textContent = label;
    button.title = names[mode] + (zh ? " · 点击切换视图" : " · Click to change view");
    button.setAttribute("aria-label", label + (zh ? "，切换视图" : ", change view"));
    hint.hidden = mode !== 0;
  }

  // Three rows of ink, at double resolution for rotating the tiny tangent marks.
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    mobile = w <= 740;
    dark = document.documentElement.dataset.theme === "dark";
    dpr = min(3, devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    unit = mobile ? .8 : max(1, w / 2100);
    tile = Math.ceil(16 * unit * max(2, dpr));
    atlas.width = tile * glyphs.length;
    atlas.height = 3 * tile;
    const pen = atlas.getContext("2d");
    const colors = dark ? ["rgb(218,224,234)", "rgb(232,237,245)", "rgb(245,248,252)"]
      : ["rgb(28,32,38)", "rgb(20,23,28)", "rgb(15,18,24)"];
    pen.textAlign = "center";
    pen.textBaseline = "alphabetic";
    colors.forEach((color, row) => {
      pen.fillStyle = color;
      for (let i = 0; i < glyphs.length; i++) {
        pen.font = `${tile * (i < 4 ? .72 : .78)}px Menlo, Consolas, monospace`;
        const m = pen.measureText(glyphs[i]);
        const offset = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
        pen.fillText(glyphs[i], tile * (i + .5), tile * (row + .5) + offset);
      }
    });
    request();
  }

  // Feather each actual reading measure, leaving the margins at full contrast.
  function visibility(x, y) {
    const heroMask = smooth((copy.right + 150 - x) / 170) *
      smooth((y - copy.top + 120) / 125) * smooth((copy.bottom + 120 - y) / 125);
    const textMask = smooth((reading.right + 100 - x) / 100) *
      smooth((x - reading.left + 55) / 55) * smooth((y - reading.top) / 90);
    const captionMask = smooth((x - plate.left + 90) / 90) *
      smooth((65 - abs(y - plate.top - plate.height / 2)) / 46);
    return (1 - .86 * heroMask) * (1 - .58 * textMask) * (1 - .88 * captionMask) *
      (.26 + .74 * smooth((y + scroll - 50) / 100));
  }

  function stamp(x, y, glyph, alpha, row, angle = 0) {
    if (x < -10 || y < -10 || x > w + 10 || y > h + 10) return;
    for (const wave of waves) {
      const dx = x - wave.x, dy = y - wave.y;
      // A level set of K_t(r)/K_t(0) = exp(-r²/4t), with a soft trailing trough.
      const front = exp(-(dx*dx + dy*dy) / wave.variance) - exp(-1);
      const pulse = wave.fade * exp(-62 * front*front);
      const shift = .066 * pulse * (1 - 7 * front);
      x += dx * shift;
      y += dy * shift;
      alpha += (.55 - alpha) * pulse;
    }
    alpha *= visibility(x, y);
    if (alpha < .018) return;
    const u = dpr * cos(angle), v = dpr * sin(angle);
    ctx.setTransform(u, v, -v, u, x * dpr, y * dpr);
    ctx.globalAlpha = alpha;
    ctx.drawImage(atlas, glyph * tile, row * tile, tile, tile,
      -8 * unit, -8 * unit, 16 * unit, 16 * unit);
  }

  function tilt(x, y) {
    return strength ? strength * exp(-((x-px)**2 + (y-py)**2) / (.14 * radius**2)) : 0;
  }

  // Work in dimensionless coordinates; the marginal is exp(-E), E = r^p/2.
  const norm = (u, v) => (abs(u)**p + abs(v)**p) ** (1/p);
  const shell = t => .72 + .015*cos(3*t + 2*phase) + .009*sin(5*t - 3*phase);
  const ridge = x => -(.44 + .025*sin(phase*2)) * tanh(2.35*x);
  const spread = x => .106 + .055 * tanh(1.8*x)**2;

  function mist() {
    const dx = 12 * unit, dy = 18 * unit;
    for (let y = dy/2; y < h; y += dy) {
      for (let x = dx/2; x < w; x += dx) {
        const u = (x-cx)/radius, v = (y-cy)/radius;
        const g = tilt(x, y);
        let density, crest = 0;
        if (mode === 0) {
          const energy = .5 * (abs((c*u+s*v)/a)**p + abs((c*v-s*u)/b)**p);
          density = exp(-energy + .13*g*energy/(.3+energy));
        } else if (mode === 1) {
          const z = (hypot(u,v) - shell(Math.atan2(v,u)) - .043*g) / .106;
          crest = exp(-2.4*z*z);
          density = exp(-.5*z*z) + .24 * exp(-.085*z*z);
        } else {
          const z = (v - ridge(u) - .09*g) / spread(u);
          crest = exp(-9*z*z);
          density = 1 / Math.cosh(.52*z)**2 + .18 * exp(-.035*z*z);
        }
        // Fixed screen-space grain: no random flicker between frames.
        const grain = (sin(x*12.9898 + y*78.233) * 43758.5453) % 1;
        const tone = clamp(density + .14*grain);
        const alpha = ((dark ? .10 : .11) + (dark ? .12 : .13)*tone) *
          smooth(density * 7) + .13*g;
        const glyph = tone > .57 ? 2 : grain < -.5 ? 1 : grain > .65 ? 3 : 0;
        stamp(x, y, glyph, alpha + .27*crest, crest > .5 ? 1 : 0);
      }
    }
  }

  // Walk by arc length rather than snapping level sets to the stipple grid.
  // This preserves a single, unbroken hairline even at the tips of an l₁ ball.
  const segments = 320;
  function filament(point, opacity, style, open = false) {
    const steps = open ? Math.ceil(w/6) : segments;
    let [x, y] = point(0, 0), offset = 0, index = 0;
    for (let i = 1; i <= steps; i++) {
      const [nx, ny] = point(i/steps, i);
      const dx = nx-x, dy = ny-y, length = hypot(dx,dy);
      const angle = Math.atan2(dy,dx);
      while (offset < length) {
        const X = x + dx*offset/length, Y = y + dy*offset/length;
        const g = tilt(X,Y);
        const glint = .88 + .12 * sin(phase*3 + i/steps*4*PI + style);
        const alpha = opacity*glint*(dark ? 1.03 : 1);
        const ink = alpha + ((dark ? .74 : .70) - alpha)*g;
        const mark = index % 13 === 0 ? 5 : style === 0 ? 0 : 4;
        stamp(X, Y, mark, ink, g > .42 ? 2 : 1, mark === 4 ? angle : 0);
        offset += (style === 0 ? 6 : style === 2 ? 7 : 10.5) * unit;
        index++;
      }
      offset -= length;
      x = nx;
      y = ny;
    }
  }

  function marginal() {
    // Exact log-density thresholds E = r^p/2. Solve the tilted level equation
    // E' - .13 G E'/(.3 + E') = E along each ray, with G a Gaussian at the cursor.
    const rays = Array.from({ length: segments+1 }, (_, i) => {
      const u = cos(2*PI*i/segments), v = sin(2*PI*i/segments);
      const scale = radius / norm(u,v);
      return [scale * (a*c*u - b*s*v), scale * (a*s*u + b*c*v)];
    });
    for (let i = 1; i <= 16; i++) {
      const r = .155*i + .002*i*i;
      const energy = .5 * r**p;
      const fade = smooth((3.13-r)/1.65);
      filament((_, index) => {
        const [u, v] = rays[index];
        const dx = r*u, dy = r*v;
        let k = 1;
        for (let j = 0; strength && j < 4; j++) {
          const g = tilt(cx+k*dx, cy+k*dy);
          if (g < .0001) break;
          const e = energy * k**p;
          k = (1 + .13*g*e / ((.3+e)*energy)) ** (1/p);
        }
        return [cx+k*dx, cy+k*dy];
      }, (i % 3 === 0 ? .62 : .48)*fade, i % 2);
    }
  }

  function annulus() {
    // Normal quantiles (.05, .30, .70, .95) in the radial shell coordinate.
    for (const z of [-1.645, -.524, .524, 1.645]) {
      filament(t => {
        const theta = 2*PI*t, u = cos(theta), v = sin(theta);
        let r = radius * (shell(theta) + .106*z);
        r += radius * .043 * tilt(cx+r*u, cy+r*v);
        return [cx+r*u, cy+r*v];
      }, abs(z) < 1 ? .62 : .45, z < 0 ? 0 : 1);
    }
  }

  function deferral() {
    // Constant logits about the tanh decision boundary.
    for (let i = -10; i <= 10; i++) {
      filament(t => {
        const x = t*(w+24) - 12, u = (x-cx)/radius;
        const y = cy + radius*(ridge(u) + .49*i*spread(u));
        return [x, y + radius*.09*tilt(x,y)];
      }, (i === 0 ? .62 : .48) * exp(-.021*i*i), i === 0 ? 2 : i % 2 ? 0 : 1, true);
    }
  }

  function paint(now) {
    frame = 0;
    const dt = min(.08, (now-last)/1000);
    if (!reduced.matches && dt < 1/32) return request();
    last = now;
    const ease = reduced.matches ? 1 : 1-exp(-dt*8);
    scroll = scrollY;
    const progress = clamp(scroll / max(1, document.documentElement.scrollHeight-h));
    const target = progress < .26 ? 1.15 + .85*smooth(progress/.26)
      : 2 + 3.5*smooth((progress-.26)/.74);
    p += (target-p)*ease;
    if (!reduced.matches) phase += dt*.08;
    caption();
    copy = intro.getBoundingClientRect();
    reading = column.getBoundingClientRect();
    plate = button.getBoundingClientRect();
    cx = w * (mobile ? .5 : .66);
    cy = mobile ? .5*h + .19*h*smooth(reading.top/h) : .48*h;
    radius = max(1, .52*min(w,h));
    a = .62 + .024*sin(phase*2);
    b = .43 - .018*sin(phase*2);
    c = cos(phase-.38);
    s = sin(phase-.38);
    if (pointer) {
      px += (pointer.x-px)*ease;
      py += (pointer.y-py)*ease;
    }
    strength += ((pointer ? 1 : 0)-strength)*ease;
    if (strength < .001) strength = 0;
    waves = waves.filter(wave => now-wave.start < 2100);
    for (const wave of waves) {
      const age = clamp((now-wave.start)/2100);
      wave.variance = radius**2 * (.001 + 1.65*age);
      wave.fade = smooth(age*14) * (1-smooth(age));
    }
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    mist();
    [marginal, annulus, deferral][mode]();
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
  button.onclick = () => {
    mode = (mode+1) % 3;
    caption();
    reset();
  };
  addEventListener("pointermove", e => {
    if (reduced.matches || e.pointerType === "touch") return;
    if (e.target.closest("a, button, summary")) {
      pointer = null;
      return;
    }
    pointer = { x: e.clientX, y: e.clientY };
    if (!strength) { px = pointer.x; py = pointer.y; }
  });
  document.documentElement.addEventListener("pointerleave", () => { pointer = null; });
  addEventListener("click", e => {
    if (reduced.matches || e.target.closest("a, button, summary")) return;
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
