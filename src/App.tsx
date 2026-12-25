import { I18nProvider } from "./i18n/I18nContext";
import { ViewProvider } from "./lib/view";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { OrderKey } from "./components/OrderKey";
import { OrderProvider } from "./lib/orderForm";
import { Features } from "./components/Features";
import { CopyDay } from "./components/CopyDay";
import { WalletField } from "./components/WalletField";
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
      <OrderProvider>
        <Header />
        <main>
          <Hero />
          <Services />
          <WalletField />
          <CopyDay />
          <Features />
          <NightShift />
          <MoreWork />
          <FilmStrip />
          <HowAndNews />
          <Contact />
        </main>
        <Footer />
        <OrderKey />
      </OrderProvider>
      </ViewProvider>
    </I18nProvider>
  );
}
