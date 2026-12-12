// app/lib/projectArguments/deep/index.ts
// Every deepening, in the order they were written. See ../deepen.ts.
import type { Deepening } from "../deepen";
import { DEEP_1 } from "./batch1";

export const DEEPENINGS: Deepening[] = [...DEEP_1];

const norm = (s: string) => s.trim().toLowerCase().replace(/[‘’]/g, "'");
export const deepeningFor = (short: string): Deepening | undefined =>
  DEEPENINGS.find((d) => norm(d.short) === norm(short));
