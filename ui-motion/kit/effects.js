/* ui-motion kit: eight effects where one picture becomes the next. Load after GSAP:
     <script src="assets/kit/effects.js"></script>
   When to use which, and the timings: references/effects.md.

   Every effect is a pure function of the timeline time (seeded, no clock, no requestAnimationFrame), shows exactly
   `a` before its start and exactly `b` after its end, and can be chained (a -> b, then b -> c).

   `a` and `b` are PLATES: full-frame opaque wrappers, siblings, `b` after `a` in the HTML, position absolute, inset 0.
   The effect owns their opacity, filter and clip-path: animate what is inside them, never the plate itself.
   kSeam and kBands show live copies of the plates: a <video> cannot be copied (the renderer feeds one element per id),
   so use them on type, shapes, images and canvases. kCoarse and kFront take video.

   The timing curves and the maths of these effects come from Cinetic (github.com/Leonxlnx/cinetic, fx.py), rewritten for the DOM:
   MIT License, Copyright (c) 2026 Leonxlnx. Full notice: kit/effects.LICENSE.txt. */

const kFxSmooth = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const kFxEl = (e) => {
  const el = typeof e === "string" ? document.querySelector(e) : e;
  if (!el) throw new Error("kit/effects.js: no element for " + e);
  return el;
};
function kFxRng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/* Effects draw once per timeline update, AFTER every tween of the timeline has rendered: a copy of a plate then shows
   this frame's state whichever way the film is sought. Not started ones first (latest to earliest), then the others in
   film order, so a chain a -> b -> c always ends on the right plate. Keeps an onUpdate already set on the timeline. */
function kFxRun(tl, t0, dur, draw) {
  if (!tl.kFx) {
    const list = (tl.kFx = []), before = tl.eventCallback("onUpdate");
    tl.eventCallback("onUpdate", function () {
      if (before) before.apply(this, arguments);
      const now = tl.time(), at = list.map((e) => ({ e, t: Math.min(1, Math.max(0, (now - e.t0) / e.dur)) })).sort((p, q) => p.e.t0 - q.e.t0);
      at.filter((x) => x.t <= 0).reverse().concat(at.filter((x) => x.t > 0)).forEach((x) => x.e.draw(x.t));
    });
  }
  tl.kFx.push({ t0, dur, draw });
  tl.set({}, {}, t0 + dur);                      // the timeline lasts at least as long as the effect
}
/* Settled ends, shared by the plate effects: returns true when there is nothing to draw in between. */
function kFxSettled(a, b, t) {
  a.style.opacity = t < 1 ? 1 : 0;
  b.style.opacity = t > 0 ? 1 : 0;
  a.style.filter = b.style.filter = a.style.clipPath = b.style.clipPath = "";
  return t <= 0 || t >= 1;
}
function kFxLayer(after, css = "") {
  const d = document.createElement("div");
  d.setAttribute("aria-hidden", "true");
  d.setAttribute("data-layout-ignore", "");
  d.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden;" + css;
  after.after(d);
  return d;
}
/* A copy of a plate in its state at this very frame (inline styles written by GSAP, canvas pixels). */
function kFxCopy(src) {
  const c = src.cloneNode(true);
  c.style.opacity = 1;
  c.style.filter = c.style.clipPath = "";
  const from = src.querySelectorAll("canvas"), to = c.querySelectorAll("canvas");
  from.forEach((cv, i) => to[i].getContext("2d").drawImage(cv, 0, 0));
  // a cloned <img> loads again and can miss the frame being rendered (one blank frame): draw the loaded one instead
  const pics = c.querySelectorAll("img");
  src.querySelectorAll("img").forEach((im, i) => {
    if (!im.naturalWidth) return;
    const cv = document.createElement("canvas"), cs = getComputedStyle(im), k = Math.min(1, (2 * im.offsetWidth) / im.naturalWidth);
    cv.width = Math.max(1, im.naturalWidth * k); cv.height = Math.max(1, im.naturalHeight * k);
    cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
    cv.id = im.id; cv.className = im.className; cv.style.cssText = im.style.cssText;
    for (const p of ["display", "position", "left", "top", "width", "height", "margin", "borderRadius", "objectFit", "objectPosition", "maxWidth"]) cv.style[p] = cs[p];
    pics[i].replaceWith(cv);
  });
  return c;
}
let kFxId = 0;
function kFxFilter(inner) {
  const id = "k-fx-" + ++kFxId, s = document.createElement("div");
  s.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  s.innerHTML = `<svg width="0" height="0"><filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${inner}</filter></svg>`;
  document.body.appendChild(s);
  return { url: `url(#${id})`, el: s.querySelector("filter") };
}

