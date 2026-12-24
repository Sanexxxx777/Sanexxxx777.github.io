import { I18nProvider } from "./i18n/I18nContext";
import { ViewProvider } from "./lib/view";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { NightShift } from "./components/NightShift";
import { MoreWork } from "./components/MoreWork";
import { FilmStrip } from "./components/FilmStrip";
import { HowAndNews } from "./components/HowAndNews";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <I18nProvider>
      <ViewProvider>
        <Header />
        <main>
          <Hero />
          <Features />
          <NightShift />
          <MoreWork />
          <FilmStrip />
          <HowAndNews />
          <Contact />
        </main>
        <Footer />
      </ViewProvider>
    </I18nProvider>
  );
}
