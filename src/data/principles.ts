import type { Principle } from "./types";

/* How an order goes, step by step. The same promises as on /store/prosto/ and /hire/: change them together. */
export const principles: Principle[] = [
  {
    tag: { ru: "Разговор", en: "Talk" }, num: "01",
    h: { ru: "Вы пишете, что мешает", en: "You say what gets in the way" },
    p: { ru: "Своими словами или голосовым. Техническое задание не нужно.", en: "In your own words or as a voice message. No specification needed." },
  },
  {
    tag: { ru: "Цена", en: "Price" }, num: "02",
    h: { ru: "За день называю цену и срок", en: "Within a day I name the price and the date" },
    p: { ru: "Письменно и до начала работы. Если готовый сервис обойдётся дешевле, так и скажу.", en: "In writing, before any work starts. If a ready-made service is cheaper, I will say so." },
  },
  {
    tag: { ru: "Показ", en: "Demo" }, num: "03",
    h: { ru: "Вы пробуете рабочую версию", en: "You try a working version" },
    p: { ru: "На ваших данных, а не на картинке. Говорите, что поправить, пока всё легко менять.", en: "On your data, not in a picture. You say what to change while changes are easy." },
  },
  {
    tag: { ru: "Запуск", en: "Launch" }, num: "04",
    h: { ru: "Запускаю и отдаю всё вам", en: "I launch it and hand everything over" },
    p: { ru: "Код, доступы и домен ваши, к ним короткая инструкция, договор и чек. Ещё месяц правлю тексты, фото и цены без доплаты.", en: "The code, the access and the domain are yours, with a short guide and a receipt. For another month I update texts, photos and prices at no extra cost." },
  },
];
