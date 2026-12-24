import type { Bi } from "./types";
import { proofHref } from "../i18n/dict";

/* Copy of the redesigned home page (22.12.2026). `plain` = everyday words, `eng` = the engineer reading.
   Facts come from the long descriptions in projects.ts / websites.ts / flagship.ts / formalMath.ts:
   change a number there and here together. */
export const home = {
  role: { ru: "ИИ и бэкенд-инженер", en: "AI and backend engineer" },
  open: { ru: "Открыт к найму и заказам, GMT+10", en: "Available for roles and projects, GMT+10" },
  h1: { ru: "Делаю сайты, ботов и\u00a0программы, которые работают\u00a0сами", en: "I build websites, bots and software that run on their own" },

  task_label: { ru: "Что нужно сделать?", en: "What do you need done?" },
  task_ph: { ru: "Нужен бот, который принимает заявки и сам отвечает клиентам", en: "I need a bot that takes orders and answers clients" },
  task_note: { ru: "Можно забыть про раскладку: наберите «ghbdtn», и поле исправит само.", en: "Wrong keyboard layout is fine: type “руддщ” and the field will fix it." },
  fixed: { ru: "Поправил раскладку:", en: "Layout fixed:" },
  undo: { ru: "Вернуть", en: "Undo" },
  starters_label: { ru: "Начать с готового", en: "Start from" },
  starters: [
    { key: { ru: "Сайт", en: "Website" }, text: { ru: "Нужен сайт для ", en: "I need a website for " } },
    { key: { ru: "Бот", en: "Bot" }, text: { ru: "Нужен бот, который ", en: "I need a bot that " } },
    { key: { ru: "Автоматизация", en: "Automation" }, text: { ru: "Хочу, чтобы само делалось: ", en: "I want this to happen on its own: " } },
    { key: { ru: "Ищу в команду", en: "Hiring" }, text: { ru: "Ищу инженера в команду. Задачи: ", en: "Hiring an engineer. The work: " } },
  ],
  contact_label: { ru: "Куда ответить", en: "Where to reply" },
  contact_ph: { ru: "@username или почта", en: "@username or email" },
  send: { ru: "Отправить", en: "Send" },
  or_tg: { ru: "Написать в Telegram", en: "Write on Telegram" },
  /* the same "from" prices as on /hire/ (Landing Page, Telegram Bot): change them together */
  promise: { ru: "Сайт от $79, бот от $119. Точную цену и срок называю за день.", en: "Websites from $79, bots from $119. Exact price and timeline within a day." },
  consent: { ru: "Заявка придёт мне в Telegram.", en: "Your request reaches me on Telegram." },
  consent_link: { ru: "Как храню данные", en: "How I handle data" },
  err_short: { ru: "Опишите задачу хотя бы одной фразой.", en: "Describe the task in at least one sentence." },
  err_long: { ru: "Слишком длинно: до 2000 знаков. Остальное пришлите в Telegram.", en: "Too long: up to 2000 characters. Send the rest on Telegram." },
  err_contact: { ru: "Укажите Telegram в виде @username или почту.", en: "Enter a Telegram @username or an email." },
  err_net: { ru: "Не отправилось. Напишите мне в Telegram, текст я туда подставлю.", en: "It did not go through. Write on Telegram, your text will be filled in." },
  err_rate: { ru: "Слишком много попыток. Подождите минуту или напишите в Telegram.", en: "Too many attempts. Wait a minute or write on Telegram." },
  sending: { ru: "Отправляю…", en: "Sending…" },

  works_h: { ru: "Работы", en: "Work" },
  works_p: { ru: "Про каждую рассказано дважды. Выберите, как вам удобнее читать.", en: "Each one is described twice. Pick the reading that suits you." },
  view_plain: { ru: "Простыми словами", en: "In plain words" },
  view_eng: { ru: "Для инженеров", en: "For engineers" },
  discuss: { ru: "Обсудить задачу", en: "Discuss a project" },

  night_1: { ru: "Вечером вы закрываете ноутбук", en: "In the evening you close the laptop" },
  night_2: { ru: "Заявки приходят и ночью", en: "Requests keep coming at night" },
  night_h: { ru: "Программы остаются на\u00a0смене", en: "The software stays on\u00a0shift" },
  night_p: { ru: "Прямо сейчас без присмотра работают:", en: "Running unattended right now:" },

  more_h: { ru: "Ещё работы", en: "More work" },
  more_groups: {
    client: { ru: "Для заказчиков", en: "For clients" },
    own: { ru: "Свои программы и открытый код", en: "My own software and open source" },
    sites: { ru: "Свои сайты и образцы", en: "My own sites and samples" },
    closed: { ru: "Уже закрыты", en: "Retired" },
  },
  all: { ru: "Показать ещё", en: "Show" },
  less: { ru: "Свернуть", en: "Show fewer" },

  films_h: { ru: "Ролики, собранные кодом", en: "Films made with code" },
  films_p: { ru: "Каждый кадр нарисован программой, без видеоредактора.", en: "Every frame is drawn by a program, with no video editor." },
  how_h: { ru: "Как я работаю", en: "How I work" },
  news_h: { ru: "Недавнее", en: "Recent" },
  news_all: { ru: "Вся хроника", en: "Full timeline" },

  contact_h: { ru: "Напишите, что нужно сделать", en: "Tell me what you need done" },
  contact_p: { ru: "Отвечаю в течение дня. Для бизнеса работаю по договору и с чеком.", en: "I reply within a day. Business orders come with a contract and a receipt." },
  hire_h: { ru: "Берёте в команду?", en: "Hiring?" },
  hire_p: { ru: "Роли в ИИ и на Python-бэкенде. Полная занятость, контракт или проект, удалённо или с переездом в ЕС, Азию, ОАЭ.", en: "AI and Python backend roles. Full-time, contract or project, remote or relocating to the EU, Asia or the UAE." },
  hire_l: { ru: "Открыть резюме", en: "Open the CV" },
  price_h: { ru: "Нужна цена?", en: "Need a price?" },
  price_p: { ru: "Для сайтов и ботов есть ориентиры по стоимости, написанные без технических слов.", en: "There are price ranges for sites and bots, written without technical words." },
  price_l: { ru: "Посмотреть цены", en: "See prices" },
} as const;

