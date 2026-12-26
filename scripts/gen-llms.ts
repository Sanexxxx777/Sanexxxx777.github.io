/**
 * Generates public/llms.txt and public/llms-full.txt from src/data/*.ts and
 * src/i18n/dict.ts. Do not hand-edit the generated files - edit the data
 * instead and re-run `npm run gen:llms` (also runs automatically as `prebuild`).
 *
 * Card content is never hardcoded here. The only static text living in this
 * file is the handful of paragraphs that describe standalone pages
 * (proof/check/store/curated-claude-code) which have no src/data source.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { UI, META } from "../src/i18n/dict";
import type { Bi, Meta, Project, Status } from "../src/data/types";
import { formalStats, formalItems } from "../src/data/formalMath";
import type { FormalItem } from "../src/data/formalMath";
import { flagshipStats, subsystems } from "../src/data/flagship";
import { projects } from "../src/data/projects";
import { apps } from "../src/data/apps";
import { websites } from "../src/data/websites";
import type { Website } from "../src/data/websites";
import { films } from "../src/data/films";
import type { Film } from "../src/data/films";
import { releases } from "../src/data/releases";
import { principles } from "../src/data/principles";
import { services } from "../src/data/services";
import { landings } from "../src/data/landings";

const ROOT = join(__dirname, "..", "..");
const SITE = "https://shulgin.is-a.dev";

/* ---------- small helpers ---------- */

function valOf(v: Bi | string): string {
  return typeof v === "string" ? v : v.en;
}

function metaKV(m: Meta): string {
  return `${m.k.en}: ${valOf(m.v)}`;
}

function metaVK(m: Meta): string {
  return `- **${valOf(m.v)}**: ${m.k.en}`;
}

function statusDisplay(status: Status): string {
  // "closed" systems are described as retired, never as still live.
  return status === "closed" ? "retired" : status;
}

function sanitizeDashes(s: string): string {
  // Site rule: EN copy never carries an em/en dash, hyphen only. A couple of
  // upstream data fields (META.en.desc, formalStats "M1-5" range) still use
  // one - normalize here instead of hand-editing files outside this task's
  // scope (src/i18n, src/data).
  return s.replace(/[–—]/g, "-");
}

function section(title: string, bodyLines: string[]): string {
  return [title, "", ...bodyLines].join("\n");
}

/* ---------- project / app / website / film blocks (shared shape) ---------- */

function projectBlock(p: Project): string {
  const lines = [
    `### ${p.title} (${p.year}, ${statusDisplay(p.status)})`,
    p.kicker.en,
    "",
    p.desc.en,
    "",
    `Tags: ${p.tags.join(", ")}`,
    `Meta: ${p.meta.map(metaKV).join(", ")}`,
  ];
  if (p.link) lines.push(`Link: ${p.link}`);
  return lines.join("\n");
}

function websiteBlock(w: Website): string {
  const lines = [
    `### ${w.name.en} (${w.kind.en}, ${w.year})`,
    w.desc.en,
    "",
    `Tags: ${w.tags.join(", ")}`,
  ];
  if (w.href) lines.push(`Live: ${w.href}`);
  else if (w.pending) lines.push(`Status: ${w.pending.en}`);
  return lines.join("\n");
}

function filmLine(f: Film): string {
  const url = f.youtube ? `https://youtu.be/${f.youtube}` : `${SITE}/films/${f.id}.mp4`;
  return `- **${f.title.en}** (${f.kind.en}, ${f.seconds} s) - ${f.desc.en} ${url}`;
}

function formalItemBlock(i: FormalItem): string {
  const link = i.link ? ` ${i.link}` : "";
  return `- **${i.code} ${i.title.en}** - ${i.desc.en} Status: ${i.status.en}.${link}`;
}

/* ---------- LinkedIn URL, sourced from Contact.tsx (not imported as a
   module - it's a .tsx file with JSX, so we just grep the constant). ---------- */