/* 1. RESOLUTION CUT. The picture falls into blocks, the cut hides on the coarsest frame, the next one sharpens.
   cell = largest block in px; peak = where the cut sits (before the middle: collapse faster than recovery).
   kCoarse(tl, "#one", "#two", 2, .3) */
function kCoarse(tl, a, b, t0, dur = 0.3, { cell = 64, peak = 0.42 } = {}) {
  a = kFxEl(a); b = kFxEl(b); b.style.opacity = 0;
  const f = kFxFilter('<feGaussianBlur in="SourceGraphic" result="s"/><feFlood width="2" height="2"/><feComposite/>' +
    '<feTile result="g"/><feComposite in="s" in2="g" operator="in"/><feMorphology operator="dilate" result="d"/><feMerge><feMergeNode in="s"/><feMergeNode in="d"/></feMerge><feComponentTransfer><feFuncA type="linear" slope="6"/></feComponentTransfer>');
  const [blur, dot, tile, , , grow] = f.el.children;
  const draw = (t) => {
    if (kFxSettled(a, b, t)) return;
    const first = t < peak, el = first ? a : b, u = first ? t / peak : (1 - t) / (1 - peak);
    a.style.opacity = first ? 1 : 0; b.style.opacity = first ? 0 : 1;
    const want = Math.pow(cell, u), w = el.offsetWidth, h = el.offsetHeight;
    if (want < 3) return;
    const c = 2 * Math.round(want / 2);
    // the grid is centred on the plate; at the edges, where a block has no centre, the blurred picture shows
    blur.setAttribute("stdDeviation", c / 3.5);
    for (const [k, size] of [["x", w], ["y", h]]) {
      const o = Math.round(size / 2) % c;
      tile.setAttribute(k, o); dot.setAttribute(k, o + c / 2 - 1);
    }
    tile.setAttribute("width", c); tile.setAttribute("height", c);
    grow.setAttribute("radius", c / 2);
    el.style.filter = f.url;
  };
  kFxRun(tl, t0, dur, draw);
  return { draw };
}

/* 2. ADVANCING MATTE. `b` takes the frame cell by cell from a cause, behind a thin bright rim.
   from = [x, y] in px (the click) or "left" | "right" | "top" | "bottom"; rim = any CSS colour, null for none.
   kFront(tl, "#grey", "#alive", 0.6, .5, { from: [960, 640], rim: "var(--k-accent)" }) */
function kFront(tl, a, b, t0, dur = 0.5, { cell = 60, from = "left", rim = "#fff", width = 0.055, softness = 0.1, jitter = 0.1, seed = 1 } = {}) {
  a = kFxEl(a); b = kFxEl(b); b.style.opacity = 0;
  const edge = rim ? kFxLayer(b, `background:${rim};opacity:0`) : null;
  let cells = null;
  const build = () => {
    const W = b.offsetWidth, H = b.offsetHeight, r = kFxRng(seed);
    const dist = { left: (x) => x, right: (x) => W - x, top: (x, y) => y, bottom: (x, y) => H - y }[from] || ((x, y) => Math.hypot(x - from[0], y - from[1]));
    const list = [];
    for (let y = 0; y < H; y += cell) for (let x = 0; x < W; x += cell) list.push({ x: x + cell / 2, y: y + cell / 2, o: dist(x + cell / 2, y + cell / 2), j: r() });
    const far = Math.max(...list.map((c) => c.o));
    list.forEach((c) => { c.o = (c.o / far) * (1 - jitter) + c.j * jitter; });
    return list;
  };
  const square = (c, s) => { const h = (s * cell) / 2 + (s > 0.99 ? 0.5 : 0); return `M${(c.x - h).toFixed(1)} ${(c.y - h).toFixed(1)}h${(2 * h).toFixed(1)}v${(2 * h).toFixed(1)}h${(-2 * h).toFixed(1)}z`; };
  const draw = (t) => {
    if (edge) edge.style.opacity = t > 0 && t < 1 ? 1 : 0;
    if (kFxSettled(a, b, t)) return;
    cells = cells || build();
    const m = Math.max(softness / 2, width);
    let cover = "", line = "";
    for (const c of cells) {
      const d = (1 + 2 * m) * t - m - c.o, s = kFxSmooth(0.5 + d / softness), e = kFxSmooth(1 - Math.abs(d) / width);
      if (s > 0.01) cover += square(c, s);
      if (e > 0.01) line += square(c, e);
    }
    b.style.clipPath = `path("${cover || "M0 0"}")`;
    if (edge) edge.style.clipPath = `path("${line || "M0 0"}")`;
  };
  kFxRun(tl, t0, dur, draw);
  return { draw };
}

