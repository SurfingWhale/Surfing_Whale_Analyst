// app/studio/test/gate.ts
// Whether the studio's test mode may run on this page. Kept apart from the
// samples so a page that only asks does not carry them. See ./testMode.ts.
import { SIGN_IN_HOST } from "@/app/lib/firebaseConfig";

const LOCAL = new Set(["localhost", "127.0.0.1", "[::1]"]);
const KEY = "studio-test";

/** The build flag and an address it is allowed on, together. */
export function testModeOn(): boolean {
  if (typeof window === "undefined") return false;
  const { hostname, search } = window.location;
  const flag = process.env.STUDIO_TEST;
  if (flag === "local") return LOCAL.has(hostname);
  if (flag !== "preview") return false;
  const previewHost =
    hostname.endsWith(".vercel.app") && hostname !== SIGN_IN_HOST && hostname !== "surfing-whale.vercel.app";
  if (!previewHost) return false;
  if (new URLSearchParams(search).has("test")) sessionStorage.setItem(KEY, "1");
  return sessionStorage.getItem(KEY) === "1";
}

