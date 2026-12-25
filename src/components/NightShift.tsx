import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { home } from "../data/home";
import { follow } from "../lib/scroll";
import { NightGame } from "./NightGame";

/* One flight driven by the scroll: the day of the first screen turns into night, the camera goes down into a single
   keycap house and stops inside, where the ghosts work. It is a zoom through three registered stills, no video frames:
   every deeper plate was painted over a crop of the previous one, so it sits exactly on it.
   Units: pixels of the wide plate, 5440 x 3060. */
const WORLD = { w: 5440, h: 3060 };
const HOUSE = { x: 2960, y: 2190, w: 1360, h: 765 };
const ROOM = { x: 3288.1, y: 2468.3, w: 489.6, h: 275.4 };
const DOOR = { cx: 3626, w: 292 };                 // the open front of the house: what a phone has to show

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ramp = (v: number, a: number, b: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const DARK = "15, 22, 38";

export function NightShift() {
  const { lang } = useI18n();
  const sec = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const dawn = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"night" | "morning">("night");

  useEffect(() => {
    const el = sec.current, cv = canvas.current, vid = video.current;
    if (!el || !cv || !vid || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    const side = document.createElement("canvas"), off = side.getContext("2d")!;
    if (!ctx) return;
    const small = matchMedia("(max-width: 820px)").matches;
    const load = (src: string) => { const i = new Image(); i.src = src; return i; };
    let img: { day: HTMLImageElement; night: HTMLImageElement; house: HTMLImageElement; room: HTMLImageElement } | null = null;
    let raf = 0, last = 0, p = -1, near = false, sw = 0, sh = 0, dpr = 1, dead = false;

    const size = () => {
      sw = cv.clientWidth; sh = cv.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2, 2400 / sw);
      cv.width = Math.round(sw * dpr); cv.height = Math.round(sh * dpr); side.width = cv.width; side.height = cv.height;
      const e = end(); const box = { left: ROOM.x * e.k + e.x + "px", top: ROOM.y * e.k + e.y + "px", width: ROOM.w * e.k + "px", height: ROOM.h * e.k + "px" };
      Object.assign(vid.style, box); const am = dawn.current?.querySelector("img"); if (am) Object.assign(am.style, box);
      el.dataset.edge = sw < 820 ? "bottom" : sh > ROOM.h * e.k + 2 ? "top" : "";
      p = -1;
    };
    /* start: the whole country. end: the room, its dark wall on the left for the text (on a phone the text goes under it) */
    const begin = () => { const k = Math.max(sw / WORLD.w, sh / WORLD.h); return { k, x: Math.min(0, Math.max(sw - WORLD.w * k, sw / 2 - 4050 * k)), y: sh - WORLD.h * k }; };
    const end = () => {
      if (sw < 820) { const k = sw / DOOR.w; return { k, x: sw / 2 - DOOR.cx * k, y: -ROOM.y * k }; }
      const k = sw / ROOM.w, over = ROOM.h * k - sh;
      return { k, x: -ROOM.x * k, y: -ROOM.y * k - (over > 0 ? over * 0.45 : over) };
    };

    const draw = (q: number) => {
      if (!img) return;
      const t = ramp(q, 0.13, 0.76), a = begin(), b = end();
      const k = a.k * Math.pow(b.k / a.k, t), m = (k - a.k) / (b.k - a.k);
      const x = a.x + (b.x - a.x) * m;
      let y = a.y + (b.y - a.y) * m;
      /* never look under the lower edge of the plate that is on top; let go once the room has covered everything */
      const low = 3044 - (3044 - (HOUSE.y + HOUSE.h - 4)) * ramp(t, 0.08, 0.3);
      y += Math.max(0, sh - low * k - y) * (1 - ramp(t, 0.8, 0.98));
      ctx.setTransform(k * dpr, 0, 0, k * dpr, x * dpr, y * dpr);
      ctx.imageSmoothingQuality = "high";
      const put = (i: HTMLImageElement, r: { x: number; y: number; w: number; h: number }, alpha: number) => {
        if (alpha <= 0 || !i.complete || !i.naturalWidth) return;
        ctx.globalAlpha = alpha; ctx.drawImage(i, r.x, r.y, r.w, r.h);
      };
      const all = { x: 0, y: 0, ...WORLD }, dusk = ramp(q, 0.07, 0.18), inside = ramp(t, 0.8, 0.96);
      if (dusk < 1) put(img.day, all, 1);
      put(img.night, all, dusk);
      put(img.house, HOUSE, ramp(t, 0.12, 0.4));
      if (inside > 0) {
        /* the room, melting into the dark on every side that is still inside the screen, is put together aside
           and laid over in one go: otherwise its edges show while it is half transparent */
        const r = { x: ROOM.x * k + x, y: ROOM.y * k + y, w: ROOM.w * k, h: ROOM.h * k };
        off.setTransform(dpr, 0, 0, dpr, 0, 0);
        off.fillStyle = `rgb(${DARK})`; off.fillRect(0, 0, sw, sh);
        off.imageSmoothingQuality = "high";
        if (img.room.complete && img.room.naturalWidth) off.drawImage(img.room, r.x, r.y, r.w, r.h);
        const fade = (from: number, to: number, across = false) => {
          const g = across ? off.createLinearGradient(from, 0, to, 0) : off.createLinearGradient(0, from, 0, to);
          g.addColorStop(0, `rgba(${DARK}, 1)`); g.addColorStop(1, `rgba(${DARK}, 0)`);
          off.fillStyle = g;
          const at = Math.min(from, to) - (from < to ? 2 : 0), len = Math.abs(to - from) + 2;
          if (across) off.fillRect(at, 0, len, sh); else off.fillRect(0, at, sw, len);
        };
        const band = r.h * 0.2;
        if (r.y > 1) fade(r.y, r.y + band);
        if (r.y + r.h < sh - 1) fade(r.y + r.h, r.y + r.h - band);
        if (r.x > 1) fade(r.x, r.x + band * 1.4, true);
        if (r.x + r.w < sw - 1) fade(r.x + r.w, r.x + r.w - band * 0.35, true);
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = inside; ctx.drawImage(side, 0, 0);
      }
      ctx.globalAlpha = 1;
      el.style.setProperty("--shade", String(ramp(q, 0.1, 0.2) * (sw < 820 ? 1 - inside : 1)));
      el.dataset.step = q < 0.108 ? "1" : q < 0.29 ? "0" : q < 0.47 ? "2" : q < 0.74 ? "0" : "3";
      const live = q > 0.775;
      if (live !== (vid.dataset.on === "true")) {
        vid.dataset.on = String(live);
        if (live) { if (!vid.src) vid.src = "/scene/room.mp4"; vid.play().catch(() => {}); } else vid.pause();
      }
    };
    const tick = (now: number) => {
      raf = 0;
      if (dead) return;
      const r = el.getBoundingClientRect(), goal = clamp(-r.top / Math.max(1, r.height - innerHeight));
      p = follow(p, goal, last ? now - last : 16);
      draw(p);
      last = p !== goal ? now : 0;
      if (p !== goal) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (near && !raf) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (near && !img) {
        const s = small ? "-m" : "";
        img = { day: load("/scene/day.webp"), night: load("/scene/night.webp"), house: load(`/scene/house${s}.webp`), room: load(`/scene/room${s}.webp`) };
        Promise.all([img.day, img.night].map((i) => i.decode().catch(() => {}))).then(() => { if (dead) return; el.dataset.live = "true"; p = -1; wake(); });
        [img.house, img.room].forEach((i) => i.decode().then(() => { p = -1; wake(); }).catch(() => {}));
      }
      if (!near) vid.pause(); else { if (vid.dataset.on === "true") vid.play().catch(() => {}); wake(); }
    }, { rootMargin: "1600px 0px" });
    size(); io.observe(el);
    const ro = new ResizeObserver(() => { size(); wake(); });
    ro.observe(cv);
    addEventListener("scroll", wake, { passive: true });
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener("scroll", wake); };
  }, []);

  /* a letter flies from the key into the room: the point is the start of the conveyor in the picture */
  const fly = useCallback((from: HTMLElement) => {
    const vid = video.current, stageEl = vid?.parentElement;
    if (!vid || !stageEl || sec.current?.dataset.live !== "true") return;
    const s = stageEl.getBoundingClientRect(), v = vid.getBoundingClientRect(), b = from.getBoundingClientRect();
    const x0 = b.left - s.left + b.width / 2, y0 = b.top - s.top, x1 = v.left - s.left + v.width * 0.662, y1 = v.top - s.top + v.height * 0.79, k = v.width / 1440;
    const e = document.createElement("i");
    e.className = "letter"; stageEl.append(e);
    const at = (x: number, y: number, sc: number, r: number) => `translate(${x}px, ${y}px) scale(${sc}) rotate(${r}deg)`;
    e.animate([
      { transform: at(x0, y0, 0.4, 0), opacity: 0 },
      { transform: at(x0 + (x1 - x0) * 0.2, y0 - 70, 1, -14), opacity: 1, offset: 0.22, easing: "cubic-bezier(0.4, 0, 0.6, 1)" },
      { transform: at(x0 + (x1 - x0) * 0.72, Math.min(y0, y1) - 120, 0.95, 12), opacity: 1, offset: 0.66, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
      { transform: at(x1, y1, Math.max(0.5, 0.9 * k), -6), opacity: 1, offset: 0.93 },
      { transform: at(x1, y1, Math.max(0.5, 0.9 * k), -6), opacity: 0 },
    ], { duration: 1150, easing: "ease-out" }).finished.finally(() => e.remove());
  }, []);

  return (
    <section id="night" className="shift" ref={sec} data-stage={stage} aria-labelledby="night-h">
      <div className="shift-stage">
        <picture><source media="(max-width: 820px)" srcSet="/scene/room-m.webp" /><img className="shift-still" src="/scene/room.webp" alt="" loading="lazy" decoding="async" /></picture>
        <canvas ref={canvas} aria-hidden="true" />
        <video ref={video} muted loop playsInline preload="none" aria-hidden="true" />
        <div className="shift-dawn" ref={dawn} aria-hidden="true">
          {/* always in the page: its place is set together with the video, the file itself is asked for near the section */}
          <img srcSet="/scene/room-am-m.webp 1300w, /scene/room-am.webp 2000w" sizes="(max-width: 820px) 1200px, 100vw" alt="" loading="lazy" decoding="async" />
        </div>
        <div className="shift-shade" aria-hidden="true" />
        <p className="shift-line" data-n="1">{home.night_1[lang]}</p>
        <p className="shift-line" data-n="2">{home.night_2[lang]}</p>
        <NightGame onStage={setStage} fly={fly} />
      </div>
    </section>
  );
}
