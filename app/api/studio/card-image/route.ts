// app/api/studio/card-image/route.ts
// A parallax card's archive photo or cut-out (17 Dec 2026). The same checks
// as a library upload (app/lib/receivePhoto.ts), but into the "projects"
// folder: a library photo shows in the public photo gallery as Fauzy's own
// work, and an archive photo is not his.
import { NextRequest } from "next/server";
import { receivePhoto } from "@/app/lib/receivePhoto";

export const POST = (req: NextRequest) => receivePhoto(req, "projects");