const contactSrc = readFileSync(join(ROOT, "src", "components", "Contact.tsx"), "utf-8");
const linkedinMatch = contactSrc.match(/https:\/\/www\.linkedin\.com\/in\/[^"']+/);
if (!linkedinMatch) {
  console.error("gen-llms: could not find a LinkedIn URL in src/components/Contact.tsx");
  process.exit(1);
}
const linkedinUrl = linkedinMatch[0];

/* ---------- static paragraphs about standalone pages (no src/data source) ---------- */

const CURATED_CLAUDE_CODE_TEXT = `An open-source harness for Claude Code, MIT licensed, with no auto-running hooks: ${SITE}/curated-claude-code/ (source: https://github.com/Sanexxxx777/curated-claude-code).

The premise is that most "everything for Claude Code" collections optimize for count - hundreds of skills, agents and event hooks - and fail quietly through bloated context and hooks that mutate things without asking. This one ships ten skills that earned their place (vet, proof, workflow-upgrade, goal, konsilium, ship-secure, pre-push, system-health, teach, longread), two agents (an adversarial verifier that tries to refute a finding, and a read-only scout for evaluating incoming tools), and five always-on rules.

Release v0.2.0 (September 2026) added the \`proof\` skill: an evidence ladder - declared, implemented, exercised, integrated, observed - where you climb only to the lowest rung that decides the claim, and a four-value verdict vocabulary (pass / partial / fail / skip) that keeps "we didn't look" distinct from "we looked and it's broken". The same release added a dependency-intake guard (a package name a model proposed is a claim, not a fact) and a rule that an artifact's own claims - a \`# noqa\`, a "verified safe" comment, a PR description - carry no evidential weight in a review.`;

/* ---------- public/llms.txt ---------- */

function buildLlmsTxt(): string {
  const pages: [string, string][] = [
    ["Home", `${SITE}/`],
    ...landings.map((l): [string, string] => [`${l.crumb.en}: ${l.h1.en}`, `${SITE}/${l.slug}/`]),
    ["All packages with prices", `${SITE}/hire/en/`],
    ["CV: engineer, AI and Python backend", `${SITE}/cv/en/`],
    ["Evidence", `${SITE}/proof/`],
    ["How this site was made: seven months from a black screen to a world of keycaps", `${SITE}/cases/portfolio/`],
    ["Engineering case: Agent Graph Inspector", `${SITE}/cases/agent-graph-inspector/`],
    ["Free site check", `${SITE}/check/`],
    ["Flood any website (interactive wow site)", `${SITE}/flood/`],
    ["Burn the Letter (interactive ritual site)", `${SITE}/burn/`],
    ["Code-made video (UI and explainer videos)", `${SITE}/video/en/`],
    ["Curated Claude Code", `${SITE}/curated-claude-code/`],
    ["Store: ready-made products", `${SITE}/store/`],
    ["Hire, plain language", `${SITE}/store/prosto/`],
    ["Full portfolio as markdown", `${SITE}/llms-full.txt`],
  ];

  const openSource = [...projects, ...apps].filter((p) => p.link && p.link.includes("github.com"));
  const liveSites = websites.filter((w) => w.href);

  const blocks = [
    `# Aleksandr Shulgin (${SITE.replace("https://", "")})`,
    META.en.desc,
    section(
      "## Evidence",
      formalItems
        .filter((i) => i.link)
        .map((i) => `- [${i.code} ${i.title.en}](${i.link}): ${i.desc.en} (${i.status.en})`),
    ),
    section("## Services", services.map((x) => `- ${x.title.en}${x.price ? `, from $${x.price}` : ""}: ${x.text.en}`)),
    section("## Pages", pages.map(([label, url]) => `- [${label}](${url})`)),
    section("## Open source", openSource.map((p) => `- [${p.title}](${p.link}): ${p.desc.en}`)),
    section("## Live sites", liveSites.map((w) => `- [${w.name.en}](${w.href}): ${w.desc.en}`)),
  ];

  return sanitizeDashes(blocks.join("\n\n") + "\n");
}

/* ---------- public/llms-full.txt ---------- */

function buildLlmsFullTxt(): string {
  const today = new Date().toISOString().slice(0, 10);
  const heroLine = `${UI.en.hero_l1} ${UI.en.hero_l2} ${UI.en.hero_l3}.`;

  const stackTags: string[] = [];
  for (const item of [...projects, ...apps]) {
    for (const t of item.tags) if (!stackTags.includes(t)) stackTags.push(t);
  }
  for (const w of websites) {
    for (const t of w.tags) if (!stackTags.includes(t)) stackTags.push(t);
  }

  const blocks = [
    "# Aleksandr Shulgin",
    [UI.en.hero_eyebrow, "", heroLine, "", UI.en.hero_lede].join("\n"),

    section("## Evidence (verifiable)", [
      ...formalStats.map(metaVK),
      "",
      ...formalItems.map(formalItemBlock),
      "",
      "All PR links open in a minute; status verified via the GitHub API.",
    ]),

    section(`## Flagship: ${UI.en.flag_title}`, [
      UI.en.flag_lede,
      "",
      ...flagshipStats.map(metaVK),
      "",
      ...subsystems.map((s) => `- **${s.code} ${s.title.en}** - ${s.desc.en} [${s.tags.join(", ")}]`),
      "",
      "Methods (protocol details, signing, batching, edge) are intentionally not published.",
    ]),

    section("## Projects", [projects.map(projectBlock).join("\n\n")]),
    section("## Apps", [apps.map(projectBlock).join("\n\n")]),
    section("## Websites shipped", [websites.map(websiteBlock).join("\n\n")]),
    section("## Films rendered from code", films.map(filmLine)),
    section("## Timeline", releases.map((r) => `- ${r.ver} (${r.when.en}): ${r.title.en}. ${r.body.en}`)),
    section("## Services", services.map((x) => `- ${x.title.en}${x.price ? `, from $${x.price}` : ""}: ${x.text.en} ${x.get.map((g) => g.en).join(". ")}.`)),
    section("## Service pages", landings.flatMap((l) => [
      `### ${l.h1.en}`,
      `${SITE}/${l.slug}/ (Russian: ${SITE}/ru/${l.slug}/)`,
      l.lede.en,
      ...l.does.map((d) => `- ${d.h.en}: ${d.p.en}`),
      ...(l.prices ?? []).map((p) => `- ${p.what.en}: from $${p.price}`),
      ...l.qa.filter((x) => x.a.en).map((x) => `- Q: ${x.q.en} A: ${x.a.en}`),
      "",
    ])),
    section("## The story of this site", [
      `${SITE}/cases/portfolio/ (Russian: ${SITE}/ru/cases/portfolio/): the first version went live on May 7, 2026, black with red letters. In December 2026 it was rebuilt in three days as a bright world of keycaps. The page shows five versions under one slider, says why the site had to change, what broke on the way and how it is built.`,
    ]),
    section("## How I work", principles.map((p) => `- ${p.h.en}: ${p.p.en}`)),
    section("## Stack", [stackTags.join(", ")]),

    section("## Contact", [
      "- Email: sanexxx777@gmail.com",
      "- Telegram: https://t.me/Aleksandr_NFA",
      "- GitHub: https://github.com/Sanexxxx777",
      `- LinkedIn: ${linkedinUrl}`,
      "",
      UI.en.cm.format_v,
      UI.en.cm.focus_p,
      UI.en.cm.lang_p,
      UI.en.c_lead_p,
    ]),

    section("## Evidence page", [
      `${SITE}/proof/: public work that can be checked by link. It starts with three cards, each stating the author's part, what it shows and how to check it: the google-deepmind/formal-conjectures contribution (12 merged PRs, including seven Lean 4 formalizations and a link to someone else's formal disproof), the open-source Agent Graph Inspector with its live demo, and the horsesfarm.ru site with an editor for its owner. Below: the merged pull requests, open repositories, live sites, how agent pipelines are measured, and a note on what is deliberately absent (trading systems, bots and NDA work).`,
    ]),

    section("## Engineering case: Agent Graph Inspector", [
      `${SITE}/cases/agent-graph-inspector/: how a multi-agent run is read as a graph instead of a flat log. A Python tool with no dependencies reads a Claude Code Workflow run (journal.jsonl, agent-*.jsonl, agent-*.meta.json) and writes one self-contained HTML page with a map, a wall-clock timeline and the critical path. The case covers the input and output contract, one decision (infer the topology from timestamps, with a hand-declared option via --groups, and label which was used), a script that reproduces the reference timings (9 agents: 99.4 s as a chain, 52.7 s as a graph, 1.89x; 25 agents: 392.1 s, 84.7 s, 4.63x), and the limits. Designed and built by Aleksandr Shulgin with AI-assisted coding.`,
    ]),

    section("## Hire me", [
      `${SITE}/hire/en/ (Russian: ${SITE}/hire/): custom development (backend, integrations and AI) for founders and businesses. Opens with delivered client work: two sites with their owners' reviews (horsesfarm.ru, me4tut.ru), Telegram and MAX bots for a travel agency that send requests and client chats straight into amoCRM with no middleman service, and the author's own content factory. Four kinds of work: bots and automation (including trading bots), integrations and backend (including direct integrations that replace per-operation middleman services), AI inside workflows (including a harness for AI coding agents), repairing and finishing prototypes or inherited code. Fixed-scope packages with from-prices (Telegram bot, workflow automation, AI chat widget, vibe-code rescue, landing page, data scraping, and more), then the figures: x13 order submit speed-up in the author's own trading system (290-596 ms to 18-41 ms, March 2026), 12 merged PRs in google-deepmind/formal-conjectures, systems running in production. A message composer on the page prepares the request locally and opens Telegram or email; nothing is sent to a server.`,
    ]),

    section("## CV", [
      `${SITE}/cv/en/ (Russian: ${SITE}/cv/): a short CV, printable (Cmd+P gives white A4 pages with links spelled out). Engineer: AI and Python backend, GMT+10, remote or relocation (EU, Asia, UAE), full-time, contract or freelance. About two years of hands-on work, self-taught, building with AI tools. Four selected works (trading infrastructure with results only, Content Factory, Agent Graph Inspector, Qwerty Switcher), 12 merged PRs in google-deepmind/formal-conjectures (including seven Lean 4 formalizations and #4379, which links an external formal disproof), open-source repositories, delivered client sites and services, experience, stack and languages.`,
    ]),

    section("## Free site check", [
      `${SITE}/check/: a free express check of a website against Russia's 152-FZ, executed in an isolated Cloudflare Worker. Ladder: free check, paid 16-point audit (500 RUB), fixes.`,
    ]),

    section("## Flood any website", [
      `${SITE}/flood/: an interactive site with a flooding effect. Type any website's address, hold your finger, the page goes under water: a Cloudflare Worker renders the URL with a real headless browser (Browser Run) into a level of boxes + screenshot, the client floods it with Matter.js physics (three-point buoyancy, spring-line waves). Phone-first, free, EN/RU. Live at https://flood.site-check-worker.workers.dev`,
    ]),

    section("## Code-made video", [
      `${SITE}/video/en/ (Russian: ${SITE}/video/): short UI videos of an app and explainer videos for a company, every frame built in code (HTML/CSS rendered frame by frame to MP4), delivered in 16:9, 1:1 and 9:16 from one source. From 4 000 RUB (UI video, up to 15 s) and 5 000 RUB (explainer, up to 30 s); the samples play on the page.`,
    ]),

    section("## Curated Claude Code", [CURATED_CLAUDE_CODE_TEXT]),

    section("## Store", [
      `${SITE}/store/: ready-made products only: Qwerty Switcher (a free macOS keyboard-layout switcher, no subscription) and Living Mascot (source code of a living canvas character, $19). Custom work lives on /hire/, video on /video/, plain-language services for small businesses on /store/prosto/.`,
    ]),

    `Generated from src/data on ${today}; do not edit by hand.`,
  ];

  return sanitizeDashes(blocks.join("\n\n") + "\n");
}

/* ---------- honesty gate ---------- */

const FORBIDDEN = ["—", "–", "senior", "EIP-712", "$6/year", "IShu"];

function gate(label: string, text: string): void {
  const lines = text.split("\n");
  for (const term of FORBIDDEN) {
    const idx = lines.findIndex((l) => l.includes(term));
    if (idx !== -1) {
      console.error(`gen-llms: forbidden term ${JSON.stringify(term)} found in ${label}, line ${idx + 1}:`);
      console.error(lines[idx]);
      process.exit(1);
    }
  }
}

/* ---------- main ---------- */

const llmsTxt = buildLlmsTxt();
const llmsFullTxt = buildLlmsFullTxt();

gate("public/llms.txt", llmsTxt);
gate("public/llms-full.txt", llmsFullTxt);

writeFileSync(join(ROOT, "public", "llms.txt"), llmsTxt);
writeFileSync(join(ROOT, "public", "llms-full.txt"), llmsFullTxt);

console.log("gen-llms: wrote public/llms.txt and public/llms-full.txt");
