// app/lib/projectArguments/deep/index.ts
// Every deepening, in the order they were written. See ../deepen.ts.
import type { Deepening } from "../deepen";
import { DEEP_1 } from "./batch1";
import { DEEP_2 } from "./batch2";
import { DEEP_3 } from "./batch3";

export const DEEPENINGS: Deepening[] = [...DEEP_1, ...DEEP_2, ...DEEP_3];

const norm = (s: string) => s.trim().toLowerCase().replace(/[‘’]/g, "'");
export const deepeningFor = (short: string): Deepening | undefined =>
  DEEPENINGS.find((d) => norm(d.short) === norm(short));
