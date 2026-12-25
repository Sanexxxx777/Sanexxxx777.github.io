/* Copy of the trading scene (WalletField). Numbers are my own records:
   finder run of September 2026: 4961 wallets, 684 145 positions in two weeks, 949 passed the filter;
   copy bot journal: the median delay after the leader is 1 second, 818 of 861 copies were found and matched on chain;
   order copier, 30.09-11.11.2026: 459 orders, volume-weighted price equal to the leader's.
   No profit is promised and no venue is named: keep it that way. */
export const field = {
  line1: { ru: "За каждой клавишей кошелёк трейдера", en: "Behind every key there is a trader's wallet" },
  sub1: { ru: "Их 4961. Моя программа смотрит, как каждый из них торгует.", en: "There are 4,961 of them. My software watches how each one trades." },
  line2: { ru: "осталось после проверки", en: "left after the check" },
  sub2: { ru: "Программа разобрала 684 тысячи сделок за две недели и погасила тех, за кем идти не стоит.", en: "The software went through 684 thousand trades of two weeks and put out everyone not worth following." },
  lead: { ru: "Лидер", en: "Leader" },
  you: { ru: "Вы", en: "You" },
  s: { ru: "с", en: "s" },
  h: { ru: "Лидер в сделке. Через секунду и вы", en: "The leader is in. A second later, so are you" },
  p: { ru: "Пишу торговый софт на заказ: ищет сильные кошельки, повторяет их сделки на децентрализованных биржах и следит за риском.", en: "I build trading software to order: it finds strong wallets, repeats their trades on decentralised exchanges and watches the risk." },
  press: { ru: "Нажать за лидера", en: "Press for the leader" },
  want: { ru: "Хочу такой софт", en: "I want software like this" },
  facts: [
    { n: { ru: "1 секунда", en: "1 second" }, t: { ru: "обычная задержка копии за лидером", en: "the usual delay between the leader and the copy" } },
    { n: { ru: "818 копий", en: "818 copies" }, t: { ru: "сверил с записями в блокчейне", en: "checked against the blockchain records" } },
    { n: { ru: "459 заявок", en: "459 orders" }, t: { ru: "в среднем по той же цене, что у лидера", en: "on average at the same price as the leader's" } },
  ],
  fair: { ru: "Заработок зависит от того, за кем идти. Софт отвечает за скорость, точность и лимиты.", en: "What you earn depends on whom you follow. The software answers for speed, accuracy and limits." },
} as const;
