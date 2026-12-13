// app/lib/reading/scenes/index.ts
//
// Small illustrations to play with (types.ts: Scene), by slug, language and
// picture URL; readingFor() merges them in. Each batch file holds a few
// studies, so threads adding stories elsewhere do not collide with these.
import type { Lang } from "../../ui-text";
import type { Scene } from "../types";

export type SceneSet = Record<string, Partial<Record<Lang, Record<string, Scene>>>>;

import { SCENES_A } from "./a";
import { SCENES_B } from "./b";
import { SCENES_C } from "./c";
import { SCENES_D } from "./d";

const SETS: SceneSet[] = [SCENES_A, SCENES_B, SCENES_C, SCENES_D];

export const SCENES: SceneSet = Object.assign({}, ...SETS);
