// app/api/studio/project/extras/route.ts
// PRD M1: the studio sends the study's blocks and gets them back with the
// pieces that still live in code (app/lib/reading/extras.ts) moved in as
// blocks. Nothing is saved here; the studio fills its editor and the author
// saves. Same sign-in as the project route.
import { NextRequest, NextResponse } from "next/server";
import { isUnlocked } from "@/app/lib/darkroomSession";
import { readingFor } from "@/app/lib/reading/extras";
import { extrasToBlocks } from "@/app/lib/reading/toBlocks";
import type { Block } from "@/app/lib/writing";

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!(await isUnlocked())) return NextResponse.json({ error: "Locked." }, { status: 401 });
  const body = await req.json().catch(() => null);
  const slug = typeof body?.slug === "string" ? body.slug : "";
  const lang = body?.lang === "id" ? "id" : "en";
  const blocks = Array.isArray(body?.blocks) ? (body.blocks as Block[]).slice(0, 400) : [];
  if (!slug) return NextResponse.json({ error: "No study." }, { status: 400 });
  return NextResponse.json(extrasToBlocks(blocks, readingFor(slug, lang)));
}
