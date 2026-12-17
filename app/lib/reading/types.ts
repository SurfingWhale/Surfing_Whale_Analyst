// app/lib/reading/types.ts
//
// The reading features a study can opt into, beyond what every study gets
// (a summary box, a progress bar, a section menu and related studies).
//
// Everything that sits next to a picture is anchored by the picture's URL,
// not by its position: the English draft and the Indonesian rewrite of a
// study share the same files, so one anchor works in both, and a paragraph
// added in the studio does not shift it.
import type { Lang } from "../ui-text";

/** How a value is written. The formatter is on the client (format.ts). */
export type Unit =
  | "rupiah" | "minutes" | "tfr" | "twh" | "pct" | "count"
  /** Whole percent, years with one decimal, "4.0×", US dollars, million tonnes, a plain one-decimal number. */
  | "pct0" | "years" | "times" | "usd" | "mt" | "dec1"
  /** Megawatts, kilowatt-hours, grams of CO₂ per kWh. */
  | "mw" | "kwh" | "gkwh"
  /** A calendar year (2025, no separator), an age, hours, a plain whole number with separators. */
  | "yr" | "age" | "hours" | "num0";

export interface Series {
  key: string;
  label: string;
  /** A CSS colour. Stay inside the site's palette (format.ts). */
  color: string;
  points: [number, number][];
}

/** A line chart drawn in SVG, with a tooltip on tap or hover. */
export interface LineChartSpec {
  /** The point of the chart, said as a sentence. */
  title: string;
  /** The line under it: what it shows and where it came from. */
  caption?: string;
  /** Read by a screen reader in place of the picture. */
  alt: string;
  series: Series[];
  unit: Unit;
  yMin?: number;
  yMax?: number;
  /** Years to label on the line. */
  marks?: number[];
  /** A dashed horizontal line, e.g. the replacement birth rate. */
  ref?: { y: number; label: string };
  /** Dots on the known years, for a series with gaps between them. */
  dots?: boolean;
  /** The one series the chart is about (research, 17 Dec 2026: one strong
   *  colour, the rest grey). Without it every series keeps its colour. */
  focus?: string;
  /** Short sentences written on the chart beside a point: a turning point,
   *  an outlier, a rule that changed. They say what the reader is looking
   *  at, so keep each to a few words. */
  notes?: ChartNote[];
}

/** A note on a chart at one x, on one series (the first by default). */
export interface ChartNote {
  x: number;
  text: string;
  series?: string;
}

/** Guess a number on a slider before the chart that answers it. */
export interface SliderGuess {
  kind: "slider";
  question: string;
  min: number;
  max: number;
  step: number;
  start: number;
  answer: number;
  unit: Unit;
  /** Within this of the answer counts as close. */
  near: number;
  /** One or two sentences said after the reveal. */
  explain: string;
}

/** Draw the rest of a line, then see the real one (after NYT "You Draw It"). */
export interface DrawGuess {
  kind: "draw";
  question: string;
  points: [number, number][];
  /** The line is given up to and including this x. */
  knownUntil: number;
  yMin: number;
  yMax: number;
  unit: Unit;
  label: string;
  explain: string;
}

export type Guess = SliderGuess | DrawGuess;

/** One step of a scrolling story over a fixed chart. */
export interface ScrollyStep {
  text: string;
  /** Series keys drawn in colour; the rest go grey. "total" outlines the top. */
  focus: string[];
  /** Shade these years. */
  band?: [number, number];
  /** A label written on the chart at this step. */
  note?: string;
}

export interface Scrolly {
  /** Which stacked chart to draw. Only one exists so far. */
  chart: "electricity-mix";
  alt: string;
  steps: ScrollyStep[];
}

export interface BigNumber {
  value: string;
  label: string;
  note?: string;
}

