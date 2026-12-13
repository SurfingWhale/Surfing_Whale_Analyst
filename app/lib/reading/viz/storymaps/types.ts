// app/lib/reading/viz/storymaps/types.ts
//
// The shape of one story map's data. The land outline is already projected
// into a box `w` wide and `h` tall (equirectangular, squeezed by the cosine
// of the middle latitude), so the drawing needs no map library. Points stay
// in longitude and latitude so the 3D map can use them too.

/** [name or ISO code, longitude, latitude, one value per mode or year (null
 *  when the study has no number for it), then anything else the map shows
 *  on a tap]. */
export type StoryPoint = [string, number, number, (number | null)[], ...unknown[]];

export interface StoryMapData {
  id: string;
  /** West, south, east, north. */
  bounds: [number, number, number, number];
  w: number;
  h: number;
  /** SVG path of the land, in the w × h box. */
  land: string;
  points: StoryPoint[];
  /** Country shapes drawn in colour, by ISO code (measles only). */
  shapes?: Record<string, string>;
  /** Places named on the map without a value: [name, longitude, latitude]. */
  marks?: [string, number, number][];
  /** The years behind a slider, when the values are a time series. */
  years?: number[];
}
