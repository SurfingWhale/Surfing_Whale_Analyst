import type { NextConfig } from "next";
import { FIREBASE } from "./app/lib/firebaseConfig";

const firebaseProject = FIREBASE.projectId;

// The studio's test mode (app/studio/test/testMode.ts): sample content, no
// sign-in, no database. "local" for a build started by hand with
// STUDIO_TEST=1 off any host; "preview" on a Vercel preview deployment, where
// it still waits for ?test in the address. Never on a production build, even
// if someone sets the variable there.
const vercelEnv = process.env.VERCEL_ENV;
const hosted = Boolean(process.env.VERCEL || process.env.NETLIFY || process.env.CI);
const studioTest =
  vercelEnv === "preview" ? "preview" : process.env.STUDIO_TEST === "1" && !hosted ? "local" : "";

const nextConfig: NextConfig = {
  env: { STUDIO_TEST: studioTest },
  images: {
    remotePatterns: [
      // Photographs uploaded before the move to Supabase.
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
      // Covers on the Substack cards (app/lib/substack.ts).
      { protocol: "https", hostname: "substackcdn.com", pathname: "/image/fetch/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // Firebase's sign-in handler, served from this site's own origin. The
  // home-screen app on an iPhone keeps its storage apart from Safari's, and a
  // redirect that comes back through firebaseapp.com lands in the wrong one.
  // See app/studio/firebase.ts and creative-hub standards/auth.md.
  // The public archive was folded into the studio's photo library, which is
  // private. Anything bookmarked lands on the front page, not a 404.
  async redirects() {
    return [{ source: "/archive", destination: "/", permanent: false }];
  },
  async rewrites() {
    if (!firebaseProject) return [];
    const origin = `https://${firebaseProject}.firebaseapp.com`;
    return [
      { source: "/__/auth/:path*", destination: `${origin}/__/auth/:path*` },
      { source: "/__/firebase/:path*", destination: `${origin}/__/firebase/:path*` },
    ];
  },
};

export default nextConfig;
