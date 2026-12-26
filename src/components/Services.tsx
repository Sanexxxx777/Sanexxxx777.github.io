import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useI18n } from "../i18n/I18nContext";
import { hireHref } from "../i18n/dict";
import { home } from "../data/home";
import { servicePage, services, type Service } from "../data/services";
import { useOrder } from "../lib/orderForm";
import { smoothBehavior } from "../lib/scroll";

/* The keyboard of services: eight keycaps and a space bar with a tiny scene on each. A key says what it is and what it costs (the trading one invites to talk instead),
   pressing it turns it into a big one with the details next to it, the rest stay under it as a row.
   The loops were made from the stills, so they lie exactly on them; the mask keeps their background out. */
const pic = (s: Service, small = false) => `/scene/keys/${s.n}${small ? "-s" : ""}.webp`;

function KeyPic({ s, big = false, live = true }: { s: Service; big?: boolean; live?: boolean }) {
  const { lang } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    const save = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || save || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = 0;
    const on = () => { v.dataset.on = "true"; };
    v.addEventListener("playing", on);
    const io = new IntersectionObserver(([e]) => {
      window.clearTimeout(t);
      if (!e.isIntersecting) { v.pause(); return; }
      /* a fast scroll past the keyboard downloads nothing */
      t = window.setTimeout(() => { if (!v.src) v.src = `/scene/keys/key${s.n}.mp4`; v.play().catch(() => {}); }, v.src || big ? 0 : 350 + s.n * 60);
    }, { threshold: 0.5 });
    io.observe(v);
    return () => { window.clearTimeout(t); io.disconnect(); v.removeEventListener("playing", on); };
  }, [s.n, big]);
  return (
    <span className="skey-pic" data-wide={!!s.wide} style={{ viewTransitionName: `svc-${s.id}` } as React.CSSProperties}>
      <img src={pic(s, !big)} srcSet={big ? undefined : s.wide ? `${pic(s, true)} 860w, ${pic(s)} 1680w` : `${pic(s, true)} 480w, ${pic(s)} 840w`} sizes={big ? undefined : s.wide ? (live ? "(max-width: 820px) 92vw, 60vw" : "240px") : live ? "(max-width: 820px) 44vw, 22vw" : "110px"}
        width={s.wide ? 1680 : 840} height={s.wide ? 577 : 1029} alt="" loading={big ? "eager" : "lazy"} decoding={big ? "sync" : "async"} style={big ? { backgroundImage: `url(${pic(s, true)})` } : undefined} />
      {live && <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" style={{ "--m": `url(/scene/keys/${s.n}-m.webp)` } as React.CSSProperties} />}
      <b className="skey-word" data-long={s.key[lang].length > 7}>{s.key[lang]}</b>
    </span>
  );
}

