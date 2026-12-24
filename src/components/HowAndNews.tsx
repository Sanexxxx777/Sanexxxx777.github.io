import { useI18n } from "../i18n/I18nContext";
import { home } from "../data/home";
import { principles } from "../data/principles";
import { releases } from "../data/releases";

/* four fresh lines, only the latest of the DeepMind ones: several of them come in one month */
const dm = releases.filter((r) => /DeepMind/.test(r.title.en));
const fresh = releases.filter((r) => !dm.includes(r) || r === dm[0]).slice(0, 4);
const rest = releases.filter((r) => !fresh.includes(r));
export function HowAndNews() {
  const { lang } = useI18n();
  const line = (r: (typeof releases)[number], i: number) => (
    <li key={i}>
      <details><summary><span>{r.title[lang]}</span><time>{r.when[lang]}</time></summary><p>{r.body[lang]}</p></details>
    </li>
  );
  return (
    <div className="band duo">
      <section id="method">
        <h2>{home.how_h[lang]}</h2>
        <ol className="how">{principles.map((p) => <li key={p.num}><h3>{p.h[lang]}</h3><p>{p.p[lang]}</p></li>)}</ol>
      </section>
      <section id="releases">
        <h2>{home.news_h[lang]}</h2>
        <ul className="news">{fresh.map(line)}</ul>
        <details className="news-all" data-cta="releases-all"><summary>{home.news_all[lang]}</summary><ul className="news">{rest.map(line)}</ul></details>
      </section>
    </div>
  );
}
