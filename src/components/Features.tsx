import { useRef } from "react";
import { useI18n } from "../i18n/I18nContext";
import { features, home, type Feature } from "../data/home";
import { SiteList } from "./SiteList";
import { services } from "../data/services";
import { subsystems } from "../data/flagship";
import { formalItems } from "../data/formalMath";
import { useView, Two } from "../lib/view";
import { useHashOpen } from "../lib/useHashOpen";
import { useOrder } from "../lib/orderForm";
import { Art } from "./Art";
import { ViewSwitch } from "./ViewSwitch";

function Subsystems() {
  const { lang } = useI18n();
  const ref = useRef<HTMLDetailsElement>(null);
  useHashOpen(ref);
  return (
    <details className="more" data-cta="work-subsystems" ref={ref}>
      <summary>{lang === "ru" ? "Из чего состоит" : "What it is made of"}</summary>
      <dl>
        {subsystems.map((s) => (
          <div key={s.code} id={`sub-${s.code}`}><dt>{s.title[lang]}</dt><dd>{s.desc[lang]}</dd></div>
        ))}
      </dl>
    </details>
  );
}

function MathList() {
  const { lang, t } = useI18n();
  const ref = useRef<HTMLDetailsElement>(null);
  useHashOpen(ref);
  return (
    <details className="more" data-cta="work-math-list" ref={ref}>
      <summary>{lang === "ru" ? "Что именно приняли" : "What exactly was merged"}</summary>
      <dl>
        {formalItems.map((m) => (
          <MathItem key={m.code} id={`math-${m.code}`} title={m.title[lang]} desc={m.desc[lang]} link={m.link}
            extra={m.extra && { href: m.extra.href, text: t[m.extra.label] }} />
        ))}
      </dl>
    </details>
  );
}
function MathItem({ id, title, desc, link, extra }: { id: string; title: string; desc: string; link?: string; extra?: { href: string; text: string } }) {
  return (
    <div id={id}>
      <dt>{link ? <a href={link} target="_blank" rel="noopener noreferrer">{title}</a> : title}</dt>
      <dd>{desc} {extra && <a href={extra.href} target="_blank" rel="noopener noreferrer">{extra.text}</a>}</dd>
    </div>
  );
}

/* What the site does, in one button: while it is held, the field goes under water. */
function HoldToFlood() {
  const { lang } = useI18n();
  const ref = useRef<HTMLButtonElement>(null);
  const set = (on: boolean) => { const c = ref.current?.closest<HTMLElement>(".cell"); if (c) c.dataset.sink = String(on); };
  const isPress = (e: React.KeyboardEvent) => e.key === " " || e.key === "Enter";
  return (
    <button ref={ref} type="button" className="key hold" data-cta="flood-hold"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); set(true); }}
      onPointerUp={() => set(false)} onPointerCancel={() => set(false)} onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => { if (isPress(e)) set(true); }} onKeyUp={(e) => { if (isPress(e)) set(false); }} onBlur={() => set(false)}>
      {lang === "ru" ? "Держите и смотрите" : "Hold and watch"}
    </button>
  );
}

function Cell({ f }: { f: Feature }) {
  const { lang } = useI18n();
  const { view } = useView();
  const { ask } = useOrder();
  const want = services.find((s) => s.id === f.want);
  const blank = f.link?.blank ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <article className={`cell ${f.wide ? "wide" : ""}`} data-tone={f.tone} id={f.id}>
      <div className="cell-text">
        <p className="cell-what">{f.what[lang]}</p>
        <h3>{f.title[lang]}</h3>
        {f.plain.en && <Two className="cell-desc" plain={f.plain[lang]} eng={f.eng[lang]} />}
        {f.quote && (
          <figure className="said"><blockquote>{f.quote[lang]}</blockquote><figcaption>{f.by?.[lang]}</figcaption></figure>
        )}
        {(f.link || f.code || want) && (
          <p className="cell-links">
            {f.link && <a className="key" href={f.link.href[lang]} {...blank} data-cta={f.link.cta}>{f.link.text[lang]}</a>}
            {want && <button type="button" className={`key ${f.link ? "ghosted" : ""}`} onClick={() => ask(want.ask[lang])} data-cta={`want-${f.id}`}>{home.want[lang]}</button>}
            {f.art === "flood" && <HoldToFlood />}
            {f.code && view === "eng" && <a className="plainlink" href={f.code} target="_blank" rel="noopener noreferrer" data-cta={`${f.link?.cta}-code`}>{lang === "ru" ? "Код на GitHub" : "Code on GitHub"}</a>}
            {f.story && <a className="plainlink" href={f.story[lang]} data-cta={`${f.link?.cta}-story`}>{lang === "ru" ? "Как я его сделал" : "How I built it"}</a>}
          </p>
        )}
        {f.id === "flagship-trading" && <Subsystems />}
        {f.id === "math" && <MathList />}
      </div>
      <Art f={f} />
      {f.art === "flood" && (
        <svg className="water" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30Q75 0 150 30T300 30T450 30T600 30T750 30T900 30T1050 30T1200 30V60H0Z" /></svg>
      )}
    </article>
  );
}

export function Features() {
  const { lang } = useI18n();
  const { ask } = useOrder();
  return (
    <section id="works" className="works">
      <div className="works-head">
        <h2>{home.works_h[lang]}</h2>
        <p>{home.works_p[lang]}</p>
      </div>
      <div className="works-bar">
        <ViewSwitch />
        <button type="button" className="key key-main" onClick={() => ask("")} data-cta="sticky-hire">{home.discuss[lang]}</button>
      </div>
      <div className="quilt">{features.map((f) => f.art === "sites" ? <SiteList f={f} key={f.id} /> : <Cell f={f} key={f.id} />)}</div>
    </section>
  );
}
