import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { useLoop } from "../lib/useLoop";

export type SceneApi = {
  drop: (ch: string, x: number, y: number) => void;   // a typed letter, start point in viewport px
  fix: (to: string) => void;                          // the last keycaps get the corrected letters
  cheer: () => void;
};

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const MAX = 26;
/* the ground line: the end of the hero, or the end of the first screen on a wide monitor where the hero is taller */
const floor = (el: HTMLElement) => el.clientWidth < 561 ? el.clientHeight : Math.min(el.clientHeight, Math.max(innerHeight, el.clientHeight * 0.8));

/* The path of a thrown keycap: up, down, two smaller bounces. Sampled once and handed to the compositor. */
function flight(x0: number, y0: number, x1: number, y1: number, turn: number, tilt: number, size: number) {
  const g = 2600, pts: { x: number; y: number }[] = [], step = 1 / 40;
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

  const place = (ch: string, from: { x: number; y: number } | null, to?: { x: number; y: number }, coral = false) => {
    const wrap = caps.current;
    if (!wrap) return;
    const W = wrap.clientWidth, H = floor(wrap), small = W < 1081;
    const depth = to ? 0.8 : Math.random();                       // 0 = far, 1 = near
    const x = to ? to.x : small ? W * (0.07 + Math.random() * 0.86) : W * (0.5 + Math.random() * 0.46);
    const y = to ? to.y : H - (small ? 40 + (1 - depth) * 130 : 46 + (1 - depth) * H * 0.17);
    const el = document.createElement("button");
    el.type = "button"; el.tabIndex = -1; el.className = "fall" + (coral ? " coral" : "");
    el.style.zIndex = String(Math.round(y));
    const b = document.createElement("b"); b.textContent = ch; el.append(b);
    wrap.append(el);
    const size = 0.62 + depth * 0.42, tilt = Math.random() * 18 - 9;
    const rest = `translate(${x}px,${y}px) rotate(${tilt}deg) scale(${size})`;
    el.style.transform = rest;
    const hop = (h: number) => {
      const f = flight(x, y - 1, x, y, tilt + (Math.random() < 0.5 ? -360 : 360), tilt, size);
      el.animate(f.frames.map((k) => ({ transform: k.transform.replace(/scale\([^)]*\)/, `scale(${size})`) })), { duration: f.ms * h, easing: "linear" });
    };
    if (from && !still()) {
      const f = flight(from.x, from.y, x, y, tilt + (Math.random() < 0.5 ? -1 : 1) * (240 + Math.random() * 240), tilt, size);
      el.style.setProperty("--land", f.land + "ms");
      el.animate(f.frames, { duration: f.ms, easing: "linear" });
    }
    el.addEventListener("click", () => { if (!still()) hop(1); });
    (el as HTMLElement & { hop?: typeof hop }).hop = hop;
    while (wrap.children.length > MAX) wrap.firstElementChild!.remove();
    return el;
  };

  useImperativeHandle(apiRef, () => ({
    drop: (ch, cx, cy) => {
      const r = caps.current!.getBoundingClientRect();
      if (r.bottom < 0) return;
      /* the greeting makes room for the visitor's own words */
      caps.current!.querySelectorAll<HTMLElement>("[data-hello]").forEach((el) => {
        delete el.dataset.hello;
        el.animate({ opacity: [1, 0] }, { duration: 260 }).onfinish = () => el.remove();
      });
      place(ch.toUpperCase(), { x: cx - r.left, y: cy - r.top }, undefined, Math.random() < 0.16);
    },
    fix: (to) => {
      const all = [...caps.current!.children].slice(-[...to].length) as (HTMLElement & { hop?: (h: number) => void })[];
      [...to].forEach((c, i) => { const el = all[i]; if (!el) return; window.setTimeout(() => { el.firstElementChild!.textContent = c.toUpperCase(); if (!still()) el.hop?.(1); }, i * 45); });
    },
    cheer: () => { if (!still()) [...caps.current!.children].forEach((el, i) => window.setTimeout(() => (el as HTMLElement & { hop?: (h: number) => void }).hop?.(1), i * 35)); },
  }));

  /* the first word falls by itself: it shows what the field does before anyone types */
  useEffect(() => {
    const word = [...(lang === "ru" ? "ПРИВЕТ" : "HELLO")];
    const wrap = caps.current!;
    wrap.replaceChildren();
    const ids = word.map((c, i) => window.setTimeout(() => {
      const W = wrap.clientWidth, H = floor(wrap), small = W < 1081;
      const step = small ? Math.min(56, (W - 60) / word.length) : 82;
      const x0 = small ? (W - step * (word.length - 1)) / 2 : W * 0.8 - (step * (word.length - 1)) / 2;
      const el = place(c, { x: x0 + i * step + (i % 2 ? 60 : -60), y: -60 }, { x: x0 + i * step, y: H - (small ? 62 : 92) + (i % 2 ? 7 : 0) }, i === word.length - 1);
      if (el) el.dataset.hello = "";
    }, still() ? 0 : 1900 + i * 130));
    return () => ids.forEach((id) => window.clearTimeout(id));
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
