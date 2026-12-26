/* The last step of the build: public/sitemap.xml against the pages that were really built.
   Every page a search engine may index is listed, nothing else of ours is, and the language pairs in the map
   are the ones in the head of the page. Pages of the other repositories (/store/, demo.html) are not in dist. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(resolve(dirname(fileURLToPath(import.meta.url)), ".."), "dist"), SITE = "https://shulgin.is-a.dev";
const map = new Map([...readFileSync(join(dist, "sitemap.xml"), "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => [m[1].match(/<loc>([^<]+)/)[1], m[1]]));
const pairs = (s) => [...s.matchAll(/hreflang="([a-z-]+)" href="([^"]+)"/g)].map((m) => `${m[1]} ${m[2]}`).sort().join("\n");
const bad = [];
let n = 0;
for (const f of readdirSync(dist, { recursive: true })) {
  if (!/(^|\/)index\.html$/.test(f)) continue;
  const html = readFileSync(join(dist, f), "utf8"), head = html.slice(0, html.indexOf("</head>")), url = `${SITE}/${f.replace(/index\.html$/, "")}`;
  /* a page that only sends the reader on (the Workers, the closed lab) or asks not to be indexed */
  if (/http-equiv="refresh"/i.test(head) || /<meta name="robots" content="[^"]*noindex/.test(head)) { if (map.has(url)) bad.push(`listed, but not for search: ${url}`); continue; }
  n++;
  const canonical = head.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== url) bad.push(`canonical of ${url} is ${canonical}`);
  if (!map.has(url)) bad.push(`not in the map: ${url}`);
  else if (pairs(map.get(url)) !== pairs(head)) bad.push(`other language pairs in the map: ${url}`);
}
for (const url of map.keys()) {
  const path = url.slice(SITE.length);
  if (!/^\/(store|agent-graph-inspector)\//.test(path) && !existsSync(join(dist, path, "index.html"))) bad.push(`no such page: ${url}`);
}
if (bad.length) throw new Error(`sitemap:\n  ${bad.join("\n  ")}`);
console.log(`sitemap: ${n} pages of this build, ${map.size} addresses`);
