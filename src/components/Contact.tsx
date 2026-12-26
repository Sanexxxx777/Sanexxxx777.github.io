import { useI18n } from "../i18n/I18nContext";
import { cvHref, hireHref } from "../i18n/dict";
import { home } from "../data/home";
import { Composer } from "./Composer";
import { useLoop } from "../lib/useLoop";

const LINKS = [
  { lbl: "Telegram", val: "@Aleksandr_NFA", href: "https://t.me/Aleksandr_NFA", cta: "contact-telegram" },
  { lbl: "Email", val: "sanexxx777@gmail.com", href: "mailto:sanexxx777@gmail.com", cta: "contact-email" },
  { lbl: "GitHub", val: "Sanexxxx777", href: "https://github.com/Sanexxxx777", cta: "contact-github" },
  { lbl: "LinkedIn", val: "shulgin-dev", href: "https://www.linkedin.com/in/shulgin-dev/", cta: "contact-linkedin" },
];

export function Contact() {
  const { lang } = useI18n();
  const bye = useLoop("/scene/dawn.mp4");
  return (
    <section id="contact" className="contact">
      <div className="contact-ask">
        <div>
          <h2>{home.contact_h[lang]}</h2>
          <p className="contact-p">{home.contact_p[lang]}</p>
        </div>
        <Composer />
      </div>
      <ul className="contact-links">
        {LINKS.map((l) => (
          <li key={l.lbl}><a href={l.href} target="_blank" rel="noopener noreferrer" data-cta={l.cta}><span>{l.lbl}</span><b>{l.val}</b></a></li>
        ))}
      </ul>
      <div className="contact-two">
        <div><h3>{home.hire_h[lang]}</h3><p>{home.hire_p[lang]}</p><a className="key" href={cvHref(lang)} data-cta="contact-cv">{home.hire_l[lang]}</a></div>
        <div><h3>{home.price_h[lang]}</h3><p>{home.price_p[lang]}</p><a className="key" href={`${hireHref(lang)}#packages`} data-cta="contact-prices">{home.price_l[lang]}</a></div>
      </div>
      <div className="dawn">
        <img src="/scene/dawn.webp" alt={lang === "ru" ? "Три призрака на клавишах машут на прощание" : "Three ghosts on keycaps wave goodbye"} loading="lazy" decoding="async" />
        <video ref={bye} muted loop playsInline preload="none" aria-hidden="true" />
      </div>
    </section>
  );
}
