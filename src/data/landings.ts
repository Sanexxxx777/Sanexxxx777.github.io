import type { Bi } from "./types";

/* One page per service for people who come from a search (26.12.2026): /<slug>/ in English and /ru/<slug>/ in Russian,
   built by scripts/service-pages.mjs. `svc` names the keys of services.ts the page stands for, the first one is
   the picture; its price, the text for the form and the package come from there.
   Every figure here is already on the site (field.ts, flagship.ts, /hire/, projects.ts): change them together.
   Trading page: no venues, no methods, no profit, no price (the owner's rule: the visitor writes instead). */
type Row = { h: Bi; p: Bi };
type Link = { href: Bi; text: Bi };
export type Landing = {
  slug: string;
  svc: [string, ...string[]];
  title: Bi;        // up to 60 characters
  desc: Bi;         // up to 160
  crumb: Bi;
  h1: Bi;
  lede: Bi;
  facts: { n: Bi; t: Bi }[];
  does_h: Bi;
  does: Row[];
  prices?: { what: Bi; price: number; term?: Bi; more?: Link }[];
  price_note?: Bi;
  qa: { q: Bi; a: Bi; link?: Link }[];
};
const b = (ru: string, en: string): Bi => ({ ru, en });
const same = (s: string): Bi => ({ ru: s, en: s });

