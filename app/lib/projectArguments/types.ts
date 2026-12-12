// app/lib/projectArguments/types.ts
import type { Block } from "../writing";
import type { MadeRow } from "../projects";

/** An argumentative rewrite of a study, written in Indonesian first. */
export interface ArgumentRewrite {
  short: string;
  title: string;
  kicker: string;
  claim: string;
  method: string;
  facts: string[];
  made: MadeRow[];
  blocks: Block[];
}
