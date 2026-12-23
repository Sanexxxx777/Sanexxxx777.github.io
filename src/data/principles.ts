import type { Principle } from "./types";

export const principles: Principle[] = [
  {
    tag: { ru: "Объём", en: "Scope" },
    num: "01",
    h: { ru: "Сначала договариваемся о «готово»", en: "Agree on done first" },
    p: {
      ru: "До кода договариваемся, что значит «готово»: что на входе, что на выходе, какие ограничения и как проверим.",
      en: "Before I write code we agree on what done means: what goes in, what comes out, the limits and how we check it.",
    },
  },
  {
    tag: { ru: "24/7", en: "24/7" },
    num: "02",
    h: { ru: "Сдаю работающее", en: "I hand over what works" },
    p: {
      ru: "Задача закрыта, когда программа работает у вас: выдерживает нагрузку, перезапуск и обрыв связи.",
      en: "A task is done when the software runs on your side: it holds the load, a restart and a dropped connection.",
    },
  },
  {
    tag: { ru: "Цифры", en: "Numbers" },
    num: "03",
    h: { ru: "Измеряю", en: "I measure" },
    p: {
      ru: "Если что-то «кажется медленным», сначала снимаю цифры. Нет прироста в цифрах, значит, и переделывать незачем.",
      en: "When something feels slow, I take the numbers first. If the numbers do not improve, there is no reason to rework it.",
    },
  },
  {
    tag: { ru: "Передача", en: "Handover" },
    num: "04",
    h: { ru: "Отдаю всё вам", en: "Everything stays with you" },
    p: {
      ru: "Вы получаете код, доступы и короткую инструкцию: что где работает, как перезапустить и что значит каждое уведомление.",
      en: "You get the code, the access and a short guide: what runs where, how to restart it and what each alert means.",
    },
  },
];