export const landings: Landing[] = [
  {
    slug: "trading-software", svc: ["trading"],
    title: b("Торговый бот и копитрейдинг на DEX на заказ", "Custom trading bots and DEX copy trading software"),
    desc: b("Пишу торговый софт: находит сильные кошельки, повторяет их сделки через секунду и держит ваши лимиты. Работает на вашем сервере, ключи у вас.", "Trading software built to order: finds strong wallets, repeats their trades a second later and keeps your limits. Your server, your keys."),
    crumb: b("Торговый софт", "Trading software"),
    h1: b("Торговый софт, который слушается ваших правил", "Trading software that follows your rules"),
    lede: b("Поиск сильных кошельков, копирование сделок на децентрализованных биржах, боты под вашу стратегию. Правила задаёте вы, программа держится их круглые сутки.", "Wallet search, copy trading on decentralised exchanges, bots for your own strategy. You set the rules, the software keeps to them around the clock."),
    facts: [
      { n: b("1 секунда", "1 second"), t: b("обычная задержка копии за лидером", "the usual delay behind the leader") },
      { n: b("818 копий", "818 copies"), t: b("сверил с записями в блокчейне", "checked against the blockchain records") },
      { n: b("459 заявок", "459 orders"), t: b("в среднем по той же цене, что у лидера", "on average at the same price as the leader's") },
    ],
    does_h: b("Что умеет программа", "What the software does"),
    does: [
      { h: b("Находит, за кем идти", "Finds whom to follow"), p: b("Проверяет тысячи кошельков по истории их сделок. В одном таком прогоне программа разобрала 4961 кошелёк и 684 тысячи сделок за две недели. Отбор прошли 949.", "It checks thousands of wallets by the history of their trades. In one such run it went through 4,961 wallets and 684 thousand trades of two weeks. 949 passed.") },
      { h: b("Повторяет сделки", "Repeats the trades"), p: b("Лидер купил, и через секунду купили вы, той же долей счёта. Если за эту секунду цена ушла дальше вашего предела, программа сделку пропустит.", "The leader buys and a second later so do you, with the same share of the account. If the price has moved past your limit in that second, the software skips the trade.") },
      { h: b("Держит риск", "Keeps the risk"), p: b("Предел на одну монету, предел на сделку, стоп на день. Дневной стоп сработал, и до утра новых покупок не будет.", "A limit per coin, a limit per trade, a daily stop. Once the daily stop has worked, nothing is bought until morning.") },
      { h: b("Торгует по вашей стратегии", "Trades your own strategy"), p: b("Своя идея? Сначала проверим её на истории сделок, потом включим. Не заработала на истории? Скажу об этом до того, как вы рискнёте деньгами.", "Have an idea of your own? First we check it on the history of trades, then switch it on. If it did not work on history, I will say so before you risk any money.") },
      { h: b("Пишет в Telegram", "Reports in Telegram"), p: b("Сделки, ошибки и итог дня приходят сообщениями. Там же кнопка «Стоп».", "Trades, errors and the total of the day arrive as messages. The stop button is there too.") },
    ],
    qa: [
      { q: b("Сколько я заработаю?", "How much will I make?"), a: b("Не обещаю. Заработок зависит от рынка и от того, за кем вы идёте. Софт отвечает за скорость, точность и лимиты.", "I make no promises here. It depends on the market and on whom you follow. The software answers for speed, accuracy and limits.") },
      { q: b("Кто держит деньги и ключи?", "Who holds the money and the keys?"), a: b("Вы. Программа работает на вашем сервере, ключи от кошелька остаются у вас. Код после сдачи тоже ваш.", "You do. The software runs on your server and the wallet keys stay with you. After the handover the code is yours too.") },
      { q: b("Можно сначала попробовать без денег?", "Can I try it without money first?"), a: b("Да. Сначала программа только пишет, что купила бы и почему. Вы смотрите на её решения и сами включаете настоящие сделки.", "Yes. At first the software only writes what it would buy and why. You look at its decisions and switch the real trades on yourself.") },
      { q: b("С какими биржами работает?", "Which exchanges does it work with?"), a: b("С децентрализованными. Напишите, где торгуете вы. Проверю, что там можно сделать программой, и отвечу честно.", "With decentralised ones. Tell me where you trade. I will check what a program can do there and answer honestly.") },
      { q: b("На чём это написано?", "What is it written in?"), a: b("На Python. Там, где счёт идёт на миллисекунды, на Rust. В моей собственной системе это сократило отправку заявки с 290–596 до 18–41 миллисекунды.", "In Python. Where milliseconds count, in Rust. In my own system that cut order submission from 290-596 to 18-41 milliseconds."), link: { href: b("/ru/#flagship-trading", "/#flagship-trading"), text: b("Как устроена моя система", "How my own system is built") } },
      { q: b("Вы сами этим пользуетесь?", "Do you use it yourself?"), a: b("Да, мои торговые системы круглосуточно работают на моих деньгах. Методы не публикую, об устройстве расскажу в разговоре.", "Yes, my trading systems run around the clock on my own money. I do not publish the methods, but I will talk you through how it is built.") },
    ],
  },
  {
    slug: "telegram-bots-crm", svc: ["bot", "leads"],
    title: b("Бот для Telegram и MAX с заявками в amoCRM на заказ", "Telegram bots that put leads straight into your CRM"),
    desc: b("Бот отвечает клиентам, записывает их и кладёт заявку вместе с перепиской прямо в amoCRM, без посредника. Пример: бот турагентства на 600 человек.", "A bot that answers clients, books them and puts every request with the whole chat into your CRM. A direct link, no per-operation fees. From $119."),
    crumb: b("Боты и CRM", "Bots and CRM"),
    h1: b("Бот ответит клиенту и сам занесёт заявку в CRM", "The bot answers your client and files the request itself"),
    lede: b("Работает в Telegram и MAX. Расспрашивает, записывает на время, напоминает накануне. Вам остаётся готовая заявка со всей перепиской.", "Lives in Telegram or another messenger. Asks the questions, books a time, sends a reminder the day before. You get a finished request with the whole chat."),
    facts: [
      { n: b("600 человек", "600 people"), t: b("в MAX-боте турагентства, который я сдал", "in the messenger bot I delivered to a travel agency") },
      { n: b("0 ₽", "$0"), t: b("посреднику за каждую заявку: связка прямая", "to a middleman per request: the link is direct") },
      { n: b("1 карточка", "1 card"), t: b("в CRM: контакт, ответы и вся переписка", "in the CRM: the contact, the answers and the whole chat") },
    ],
    does_h: b("Что бот берёт на себя", "What the bot takes over"),
    does: [
      { h: b("Расспрашивает и записывает", "Asks and books"), p: b("Задаёт ваши вопросы, предлагает время, напоминает о встрече накануне. Ночью тоже.", "It asks your questions, offers a time and reminds about the visit the day before. At night too.") },
      { h: b("Заносит заявку в CRM", "Files the request in the CRM"), p: b("Контакт, ответы и переписка сразу в карточке клиента. Переписывать руками больше не нужно.", "The contact, the answers and the chat go straight into the client's card. No more copying by hand.") },
      { h: b("Собирает заявки отовсюду", "Collects requests from everywhere"), p: b("Сайт, чаты, почта и таблицы складываются в одно место. Сколько пришло и откуда, видно в Telegram.", "The site, chats, email and spreadsheets end up in one place. How many came and from where is visible in Telegram.") },
      { h: b("Рассылает новости", "Sends the news"), p: b("Только тем, кто согласился, и с кнопкой отписки.", "Only to those who agreed, with an opt-out button.") },
      { h: b("Не теряет сообщения", "Loses no messages"), p: b("Пропала связь с Telegram? Бот отправит ещё раз сам.", "Connection to Telegram lost? The bot sends the message again by itself.") },
    ],
    prices: [
      { what: b("Бот, который принимает заявки", "A bot that takes requests"), price: 119 },
      { what: b("Заявки из всех мест в одну CRM", "Requests from everywhere in one CRM"), price: 89 },
      { what: b("Чат с ИИ на сайте, отвечает по вашим материалам", "An AI chat on your site that answers from your materials"), price: 89 },
    ],
    price_note: b("Точную цену назову до начала работы, и для оговорённого объёма она не изменится.", "I name the exact price before the start, and it does not change for the agreed scope."),
    qa: [
      { q: b("А если у меня не amoCRM?", "What if I use another CRM?"), a: b("Подойдёт любая, к которой можно подключить программу. Проверю вашу до начала работы и скажу, что получится.", "Any CRM a program can connect to will do. I check yours before we start and tell you what is possible.") },
      { q: b("Чем это лучше сервисов-посредников?", "How is this better than a connector service?"), a: b("Посредник берёт плату за каждую операцию, и чем больше заявок, тем дороже. Прямую связку вы оплачиваете один раз. Если готовый сервис обойдётся дешевле, так и скажу.", "A connector charges per operation: the more requests, the higher the bill. A direct link is paid for once. If a ready-made service is cheaper for you, I will say so.") },
      { q: b("Боту нужна нейросеть?", "Does the bot need AI?"), a: b("Не всегда. Чтобы записать клиента, хватает понятных вопросов и кнопок. ИИ нужен, когда бот отвечает на вопросы по вашим материалам. Сложное он передаст человеку.", "Not always. Clear questions and buttons are enough to book a client. AI helps when the bot answers questions from your materials. It hands the hard ones to a person.") },
      { q: b("Где лежат данные клиентов?", "Where is the client data kept?"), a: b("В вашей CRM и на вашем сервере. Доступы и код остаются у вас.", "In your CRM and on your server. The access and the code stay with you.") },
      { q: b("Можно посмотреть похожую работу?", "Can I see similar work?"), a: b("Да, два бота для турагентства: анкета, рассылка и прямая связка с amoCRM.", "Yes, two bots for a travel agency: a questionnaire, broadcasts and a direct link to the CRM."), link: { href: b("/ru/#travel", "/#travel"), text: b("Как они устроены", "How they work") } },
    ],
  },
  {
    slug: "ai-code-repair", svc: ["repair"],
    title: b("Доработка сайта после Cursor, Lovable и Bolt", "Fix an app built with Cursor, Lovable or Bolt"),
    desc: b("Нейросеть собрала сайт или приложение, а оно ломается? Разберу, закрою дыры, исправлю ошибки и запущу. От $119, есть открытый пример разбора.", "AI built your app and it keeps breaking? I review it, close the holes, fix the bugs and launch it. From $119, with a public sample review."),
    crumb: b("Починка после нейросети", "Repair after AI"),
    h1: b("Нейросеть собрала, а оно ломается? Доведу до ума", "AI built it and it keeps breaking? I will finish it"),
    lede: b("Cursor, Lovable или Bolt довели проект до «почти работает». Дальше нужен человек: найти причину, закрыть дыры и запустить.", "Cursor, Lovable or Bolt got the project to “almost works”. From here it takes a person: find the cause, close the holes and launch."),
    facts: [
      { n: b("Сначала разбор", "Review first"), t: b("что спасать, а что проще переделать", "what to save and what is easier to redo") },
      { n: b("1 список", "1 list"), t: b("исправлений понятными словами", "of fixes in clear words") },
      { n: b("12 раз", "12 times"), t: b("мой код приняли в репозиторий Google DeepMind", "my code was merged into Google DeepMind's repository") },
    ],
    does_h: b("Что проверяю и чиню", "What I check and fix"),
    does: [
      { h: b("Секретные ключи", "Secret keys"), p: b("Ключ, забытый в коде страницы, видит любой посетитель. Убираю такие ключи и помогаю заменить их на новые.", "A key left in the page code is visible to any visitor. I remove such keys and help you replace them with new ones.") },
      { h: b("Вход и доступ", "Sign-in and access"), p: b("Проверяю, что чужой кабинет нельзя открыть, просто поменяв номер в адресе.", "I check that nobody can open another person's account just by changing a number in the address.") },
      { h: b("Формы и заявки", "Forms and requests"), p: b("Заявка должна дойти до вас. Если не дошла, человек должен об этом узнать.", "A request has to reach you. If it did not, the person has to know.") },
      { h: b("Ошибки", "Bugs"), p: b("Нахожу причину, исправляю её и показываю проверкой, что больше не ломается.", "I find the cause, fix it and show with a check that it no longer breaks.") },
      { h: b("Телефон и скорость", "Phones and speed"), p: b("Смотрю на узких экранах и слабой связи, а не только на своём ноутбуке.", "I look at narrow screens and slow connections, not only at my own laptop.") },
      { h: b("Запуск", "Launch"), p: b("Домен, сервер, резервные копии и сигнал в Telegram, если что-то упало.", "The domain, the server, backups and a Telegram alert if something goes down.") },
    ],
    prices: [
      { what: b("Починка проекта из нейросети", "Repair of an AI-built project"), price: 119, more: { href: b("/store/case-audit/", "/store/case-audit/en/"), text: b("Пример разбора", "A sample review") } },
      { what: b("Ускорение сайта, замеры до и после", "A faster site, measured before and after"), price: 49 },
      { what: b("Защита сервера", "Server safety"), price: 49 },
    ],
    price_note: b("Большой проект сначала смотрю и только потом называю цену. Начинаю, когда вы согласны.", "I look at a big project first and name the price after that. I start once you agree."),
    qa: [
      { q: b("Не проще ли переписать с нуля?", "Is it not easier to rewrite it?"), a: b("Иногда проще, и тогда я так и скажу. Но чаще живое ядро есть, и чинить его дешевле, чем начинать заново.", "Sometimes it is, and then I will say so. More often there is a working core, and fixing it costs less than starting over.") },
      { q: b("Что прислать, чтобы вы оценили?", "What should I send for an estimate?"), a: b("Ссылку на сайт и пару слов о том, что ломается. Если есть код, доступ к нему. За день отвечу, возьмусь ли, сколько это стоит и когда будет готово.", "A link to the site and a couple of words about what breaks. If there is code, access to it. Within a day you will know whether I take it, what it costs and when it is ready.") },
      { q: b("Как выглядит разбор?", "What does the review look like?"), a: b("Находка, как она обнаружена, чем доказана, что исправлено и как проверено. Пример открыт: я разобрал собственный сайт и нашёл в нём настоящую ошибку.", "The finding, how it was found, the proof, the fix and how it was checked. The sample is public: I reviewed my own site and found a real bug in it."), link: { href: b("/store/case-audit/", "/store/case-audit/en/"), text: b("Открыть пример", "Open the sample") } },
      { q: b("Вы сами пишете с нейросетью?", "Do you use AI yourself?"), a: b("Да, каждый день. Разница в проверках: каждое исправление подтверждаю тестом или замером, а не словами «готово».", "Yes, every day. The difference is in the checks: every fix is confirmed by a test or a measurement, not by the word “done”.") },
      { q: b("Что останется у меня?", "What stays with me?"), a: b("Код, домен, доступы и короткая инструкция. Дальше можно продолжать со мной, с другим разработчиком или с той же нейросетью.", "The code, the domain, the access and a short guide. You can go on with me, with another developer or with the same AI.") },
    ],
  },
  {
    slug: "websites", svc: ["site", "wow"],
    title: b("Сайт для бизнеса, который вы правите сами", "Business websites you can edit yourself"),
    desc: b("Сайт под ваше дело, а не шаблон: цены, тексты и фото меняете сами с телефона, заявки приходят в Telegram. Живые примеры с отзывами. От $79.", "A website made for your business, not a template: you change prices, texts and photos yourself, requests arrive in Telegram. Live examples. From $79."),
    crumb: b("Сайты", "Websites"),
    h1: b("Сайт, который вы правите сами, хоть с телефона", "A website you edit yourself, even from a phone"),
    lede: b("Придумываю вид под ваше дело, пишу тексты, запускаю. Дальше цены, фото и новости меняете вы: вход по коду из почты, программист не нужен.", "I design it for your business, write the texts and launch it. From then on you change prices, photos and news: sign in with a code from email, no developer needed."),
    facts: [
      { n: b("2–4 дня", "2 to 4 days"), t: b("на сайт в одну страницу", "for a one-page website") },
      { n: b("1 месяц", "1 month"), t: b("правлю тексты, фото и цены без доплаты", "of changes to texts, photos and prices at no extra cost") },
      { n: b("Всё ваше", "All yours"), t: b("код, домен и доступы", "the code, the domain and the access") },
    ],
    does_h: b("Что вы получите", "What you get"),
    does: [
      { h: b("Вид под ваше дело", "A look of your own"), p: b("Конный двор не похож на антикафе, и сайты у них разные. Готовых шаблонов не беру.", "A horse yard is not an anticafe, and their sites are different too. I do not start from templates.") },
      { h: b("Правки без программиста", "Edits without a developer"), p: b("Меняете цену или фото, нажимаете «Сохранить», и сайт обновился. Фото сожмётся само, прошлая версия останется в запасе.", "You change a price or a photo, press Save, and the site is updated. The photo shrinks by itself and the previous version is kept.") },
      { h: b("Заявки в Telegram", "Requests in Telegram"), p: b("Посетитель оставил заявку, и она сразу у вас.", "A visitor leaves a request and it reaches you right away.") },
      { h: b("Готовность к поиску", "Ready for search"), p: b("Понятные заголовки, быстрая загрузка, карта сайта и разметка для Google, Яндекса и ИИ. Место в выдаче не обещаю: его решает поисковик.", "Clear titles, fast loading, a site map and markup for Google and AI search. I do not promise a position: the search engine decides that.") },
      { h: b("Вау, если нужно", "Wow, if you want it"), p: b("Страница может уйти под воду, загореться от спички или вырасти городом из клавиш. Персонаж приживётся и на готовом сайте.", "A page can sink, burn from a match or grow into a town of keycaps. A character can move into a site you already have.") },
    ],
    prices: [
      { what: b("Сайт в одну страницу", "A one-page website"), price: 79, term: b("2–4 дня", "2 to 4 days") },
      { what: b("Живой персонаж на сайт", "A living character for your site"), price: 49, term: b("2–4 дня", "2 to 4 days") },
      { what: b("История продукта из 24 000 частиц", "Your product story told by 24,000 particles"), price: 119, term: b("4–6 дней", "4 to 6 days"), more: { href: b("/store/case-demo/", "/store/case-demo/en/"), text: b("Живое демо", "Live demo") } },
    ],
    price_note: b("Редактор и дополнительные разделы считаю отдельно. Цену вау-сайта называю после разговора: всё зависит от сцены.", "The editor and extra sections are priced separately. For a wow site I name the price after we talk: it all depends on the scene."),
    qa: [
      { q: b("Чем это лучше конструктора?", "How is it better than a site builder?"), a: b("Не всегда лучше. Если вам хватит готового шаблона, так и скажу. Свой сайт нужен, когда важно не быть похожим на соседей, не зависеть от чужого тарифа и менять всё самому.", "Not always better. If a ready template is enough for you, I will say so. Your own site makes sense when you do not want to look like everyone else, depend on someone's plan or ask a developer for every change.") },
      { q: b("Что нужно от меня?", "What do you need from me?"), a: b("Рассказать о деле и прислать фотографии, какие есть. Технического задания не нужно, можно голосовым.", "Tell me about the business and send the photos you have. No specification needed, a voice message is fine.") },
      { q: b("Как меняются цены и фото?", "How do I change prices and photos?"), a: b("Открываете страницу входа, получаете код на почту, правите текст или загружаете фото. Пароль помнить не нужно.", "You open the sign-in page, get a code by email, edit the text or upload a photo. No password to remember.") },
      { q: b("Сайт не нарушит закон о персональных данных?", ""), a: b("Сразу делаю форму с согласием и страницу о данных. А ваш нынешний сайт можно проверить бесплатно, это минута.", ""), link: { href: b("/check/", ""), text: b("Проверить сайт", "") } },
      { q: b("А если сайт уже есть?", "What if I already have a site?"), a: b("Посмотрю, что мешает: скорость, телефон, тексты, форма. Иногда хватает правок, и новый сайт не нужен.", "I will look at what gets in the way: speed, phones, texts, the form. Sometimes a few changes are enough and you do not need a new site.") },
    ],
  },
  {
    slug: "ai-agents", svc: ["reports", "posts"],
    title: b("ИИ-помощник для бизнеса: следит и докладывает", "AI assistants that watch, sort and report"),
    desc: b("ИИ-помощник следит за ценами и новостями, разбирает письма и документы, отвечает по вашим материалам и пишет вам только главное. От $79.", "An AI assistant that watches prices and news, sorts email and documents, answers from your materials and tells you only what matters. From $79."),
    crumb: b("ИИ-помощники", "AI assistants"),
    h1: b("Помощник, который следит и докладывает главное", "An assistant that keeps watch and reports what matters"),
    lede: b("Обходит сайты и цены, читает письма и документы, собирает отчёт. Вам приходит короткое сообщение, только если что-то изменилось.", "It checks sites and prices, reads emails and documents, puts a report together. You get a short message, and only when something has changed."),
    facts: [
      { n: b("3 помощника", "3 assistants"), t: b("сданы заказчикам: переводы, отчёты, соцсети", "delivered to clients: transfers, reports, social media") },
      { n: b("7 систем", "7 systems"), t: b("моих собственных работают без присмотра", "of my own run unattended") },
      { n: b("100+ постов", "100+ posts"), t: b("выпустил мой контент-завод", "published by my content factory") },
    ],
    does_h: b("Что ему можно поручить", "What you can hand over"),
    does: [
      { h: b("Следить", "Watch"), p: b("Цены конкурентов, наличие, новости, тендеры, упоминания. Берёт только открытые источники.", "Competitors' prices, stock, news, tenders, mentions. Public sources only.") },
      { h: b("Разбирать", "Sort"), p: b("Письма, документы, анкеты: достаёт нужное и раскладывает по таблице или CRM.", "Emails, documents, forms: it takes out what matters and puts it into a spreadsheet or a CRM.") },
      { h: b("Отвечать", "Answer"), p: b("Чат на сайте отвечает клиентам по вашим материалам. Сложный вопрос передаёт человеку.", "A chat on your site answers clients from your materials. A hard question goes to a person.") },
      { h: b("Писать", "Write"), p: b("Утром одна тема, вечером посты на пяти площадках вашим голосом. Любой пост можно снять заранее.", "One topic in the morning, posts on five platforms in your voice by evening. You can stop any post in advance.") },
      { h: b("Проверять себя", "Check itself"), p: b("Помощник показывает, откуда взял цифру. Письма клиентам и оплату оставляет на ваше подтверждение.", "The assistant shows where a figure came from. Emails to clients and payments wait for your approval.") },
    ],
    prices: [
      { what: b("Сбор данных и отчёты", "Data collection and reports"), price: 79 },
      { what: b("Чат с ИИ для сайта", "An AI chat for your site"), price: 89 },
      { what: b("Панель с живыми цифрами", "A dashboard with live figures"), price: 119 },
      { what: b("Контент-завод", "Content factory"), price: 250, more: { href: b("/store/factory/", "/store/factory/en/"), text: b("Как он устроен", "How it works") } },
      { what: b("Контур для ИИ-агента, который пишет код", "A harness for an AI agent that writes code"), price: 290, more: { href: same("/store/agents/"), text: b("Что внутри", "What is inside (in Russian)") } },
    ],
    price_note: b("Работу нейросети вы оплачиваете её поставщику напрямую. Примерную сумму в месяц назову до начала.", "You pay the AI provider directly for its work. I will name the rough monthly sum before we start."),
    qa: [
      { q: b("А если нейросеть ошибётся?", "What if the AI gets it wrong?"), a: b("Ошибается любая, поэтому на слово ей не верим. Цифры помощник берёт из источника и показывает его, а всё, что нельзя отменить, делает только после вашего «да».", "Any of them can, so we do not take its word for it. The assistant takes figures from a source and shows it, and does nothing irreversible without your yes.") },
      { q: b("Куда уходят мои данные?", "Where does my data go?"), a: b("Скажу до начала: что увидит нейросеть, где это хранится и кто имеет доступ. Лишнего ей не отправляем.", "I tell you before we start: what the AI will see, where it is stored and who has access. Nothing extra is sent to it.") },
      { q: b("Чем это отличается от обычного чат-бота?", "How is this different from a chatbot?"), a: b("Чат-бот ждёт вопроса. Помощник сам выходит на работу по расписанию, проверяет и пишет вам, если нашёл важное.", "A chatbot waits for a question. An assistant goes to work on a schedule, checks things and writes to you when it finds something important.") },
      { q: b("Можно посмотреть готовых?", "Can I see finished ones?"), a: b("Сторож переводов и сборщик отчётов описаны на главной: простыми словами и отдельно для инженеров.", "The transfer watcher and the report writer are described on the home page: in plain words and separately for engineers."), link: { href: b("/ru/#work-hub-research", "/#work-hub-research"), text: b("Посмотреть", "Take a look") } },
      { q: b("Вы делаете инструменты и для разработчиков?", "Do you make tools for developers too?"), a: b("Да. Мой открытый Agent Graph Inspector превращает журнал работы ИИ-агентов в карту: видно, кто кого ждал и на чём ушло время.", "Yes. My open-source Agent Graph Inspector turns the log of an AI agent run into a map: who waited for whom and where the time went."), link: { href: same("/cases/agent-graph-inspector/"), text: b("Разбор на английском", "Read the case") } },
    ],
  },
];

