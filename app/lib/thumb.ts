// app/lib/thumb.ts
//
// A smaller copy of one of our own pictures, cut by Next's image optimizer.
//
// The charts are drawn at 1600px wide. On a phone the front page shows dozens
// of them, and Safari on an iPhone keeps every decoded picture in memory: at
// full size that was enough for iOS to kill the tab ("A problem repeatedly
// occurred"). A 640px copy decodes to a sixth of the pixels and looks the same
// at phone width. Only our own files go through it; anything else, and SVG,
// which the optimizer refuses, is passed through as it is.
const WIDTHS = [384, 640, 828, 1080] as const;

export function thumb(src: string | undefined, width: (typeof WIDTHS)[number] = 640): string | undefined {
  if (!src) return src;
  if (!src.startsWith("/") || src.startsWith("//") || /\.svg([?#]|$)/i.test(src) || src.startsWith("/_next/")) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}