export type Tone = "wine" | "forest" | "sky" | "night" | "water" | "ember" | "sun" | "mint" | "fog";
export type Feature = {
  id: string;              // DOM anchor, kept from the previous page: outside links point here
  tone: Tone;
  wide?: boolean;
  art: "shot" | "keys" | "speed" | "flood" | "math" | "wideshot";
  img?: string;
  alt?: Bi;
  what: Bi;                // what it is, one short line
  title: Bi;
  plain: Bi;
  eng: Bi;
  quote?: Bi;
  by?: Bi;
  link?: { href: Bi; text: Bi; cta: string; blank?: boolean };
  code?: string;           // public repository
};

const same = (s: string): Bi => ({ ru: s, en: s });

export const features: Feature[] = [
  {
    id: "site-mechta-tut", tone: "wine", wide: true, art: "shot", img: "/sites/mechta.webp",
    alt: { ru: "Главная страница сайта антикафе «Мечта Тут»", en: "Home page of the Mechta Tut anticafe site" },
    what: { ru: "Сайт для заказчика", en: "Client site" },
    title: { ru: "Антикафе «Мечта Тут»", en: "Mechta Tut anticafe" },
    plain: { ru: "Гость сам считает, сколько стоит аренда зала, и оставляет заявку. Цены и анонсы владелец меняет без программиста.", en: "Guests work out the cost of a room themselves and leave a request. The owner changes prices and announcements without a developer." },
    eng: { ru: "HTML, CSS и JS без фреймворка. Калькулятор аренды, коллекция игр в 3D-карусели, заявка уходит в Telegram без серверных форм. Правки из админки страница подхватывает без пересборки.", en: "HTML, CSS and JS, no framework. A rental calculator, a 3D carousel of games, requests go to Telegram with no server-side forms. Edits from the admin panel appear without a rebuild." },
    quote: { ru: "«Вот теперь идеальный сайт, реально. Сто из десяти.»", en: "“Now this is the perfect site, really. A hundred out of ten.”" },
    by: { ru: "Василий, владелец", en: "Vasily, owner" },
    link: { href: same("https://me4tut.ru/"), text: { ru: "Открыть me4tut.ru", en: "Open me4tut.ru" }, cta: "quote-mechta-tut", blank: true },
  },
  {
    id: "site-horsesfarm", tone: "forest", art: "shot", img: "/sites/horsesfarm.webp",
    alt: { ru: "Главная страница сайта конного двора", en: "Home page of the horse yard site" },
    what: { ru: "Сайт для заказчика", en: "Client site" },
    title: { ru: "Конный двор и зооферма", en: "Horse yard and petting farm" },
    plain: { ru: "Хозяйка сама меняет тексты и фотографии. Вместо пароля приходит код на почту.", en: "The owner edits text and photos herself. A code by email replaces the password." },
    eng: { ru: "Next.js и PHP. Сохранение публикует JSON, пересборка не нужна. Фото ужимаются в WebP, каждая правка делает резервную копию.", en: "Next.js and PHP. A save publishes JSON, no rebuild needed. Photos are converted to WebP, every edit writes a backup." },
    quote: { ru: "«Люди со стороны говорят: сайт прям крутой.»", en: "“People say from the outside that the site is really cool.”" },
    by: { ru: "Алёна, владелица", en: "Alyona, owner" },
    link: { href: same("http://horsesfarm.ru/"), text: { ru: "Открыть horsesfarm.ru", en: "Open horsesfarm.ru" }, cta: "quote-horsesfarm", blank: true },
  },
  {
    id: "work-qwerty-switcher", tone: "sky", art: "keys",
    what: { ru: "Программа для Mac", en: "Mac app" },
    title: same("Qwerty Switcher"),
    plain: { ru: "Забыли сменить язык и набрали «ghbdtn»? Программа сама исправит на «привет». Бесплатно, без подписки.", en: "Forgot to switch the language and typed “руддщ”? The app turns it into “hello”. Free, no subscription." },
    eng: { ru: "Swift, перехват клавиш через CGEventTap. Язык определяют словарь на 697 тысяч слов (фильтр Блума с точной сверкой) и N-граммы. 1310 автоматических проверок.", en: "Swift, key interception through CGEventTap. A 697K-word dictionary (a Bloom filter with exact confirmation) and n-grams detect the language. 1310 automated checks." },
    link: { href: same("https://shulgin.is-a.dev/store/qwerty/"), text: { ru: "Скачать", en: "Download" }, cta: "work-link-qwerty-switcher" },
    code: "https://github.com/Sanexxxx777/QwertySwitcher",
  },
  {
    id: "flagship-trading", tone: "night", wide: true, art: "speed",
    what: { ru: "Моя самая большая система", en: "My largest system" },
    title: { ru: "Торговая система", en: "Trading system" },
    plain: { ru: "Круглые сутки выставляет цены на двух биржах, следит за риском и зовёт меня, если что-то идёт не так. Заявка теперь доходит до биржи быстрее, чем человек успевает моргнуть.", en: "It quotes prices on two exchanges around the clock, watches the risk and calls me when something goes wrong. An order now reaches the exchange faster than a person can blink." },
    eng: { ru: "Маркет-мейкинг на биржах предсказаний. Исполнение на Python и Rust, одно соединение с рынком на всех ботов, казначейство, сверка позиций, алерты и ручной стоп. Методы закрыты намеренно.", en: "Market making on prediction markets. Execution in Python and Rust, one market connection feeding every bot, treasury, position reconciliation, alerts and a manual stop. Methods are closed on purpose." },
  },
  {
    id: "flood", tone: "water", art: "flood",
    what: { ru: "Сайт с эффектом", en: "A site with an effect" },
    title: { ru: "Затопи любой сайт", en: "Flood any website" },
    plain: { ru: "Введите адрес сайта и держите палец. Страница уйдёт под воду: заголовки всплывут, картинки утонут.", en: "Type a site's address and hold your finger. The page goes under water: headings float, images sink." },
    eng: { ru: "Cloudflare Worker открывает сайт в настоящем браузере, Matter.js считает плавучесть по трём точкам и волны на пружинах. 60 кадров в секунду на телефоне, 32 автотеста.", en: "A Cloudflare Worker opens the site in a real browser, Matter.js computes three-point buoyancy and spring-line waves. 60 fps on a phone, 32 automated tests." },
    link: { href: { ru: "/flood/?lang=ru", en: "/flood/?lang=en" }, text: { ru: "Затопить сайт", en: "Flood a site" }, cta: "flood-open", blank: true },
  },
  {
    id: "site-burn", tone: "ember", art: "shot", img: "/sites/burn.webp",
    alt: { ru: "Письмо на столе горит с краёв", en: "A letter on a desk burning from the edges" },
    what: { ru: "Сайт с эффектом", en: "A site with an effect" },
    title: { ru: "Сожги письмо", en: "Burn the letter" },
    plain: { ru: "Напишите тому, на кого злитесь, чиркните спичкой и сожгите лист. Текст никуда не отправляется.", en: "Write to whoever made you angry, strike a match and burn the sheet. The text is never sent anywhere." },
    eng: { ru: "Огонь считает собственный шейдер на WebGL2, без библиотек. Автотест перехватывает все запросы страницы и ищет в них слова письма.", en: "The fire is a hand-written WebGL2 shader with no libraries. An automated test captures every request and looks for the letter's words." },
    link: { href: same("https://shulgin.is-a.dev/burn/"), text: { ru: "Написать письмо", en: "Write a letter" }, cta: "work-link-burn", blank: true },
  },
  {
    id: "math", tone: "sun", wide: true, art: "math",
    what: { ru: "Открытый код", en: "Open source" },
    title: { ru: "12 раз принято в репозиторий Google DeepMind", en: "Merged into Google DeepMind's repository 12 times" },
    plain: { ru: "Google DeepMind собирает задачи математиков, записанные так, чтобы доказательство мог проверить компьютер. Мои записи туда приняли. Вот одна из них: если точки на прямой стоят не ближе 1 друг к другу, то пар на расстоянии ровно 1 всегда на одну меньше, чем точек.", en: "Google DeepMind collects maths problems written so that a computer can check the proof. My entries were accepted there. Here is one of them: put points on a line at least 1 apart, and the most pairs at a distance of exactly 1 is always one fewer than the points." },
    eng: { ru: "12 пул-реквестов в formal-conjectures: семь формализаций на Lean 4 (Эрдёш, Грин, Капланский, Гринфельд и Тао), ссылка на чужое формальное опровержение, три отметки о задачах, решённых другими, и чистка кода. Доказательства проверяет ядро Lean: 0 sorry, чистые аксиомы.", en: "12 pull requests in formal-conjectures: seven Lean 4 formalizations (Erdos, Green, Kaplansky, Greenfeld and Tao), a link to someone else's formal disproof, three updates on problems solved by others, and a cleanup. The Lean kernel checks the proofs: 0 sorry, clean axioms." },
    link: { href: { ru: proofHref("ru"), en: proofHref("en") }, text: { ru: "Проверить по ссылкам", en: "Check the links" }, cta: "work-link-proof" },
  },
  {
    id: "work-agent-graph-inspector", tone: "mint", art: "wideshot", img: "/cases/agent-graph-inspector/run.webp",
    alt: { ru: "Полосы времени: когда работал каждый из 25 ИИ-агентов", en: "Time bars showing when each of the 25 AI agents worked" },
    what: { ru: "Инструмент, открытый код", en: "Tool, open source" },
    title: same("Agent Graph Inspector"),
    plain: { ru: "25 ИИ-помощников делали одну задачу. Инструмент показывает, кто кого ждал и из-за кого всё шло медленно.", en: "25 AI helpers worked on one task. The tool shows who waited for whom and what slowed everyone down." },
    eng: { ru: "Собирает из журнала прогона одну HTML-страницу: граф, шкалу времени и критический путь. В демо 392 секунды работы агентов уложились в 85 по часам, из них 59 держат три узла.", en: "Turns a run journal into one HTML page: the graph, a wall-clock timeline and the critical path. In the demo 392 agent-seconds fit into 85 on the clock, and three nodes hold 59 of them." },
    link: { href: same("https://shulgin.is-a.dev/agent-graph-inspector/demo.html"), text: { ru: "Открыть демо", en: "Open the demo" }, cta: "work-link-agent-graph-inspector", blank: true },
    code: "https://github.com/Sanexxxx777/agent-graph-inspector",
  },
  {
    id: "game", tone: "fog", art: "wideshot", img: "/game/stonewake.jpg",
    alt: { ru: "Спящий остров Stonewake над облаками", en: "The sleeping island of Stonewake above the clouds" },
    what: { ru: "Игра в браузере, бета", en: "Browser game, beta" },
    title: same("Stonewake"),
    plain: { ru: "Это портфолио, только в виде игры. Каменный голем будит остров и по дороге находит мои проекты.", en: "This portfolio as a game. A stone golem wakes an island and finds my projects along the way." },
    eng: { ru: "Трёхмерный мир на Three.js и React Three Fiber. Идёт в браузере на компьютере и телефоне, ставить ничего не нужно.", en: "A 3D world on Three.js and React Three Fiber. Runs in the browser on desktop and phone, nothing to install." },
    link: { href: { ru: "/game/?lang=ru", en: "/game/?lang=en" }, text: { ru: "Играть", en: "Play" }, cta: "work-link-game", blank: true },
  },
];
/* rows already told as features: the index below skips them */
export const FEATURED = new Set(["mechta-tut", "horsesfarm", "qwerty-switcher", "burn", "agent-graph-inspector"]);
