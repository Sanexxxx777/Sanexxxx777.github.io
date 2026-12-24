import type { Bi } from "./types";

export type Film = {
  id: string;          // = имя файла в public/films (mp4 + jpg-постер)
  title: Bi;
  kind: Bi;            // продукт / услуга / инструмент / клиентская работа
  lang: "ru" | "en";   // язык самого ролика, подписывается на карточке
  seconds: number;
  desc: Bi;
  style: Bi;           // визуальный язык — он у каждого ролика свой
  hasEn?: true;        // рядом лежит <id>-en.mp4 — англоязычная сборка того же ролика
  youtube?: string;    // id на YouTube: длинный фильм не кладём в репозиторий, по клику встаёт плеер YouTube
};

/* Ролики собраны нашим движком Kadr: HTML, CSS и остановленный таймлайн GSAP
   рендерятся покадрово в MP4. Пять языков кадра намеренно разные: набор, снятый
   одним приёмом в разных цветах, читается как шаблон. */
export const films: Film[] = [
  {
    id: "serzhantovo",
    title: { ru: "Конный двор «Сержантово»", en: "Serzhantovo Horse Yard" },
    kind: { ru: "клиентская работа", en: "client work" },
    lang: "ru",
    seconds: 17,
    desc: {
      ru: "Фильм о месте и о сайте, который для него сделан. Фотографии заказчика, часы работы и формулировки сверены со страницей, включая правила контакта с лошадьми.",
      en: "A film about the place and the site built for it. The client's own photographs; opening hours and wording checked against the live page, including the rules for approaching the horses.",
    },
    style: { ru: "издательский разворот", en: "editorial spread" },
  },
  {
    id: "web-turnkey",
    title: { ru: "Сайт под ключ", en: "A website, end to end" },
    kind: { ru: "услуга", en: "service" },
    lang: "ru",
    seconds: 13,
    desc: {
      ru: "Три работы, устройство заказа и то, что остаётся у заказчика. Тип каждой работы подписан прямо в кадре: две первые сделаны как образцы, третий сайт работает у клиента.",
      en: "Three pieces of work, how an order runs, and what the client keeps. Each piece is labelled on screen: the first two are our own reference builds, the third one runs for a real client.",
    },
    style: { ru: "светлый пружинный монтаж", en: "bright springy montage" },
  },
  {
    id: "cf-factory",
    title: { ru: "Контент-завод под ключ", en: "Content Factory" },
    kind: { ru: "услуга", en: "service" },
    lang: "ru",
    seconds: 40,
    desc: {
      ru: "День завода целиком: утром одна тема, к вечеру пять текстов по расписанию. Интерфейс в кадре нарисован под ролик, а не снят со скриншота, поэтому читается на любой ширине.",
      en: "A full day of the factory: one topic in the morning, five posts on a schedule by the evening. The interface on screen was drawn for the film rather than screenshotted, so it stays readable at any width.",
    },
    style: { ru: "тёплая медь на угле", en: "warm copper on charcoal" },
  },
  {
    id: "qwerty",
    title: { ru: "Qwerty Switcher", en: "Qwerty Switcher" },
    kind: { ru: "продукт", en: "product" },
    lang: "ru",
    seconds: 20,
    desc: {
      ru: "Промо переключателя раскладки для macOS, версия 0.12. Клавиатура на весь экран набирает слово не в той раскладке, и оно исправляется с четвёртой буквы. Камера отъезжает, и клавиатура оказывается окном программы. Окно собрано по настоящему скриншоту. Клавиши записаны с настоящей механической клавиатуры. Музыка сделана в Lyria 4 под этот ролик.",
      en: "A promo for the macOS layout switcher, version 0.12. A full-screen keyboard types a word in the wrong layout, and it gets fixed from the fourth letter. The camera pulls back, and the keyboard turns out to be the app's own window. The window is built from a real screenshot. The keystrokes are recorded from a real mechanical keyboard. The music was made in Lyria 4 for this film.",
    },
    style: { ru: "тёмная клавиатура, янтарный свет", en: "dark keyboard, amber light" },
    hasEn: true,
  },
  {
    id: "vpn25",
    title: { ru: "VPN 25", en: "VPN 25" },
    kind: { ru: "наша работа", en: "our own build" },
    lang: "ru",
    seconds: 15,
    desc: {
      ru: "Сервис, который мы построили и держим: регистрация, кабинет, ключ, продление. Ролик показывает работу, а не продаёт подписку, поэтому цен в нём нет. Экраны сняты с живого сайта.",
      en: "A service we built and run: registration, an account area, the key, renewal. The film shows the work rather than selling a subscription, so it carries no prices. Screens captured from the live site.",
    },
    style: { ru: "протяжка без единого реза", en: "one continuous pull, no cuts" },
  },
  {
    id: "agi",
    title: { ru: "Agent Graph Inspector", en: "Agent Graph Inspector" },
    kind: { ru: "инструмент, открытый код", en: "tool, open source" },
    lang: "en",
    seconds: 15,
    desc: {
      ru: "Разбор одного настоящего прогона из 25 агентов: 392 секунды суммой длительностей против 85 по часам. Все числа с живого демо, ни одного придуманного.",
      en: "One real 25-agent run taken apart: 392 seconds if you add every agent up, 85 on the wall clock. Every number comes from the live demo.",
    },
    style: { ru: "светлый лист, герой в числах", en: "light sheet, numbers as hero" },
  },
  {
    id: "kadr",
    title: { ru: "Kadr", en: "Kadr" },
    kind: { ru: "движок, открытый код", en: "engine, open source" },
    lang: "en",
    seconds: 34,
    desc: {
      ru: "Ролик о самом движке, которым собраны все остальные: HTML, CSS и остановленный таймлайн рендерятся покадрово в MP4. Сделан по конвейеру апстрима целиком — шесть кадров, шесть параллельных исполнителей, сборка и проверка кадров машиной.",
      en: "A clip about the engine that renders every other one here: HTML, CSS and a paused timeline captured frame by frame into MP4. Built end to end on the upstream pipeline: six frames, six parallel workers, assembly and frame checks by machine.",
    },
    style: { ru: "плотная сетка, огонь по чёрному", en: "dense grid, fire on black" },
  },
  {
    id: "opensource",
    title: { ru: "Открытый код", en: "Open source" },
    kind: { ru: "репозитории", en: "repositories" },
    lang: "en",
    seconds: 13,
    desc: {
      ru: "Указатель по нашим публичным репозиториям: 32 своих, 33 звезды, 25 под MIT. Два публичных форка из счёта исключены, раскладка лицензий показана как есть.",
      en: "An index of the public repositories: 32 of our own, 33 stars, 25 under MIT. Two public forks are excluded from the count, and the licence split is shown as it is.",
    },
    style: { ru: "инженерный проспект", en: "engineering prospectus" },
  },
  {
    id: "eoc",
    title: { ru: "Evidence over Claims", en: "Evidence over Claims" },
    kind: { ru: "eval, хакатон micro1", en: "eval, micro1 hackathon" },
    lang: "en",
    seconds: 237,
    desc: {
      ru: "Тест для ИИ-моделей, собранный на micro1 Eval Hackathon: сводка прогона пишет «готово», а логи показывают, какие задачи не сделаны. Семь моделей 2026 года решили все задания, Llama 3.1 8B и Gemma 3 4B набрали 2 и 3 %. Озвучка ИИ-голосом.",
      en: "An eval built for the micro1 Eval Hackathon: a pipeline run says COMPLETE, the logs show which tasks failed. Seven 2026 models got every item right; Llama-3.1-8B and Gemma-3-4B scored 2 and 3 %. AI voice-over.",
    },
    style: { ru: "одна золотая точка-улика ведёт через все сцены", en: "one gold evidence dot carries every scene" },
    youtube: "skbXoKAj4jg",
  },
];
