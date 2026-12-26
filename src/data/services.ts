import type { Bi } from "./types";

/* The keyboard of services on the home page (24.12.2026): eight keys and the space bar. Prices are the same "from" prices as the packages on
   /hire/ (public/hire/index.html): change them together, tests/e2e/test_home.py compares them.
   `n` is the number of the picture and the loop in public/scene/keys/. */
export type Service = {
  id: string;
  n: number;
  wide?: boolean;          // the space bar: stands under the others
  key: Bi;                 // printed on the key
  line: Bi;                // the promise under the key
  price?: number;          // dollars, "from"; without it the price depends on the task
  talk?: boolean;          // no price on purpose: the visitor writes and the price is named in the talk
  rub?: string;            // the film price of the Russian /video/ page; its English version has none
  pkg?: string;            // the package on /hire/ this price belongs to
  page?: string;           // slug of its own page (landings.ts); /ru/<page>/ in Russian
  title: Bi;
  text: Bi;
  get: Bi[];
  note?: Bi;               // what the price covers
  proof: { text: Bi; links: { href: Bi; text: Bi; blank?: boolean }[] };
  ask: Bi;                 // what the button writes into the form
};
const same = (s: string): Bi => ({ ru: s, en: s });

export const services: Service[] = [
  {
    id: "site", n: 1, page: "websites", price: 79, pkg: "Landing Page",
    key: { ru: "Сайт", en: "Website" },
    line: { ru: "Цены, тексты и фото меняете сами, хоть с телефона", en: "You change prices, texts and photos yourself, even from a phone" },
    title: { ru: "Сайт, который вы правите сами", en: "A website you edit yourself" },
    text: { ru: "Гости видят свежие цены и сразу оставляют заявку. Заявка приходит вам в Telegram.", en: "Visitors see fresh prices and leave a request on the spot. It arrives in your Telegram." },
    get: [
      { ru: "Внешний вид придуман под ваше дело", en: "A look designed for your business" },
      { ru: "Вход по коду из почты, пароль помнить не нужно", en: "Sign in with a code from email, no password to remember" },
      { ru: "Код, домен и доступы остаются у вас", en: "The code, the domain and the access stay with you" },
    ],
    note: { ru: "Это одна страница за 2–4 дня. Редактор и разделы считаю отдельно.", en: "That is one page in 2 to 4 days. The editor and extra sections are priced separately." },
    proof: {
      text: { ru: "Так работают сайты двух моих заказчиков:", en: "Two of my clients run their sites this way:" },
      links: [
        { href: same("#site-mechta-tut"), text: { ru: "антикафе", en: "an anticafe" } },
        { href: same("#site-horsesfarm"), text: { ru: "конный двор", en: "a horse yard" } },
      ],
    },
    ask: { ru: "Нужен сайт, который я смогу править без программиста. Чем занимаюсь: ", en: "I need a website I can edit without a developer. My business: " },
  },
  {
    id: "bot", n: 2, page: "telegram-bots-crm", price: 119, pkg: "Telegram Bot",
    key: { ru: "Бот", en: "Bot" },
    line: { ru: "Отвечает клиентам и записывает их, пока вы спите", en: "Answers and books your clients while you sleep" },
    title: { ru: "Бот, который принимает заявки", en: "A bot that takes requests" },
    text: { ru: "Живёт в Telegram и MAX. Расспрашивает клиента, записывает на время и передаёт вам готовую заявку.", en: "Lives in Telegram or another messenger. Asks the client what they need, books a time and hands you a finished request." },
    get: [
      { ru: "Анкета, запись, напоминание накануне", en: "Questions, booking, a reminder the day before" },
      { ru: "Рассылка с согласием и кнопкой отписки", en: "Broadcasts with consent and an opt-out button" },
      { ru: "Пропала связь? Отправит ещё раз сам", en: "Connection lost? It sends the message again by itself" },
    ],
    proof: {
      text: { ru: "В MAX-боте турагентства, который я сдал, 600 человек.", en: "The MAX bot I delivered to a travel agency has 600 people in it." },
      links: [{ href: same("#travel"), text: { ru: "Как он устроен", en: "How it works" } }],
    },
    ask: { ru: "Нужен бот, который отвечает клиентам и записывает их. Чем занимаюсь: ", en: "I need a bot that answers clients and books them. My business: " },
  },
  {
    id: "leads", n: 3, page: "telegram-bots-crm", price: 89, pkg: "Workflow Automation",
    key: { ru: "Заявки", en: "Leads" },
    line: { ru: "С сайта, из чатов и почты, всё в одном месте", en: "From the site, chats and email into one place" },
    title: { ru: "Ни одна заявка не потеряется", en: "No request gets lost" },
    text: { ru: "Сайт, бот, почта и таблицы сами складывают клиентов в вашу CRM. Переписывать руками больше не нужно.", en: "The site, the bot, email and spreadsheets put clients into your CRM on their own. No more copying by hand." },
    get: [
      { ru: "Связка напрямую: посреднику за каждую операцию не платите", en: "A direct link: no middleman charging per operation" },
      { ru: "Вся переписка видна в карточке клиента", en: "The whole chat is in the client's card" },
      { ru: "Сколько пришло и откуда, видно в Telegram", en: "How many came and from where, in Telegram" },
    ],
    proof: {
      text: { ru: "У турагентства заявка вместе с перепиской сразу попадает в amoCRM.", en: "At the travel agency a request lands in amoCRM together with the chat." },
      links: [{ href: same("#travel"), text: { ru: "Посмотреть", en: "Take a look" } }],
    },
    ask: { ru: "Хочу собрать все заявки в одном месте. Сейчас они приходят из: ", en: "I want all requests in one place. Now they come from: " },
  },
  {
    id: "reports", n: 4, page: "ai-agents", price: 79, pkg: "Data Scraping",
    key: { ru: "Отчёты", en: "Reports" },
    line: { ru: "Следит за ценами и новостями, сразу пишет о переменах", en: "Watches prices and news, writes when something changes" },
    title: { ru: "Смотрит за вас и сообщает главное", en: "Keeps watch and tells you what matters" },
    text: { ru: "Программа по расписанию обходит сайты, цены или новости и присылает только то, что изменилось.", en: "On a schedule the program checks sites, prices or news and sends you only what has changed." },
    get: [
      { ru: "Таблица, файл или сообщение, как вам удобнее", en: "A spreadsheet, a file or a message, whichever suits you" },
      { ru: "Случилось важное? Напишет сразу", en: "Something important happened? It writes right away" },
      { ru: "Берёт данные только из открытых источников", en: "Uses public sources only" },
    ],
    proof: {
      text: { ru: "Мои собственные делают это каждый день:", en: "My own ones do this every day:" },
      links: [
        { href: same("#work-tx-guardian"), text: { ru: "сторож переводов", en: "a transfer watcher" } },
        { href: same("#work-hub-research"), text: { ru: "сборщик отчётов", en: "a report writer" } },
      ],
    },
    ask: { ru: "Хочу, чтобы программа следила и присылала отчёт. Следить нужно за: ", en: "I want a program to keep watch and send a report. It should watch: " },
  },
  {
    id: "posts", n: 5, price: 250, pkg: "Content Factory",
    key: { ru: "Посты", en: "Posts" },
    line: { ru: "Утром одна тема, вечером посты на пяти площадках", en: "One topic in the morning, posts on five platforms by evening" },
    title: { ru: "Посты выходят без вас", en: "Posts go out without you" },
    text: { ru: "Программа находит тему, пишет под ваш голос, рисует обложку и публикует по расписанию.", en: "The program finds a topic, writes in your voice, makes a cover and publishes on schedule." },
    get: [
      { ru: "Под каждую площадку свой текст", en: "A separate text for every platform" },
      { ru: "Слабые посты отсеиваются до публикации", en: "Weak posts are rejected before they go out" },
      { ru: "Любой пост можно снять заранее", en: "You can stop any post in advance" },
    ],
    proof: {
      text: { ru: "Мой контент-завод выпустил так больше ста постов.", en: "My own content factory has published over a hundred posts this way." },
      links: [{ href: { ru: "https://shulgin.is-a.dev/store/factory/", en: "https://shulgin.is-a.dev/store/factory/en/" }, text: { ru: "Как он устроен", en: "How it works" }, blank: true }],
    },
    ask: { ru: "Хочу, чтобы посты выходили сами. Тема и площадки: ", en: "I want posts to go out on their own. Topic and platforms: " },
  },
  {
    id: "repair", n: 6, page: "ai-code-repair", price: 119, pkg: "Vibe Code Rescue",
    key: { ru: "Починка", en: "Repair" },
    line: { ru: "Нейросеть собрала сайт, а он ломается? Доведу до ума", en: "An AI built your site and it keeps breaking? I will finish it" },
    title: { ru: "Починю то, что собрала нейросеть", en: "I fix what the AI has built" },
    text: { ru: "Cursor, Lovable или Bolt довели до «почти работает»? Закрою дыры, исправлю ошибки и запущу.", en: "Did Cursor, Lovable or Bolt get it to “almost works”? I close the holes, fix the bugs and launch it." },
    get: [
      { ru: "Сначала разбор: что спасать, что проще переделать", en: "A review first: what to save, what is easier to redo" },
      { ru: "Проверяю вход, формы и секретные ключи", en: "I check sign-in, forms and secret keys" },
      { ru: "Список исправлений понятными словами", en: "A list of fixes in clear words" },
    ],
    proof: {
      text: { ru: "Можно посмотреть заранее:", en: "See it in advance:" },
      links: [{ href: { ru: "https://shulgin.is-a.dev/store/case-audit/", en: "https://shulgin.is-a.dev/store/case-audit/en/" }, text: { ru: "пример такого разбора", en: "a sample review" }, blank: true }],
    },
    ask: { ru: "Нейросеть собрала мне проект, и он ломается. Что происходит: ", en: "An AI built my project and it keeps breaking. What happens: " },
  },
  {
    id: "wow", n: 7, page: "websites",
    key: { ru: "Вау-сайт", en: "Wow site" },
    line: { ru: "Такой, что ссылку отправляют друзьям. Вы сейчас на таком", en: "The kind people send to friends. You are on one now" },
    title: { ru: "Сайт, который хочется показать другу", en: "A site people want to show a friend" },
    text: { ru: "Страница отвечает на каждое движение: уходит под воду, горит от спички или вырастает городом из клавиш.", en: "The page answers every move: it sinks, burns from a match or grows into a town of keycaps." },
    get: [
      { ru: "Сцену и героев придумываю под вас", en: "The scene and its characters are made for you" },
      { ru: "Открывается быстро, и на телефоне тоже", en: "Opens fast, on a phone too" },
      { ru: "За красотой видно главное: что вы продаёте", en: "Behind the beauty it is clear what you sell" },
    ],
    note: { ru: "Ожить может и готовый сайт: персонаж на странице стоит от $49.", en: "A site you already have can come alive too: a character on the page starts at $49." },
    proof: {
      text: { ru: "Попробуйте другие мои:", en: "Try my other ones:" },
      links: [
        { href: { ru: "/flood/?lang=ru", en: "/flood/?lang=en" }, text: { ru: "затопить сайт", en: "flood a site" }, blank: true },
        { href: same("https://shulgin.is-a.dev/burn/"), text: { ru: "сжечь письмо", en: "burn a letter" }, blank: true },
      ],
    },
    ask: { ru: "Хочу сайт, который запомнится. Чем занимаюсь: ", en: "I want a site people remember. My business: " },
  },
  {
    id: "film", n: 8, rub: "4\u00a0000\u00a0₽",
    key: { ru: "Ролик", en: "Film" },
    line: { ru: "За полминуты понятно, чем вы занимаетесь", en: "Half a minute, and it is clear what you do" },
    title: { ru: "Ролик о вашем деле без съёмок", en: "A film about your business, no shooting" },
    text: { ru: "Хватит ваших фотографий и пары абзацев текста. Сценарий, кадры и монтаж беру на себя.", en: "Your photos and a couple of paragraphs are enough. I take care of the script, the frames and the editing." },
    get: [
      { ru: "Для сайта, соцсетей и показа клиентам", en: "For your site, social media and client meetings" },
      { ru: "Поменялась цена? Поправлю строку, а не весь ролик", en: "Price changed? I edit one line, not the whole film" },
      { ru: "На русском, английском или на двух сразу", en: "In English, in Russian or both" },
    ],
    note: { ru: "Это 15 секунд за 3 дня. Полминуты стоят 8\u00a0000\u00a0₽.", en: "Tell me the length and I will name the price within a day." },
    proof: {
      text: { ru: "Ролик о конном дворе собран из фотографий хозяйки.", en: "The horse yard film is made from the owner's photographs." },
      links: [{ href: same("#films"), text: { ru: "Посмотреть", en: "Watch it" } }],
    },
    ask: { ru: "Нужен ролик. О чём он: ", en: "I need a film. It is about: " },
  },
  {
    id: "trading", n: 9, page: "trading-software", wide: true, talk: true,
    key: { ru: "Торговый софт", en: "Trading software" },
    line: { ru: "Находит сильные кошельки, повторяет их сделки и держит риск в ваших рамках", en: "Finds strong wallets, repeats their trades and keeps the risk within your limits" },
    title: { ru: "Софт, который торгует по вашим правилам", en: "Software that trades by your rules" },
    text: { ru: "Поиск кошельков, копирование сделок на децентрализованных биржах, боты под вашу стратегию. Вы задаёте правила, программа выполняет их круглые сутки.", en: "Wallet search, copy trading on decentralised exchanges, bots for your own strategy. You set the rules, the software follows them around the clock." },
    get: [
      { ru: "Проверка тысяч кошельков по истории их сделок", en: "Thousands of wallets checked by the history of their trades" },
      { ru: "Лимиты на сделку и на день, сигнал в Telegram и кнопка «Стоп»", en: "Limits per trade and per day, alerts in Telegram and a stop button" },
      { ru: "Работает на вашем сервере, ключи от кошелька остаются у вас", en: "Runs on your server, the wallet keys stay with you" },
    ],
    note: { ru: "Прибыль не обещаю: она зависит от рынка и от вашей стратегии.", en: "I do not promise profit: it depends on the market and on your strategy." },
    proof: {
      text: { ru: "Как это работает у меня:", en: "How it works for me:" },
      links: [
        { href: same("#day"), text: { ru: "один день программы", en: "one day of the software" } },
        { href: same("#flagship-trading"), text: { ru: "торговая система", en: "the trading system" } },
      ],
    },
    ask: { ru: "Нужен торговый софт. Что он должен делать: ", en: "I need trading software. What it should do: " },
  },
];

export const servicePage = (slug: string, lang: "ru" | "en") => (lang === "ru" ? `/ru/${slug}/` : `/${slug}/`);
/* the row of links in the footer; the pages themselves are landings.ts (service-pages.mjs compares the two) */
export const servicePages: { slug: string; name: Bi }[] = [
  { slug: "trading-software", name: { ru: "Торговый софт", en: "Trading software" } },
  { slug: "telegram-bots-crm", name: { ru: "Боты и CRM", en: "Bots and CRM" } },
  { slug: "ai-code-repair", name: { ru: "Починка после нейросети", en: "Repair after AI" } },
  { slug: "websites", name: { ru: "Сайты", en: "Websites" } },
  { slug: "ai-agents", name: { ru: "ИИ-помощники", en: "AI assistants" } },
];
