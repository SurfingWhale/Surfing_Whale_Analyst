// app/lib/topics.ts
//
// The topic chips, kept in one list so the phone shelf and the index search
// sort a new study the same way, without a database column. A topic is a set
// of words in a study's title, method or short name; a study can sit under
// several topics, or none. "apps" is the one topic that goes by track.

export interface Topic {
  key: string;
  en: string;
  id: string;
  words: RegExp;
}

export const TOPICS: Topic[] = [
  {
    key: "sport", en: "Sport", id: "Olahraga",
    words: /padel|marathon|olymp|runn|sport|court|lari|sepatu|hoka|olahraga|timnas|penalti|stadion|kandang|liga|\bf1\b|formula|sepak ?bola|piala|football|soccer|everest|maraton|olimpiade/i,
  },
  {
    key: "life", en: "Life & wellness", id: "Hidup & wellness",
    words: /life|healthy|happiness|achievement|waiting|wellness|burnout|titanic|lifeboat|babies|wedding|commute|hidup|kesehatan|bpjs|zona biru|blue zone/i,
  },
  {
    key: "city", en: "Cities & maps", id: "Kota & peta",
    words: /\bmap|peta|isochrone|kelurahan|coffee|city|kota|leaflet|folium|los angeles|jabodetabek|bintaro|commute|konbini|indomaret|motorbike|citi bike|new york/i,
  },
  {
    key: "money", en: "Money", id: "Uang",
    words: /rupiah|price|wage|ledger|money|harga|buying|\bgdp|economy|finance|keuangan|buku besar|revenue|laporan|paspor|passport|cappuccino|belanja/i,
  },
  {
    key: "energy", en: "Energy & climate", id: "Energi & iklim",
    words: /electric|emission|power plant|energy|carbon|climate|listrik|emisi|iklim/i,
  },
  { key: "apps", en: "Apps", id: "Aplikasi", words: /$^/ },
];

/** Does a study with this text (and track) sit under this topic? */
export function inTopic(t: Topic, text: string, isApp: boolean): boolean {
  return t.key === "apps" ? isApp : t.words.test(text);
}