/* 3. SEAM THAT OPENS. `a` parts in two along a line and squeezes away; `b` was behind it all along and does not move.
   axis "x" = a vertical seam, "y" = a horizontal one; pivot = where (0-1); bend = how much the middle leads the ends.
   kSeam(tl, "#one", "#two", 4, .35, { axis: "y", pivot: .52 }) */
function kSeam(tl, a, b, t0, dur = 0.35, { axis = "x", pivot = 0.5, bend = 0.24, squeeze = 0.35, shade = 0.5 } = {}) {
  a = kFxEl(a); b = kFxEl(b); b.style.opacity = 0;
  const box = kFxLayer(a, "opacity:0"), X = axis === "x";
  const open = (t, v) => kFxSmooth(t + bend * t * (1 - t) * (1 - 2 * v * v));
  const draw = (t) => {
    const done = kFxSettled(a, b, t);
    box.replaceChildren();
    box.style.opacity = done ? 0 : 1;
    if (done) return;
    a.style.opacity = 0;
    const L = X ? a.offsetWidth : a.offsetHeight, lip = open(t, 1);      // the ends open last: `b` always covers the gap
    [[0, pivot, -1], [pivot, 1, 1]].forEach(([from, to, side]) => {
      const half = document.createElement("div"), size = (to - from) * L, gap = size * lip;
      const s = 1 - (squeeze * gap) / size, move = side * (1 - squeeze) * gap, origin = (side < 0 ? 0 : 1) * L;
      half.style.cssText = `position:absolute;inset:0;transform-origin:${X ? origin + "px 0" : "0 " + origin + "px"};` +
        `transform:translate${axis.toUpperCase()}(${move}px) scale${axis.toUpperCase()}(${s});` +
        `clip-path:inset(${X ? `0 ${(1 - to) * 100}% 0 ${from * 100}%` : `${from * 100}% 0 ${(1 - to) * 100}% 0`})`;
      const dark = document.createElement("div"), at = pivot * 100;
      dark.style.cssText = `position:absolute;inset:0;opacity:${4 * t * (1 - t) * shade};background:linear-gradient(${X ? "to right" : "to bottom"},transparent ${at - 22}%,#000 ${at}%,transparent ${at + 22}%)`;
      half.append(kFxCopy(a), dark);
      box.append(half);
    });
    const near = [], far = [];
    for (let i = 0; i <= 24; i++) {
      const v = i / 12 - 1, o = open(t, v), k = (i / 24) * 100;
      const p = (pivot - pivot * o) * 100, q = (pivot + (1 - pivot) * o) * 100;
      near.push(X ? `${p}% ${k}%` : `${k}% ${p}%`); far.unshift(X ? `${q}% ${k}%` : `${k}% ${q}%`);
    }
    b.style.clipPath = `polygon(${near.concat(far).join(",")})`;
  };
  kFxRun(tl, t0, dur, draw);
  return { draw };
}

/* 4. MOVING BANDS. The frame is cut in strips; in each, `b` pushes `a` out, one strip after the other.
   n = strips (or cuts = [0, .2, .55, 1] for uneven ones); axis "x" = strips slide sideways; dir = 1 | -1 | "alternate";
   order = "down" | "up" | "center" | "random"; lag = how late the last strip starts (share of dur); blur = px at full speed.
   kBands(tl, "#one", "#two", 6, .45, { n: 5, dir: "alternate" }) */
