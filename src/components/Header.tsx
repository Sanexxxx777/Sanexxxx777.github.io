import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { cvHref, hireHref, proofHref } from "../i18n/dict";
import { scrollToId } from "../lib/scroll";
import { GameGlyph } from "./GameGlyph";

/* The same tab row is stamped into every static page at build time (scripts/brand-nav.mjs):
   a tab added here goes there too. The game opens in a new tab so the portfolio stays open. */
export function Header() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); burger.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => { setOpen(false); scrollToId(id); };
  const items = (
    <>
      <button type="button" onClick={() => go("services")} data-cta="nav-services">{t.nav.services}</button>
      <button type="button" onClick={() => go("works")} data-cta="nav-works">{t.nav.works}</button>
      <a href={proofHref(lang)} data-cta="nav-proof">{t.nav.proof}</a>
      <a href={cvHref(lang)} data-cta="nav-cv">{t.nav.cv}</a>
      <a className="nav-game" href={`/game/?lang=${lang}`} target="_blank" rel="noopener" data-cta="nav-game">
        <GameGlyph className="glyph" eyeClass="glyph-eye" />{t.nav.game}
      </a>
      <button type="button" onClick={() => go("contact")} data-cta="nav-contact">{t.nav.contact}</button>
    </>
  );

  return (
    <header className="top">
      <button type="button" className="top-name" onClick={() => go("intro")} data-cta="nav-intro">{t.hero_name}</button>
      <nav className="top-nav" aria-label={lang === "ru" ? "Разделы" : "Sections"}>{items}</nav>
      <div className="top-right">
        <div className="lang" role="group" aria-label="Language">
          {(["ru", "en"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} data-cta={`lang-${l}`}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <button ref={burger} type="button" className="burger" aria-label={lang === "ru" ? "Меню" : "Menu"} aria-expanded={open}
          aria-controls="site-sheet" onClick={() => setOpen((v) => !v)}><i /><i /></button>
      </div>
      {open && (
        <nav id="site-sheet" className="sheet" aria-label={lang === "ru" ? "Меню" : "Menu"}>
          {items}
          <a href={hireHref(lang)} data-cta="sheet-hire">{t.nav_hire}</a>
          <a href="https://shulgin.is-a.dev/store" data-cta="nav-store">{t.nav_store}</a>
        </nav>
      )}
    </header>
  );
}
