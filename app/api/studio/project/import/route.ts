// app/api/studio/project/import/route.ts
// The prepared case studies in app/lib/projectDrafts.ts, brought in from the
// studio. GET says what a press would do and writes nothing; POST does it.
// Same sign-in as the project route, checked before anything is read.
// Nothing here publishes: every row it writes is a draft.
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isUnlocked } from "@/app/lib/darkroomSession";
import { SetupError } from "@/app/lib/db";
import { configured, draftStatus, importDrafts } from "@/app/lib/projects";

function guard(): NextResponse | null {
  if (!configured()) {
    return NextResponse.json({ error: "Supabase is not connected on this deployment." }, { status: 503 });
  }
  return null;
}

function failed(err: unknown, what: string): NextResponse {
  console.error(`${what} failed:`, err instanceof Error ? err.message : err);
  if (err instanceof SetupError) return NextResponse.json({ error: err.message }, { status: 503 });
  return NextResponse.json({ error: "Unable to reach the projects table. Try again in a moment." }, { status: 502 });
}

export async function GET(): Promise<NextResponse> {
  if (!(await isUnlocked())) return NextResponse.json({ error: "Locked." }, { status: 401 });
  const bad = guard();
  if (bad) return bad;
  try {
    return NextResponse.json({ drafts: await draftStatus() });
  } catch (err) {
    return failed(err, "Draft status");
  }
}

export async function POST(): Promise<NextResponse> {
  if (!(await isUnlocked())) return NextResponse.json({ error: "Locked." }, { status: 401 });
  const bad = guard();
  if (bad) return bad;
  try {
    const result = await importDrafts();
    // Drafts are not on the site, but the studio list and any page that
    // reads the table should not serve a stale copy.
    revalidatePath("/");
    revalidatePath("/work/p/[slug]", "page");
    return NextResponse.json(result);
  } catch (err) {
    return failed(err, "Draft import");
  }
}
