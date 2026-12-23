/* The same request the /hire/ form sends: Worker order-intake -> owner's Telegram (public/hire/index.html).
   Limits, contact format and answers mirror that page: change both. */
const ENDPOINT = "https://order-intake.site-check-worker.workers.dev/order";
const CONTACT_RE = /^(@[A-Za-z0-9_]{4,32}|[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24})$/;

export function normContact(v: string) {
  v = v.trim().replace(/^https?:\/\/t\.me\//i, "").replace(/^t\.me\//i, "");
  return v && !v.includes("@") ? "@" + v : v;
}
export const contactOk = (v: string) => CONTACT_RE.test(v);
export function newKey() {
  return typeof crypto.randomUUID === "function" ? crypto.randomUUID() : "k" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
}
export type OrderResult = { ok: true; id: string; due: string } | { ok: false; status: number };

export async function sendOrder(o: { task: string; contact: string; lang: string; key: string; website: string }): Promise<OrderResult> {
  const p = new URLSearchParams(location.search);
  const ref = (p.get("utm_source") || p.get("from") || "").replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 40);
  try {
    const r = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...o, ref: ref ? "home · " + ref : "home" }),
    });
    const b = await r.json().catch(() => ({}));
    return r.status === 200 && b.id ? { ok: true, id: b.id, due: b.due } : { ok: false, status: r.status };
  } catch {
    return { ok: false, status: 0 };
  }
}
