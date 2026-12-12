// app/lib/ui-text.ts
//
// Interface strings in both languages. INTERFACE ONLY — the chrome a reader
// operates: controls, labels, the words on buttons.
//
// WHAT IS NOT HERE, DELIBERATELY: the writing. Every case study stays in the
// language it was written in, and PRD §38 is the reason. /work/dalrs is in
// Indonesian because DALRS is an Indonesian product and translating
// "serah terima" and "BAST" would have been translating the subject. The
// brand book's voice page lists "Specific — prefers a number to an adjective"
// as a trait extracted from live copy; running that copy through a second
// language would flatten exactly the thing it is describing.
//
// So this switches what a visitor clicks, not what he wrote.
export type Lang = "en" | "id";

export const LANGS: Lang[] = ["en", "id"];

/** What each language is called, in itself. */
export const LANG_NAME: Record<Lang, string> = { en: "English", id: "Indonesia" };

/** Two letters for the control, which is 44px and has room for no more. */
export const LANG_SHORT: Record<Lang, string> = { en: "EN", id: "ID" };

type Dict = {
  share: string;
  copyLink: string;
  copied: string;
  pressToCopy: string;
  shareOther: string;
  more: string;
  writeToMe: string;
  sayHello: string;
  leaveNote: string;
  backToTop: string;
  home: string;
  work: string;
  /** On the control itself, read by a screen reader. */
  switchTo: (name: string) => string;
  nextProject: string;
  /** Shown under the nav when the interface language differs from the writing's. */
  writtenIn: (name: string) => string;
  writtenInWhy: string;
  // The read-more gate. Interface, not writing: it is the form a reader fills.
  gateMore: string;
  gateMoreBlurb: string;
  gateAsk: string;
  gateAskBlurb: string;
  gateName: string;
  gateWhy: string;
  gateKeepReading: string;
  gateAskButton: string;
  gateOpening: string;
  gateSending: string;
  gateSentTitle: string;
  gateSentBlurb: string;
  gateSentLink: string;
  gateNoServer: string;
  gateTryAgain: string;
};

export const UI: Record<Lang, Dict> = {
  en: {
    share: "Share",
    copyLink: "Copy link",
    copied: "Copied",
    pressToCopy: "Press ⌘C",
    shareOther: "Share with another app",
    more: "More",
    writeToMe: "Write to me",
    sayHello: "Say hello",
    leaveNote: "Leave a note",
    backToTop: "Back to top ↑",
    home: "Home",
    work: "Work",
    switchTo: (name) => `Switch the interface to ${name}`,
    nextProject: "Next project",
    writtenIn: (name) => `This story is written in ${name}.`,
    writtenInWhy: "The language button changes the menus and buttons, not the writing.",
    gateMore: "There is more to this one.",
    gateMoreBlurb: "Leave an email to read the rest. It is only so I know who stopped by, never shown publicly, never shared, never added to a mailing list.",
    gateAsk: "The rest of this one is on request.",
    gateAskBlurb: "Parts of this come from real work, so I open it one person at a time. Tell me who you are and I will send you a link, usually the same day.",
    gateName: "Your name",
    gateWhy: "Where you found this, and what you are looking for",
    gateKeepReading: "Keep reading →",
    gateAskButton: "Ask for access →",
    gateOpening: "Opening…",
    gateSending: "Sending…",
    gateSentTitle: "Asked. Now it is on me.",
    gateSentBlurb: "I read every one of these myself, so it is a person deciding, not a queue. When I open it you will get a link at",
    gateSentLink: "The link is yours, and it keeps working.",
    gateNoServer: "Could not reach the server.",
    gateTryAgain: "Unable to send. Try again in a moment.",
  },
  id: {
    share: "Bagikan",
    copyLink: "Salin tautan",
    copied: "Tersalin",
    // ⌘C is the key, not a word; it stays as it is printed on the keyboard.
    pressToCopy: "Tekan ⌘C",
    shareOther: "Bagikan lewat aplikasi lain",
    more: "Lainnya",
    writeToMe: "Tulis ke saya",
    sayHello: "Sapa saya",
    leaveNote: "Tinggalkan catatan",
    backToTop: "Kembali ke atas ↑",
    home: "Beranda",
    work: "Karya",
    switchTo: (name) => `Ganti bahasa antarmuka ke ${name}`,
    nextProject: "Proyek berikutnya",
    writtenIn: (name) => `Tulisan ini dalam bahasa ${name}.`,
    writtenInWhy: "Tombol bahasa mengganti menu dan tombol, bukan isi tulisan.",
    gateMore: "Masih ada lanjutannya.",
    gateMoreBlurb: "Tinggalkan email untuk membaca sisanya. Hanya supaya saya tahu siapa yang mampir, tidak ditampilkan, tidak dibagikan, tidak dimasukkan ke milis.",
    gateAsk: "Sisa tulisan ini dibuka atas permintaan.",
    gateAskBlurb: "Sebagian isinya dari pekerjaan nyata, jadi saya membukanya satu per satu. Ceritakan siapa Anda, nanti saya kirim tautannya, biasanya di hari yang sama.",
    gateName: "Nama Anda",
    gateWhy: "Dari mana Anda menemukan ini, dan apa yang Anda cari",
    gateKeepReading: "Lanjut membaca →",
    gateAskButton: "Minta akses →",
    gateOpening: "Membuka…",
    gateSending: "Mengirim…",
    gateSentTitle: "Sudah terkirim. Sekarang giliran saya.",
    gateSentBlurb: "Saya membaca setiap permintaan sendiri, jadi yang memutuskan orang, bukan antrean. Kalau sudah saya buka, tautannya dikirim ke",
    gateSentLink: "Tautan itu milik Anda dan tetap berlaku.",
    gateNoServer: "Server tidak bisa dihubungi.",
    gateTryAgain: "Belum bisa terkirim. Coba lagi sebentar lagi.",
  },
};