export interface ReadingExtras {
  /** The main claim in one sentence, and three points. Without it, the
   *  summary box is built from the section titles. */
  summary?: { claim: string; points: string[] };
  /** Keyed by picture URL: a guess shown before it, hiding it until answered. */
  guess?: Record<string, Guess>;
  /** Keyed by picture URL: an interactive chart drawn in its place. */
  chart?: Record<string, LineChartSpec>;
  /** Keyed by picture URL: a scrolling story in its place. */
  scrolly?: Record<string, Scrolly>;
  /** Keyed by picture URL: a big number after it. */
  stat?: Record<string, BigNumber>;
  /** Keyed by picture URL: a pull quote after it. */
  pull?: Record<string, string>;
  /** Keyed by picture URL: a title that states the chart's point. */
  title?: Record<string, string>;
  /** Keyed by picture URL: a scrolling story told right after the picture. */
  story?: Record<string, Story>;
  /** Keyed by picture URL: an interactive view after the picture (viz.ts). */
  viz?: Record<string, Viz>;
  /** Keyed by the opening words of a paragraph: an interactive view drawn
   *  right after that paragraph. Hangs on words already in the study, so it
   *  shows on a copy imported before the view was written, with no picture
   *  to add and nothing to import again. */
  after?: Record<string, Viz>;
  /** Keyed by picture URL: a small illustration to play with, drawn before
   *  the picture (scenes/). */
  scene?: Record<string, Scene>;
  /** How sure the study is of its findings, in three tiers, and the cheapest
   *  test that would prove it wrong (after the padel study). Shown after the
   *  study's stance, before its limits. */
  sure?: Sure;
}

/** Each line is one finding, in the study's own words and numbers. */
export interface Sure {
  /** Safe to act on. */
  solid: string[];
  /** True as far as it goes; read with care. */
  careful: string[];
  /** Still a hunch: fits the data, not tested by it. */
  hunch: string[];
  /** One concrete, cheap next step that would show the study wrong. */
  test: string;
}

export type ReadingConfig = Partial<Record<Lang, ReadingExtras>>;

// ── Story: a scrolling walk through a chart built from the study's own
// numbers. Unlike Scrolly (one fixed electricity chart), a story carries its
// data inline and can change form between steps: bars, a slope, a dot strip,
// a waffle of 100 squares, or lines. Every number in it must be one the
// study states and sources.

/** One bar, dot or slope row. `b` is the second value of a slope. */
export interface StoryItem {
  key: string;
  label: string;
  value: number;
  b?: number;
  /** A colour for this item when it is in focus; defaults to the point blue. */
  color?: string;
}

export type StoryView =
  /** Horizontal bars, in the order given. Negative values go left of zero. */
  | { kind: "bars"; items: StoryItem[]; unit: Unit; max?: number }
  /** Two columns, a line per item from `value` (left) to `b` (right). */
  | { kind: "slope"; from: string; to: string; items: StoryItem[]; unit: Unit; min?: number; max?: number }
  /** One axis, a dot per item; labels sit beside the dots in focus. */
  | { kind: "dots"; items: StoryItem[]; unit: Unit; min?: number; max?: number; ref?: { value: number; label: string } }
  /** 100 squares split into parts. Values are shares that sum to about 100. */
  | { kind: "waffle"; items: StoryItem[] }
  /** Lines over years, as in LineChart, without the tooltip. */
  | { kind: "lines"; series: Series[]; unit: Unit; yMin?: number; yMax?: number; ref?: { y: number; label: string };
      /** Largest step between points that is still drawn as one line (default 1: a missing year breaks it). */
      gap?: number };

export interface StoryStep {
  text: string;
  /** Which view this step shows (index into `views`). */
  view: number;
  /** Item or series keys in colour; the rest go grey. Empty = all in colour. */
  focus?: string[];
  /** A short label written at the top of the chart. */
  note?: string;
}

export interface Story {
  /** A heading over the story, said as its point. */
  title: string;
  /** Read by a screen reader: what the chart shows, with its numbers. */
  alt: string;
  /** Where the numbers come from, shown under the chart. */
  source: string;
  views: StoryView[];
  steps: StoryStep[];
}

// ── Viz: a heavier interactive view hung after a picture. Its data lives in
// app/lib/reading/viz/, and anything big (a WebGL map) loads only when the
// reader asks for it, so the page itself stays light on a phone.

