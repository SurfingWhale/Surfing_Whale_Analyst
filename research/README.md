# Research notes

One note per study on the site. Each note says what the study asks, which datasets it uses (with link, licence and date), every number or claim the article makes and where that number comes from, how the data was cleaned, what the data cannot say, and questions still open.

The point is that no claim on the site floats free: each one traces to a source and, where it was computed, to the script in `studies/` that computes it.

## How to read the status column

| Status | Meaning |
|---|---|
| `recomputed` | The source was downloaded again while writing the note and the number matched. |
| `checked at source` | A figure typed in by hand was found again at its source. |
| `from script` | The named script computes it; the data was not downloaded again for the note. Rerun the script to check. |
| `interpretation` | A reading of the evidence, not a number. Judge it against the claims it rests on. |
| `unverified` | The source was not found, could not be reached, or did not match. The note says what was looked for. |

## Adding a note

Copy `_TEMPLATE.md` to `research/<site folder>.md`, where the site folder is the one in `public/work/` that holds the study's charts. `tools/check.py` checks on every push that each note has the six sections, that every script path it names exists, and that every claim row has one of the statuses above.

## Notes

"Checked again" counts claims marked `recomputed` or `checked at source` when the notes were written on 17 December 2026. Article text was read from the repository versions on `main`; the published text in the site database may have been edited since.