function kBands(tl, a, b, t0, dur = 0.45, { n = 6, cuts = null, axis = "x", dir = 1, order = "down", lag = 0.42, blur = 14, seed = 1 } = {}) {
  a = kFxEl(a); b = kFxEl(b); b.style.opacity = 0;
  cuts = cuts || Array.from({ length: n + 1 }, (_, i) => i / n); n = cuts.length - 1;
  const X = axis === "x", box = kFxLayer(b, "opacity:0"), r = kFxRng(seed);
  const rank = { down: (i) => i, up: (i) => n - 1 - i, center: (i) => Math.abs(i - (n - 1) / 2), random: () => r() }[order];
  const late = cuts.slice(1).map((_, i) => rank(i)), lo = Math.min(...late), span = Math.max(...late) - lo || 1;
  const soft = blur ? late.map(() => kFxFilter("<feGaussianBlur/>")) : null;
  const draw = (t) => {
    const done = kFxSettled(a, b, t);
    box.replaceChildren();
    box.style.opacity = done ? 0 : 1;
    if (done) return;
    a.style.opacity = b.style.opacity = 0;
    const L = X ? a.offsetWidth : a.offsetHeight, C = X ? a.offsetHeight : a.offsetWidth;
    for (let i = 0; i < n; i++) {
      const u = kFxSmooth((t - (lag * (late[i] - lo)) / span) / (1 - lag)), side = dir === "alternate" ? (i % 2 ? -1 : 1) : dir;
      const p = Math.round(cuts[i] * C), q = Math.round(cuts[i + 1] * C), strip = document.createElement("div");
      strip.style.cssText = `position:absolute;inset:0;clip-path:inset(${X ? `${p}px 0 ${C - q}px 0` : `0 ${C - q}px 0 ${p}px`})`;
      [[a, -side * u], [b, side * (1 - u)]].forEach(([src, k]) => {
        if (Math.abs(k) >= 1) return;
        const c = kFxCopy(src), w = document.createElement("div");
        w.style.cssText = `position:absolute;inset:0;transform:translate${axis.toUpperCase()}(${(k * L).toFixed(2)}px)`;
        w.append(c); strip.append(w);
      });
      const speed = blur * 4 * u * (1 - u);
      if (soft && speed > 0.3) { soft[i].el.firstChild.setAttribute("stdDeviation", X ? `${speed} 0` : `0 ${speed}`); strip.style.filter = soft[i].url; }
      box.append(strip);
    }
  };
  kFxRun(tl, t0, dur, draw);
  return { draw };
}

/* 5. INK TRANSFER. The ink of one word or shape travels and settles as the next. `a` and `b` are the two ELEMENTS
   themselves (not plates): text on one line per node, a box with a background, or an <svg> with filled paths.
   Keep both in the HTML at their final place; the effect owns their opacity.
   count = grains; bend = [x, y] px of arc at mid-travel; stagger = share of dur between first and last grain.
   kInk(tl, "#word", "#mark", 3.7, .45) */
