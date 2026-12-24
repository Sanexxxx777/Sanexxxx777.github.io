import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { useView } from "../lib/view";
import type { Feature } from "../data/home";

/* true once the element has been seen: starts the one-time entrance of a picture */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/* six keycaps with the wrong letters turn over into the word that was meant */
function Keys() {
  const { lang } = useI18n();
  const [ref, seen] = useSeen<HTMLButtonElement>();
  const [run, setRun] = useState(0);
  const pair = lang === "ru" ? ["ghbdtn", "привет"] : ["руддщ", "hello"];
  return (
    <button ref={ref} type="button" className="art keys" data-seen={seen} onClick={() => setRun((r) => r + 1)}
      aria-label={lang === "ru" ? "ghbdtn превращается в привет. Нажмите, чтобы повторить" : "руддщ turns into hello. Press to replay"} data-cta="work-qwerty-keys">
      <span className="keys-row" key={run} aria-hidden="true">
        {[...pair[1]].map((c, i) => (
          <span className="cap" key={i} style={{ "--i": i } as React.CSSProperties}><i>{[...pair[0]][i]}</i><b>{c}</b></span>
        ))}
      </span>
    </button>
  );
}

/* Order submit time before and after, both ranges on one 0-600 ms scale (flagship.ts, March 2026) */
function Speed() {
  const { lang } = useI18n();
  const [ref, seen] = useSeen<HTMLDivElement>();
  const ru = lang === "ru";
  const rows = [
    { k: ru ? "Было" : "Before", from: 290, to: 596, cls: "was" },
    { k: ru ? "Стало" : "After", from: 18, to: 41, cls: "now" },
  ];
  return (
    <div ref={ref} className="art speed" data-seen={seen}>
      <p className="speed-h">{ru ? "Сколько идёт заявка до биржи, миллисекунды" : "Time for an order to reach the exchange, milliseconds"}</p>
      {rows.map((r) => (
        <div className={`speed-row ${r.cls}`} key={r.cls}>
          <span className="speed-k">{r.k}</span>
          <span className="speed-track"><i style={{ left: `${r.from / 6}%`, width: `${(r.to - r.from) / 6}%` }} />
            <span className="speed-v" style={r.cls === "now" ? { left: `${r.to / 6 + 2}%` } : { right: `${102 - r.from / 6}%` }}>{r.from}–{r.to}</span></span>
        </div>
      ))}
      <p className="speed-src">{ru ? "Собственные замеры на своих серверах, март 2026" : "My own measurements on my own servers, March 2026"}</p>
    </div>
  );
}

/* Erdos 1084, one dimension: the statement as a picture and as the Lean line that is in the repository */
function MathArt() {
  const { lang } = useI18n();
  const { view } = useView();
  const [n, setN] = useState(5);
  const ru = lang === "ru";
  const W = 460, step = Math.min(84, (W - 40) / (n - 1)), x0 = (W - step * (n - 1)) / 2;
  if (view === "eng") {
    return (
      <div className="art math">
        <pre className="lean" tabIndex={0}><code>{`/-- It is easy to check that $f_1(n) = n - 1$. -/
theorem erdos_1084.variants.upper_d1 :
    f 1 n = n - 1`}</code></pre>
        <a className="math-src" href="https://github.com/google-deepmind/formal-conjectures/pull/4245" target="_blank" rel="noopener noreferrer" data-cta="work-link-pr4245">formal-conjectures, PR 4245</a>
      </div>
    );
  }
  return (
    <div className="art math">
      <svg viewBox={`0 0 ${W} 120`} role="img" aria-label={ru ? `${n} точек на прямой, ${n - 1} пар на расстоянии 1` : `${n} points on a line, ${n - 1} pairs at distance 1`}>
        {Array.from({ length: n - 1 }, (_, i) => (
          <path key={i} d={`M${x0 + i * step} 78 q${step / 2} ${-Math.min(60, step * 0.8)} ${step} 0`} />
        ))}
        {Array.from({ length: n }, (_, i) => <circle key={i} cx={x0 + i * step} cy={78} r={9} />)}
      </svg>
      <div className="math-ctl">
        <button type="button" className="key" onClick={() => setN((v) => Math.max(2, v - 1))} disabled={n === 2} aria-label={ru ? "Меньше точек" : "Fewer points"}>−</button>
        <span aria-live="polite">{ru ? <>Точек <b>{n}</b>, пар <b>{n - 1}</b></> : <>Points <b>{n}</b>, pairs <b>{n - 1}</b></>}</span>
        <button type="button" className="key" onClick={() => setN((v) => Math.min(12, v + 1))} disabled={n === 12} aria-label={ru ? "Больше точек" : "More points"}>+</button>
      </div>
    </div>
  );
}

