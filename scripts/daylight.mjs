/* One look for the whole site: turns the old black mono-caps CSS of a static page into the home page's language
   (light ground, one typeface, sentence case, readable sizes, keycap buttons).
   The sources of eight pages were converted with it once (23.12.2026). It still runs at build time for /check/ only:
   that source must stay byte-identical with the worker's page. */
const TOKENS = {
  "--bg": "#e9edf1", "--ink": "#12171f", "--dim": "#46505e", "--line": "#c2cad3", "--coral": "#ff5a43", "--coral-hi": "#ff7a66",
  "--card": "#ffffff", "--on-coral": "#12171f", "--bg-2": "#ffffff", "--ink-faint": "#5a6573", "--line-2": "#d5dbe2",
};
const KEY = "border:0;border-radius:11px;box-shadow:0 4px 0 #c93a26;font-weight:560";

function rule(sel, body) {
  const s = sel.trim();
  if (s.startsWith("@")) return null;
  if (/"Oswald"/.test(body)) return "";
  let b = body;
  const code = /\b(pre|code)\b/.test(s);
  b = b.replace(/(^|[^-\w])color:\s*var\(--coral\)/g, "$1color:var(--accent)");
  b = b.replace(/text-transform:\s*uppercase;?/g, "").replace(/letter-spacing:\s*0?\.\d+em;?/g, "");
  if (!code) b = b.replace(/font-family:\s*var\(--f-mono\);?/g, "");
  b = b.replace(/font-size:\s*(0?\.\d+)rem/g, (m, v) => (parseFloat(v) < 0.94 ? "font-size:0.94rem" : m));
  if (/^h2$/.test(s) && /border-bottom/.test(b)) b = "font-size:clamp(1.55rem,3vw,2.15rem);line-height:1.12;color:var(--ink);margin:3.8rem 0 1.3rem";
  if (/background:\s*var\(--(card|bg-2)\)/.test(b) && !/input|textarea|:hover|pre/.test(s)) {
    b = b.replace(/border:\s*1px solid var\(--line\)/, "border:0");
    if (!/border-left/.test(b)) b = b.replace(/;?\s*$/, ";border-radius:14px;overflow:hidden");
  }
  if (/input|textarea/.test(s)) b = b.replace(/border-radius:0/, "border-radius:11px").replace(/border:1px solid var\(--line\)(?!.*border-radius)/, "border:1px solid var(--line);border-radius:11px");
  if (/^(\.cta|button\[type=submit\])$/.test(s) && /background/.test(b)) b = b.replace(/color:\s*(#fff|var\(--on-coral\))/, "color:#12171f").replace(/border:\s*none;?/, "") + ";" + KEY;
  if (s === ".cta.is-ghost") b = "background:#fff;color:var(--ink);box-shadow:0 4px 0 #b9c2cc";
  if (s === ".cta.is-ghost:hover") b = "background:#fff;color:var(--ink)";
  return `${sel}{${b}}`;
}

export function daylightCss(css) {
  const print = css.search(/@media print/);
  const screen = print < 0 ? css : css.slice(0, print), tail = print < 0 ? "" : css.slice(print).replace("--coral:#000;", "--coral:#000;--accent:#000;");
  let out = screen.replace(/color-scheme:\s*dark/g, "color-scheme: light");
  for (const [k, v] of Object.entries(TOKENS)) out = out.replace(new RegExp(`(${k}):\\s*[^;}]+`, "g"), `$1:${v}`);
  out = out.replace(/#d94343/g, "#ff7a66").replace(/#0b0b0c/g, "#12171f");
  out = out.replace(/([^{}]+)\{([^{}]*)\}/g, (m, sel, body) => {
    const lead = sel.match(/^(?:\s|\/\*[\s\S]*?\*\/)*/)[0];
    const r = rule(sel.slice(lead.length), body);
    return r === null ? m : lead + r;
  });
  return out + tail;
}

export function daylight(html) {
  return html
    .replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/g, (m, a, css, z) => a + daylightCss(css) + z)
    .replace(/style="([^"]*)"/g, (m, b) => `style="${b.replace(/font-family:var\(--f-mono\);?/g, "").replace(/color:var\(--coral\)/g, "color:var(--accent)")}"`)
    .replace(/ style=""/g, "")
    .replace(/\s?<span class="arrow">↗<\/span>/g, "").replace(/\s?↗/g, "");
}