/** Power plants as columns on Indonesia: a light 2.5D drawing first, a 3D
 *  map (MapLibre) on request. */
export interface PlantsViz {
  kind: "plants";
  /** The point of the view, said as a sentence. */
  title: string;
  /** What it shows and where the data came from. */
  caption: string;
  /** Read by a screen reader in place of the drawing. */
  alt: string;
}

/** The bomber of the Abraham Wald story, drawn by hand: the reader taps the
 *  part they would armour, then the hits of the planes that never came
 *  back appear. An illustration, not data; the caption must say so. */
export type BomberZone = "wing" | "body" | "tail" | "engine" | "cockpit";
export interface BomberViz {
  kind: "bomber";
  title: string;
  caption: string;
  alt: string;
  /** The question put to the reader before they tap. */
  ask: string;
  /** What each part is called. */
  zones: Record<BomberZone, string>;
  /** Said after a tap on a part full of holes; {zone} is the part's name. */
  pickedHoled: string;
  /** Said after a tap on a part with no holes; {zone} is the part's name. */
  pickedClean: string;
  /** The button that shows the planes that never came back. */
  revealButton: string;
  /** The point, said once the lost planes are shown. */
  reveal: string;
  /** Legend: holes on the planes that came back, and on the ones that did not. */
  legendBack: string;
  legendLost: string;
  again: string;
}

/** A whole cohort as one square each, seen at different moments: all alike
 *  at first, then by what became of them, then only the survivors. */
export interface FadeGroup {
  label: string;
  count: number;
  color: string;
  /** How visible the group stays once time has passed, 0 to 1. */
  fade: number;
}
export interface FadeStep {
  /** The chip's words. */
  chip: string;
  /** What this moment shows, said as a sentence or two. */
  text: string;
  /** all: every square alike; fate: coloured and faded by group; keep: only the first group. */
  show: "all" | "fate" | "keep";
}
export interface FadeViz {
  kind: "fade";
  title: string;
  caption: string;
  alt: string;
  /** The first group is the survivors. */
  groups: FadeGroup[];
  steps: FadeStep[];
}

/** A map that carries a study's point by place: a light flat drawing with a
 *  small illustration first, a tilted 3D map (MapLibre) only on a tap. Its
 *  data lives in app/lib/reading/viz/storymaps/, one file per map, loaded
 *  only by the study that shows it. */
export type StoryMapId = "hospital" | "green" | "bluezone" | "cappuccino" | "measles";
export interface StoryMapViz {
  kind: "map";
  map: StoryMapId;
  /** The point of the map, said as a sentence. */
  title: string;
  /** What it shows, where the data came from and what is left out. */
  caption: string;
  /** Read by a screen reader in place of the map, with its numbers. */
  alt: string;
}

export type Viz = PlantsViz | BomberViz | FadeViz | StoryMapViz;

// ── Scene: a small illustration the reader plays with, drawn before a
// picture to carry the study's central idea (after the "bomber with bullet
// holes" picture that makes survivorship bias click). Three kinds, all light
// SVG and HTML with no extra library: little pictures that change as the
// reader taps through, a slider that answers "what if", and a simulation
// the reader runs again and again. Every number in one must be one the
// study states.

export type SceneIcon =
  | "person" | "seat" | "shop" | "bike" | "cup" | "baby" | "shoe" | "ball" | "medal"
  | "moto" | "plane" | "tree" | "star" | "house" | "coin" | "clock" | "bolt" | "factory"
  | "runner" | "heart" | "music" | "film" | "sofa" | "hospital" | "passport" | "chess"
  | "wrench" | "drop" | "sun" | "glove" | "car" | "bowl" | "puck" | "mountain" | "tv"
  | "flag" | "chat" | "cloud" | "check" | "cross";

/** How a picture is coloured: the site's blue, orange, green, two greys, or
 *  only an outline (something missing). */
export type SceneTone = "point" | "second" | "green" | "grey" | "dark" | "ghost";

