import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { useLoop } from "../lib/useLoop";

export type SceneApi = {
  drop: (ch: string, x: number, y: number) => void;   // a typed letter, start point in viewport px
  fix: (to: string) => void;                          // the last keycaps get the corrected letters
  cheer: () => void;
};

type Cap = HTMLElement & { at?: { x: number; y: number; tilt: number; size: number }; hop?: (h?: number, to?: { x: number; y: number }, letter?: string) => void };
/* the greeting arrives in the wrong layout, turns over into the right one, and changes its language at a touch */
const HELLO = { ru: ["GHBDTN", "ПРИВЕТ", "HELLO", "HOLA", "CIAO", "SALUT", "MERHABA"], en: ["РУДДЩ", "HELLO", "ПРИВЕТ", "HOLA", "CIAO", "SALUT", "MERHABA"] };
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const MAX = 26;
/* the ground line: the end of the hero, or the end of the first screen on a wide monitor where the hero is taller */
const floor = (el: HTMLElement) => el.clientWidth < 561 ? el.clientHeight : Math.min(el.clientHeight, Math.max(innerHeight, el.clientHeight * 0.8));

/* The path of a thrown keycap: up, down, two smaller bounces. Sampled once and handed to the compositor. */
function flight(x0: number, y0: number, x1: number, y1: number, turn: number, tilt: number, size: number) {
  const g = 2600, pts: { x: number; y: number }[] = [], step = 1 / 100;
  const up = Math.max(260, Math.min(620, (y0 - y1) * 3 + 420));
  const land = (up + Math.sqrt(up * up + 2 * g * Math.max(1, y1 - y0))) / g;
  let v = -up, y = y0, t = 0, hits = 0;
  while (hits < 3 && t < 3) {
    const k = Math.min(1, t / land);
    pts.push({ x: x0 + (x1 - x0) * k, y });
    v += g * step; y += v * step; t += step;
    if (y >= y1 && v > 0) { y = y1; v *= hits ? -0.22 : -0.34; hits++; }
  }
  pts.push({ x: x1, y: y1 });
  const frames = pts.map((p, i) => {
    const k = Math.min(1, (i * step) / land), grow = 0.35 + 0.65 * Math.min(1, k * 2.4);
    return { transform: `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${(turn * (1 - k) + tilt * k).toFixed(1)}deg) scale(${(size * grow).toFixed(3)})` };
  });
  return { frames, ms: pts.length * step * 1000, land: land * 1000 };
}

/* The world behind the first screen: a country built of keycaps. Day is a looping clip over a still,
   night is a second still of the same frame: it spreads out from the coral key when that is pressed. Letters typed in the task field fall into it as keycaps. */
