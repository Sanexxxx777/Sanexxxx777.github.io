/* Language = URL for bilingual static pages, as prerender.mjs does for the home page.
   One source, public/<src>/index.html, with both languages in [data-ru]/[data-en]; two built pages,
   each with one language in its HTML. PAGES says which language the source head is written in (`base`,
   also the address people pass around) and where each language lives.
   Runs after prerender, before brand-nav (which then stamps one-language tabs into each page).
   Per language:
   - <html lang>; on the other language every head tag with data-<lang>-content takes that value
     (<title>: its text)
   - the other language's elements are dropped, the rest only lose data-xx (the span stays:
     the styles of these pages count on it)
   - href + data-href-ru + data-href-en, aria-label + data-aria-*, data-src/data-src-en and the poster
     of a film card resolve to the page's language
   - <!-- lang-hop -->, <!-- lang-links -->, <!-- lang-switch -->, <!-- counter --> become the shared snippets
   Anything of this left over fails the build (a span nested in a language span, another attribute
   order): a silent miss would ship both languages on one URL. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { COUNTER, glue, hop, langLinks, SWITCH } from "./lang-snippets.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const PAGES = [
  { src: "proof", base: "en", en: "/proof/", ru: "/ru/proof/" },
  { src: "cases/portfolio", base: "en", glue: true, en: "/cases/portfolio/", ru: "/ru/cases/portfolio/" },
  { src: "hire", base: "ru", ru: "/hire/", en: "/hire/en/" },
  { src: "cv", base: "ru", ru: "/cv/", en: "/cv/en/" },
  { src: "video", base: "ru", ru: "/video/", en: "/video/en/" },
];

/* a language span with no span inside it */
const SPAN = /<span([^>]*?)\sdata-(ru|en)(?=[\s>])([^>]*)>((?:(?!<\/?span[\s>])[\s\S])*?)<\/span>/g;
/* the same on a paragraph, a table or a JSON-LD script; its spans are gone by then */
const BLOCK = /<(p|table|div|section|script)([^>]*?)\sdata-(ru|en)(?=[\s>])([^>]*)>((?:(?!<\/?\1[\s>])[\s\S])*?)<\/\1>/g;
const HREF = /\shref="[^"]*"\sdata-href-ru="([^"]*)"\sdata-href-en="([^"]*)"/g;
const ARIA = /\sdata-aria-ru="([^"]*)"\sdata-aria-en="([^"]*)"\saria-label="[^"]*"/g;
const LEFT = /\sdata-(?:ru|en)(?=[\s>])|\sdata-(?:ru|en)-content=|\sdata-(?:href|aria|src|poster)-(?:ru|en)=|<!-- lang-/;

function build(src, page, lang) {
  const { base } = page, other = base === "en" ? "ru" : "en", rel = `${page.src}/index.html`;
  const META = new RegExp(`(<meta\\s[^>]*?\\scontent=")[^"]*("[^>]*?)\\sdata-${other}-content="([^"]*)"`, "g");
  const TITLE = new RegExp(`<title data-${other}-content="([^"]*)">[^<]*</title>`);
  let html = src;
  if (!TITLE.test(html)) throw new Error(`static-lang: ${rel}: no <title data-${other}-content>`);
  if (lang !== base) {
    html = html.replace(`<html lang="${base}">`, `<html lang="${lang}">`)
      .replace(TITLE, (_, t) => `<title>${t}</title>`)
      .replace(META, (_, a, b, v) => `${a}${v}${b}`);
  } else {
    html = html.replace(new RegExp(`(<title) data-${other}-content="[^"]*"`), "$1")
      .replace(new RegExp(`(<meta\\s[^>]*?)\\sdata-${other}-content="[^"]*"`, "g"), "$1");
  }
  html = html
    .replace(SPAN, (_, pre, l, post, inner) => {
      if (l !== lang) return "";
      if (page.glue && l === "ru") inner = glue(inner);
      const attrs = (pre + post).trim();
      return attrs ? `<span ${attrs}>${inner}</span>` : `<span>${inner}</span>`;
    })
    .replace(BLOCK, (_, tag, pre, l, post, inner) => (l === lang ? `<${tag}${pre}${post}>${inner}</${tag}>` : ""))
    .replace(HREF, (_, ru, en) => ` href="${lang === "ru" ? ru : en}"`)
    .replace(ARIA, (_, ru, en) => ` aria-label="${lang === "ru" ? ru : en}"`)
    /* a film with its own English version */
    .replace(/<button[^>]*\sdata-src-en="[^"]*"[\s\S]*?<\/button>/g, (card) => {
      const file = card.match(/\sdata-src-en="([^"]*)"/)[1], poster = (card.match(/\sdata-poster-en="([^"]*)"/) || [])[1];
      card = card.replace(/\sdata-(?:src|poster)-en="[^"]*"/g, "");
      if (lang === "ru") return card;
      card = card.replace(/\sdata-src="[^"]*"/, ` data-src="${file}"`);
      return poster ? card.replace(/(<img[^>]*?\ssrc=")[^"]*"/, `$1${poster}"`) : card;
    })
    .replace("<!-- lang-hop -->", () => hop({ ru: page.ru, en: page.en, bare: base, lang }))
    .replace("<!-- lang-links -->", () => langLinks({ ru: page.ru, en: page.en, lang }))
    .replace("<!-- lang-switch -->", () => SWITCH)
    .replace("<!-- counter -->", () => COUNTER)
    /* the rules that hid the other language have nothing left to hide */
    .replace(/\s*html\[lang="(?:ru|en)"\] \[data-(?:ru|en)\]\{display:none\}/g, "");
  const left = html.match(LEFT);
  if (left) {
    const at = html.indexOf(left[0]);
    throw new Error(`static-lang: ${rel} (${lang}): «${left[0].trim()}» left at …${html.slice(at - 80, at + 40)}…`);
  }
  return html;
}

for (const page of PAGES) {
  const src = readFileSync(join(dist, page.src, "index.html"), "utf8");
  if (src.split(`<html lang="${page.base}">`).length !== 2) throw new Error(`static-lang: ${page.src}: source must be <html lang="${page.base}">`);
  for (const lang of ["en", "ru"]) {
    const to = join(dist, page[lang], "index.html"), html = build(src, page, lang);
    mkdirSync(dirname(to), { recursive: true });
    writeFileSync(to, html);
    console.log(`static-lang: ${lang} -> dist${page[lang]} (${html.length} bytes)`);
  }
}