export function Services() {
  const { lang } = useI18n();
  const { ask } = useOrder();
  const [open, setOpen] = useState<string | null>(null);
  const [drop, setDrop] = useState<"" | "wait" | "in">("");
  const sec = useRef<HTMLElement>(null);
  const cur = services.find((s) => s.id === open);
  const price = (s: Service) => (s.talk ? home.talk_when[lang] : lang === "ru" && s.rub ? <>{home.from.ru} <b>{s.rub}</b></> : s.price ? <>{home.from[lang]} <b>${s.price}</b></> : home.by_task[lang]);

  const show = useCallback((id: string | null, from?: string) => {
    const swap = () => {
      flushSync(() => { setDrop(""); setOpen(id); });
      const box = sec.current;
      if (!box) return;
      const view = box.querySelector(id ? ".svc-one" : ".svc-grid"), rect = view?.getBoundingClientRect(), low = (box.querySelector(".svc-row") ?? view)?.getBoundingClientRect().bottom ?? 0;
      if (view && rect && (rect.top < 0 || low > innerHeight)) (id ? view : box).scrollIntoView({ behavior: "instant", block: "start" });
      box.querySelector<HTMLElement>(id ? "#svc-title" : `#service-${from}`)?.focus({ preventScroll: true });
    };
    const d = document as Document & { startViewTransition?: (f: () => void) => { finished: Promise<void> } };
    if (d.startViewTransition && smoothBehavior() === "smooth") {
      document.documentElement.dataset.vt = "svc";
      d.startViewTransition(swap).finished.finally(() => { delete document.documentElement.dataset.vt; });
    } else swap();
  }, []);

  /* the keys fall into place once, when the reader gets here */
  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const want = services.find((s) => location.hash === `#service-${s.id}`);
    if (want) {
      show(want.id);
      /* the browser may still be gliding to the small key of that name: once it is quiet, land on the open one */
      const land = () => {
        const one = el.querySelector(".svc-one"), top = one?.getBoundingClientRect().top ?? 0;
        if (one && (top < -40 || top > innerHeight / 2)) one.scrollIntoView({ behavior: "instant", block: "start" });
      };
      const stop = () => timers.forEach(clearTimeout), timers = [60, 300, 700].map((ms) => window.setTimeout(land, ms));
      const own = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
      own.forEach((n) => window.addEventListener(n, stop, { once: true, passive: true }));
      return () => { stop(); own.forEach((n) => window.removeEventListener(n, stop)); };
    }
    if (smoothBehavior() !== "smooth" || el.getBoundingClientRect().top < innerHeight) return;
    const first = requestAnimationFrame(() => setDrop("wait"));
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDrop("in"); io.disconnect(); } }, { rootMargin: "0px 0px -22% 0px" });
    io.observe(el);
    return () => { cancelAnimationFrame(first); io.disconnect(); };
  }, [show]);

  return (
    <section id="services" className="svc" ref={sec} aria-labelledby="svc-h" data-open={!!cur} data-drop={drop}
      onKeyDown={(e) => { if (e.key === "Escape" && open) show(null, open); }}>
      <div className="svc-head">
        <h2 id="svc-h">{home.services_h[lang]}</h2>
        <p>{home.services_p[lang]}</p>
      </div>

      {cur ? (
        <>
          <div className="svc-one" data-wide={!!cur.wide} key={cur.id} id={`service-${cur.id}`}>
            <div className="svc-big"><KeyPic s={cur} big /></div>
            <div className="svc-text">
              <h3 id="svc-title" tabIndex={-1}>{cur.title[lang]}</h3>
              <p className="svc-lead">{cur.text[lang]}</p>
              <ul>{cur.get.map((g) => <li key={g.en}>{g[lang]}</li>)}</ul>
              <p className="svc-proof">{cur.proof.text[lang]}{" "}
                {cur.proof.links.map((l, i) => (
                  <span key={l.text.en}>{i > 0 && ", "}<a href={l.href[lang]} {...(l.blank ? { target: "_blank", rel: "noopener noreferrer" } : {})} data-cta={`service-proof-${cur.id}`}>{l.text[lang]}</a></span>
                ))}
              </p>
              <div className="svc-buy">
                <p className="svc-price">{price(cur)}</p>
                <button type="button" className="key key-main" onClick={() => ask(cur.ask[lang])} data-cta={`service-want-${cur.id}`}>{(cur.talk ? home.talk : home.want)[lang]}</button>
              </div>
              {cur.note && <p className="svc-note">{cur.note[lang]}</p>}
              {cur.page && <p className="svc-more"><a href={servicePage(cur.page, lang)} data-cta={`service-page-${cur.id}`}>{(cur.talk ? home.more_talk : home.more_page)[lang]}</a></p>}
            </div>
          </div>
          <div className="svc-row" data-wide={!!cur.wide} role="group" aria-label={home.other_keys[lang]}>
            {services.filter((s) => s !== cur).map((s) => (
              <button key={s.id} id={`service-${s.id}`} type="button" className="skey" data-wide={!!s.wide} onClick={() => show(s.id)} data-cta={`service-${s.id}`}><KeyPic s={s} live={false} /></button>
            ))}
            <button type="button" className="key svc-all" onClick={() => show(null, cur.id)} data-cta="service-all">{home.all_keys[lang]}</button>
          </div>
        </>
      ) : (
        <ul className="svc-grid">
          {services.map((s, i) => (
            <li key={s.id} data-wide={!!s.wide} style={{ "--i": i } as React.CSSProperties}>
              <button id={`service-${s.id}`} type="button" className="skey" onClick={() => show(s.id)} onPointerEnter={() => { new Image().src = pic(s); }} data-cta={`service-${s.id}`}>
                <KeyPic s={s} />
                {!s.talk && <span className="skey-say"><span className="skey-line">{s.line[lang]}</span>
                <span className="skey-price">{price(s)}</span></span>}
              </button>
              {s.talk && <div className="skey-say">
                <p className="skey-line">{s.line[lang]}</p>
                <p className="skey-talk"><button type="button" className="key key-main" onClick={() => ask(s.ask[lang])} data-cta={`service-talk-${s.id}`}>{home.talk[lang]}</button><span>{home.talk_when[lang]}</span></p>
              </div>}
            </li>
          ))}
        </ul>
      )}

      <div className="svc-foot">
        {lang === "ru" && <p>{home.free_t.ru} <a href="/check/" data-cta="service-check">{home.free_l.ru}</a></p>}
        <a href={`${hireHref(lang)}#packages`} data-cta="service-packs">{home.packs[lang]}</a>
      </div>
    </section>
  );
}
