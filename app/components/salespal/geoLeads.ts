// app/components/salespal/geoLeads.ts
//
// The sample leads behind the SalesPal map demo on the case study page.
// Real leads live in the user's private CRM and never come to this site, so
// these twelve are made up: names, numbers and points. They follow the
// sample account the page's other screenshots use (Arena Padel 90, Kedai
// Senja 83, Padel Hub 74 in "Kejar sekarang"; quadrants 3 · 4 · 2 · 3), and
// they sit around Bintaro, South Tangerang, only so the basemap has real
// streets under them. The pin colours and icons are SalesPal's own
// (components/GeoMap.tsx in the SalesPal repository).

export type Family = "fnb" | "salon" | "sport" | "clinic" | "hotel" | "school" | "shop" | "service";

export const FAMILY: Record<Family, { color: string; icon: string; id: string; en: string }> = {
  fnb: { color: "#ea580c", id: "F&B", en: "Food & drink",
    icon: '<path d="M5 9h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5h-2"/><path d="M8.5 3.5v3M12 3.5v3"/>' },
  salon: { color: "#db2777", id: "Salon", en: "Salon",
    icon: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1-5.1-1.9 5.1-1.9z"/><path d="M18.5 16.5v3M17 18h3"/>' },
  sport: { color: "#16a34a", id: "Olahraga", en: "Sport",
    icon: '<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>' },
  clinic: { color: "#e11d48", id: "Klinik", en: "Clinic",
    icon: '<path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10z"/><path d="M12 9.5v5M9.5 12h5"/>' },
  hotel: { color: "#4f46e5", id: "Penginapan", en: "Stay",
    icon: '<path d="M3 18.5v-12M3 14.5h18v4M21 14.5V12a3 3 0 0 0-3-3h-7v5.5"/><circle cx="7" cy="11.5" r="1.6"/>' },
  school: { color: "#b45309", id: "Kursus", en: "Classes",
    icon: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M18 14.8c1.8.7 3 2.4 3.5 5.2"/>' },
  shop: { color: "#7c3aed", id: "Toko", en: "Shop",
    icon: '<path d="M5 8.5h14l-1.2 11.5H6.2z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>' },
  service: { color: "#0369a1", id: "Jasa", en: "Service",
    icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M3 12.5h18"/>' },
};

export type Quadrant = "kejar" | "rawat" | "cepat" | "nanti";

export interface DemoLead {
  name: string;
  family: Family;
  score: number;
  /** Deal value in millions of rupiah. */
  value: number;
  status: { id: string; en: string };
  lng: number;
  lat: number;
  /** SalesPal's customer type, read from the chat; some leads have none yet. */
  type?: TypeId;
}

export type TypeId = "owl" | "lion" | "dolphin" | "rabbit";

/** SalesPal's four customer types, with the owner's clay characters. */
export const TYPES: Record<TypeId, { color: string; id: string; en: string; tip: { id: string; en: string } }> = {
  owl: { color: "#a78bfa", id: "Burung Hantu", en: "Owl", tip: { id: "Kirim PDF, grafik dan simulasi angka. Jangan buru-buru.", en: "Send a PDF, charts and the numbers worked out. Do not rush." } },
  lion: { color: "#f59e0b", id: "Singa", en: "Lion", tip: { id: "Kasih pilihan, jangan berdebat. Tegas dan cepat.", en: "Give options, do not argue. Be direct and quick." } },
  dolphin: { color: "#00ccff", id: "Lumba-Lumba", en: "Dolphin", tip: { id: "Bangun hubungan dulu: cerita, humor ringan, empati.", en: "Build the relationship first: stories, light humour, empathy." } },
  rabbit: { color: "#ff6b35", id: "Kelinci", en: "Rabbit", tip: { id: "Jelaskan langkah demi langkah dan kurangi rasa risikonya.", en: "Explain step by step and take the risk out of it." } },
};
export const typeSrc = (t: TypeId) => `/work/salespal/types/${t}.webp`;

/** SalesPal's own lines: score 60, value Rp 10 jt. */
export const quadrantOf = (l: DemoLead): Quadrant =>
  l.score >= 60 ? (l.value >= 10 ? "kejar" : "cepat") : l.value >= 10 ? "rawat" : "nanti";

export const QUADRANT: Record<Quadrant, { id: string; en: string; color: string }> = {
  kejar: { id: "Kejar sekarang", en: "Chase now", color: "#005eb0" },
  cepat: { id: "Cepat closing", en: "Quick close", color: "#3b8ad6" },
  rawat: { id: "Rawat", en: "Nurture", color: "#7d93ad" },
  nanti: { id: "Nanti", en: "Later", color: "#aab4c0" },
};

export const LEADS: DemoLead[] = [
  { name: "Arena Padel", family: "sport", score: 90, value: 18, status: { id: "Penawaran dikirim", en: "Quote sent" }, lng: 106.7285, lat: -6.2732, type: "lion" },
  { name: "Kedai Senja", family: "fnb", score: 83, value: 12.5, status: { id: "Kirim penawaran 9 Okt", en: "Send quote 9 Oct" }, lng: 106.7198, lat: -6.2805, type: "dolphin" },
  { name: "Padel Hub", family: "sport", score: 74, value: 15, status: { id: "Demo dijadwalkan", en: "Demo booked" }, lng: 106.7372, lat: -6.2668, type: "lion" },
  { name: "Klinik Gigi Harmoni", family: "clinic", score: 52, value: 22, status: { id: "Belum dibalas", en: "No reply yet" }, lng: 106.7121, lat: -6.2711, type: "owl" },
  { name: "Wisma Kenanga", family: "hotel", score: 45, value: 20, status: { id: "Minta dihubungi bulan depan", en: "Call back next month" }, lng: 106.7402, lat: -6.2851, type: "rabbit" },
  { name: "Sekolah Musik Nada", family: "school", score: 55, value: 14, status: { id: "Sudah ngobrol sekali", en: "One chat so far" }, lng: 106.7239, lat: -6.2638, type: "dolphin" },
  { name: "Studio Foto Lensa", family: "service", score: 41, value: 11, status: { id: "Lihat katalog", en: "Viewed the catalogue" }, lng: 106.7326, lat: -6.2899 },
  { name: "Salon Melati", family: "salon", score: 78, value: 6, status: { id: "Tinggal tanda tangan", en: "Ready to sign" }, lng: 106.7163, lat: -6.2876, type: "dolphin" },
  { name: "Laundry Bersih", family: "service", score: 66, value: 4, status: { id: "Minta harga paket", en: "Asked for a package price" }, lng: 106.7447, lat: -6.2752, type: "owl" },
  { name: "Toko Roti Pagi", family: "fnb", score: 38, value: 3, status: { id: "Kontak terakhir 3 minggu lalu", en: "Last contact 3 weeks ago" }, lng: 106.7085, lat: -6.2796, type: "rabbit" },
  { name: "Bengkel Jaya", family: "service", score: 30, value: 5, status: { id: "Baru ditambahkan", en: "Just added" }, lng: 106.7269, lat: -6.2947 },
  { name: "Butik Sari", family: "shop", score: 26, value: 2, status: { id: "Belum ada respons", en: "No response" }, lng: 106.7481, lat: -6.2831 },
];

export const pinSvg = (paths: string, size: number) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