/* words shared by all service pages */
export const landingUi = {
  home: b("Главная", "Home"),
  ask: b("Обсудить задачу", "Discuss a project"),
  tg: b("Написать в Telegram", "Write on Telegram"),
  price_h: b("Сколько это стоит", "What it costs"),
  from: b("от", "from"),
  how_h: b("Как идёт работа", "How the work goes"),
  qa_h: b("Что обычно спрашивают", "What people usually ask"),
  other_h: b("Другие клавиши", "Other keys"),
  order_h: b("Расскажите, что нужно", "Tell me what you need"),
  order_p: b("За день отвечу, возьмусь ли, сколько это стоит и когда будет готово.", "Within a day you will know whether I take it, what it costs and when it is ready."),
  order_talk: b("За день отвечу и расскажу, как это можно сделать.", "Within a day I will reply and tell you how it can be done."),
  day_h: b("Посмотрите один её день", "See one day of it"),
  day_p: b("Лидер торгует, программа повторяет за ним. Меняйте правила и смотрите, что она купит, а от чего откажется. День учебный, сделки придуманы.", "The leader trades and the software follows. Change the rules and see what it buys and what it refuses. A training day with invented deals."),
  day_go: b("Открыть день программы", "Open the day"),
  live_h: b("Живые сайты заказчиков", "Clients' live websites"),
  wow_h: b("Сайты, которые отправляют друзьям", "Sites people send to friends"),
  open: b("Открыть", "Open"),
} as const;

