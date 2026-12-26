/* One page per service, two languages: dist/<slug>/index.html (EN) and dist/ru/<slug>/index.html (RU).
   Words: src/data/landings.ts; prices are checked against services.ts, the steps come from principles.ts.
   Looks: public/brand/service.{css,js}. Runs after prerender, before brand-nav (which stamps the tabs). */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { COUNTER, glue, hop, langLinks, SWITCH } from "./lang-snippets.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist"), SITE = "https://shulgin.is-a.dev";
const { landings, landingUi: ui, clientSites, wowSites, services, servicePages, principles } =
  await import(pathToFileURL(join(root, "dist-ssr", "entry-server.js")).href);

const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const nice = (v, lang) => {
  const s = esc(v).replace(/(\d) (\d{3})\b/g, "$1\u00a0$2");
  return lang === "ru" ? glue(s) : s;
};
const svcOf = (id) => {
  const s = services.find((x) => x.id === id);
  if (!s) throw new Error(`service-pages: no service ${id}`);
  return s;
};
const addr = (l) => ({ en: `/${l.slug}/`, ru: `/ru/${l.slug}/` });
const out = (href) => (/^https?:/.test(href) || /^\/(studio|burn|flood|store)\//.test(href) ? ' target="_blank" rel="noopener"' : "");

function cap(s, lang, { live = false, name = "" } = {}) {
  const word = s.key[lang], wide = s.wide ? " data-wide" : "";
  const size = s.wide ? 'width="1680" height="577"' : 'width="840" height="1029"';
  const small = existsSync(join(dist, "scene/keys", `${s.n}-s.webp`)) ? `/scene/keys/${s.n}-s.webp` : `/scene/keys/${s.n}.webp`;
  return `<span class="cap"${wide}${name ? ` style="view-transition-name:${name}"` : ""}>` +
    (live ? `<img src="/scene/keys/${s.n}.webp" ${size} alt="" fetchpriority="high" decoding="sync">` +
        `<video muted loop playsinline preload="none" aria-hidden="true" data-loop="/scene/keys/key${s.n}.mp4" style="--m:url(/scene/keys/${s.n}-m.webp)"></video>`
      : `<img src="${small}" ${size} alt="" loading="lazy" decoding="async">`) +
    `<b${word.length > 7 && !s.wide ? " data-long" : ""}>${esc(word)}</b></span>`;
}

function page(l, lang) {
  const t = (v) => nice(v[lang], lang), a = addr(l), url = SITE + a[lang], home = lang === "ru" ? "/ru/" : "/";
  const svc = svcOf(l.svc[0]), talk = !!svc.talk, min = l.prices && Math.min(...l.prices.map((p) => p.price));
  const og = `${SITE}/og/${l.slug}-${lang}.jpg`;
  const link = (x) => (x[lang] ? x[lang] : "");
  const graph = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "Service", "@id": `${url}#service`, name: l.h1[lang], serviceType: l.crumb[lang], description: l.desc[lang], url, image: og, inLanguage: lang,
        provider: { "@type": "Person", "@id": `${SITE}/#person`, name: lang === "ru" ? "Александр Шульгин" : "Aleksandr Shulgin", url: `${SITE}/` },
        availableLanguage: ["ru", "en"],
        ...(min ? { offers: l.prices.map((p) => ({ "@type": "Offer", name: p.what[lang], url, priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", minPrice: p.price } })) } : {}) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.home[lang], item: SITE + home },
        { "@type": "ListItem", position: 2, name: l.crumb[lang], item: url } ] },
    ],
  };
  const other = landings.filter((x) => x !== l).sort((x, y) => !!svcOf(x.svc[0]).wide - !!svcOf(y.svc[0]).wide);
  const say = `<div class="s-side"><p class="s-lede">${t(l.lede)}</p>
      <div class="s-go"><a class="btn" href="#order" data-cta="svc-${l.slug}-ask">${talk ? (lang === "ru" ? "Связаться" : "Get in touch") : t(ui.ask)}</a><a class="btn btn--quiet" href="https://t.me/Aleksandr_NFA" target="_blank" rel="noopener" data-cta="svc-${l.slug}-tg">${t(ui.tg)}</a></div></div>`;

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(l.title[lang])}</title>
<meta name="description" content="${esc(l.desc[lang])}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}${a.en}">
<link rel="alternate" hreflang="ru" href="${SITE}${a.ru}">
<link rel="alternate" hreflang="x-default" href="${SITE}${a.en}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(l.h1[lang])}">
<meta property="og:description" content="${esc(l.desc[lang])}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(l.h1[lang])}">
<meta property="og:locale" content="${lang === "ru" ? "ru_RU" : "en_US"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#8fc3ea">
<link rel="icon" href="/favicon.svg?v=2">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/brand/fonts/geologica-${lang === "ru" ? "cyrillic" : "latin"}-shrp-normal.woff2">
<link rel="stylesheet" href="/brand/brand.css">
<link rel="stylesheet" href="/brand/service.css">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
${hop({ ...a, bare: "none", lang })}
${COUNTER}
<script src="/brand/service.js" defer></script>
</head>
<body>
<header class="brand-bar">
  <div class="brand-bar__in">
    <a class="brand-bar__logo" href="/">SHULGIN.IS-A<span class="brand-bar__dot">.</span></a>
    <span class="brand-bar__crumb">${t(l.crumb)}</span>
    <div class="brand-bar__right">
      <div class="brand-bar__lang">${langLinks({ ...a, lang })}</div>
      <a class="brand-bar__hire" href="#order" data-cta="header-hire">${lang === "ru" ? "Обсудить задачу" : "Discuss a project"}</a>
    </div>
  </div>
</header>
<main>

<section class="s-hero"${svc.wide ? " data-wide" : ""}>
  <nav aria-label="${lang === "ru" ? "Путь" : "Breadcrumb"}" class="s-path"><ol class="s-way"><li><a href="${home}">${t(ui.home)}</a></li><li aria-current="page">${t(l.crumb)}</li></ol></nav>
  <div class="s-say">
    <h1>${t(l.h1)}</h1>
    ${say}
  </div>
  <div class="s-cap">${cap(svc, lang, { live: true, name: `svc-${svc.id}` })}</div>
</section>

<dl class="s-facts">
  ${l.facts.map((f) => `<div><dt>${t(f.t)}</dt><dd>${t(f.n)}</dd></div>`).join("\n  ")}
</dl>

<section class="s-part s-two">
  <h2>${t(l.does_h)}</h2>
  <ul class="s-does">
    ${l.does.map((d) => `<li><h3>${t(d.h)}</h3><p>${t(d.p)}</p></li>`).join("\n    ")}
  </ul>
</section>
${l.slug === "trading-software" ? `
<section class="s-dark">
  <picture aria-hidden="true"><source media="(max-width: 820px)" srcset="/scene/field-p.webp"><img src="/scene/field.webp" alt="" loading="lazy" decoding="async"></picture>
  <h2>${t(ui.day_h)}</h2>
  <p>${t(ui.day_p)}</p>
  <a class="btn" href="${home}#day" data-cta="svc-trading-day">${t(ui.day_go)}</a>
</section>
` : ""}${l.slug === "websites" ? `
<section class="s-part">
  <h2>${t(ui.live_h)}</h2>
  <ul class="s-sites">
    ${clientSites.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener" data-cta="svc-site"><img src="${s.img}" width="1200" height="1500" alt="${esc(s.name[lang])}" loading="lazy" decoding="async"><h3>${t(s.name)}</h3></a>${s.quote[lang] ? `<blockquote>${lang === "ru" ? "«" : "“"}${t(s.quote)}${lang === "ru" ? "»" : "”"}</blockquote>` : ""}<p>${t(s.by)}</p></li>`).join("\n    ")}
  </ul>
</section>
<section class="s-part">
  <h2>${t(ui.wow_h)}</h2>
  <ul class="s-sites" data-low>
    ${wowSites.map((s) => `<li><a href="${s.href[lang]}"${out(s.href[lang])} data-cta="svc-wow"><img src="${s.img}" width="1200" height="1500" alt="${esc(s.name[lang])}" loading="lazy" decoding="async"><h3>${t(s.name)}</h3></a><p>${t(s.p)}</p></li>`).join("\n    ")}
  </ul>
</section>
` : ""}${l.prices ? `
<section class="s-part s-two" id="price">
  <h2>${t(ui.price_h)}</h2>
  <div>
    <ul class="s-price">
      ${l.prices.map((p) => `<li><span class="what">${t(p.what)}${p.more ? ` <a href="${p.more.href[lang]}"${out(p.more.href[lang])} data-cta="svc-price-more">${t(p.more.text)}</a>` : ""}</span>${p.term ? `<span class="term">${t(p.term)}</span>` : ""}<span class="sum">${t(ui.from)} <b>$${p.price}</b></span></li>`).join("\n      ")}
    </ul>
    <p class="s-note">${t(l.price_note)}</p>
  </div>
</section>
` : ""}
<section class="s-part">
  <h2>${t(ui.how_h)}</h2>
  <ol class="s-how">
    ${principles.map((p, i) => {
      /* the trading page names no price: the step keeps its promise of a date and a plan */
      const h = talk && i === 1 ? { ru: "За день отвечаю", en: "I reply within a day" } : p.h;
      const x = talk && i === 1 ? { ru: "Возьмусь ли, как это сделать и сколько займёт. Все условия письменно и до начала работы.", en: "Whether I take it, how it can be done and how long it takes. All terms in writing, before any work starts." }
        : l.slug !== "websites" && i === 3 ? { ru: "Код и доступы ваши, к ним короткая инструкция, договор и чек.", en: "The code and the access are yours, with a short guide and a receipt." } : p.p;
      return `<li><h3>${t(h)}</h3><p>${t(x)}</p></li>`;
    }).join("\n    ")}
  </ol>
</section>

<section class="s-part s-two">
  <h2>${t(ui.qa_h)}</h2>
  <div class="s-qa">
    ${l.qa.filter((x) => x.a[lang]).map((x) => `<details><summary><span>${t(x.q)}</span></summary><p>${t(x.a)}${x.link && link(x.link.href) ? ` <a href="${x.link.href[lang]}"${out(x.link.href[lang])} data-cta="svc-qa-link">${t(x.link.text)}</a>` : ""}</p></details>`).join("\n    ")}
  </div>
</section>

<section class="s-keys">
  <h2>${t(ui.other_h)}</h2>
  <ul>
    ${other.map((x) => { const s = svcOf(x.svc[0]); return `<li${s.wide ? " data-wide" : ""}><a href="${addr(x)[lang]}" data-cta="svc-other">${cap(s, lang, { name: `svc-${s.id}` })}<span class="name">${t(x.crumb)}</span></a></li>`; }).join("\n    ")}${svc.wide ? "" : `
    <li><a href="${lang === "ru" ? "/video/" : "/video/en/"}" data-cta="svc-other">${cap(svcOf("film"), lang)}<span class="name">${lang === "ru" ? "Ролики" : "Videos"}</span></a></li>`}
  </ul>
</section>

<section class="s-order" id="order">
  <div>
    <div><h2>${t(ui.order_h)}</h2><p>${t(talk ? ui.order_talk : ui.order_p)}</p></div>
    <form class="sheet" id="order-form" data-ref="${l.slug}" novalidate>
      <label for="task">${lang === "ru" ? "Что нужно сделать?" : "What do you need done?"}</label>
      <textarea id="task" name="task" rows="3" maxlength="2400">${esc(svc.ask[lang])}</textarea>
      <label for="who">${lang === "ru" ? "Куда ответить" : "Where to reply"}</label>
      <input type="text" id="who" name="contact" maxlength="120" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="${lang === "ru" ? "@username или почта" : "@username or email"}">
      <input type="text" class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="row"><button type="submit" class="btn" data-cta="svc-${l.slug}-send">${lang === "ru" ? "Отправить" : "Send"}</button><a class="btn btn--quiet" data-tg href="https://t.me/Aleksandr_NFA" target="_blank" rel="noopener" data-cta="svc-${l.slug}-form-tg">${t(ui.tg)}</a></div>
      <p class="msg" role="status"></p>
      <p class="fine">${lang === "ru" ? "Заявка придёт мне в\u00a0Telegram." : "Your request reaches me on Telegram."} <a href="/privacy/?lang=${lang}">${lang === "ru" ? "Как храню данные" : "How I handle data"}</a></p>
    </form>
  </div>
  <div class="s-dawn" aria-hidden="true"><img src="/scene/dawn.webp" alt="" loading="lazy" decoding="async"></div>
</section>
</main>

<footer class="s-foot">
  <nav aria-label="${lang === "ru" ? "Услуги" : "Services"}">${landings.map((x) => `<a href="${addr(x)[lang]}"${x === l ? ' aria-current="page"' : ""}>${t(x.crumb)}</a>`).join("")}</nav>
  <nav aria-label="${lang === "ru" ? "Другие страницы" : "Other pages"}"><a href="${home}">${t(ui.home)}</a><a href="${lang === "ru" ? "/hire/" : "/hire/en/"}">${lang === "ru" ? "Все пакеты с ценами" : "All packages with prices"}</a><a href="${lang === "ru" ? "/ru/proof/" : "/proof/"}">${lang === "ru" ? "Открытый код" : "Open source"}</a><a href="${lang === "ru" ? "/cv/" : "/cv/en/"}">${lang === "ru" ? "Резюме" : "CV"}</a><a href="/privacy/?lang=${lang}">${lang === "ru" ? "Данные" : "Privacy"}</a></nav>
</footer>
${SWITCH}
</body>
</html>
`;
}

