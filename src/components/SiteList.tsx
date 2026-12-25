import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { home, sites, type Feature } from "../data/home";
import { services } from "../data/services";
import { Two } from "../lib/view";
import { useOrder } from "../lib/orderForm";

/* All websites in one work. A pointer on a name brings its page forward; on a phone every row carries its own picture. */
export function SiteList({ f }: { f: Feature }) {
  const { lang } = useI18n();
  const { ask } = useOrder();
  const [on, setOn] = useState(0);
  const want = services.find((s) => s.id === f.want);
  return (
    <article className="cell wide sites" data-tone={f.tone} id={f.id}>
      {/* old outside links */}
      <span id="websites" className="anchor" /><span id="quotes" className="anchor" />
      <div className="cell-text">
        <p className="cell-what">{f.what[lang]}</p>
        <h3>{f.title[lang]}</h3>
        <ul className="sites-list">
          {sites.map((s, i) => (
            <li key={s.id} id={`site-${s.id}`} data-on={i === on} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }} onFocus={() => setOn(i)}>
              <img className="sites-thumb" src={s.img} alt="" loading="lazy" decoding="async" />
              <div>
                <h4><a href={s.href} target="_blank" rel="noopener noreferrer" data-cta={`site-${s.id}`} aria-label={`${s.name[lang]}, ${s.host}`}>{s.name[lang]}</a></h4>
                <Two className="sites-line" plain={s.plain[lang]} eng={s.eng[lang]} />
                {s.quote && <figure className="sites-said"><blockquote>{s.quote[lang]}</blockquote><figcaption>{s.by?.[lang]}</figcaption></figure>}
              </div>
            </li>
          ))}
        </ul>
        {want && <p className="cell-links"><button type="button" className="key" onClick={() => ask(want.ask[lang])} data-cta="want-sites">{home.want[lang]}</button></p>}
      </div>
      <div className="art sites-view" aria-hidden="true">
        <p className="sites-bar"><i /><i /><i /><span>{sites[on].host}</span></p>
        <div className="sites-stack">{sites.map((s, i) => <img key={s.id} src={s.img} data-on={i === on} data-past={i < on} alt="" loading="lazy" decoding="async" />)}</div>
      </div>
    </article>
  );
}