/* the client sites on /websites/: words are their owners' own, as on /hire/ */
export const clientSites = [
  { img: "/sites/mechta.webp", href: "https://me4tut.ru/", name: b("Антикафе «Мечта Тут»", "Mechta Tut anticafe"), quote: b("Вот теперь идеальный сайт, реально. Сто из десяти.", "Now this is the perfect site, really. A hundred out of ten."), by: b("Василий, владелец", "Vasily, owner (translated)") },
  { img: "/sites/horsesfarm.webp", href: "http://horsesfarm.ru/", name: b("Конный двор «Сержантово»", "Serzhantovo Horse Yard"), quote: b("Люди со стороны говорят: сайт прям крутой.", "People say from the outside that the site is really cool."), by: b("Алёна, владелица", "Alyona, owner (translated)") },
  { img: "/sites/tanyabunina.webp", href: "http://tanyabunina.ru/", name: b("Курс Татьяны Буниной", "Tatyana Bunina's course"), quote: b("", ""), by: b("Пятнадцать уроков, тарифы, видео и запись", "Fifteen lessons, tariffs, videos and sign-up") },
];
export const wowSites = [
  { img: "/sites/studio.webp", href: b("/studio/?lang=ru", "/studio/?lang=en"), name: b("Сайт-фильм студии", "A studio's site-film"), p: b("Обведите кольцо, и страница треснет на кадры.", "Close the ring and the page cracks into frames.") },
  { img: "/sites/burn.webp", href: same("/burn/"), name: b("Сожги письмо", "Burn the Letter"), p: b("Напишите то, что злит, чиркните спичкой и отпустите.", "Write down what makes you angry, strike a match and let it go.") },
  { img: "/scene/field.webp", href: b("/ru/#trading", "/#trading"), name: b("Поле из 4961 клавиши", "A field of 4,961 keys"), p: b("Сцена на главной: за каждой клавишей кошелёк трейдера.", "The scene on the home page: a trader's wallet behind every key.") },
];
