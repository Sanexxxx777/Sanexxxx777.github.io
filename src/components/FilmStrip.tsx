import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { films } from "../data/films";
import { home } from "../data/home";

const dur = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/* Poster first, the video is requested on click only. */
export function FilmStrip() {
  const { lang } = useI18n();
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <section id="films" className="band films">
      <h2>{home.films_h[lang]}</h2>
      <p className="band-p">{home.films_p[lang]}</p>
      <ul className="strip" tabIndex={0} aria-label={home.films_h[lang]}>
        {films.map((f) => {
          const base = f.hasEn && lang === "en" ? `${f.id}-en` : f.id;
          return (
            <li key={f.id}>
              <div className="film">
                {playing !== f.id ? (
                  <button type="button" onClick={() => setPlaying(f.id)} aria-label={`${lang === "ru" ? "Смотреть" : "Play"}: ${f.title[lang]}`} data-cta={`film-${f.id}`}>
                    <img src={`/films/${base}.jpg`} alt="" loading="lazy" decoding="async" />
                    <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" /><path d="M19 15l15 9-15 9z" /></svg>
                  </button>
                ) : f.youtube ? (
                  <iframe src={`https://www.youtube-nocookie.com/embed/${f.youtube}?autoplay=1&rel=0`} title={f.title[lang]} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                ) : (
                  <video src={`/films/${base}.mp4`} poster={`/films/${base}.jpg`} controls autoPlay playsInline />
                )}
              </div>
              <p className="film-t"><b>{f.title[lang]}</b> <span>{dur(f.seconds)}</span></p>
              <p className="film-k">{f.kind[lang]}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
