import { useI18n } from "../i18n/I18nContext";
import { proofHref } from "../i18n/dict";
import { home } from "../data/home";
import { liveSystems } from "../data/live";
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
  const n = liveSystems.length;
  const scene = useRef<SceneApi | null>(null);
  return (
    <section className="hero" id="intro">
      <div className="hero-head">
        <p className="hero-role"><b>{home.role[lang]}</b> {home.open[lang]}</p>
        <Headline text={home.h1[lang]} lang={lang} />
        {lang === "ru" ? (
          <p className="hero-facts">Google DeepMind принял мой код в свой репозиторий <a href={proofHref("ru")} data-cta="hero-proof-math">12 раз</a>. Прямо сейчас без присмотра работают <a href="#works" data-cta="hero-proof-systems">{`${n}\u00a0моих\u00a0систем`}</a>.</p>
        ) : (
          <p className="hero-facts">Google DeepMind merged my code into its repository <a href={proofHref("en")} data-cta="hero-proof-math">12 times</a>. Right now <a href="#works" data-cta="hero-proof-systems">{n} of my systems</a> run unattended.</p>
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
