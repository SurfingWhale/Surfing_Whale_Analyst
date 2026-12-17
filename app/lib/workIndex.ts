// app/lib/workIndex.ts
// The first sentence of each published study's claim, by its card's address,
// so the /work search finds a study by what it found and not only its name.
import { cardHref, listProjects } from "./projects";

export async function claimsBySlug(): Promise<Record<string, string>> {
  const rows = await listProjects();
  const out: Record<string, string> = {};
  for (const p of rows) {
    const first = p.claim.trim().split(/(?<=[.!?])\s+/)[0] ?? "";
    out[cardHref(p)] = first.length > 200 ? `${first.slice(0, 199)}…` : first;
  }
  return out;
}
