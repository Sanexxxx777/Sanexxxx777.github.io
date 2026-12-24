/* eslint-disable react-refresh/only-export-components -- context + its hook */
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { home } from "../data/home";
import { services } from "../data/services";
import { smoothBehavior } from "./scroll";

/* One order, two places to write it: the first screen and the end of the page show the same text. */
export type Fix = { from: string; to: string; at: number };
export type Msg = { text: string; ok?: boolean };

function useOrderState() {
  const [task, setTask] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [fix, setFix] = useState<Fix | null>(null);
  const [msg, setMsg] = useState<Msg | null>(null);
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState(false);
  const keyRef = useRef("");                       // one key per text: a repeated click is not a second order
  const keep = useRef(new Set<string>());       // words the visitor took back: never fix them again
  const offered = useRef(new Set<string>());

  /* a prepared beginning replaces another prepared beginning, never the visitor's own words */
  const offer = useCallback((text: string) => {
    if (!offered.current.size) for (const s of [...home.starters.map((x) => x.text), ...services.map((x) => x.ask), home.night_ask]) { offered.current.add(s.ru.trim()); offered.current.add(s.en.trim()); }
    keyRef.current = ""; setMsg(null); setFix(null);
    setTask((t) => (t.trim() && !offered.current.has(t.trim()) ? t : text));
  }, []);

  /* a button in the middle of the page: fill the nearest form and bring it to the reader */
  const ask = useCallback((text: string) => {
    if (text) offer(text);
    const forms = [...document.querySelectorAll<HTMLTextAreaElement>("textarea[data-order]")];
    const far = (e: Element) => { const r = e.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2); };
    const el = forms.sort((a, b) => far(a) - far(b))[0];
    if (!el) return;
    window.setTimeout(() => {
      el.focus({ preventScroll: true });
      el.setSelectionRange(el.value.length, el.value.length);
      el.closest(".composer")?.scrollIntoView({ behavior: smoothBehavior(), block: "center" });
    }, 0);
  }, [offer]);

  return useMemo(() => ({ task, setTask, contact, setContact, website, setWebsite, fix, setFix, msg, setMsg, busy, setBusy, asked, setAsked, keyRef, keep, offer, ask }),
    [task, contact, website, fix, msg, busy, asked, offer, ask]);
}
const Ctx = createContext<ReturnType<typeof useOrderState> | null>(null);
export function OrderProvider({ children }: { children: ReactNode }) { return <Ctx.Provider value={useOrderState()}>{children}</Ctx.Provider>; }
export function useOrder() {
  const o = useContext(Ctx);
  if (!o) throw new Error("useOrder outside OrderProvider");
  return o;
}
