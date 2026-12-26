/* Words of the "one day of the software" block (CopyDay). The day is invented and says so; the three rules exist in the
   working bots. No venue is named and no profit is promised: keep it that way. */
type Bi = { ru: string; en: string };
const b = (ru: string, en: string): Bi => ({ ru, en });
export const day = {
  h: b("Один день программы", "One day of the software"),
  p: b("Лидер торгует, программа повторяет за ним по вашим правилам. Поменяйте правило и посмотрите, что она сделает.", "The leader trades and the software repeats it by your rules. Change a rule and see what it does."),
  lead: b("Лидер", "Leader"), you: b("Вы", "You"),
  rules_h: b("Ваши правила", "Your rules"),
  cap: b("На одну монету не больше", "Per coin, no more than"),
  slip: b("Не покупать, если цена ушла на", "Do not buy if the price moved by"),
  stop: b("Остановиться, если за день минус", "Stop for the day at a loss of"),
  msg_h: b("Что пришло в Telegram", "What came to Telegram"),
  sum_h: b("Итог дня", "The day in total"),
  with: b("по вашим правилам", "by your rules"), without: b("без правил", "without rules"),
  again: b("Показать день ещё раз", "Play the day again"),
  want: b("Обсудить такой софт", "Talk about software like this"),
  yours: [b("Работает на вашем сервере", "Runs on your server"), b("Ключи от кошелька у вас", "You keep the wallet keys"), b("Исходный код ваш", "The source code is yours"), b("Кнопка «Стоп» в Telegram", "A stop button in Telegram")],
  fair: b("День учебный, сделки придуманы. Правила такие же, как в моих рабочих ботах. В удачный день они срежут и часть прибыли.", "A training day with invented deals. The rules are the ones my working bots follow. On a lucky day they cut some of the profit too."),
  ask: b("Нужен торговый софт. На одну монету не больше {cap}, не покупать, если цена ушла на {slip}, стоп на день {stop}. Ещё важно: ", "I need trading software. No more than {cap} on one coin, no buying if the price moved by {slip}, a daily stop at {stop}. Also important: "),
  /* the leader's deed */
  buy: b("Лидер купил {coin} на {usd}", "The leader bought {coin} for {usd}"),
  add: b("Лидер докупил {coin} на {usd}", "The leader bought more {coin} for {usd}"),
  close: b("Лидер продал весь {coin}", "The leader sold all the {coin}"),
  /* the answer of the software: headline and the reason */
  full: [b("Купила {coin} на {got}", "Bought {coin} for {got}"), b("Через секунду после лидера. Доля от счёта та же, что у него.", "A second after the leader, with the same share of the account.")],
  cut: [b("Купила {coin} только на {got}", "Bought only {got} of {coin}"), b("По доле выходило {want}, но ваш предел на монету {cap}.", "The same share would be {want}, but your limit on a coin is {cap}.")],
  capped: [b("Докупать {coin} не стала", "Bought no more {coin}"), b("В {coin} уже {cap}, это ваш предел.", "There is already {cap} in {coin}, that is your limit.")],
  ran: [b("Пропустила {coin}", "Skipped {coin}"), b("За секунду цена ушла на {ran}, а ваш предел {slip}.", "In one second the price moved by {ran}, and your limit is {slip}.")],
  closed: [b("Продала {coin}: {pnl}", "Sold {coin}: {pnl}"), b("Лидер вышел, программа вышла за ним.", "The leader got out, the software followed.")],
  stop_s: [b("Стоп на день: −{stop}", "Stop for the day: −{stop}"), b("Продала {sold} и больше сегодня не покупает.", "Sold {sold} and buys nothing more today.")],
  paused: [b("Стоит до утра", "Resting until morning"), b("Дневной стоп уже сработал, за лидером не идёт.", "The daily stop has already worked, it does not follow the leader.")],
  none: [b("Продавать нечего", "Nothing to sell"), b("Этой монеты у вас нет.", "You do not hold this coin.")],
  and: b(" и ", " and "), halt: b("стоп", "stop"),
} as const;
export const caps = [200, 500, 1000], slips = [0.5, 1], stops = [20, 50, 100];