function kInk(tl, a, b, t0, dur = 0.45, { count = 2800, stagger = 0.25, bend = [0, -18], spread = 5, seed = 1 } = {}) {
  a = kFxEl(a); b = kFxEl(b); b.style.opacity = 0;
  const cv = document.createElement("canvas");
  cv.setAttribute("aria-hidden", "true"); cv.setAttribute("data-layout-ignore", "");
  cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  b.after(cv);
  let ink = null;
  const draw = (t) => {
    a.style.opacity = t <= 0 ? 1 : 1 - kFxSmooth(t / 0.19);
    b.style.opacity = t >= 1 ? 1 : kFxSmooth((t - 0.81) / 0.19);
    const g = cv.getContext("2d");
    if (cv.width !== cv.offsetWidth || cv.height !== cv.offsetHeight) { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; }
    g.clearRect(0, 0, cv.width, cv.height);
    if (t <= 0 || t >= 1) return;
    if (!ink) {
      const r = kFxRng(seed);
      ink = { a: kFxInk(a, count, r), b: kFxInk(b, count, r), r: Array.from({ length: count }, () => [r(), r() * 2 - 1, r() * 2 - 1]) };
    }
    const home = cv.getBoundingClientRect(), k = cv.offsetWidth / home.width, A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
    const show = kFxSmooth(Math.min(t, 1 - t) / 0.19), path = new Path2D();
    let mix = 0;
    for (let i = 0; i < count; i++) {
      const p = ink.a.pts[i], q = ink.b.pts[i], z = ink.r[i];
      const u = kFxSmooth((t - stagger * (0.7 * p[0] + 0.3 * z[0])) / (1 - stagger)), arc = 4 * u * (1 - u);
      const x0 = A.left + p[0] * A.width, y0 = A.top + p[1] * A.height, x1 = B.left + q[0] * B.width, y1 = B.top + q[1] * B.height;
      const x = (x0 + (x1 - x0) * u - home.left) * k + arc * (bend[0] + spread * z[1]), y = (y0 + (y1 - y0) * u - home.top) * k + arc * (bend[1] + spread * z[2]);
      const s = (ink.a.r * A.width * (1 - u) + ink.b.r * B.width * u) * k;
      path.moveTo(x + s, y); path.arc(x, y, s, 0, 7); mix += u;
    }
    mix /= count;
    g.globalAlpha = show;
    g.fillStyle = `rgb(${ink.a.rgb.map((c, i) => Math.round(c + (ink.b.rgb[i] - c) * mix)).join(",")})`;
    g.fill(path);
  };
  kFxRun(tl, t0, dur, draw);
  return { draw };
}
/* `count` points inside the ink of an element, as fractions of its box, in Morton order (near stays near). */
function kFxInk(el, count, rand) {
  const R = el.getBoundingClientRect(), cv = document.createElement("canvas"), st = getComputedStyle(el);
  const zoom = Math.min(1, 900 / Math.max(R.width, R.height)), W = (cv.width = Math.ceil(R.width * zoom)), H = (cv.height = Math.ceil(R.height * zoom));
  const g = cv.getContext("2d", { willReadFrequently: true }), own = R.width / (el.offsetWidth || R.width);
  let color = st.color;
  g.setTransform(zoom, 0, 0, zoom, -R.left * zoom, -R.top * zoom);
  const clear = (c) => /^rgba\(.*, 0\)$|^transparent$/.test(c);
  if (el instanceof SVGSVGElement) {
    el.querySelectorAll("path").forEach((p) => {
      const c = getComputedStyle(p).fill, m = p.getScreenCTM();
      if (c === "none") return;
      color = c; g.save(); g.transform(m.a, m.b, m.c, m.d, m.e, m.f); g.fill(new Path2D(p.getAttribute("d"))); g.restore();
    });
  } else if (!clear(st.backgroundColor)) {
    color = st.backgroundColor; g.beginPath(); g.roundRect(R.left, R.top, R.width, R.height, parseFloat(st.borderTopLeftRadius) * own || 0); g.fill();
  } else {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (!n.data.trim()) continue;
      const range = document.createRange(); range.selectNodeContents(n);
      const rects = range.getClientRects(), s = getComputedStyle(n.parentElement);
      if (rects.length > 1) throw new Error(`kInk: "${n.data.trim()}" wraps; put each line in its own span`);
      g.save(); g.translate(rects[0].left, rects[0].top); g.scale(own, own);
      g.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      g.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing;
      color = s.color; g.fillText(n.data.trim(), 0, g.measureText("x").fontBoundingBoxAscent); g.restore();
    }
  }
  const px = g.getImageData(0, 0, W, H).data, on = [];
  for (let i = 0; i < W * H; i++) if (px[i * 4 + 3] > 127) on.push(i);
  if (!on.length) throw new Error("kInk: no ink in " + (el.id || el.tagName) + " (text, a background colour or filled svg paths)");
  const bits = (v) => { let o = 0; for (let i = 0; i < 10; i++) o |= ((v >> i) & 1) << (2 * i); return o; };
  const pts = Array.from({ length: count }, (_, i) => {
    const at = on[Math.min(on.length - 1, Math.floor(((i + rand()) * on.length) / count))], x = ((at % W) + rand()) / W, y = (Math.floor(at / W) + rand()) / H;
    return [x, y, bits(Math.floor(x * 1023)) | (bits(Math.floor(y * 1023)) << 1)];
  }).sort((p, q) => p[2] - q[2]);
  const rgb = color.match(/[\d.]+/g).slice(0, 3).map(Number);
  return { pts, rgb, r: (1.25 * Math.sqrt(on.length / count / Math.PI)) / W };
}

