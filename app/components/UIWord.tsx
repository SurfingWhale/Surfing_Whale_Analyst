"use client";
// app/components/UIWord.tsx
//
// One interface word inside a server component. ProjectHero and NextProject
// render on the server, where the interface language is unknown, so a label
// like "Next project" sits in its own small client island and follows the
// language toggle like the nav does.
import { useUI } from "./useLang";
import type { UI } from "@/app/lib/ui-text";

type Words = {
  [K in keyof (typeof UI)["en"]]: (typeof UI)["en"][K] extends string ? K : never;
}[keyof (typeof UI)["en"]];

export function UIWord({ k }: { k: Words }) {
  const ui = useUI();
  return <>{ui[k]}</>;
}
