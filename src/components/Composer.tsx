import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { home } from "../data/home";
import { fixWord } from "../lib/layoutFix";
import { contactOk, newKey, normContact, sendOrder } from "../lib/order";
import type { SceneApi } from "./Scene";
import { HeroGhost, type GhostApi } from "./HeroGhost";

type Fix = { from: string; to: string; at: number };
type Msg = { text: string; ok?: boolean };

export function Composer({ scene }: { scene: React.RefObject<SceneApi | null> }) {
  const { t, lang } = useI18n();
  const [task, setTask] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [fix, setFix] = useState<Fix | null>(null);
  const [msg, setMsg] = useState<Msg | null>(null);
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const ghost = useRef<GhostApi | null>(null);
  const key = useRef("");
  const keep = useRef(new Set<string>());     // words the visitor took back: never fix them again
  const follow = useRef(false);
  const caret = useRef<number | null>(null);
  const h = <K extends keyof typeof home>(k: K) => (home[k] as { ru: string; en: string })[lang];

  /* the field grows with the text, the caret stays where the fix left it */
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
    if (caret.current !== null) { el.setSelectionRange(caret.current, caret.current); caret.current = null; }
  }, [task]);

  const watch = (el: HTMLTextAreaElement) => {
    const line = el.value.slice(0, el.selectionStart).split("\n").pop()!.length;
    const perLine = Math.max(20, el.clientWidth / 11);
    ghost.current?.look(-1.2 + ((line % perLine) / perLine) * 1.5, 0.9);
  };

  const onTask = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const el = e.target, v = el.value, pos = el.selectionStart;
    const ev = e.nativeEvent as InputEvent;
    key.current = ""; setMsg(null); watch(el);
    /* a typed letter leaves the field as a keycap and lands in the scene */
    const ch = v.length === task.length + 1 ? v[pos - 1] : "";
    if (/[\p{L}\p{N}]/u.test(ch ?? "")) {
      const r = el.getBoundingClientRect(), n = v.slice(0, pos).split("\n").pop()!.length, per = Math.max(20, el.clientWidth / 11);
      scene.current?.drop(ch, r.left + ((n % per) / per) * r.width, r.top + 10);
    }
    /* a finished word: the visitor has just typed a space or Enter after it */
    if (!ev.isComposing && ev.inputType !== "deleteContentBackward" && /\s/.test(v[pos - 1] ?? "") && v.length > task.length) {
      const before = v.slice(0, pos - 1);
      const word = before.match(/\S+$/)?.[0] ?? "";
      const to = keep.current.has(word) ? null : fixWord(word, follow.current);
      if (word) follow.current = to !== null;
      if (to) {
        const at = before.length - word.length;
        caret.current = at + to.length + 1;
        setFix({ from: word, to, at });
        setTask(v.slice(0, at) + to + v.slice(pos - 1));
        ghost.current?.emote("wink");
        scene.current?.fix(to);
        return;
      }
    }
    setTask(v);
  };

  const undo = () => {
    if (!fix) return;
    keep.current.add(fix.from); follow.current = false;
    if (task.substr(fix.at, fix.to.length) === fix.to) setTask(task.slice(0, fix.at) + fix.from + task.slice(fix.at + fix.to.length));
    setFix(null);
    area.current?.focus();
  };

  const start = (text: string) => {
    /* a starter replaces another starter, never the visitor's own words */
    const own = task.trim() && !home.starters.some((s) => s.text[lang].trim() === task.trim());
    const next = own ? task : text;
    caret.current = next.length;
    setTask(next); setMsg(null);
    area.current?.focus();
    ghost.current?.emote("bounce");
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const text = task.trim(), c = normContact(contact);
    if (text.length < 10) { setMsg({ text: h("err_short") }); area.current?.focus(); ghost.current?.emote("surprise"); return; }
    if (text.length > 2000) { setMsg({ text: h("err_long") }); area.current?.focus(); return; }
    if (!contactOk(c)) {
      setAsked(true); setMsg(asked ? { text: h("err_contact") } : null);
      window.setTimeout(() => contactRef.current?.focus(), 0);
      return;
    }
    setContact(c); setBusy(true); setMsg({ text: h("sending"), ok: true });
    key.current ||= newKey();
    const r = await sendOrder({ task: text, contact: c, lang, key: key.current, website });
    setBusy(false);
    if (r.ok) {
      const when = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(r.due));
      setMsg({ ok: true, text: lang === "ru" ? `Заявка ${r.id} у меня. Отвечу в ${c} до ${when}.` : `Request ${r.id} received. I will reply to ${c} by ${when}.` });
      key.current = "";
      ghost.current?.emote("melt"); scene.current?.cheer();
      return;
    }
    setMsg({ text: r.status === 429 ? h("err_rate") : r.status === 422 ? h("err_contact") : h("err_net") });
    ghost.current?.emote("surprise");
  };

  const tg = `https://t.me/Aleksandr_NFA?text=${encodeURIComponent(t.hero_tg_text + task.trim())}`;
  const showContact = asked || task.trim().length >= 10;

  return (
    <form className="composer" onSubmit={send} noValidate>
      <HeroGhost apiRef={ghost} label={lang === "ru" ? "Призрак следит за тем, что вы печатаете" : "A ghost watching what you type"} />
      <div className="sheet-paper">
        <label htmlFor="task" className="composer-label">{h("task_label")}</label>
        <textarea id="task" ref={area} rows={2} value={task} onChange={onTask} onSelect={(e) => watch(e.currentTarget)}
          placeholder={h("task_ph")} spellCheck={false} data-cta="hero-task" aria-describedby="task-note" />
        <p className="composer-note" id="task-note" aria-live="polite">
          {fix ? (
            <>{h("fixed")} <s>{fix.from}</s> <b>{fix.to}</b> <button type="button" onClick={undo}>{h("undo")}</button></>
          ) : h("task_note")}
        </p>
        <div className="composer-contact" hidden={!showContact}>
          <label htmlFor="reply">{h("contact_label")}</label>
          <input id="reply" ref={contactRef} value={contact} onChange={(e) => { setContact(e.target.value); key.current = ""; }}
            placeholder={h("contact_ph")} autoComplete="email" autoCapitalize="none" spellCheck={false} />
        </div>
        <input className="hp" tabIndex={-1} aria-hidden="true" autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
        <div className="composer-go">
          <button type="submit" className="key key-main" disabled={busy} data-cta="hero-send">{h("send")}</button>
          <a className="key" href={tg} target="_blank" rel="noopener noreferrer" data-cta="hero-tg">{h("or_tg")}</a>
          <span className="composer-promise">{h("promise")}</span>
        </div>
        <p className={`composer-msg ${msg?.ok ? "ok" : ""}`} role="status">{msg?.text}</p>
        {showContact && (
          <p className="composer-consent">{h("consent")} <a href={`/privacy/?lang=${lang}`} data-cta="hero-privacy">{h("consent_link")}</a></p>
        )}
      </div>
      <div className="starters" role="group" aria-label={h("starters_label")}>
        {home.starters.map((s) => (
          <button key={s.key.en} type="button" className="key" onClick={() => start(s.text[lang])} data-cta={`hero-start-${s.key.en.toLowerCase()}`}>{s.key[lang]}</button>
        ))}
      </div>
    </form>
  );
}
