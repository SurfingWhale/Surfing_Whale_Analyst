// Sends a lead to AgenticWhale, the one door every site's leads go through
// (AgenticWhale docs/03_ARCHITECTURE/LEAD_ROUTING.md). From there it lands in
// SalesPal. Server only: the secret never reaches the browser.
//
// Env: AGENTICWHALE_SITE_SECRET (this site's own secret, set the same value as
// AW_SITE_SECRET_<SITE> in AgenticWhale), AGENTICWHALE_URL (optional).
// Template: vibing_director skills/lead-intake.
import { createHmac } from "node:crypto";

export type LeadV1 = {
  v: 1;
  site: string;
  siteUrl?: string;
  contact: { name: string; email?: string; whatsapp?: string; business?: string };
  answers?: { need?: string; timing?: string; heardFrom?: string; budget?: string; message?: string };
  attribution?: Record<string, string>;
};

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const WHATSAPP = /^\+?[0-9 -]{8,20}$/;

/** One "kontak" box holds either an email or a WhatsApp number. */
export function reachFrom(kontak: string): { email?: string; whatsapp?: string } {
  const k = kontak.trim();
  if (EMAIL.test(k)) return { email: k.slice(0, 200) };
  const wa = k.replace(/[^\d+ -]/g, "").trim();
  return WHATSAPP.test(wa) ? { whatsapp: wa } : {};
}

/** Never throws: a lead that can't be routed must not break the form. */
export async function sendLead(site: string, id: string, lead: LeadV1, clientIp = ""): Promise<{ ok: boolean; status: number }> {
  const secret = process.env.AGENTICWHALE_SITE_SECRET || "";
  if (!secret) return { ok: false, status: 503 };
  const url = process.env.AGENTICWHALE_URL || "https://agentic-whale.vercel.app/api/leads";
  const body = JSON.stringify({ kind: "lead", id, lead });
  const ts = Math.floor(Date.now() / 1000);
  const sig = createHmac("sha256", secret).update(`${ts}.${body}`).digest("hex");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-AW-Site": site,
        "X-AW-Timestamp": String(ts),
        "X-AW-Signature": `v1=${sig}`,
        ...(clientIp ? { "X-AW-Client-IP": clientIp.slice(0, 64) } : {}),
      },
      body,
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) console.warn(`[agenticwhale] lead ${id} answered ${res.status}`);
    return { ok: res.ok, status: res.status };
  } catch (e) {
    console.warn(`[agenticwhale] lead ${id} not sent:`, (e as Error)?.name || e);
    return { ok: false, status: 0 };
  }
}

export const clientIpOf = (req: Request) => (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
