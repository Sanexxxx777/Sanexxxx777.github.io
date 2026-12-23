import { EN_ALPHA, EN_COST, RU_ALPHA, RU_COST } from "./bigrams.gen";

/* A pocket version of what Qwerty Switcher does: spots a word typed in the wrong keyboard
   layout and returns it in the right one. Letter-pair statistics only, no dictionary:
   good for a demo field, the app itself confirms every word against 697K entries. */
const EN_KEYS = "`qwertyuiop[]asdfghjkl;'zxcvbnm,./~QWERTYUIOP{}ASDFGHJKL:\"ZXCVBNM<>?";
const RU_KEYS = "ёйцукенгшщзхъфывапролджэячсмитьбю.ЁЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,";

const swap = (from: string, to: string) => (s: string) =>
  [...s].map((c) => { const i = from.indexOf(c); return i < 0 ? c : to[i]; }).join("");
export const toRu = swap(EN_KEYS, RU_KEYS);
export const toEn = swap(RU_KEYS, EN_KEYS);

/* average cost per letter pair; lower = looks more like a word of that language */
function cost(word: string, alpha: string, table: string) {
  const n = alpha.length + 1;
  let prev = 0, sum = 0;
  for (const c of word.toLowerCase()) {
    const i = alpha.indexOf(c) + 1;
    if (!i) return 9;
    sum += +table[prev * n + i];
    prev = i;
  }
  return (sum + +table[prev * n]) / (word.length + 1);
}
const ruCost = (w: string) => cost(w, RU_ALPHA, RU_COST);
const enCost = (w: string) => cost(w, EN_ALPHA, EN_COST);

const MARGIN = 0.8;
/* short everyday words the statistics cannot separate reliably */
const SURE = new Set("бот кафе ищу нужно надо блог юбка bot crm help api shop".split(" "));

/* `follow`: the previous word was converted, so one- and two-letter words go the same way. */
export function fixWord(raw: string, follow: boolean): string | null {
  if (!raw || /[0-9@#_\\=+*]/.test(raw) || /https?:|\.(com|ru|org|net|io|dev|me|ai|app)$/i.test(raw)) return null;
  const latin = /^[a-z`[\];',./<>?:"{}~]+$/i.test(raw) && /[a-z]/i.test(raw);
  const cyr = /^[а-яё.,!?]+$/i.test(raw) && /[а-яё]/i.test(raw);
  if (latin) {
    /* a trailing , or . is either punctuation or the letters б / ю: take the likelier reading */
    const m = raw.match(/^(.*?)([,.;:?]*)$/)!;
    const whole = toRu(raw);
    const core = m[1], tail = m[2];
    const wholeCost = ruCost(whole.replace(/[.,]+$/, ""));
    const cut = tail && ruCost(toRu(core)) <= wholeCost - 0.4;
    const out = cut ? toRu(core) + tail.replace("?", ",") : whole;
    const letters = cut ? core : raw;
    if (SURE.has(out.toLowerCase().replace(/[.,]+$/, ""))) return out;
    if (letters.replace(/[^a-z]/gi, "").length < 3) return follow ? out : null;
    const best = Math.min(wholeCost, cut ? ruCost(toRu(core)) : 9);
    const asIs = enCost(core.replace(/[^a-z]/gi, "")) + (/[`[\];'<>{}:"]|[,.](?=.)/.test(core) ? 2 : 0);
    return asIs - best > (follow ? 0.3 : MARGIN) ? out : null;
  }
  if (cyr) {
    const core = raw.replace(/[.,!?]+$/, ""), tail = raw.slice(core.length);
    if (SURE.has(toEn(core).toLowerCase())) return toEn(core) + tail;
    if (core.length < 3) return follow ? toEn(core) + tail : null;
    const conv = toEn(core);
    if (/[^a-z']/i.test(conv)) return null;
    return ruCost(core) - enCost(conv.replace(/'/g, "")) > (follow ? 0.3 : MARGIN) ? conv + tail : null;
  }
  return null;
}
