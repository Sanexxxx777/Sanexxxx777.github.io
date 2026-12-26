import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { day as t, caps, slips, stops } from "../data/day";
import { deals, FREE, play, type Rules, type Step } from "../lib/copyDay";
import { useOrder } from "../lib/orderForm";
import { DELAY } from "../lib/keyField";

const LAST = deals.length - 1, REST = 1500;
const TOP = Math.max(...deals.map((d) => d.usd));
/* the area of a keycap follows the money, but a small deal still stays a key one can read */
const size = (usd: number) => (0.72 + 0.28 * Math.sqrt(usd / TOP)).toFixed(3);

/* What the software does in a day, told by keys again: the upper row is the leader, the lower one repeats a second later.
   The rules are live: every change is counted anew by lib/copyDay. */
export function CopyDay() {
  const { lang } = useI18n();
  const { ask } = useOrder();
  const [rules, setRules] = useState<Rules>({ cap: 500, slip: 0.5, stop: 20 });
  /* at = the deal on show; half = the leader has pressed, the copy has not; without motion the whole day is on the table */
  const [at, setAt] = useState(5), [seen, setSeen] = useState(LAST), [half, setHalf] = useState(false);
  const sec = useRef<HTMLElement>(null), timer = useRef(0), mine = useRef(false), on = useRef(false), next = useRef(0);
  const steps = useMemo(() => play(rules), [rules]), free = useMemo(() => play(FREE), []);

  const nf = lang === "ru" ? "ru-RU" : "en-US";
  const usd = (v: number) => `$${new Intl.NumberFormat(nf).format(v)}`;
  const sum = (v: number) => { const a = Math.abs(v) < 0.005 ? 0 : v; return `${a < 0 ? "−" : a > 0 ? "+" : ""}$${new Intl.NumberFormat(nf, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(a))}`; };
  const pct = (v: number) => `${new Intl.NumberFormat(nf).format(v)}${lang === "ru" ? "\u00a0" : ""}%`;
  const fill = (s: string, i: number, x: Step) => s.replace(/\{(\w+)\}/g, (_, k: string) => ({
    coin: deals[i].coin, usd: usd(deals[i].usd), got: usd(x.got), want: usd(x.want), cap: usd(rules.cap), slip: pct(rules.slip), ran: pct(deals[i].slip),
    stop: usd(rules.stop), pnl: sum(x.pnl), sold: x.sold.join(t.and[lang]) } as Record<string, string>)[k] ?? "");
  const said = (i: number) => { const x = steps[i], w = t[x.kind === "stop" ? "stop_s" : x.kind]; return { head: fill(w[0][lang], i, x), why: fill(w[1][lang], i, x) }; };

  const run = useCallback((from: number) => {
    const step = (i: number) => {
      next.current = i;
      if (!on.current) return;
      setAt(i); setSeen(i); setHalf(true);
      timer.current = window.setTimeout(() => {
        setHalf(false); next.current = i + 1;
        if (i < LAST) timer.current = window.setTimeout(() => step(i + 1), REST);
      }, DELAY);
    };
    window.clearTimeout(timer.current); step(from);
  }, []);
  const hold = () => { mine.current = true; window.clearTimeout(timer.current); setHalf(false); setSeen(LAST); };

  useEffect(() => {
    const el = sec.current?.querySelector(".day-board");
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const first = requestAnimationFrame(() => { if (!mine.current) { setAt(0); setSeen(-1); } });
    const io = new IntersectionObserver(([e]) => {
      on.current = e.isIntersecting;
      if (mine.current) return;
      if (!e.isIntersecting) { window.clearTimeout(timer.current); setHalf(false); } else if (next.current <= LAST) run(next.current);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { cancelAnimationFrame(first); io.disconnect(); window.clearTimeout(timer.current); };
  }, [run]);

  /* a new rule answers at once: the day is recounted and the first deal it changed comes forward */
  const set = (r: Rules) => {
    const was = steps, now = play(r), i = now.findIndex((x, k) => x.kind !== was[k].kind || x.got !== was[k].got || x.day !== was[k].day);
    hold(); setRules(r); if (i >= 0) setAt(i);
  };
  const upto = half ? seen - 1 : seen, shown = half ? at - 1 : Math.min(at, upto);
  const ready = shown >= 0 && !half, cur = at;

  const pick = (label: string, id: keyof Rules, list: number[], show: (v: number) => string) => (
    <fieldset className="day-rule">
      <legend>{label}</legend>
      <div className="switch">{list.map((v) => <button key={v} type="button" aria-pressed={rules[id] === v} onClick={() => set({ ...rules, [id]: v })} data-cta={`day-${id}`}>{show(v)}</button>)}</div>
    </fieldset>
  );
  const total = (xs: Step[]) => (upto < 0 ? 0 : xs[upto].day);

  return (
    <section id="day" className="day" ref={sec} aria-labelledby="day-h">
      <div className="day-head"><h2 id="day-h">{t.h[lang]}</h2><p>{t.p[lang]}</p></div>

      <div className="day-board" style={{ "--at": cur } as React.CSSProperties}>
        <p className="day-who" aria-hidden="true"><span>{t.lead[lang]}</span><span>{t.you[lang]}</span></p>
        <ol className="day-row">
          {deals.map((d, i) => {
            const x = steps[i], led = i <= seen, copied = i <= upto, bought = x.got > 0, sold = x.kind === "closed";
            return (
              <li key={d.at}>
                <button type="button" className="day-deal" aria-pressed={cur === i} onClick={() => { hold(); setAt(i); }} data-cta="day-deal"
                  aria-label={`${d.at}. ${fill(t[d.act][lang], i, x)}. ${said(i).head}`}>
                  <span className="day-slot"><span className="day-cap" data-kind={d.act === "close" ? "out" : "in"} data-on={led} style={{ "--s": size(d.usd || TOP / 4) } as React.CSSProperties}><b>{d.coin}</b></span></span>
                  <span className="day-slot"><span className="day-cap mine" data-kind={bought ? "in" : sold ? "out" : "no"} data-on={copied} style={{ "--s": size(bought ? x.got * 50 : TOP / 4) } as React.CSSProperties}><b>{bought || sold ? d.coin : x.kind === "stop" ? t.halt[lang] : "–"}</b></span></span>
                  <span className="day-time">{d.at}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="day-foot">
        <div className="day-msg">
          <h3>{t.msg_h[lang]}</h3>
          <div className="day-card" data-kind={ready ? steps[cur].kind : "wait"} key={`${cur}-${ready}-${steps[cur].kind}`}>
            <p className="day-lead"><span>{deals[cur].at}</span> {fill(t[deals[cur].act][lang], cur, steps[cur])}</p>
            {ready ? <><p className="day-say">{said(cur).head}</p><p className="day-why">{said(cur).why}</p></> : <p className="typing" aria-hidden="true"><i /><i /><i /></p>}
          </div>
        </div>

        <div className="day-rules" role="group" aria-label={t.rules_h[lang]}>
          <h3>{t.rules_h[lang]}</h3>
          {pick(t.cap[lang], "cap", caps, usd)}
          {pick(t.slip[lang], "slip", slips, pct)}
          {pick(t.stop[lang], "stop", stops, usd)}
        </div>

        <div className="day-sum">
          <h3>{t.sum_h[lang]}</h3>
          <dl>
            <div><dt>{t.with[lang]}</dt><dd data-you="true">{sum(total(steps))}</dd></div>
            <div><dt>{t.without[lang]}</dt><dd>{sum(total(free))}</dd></div>
          </dl>
          <p className="day-go">
            <button type="button" className="key key-main" onClick={() => ask(fill(t.ask[lang], 0, steps[0]))} data-cta="want-day">{t.want[lang]}</button>
            <button type="button" className="day-again" onClick={() => { mine.current = false; on.current = true; if (matchMedia("(prefers-reduced-motion: reduce)").matches) { hold(); setAt(0); } else run(0); }} data-cta="day-again">{t.again[lang]}</button>
          </p>
        </div>
      </div>
      <ul className="day-yours">{t.yours.map((x) => <li key={x.en}>{x[lang]}</li>)}</ul>
      <p className="day-fair">{t.fair[lang]}</p>
    </section>
  );
}
