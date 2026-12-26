import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { cvHref, proofHref } from "../i18n/dict";
import { servicePage, servicePages } from "../data/services";

export function Footer() {
  const { t, lang } = useI18n();
  const [egg, setEgg] = useState(false);
  return (
    <footer className="foot">
      <span>{t.foot}</span>
      <nav aria-label={lang === "ru" ? "Услуги" : "Services"}>
        {servicePages.map((p) => <a key={p.slug} href={servicePage(p.slug, lang)} data-cta="footer-service">{p.name[lang]}</a>)}
        <a href={lang === "ru" ? "/video/" : "/video/en/"} data-cta="footer-video">{lang === "ru" ? "Ролики" : "Videos"}</a>
      </nav>
      <nav aria-label={lang === "ru" ? "Служебные страницы" : "Other pages"}>
        <a href="https://shulgin.is-a.dev/store" data-cta="footer-store">{t.foot_nav.store}</a>
        <a href={proofHref(lang)}>{t.foot_nav.proof}</a>
        <a href={cvHref(lang)} data-cta="footer-cv">{t.foot_nav.cv}</a>
        <a href={lang === "ru" ? "/ru/cases/portfolio/" : "/cases/portfolio/"} data-cta="footer-story">{lang === "ru" ? "История сайта" : "The story of this site"}</a>
        <a href="/check/">{t.foot_nav.check}</a>
        <a href="/llms.txt">{t.foot_nav.llms}</a>
        <a href="/privacy/" data-cta="footer-privacy">{t.foot_nav.privacy}</a>
        <a href="https://github.com/Sanexxxx777/Sanexxxx777.github.io" target="_blank" rel="noopener noreferrer">{t.foot_nav.src}</a>
      </nav>
      {/* the "42" easter egg stays (owner's word) */}
      <button type="button" className="egg" onClick={() => setEgg((v) => !v)} aria-expanded={egg} aria-label="easter egg: 42">42</button>
      {egg && (
        <p className="egg-say" role="status">
          {lang === "ru" ? "Ответ на главный вопрос жизни, вселенной и всего такого. Остался вопрос попроще: работаем?" : "The answer to life, the universe and everything. One easier question is left: shall we work together?"}
        </p>
      )}
    </footer>
  );
}