export interface SceneGroup {
  n: number;
  tone: SceneTone;
  label: string;
  icon?: SceneIcon;
  /** In an isometric scene: the area of the place where this group stands
   *  (default "main"). */
  zone?: string;
  /** In an isometric scene: pile the group up on one spot. */
  stack?: boolean;
  /** In an isometric scene: false hides the count over the group. */
  pin?: boolean;
}

/** The place an isometric scene is set in (IsoCrowd.tsx). */
export type IsoWorld = "stadium" | "track" | "circuit" | "street" | "town" | "road" | "ship" | "mountain" | "cinema" | "islands";

/** Little pictures in a grid; each tap shows the next split of them. */
export interface IconsScene {
  kind: "icons";
  title: string;
  alt: string;
  source: string;
  icon: SceneIcon;
  /** Pictures per row (default 10). */
  cols?: number;
  /** What one picture stands for, shown under the grid. Required (PRD V4):
   *  a reused icon is only a counting unit, and the unit is written. */
  unit: string;
  /** When set, the pictures stand as little figures in this living
   *  isometric place instead of a flat grid. */
  world?: IsoWorld;
  /** A step's own unit overrides the scene's; the pictures then swap
   *  instead of moving, since they stand for something else. */
  steps: { text: string; groups: SceneGroup[]; unit?: string }[];
}

/** A slider the reader drags; each output is read off a table by straight
 *  lines between its points. */
export interface WhatIfScene {
  kind: "whatif";
  title: string;
  alt: string;
  source: string;
  input: { label: string; min: number; max: number; step: number; start: number; unit: Unit };
  outputs: { label: string; unit: Unit; table: [number, number][]; tone?: SceneTone; max?: number }[];
  /** Said under the slider: the first line whose `upTo` is at or above the
   *  slider. {x} is the slider, {0}, {1}… the outputs, all formatted. */
  say: { upTo: number; text: string }[];
}

/** Run a chance process the reader can repeat, at a few sizes. Without
 *  values it counts the share of the first outcome; with values it averages
 *  them (star ratings). Each run is kept as a dot, so the spread shows. */
export interface SampleScene {
  kind: "sample";
  title: string;
  alt: string;
  source: string;
  icon: SceneIcon;
  outcomes: { label: string; p: number; tone: SceneTone; value?: number }[];
  sizes: number[];
  /** The long-run answer, marked on the strip of results. */
  truth: { value: number; label: string };
  /** Said after the first few runs. */
  explain: string;
  /** For averages: the ends of the strip. Shares run 0–100. */
  range?: [number, number];
}

/** Shares of power by kind of source, in any unit (they are normalised). */
export interface GridFlows {
  coal?: number;
  /** Gas and oil. */
  fossil?: number;
  /** Hydro, geothermal and bioenergy. */
  renew?: number;
  /** Solar and wind. */
  solar?: number;
}

/** One state of the power-system picture. */
export interface GridStep {
  year: string;
  /** Size of the system as shown in the corner, e.g. "98 TWh". */
  total: string;
  text: string;
  flows: GridFlows;
  /** How many pulses run along the lines (more power, more pulses). */
  pulses: number;
  /** Older power drawn as grey pulses under the new ones. */
  base?: GridFlows;
  basePulses?: number;
  /** 1–3 coal units standing. */
  coalUnits: number;
  /** Smoke puffs per stack. */
  smoke: number;
  /** 0–2: which city blocks stand. */
  cityStep: number;
  /** Share of windows lit, 0–1. */
  lit: number;
  dimFossil?: boolean;
  camera?: "wide" | "city" | "coal" | "line";
  legend: { label: string; src: "coal" | "fossil" | "renew" | "solar" | "ghost" }[];
}

/** An isometric, moving picture of a power system: plants, high-voltage
 *  towers, a city, with current flowing along the lines. */
export interface GridScene {
  kind: "grid";
  title: string;
  alt: string;
  source: string;
  labels: { coal: string; fossil: string; renew: string; solar: string; line: string; city: string };
  steps: GridStep[];
}

export type Scene = IconsScene | WhatIfScene | SampleScene | GridScene;
