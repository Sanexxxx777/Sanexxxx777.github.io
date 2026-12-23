/* eslint-disable react-refresh/only-export-components -- context + its hook */
import { flushSync } from "react-dom";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

/* Every work is described twice: in plain words and for engineers. One switch for the whole page.
   ?view=eng opens the engineer reading directly (a link for recruiters), the choice is remembered. */
export type View = "plain" | "eng";
const KEY = "view";
const Ctx = createContext<{ view: View; setView: (v: View) => void }>({ view: "plain", setView: () => {} });

export function ViewProvider({ children }: { children: ReactNode }) {
  const [view, set] = useState<View>("plain"); // prerendered as "plain", the stored choice lands after hydration
  useEffect(() => {
    let v: string | null = new URLSearchParams(window.location.search).get("view");
    if (!v) { try { v = localStorage.getItem(KEY); } catch { /* ignore */ } }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the stored choice does not exist on the server
    if (v === "eng") set("eng");
  }, []);
  const setView = useCallback((v: View) => {
    /* the texts differ in length: keep the work being read where it was on the screen */
    const anchor = [...document.querySelectorAll<HTMLElement>(".cell, .row")].find((el) => el.getBoundingClientRect().bottom > 140);
    const top = anchor?.getBoundingClientRect().top ?? 0;
    flushSync(() => set(v));
    if (anchor && top < 90) window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: "instant" });
    try { localStorage.setItem(KEY, v); } catch { /* ignore */ }
  }, []);
  return <Ctx.Provider value={{ view, setView }}>{children}</Ctx.Provider>;
}
export const useView = () => useContext(Ctx);

/* Only the chosen reading is laid out; the other stays in the HTML for search engines. */
export function Two({ plain, eng, className = "" }: { plain: ReactNode; eng: ReactNode; className?: string }) {
  const { view } = useView();
  return (
    <span className={`two ${className}`}>
      <span className="two-side" hidden={view !== "plain"}>{plain}</span>
      <span className="two-side" hidden={view !== "eng"}>{eng}</span>
    </span>
  );
}
