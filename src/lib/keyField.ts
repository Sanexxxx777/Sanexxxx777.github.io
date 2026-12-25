/* A keyboard of 4961 keycaps, one for every wallet the finder looked at (4961 = 121 x 41, so the board is exact),
   949 of them passed. Plain WebGL2, one instanced draw call, no library.
   The scroll gives `p` (0..1): low flight, the whole board from above, a sweep that puts the rejected ones out,
   the dive to one leader. `press()` plays one copied trade in real time: the leader, a second later the reader's key. */

export const WALLETS = 4961, PASSED = 949;
export const DELAY = 1000;                     // ms, the measured median between the leader's trade and the copy
const LONG = 121, SHORT = 41, GAP = 3;         // the reader's key stands three keys to the right of the leader

type V3 = [number, number, number];
const hash = (i: number) => { let t = Math.imul(i + 0x6d2b79f5, 0x9e3779b1); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ramp = (v: number, a: number, b: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aI;
uniform mat4 uVP; uniform float uT, uScan, uPick, uIdle, uHead, uAlong; uniform vec2 uPress; uniform vec4 uLine; uniform vec3 uRip;
out vec3 vN, vW, vC; out float vH, vG, vInk; out vec2 vL; flat out vec2 vD;
void main() {
  float k = aI.z, s = aI.w;
  float d = uScan - (uAlong > .5 ? aI.y : aI.x) - (uAlong > .5 ? aI.x : aI.y) * .22;
  float pass = smoothstep(0., 3.5, d), crest = exp(-(d - 1.4) * (d - 1.4) * .22);
  float off = (1. - step(.5, k)) * pass;
  float ph = fract(uT * (.07 + .08 * s) + s * 37.), tap = smoothstep(0., .018, ph) * (1. - smoothstep(.03, .085, ph));
  tap *= uIdle * (1. - off);
  float lead = step(1.5, k) * step(k, 2.5), me = step(2.5, k);
  // the signal runs under the keys between the two
  float row = 1. - step(.4, abs(aI.y - uLine.y)), at = aI.x - uLine.x;
  float run = row * step(.5, at) * step(at, uLine.z - .5) * exp(-pow((at - uHead * uLine.z) * 1.15, 2.)) * step(.001, uHead) * step(uHead, .999);
  float y = -off * .4 - tap * .17 + crest * (k > .5 ? .55 : .3) - run * .16 - lead * uPress.x * .26 - me * uPress.y * .26;
  float rd = distance(aI.xy, uRip.xy), rr = uRip.z * 13., ring = exp(-(rd - rr) * (rd - rr) * .45) * exp(-rd * .1) * step(.001, uRip.z);
  y += ring * .3 * (1. - off * .6);
  vec3 cream = vec3(.80, .755, .68) * (.93 + .1 * fract(s * 91.7));
  vec3 c = mix(cream, vec3(.030, .042, .098), off);
  c = mix(c, mix(cream, vec3(.93, .125, .075), uPick), lead);
  c = mix(c, mix(cream, vec3(.97, .95, .92), uPick), me);
  c = mix(c, c * .5, uPick * (1. - lead) * (1. - me) * (1. - off));
  vC = mix(c, vec3(.90, .12, .07), clamp(tap * 1.1 + ring * .55 + run * 1.3, 0., .92));
  vG = tap * .22 + crest * .5 * (k > .5 ? 1. : .5) + run * .7 + ring * .12;
  vL = aP.xz; vD = floor(vec2(fract(s * 917.3), fract(s * 511.7)) * 16.); vInk = (1. - off * .82) * (1. - lead) * (1. - me);
  vN = aN; vH = aP.y;
  vW = aP + vec3(aI.x, y, aI.y);
  gl_Position = uVP * vec4(vW, 1.);
}`;
const FS = `#version 300 es
precision highp float;
in vec3 vN, vW, vC; in float vH, vG, vInk; in vec2 vL; flat in vec2 vD; out vec4 o;
uniform vec3 uEye, uBg; uniform vec2 uFog; uniform sampler2D uAbc;
void main() {
  vec3 n = normalize(vN), v = uEye - vW; float dist = length(v); v /= dist;
  vec3 l = normalize(vec3(-.52, .74, .42));
  float dif = max(0., (dot(n, l) + .18) / 1.18), spec = pow(max(0., dot(n, normalize(l + v))), 20.);
  float rim = pow(1. - max(0., dot(n, v)), 3.) * max(0., n.y * .5 + .5);
  float ao = mix(.2, 1., smoothstep(.0, .44, vH));
  vec3 amb = mix(vec3(.055, .075, .16), vec3(.20, .245, .39), n.y * .5 + .5);
  /* two characters of an address on every cap */
  vec2 q = vL / .44 + .5; float half_ = step(.5, q.x);
  vec2 cell = vec2(fract(q.x * 2.), q.y);
  vec2 g = q * vec2(.125, 1.);
  float ink = textureGrad(uAbc, vec2((cell.x + (half_ > .5 ? vD.y : vD.x)) / 16., cell.y), dFdx(g), dFdy(g)).r;
  ink *= step(.44, vH) * step(0., q.x) * step(q.x, 1.) * step(0., q.y) * step(q.y, 1.) * vInk;
  vec3 base = mix(vC, vec3(.02, .03, .07), ink * .82);
  vec3 c = base * (amb + dif * vec3(1.0, .90, .76) * .98) * ao + spec * vec3(1., .93, .84) * .07 * ao + rim * vec3(.10, .14, .27) * ao;
  c += vec3(1., .30, .17) * vG * (.35 + .65 * smoothstep(.1, .5, vH)) * .55;
  c = c / (1. + c * .16);
  c = pow(max(c, 0.), vec3(1. / 2.2));
  o = vec4(mix(c, uBg, smoothstep(uFog.x, uFog.y, dist)), 1.);
}`;

/* one keycap: rings of a rounded rectangle from the skirt to the hollow of the top */
function keycap(seg: number, far = false) {
  const all: [number, number, number][] = [[.47, 0, .10], [.4, .36, .12], [.375, .45, .13], [.335, .492, .13], [.27, .487, .11], [.13, .466, .06]];
  const rings = !seg ? [all[0], all[3]] : far ? [all[0], all[1], all[3]] : all;
  const per = 4 * (seg + 1), pos: number[] = [], idx: number[] = [];
  for (const [h, y, r] of rings) for (let q = 0; q < 4; q++) for (let i = 0; i <= seg; i++) {
    const a = (q + (seg ? i / seg : .5)) * Math.PI / 2, sx = q === 0 || q === 3 ? 1 : -1, sz = q < 2 ? 1 : -1;
    pos.push(sx * (h - r) + Math.cos(a) * r, y, sz * (h - r) + Math.sin(a) * r);
  }
  pos.push(0, far ? .48 : .462, 0);
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < per; i++) {
    const a = k * per + i, b = k * per + (i + 1) % per; idx.push(a, a + per, b, b, a + per, b + per);
  }
  for (let i = 0; i < per; i++) idx.push((rings.length - 1) * per + i, rings.length * per, (rings.length - 1) * per + (i + 1) % per);
  const nor = new Float32Array(pos.length);
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3];
    const u: V3 = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]], w: V3 = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]];
    const n: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    for (const v of [a, b, c]) for (let j = 0; j < 3; j++) nor[v + j] += n[j];
  }
  for (let i = 0; i < nor.length; i += 3) { const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; nor[i] /= l; nor[i + 1] /= l; nor[i + 2] /= l; }
  return { pos: new Float32Array(pos), nor, idx: new Uint16Array(idx) };
}

/* column-major view-projection */
function camera(eye: V3, at: V3, fov: number, aspect: number) {
  const near = .5, far = 400, f = 1 / Math.tan(fov / 2);
  let z: V3 = [eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]]; const zl = Math.hypot(...z); z = z.map((v) => v / zl) as V3;
  let x: V3 = [z[2], 0, -z[0]]; const xl = Math.hypot(...x); x = x.map((v) => v / xl) as V3;
  const y: V3 = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
  const dot = (a: V3) => -(a[0] * eye[0] + a[1] * eye[1] + a[2] * eye[2]);
  const V = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, dot(x), dot(y), dot(z), 1];
  const a = f / aspect, c = (far + near) / (near - far), d = 2 * far * near / (near - far), M = new Float32Array(16);
  for (let i = 0; i < 4; i++) { M[i * 4] = V[i * 4] * a; M[i * 4 + 1] = V[i * 4 + 1] * f; M[i * 4 + 2] = V[i * 4 + 2] * c + V[i * 4 + 3] * d; M[i * 4 + 3] = -V[i * 4 + 2]; }
  return M;
}

export type Spot = { x: number; y: number; size: number };
export type FieldFrame = { lead: Spot; me: Spot; pressLead: number; pressMe: number; clock: number; pick: number; left: number };

const breath = (ms = 0) => new Promise<void>((r) => { setTimeout(r, ms); });

/* put together in small portions, so that the page keeps moving meanwhile */
export async function createKeyField(canvas: HTMLCanvasElement, onFrame: (f: FieldFrame) => void) {
  /* a browser without a graphics card draws the same board by the processor: no smoothing, fewer pixels, coarse caps */
  const probe = document.createElement("canvas").getContext("webgl2"), info = probe?.getExtension("WEBGL_debug_renderer_info");
  const lite = /swiftshader|llvmpipe|software|basic render/i.test(String(info && probe!.getParameter(info.UNMASKED_RENDERER_WEBGL)));
  probe?.getExtension("WEBGL_lose_context")?.loseContext();
  const ctx = canvas.getContext("webgl2", { antialias: !lite, alpha: false, powerPreference: "high-performance" });
  if (!ctx) return null;
  const gl = ctx;
  const make = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, make(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
  const side = gl.getExtension("KHR_parallel_shader_compile");
  for (let i = 0; side && i < 60 && !gl.getProgramParameter(prog, side.COMPLETION_STATUS_KHR); i++) await breath(16);
  await breath();
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn("key field:", gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { vp: U("uVP"), t: U("uT"), scan: U("uScan"), pick: U("uPick"), idle: U("uIdle"), head: U("uHead"), along: U("uAlong"), press: U("uPress"), line: U("uLine"), eye: U("uEye"), bg: U("uBg"), fog: U("uFog"), rip: U("uRip"), abc: U("uAbc") };

  /* four keycaps of falling detail, the board cut into tiles: only what the camera sees is drawn, and only as fine as it is seen */
  const buf = (data: BufferSource, target: number = gl.ARRAY_BUFFER) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, gl.STATIC_DRAW); return b; };
  const inst = gl.createBuffer();
  const small = Math.min(innerWidth, innerHeight) < 600;
  const caps = [keycap(small ? 3 : 5), keycap(2), keycap(1, true), keycap(0, true)].map((cap) => {
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    buf(cap.pos); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    buf(cap.nor); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    buf(cap.idx, gl.ELEMENT_ARRAY_BUFFER);
    gl.enableVertexAttribArray(2); gl.vertexAttribDivisor(2, 1);
    return { vao, n: cap.idx.length };
  });
  let tiles: { x: number; z: number; r: number; from: number; n: number }[] = [];
  /* the characters, in the font of the page */
  const abc = document.createElement("canvas"); abc.width = 1024; abc.height = 128;
  const letters = () => {
    const c = abc.getContext("2d")!; c.fillStyle = "#000"; c.fillRect(0, 0, 1024, 128); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.font = '600 92px "Geologica Variable", Arial, sans-serif';
    [..."0123456789abcdef"].forEach((ch, i) => c.fillText(ch, i * 64 + 32, 97, 60));
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, abc); gl.generateMipmap(gl.TEXTURE_2D);
  };
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic"); if (aniso && !lite) gl.texParameteri(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  letters();
  await breath();
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);

  const BG: V3 = [23 / 255, 29 / 255, 51 / 255];
  let cols = LONG, rows = SHORT, tall = false, L: [number, number] = [0, 0], W = 1, H = 1, dpr = 1, scale = lite ? .6 : 1, ready = false;
  const board = () => {
    cols = tall ? SHORT : LONG; rows = tall ? LONG : SHORT;
    L = tall ? [-2, 6] : [9, 3];
    let seed = 20260923; const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    const N = cols * rows, order = Array.from({ length: N }, (_, i) => i);
    const cell = (x: number, z: number) => (z + (rows - 1) / 2) * cols + x + (cols - 1) / 2, lead = cell(...L), me = cell(L[0] + GAP, L[1]);
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const bare = new Set([me, me + cols, lead + cols, me + cols + 1]);      // nothing bright stands in front of the two
    const passed = new Set([lead]); for (const i of order) { if (passed.size >= PASSED) break; if (!bare.has(i)) passed.add(i); }
    const d = new Float32Array(N * 4), T = 8; let at = 0; tiles = [];
    for (let tz = 0; tz < rows; tz += T) for (let tx = 0; tx < cols; tx += T) {
      const from = at, w = Math.min(T, cols - tx), h = Math.min(T, rows - tz);
      for (let z = tz; z < tz + h; z++) for (let x = tx; x < tx + w; x++) {
        const i = z * cols + x;
        d.set([x - (cols - 1) / 2, z - (rows - 1) / 2, i === lead ? 2 : i === me ? 3 : passed.has(i) ? 1 : 0, hash(i)], at++ * 4);
      }
      tiles.push({ x: tx + (w - 1) / 2 - (cols - 1) / 2, z: tz + (h - 1) / 2 - (rows - 1) / 2, r: Math.hypot(w, h) / 2 + .8, from, n: at - from });
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
  };
  let dirty = false;
  const size = () => {
    dirty = false;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const t = h > w; if (t !== tall || !ready) { tall = t; ready = true; board(); }
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.4e6 / (w * h))) * scale;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
  };

  gl.uniform1i(u.abc, 0);
  let p = 0, trade = -1e9, slow = 0, last = 0;
  const FOV = .62;
  const draw = (now: number) => {
    /* a new size wipes the canvas, so it is set right before a drawing and never after one */
    if (dirty || !ready) size();
    if (!ready) return;
    const aspect = W / H, half = Math.tan(FOV / 2);
    /* the camera: point, distance, pitch and turn at three stops, blended with an even zoom. At the first two the
       board keeps to the lower part of the screen, the text stands on the empty sky above it */
    const fit = Math.max((cols / 2 + 1) / (half * aspect), tall ? 0 : (rows / 2) * 1.25 / half) * 1.05, high = tall ? 0.95 : 1.02;
    const mid = L[0] + GAP / 2, low = tall ? Math.min(1, Math.max(0, (aspect - 0.48) / 0.07)) : 0, // a phone with the browser bars on: the pair stands higher and smaller, the words need the room
      close = tall ? ((GAP / 2 + 1.35) / (half * aspect)) * (1 + 0.14 * low) : Math.max(GAP / 0.56 / (half * aspect), 9.5);
    const A = { x: tall ? -6 : -30, y: tall ? 3.4 : 2.9, z: tall ? 40 : 9, d: 14, pitch: 0.12, turn: -0.4 };
    const B = { x: 0, y: 0, z: tall ? -(rows / 2) + fit * half * 0.24 : rows / 2 - fit * half * 0.93 / Math.sin(high), d: fit, pitch: high, turn: 0 };
    const C = { x: tall ? mid : mid - close * half * aspect * 0.46, y: 0.4, z: L[1] + (tall ? close * half * (0.52 + 0.3 * low) : 0.2), d: close, pitch: tall ? 0.62 : 0.5, turn: tall ? 0 : 0.16 };
    /* the zoom is even to the eye: the distance changes by a power, the point it looks at moves together with the distance */
    const a = ramp(p, 0.07, 0.33), b = ramp(p, 0.52, 0.87), d1 = Math.exp(mix(Math.log(A.d), Math.log(B.d), a)), d = Math.exp(mix(Math.log(d1), Math.log(C.d), b));
    const am = (d1 - A.d) / (B.d - A.d), bm = b ? (d1 - d) / (d1 - C.d) : 0;
    const g = (k: keyof typeof A) => mix(mix(A[k] + (k === "x" ? p * (tall ? 8 : 70) : 0), B[k], am), C[k], bm);
    const pitch = mix(mix(A.pitch, B.pitch, a), C.pitch, b), turn = mix(mix(A.turn, B.turn, a), C.turn, b);
    const at: V3 = [g("x"), g("y"), g("z")];
    const eye: V3 = [at[0] + Math.sin(turn) * Math.cos(pitch) * d, at[1] + Math.sin(pitch) * d, at[2] + Math.cos(turn) * Math.cos(pitch) * d];
    const M = camera(eye, at, FOV, aspect), pick = ramp(p, 0.68, 0.84);
    const span = (tall ? rows : cols) / 2 + (tall ? cols : rows) * .11 + 5, sweep = ramp(p, .31, .52), scan = mix(-span, span + 4, sweep);
    /* one trade: the leader goes down, the signal runs, the reader's key follows after the measured delay */
    const ms = now - trade, dip = (t: number) => t < 0 || t > 620 ? 0 : t < 90 ? t / 90 : 1 - ramp(t, 200, 620);
    const head = ms > 60 && ms < DELAY ? (ms - 60) / (DELAY - 60) : 0, one = dip(ms), two = dip(ms - DELAY);
    gl.clearColor(...BG, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(u.vp, false, M); gl.uniform1f(u.t, now / 1000); gl.uniform1f(u.scan, scan); gl.uniform1f(u.pick, pick); gl.uniform1f(u.idle, 1 - pick * .85);
    gl.uniform1f(u.head, head); gl.uniform1f(u.along, tall ? 1 : 0); gl.uniform2f(u.press, one, two); gl.uniform4f(u.line, L[0], L[1], GAP, 0);
    gl.uniform3fv(u.eye, eye); gl.uniform3fv(u.bg, BG); gl.uniform2f(u.fog, mix(mix(24, fit * 1.5, a), close * 1.25, b), mix(mix(66, fit * 2.6, a), close * 3.1, b));
    const since = ms / 1000; gl.uniform3f(u.rip, L[0], L[1], since > 0 && since < 6 ? since : 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, inst);
    const px = H / (2 * half); let bound = -1;
    const lod = (t: (typeof tiles)[number]) => { const q = px / Math.max(1, Math.hypot(t.x - eye[0], eye[1], t.z - eye[2]) - t.r); return lite ? (q > 90 ? 1 : q > 26 ? 2 : 3) : q > 60 ? 0 : q > 22 ? 1 : 2; };
    const seen = tiles.filter((t) => {
      const q = (i: number) => M[i] * t.x + M[8 + i] * t.z + M[12 + i], w = q(3);
      return w > -t.r && Math.abs(q(0)) < w + t.r * (1 / (half * aspect) + 1) && Math.abs(q(1)) < w + t.r * (1 / half + 1);
    }).map((t) => ({ t, l: lod(t) })).sort((m, n) => m.l - n.l);
    for (const { t, l } of seen) {
      if (l !== bound) { gl.bindVertexArray(caps[l].vao); bound = l; }
      gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, t.from * 16);
      gl.drawElementsInstanced(gl.TRIANGLES, caps[l].n, gl.UNSIGNED_SHORT, 0, t.n);
    }
    const spot = (x: number, y: number, z: number): Spot => {
      const q = (i: number) => M[i] * x + M[4 + i] * y + M[8 + i] * z + M[12 + i], w = q(3);
      return { x: (q(0) / w * .5 + .5) * W, y: (.5 - q(1) / w * .5) * H, size: H / (2 * half * w) };
    };
    onFrame({ lead: spot(L[0], .49 - one * .26, L[1]), me: spot(L[0] + GAP, .49 - two * .26, L[1]), pressLead: one, pressMe: two, clock: clamp(ms / DELAY), pick, left: Math.round(mix(WALLETS, PASSED, sweep)) });
    /* a slow machine gets fewer pixels, not fewer frames */
    if (last) { slow = slow * .92 + Math.min(now - last, 90) * .08; if (slow > 27 && scale > .45) { scale *= .8; slow = 16; dirty = true; } }
    last = now;
  };
  return {
    size: () => { dirty = true; }, draw, letters,
    set: (v: number) => { p = v; },
    press: (now: number) => { trade = now; },
    rest: () => { last = 0; },
    destroy: () => { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
