import type { Release } from "./types";

export const releases: Release[] = [
  {
    ver: "v2026.12",
    when: { ru: "декабрь 2026", en: "December 2026" },
    title: { ru: "Qwerty Switcher 0.12.0: новое окно", en: "Qwerty Switcher 0.12.0: a new window" },
    body: {
      ru: "Все настройки собраны в одном окне. На главной странице клавиатура набирает слово в чужой раскладке и показывает, как программа его чинит при ваших настройках. Новая настройка «Незнакомые слова» исправляет сленг и имена, которых нет в словаре: на 82 тысячах проверочных слов ложных переключений стало 156 вместо 301. По умолчанию она выключена.",
      en: "All settings now live in one window. On the home page a keyboard types a word in the wrong layout and shows how the app fixes it with your settings. A new option, Unknown words, fixes slang and names missing from the dictionary: on 82 thousand test words false switches fell from 301 to 156. It is off by default.",
    },
    kind: "prod",
  },
  {
    ver: "v2026.12",
    when: { ru: "декабрь 2026", en: "December 2026" },
    title: { ru: "Qwerty Switcher 0.11.12: Telegram и тихая строка меню", en: "Qwerty Switcher 0.11.12: Telegram and a quiet menu bar" },
    body: {
      ru: "Double Shift теперь работает в Telegram: переводит выделенное слово и слово перед курсором, а буфер обмена после него не пропадает. Подсказка у значка в строке меню больше не всплывает посреди экрана: в обычном режиме её нет, а причина паузы показывается под значком и исчезает через пару секунд.",
      en: "Double Shift now works in Telegram: it converts the selected word and the word before the caret, and the clipboard survives it. The menu bar hint no longer pops up in the middle of the screen: there is none in normal mode, and a pause reason appears under the icon and fades in a couple of seconds.",
    },
    kind: "prod",
  },
  {
    ver: "v2026.12",
    when: { ru: "декабрь 2026", en: "December 2026" },
    title: { ru: "12 PR приняты в репозиторий DeepMind", en: "12 PRs merged into DeepMind's repository" },
    body: {
      ru: "10 декабря 2026 в google-deepmind/formal-conjectures приняли PR #10035: открытая задача Гринфельда и Тао о периодической мозаике на плоскости записана на Lean 4 вместе с решёнными вариантами. Доказательства вариантов не мои, моя часть: формулировки на Lean 4.",
      en: "PR #10035 was merged into google-deepmind/formal-conjectures on December 10, 2026: Greenfeld and Tao's open problem on periodic tiling in the plane, stated in Lean 4 together with its solved variants. The proofs of the variants are not mine; my part is the Lean 4 statements.",
    },
    kind: "research",
  },
  {
    ver: "v2026.12",
    when: { ru: "декабрь 2026", en: "December 2026" },
    title: { ru: "PR #9468 принят в репозиторий DeepMind", en: "PR #9468 merged into DeepMind's repository" },
    body: {
      ru: "9 декабря 2026 в google-deepmind/formal-conjectures приняли PR #9468: убраны неиспользуемые переменные в двух формулировках (Mean Value Problem, Эрдёш 757). Это чистка кода, не новая формализация.",
      en: "PR #9468 was merged into google-deepmind/formal-conjectures on December 9, 2026: it removes unused binders in two statements (Mean Value Problem, Erdős 757). A cleanup, not a new formalization.",
    },
    kind: "research",
  },
  {
    ver: "v2026.11",
    when: { ru: "ноябрь 2026", en: "November 2026" },
    title: { ru: "PR #7757, #7742 и #7759 приняты в репозиторий DeepMind", en: "PRs #7757, #7742 and #7759 merged into DeepMind's repository" },
    body: {
      ru: "28 ноября 2026 в google-deepmind/formal-conjectures приняли PR #7757: сходимость ряда Флинт-Хиллс отмечена как решённая, со ссылкой на формальное доказательство из математического релиза OpenAI. 29 ноября приняли PR #7742 с решённым случаем гипотезы Капланского об идемпотентах (характеристика 0) и PR #7759, где гипотеза Баркера отмечена как решённая. Доказательства не мои, моя часть: формулировки случаев на Lean 4 и ссылки на доказательства.",
      en: "PR #7757 was merged into google-deepmind/formal-conjectures on November 28, 2026: it marks the convergence of the Flint Hills series as solved and links the formal proof from OpenAI's math release. On November 29, PR #7742 (the solved characteristic-zero case of Kaplansky's idempotent conjecture) and PR #7759 (the Barker conjecture marked as solved) were merged. The proofs are not mine; my part is the Lean 4 statements of the cases and the links to the proofs.",
    },
    kind: "research",
  },
  {
    ver: "v2026.11",
    when: { ru: "ноябрь 2026", en: "November 2026" },
    title: { ru: "Гипотеза Капланского принята в DeepMind", en: "Kaplansky's conjecture accepted into DeepMind" },
    body: {
      ru: "Гипотеза Капланского о прямой конечности групповых алгебр записана в Lean 4 и привязана к формальному опровержению из математического релиза OpenAI (опровержение не моё). PR #7744 принят в google-deepmind/formal-conjectures 23 ноября 2026.",
      en: "Kaplansky's direct finiteness conjecture for group algebras stated in Lean 4 and linked to the formal disproof from OpenAI's math release (the disproof is not mine). PR #7744 was merged into google-deepmind/formal-conjectures on November 23, 2026.",
    },
    kind: "research",
  },
  {
    ver: "v2026.10",
    when: { ru: "октябрь 2026", en: "October 2026" },
    title: { ru: "Qwerty Switcher 0.11.5: звук больше не тормозит ввод", en: "Qwerty Switcher 0.11.5: sound no longer stalls typing" },
    body: {
      ru: "Найдено по полевому логу: когда аудиовыход долго не запускался, звук переключения замораживал перехват клавиш на 10 секунд. Теперь звук играет в отдельном потоке и пропускается, пока устройство не ответит. Клавиши, набранные во время исправления, тоже проходят анализ, а запятая, нажатая чуть раньше Shift, больше не становится точкой. 1310 автоматических проверок.",
      en: "Found in a field log: when the audio output was slow to start, the switch sound froze key interception for 10 seconds. Sound now plays on its own thread and is skipped until the device responds. Keys typed during a correction are analysed too, and a comma pressed just before Shift no longer turns into a period. 1310 automated checks.",
    },
    kind: "prod",
  },
  {
    ver: "v2026.09",
    when: { ru: "сентябрь 2026", en: "September 2026" },
    title: { ru: "Пятая формализация принята в DeepMind", en: "Fifth formalization accepted into DeepMind" },
    body: {
      ru: "Эрдёш 885, случай k = 4: доказан в Lean 4 явным свидетелем из компьютерного поиска, это формализация результата Bremner (2019). PR #6509 принят в google-deepmind/formal-conjectures 23 сентября 2026, в тот же день принят PR #4379 со ссылкой на внешнее формальное опровержение задачи 90. Всего принято шесть PR, ещё один открыт.",
      en: "Erdos 885, the k = 4 case: proved in Lean 4 with an explicit witness from a computer search, a formalization of Bremner's 2019 result. PR #6509 was merged into google-deepmind/formal-conjectures on September 23, 2026; PR #4379, linking an external formal disproof of problem 90, was merged the same day. Six PRs merged in total, one more open.",
    },
    kind: "research",
  },
  {
    ver: "v2026.09",
    when: { ru: "сентябрь 2026", en: "September 2026" },
    title: { ru: "Qwerty Switcher 0.11.0: бесплатно, код открыт", en: "Qwerty Switcher 0.11.0: free, source open" },
    body: {
      ru: "Нативный переключатель раскладки для macOS вышел бесплатным и без подписки, исходный код открыт, обновления подписаны и включаются по желанию. 872 автоматических проверки ядра.",
      en: "The native macOS layout switcher went free with no subscription, the source is open, updates are signed and opt-in. 872 automated core checks.",
    },
    kind: "prod",
  },
  {
    ver: "v2026.09",
    when: { ru: "сентябрь 2026", en: "September 2026" },
    title: { ru: "Лаборатория, доказательства и бесплатная проверка сайта", en: "Lab, evidence page and a free site check" },
    body: {
      ru: "Три страницы за неделю: /lab/ с тринадцатью живыми механиками, /proof/ только с проверяемыми ссылками и /check/ с экспресс-проверкой сайта по 152-ФЗ в изолированном воркере Cloudflare.",
      en: "Three pages in a week: /lab/ with thirteen live mechanics, /proof/ with verifiable links only, and /check/ with an express site check against 152-FZ in an isolated Cloudflare Worker.",
    },
    kind: "prod",
  },
  {
    ver: "v2026.09",
    when: { ru: "сентябрь 2026", en: "September 2026" },
    title: { ru: "Четвёртая формализация принята в DeepMind", en: "Fourth formalization accepted into DeepMind" },
    body: {
      ru: "Гипотеза о нечётных нокототиентах (Эрдёш 418) записана в Lean 4 в терминах Mathlib: PR #4361 принят в google-deepmind/formal-conjectures 2 сентября 2026. Всего принято четыре PR, ещё два открыты.",
      en: "The Odd Noncototient Conjecture (Erdos 418) stated in Lean 4 in Mathlib terms: PR #4361 was merged into google-deepmind/formal-conjectures on September 2, 2026. Four PRs merged in total, two more open.",
    },
    kind: "research",
  },
  {
    ver: "v2026.08",
    when: { ru: "август 2026", en: "August 2026" },
    title: { ru: "Третья формализация принята в DeepMind", en: "Third formalization accepted into DeepMind" },
    body: {
      ru: "Открытая задача Грина 64 формализована в Lean 4 с тремя свидетелями нетривиальности условия; PR #4364 принят в google-deepmind/formal-conjectures 14 августа 2026. На тот момент принято три PR.",
      en: "Green's open problem 64 formalized in Lean 4 with three witnesses that the condition is non-trivial; PR #4364 was merged into google-deepmind/formal-conjectures on August 14, 2026. Three PRs merged at that point.",
    },
    kind: "research",
  },
  {
    ver: "v2026.06",
    when: { ru: "июнь 2026", en: "June 2026" },
    title: { ru: "Воспроизведён SOTA-результат AlphaEvolve", en: "Reproduced AlphaEvolve's SOTA result" },
    body: {
      ru: "Эволюционный LLM-пайплайн (OpenEvolve) на задаче минимального перекрытия Эрдёша сошёлся за ~10 итераций к численной границе уровня SOTA. Тот же результат на двух независимых бэкендах, с верификатором в одну команду. Открытый репозиторий.",
      en: "An evolutionary LLM pipeline (OpenEvolve) on the Erdos minimum-overlap problem converged in ~10 iterations to the SOTA numerical bound. Same result on two independent backends, with a one-command verifier. Open repository.",
    },
    kind: "research",
  },
  {
    ver: "v2026.06",
    when: { ru: "июнь 2026", en: "June 2026" },
    title: { ru: "Доказательства Lean приняты в репозиторий DeepMind", en: "Lean proofs merged into DeepMind's repository" },
    body: {
      ru: "ИИ-конвейер выдал машинно-проверяемые доказательства в Lean 4 / Mathlib: Эрдёш 1084 (PR #4245, 15 июня) и Эрдёш 1052 (PR #4244, 22 июня) приняты после ревью мейнтейнеров. Это формализации известных результатов, не решения открытых задач.",
      en: "An AI pipeline produced machine-verified Lean 4 / Mathlib proofs: Erdos 1084 (PR #4245, June 15) and Erdos 1052 (PR #4244, June 22) were merged after maintainer review. These are formalizations of known results, not solutions of open problems.",
    },
    kind: "research",
  },
  {
    ver: "v2026.06",
    when: { ru: "июнь 2026", en: "June 2026" },
    title: { ru: "Content Factory в продакшене", en: "Content Factory in production" },
    body: {
      ru: "Платформа генерации контента под несколько каналов: FastAPI-бэкенд, Vite-фронт, оркестрация LLM-провайдеров с фолбэком, очередь воркеров и публикация по расписанию.",
      en: "A content platform for several channels: FastAPI backend, Vite frontend, LLM-provider orchestration with fallback, a worker queue and scheduled publishing.",
    },
    kind: "prod",
  },
  {
    ver: "v2026.04",
    when: { ru: "апрель 2026", en: "April 2026" },
    title: { ru: "Торговая инфра: миграция протокола без простоя", en: "Trading infra: zero-downtime protocol migration" },
    body: {
      ru: "Перевёл всю серию торговых ботов на новый формат протокола. Сверка побайтно с эталонной реализацией, smoke на каждом боте перед раскаткой, ноль пропущенных торговых дней.",
      en: "Moved the entire series of trading bots to a new protocol format. Byte-for-byte verification against the reference, a smoke test on every bot before rollout, zero missed trading days.",
    },
    kind: "infra",
  },
  {
    ver: "v2026.03",
    when: { ru: "март 2026", en: "March 2026" },
    title: { ru: "Rust executor — ×13 ускорение", en: "Rust executor - 13x speed-up" },
    body: {
      ru: "Переписал критический путь отправки ордеров на Rust. Время отправки упало с 290–596 мс до 18–41 мс — это в 13 раз. Python остался оркестратором, Rust — горячим путём.",
      en: "Rewrote the order hot path in Rust. Submission dropped from 290-596 ms to 18-41 ms, a 13x gain. Python stayed as the orchestrator, Rust as the hot path.",
    },
    kind: "perf",
  },
];
