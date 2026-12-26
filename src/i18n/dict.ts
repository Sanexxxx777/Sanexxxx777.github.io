export type Lang = "ru" | "en";

/* language = URL (scripts/static-lang.mjs): /proof/ is English, /hire/ and /cv/ are Russian, the other one has its own address */
export const cvHref = (lang: Lang) => (lang === "ru" ? "/cv/" : "/cv/en/");
export const hireHref = (lang: Lang) => (lang === "ru" ? "/hire/" : "/hire/en/");
export const proofHref = (lang: Lang) => (lang === "ru" ? "/ru/proof/" : "/proof/");

/* Static UI strings. RU keeps the typographic dash (—) sparingly.
   EN never uses an em-dash (design rule): hyphen only. Content lives in /data. */
export const UI = {
  ru: {
    /* header: only what a visitor needs to get around; lab/proof are pages, not anchors */
    nav: {
      home: "Главная", services: "Услуги", works: "Работы", proof: "Открытый код", cv: "Резюме", game: "Игра", method: "Как я работаю", contact: "Связь",
      websites: "Сайты", films: "Ролики", releases: "Хроника",
    },
    nav_hire: "Заказать",
    nav_store: "Магазин",
    hero_eyebrow: "ИНЖЕНЕР: ИИ И БЭКЕНД · GMT+10 · ОТКРЫТ К НАЙМУ И ЗАКАЗАМ",
    tao_link: "комментарий Тао",
    hero_name: "Александр Шульгин",
    hero_l1: "Делаю сайты, ботов",
    hero_l2: "и программы, которые",
    hero_l3: "работают сами",
    hero_lede: "Беру задачу словами и отдаю систему, которая работает без меня: боты, автоматизация, ИИ-агенты, торговые системы.",
    /* primary CTA opens a Telegram chat with this text prefilled (konsilium 24.11: conversation, not another page) */
    hero_tg_text: "Здравствуйте, Александр! Задача: ",
    flag_title: "Маркет-мейкинг на биржах предсказаний",
    flag_lede: "Торговая инфраструктура на двух биржах в штатном режиме без оператора: котирование ликвидности, казначейство, позиции и риск, алерты и ручной стоп. Своя low-latency инфраструктура и контур ресёрча, весь стек на мне.",
    flood_alt: "Страница этого сайта уходит под воду: строки и кнопки отклеиваются и плавают",

    c_lead_p: "Открыт к ролям AI/LLM и Python-бэкенд. Около двух лет практики: свои продукты в проде, торговые системы и работа для заказчиков. Незнакомое осваиваю быстро и довожу до прода.",
    cm: {
      format_h: "Формат", format_v: "Full-time · контракт · фриланс", format_p: "Удалённо или офис. Готов к релокации: EU, Азия, ОАЭ.",
      focus_h: "Задачи", focus_v: "AI / Backend / Automation", focus_p: "Python-бэкенд, LLM-интеграции и агенты, боты и автоматизация, crypto/web3-данные, сайты.",
      lang_h: "Языки", lang_v: "RU · EN", lang_p: "Русский родной. Английский: документация, код и переписка свободно, к звонку-проверке готов.",
    },

    foot: "© 2026 Александр Шульгин",
    foot_nav: { store: "Магазин", proof: "Открытый код", cv: "Резюме", check: "Проверка сайта", llms: "Для ИИ-агентов", privacy: "Политика конфиденциальности", src: "Исходник сайта" },
  },

  en: {
    nav: {
      home: "Home", services: "Services", works: "Work", proof: "Open source", cv: "CV", game: "Game", method: "How I work", contact: "Contact",
      websites: "Sites", films: "Films", releases: "Timeline",
    },
    nav_hire: "Start a project",
    nav_store: "Store",
    hero_eyebrow: "AI & BACKEND ENGINEER · GMT+10 · AVAILABLE FOR ROLES AND PROJECTS",
    tao_link: "Tao's comment",
    hero_name: "Aleksandr Shulgin",
    hero_l1: "I build websites, bots",
    hero_l2: "and software that run",
    hero_l3: "on their own",
    hero_lede: "Describe what you need in plain words and get back a system that runs without me: bots, automation, AI agents, trading systems.",
    hero_tg_text: "Hi Aleksandr! My task: ",
    flag_title: "Market-Making on Prediction Markets",
    flag_lede: "Trading infrastructure on two exchanges, running unattended in normal operation: liquidity quoting, treasury, positions and risk, alerts and a manual stop. Custom low-latency infrastructure and a research loop, the whole stack on me.",
    flood_alt: "A page of this site goes under water: lines and buttons come loose and float",

    c_lead_p: "Open to AI/LLM and Python backend roles. About two years of hands-on work: my own products in production, trading systems and client projects. I pick up the unfamiliar fast and ship it.",
    cm: {
      format_h: "Format", format_v: "Full-time · contract · freelance", format_p: "Remote or on-site. Open to relocation: EU, Asia, UAE.",
      focus_h: "Focus", focus_v: "AI / Backend / Automation", focus_p: "Python backend, LLM integrations and agents, bots and automation, crypto/web3 data, websites.",
      lang_h: "Languages", lang_v: "RU · EN", lang_p: "Native Russian. English: docs, code and written communication with ease; happy to do a screening call.",
    },

    foot: "© 2026 Aleksandr Shulgin",
    foot_nav: { store: "Store", proof: "Open source", cv: "CV", check: "Site check", llms: "For AI agents", privacy: "Privacy policy", src: "Site source" },
  },
};

export const META = {
  ru: {
    title: "Александр Шульгин: сайты, боты, ИИ и торговый софт",
    desc: "Делаю сайты, ботов и программы для бизнеса. ИИ и бэкенд-инженер: 12 раз принят код в репозиторий Google DeepMind, 7 систем работают без присмотра.",
    ogt: "Александр Шульгин: сайты, боты и программы, которые работают сами",
    ogd: "Работы простыми словами и отдельно для инженеров. 12 раз принят код в репозиторий Google DeepMind, 7 систем работают без присмотра.",
    alt: "Делаю сайты, ботов и программы, которые работают сами. Александр Шульгин, ИИ и бэкенд-инженер.",
    locale: "ru_RU",
  },
  en: {
    title: "Aleksandr Shulgin: websites, bots, AI, trading software",
    desc: "I build websites, bots and software for businesses. AI and backend engineer: 12 PRs merged into Google DeepMind's repository, 7 systems running unattended.",
    ogt: "Aleksandr Shulgin: websites, bots and software that run on their own",
    ogd: "Every work told twice: in plain words and for engineers. 12 PRs merged into Google DeepMind's repository, 7 systems running unattended.",
    locale: "en_US",
  },
} as const;
