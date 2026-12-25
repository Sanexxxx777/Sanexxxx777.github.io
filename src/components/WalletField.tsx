import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { field } from "../data/field";
import { services } from "../data/services";
import { useOrder } from "../lib/orderForm";
import { follow } from "../lib/scroll";
import { createKeyField, DELAY, PASSED, type Spot } from "../lib/keyField";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/* The main work told by one keyboard: every key is a wallet the finder looked at. The scroll flies over it, sweeps out
   the ones not worth copying and lands on a leader. There the reader presses: the leader's key goes down, and the
   reader's own follows exactly the measured second later. Without motion or WebGL the last frame stands as a picture. */
export function WalletField() {
  const { lang } = useI18n();
  const { ask } = useOrder();
  const sec = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const lead = useRef<HTMLDivElement>(null), you = useRef<HTMLDivElement>(null), watch = useRef<HTMLParagraphElement>(null), count = useRef<HTMLElement>(null);
  const press = useRef<() => void>(() => {});
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = sec.current, cv = canvas.current;
    if (!el || !cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* until the board is ready the opening line stands on the empty sky; without WebGL the picture comes back */
    if (el.dataset.live !== "true") { el.dataset.live = "wait"; el.dataset.step = "1"; }
    let f: Awaited<ReturnType<typeof createKeyField>> = null, raf = 0, last = 0, p = -1, on = false, dead = false, tried = false, touched = false, auto = 0, left = -1, sec10 = "";
    const nf = new Intl.NumberFormat(lang === "ru" ? "ru-RU" : "en-US", { useGrouping: lang === "en", minimumFractionDigits: 0 });
    const put = (e: HTMLDivElement | null, s: Spot, dip: number, pick: number) => {
      if (!e) return;
      const w = s.size * 1.02, land = Math.min(1, Math.max(0, (pick - 0.45) / 0.55)), up = (1 - land) * (1 - land) * s.size * 2.4;
      e.style.cssText = `width:${w.toFixed(1)}px;opacity:${Math.min(1, land * 3).toFixed(2)};transform:translate(${(s.x - w / 2).toFixed(1)}px,${(s.y - up).toFixed(1)}px) translateY(-90%) scale(${(1 + dip * 0.07).toFixed(3)},${(1 - dip * 0.11).toFixed(3)})`;
    };
    const tick = (now: number) => {
      raf = 0;
      if (dead || !f) return;
      const r = el.getBoundingClientRect(), goal = clamp(-r.top / Math.max(1, r.height - innerHeight));
      p = follow(p, goal, last ? now - last : 16); last = now;
      f.set(p); f.draw(now);
      const step = p < 0.14 ? "1" : p < 0.29 ? "0" : p < 0.56 ? "2" : p < 0.82 ? "0" : "3";
      if (el.dataset.step !== step) {
        el.dataset.step = step;
        if (step === "3" && !touched) auto = now + 700;
      }
      /* the scene shows the trade by itself until the reader takes over */
      if (step === "3" && !touched && now > auto) { f.press(now); auto = now + 5200; }
      if (on) raf = requestAnimationFrame(tick);
    };
    /* one frame is drawn even off screen: the first one, which also warms the card up, and one after a resize */
    const wake = (once = false) => { if (f && (on || once) && !raf) { f.rest(); last = 0; raf = requestAnimationFrame(tick); } };
    const start = async () => {
      if (tried) return;
      tried = true;
      const made = await createKeyField(cv, (s) => {
        put(lead.current, s.lead, s.pressLead, s.pick); put(you.current, s.me, s.pressMe, s.pick);
        if (s.left !== left && count.current) { left = s.left; count.current.textContent = nf.format(left); }
        const w = watch.current;
        if (w) {
          const t = ((s.clock * DELAY) / 1000).toFixed(2).replace(".", lang === "ru" ? "," : ".");
          if (t !== sec10) { sec10 = t; w.firstElementChild!.textContent = t; w.dataset.done = String(s.clock >= 1); }
          w.style.transform = `translate(${((s.lead.x + s.me.x) / 2).toFixed(1)}px,${(Math.min(s.lead.y, s.me.y) - s.lead.size * 1.9).toFixed(1)}px) translate(-50%,-50%)`;
        }
      });
      if (!made || dead) { made?.destroy(); if (!dead) el.dataset.live = "false"; return; }
      f = made; f.size(); setLive(true); el.dataset.live = "true";
      document.fonts?.ready.then(() => { if (!dead) f?.letters(); });
      press.current = () => { touched = true; f?.press(performance.now()); };
      wake(true);
    };
    /* the scene gets ready in a quiet moment after the page has loaded, or at the latest when the reader comes near */
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); void start(); } }, { rootMargin: "1800px 0px" });
    const early = window.setTimeout(() => { if ("requestIdleCallback" in window) requestIdleCallback(() => void start(), { timeout: 4000 }); else void start(); }, 3200);
    const seen = new IntersectionObserver(([e]) => { on = e.isIntersecting; wake(); });
    near.observe(el); seen.observe(el);
    const ro = new ResizeObserver(() => { f?.size(); wake(true); });
    ro.observe(cv);
    const lost = (e: Event) => { e.preventDefault(); dead = true; el.dataset.live = "false"; setLive(false); };
    cv.addEventListener("webglcontextlost", lost);
    return () => { dead = true; cancelAnimationFrame(raf); window.clearTimeout(early); near.disconnect(); seen.disconnect(); ro.disconnect(); cv.removeEventListener("webglcontextlost", lost); };
  }, [lang]);

  const go = useCallback(() => press.current(), []);
  const t = field;
  return (
    <section id="trading" className="field" ref={sec} aria-labelledby="field-h">
      <div className="field-stage">
        <picture><source media="(max-width: 820px)" srcSet="/scene/field-p.webp" /><img className="field-still" src="/scene/field.webp" alt="" loading="lazy" decoding="async" /></picture>
        <canvas ref={canvas} aria-hidden="true" onClick={go} />
        <div className="field-shade" aria-hidden="true" />
        <div className="field-line" data-n="1"><p>{t.line1[lang]}</p><p className="field-sub">{t.sub1[lang]}</p></div>
        <div className="field-line" data-n="2"><p className="field-count"><b ref={count}>{lang === "ru" ? PASSED : PASSED.toLocaleString("en-US")}</b></p><p>{t.line2[lang]}</p><p className="field-sub">{t.sub2[lang]}</p></div>
        <div className="field-cast" aria-hidden="true">
          <div className="field-ghost" ref={lead}><img src="/scene/lead.webp" width={366} height={520} alt="" decoding="async" /><span>{t.lead[lang]}</span></div>
          <div className="field-ghost" ref={you}><img src="/scene/you.webp" width={431} height={520} alt="" decoding="async" /><span>{t.you[lang]}</span></div>
          <p className="field-watch" ref={watch}><b>0</b> {t.s[lang]}</p>
        </div>
        <div className="field-end">
          <h2 id="field-h">{t.h[lang]}</h2>
          <p className="field-lead">{t.p[lang]}</p>
          <p className="field-go">
            {live && <button type="button" className="key key-main" onClick={go} data-cta="field-press">{t.press[lang]}</button>}
            <button type="button" className={`key ${live ? "ghosted" : "key-main"}`} onClick={() => ask(services.find((s) => s.id === "trading")!.ask[lang])} data-cta="want-trading">{t.want[lang]}</button>
          </p>
          <dl className="field-facts">
            {t.facts.map((x) => <div key={x.n.en}><dt>{x.n[lang]}</dt><dd>{x.t[lang]}</dd></div>)}
          </dl>
          <p className="field-true">{t.fair[lang]}</p>
        </div>
      </div>
    </section>
  );
}
