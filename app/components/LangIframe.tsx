"use client";
// app/components/LangIframe.tsx
//
// An iframe inside one language's copy of a page. Both copies are in the
// HTML (Lang.tsx), and a browser loads a hidden iframe anyway, so a live map
// would load twice. This one mounts only in the copy the visitor is reading,
// and only after hydration, when the language is known.
import { useEffect, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import { useLang } from "./useLang";

export function LangIframe({ lang, ...props }: { lang?: Lang } & React.IframeHTMLAttributes<HTMLIFrameElement>) {
  const current = useLang();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (lang && (!mounted || current !== lang)) return null;
  return <iframe {...props} />;
}
