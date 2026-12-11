import type { Bi, Meta } from "./types";

/* Formal-math line: Lean proofs @ DeepMind + the OpenEvolve search, folded into
   one flagship-style block (so they are not repeated as standalone project cards). */
export const formalStats: Meta[] = [
  { v: "7", k: { ru: "Формализации приняты в DeepMind", en: "Formalizations merged into DeepMind" } },
  { v: "M1-M5", k: { ru: "Значения min-overlap доказаны", en: "min-overlap values proved" } },
  { v: "99.5%", k: { ru: "Совпадение с SOTA-границей", en: "match to the SOTA bound" } },
  { v: "0 sorry", k: { ru: "Ядро Lean, аксиомы чисты", en: "Lean kernel, clean axioms" } },
];

export type FormalItem = {
  code: string;
  title: Bi;
  desc: Bi;
  status: Bi;
  link?: string;
  /* отдельная ссылка рядом с карточкой (не вложена в основную: <a> в <a> недопустим) */
  extra?: { label: "tao_link"; href: string };
};

export const formalItems: FormalItem[] = [
  {
    code: "E1084",
    title: { ru: "Эрдёш 1084", en: "Erdos 1084" },
    desc: {
      ru: "f₁(n) = n−1: максимум пар точек на единичном расстоянии среди n точек на прямой. Комбинаторика.",
      en: "f1(n) = n-1: the maximum number of unit-distance pairs among n points on a line. Combinatorics.",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/4245",
  },
  {
    code: "E1052",
    title: { ru: "Эрдёш 1052", en: "Erdos 1052" },
    desc: {
      ru: "24-значное унитарно совершенное число, доказано через мультипликативность σ*. Теория чисел.",
      en: "The 24-digit unitary perfect number, proved via multiplicativity of sigma-star. Number theory.",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/4244",
  },
  {
    code: "E36",
    title: { ru: "Эрдёш 36 — минимальное перекрытие", en: "Erdos 36 - minimum overlap" },
    desc: {
      ru: "M(1)…M(5) доказаны машинно — перебором всех сбалансированных разбиений. Та же задача, которую берёт эволюционный поиск ниже.",
      en: "M(1)...M(5) machine-proved by enumerating all balanced partitions. The same problem the evolutionary search below attacks.",
    },
    status: { ru: "доказано параллельно", en: "proved upstream" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/4362",
  },
  {
    code: "G64",
    title: { ru: "Green, открытая задача 64", en: "Green, open problem 64" },
    desc: {
      ru: "Бесконечно ли много простых p, у которых p−2 имеет нечётное число простых множителей с кратностью. Формализация вопроса плюс три свидетеля, показывающих нетривиальность условия.",
      en: "Whether infinitely many primes p have p-2 with an odd number of prime factors counted with multiplicity. The statement plus three witnesses showing the condition is non-trivial.",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/4364",
  },
  {
    code: "E418",
    title: { ru: "Эрдёш 418 — нечётные нокототиенты", en: "Erdos 418 - odd noncototients" },
    desc: {
      ru: "Формулировка гипотезы о нечётных нокототиентах (числа, не представимые как n − φ(n)) записана в Lean 4 в терминах Mathlib. Постановка задачи в открытом репозитории, не доказательство.",
      en: "The Odd Noncototient Conjecture (numbers not representable as n - phi(n)) stated in Lean 4 in Mathlib terms. A problem statement in the open repository, not a proof.",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/4361",
  },
  {
    code: "E885",
    title: { ru: "Эрдёш 885 — общие разности делителей", en: "Erdos 885 - common factor differences" },
    desc: {
      ru: "Случай k = 4: четыре числа, у которых множества разностей делителей D(n) = {|a−b| : n = ab} имеют четыре общих элемента. Свидетеля нашёл компьютерный поиск, все 16 разложений проверяет Lean. Формализация известного результата (Bremner, 2019).",
      en: "The k = 4 case: four numbers whose factor-difference sets D(n) = {|a-b| : n = ab} share four common elements. The witness came from a computer search, and Lean checks all 16 factorizations. A formalization of a known result (Bremner, 2019).",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/6509",
  },
  {
    code: "K",
    title: { ru: "Капланский — прямая конечность", en: "Kaplansky - direct finiteness" },
    desc: {
      ru: "Гипотеза Капланского о прямой конечности групповых алгебр (из ab = 1 следует ba = 1) записана в Lean 4 с вариантами для характеристик 0 и 2 и привязана к формальному опровержению OpenAI (опровержение не моё). Теория колец.",
      en: "Kaplansky's direct finiteness conjecture for group algebras (ab = 1 implies ba = 1) stated in Lean 4 with characteristic 0 and 2 variants, linked to OpenAI's formal disproof (the disproof is not mine). Ring theory.",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/7744",
  },
  {
    code: "FH",
    title: { ru: "Ряд Флинт-Хиллс", en: "Flint Hills series" },
    desc: {
      ru: "Сходимость ряда Флинт-Хиллс отмечена как решённая, со ссылкой на формальное доказательство из математического релиза OpenAI (доказательство не моё). Ряд Куксон-Хиллс остаётся открытым.",
      en: "Marks the convergence of the Flint Hills series as solved, linked to the formal proof in OpenAI's math release (the proof is not mine). The Cookson Hills series stays open.",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/7757",
  },
  {
    code: "KI",
    title: { ru: "Капланский — идемпотенты", en: "Kaplansky - idempotents (char 0)" },
    desc: {
      ru: "Записан решённый случай гипотезы Капланского об идемпотентах, характеристика 0, со ссылкой на формальное доказательство из релиза OpenAI (доказательство не моё). Общая гипотеза остаётся открытой.",
      en: "Records the solved characteristic-zero case of Kaplansky's idempotent conjecture, linked to the formal proof in OpenAI's math release (the proof is not mine). The general conjecture stays open.",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/7742",
  },
  {
    code: "B",
    title: { ru: "Гипотеза Баркера", en: "Barker conjecture" },
    desc: {
      ru: "Гипотеза Баркера отмечена как решённая и разбита на два случая: нечётная длина (Турин и Сторер, новое доказательство Шмидта и Вилмса) и чётная, которая следует из результата о циркулянтных матрицах Адамара в релизе OpenAI (доказательства не мои).",
      en: "Marks the Barker conjecture as solved and splits it into two cases: odd length (Turyn and Storer, with the newer Schmidt and Willms proof) and even length, which follows from the circulant Hadamard result in OpenAI's math release (the proofs are not mine).",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/7759",
  },
  {
    code: "CL",
    title: { ru: "Чистка формулировок", en: "Cleanup of statements" },
    desc: {
      ru: "Чистка: убраны неиспользуемые переменные в двух формулировках (Mean Value Problem, Эрдёш 757).",
      en: "Cleanup: removed unused binders in two statements (Mean Value Problem, Erdős 757).",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/9468",
  },
  {
    code: "PT",
    title: { ru: "Периодическая мозаика на плоскости", en: "Periodic tiling in the plane" },
    desc: {
      ru: "Открытая задача Гринфельда и Тао (вопрос 10.2): верна ли непрерывная гипотеза о периодической мозаике на плоскости. Записана на Lean 4 вместе с решёнными вариантами: дискретная гипотеза ложна (Гринфельд и Тао), а в размерности не выше 2 верна (Ньюман, Бхаттачарья). Доказательства не мои.",
      en: "An open problem of Greenfeld and Tao (Question 10.2): does the continuous periodic tiling conjecture hold in the plane? Stated in Lean 4 together with solved variants: the discrete conjecture is false (Greenfeld-Tao) and holds in dimension at most 2 (Newman, Bhattacharya). The proofs are not mine.",
    },
    status: { ru: "вмёржено", en: "merged" },
    link: "https://github.com/google-deepmind/formal-conjectures/pull/10035",
  },
  {
    code: "AE",
    title: { ru: "Эволюционный поиск", en: "Evolutionary search" },
    desc: {
      ru: "OpenEvolve (открытая реализация AlphaEvolve) на минимальном перекрытии Эрдёша: со слабого старта к численной SOTA-границе за ~10 итераций, на двух независимых бэкендах.",
      en: "OpenEvolve (the open-source AlphaEvolve) on the Erdos minimum-overlap: from a weak start to the numerical SOTA bound in ~10 iterations, on two independent backends.",
    },
    status: { ru: "public", en: "public" },
    link: "https://github.com/Sanexxxx777/erdos-openevolve",
  },
  {
    code: "CB",
    title: { ru: "Вычислительные границы", en: "Computational bounds" },
    desc: {
      ru: "Задача 385: решето до 10¹², дальше опубликованных проверок в OEIS (10⁸) и на форуме задачи (10¹¹). Оба известных исключения найдены заново прямым перебором. Задача 273: покрытия с модулями p−1≤57 нет, SAT-сертификат LRAT проверен формально верифицированным чекером cake_lpr. Теренс Тао назвал расчёт по 385 «genuine and well-cross-checked».",
      en: "Problem 385: sieve to 10^12, beyond the published checks in OEIS (10^8) and on the problem forum (10^11), with both known exceptions rediscovered by direct search. Problem 273: no covering with moduli p-1<=57, the LRAT certificate checked by the formally verified cake_lpr checker. Terence Tao called the 385 computation \"genuine and well-cross-checked\".",
    },
    status: { ru: "public", en: "public" },
    link: "https://github.com/Sanexxxx777/erdos-computational-bounds",
    extra: { label: "tao_link", href: "https://github.com/teorth/erdosproblems/issues/341#issuecomment-5455452308" },
  },
];
