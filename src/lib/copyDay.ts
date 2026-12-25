/* One training day of a copy bot, played by the rules the reader sets. The deals are invented, the arithmetic is the
   real one: a copy is the same share of the reader's capital as the leader's deal is of his, cut by the rules. */
export type Act = "buy" | "add" | "close";
/* move = how far the coin has gone from the price of its first deal by this moment; slip = how far it ran in the second of the copy */
export type Deal = { at: string; coin: string; act: Act; usd: number; slip: number; moves: Record<string, number> };
export type Rules = { cap: number; slip: number; stop: number };
export type Kind = "full" | "cut" | "capped" | "ran" | "closed" | "stop" | "paused" | "none";
export type Step = { kind: Kind; want: number; got: number; pnl: number; day: number; sold: string[] };

export const SHARE = 0.02;   // the reader has $5 000 against the leader's $250 000
export const deals: Deal[] = [
  { at: "09:12", coin: "ETH", act: "buy",   usd: 15000, slip: 0.1, moves: {} },
  { at: "10:40", coin: "ETH", act: "add",   usd: 20000, slip: 0.1, moves: { ETH: 0.9 } },
  { at: "13:05", coin: "SOL", act: "buy",   usd: 18000, slip: 0.8, moves: { ETH: 1.6 } },
  { at: "15:30", coin: "ETH", act: "close", usd: 0,     slip: 0.1, moves: { ETH: 2.1, SOL: -1 } },
  { at: "17:20", coin: "BTC", act: "buy",   usd: 40000, slip: 0.1, moves: { SOL: -2 } },
  { at: "19:45", coin: "BTC", act: "add",   usd: 30000, slip: 0.1, moves: { SOL: -5, BTC: -6 } },
  { at: "21:10", coin: "BTC", act: "close", usd: 0,     slip: 0.1, moves: { SOL: -6, BTC: -12 } },
];
export const FREE: Rules = { cap: Infinity, slip: Infinity, stop: Infinity };

export function play(rules: Rules): Step[] {
  const open = new Map<string, { usd: number; units: number }>(), out: Step[] = [];
  let banked = 0, paused = false;
  for (const d of deals) {
    const price = (c: string) => 1 + (d.moves[c] ?? 0) / 100;
    const worth = (c: string) => { const p = open.get(c)!; return p.units * price(c) - p.usd; };
    const day = () => banked + [...open.keys()].reduce((s, c) => s + worth(c), 0);
    const want = d.usd * SHARE;
    const put = (s: Partial<Step> & { kind: Kind }) => out.push({ want, got: 0, pnl: 0, sold: [], day: day(), ...s });
    if (paused) { put({ kind: "paused" }); continue; }
    /* the day limit is looked at before anything else */
    if (day() <= -rules.stop) {
      const sold = [...open.keys()]; open.clear(); banked = -rules.stop; paused = true;
      put({ kind: "stop", sold }); continue;
    }
    if (d.act === "close") {
      if (!open.has(d.coin)) { put({ kind: "none" }); continue; }
      const pnl = worth(d.coin); banked += pnl; open.delete(d.coin);
      put({ kind: "closed", pnl }); continue;
    }
    if (d.slip > rules.slip) { put({ kind: "ran" }); continue; }
    const have = open.get(d.coin), got = Math.min(want, Math.max(0, rules.cap - (have?.usd ?? 0)));
    if (!got) { put({ kind: "capped" }); continue; }
    open.set(d.coin, { usd: (have?.usd ?? 0) + got, units: (have?.units ?? 0) + got / (price(d.coin) * (1 + d.slip / 100)) });
    put({ kind: got < want ? "cut" : "full", got });
  }
  return out;
}
