import { useI18n } from "../i18n/I18nContext";
import { useView } from "../lib/view";
import { home } from "../data/home";

export function ViewSwitch() {
  const { lang } = useI18n();
  const { view, setView } = useView();
  return (
    <div className="switch" role="group" aria-label={lang === "ru" ? "Как рассказывать" : "Reading"}>
      <button type="button" aria-pressed={view === "plain"} onClick={() => setView("plain")} data-cta="view-plain">{home.view_plain[lang]}</button>
      <button type="button" aria-pressed={view === "eng"} onClick={() => setView("eng")} data-cta="view-eng">{home.view_eng[lang]}</button>
    </div>
  );
}