<!-- index:start -->
| Note | Study | Claims | Checked again | Unverified |
|---|---|---|---|---|
| [achievement-society](achievement-society.md) | You can, so you must: the achievement society in public data | 25 | 21 | 0 |
| [adu-penalti](adu-penalti.md) | Untung menendang pertama di adu penalti sudah hilang | 19 | 14 | 1 |
| [belanja-liga-inggris](belanja-liga-inggris.md) | Belanja besar di Liga Inggris membeli gengsi, bukan lompatan | 18 | 14 | 0 |
| [bintang-resep](bintang-resep.md) | Bintang 5,0 biasanya berarti belum banyak yang mencoba | 25 | 20 | 2 |
| [bpjs-dompet](bpjs-dompet.md) | BPJS menyelamatkan dompet, masalahnya kini di tempat lain | 16 | 11 | 1 |
| [campak](campak.md) | Campak kembali karena anak yang terlewat saat pandemi | 19 | 14 | 2 |
| [cappuccino-barista](cappuccino-barista.md) | Cappuccino Indonesia murah bagi turis, mahal bagi baristanya | 23 | 19 | 1 |
| [catur-perempuan](catur-perempuan.md) | Anak perempuan berhenti main catur, lalu kita sebut itu bakat | 18 | 16 | 0 |
| [citibike-weather](citibike-weather.md) | Orang New York tidak takut panas, mereka takut basah | 27 | 18 | 0 |
| [cokelat-pekat](cokelat-pekat.md) | Cokelat makin pekat tidak makin enak | 18 | 14 | 2 |
| [commute](commute.md) | How many years of your life go to the commute? | 22 | 16 | 1 |
| [cost-of-waiting](cost-of-waiting.md) | What waiting costs: putting life off, in healthy years and rupiah | 21 | 18 | 0 |
| [cuti-ayah](cuti-ayah.md) | Cuti ayah di Eropa lahir dari aturan, bukan dari kebiasaan | 23 | 19 | 1 |
| [electricity](electricity.md) | Where Indonesia's new electricity came from | 20 | 17 | 0 |
| [emissions](emissions.md) | Indonesia's economy and its emissions grew in step | 20 | 16 | 1 |
| [everest](everest.md) | Everest makin ramai, tapi justru makin aman | 14 | 10 | 1 |
| [f1-mudah-ditebak](f1-mudah-ditebak.md) | F1 makin mudah ditebak, dan penontonnya justru makin banyak | 21 | 16 | 0 |
| [film-game](film-game.md) | Kutukan film game dipatahkan penonton, bukan kritikus | 20 | 18 | 0 |
| [gizi-indonesia](gizi-indonesia.md) | Indonesia sudah cukup makan, tapi anaknya belum cukup tumbuh | 22 | 18 | 1 |
| [hoki-bulan-lahir](hoki-bulan-lahir.md) | Bulan lahir ikut memilih siapa yang jadi atlet hoki | 17 | 14 | 0 |
| [ielts-bicara](ielts-bicara.md) | Kita paham bahasa Inggris lebih baik daripada yang kita ucapkan | 18 | 16 | 0 |
| [kandang](kandang.md) | Stadion kosong membuktikan penonton adalah pemain ke-12 | 19 | 10 | 4 |
| [kata-peluang](kata-peluang.md) | Kata mungkin tidak punya angka yang disepakati | 21 | 19 | 0 |
| [kolesterol-baik](kolesterol-baik.md) | Kolesterol baik juga punya batas | 22 | 17 | 1 |
| [korea-births](korea-births.md) | Korea's missing babies: shorter hours, later weddings | 26 | 19 | 4 |
| [kota-hijau](kota-hijau.md) | Kota Indonesia tidak gersang dari sananya, hijaunya hilang cepat | 21 | 18 | 1 |
| [lagu-hit-billboard](lagu-hit-billboard.md) | Lagu hit tidak dipendekkan TikTok, pembukanya yang hilang duluan | 16 | 13 | 0 |
| [lagu-jadul](lagu-jadul.md) | Lagu jadul terasa lebih bagus karena yang biasa sudah dilupakan | 19 | 15 | 1 |
| [ledger](ledger.md) | Berhenti menghitung kopi: catat keuanganmu seperti perusahaan | 34 | 29 | 0 |
| [london-marathon](london-marathon.md) | Ledakan maraton lebih ramai di formulir daripada di garis start | 26 | 21 | 2 |
| [marathon](marathon.md) | Marathons got slower because more of us started running | 28 | 19 | 5 |
| [medali-olimpiade](medali-olimpiade.md) | Medali Olimpiade Indonesia terjebak di kolam yang terlalu kecil | 22 | 18 | 1 |
| [minimarket](minimarket.md) | Indomaret, Alfamart and the konbini: how far is the nearest shop? | 25 | 18 | 2 |
| [motorbikes](motorbikes.md) | More motorbikes, more deaths? Indonesia, Viet Nam and Thailand | 22 | 18 | 1 |
| [nama-bayi](nama-bayi.md) | Serial TV tidak menciptakan nama bayi, ia cuma menumpang | 19 | 16 | 2 |
| [netflix-ekor-panjang](netflix-ekor-panjang.md) | Katalog Netflix tidak membuat selera kita makin beragam | 14 | 12 | 0 |
| [olimpiade-tuan-rumah](olimpiade-tuan-rumah.md) | Tuan rumah Olimpiade menang lewat jumlah atlet, bukan lebih hebat | 24 | 19 | 0 |
| [paspor](paspor.md) | Paspor Indonesia lemah bukan hanya karena kita belum kaya | 26 | 23 | 1 |
| [penonton-wsl](penonton-wsl.md) | Penonton sepak bola perempuan Inggris bukan sekadar euforia | 21 | 18 | 0 |
| [power-plants](power-plants.md) | Mapping Indonesia's power plants, and where the map goes wrong | 21 | 19 | 0 |
| [purchasing-power](purchasing-power.md) | What a million rupiah from 2000 buys today | 15 | 12 | 1 |
| [rumah-sakit](rumah-sakit.md) | Rumah sakit dekat rumah belum tentu berarti gampang berobat | 20 | 17 | 0 |
| [running-shoes](running-shoes.md) | Perang sepatu lari: kenapa Hoka dan On ada di kaki semua pelari | 30 | 25 | 0 |
| [servis-barang](servis-barang.md) | Barang rusak lebih sering bisa hidup lagi dari yang kita kira | 15 | 12 | 1 |
| [sofa-ikea](sofa-ikea.md) | Sofa IKEA murah cuma di negara kaya | 15 | 12 | 0 |
| [third-places](third-places.md) | The third-place economy: what it takes to keep a coffee shop open | 31 | 20 | 5 |
| [timnas](timnas.md) | Naturalisasi membeli satu anak tangga, bukan tiket ke Piala Dunia | 26 | 21 | 0 |
| [titanic-stayed](titanic-stayed.md) | Staying aboard the Titanic: the lifeboat seats nobody took | 22 | 18 | 0 |
| [ufc-kejutan](ufc-kejutan.md) | Kejutan besar di UFC lebih jarang daripada harga taruhannya | 16 | 13 | 1 |
| [uji-rasa-kopi](uji-rasa-kopi.md) | Kopi fruity bukan kopi terbaik, hanya favorit para ahli | 16 | 12 | 0 |
| [ultra-100-mil](ultra-100-mil.md) | Perempuan belum menyalip laki-laki di lari 100 mil | 22 | 18 | 0 |
| [zona-biru](zona-biru.md) | Zona biru lebih banyak dijual daripada dibuktikan | 29 | 23 | 2 |
<!-- index:end -->
