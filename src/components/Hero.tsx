import { useI18n } from "../i18n/I18nContext";
import { proofHref } from "../i18n/dict";
import { home } from "../data/home";
import { toEn, toRu } from "../lib/layoutFix";
import { useRef } from "react";
import { Composer } from "./Composer";
import { Scene, type SceneApi } from "./Scene";

/* The headline first shows up typed in the wrong keyboard layout and corrects itself word by word:
   that is what Qwerty Switcher does. The wrong text is a CSS pseudo-element, the real one is always in the page. */
function Headline({ text, lang }: { text: string; lang: "ru" | "en" }) {
  const wrong = lang === "ru" ? toEn : toRu;
  return (
    <h1>
      {text.split(" ").map((w, i) => (
        <span key={i}><span className="hw" data-w={wrong(w)} style={{ "--i": i } as React.CSSProperties}>{w}</span>{" "}</span>
      ))}
    </h1>
  );
}

export function Hero() {
  const { lang } = useI18n();
  const scene = useRef<SceneApi | null>(null);
  return (
    <section className="hero" id="intro">
      <div className="hero-head">
        <p className="hero-role"><b>{home.role[lang]}</b> {home.open[lang]}</p>
        <Headline text={home.h1[lang]} lang={lang} />
        {lang === "ru" ? (
          <p className="hero-facts">Гости антикафе сами считают аренду зала, а заявки турагентства сразу попадают в CRM. Google DeepMind <a href={proofHref("ru")} data-cta="hero-proof-math">12 раз принял мой код</a> в свой репозиторий.</p>
        ) : (
          <p className="hero-facts">Guests of an anticafe price a room by themselves, requests to a travel agency land straight in its CRM. Google DeepMind has <a href={proofHref("en")} data-cta="hero-proof-math">merged my code 12 times</a>.</p>
        )}
      </div>
      {/* on a phone the scene hangs on the form, elsewhere on the whole first screen */}
      <div className="hero-work">
        <Scene apiRef={scene} />
        <Composer scene={scene} />
      </div>
    </section>
  );
}
