import { useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { home } from "../data/home";
import { useOrder } from "../lib/orderForm";

/* Phones only: once the first screen is gone, the way to order stays under the thumb.
   It steps aside where a form or a scene with its own buttons already takes the screen. */
export function OrderKey() {
  const { lang } = useI18n();
  const { ask } = useOrder();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); setOn(seen.size === 0); }, { rootMargin: "-2px 0px" });
    for (const id of ["intro", "services", "trading", "day", "night", "contact"]) { const el = document.getElementById(id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, []);
  return <div className="order-key" data-on={on} inert={!on}><button type="button" className="key key-main" onClick={() => ask("")} aria-label={home.discuss[lang]} data-cta="phone-order">{home.discuss[lang]}</button></div>;
}
