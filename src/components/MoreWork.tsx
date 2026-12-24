import { useMemo, useRef } from "react";
import { useI18n } from "../i18n/I18nContext";
import { FEATURED, home } from "../data/home";
import { plain } from "../data/plain";
import { projects } from "../data/projects";
import { apps } from "../data/apps";
import { websites } from "../data/websites";
import type { Bi } from "../data/types";
import { useCollapse, type CollapseGroup } from "../lib/useCollapse";
import { useHashOpen } from "../lib/useHashOpen";
import { Two } from "../lib/view";

type Row = { dom: string; id: string; name: Bi; desc: Bi; tags: string[]; year: string; href?: string };
type Group = "client" | "own" | "sites" | "closed";

const rows: Record<Group, Row[]> = { client: [], own: [], sites: [], closed: [] };
for (const p of [...projects, ...apps]) {
  if (FEATURED.has(p.id)) continue;
  const g: Group = p.status === "closed" ? "closed" : p.status === "client" ? "client" : "own";
  rows[g].push({ dom: `work-${p.id}`, id: p.id, name: { ru: p.title, en: p.title }, desc: p.desc, tags: p.tags, year: p.year, href: p.link });
}
for (const w of websites) {
  if (FEATURED.has(w.id)) continue;
  const g: Group = w.pending ? "closed" : w.kind.en === "client site" || w.kind.en === "support" ? "client" : "sites";
  rows[g].push({ dom: `site-${w.id}`, id: w.id, name: w.name, desc: w.desc, tags: w.tags, year: w.year, href: w.href });
}
const ORDER: Group[] = ["client", "own", "sites", "closed"];
const LIMIT: Record<Group, number> = { client: 5, own: 5, sites: 2, closed: 0 };
const limitFor = (g: string) => LIMIT[g as Group];

function Item({ r }: { r: Row }) {
  const { lang } = useI18n();
  const ref = useRef<HTMLDetailsElement>(null);
  useHashOpen(ref);
  return (
    <details className="row" id={r.dom} ref={ref}>
      <summary>
        <span className="row-name">{r.name[lang]}</span>
        <Two className="row-line" plain={plain[r.id][lang]} eng={r.tags.join(", ")} />
        <span className="row-year">{r.year}</span>
      </summary>
      <div className="row-body">
        <p>{r.desc[lang]}</p>
        {r.href && (
          <a className="plainlink" href={r.href} target="_blank" rel="noopener noreferrer" data-cta={`work-link-${r.id}`}>
            {r.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </a>
        )}
      </div>
    </details>
  );
}

export function MoreWork() {
  const { lang } = useI18n();
  const groups = useMemo<CollapseGroup[]>(() => ORDER.map((g) => ({ key: g, ids: rows[g].map((r) => r.dom) })), []);
  const { isOpen, toggle } = useCollapse(groups, limitFor, "");
  return (
    <section id="more" className="band more-work">
      <h2>{home.more_h[lang]}</h2>
      {ORDER.map((g) => (
        <div className="group" key={g}>
          <h3>{home.more_groups[g][lang]}</h3>
          <div className="rows">
            {rows[g].map((r, i) => <div key={r.dom} hidden={i >= LIMIT[g] && !isOpen(g)}><Item r={r} /></div>)}
            {rows[g].length > LIMIT[g] && (
              <button type="button" className="key rows-toggle" aria-expanded={isOpen(g)} onClick={() => toggle(g)} data-cta={`works-more-${g}`}>
                {isOpen(g) ? home.less[lang] : lang === "ru" ? `${LIMIT[g] ? home.all.ru : "Показать"} ${rows[g].length - LIMIT[g]}` : `${home.all.en} ${rows[g].length - LIMIT[g]}${LIMIT[g] ? " more" : ""}`}
              </button>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