export function Scene({ apiRef }: { apiRef: React.RefObject<SceneApi | null> }) {
  const { lang } = useI18n();
  const [night, setNight] = useState(false);
  const video = useLoop("/scene/day.mp4", true);
  const caps = useRef<HTMLDivElement>(null);
  const [nightSrc, setNightSrc] = useState(false);

  useEffect(() => { document.documentElement.dataset.night = String(night); }, [night]);
  useEffect(() => () => { delete document.documentElement.dataset.night; }, []);

  /* the night plate waits for the page itself */
  useEffect(() => {
    const id = window.setTimeout(() => setNightSrc(true), 1800);
    return () => window.clearTimeout(id);
  }, []);

  const place = (ch: string, from: { x: number; y: number } | null, to?: { x: number; y: number; size: number }) => {
    const wrap = caps.current;
    if (!wrap) return;
    const W = wrap.clientWidth, H = floor(wrap), small = W < 1081;
    const depth = Math.random();                       // 0 = far, 1 = near
    const x = to ? to.x : small ? W * (0.07 + Math.random() * 0.86) : W * (0.5 + Math.random() * 0.46);
    const y = to ? to.y : H - (small ? 40 + (1 - depth) * 130 : 46 + (1 - depth) * H * 0.17);
    const el: Cap = document.createElement("button");
    (el as HTMLButtonElement).type = "button"; el.tabIndex = -1; el.className = "fall";
    const b = document.createElement("b"); b.textContent = ch; el.append(b);
    wrap.append(el);
    const size = to ? to.size : 0.62 + depth * 0.42;
    const settle = (nx: number, ny: number) => {
      const tilt = to ? Math.random() * 8 - 4 : Math.random() * 18 - 9;
      el.at = { x: nx, y: ny, tilt, size }; el.style.zIndex = String(Math.round(ny));
      el.style.transform = `translate(${nx}px,${ny}px) rotate(${tilt}deg) scale(${size})`;
      return tilt;
    };
    const tilt = settle(x, y);
    /* a jump: on the spot or to a new place, the letter changes in the air */
    el.hop = (h = 1, dest, letter) => {
      const a = el.at!, end = dest ?? a, t = settle(end.x, end.y), swap = () => { if (letter) b.textContent = letter; };
      if (still()) return swap();
      const f = flight(a.x, a.y - 1, end.x, end.y, a.tilt, t, size), turn = Math.random() < 0.5 ? -360 : 360;
      const up = f.land / f.ms;
      el.animate(f.frames.map((k, n) => ({ transform: k.transform.replace(/rotate\([^)]*\) scale\([^)]*\)/, `rotate(${(a.tilt + (t + turn - a.tilt) * Math.min(1, n / (f.frames.length - 1) / up)).toFixed(1)}deg) scale(${size})`) })), { duration: f.ms * h, easing: "linear" });
      window.setTimeout(swap, f.land * h * 0.5);
    };
    if (from && !still()) {
      const f = flight(from.x, from.y, x, y, tilt + (Math.random() < 0.5 ? -1 : 1) * (240 + Math.random() * 240), tilt, size);
      el.style.setProperty("--land", f.land + "ms");
      el.animate(f.frames, { duration: f.ms, easing: "linear" });
    }
    el.addEventListener("click", () => { if (el.dataset.hello === undefined) el.hop!(); });
    while (wrap.children.length > MAX) wrap.firstElementChild!.remove();
    return el;
  };
  const all = () => [...(caps.current?.children ?? [])] as Cap[];

  /* the places of a word of n letters on the ground */
  const spots = (n: number) => {
    const wrap = caps.current!, W = wrap.clientWidth, H = floor(wrap), small = W < 1081;
    const size = small ? 0.86 : 1.16, step = small ? Math.min(58, (W - 56) / n) : Math.min(94, (W * 0.44) / n);
    const x0 = small ? (W - step * (n - 1)) / 2 : W * 0.78 - (step * (n - 1)) / 2;
    return Array.from({ length: n }, (_, i) => ({ x: x0 + i * step, y: H - (W < 561 ? 66 : small ? 122 : 104) + (i % 2 ? 7 : 0), size: Math.min(size, (step + 4) / 72) }));
  };
  const word = useRef(0);
  const say = (n: number, stagger = 75) => {
    const list = HELLO[lang], text = [...list[n]], to = spots(text.length), have = all().filter((e) => e.dataset.hello !== undefined);
    word.current = n;
    text.forEach((c, i) => {
      const el = have[i];
      if (el) window.setTimeout(() => el.hop!(1, to[i], c), still() ? 0 : i * stagger);
      else { const e = place(c, { x: to[i].x + 60, y: -60 }, to[i]); if (e) greet(e); }
    });
    have.slice(text.length).forEach((el) => { delete el.dataset.hello; el.animate({ opacity: [1, 0] }, { duration: 200 }).onfinish = () => el.remove(); });
  };
  const greet = (el: Cap) => { el.dataset.hello = ""; el.addEventListener("click", () => { if (el.dataset.hello !== undefined) say(word.current + 1 < HELLO[lang].length ? word.current + 1 : 1); }); };

  useImperativeHandle(apiRef, () => ({
    drop: (ch, cx, cy) => {
      const r = caps.current!.getBoundingClientRect();
      if (r.bottom < 0) return;
      /* the greeting makes room for the visitor's own words */
      caps.current!.querySelectorAll<HTMLElement>("[data-hello]").forEach((el) => {
        delete el.dataset.hello;
        el.animate({ opacity: [1, 0] }, { duration: 260 }).onfinish = () => el.remove();
      });
      place(ch.toUpperCase(), { x: cx - r.left, y: cy - r.top });
    },
    fix: (to) => {
      const last = all().slice(-[...to].length);
      [...to].forEach((c, i) => { const el = last[i]; if (el) window.setTimeout(() => el.hop?.(1, undefined, c.toUpperCase()), i * 45); });
    },
    cheer: () => { if (!still()) all().forEach((el, i) => window.setTimeout(() => el.hop?.(), i * 35)); },
  }));

  /* the first word falls by itself and is corrected in front of the visitor: that is what the field below the headline does too */
  useEffect(() => {
    const wrap = caps.current!, first = [...HELLO[lang][still() ? 1 : 0]], ids: number[] = [];
    wrap.replaceChildren(); word.current = still() ? 1 : 0;
    first.forEach((c, i) => ids.push(window.setTimeout(() => {
      const to = spots(first.length)[i], el = place(c, { x: to.x + (i % 2 ? 60 : -60), y: -60 }, to);
      if (el) greet(el);
    }, still() ? 0 : 1900 + i * 110)));
    if (!still()) ids.push(window.setTimeout(() => { if (wrap.querySelectorAll("[data-hello]").length === first.length && word.current === 0) say(1); }, 1900 + first.length * 110 + 1500));
    return () => ids.forEach((id) => window.clearTimeout(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the greeting belongs to the language only
  }, [lang]);

  const ru = lang === "ru";
  return (
    <div className="scene">
      <div className="scene-in">
        <div className="scene-pic">
        <picture>
          <source media="(max-width: 560px)" srcSet="/scene/day-p.webp" />
          <img src="/scene/day.webp" alt="" fetchPriority="high" decoding="async" />
        </picture>
        <video ref={video} muted loop playsInline preload="none" aria-hidden="true" />
        <div className="scene-night" aria-hidden="true">
          {nightSrc && <picture><source media="(max-width: 560px)" srcSet="/scene/night-p.webp" /><img src="/scene/night.webp" alt="" decoding="async" /></picture>}
        </div>
        </div>
        <button type="button" className="scene-key" aria-pressed={night} data-cta="hero-night"
          onClick={() => { setNightSrc(true); setNight((n) => !n); }}>
          <span>{night ? (ru ? "Включить день" : "Turn on the day") : (ru ? "Выключить день" : "Turn off the day")}</span>
        </button>
      </div>
      <div className="falls" ref={caps} aria-hidden="true" />
    </div>
  );
}
