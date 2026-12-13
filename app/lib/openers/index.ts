// app/lib/openers/index.ts
//
// Which opening picture each study gets, by slug. See types.ts for what a
// scene is. A study not listed here opens as before, with no picture.
import type { OpenerScene } from "./types";
import { SCENES } from "./scenes";

export const openerFor = (slug: string): OpenerScene | undefined => SCENES[slug];
