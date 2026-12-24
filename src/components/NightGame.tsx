import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { home } from "../data/home";
import { liveSystems } from "../data/live";
import { useOrder } from "../lib/orderForm";

/* The visitor writes to a sleeping cafe owner and sees what the software does with it. Nothing is sent anywhere.
   `fly` throws a letter from the pressed key onto the conveyor in the picture. */
const REAL = ["trading", "content-factory", "site-check"];
type Stage = "night" | "morning";

export function NightGame({ onStage, fly }: { onStage: (s: Stage) => void; fly: (from: HTMLElement) => void }) {
  const { lang } = useI18n();
  const { ask } = useOrder();
  const [asked, setAsked] = useState<number[]>([]);
  const [said, setSaid] = useState(0);            // how many of the asked ones are answered
  const [stage, setStage] = useState<Stage>("night");
  const [clock, setClock] = useState(134);        // minutes since midnight, 02:14
  const timer = useRef(0);
  const spin = useRef(0);
  const title = useRef<HTMLHeadingElement>(null);
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => () => { window.clearTimeout(timer.current); cancelAnimationFrame(spin.current); }, []);

  const morning = () => {
    window.clearTimeout(timer.current);
    setStage("morning"); onStage("morning");
    window.setTimeout(() => title.current?.focus({ preventScroll: true }), 0);
    if (calm()) { setClock(480); return; }
    const t0 = performance.now(), from = clock;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1500);
      setClock(Math.round(from + (480 - from) * k * k * (3 - 2 * k)));
      if (k < 1) spin.current = requestAnimationFrame(step);
    };
    spin.current = requestAnimationFrame(step);
  };
  const press = (i: number, el: HTMLElement) => {
    if (said < asked.length) return;              // the software is still typing
    fly(el);
    const n = asked.length + 1;
    setAsked([...asked, i]); setClock((c) => c + 7 + i * 4);
    timer.current = window.setTimeout(() => setSaid(n), calm() ? 0 : 1150);
  };
  const again = () => { cancelAnimationFrame(spin.current); setStage("night"); onStage("night"); setAsked([]); setSaid(0); setClock(134); };

  const time = `${String(Math.floor(clock / 60)).padStart(2, "0")}:${String(clock % 60).padStart(2, "0")}`;
  const last = asked.at(-1), left = home.night_qa.map((_, i) => i).filter((i) => !asked.includes(i));

  return (
    <div className="shift-end" data-stage={stage} data-talk={asked.length > 0}>
      <p className="shift-clock" aria-hidden="true">{time}</p>
      <h2 id="night-h" ref={title} tabIndex={-1}>{stage === "night" ? home.night_h[lang] : home.night_up[lang]}</h2>

      {stage === "night" ? (
        <>
          <p className="shift-lead">{home.night_p[lang]}</p>
          <div className="chat" aria-live="polite">
            {last !== undefined && (
              <div key={last}>
                <p className="bub me">{home.night_qa[last].q[lang]}</p>
                {said === asked.length ? <p className="bub it">{home.night_qa[last].a[lang]}</p> : <p className="bub it typing" aria-label={lang === "ru" ? "печатает" : "typing"}><i /><i /><i /></p>}
              </div>
            )}
          </div>
          <div className="shift-keys" role="group" aria-label={home.night_keys[lang]}>
            {left.map((i) => <button key={i} type="button" className="key" aria-disabled={said < asked.length} onClick={(e) => press(i, e.currentTarget)} data-cta={`night-ask-${i + 1}`}>{home.night_qa[i].q[lang]}</button>)}
            {said > 0 && <button type="button" className={`key ${left.length ? "" : "key-main"}`} onClick={morning} data-cta="night-morning">{home.night_wait[lang]}</button>}
          </div>
        </>
      ) : (
        <>
          <div className="notice">
            <b>{home.night_new[lang]}</b>
            <ul>{asked.map((i) => <li key={i} data-ask={i === 2}>{home.night_qa[i].m[lang]}</li>)}</ul>
          </div>
          <div className="shift-keys">
            <button type="button" className="key key-main" onClick={() => ask(home.night_ask[lang])} data-cta="night-want">{home.night_want[lang]}</button>
            <button type="button" className="key" onClick={again} data-cta="night-again">{home.night_again[lang]}</button>
          </div>
        </>
      )}
      <p className="shift-real">{home.night_fake[lang]} {home.night_real[lang]}{" "}
        {liveSystems.filter((s) => REAL.includes(s.id)).map((s, i, a) => (
          <span key={s.id}>{i > 0 && (i === a.length - 1 ? (lang === "ru" ? " и " : " and ") : ", ")}<a href={s.anchor}>{REAL_NAME[s.id][lang]}</a></span>
        ))}.
      </p>
    </div>
  );
}
const REAL_NAME: Record<string, { ru: string; en: string }> = {
  trading: { ru: "торговая система", en: "a trading system" },
  "content-factory": { ru: "контент-завод", en: "a content factory" },
  "site-check": { ru: "проверка сайтов", en: "a site checker" },
};