/* a price on a page and the same service on the home page must not drift apart */
for (const l of landings) for (const id of l.svc) {
  const s = svcOf(id);
  if (s.talk && l.prices) throw new Error(`service-pages: ${l.slug} must not name a price`);
  if (s.price && !l.prices?.some((p) => p.price === s.price)) throw new Error(`service-pages: ${l.slug} lacks the price of ${id} ($${s.price})`);
}
/* and every page is linked from both home pages */
for (const lang of ["en", "ru"]) {
  const html = readFileSync(join(dist, lang === "ru" ? "ru" : "", "index.html"), "utf8");
  for (const l of landings) {
    const p = servicePages.find((x) => x.slug === l.slug);
    if (p?.name[lang] !== l.crumb[lang] || !html.includes(`href="${addr(l)[lang]}"`)) throw new Error(`service-pages: the ${lang} home page does not link ${l.slug}`);
  }
}
let n = 0;
for (const l of landings) for (const lang of ["en", "ru"]) {
  for (const [k, max] of [["title", 60], ["desc", 160]]) if (l[k][lang].length > max) throw new Error(`service-pages: ${l.slug} ${k} (${lang}) is longer than ${max}`);
  const file = join(dist, addr(l)[lang], "index.html"), html = page(l, lang);
  if (lang === "en" && /[А-Яа-яЁё]/.test(html.replace(/<script[\s\S]*?<\/script>/g, ""))) throw new Error(`service-pages: Russian letters on ${addr(l).en}`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  n++;
}
console.log(`service-pages: ${n} pages`);