/* 6. FOCUS. Something arrives already almost in place and the lens finds it. Never moves more than `shift` px.
   kRack(tl, "#line", 1.2, .18) */
function kRack(tl, el, t0, dur = 0.18, { shift = [0, 14], blur = 8 } = {}) {
  tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: dur * 0.3, ease: "none" }, t0);
  tl.fromTo(el, { x: shift[0], y: shift[1], filter: `blur(${blur}px)` }, { x: 0, y: 0, filter: "blur(0px)", duration: dur, ease: "power2.out" }, t0);
}

/* 7. PASSING IMAGES. Pictures fly past a line of text from far to near; the line does not move and is never covered.
   els = the images, centred on the line (left/top 50 %, margin = minus half their size), under it in the HTML;
   clear = [half width, half height] px of the box the line needs; every = s between two; life = s each one takes.
   kPass(tl, gsap.utils.toArray(".shot"), 2, { clear: [520, 130], every: .12 }) */
function kPass(tl, els, t0, { clear = [500, 130], every = 0.12, life = 0.7, far = 0.22, near = 1.5, start = 0, seed = 1 } = {}) {
  const rand = kFxRng(seed);
  gsap.utils.toArray(els).forEach((el, i) => {
    const turn = start + i * 2.39996 + (rand() - 0.5) * 0.5, c = Math.cos(turn), s = Math.sin(turn);
    el.style.opacity = 0;
    const draw = (t) => {
      const k = far * Math.pow(near / far, t), hw = (el.offsetWidth * k) / 2, hh = (el.offsetHeight * k) / 2;
      const out = Math.min((clear[0] + hw) / Math.max(1e-4, Math.abs(c)), (clear[1] + hh) / Math.max(1e-4, Math.abs(s)));
      const d = out + Math.pow(t, 2.6) * 1300;
      el.style.opacity = t <= 0 || t >= 1 ? 0 : Math.min(1, t / 0.12);
      el.style.filter = `blur(${(7 * Math.pow(t, 3)).toFixed(2)}px)`;
      el.style.zIndex = Math.round(k * 100);
      gsap.set(el, { x: c * d, y: s * d, scale: k });
    };
    kFxRun(tl, t0 + i * every, life, draw);
  });
}

/* 8. LIGHT ON CONTACT. What was just hit throws its own colour on what surrounds it, then it fades.
   The emitter must be brighter than its ground; its positioned parent must not clip (the light spreads outside it).
   kSpill(tl, "#button", 14) */
function kSpill(tl, emitter, t0, { charge = 0.07, fall = 0.3, radius = 90, gain = 2.2 } = {}) {
  const el = kFxEl(emitter), box = kFxLayer(el, "overflow:visible;mix-blend-mode:screen;opacity:0"), dur = charge + fall;
  el.before(box);                                // under the emitter: its own label stays readable
  kFxRun(tl, t0, dur, (t) => {
    const s = t * dur, level = s < charge ? s / charge : Math.pow(1 - (s - charge) / fall, 2);
    box.replaceChildren();
    box.style.opacity = t <= 0 || t >= 1 ? 0 : 1;
    if (t <= 0 || t >= 1) return;
    [[0.12, 0.4], [0.38, 0.36], [1, 0.24]].forEach(([r, w]) => {
      const c = kFxCopy(el);
      Object.assign(c.style, { position: "absolute", margin: 0, left: el.offsetLeft + "px", top: el.offsetTop + "px", width: el.offsetWidth + "px", height: el.offsetHeight + "px",
        filter: `blur(${r * radius}px)`, opacity: 1 - Math.exp(-gain * w * level), mixBlendMode: "screen" });
      box.append(c);
    });
  });
}