/* the clip is not requested until the reader comes near, and plays only while it is on screen; under reduced motion it stays a still picture with controls */
function FloodArt() {
  const { t, lang } = useI18n();
  const file = lang === "ru" ? "/flood/flood-ru" : "/flood/flood";     // the page in the clip speaks the reader's language
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.preload = "metadata"; near.disconnect(); } }, { rootMargin: "900px" });
    near.observe(v);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v.controls = true; return () => near.disconnect(); }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => { near.disconnect(); io.disconnect(); };
  }, [file]);
  return (
    <div className="art flood-art">
      <video ref={ref} key={file} muted loop playsInline preload="none" aria-label={t.flood_alt}>
        <source src={`${file}.webm`} type="video/webm" /><source src={`${file}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}

/* one request from the first message to the card the manager opens; the client is invented and the caption says so */
function ChatArt() {
  const { lang } = useI18n();
  const [ref, seen] = useSeen<HTMLDivElement>();
  const ru = lang === "ru";
  const talk = ru
    ? ["Хочу к морю в феврале", "Сколько вас и на сколько дней?", "Двое, на 10. Бюджет 200 тысяч", "Передал менеджеру. Напишет утром."]
    : ["Somewhere warm in February", "How many people, how many days?", "Two of us, 10 days, around $2,000", "Passed to a manager. They write in the morning."];
  const card = ru
    ? [["Клиент", "Марина"], ["Куда", "к морю"], ["Когда", "февраль, 10 дней"], ["Кто", "2 человека"], ["Бюджет", "200 000 ₽"]]
    : [["Client", "Marina"], ["Where", "somewhere warm"], ["When", "February, 10 days"], ["Who", "2 people"], ["Budget", "$2,000"]];
  return (
    <div ref={ref} className="art chat-art" data-seen={seen}>
      <div className="talk">
        <p className="talk-time">23:48</p>
        {talk.map((m, i) => <p key={m} className={`bub ${i % 2 ? "it" : "me"}`} style={{ "--i": i } as React.CSSProperties}>{m}</p>)}
      </div>
      <img className="talk-ghost" src="/scene/keys/2.webp" width={840} height={1029} alt="" loading="lazy" decoding="async" />
      <dl className="crm">
        <div className="crm-h"><dt>{ru ? "Новая заявка" : "New request"}</dt><dd>amoCRM</dd></div>
        {card.map(([k, v], i) => <div key={k} style={{ "--i": i } as React.CSSProperties}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <p className="talk-src">{ru ? "Так выглядит путь заявки. Клиент выдуман." : "The path of one request. The client is invented."}</p>
    </div>
  );
}

export function Art({ f }: { f: Feature }) {
  const { lang } = useI18n();
  if (f.art === "chat") return <ChatArt />;
  if (f.art === "keys") return <Keys />;
  if (f.art === "speed") return <Speed />;
  if (f.art === "math") return <MathArt />;
  if (f.art === "flood") return <FloodArt />;
  return <div className={`art ${f.art}`}><img src={f.img} alt={f.alt?.[lang] ?? ""} loading="lazy" decoding="async" /></div>;
}
