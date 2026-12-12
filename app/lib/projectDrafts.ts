// app/lib/projectDrafts.ts
// Draft case studies written from each project's own repository. Every one
// goes in as a DRAFT (published = false): nothing here is public until Fauzy
// reads it in /studio → Projects and presses Publish.
//
// Two ways in, same result:
// - the "Import drafts" button in /studio → Projects (app/api/studio/project/import);
// - supabase/draft-projects.sql, written from this file by
//   scripts/build-draft-projects.mjs, pasted into Supabase → SQL Editor.
// Both add a slug only if it is not there yet, and fill an existing row only
// while it is still an empty draft. Nothing already written is overwritten.
//
// Rules these drafts were written to (docs/PUBLISHING-RULES.md):
// - every claim comes from the repo named in its "Source" row;
// - no prices, phone numbers, emails, client names or other people's details;
// - nothing about the bank work;
// - no links except the project's own live domain.
//
// Plain data with type-only imports, so the build script can load it with
// `node --experimental-strip-types`.
import type { Block } from "./writing";
import type { MadeRow, Track } from "./projects";

export interface ProjectDraft {
  slug: string;
  title: string;
  short: string;
  kicker: string;
  claim: string;
  method: string;
  track: Track;
  sort: number;
  date: string;
  link: string;
  facts: string[];
  made: MadeRow[];
  blocks: Block[];
}

const p = (text: string): Block => ({ kind: 'paragraph', text });
const h = (text: string): Block => ({ kind: 'heading', text });
const b = (text: string): Block => ({ kind: 'bullet', text });
const q = (text: string): Block => ({ kind: 'quote', text });

const img = (url: string, width: number, height: number, text: string, caption: string): Block =>
  ({ kind: 'image', url, width, height, text, caption });
const tbl = (rows: string[]): Block => ({ kind: 'table', text: rows.join('\n') });
const emb = (url: string, text: string, caption: string): Block => ({ kind: 'embed', url, text, caption });

// ── Public-data studies, December 2026 ────────────────────────────────────
// Small analyses on public, citable data, not taken from any client or
// private project. Every number below was computed from the dataset named in
// the study's "Source" row and its "Method, sources and limits" section;
// the charts in public/work/<folder>/ were drawn from the same numbers.
// Slugs equal toSlug(title), so saving one in the studio keeps its slug.
export const PROJECT_DRAFTS: ProjectDraft[] = [
  // ── Indonesia's electricity ───────────────────────────────────────────
  {
    slug: 'where-indonesia-s-new-electricity-came-from',
    title: 'Where Indonesia’s new electricity came from',
    short: 'Indonesia’s electricity',
    kicker: 'Data · Dec 2026',
    claim:
      'Indonesia makes almost four times the electricity it made in 2000. I wanted to know what supplied the extra. Mostly coal, and in the last ten years coal supplied an even bigger part of the growth than before.',
    method: 'Data · public energy statistics, 2000–2024, five ASEAN countries, Python and matplotlib',
    track: 'data',
    sort: 80,
    date: '2026-12-12',
    link: '',
    facts: ['Public data study', 'Our World in Data energy', '2000–2024'],
    made: [
      { label: 'Role', value: 'Question, analysis, charts and writing' },
      { label: 'Data', value: 'Our World in Data energy dataset (compiled from the Energy Institute and Ember), downloaded 12 December 2026' },
      { label: 'Tools', value: 'Python, pandas, matplotlib' },
      { label: 'Source', value: 'Public data only. No client or private project data' },
    ],
    blocks: [
      h('The question'),
      p('Every few months there is a headline about Indonesia’s energy transition. I wanted the plain number underneath it. Since 2000, whenever the country needed more electricity, where did the extra actually come from?'),
      p('I used Our World in Data’s energy dataset. It brings national generation figures from the Energy Institute and Ember into one tidy table, it is free, and anyone can check my numbers against it.'),
      h('Almost four times as much electricity'),
      p('Indonesia generated 98.0 TWh in 2000, 243.3 TWh in 2015 and 371.5 TWh in 2024. Over the same years, coal’s share of that went from 34.7% to 51.2% to 61.5%.'),
      img('/work/electricity/mix-2000-2024.png', 1600, 1000,
        'Stacked area chart of Indonesia’s electricity generation by source from 2000 to 2024. Coal grows from about 34 TWh to 228 TWh and becomes the largest band by far; gas reaches 69, hydro 27, oil 7, and geothermal, bio, solar and wind together 40.',
        'Generation by source, 2000–2024. The coal band does most of the widening.'),
      h('Most of the growth was coal'),
      p('Shares can hide what is going on, so I looked at what was added instead. Of the 273.5 TWh added between 2000 and 2024, coal supplied 71.1%. Narrow it to 2015–2024 and it gets sharper: of the 128.3 TWh added, coal supplied 103.8 TWh, which is 80.9%.'),
      img('/work/electricity/where-growth-came-from.png', 1600, 920,
        'Bar chart of the change in yearly generation from 2015 to 2024 by source: coal +103.8 TWh, gas +14.6, hydro +13.5, bio and geothermal +18.3, solar and wind +1.8, oil −23.8.',
        'Change in yearly generation, 2015 to 2024. Oil is the only source that shrank.'),
      tbl([
        'Source | Change 2015 to 2024 (TWh)',
        'Coal | +103.8',
        'Bioenergy and geothermal | +18.3',
        'Gas | +14.6',
        'Hydro | +13.5',
        'Solar and wind | +1.8',
        'Oil | −23.8',
      ]),
      p('Renewables did not disappear. Their share was 20.0% in 2000, slipped to 13.8% in 2015 and climbed back to 18.1% in 2024, mostly through bioenergy, geothermal and hydro. Solar and wind together were 0.5% of Indonesia’s electricity in 2024.'),
      h('How the neighbours compare'),
      p('Indonesia is not alone here. The Philippines went from 44.5% coal in 2015 to 63.9% in 2024, and Vietnam from 34.9% to 50.3%. Thailand went the other way, from 19.4% to 16.7%, and Malaysia barely moved, from 42.3% to 43.1%.'),
      img('/work/electricity/coal-share-asean.png', 1600, 1000,
        'Line chart of coal’s share of electricity in five ASEAN countries from 2000 to 2024. Indonesia (highlighted) rises from about 35% to 61%; the Philippines ends at 64%, Vietnam at 50%, Malaysia at 43% and Thailand at 17%.',
        'Coal’s share of electricity, 2000–2024. Indonesia in blue.'),
      p('Where Indonesia really stands apart is solar and wind. In 2024 they made 12.7% of Vietnam’s electricity, 4.4% of Thailand’s, 2.9% of the Philippines’, 2.1% of Malaysia’s and 0.5% of Indonesia’s.'),
      img('/work/electricity/solar-wind-2024.png', 1600, 840,
        'Bar chart of solar and wind as a share of electricity in 2024: Vietnam 12.7%, Thailand 4.4%, Philippines 2.9%, Malaysia 2.1%, Indonesia 0.5%.',
        'Solar and wind, share of electricity in 2024.'),
      h('What I would read into it, and what I would not'),
      p('Since 2020 coal’s share in Indonesia has sat at about 61–62%. That is a flat line, not a turn. It says the share stopped growing; it does not say the trend has reversed.'),
      p('This is generation, not capacity or emissions, and it does not say why. Explaining the why would take plant-level and policy data that I have not analysed here, so I am leaving it as a question rather than guessing.'),
      h('Method, sources and limits'),
      b('Data: Our World in Data energy dataset, from its public energy-data repository on GitHub, downloaded 12 December 2026. OWID compiles the Energy Institute Statistical Review of World Energy and Ember.'),
      b('Coal share is coal generation divided by total generation. Renewables follow OWID’s grouping: hydro, solar, wind, bioenergy and other renewables, which include geothermal.'),
      b('2024 is the latest year in the dataset and can still be revised.'),
      b('Numbers are rounded to one decimal place, so the additions may not sum exactly to the total.'),
    ],
  },

  // ── Indonesia's power plants, mapped ──────────────────────────────────
  {
    slug: 'mapping-indonesia-s-power-plants-and-where-the-map-goes-wrong',
    title: 'Mapping Indonesia’s power plants, and where the map goes wrong',
    short: 'Power plant map',
    kicker: 'Data · Dec 2026',
    claim:
      'A public database lists 178 Indonesian power plants. Put them on a map and three quarters of the listed capacity sits on Java. Look closer and 13 plants share one wrong coordinate, which is the more useful lesson.',
    method: 'Data · public plant-level database (2021), mapped with Leaflet, checked by hand',
    track: 'data',
    sort: 81,
    date: '2026-12-12',
    link: '',
    facts: ['Public data study', 'WRI power plant database', 'Interactive map'],
    made: [
      { label: 'Role', value: 'Cleaning, location checks, map, charts and writing' },
      { label: 'Data', value: 'WRI Global Power Plant Database v1.3.0 (2021), downloaded 12 December 2026' },
      { label: 'Tools', value: 'Python, pandas, matplotlib, a self-contained Leaflet map' },
      { label: 'Source', value: 'Public data only. No client or private project data' },
    ],
    blocks: [
      h('Why a map'),
      p('National totals tell you how much electricity a country makes. They do not tell you where it is made, or how far it has to travel. I wanted to see Indonesia’s plants as dots on islands, so I took the World Resources Institute’s Global Power Plant Database and put every Indonesian entry on a map.'),
      emb('/work/power-plants/plant-map.html',
        'Map of 178 Indonesian power plants from the WRI Global Power Plant Database, sized by capacity and coloured by fuel',
        'Every plant in the list, sized by capacity. Use the chips at the top to show one fuel at a time, and tap a circle for its name and size. Plants with a dashed ring are the ones whose location I could not trust.'),
      h('What the list holds'),
      p('The list has 178 plants with 48,751 MW between them. Coal is 70 plants and 29,333 MW, 60.2% of the listed capacity. Gas is 41 plants and 26.3%. Hydro and geothermal together are 51 plants but only 12.2%, because most are small.'),
      img('/work/power-plants/capacity-by-fuel.png', 1600, 840,
        'Bar chart of listed capacity by fuel: coal 29.3 GW from 70 plants, gas 12.8 GW from 41, hydro 4.6 GW from 41, geothermal 1.3 GW from 10, oil 0.7 GW from 16.',
        'Listed capacity by fuel. Coal is 60% of it.'),
      p('By island the picture is lopsided. Java holds 81 plants and 36,580 MW, 75.0% of the listed capacity. Sumatra has 15.2%. Sulawesi, Kalimantan, Bali and Nusa Tenggara, Maluku and Papua together hold under 9%. The ten biggest plants alone hold 38.0% of all listed capacity; Paiton is 5,355 MW and Suralaya 3,400 MW.'),
      img('/work/power-plants/capacity-by-region.png', 1600, 920,
        'Bar chart of listed capacity by region: Java 36.6 GW (75%), Sumatra 7.4 GW (15%), Sulawesi 2.1 GW, Bali and Nusa Tenggara 1.2 GW, Kalimantan 0.8 GW, location unreliable 0.5 GW, Maluku and Papua 0.2 GW.',
        'Listed capacity by region. Three quarters of it is on Java.'),
      h('Where the map goes wrong'),
      p('The first version of the map had a strange cluster in South Sulawesi. Thirteen plants share the exact coordinates of the Balambano hydro plant, and none of them is Balambano. They are coal plants that are clearly somewhere else by their names, such as Kaur in Bengkulu, Keramasan in Palembang, Tabalong in South Kalimantan, Sanggau in West Kalimantan and Kupang in East Nusa Tenggara.'),
      p('I did not move them, because I could only guess where each one should go. Instead I kept them on the map with a dashed ring and a warning, and counted their 451 MW as “location unreliable” in the regional totals. I did fix Kupang’s region by its name, since that one is not in doubt. A few plants near Sengkang and Wajo are also listed at coordinates in Makassar, so the Sulawesi dots are only roughly right.'),
      q('A dataset can be complete and still put a plant on the wrong island. The map is what made that visible.'),
      h('How much of the real system is this?'),
      p('Less than it looks. Katadata’s Databoks reported 73,736 MW of installed capacity as of November 2021, with 36.98 GW of coal, though that page does not name its own source. If that figure is right, this list covers about two thirds of capacity and about 79% of coal. So the shares above describe the list, not the whole grid.'),
      p('The list also knows very little about age. Only 20 of the 70 coal plants have a commissioning year, so I make no claims about how old the fleet is.'),
      h('Method, sources and limits'),
      b('Data: World Resources Institute Global Power Plant Database v1.3.0, published 2021, from its public GitHub repository, downloaded 12 December 2026. 158 Indonesian rows come from “Indonesia Power Generation” and 20 from the Global Coal Plant Tracker.'),
      b('Regions are drawn from coordinates. Java is a box from longitude 105 to 114.42 and latitude −8.9 to −5.8, which includes Madura and leaves out Bali. Other islands use rough boxes that I spot-checked by hand.'),
      b('This is 2021 data. Plants built or retired since then are not in it.'),
      b('The map uses Leaflet with CARTO light tiles. Circle size follows the square root of capacity, so a plant twice as big is not drawn twice as wide.'),
    ],
  },

  // ── Buying power of the rupiah ────────────────────────────────────────
  {
    slug: 'what-a-million-rupiah-from-2000-buys-today',
    title: 'What a million rupiah from 2000 buys today',
    short: 'Rupiah buying power',
    kicker: 'Data · Dec 2026',
    claim:
      'Put a million rupiah under the mattress in 2000 and by 2025 it buys what about a quarter of a million bought then. A small look at inflation, why a flat number is a falling one, and how four neighbours compare.',
    method: 'Data · World Bank consumer price index, 1990–2025, five ASEAN countries',
    track: 'data',
    sort: 82,
    date: '2026-12-12',
    link: '',
    facts: ['Public data study', 'World Bank CPI', '2000–2025'],
    made: [
      { label: 'Role', value: 'Question, calculation, charts and writing' },
      { label: 'Data', value: 'World Bank consumer price index (annual average), via the datahub.io cpi dataset on GitHub, downloaded 12 December 2026' },
      { label: 'Tools', value: 'Python, pandas, matplotlib' },
      { label: 'Source', value: 'Public data only. No client or private project data' },
    ],
    blocks: [
      h('The mattress test'),
      p('Coming from accounting, I like questions that end in one number. Here is one. If you had put a million rupiah away in 2000 and left it there, what would it buy in 2025?'),
      p('The answer is about a quarter of what it bought then. In 2025 money, that million is worth 250,025 rupiah of 2000 buying power. Prices rose about four times over, which is an average of 5.70% a year for 25 years.'),
      img('/work/purchasing-power/rp1-million-since-2000.png', 1600, 1000,
        'Line chart of what a million rupiah from 2000 still buys, year by year: about 440 thousand in 2010, 286 thousand in 2020 and 250 thousand in 2025, in 2000 rupiah.',
        'The same note, losing value a little every year. Marked: 2010, 2020 and 2025.'),
      p('Most of the damage happened early. By 2010 the million already bought only what about 440 thousand had bought in 2000. The last ten years were gentler: from 2015 to 2025 prices rose 2.90% a year on average. A million rupiah from 2010 still keeps 568,032 rupiah of its buying power in 2025.'),
      h('The years that did the damage'),
      p('One bar explains a lot. In 1998, during the Asian financial crisis, prices rose 58.5% in a single year, followed by 20.5% in 1999. The 2000s still had double-digit years: 10.5% in 2005, 13.1% in 2006 and 10.2% in 2008. Since 2020 inflation has stayed low, between 1.6% and 4.2% a year, and 1.9% in 2025.'),
      img('/work/purchasing-power/inflation-yearly.png', 1600, 920,
        'Bar chart of Indonesia’s yearly consumer price inflation from 1990 to 2025. 1998 stands out at 58.5%; most later years are under 10%, and 2025 is 1.9%.',
        'Yearly price rises, 1990–2025. 1998 is the bar that stands out.'),
      h('Four neighbours, same test'),
      p('I ran the same test in each country’s own currency. Indonesia sits near the bottom, next to Vietnam. Thailand and Malaysia kept most of their buying power.'),
      img('/work/purchasing-power/asean-kept.png', 1600, 840,
        'Bar chart of the share of year-2000 buying power left in 2025, each country in its own currency: Thailand 63%, Malaysia 60%, Philippines 39%, Indonesia 25%, Vietnam 25%.',
        'Share of 2000 buying power left in 2025, each in its own currency.'),
      tbl([
        'Country | Left in 2025 | Prices since 2000 | Average 2015–2025',
        'Thailand | 63.2% | ×1.58 | 1.04% a year',
        'Malaysia | 59.8% | ×1.67 | 1.78% a year',
        'Philippines | 39.2% | ×2.55 | 3.47% a year',
        'Indonesia | 25.0% | ×4.00 | 2.90% a year',
        'Vietnam | 24.5% | ×4.08 | 3.09% a year',
      ]),
      p('The last column is the interesting one. Over the past ten years Indonesia’s inflation has been lower than the Philippines’ and Vietnam’s. Its low score mostly comes from what happened before 2010.'),
      h('What this does and does not say'),
      p('This is about cash that sits still. Nobody keeps savings under a mattress for 25 years, and wages, interest and investments all moved too. So this is not a verdict on anyone’s living standards. It is a reminder that a number that stays the same is quietly getting smaller.'),
      h('Method, sources and limits'),
      b('Data: World Bank consumer price index (2010 = 100, annual average), as republished in the datahub.io cpi dataset on GitHub, downloaded 12 December 2026.'),
      b('Buying power left = CPI in 2000 divided by CPI in 2025. The average yearly rate is the compound rate over the period.'),
      b('A CPI measures a basket of consumer prices. Your own basket may have risen faster or slower.'),
      b('Each country is measured in its own currency, so this compares inflation, not exchange rates.'),
    ],
  },

  // ── Growth and emissions ──────────────────────────────────────────────
  {
    slug: 'indonesia-s-economy-and-its-emissions-grew-in-step',
    title: 'Indonesia’s economy and its emissions grew in step',
    short: 'Growth and emissions',
    kicker: 'Data · Dec 2026',
    claim:
      'From 1990 to 2022 Indonesia’s economy grew 4.9 times and its fossil CO₂ grew 4.8 times. Each dollar of output carried about the same carbon at the end as at the start. Then land use flips the story.',
    method: 'Data · Global Carbon Budget emissions and Maddison GDP, 1990–2025',
    track: 'data',
    sort: 83,
    date: '2026-12-12',
    link: '',
    facts: ['Public data study', 'Our World in Data CO₂', '1990–2025'],
    made: [
      { label: 'Role', value: 'Question, analysis, charts and writing' },
      { label: 'Data', value: 'Our World in Data CO₂ dataset (Global Carbon Budget emissions, Maddison Project GDP), downloaded 12 December 2026' },
      { label: 'Tools', value: 'Python, pandas, matplotlib' },
      { label: 'Source', value: 'Public data only. No client or private project data' },
    ],
    blocks: [
      h('The question'),
      p('Economies are supposed to get cleaner as they grow: more services, better machines, less carbon for each unit of output. I wanted to see whether that has happened in Indonesia, using one dataset that has both GDP and emissions.'),
      h('Two lines that barely separate'),
      p('Set both to 100 in 1990. By 2022 GDP stands at 487 and fossil CO₂ at 478. In other words, the economy grew 4.87 times and its fossil emissions grew 4.78 times. Carbon per dollar of output went from 0.219 kg to 0.215 kg, almost exactly where it started.'),
      img('/work/emissions/gdp-vs-co2-index.png', 1600, 1000,
        'Line chart indexing Indonesia’s GDP and fossil CO₂ to 100 in 1990. Both rise to about 480 by 2022, GDP ending at 487 and fossil CO₂ at 478, tracking each other closely.',
        'GDP and fossil CO₂, both indexed to 1990 = 100.'),
      p('There was a dip. In 2021 the figure was about 0.19 kg, and then 2022 jumped back up. One low year is not a trend, so I would not lean on it.'),
      h('Next to the neighbours'),
      p('In 2022 Indonesia’s 0.215 kg per dollar was lower than Vietnam, Malaysia and Thailand, and higher than the Philippines. Vietnam is at 0.388, up from 0.195 in 1990. Malaysia is at 0.324, Thailand at 0.238 and the Philippines at 0.147.'),
      img('/work/emissions/co2-per-gdp-asean.png', 1600, 1000,
        'Line chart of fossil CO₂ per dollar of GDP from 1990 to 2022 for five ASEAN countries. Vietnam ends at 0.39 kg, Malaysia 0.32, Thailand 0.24, Indonesia 0.21 and the Philippines 0.15.',
        'Fossil CO₂ per dollar of output, 1990–2022. Indonesia in blue.'),
      h('Coal is taking a bigger share'),
      p('The dataset’s emissions run to 2025, a few years past its GDP. Fossil CO₂ went from 549 million tonnes in 2015 to 822 million in 2025. Coal’s part of that rose from 198 to 463 million tonnes, from about 36% to about 56%. That fits the electricity study: the extra power came mostly from coal.'),
      img('/work/emissions/coal-co2.png', 1600, 920,
        'Stacked area chart of Indonesia’s fossil CO₂ from 2000 to 2025, split into coal and everything else. Coal grows to 463 million tonnes in 2025; oil, gas, cement and other make 359.',
        'Fossil CO₂ by source, 2000–2025.'),
      h('Then land use flips the story'),
      p('Fossil fuels are only part of Indonesia’s emissions. Clearing forest and draining peat release carbon too, and in some years they release more than all the fossil fuels together. In 2015, the year of the big fires, land-use change is estimated at 1,765 million tonnes. By 2025 it is estimated at 470 million.'),
      img('/work/emissions/fossil-vs-land-use.png', 1600, 1000,
        'Stacked bar chart of Indonesia’s CO₂ from 2000 to 2025, split into fossil fuels and industry and estimated land-use change. Land-use change peaks in 2015, the fire year, at over 2,300 million tonnes in total.',
        'Fossil CO₂ and estimated land-use CO₂, 2000–2025. 2015 is the fire year.'),
      p('Count both, and total CO₂ fell from 2,314 million tonnes in 2015 to 1,291 million in 2025, even while fossil emissions rose by half. Which number you quote changes the headline completely. That is the main thing I took from this study.'),
      h('Method, sources and limits'),
      b('Data: Our World in Data CO₂ dataset, from its public co2-data repository on GitHub, downloaded 12 December 2026. Emissions come from the Global Carbon Budget; GDP from the Maddison Project in 2011 international dollars, available to 2022.'),
      b('Carbon per dollar uses fossil and industry CO₂ only, divided by GDP.'),
      b('Land-use change emissions are modelled estimates with wide uncertainty, and they swing with fire years. Treat them as a rough size, not a precise count.'),
      b('This covers CO₂ only, not methane or other gases.'),
    ],
  },

  // ── Staying aboard the Titanic ────────────────────────────────────────
  // Replaces the earlier fare-and-sunk-cost draft. The new angle is the one
  // he asked for: people who stayed on the ship rather than take a boat.
  {
    slug: 'staying-aboard-the-titanic-the-lifeboat-seats-nobody-took',
    title: 'Staying aboard the Titanic: the lifeboat seats nobody took',
    short: 'Staying aboard the Titanic',
    kicker: 'Data · Dec 2026',
    claim:
      'The Titanic had too few lifeboats, and still 467 seats in them went unused. The first six boats left with about half their seats empty, at an hour when the ship felt safe, warm and paid for. One reading is the sunk cost: people held on to what they already had. The records show the empty seats, not the reasons, so I set that reading beside the others.',
    method: 'Data · the 1912 British inquiry’s boat and survivor tables, with a modern boat-by-boat estimate, Python',
    track: 'data',
    sort: 84,
    date: '2026-12-12',
    link: '',
    facts: ['Public data study', '1912 inquiry records', 'Behavioural reading'],
    made: [
      { label: 'Role', value: 'Question, reading the records, charts and writing' },
      { label: 'Data', value: 'British Wreck Commissioner’s Inquiry report (1912): the boats, numbers saved, crew and passengers; modern estimates by Wormstedt and Fitch (2011)' },
      { label: 'Tools', value: 'Python, pandas, matplotlib' },
      { label: 'Source', value: 'Public data only. No client or private project data' },
    ],
    blocks: [
      h('A ship that already felt like the safe place'),
      p('Picture the boat deck a little before one in the morning on 15 April 1912. The ship is huge, lit and barely tilting. You have a cabin, your luggage, a ticket you paid for, and you are told to climb into a small wooden boat and be lowered a long way down into a black, freezing sea.'),
      p('Plenty of people said no. I wanted to see whether that refusal left a trace in the numbers, and it does: in the seats nobody took.'),
      h('Not enough boats, and still empty seats'),
      p('The British inquiry counted 2,201 people aboard: 1,316 passengers and 885 crew. The twenty boats had room for 1,178. So even a perfect night would have left over a thousand people without a seat. But only 711 were saved, which means 467 seats were never filled.'),
      img('/work/titanic-stayed/seats-vs-people.png', 1600, 840,
        'Horizontal bars: 2,201 people on board, 1,178 seats in all 20 boats, and 711 people saved, with the remaining 467 seats shown as never filled.',
        'There were never enough seats. Even so, about four in ten of the seats there were went unused.'),
      h('The first boats left half empty'),
      p('The inquiry lists each boat with an approximate time it was lowered and how many people it carried. Its own counts are rough, so I put them next to a modern boat-by-boat estimate by Wormstedt and Fitch. Both tell the same story for the early part of the night.'),
      img('/work/titanic-stayed/boat-fill-by-launch.png', 1800, 1040,
        'Dot chart of each boat’s share of seats filled against the time it was lowered, with the 1912 count and the modern estimate for each. The six boats lowered by 1:10 are all well under full; boats after 1:20 are mostly near or above full in the 1912 count.',
        'Each boat, by the time it left. The early boats sit well below the line marked full.'),
      p('The first six boats, lowered by about ten past one, had 365 seats between them. They carried 197 people by the 1912 count, or 158 by the modern estimate. That is 54% or 43% full. Boat 1, an emergency boat for 40, left with 12. Boats 7 and 6, built for 65 each, left with 27 and 28.'),
      img('/work/titanic-stayed/fill-by-window.png', 1600, 920,
        'Grouped bars of seats filled by launch window. Lowered by 1:10, six boats: 54% by the 1912 count, 43% by the modern estimate. 1:20 to 1:40, nine boats: 91% and 79%. 1:45 and after, three boats: 92% and 44%.',
        'Seats filled, grouped by when the boats left. The two sources agree on the early boats and disagree on the last three.'),
      p('Then the mood changed. Between 1:20 and 1:40, nine boats filled 91% of their seats by the 1912 count and 79% by the modern one. By then the tilt was obvious, and staying no longer looked like the comfortable choice. For the last three boats the two sources disagree badly, so I leave them out of the argument.'),
      h('What the people there said'),
      p('The inquiry’s own report raises the question and answers it carefully:'),
      q('Many explanations are forthcoming, one being that the passengers were unwilling to leave the ship.'),
      q('Many people thought that the risk in the ship was less than the risk in the boats.'),
      q('I have no doubt that many people, particularly women, refused to leave the deck for the boats.'),
      h('Was it the sunk cost?'),
      p('This is the reading I most wanted to test, and it deserves a fair hearing. A sunk cost is something already paid that you cannot get back. The fallacy is letting it keep you in a choice you would not make fresh. On that deck, the ship was the thing already paid for: the ticket, the cabin, the luggage, the warmth, the feeling of being somewhere safe. Getting into a boat meant giving all of that up for a cold, uncertain few hours. Holding on to what you already have, because you have it, is exactly the pull the fallacy describes.'),
      p('But the same empty seats fit other readings just as well, and an honest analysis has to say so:'),
      b('Normalcy bias: people tend to assume a strange situation is still a normal one. A calm, lit ship looks like a normal night.'),
      b('Belief in the ship: it was widely spoken of as practically unsinkable, and early on there was little visible sign of danger.'),
      b('The drop itself: a long lowering in the dark, into open sea, is frightening on its own terms.'),
      b('Families: on many boats the rule was women and children first. A wife who would not leave her husband was not making a money decision at all.'),
      b('Crew decisions: who was let into a boat, and when it was lowered, was decided by the crew, not only by the passengers.'),
      p('The records show that seats were left empty. They do not show which of these reasons, or which mix, was in each person’s head. So my reading is this: the sunk cost is a plausible part of why people stayed, it is not proven by these numbers, and it was probably tangled up with the others.'),
      h('Who got a seat'),
      img('/work/titanic-stayed/saved-by-class-sex.png', 1600, 920,
        'Grouped bars of adults saved by class. Women: 97% first class, 86% second, 46% third. Men: 33% first, 8% second, 16% third.',
        'Adults saved, by class and sex, from the inquiry’s own table.'),
      p('The inquiry’s table shows how unequal the night was. 140 of 144 first-class women were saved, against 76 of 165 in third class. Among men, 57 of 175 in first class, 14 of 168 in second and 75 of 462 in third. Of the crew, 212 of 885.'),
      h('And the money that was already spent'),
      p('In an earlier version of this study I asked a different question: did paying a higher fare buy a better chance? Using the 891-passenger teaching dataset, the fare seemed to help at first. Once class, sex and being a child are taken into account, its effect falls to about zero.'),
      img('/work/titanic/fare-effect-shrinks.png', 1800, 760,
        'Dot and interval chart of the fare’s effect on survival in three models. Fare alone: 0.78. Fare plus class: 0.50. Fare plus class, sex and child: 0.01, with an interval from −0.23 to 0.25.',
        'The fare’s effect on survival as more is known about the passenger. Bars are 95% intervals.'),
      p('That fits the story above in an uncomfortable way. The money already spent did not buy a seat. What it may have bought, for some people, was a reason to stay put.'),
      h('What I take from it'),
      p('The lesson I would carry into ordinary decisions is small and practical. When the first boat leaves, the situation always looks less urgent than it is, and what you already have always looks more valuable than what you would get by moving. The useful question is not what you have already paid, but which choice you would make if you were standing on that deck with nothing to lose yet.'),
      h('Method, sources and limits'),
      b('People aboard, saved and by class: the British Wreck Commissioner’s Inquiry report (1912), the sections on the boats, numbers saved, and crew and passengers.'),
      b('Boat capacities from the same report: 14 lifeboats for 65, 2 emergency boats for 40, 4 collapsibles for 47, which is 1,178 seats.'),
      b('Times and people per boat: the report’s approximate table, which it says is unreliable and which adds up to more people than were saved. Modern estimates: Wormstedt and Fitch (2011), the column for the number aboard as each boat was lowered.'),
      b('Boats A and B floated off the ship rather than being lowered, so they are left out of the timing charts.'),
      b('The fare result uses the 891-passenger teaching dataset (seaborn-data copy), logistic regression fitted with numpy; intervals are ± 1.96 standard errors.'),
      b('Nothing here measures a motive. The behavioural readings are interpretation, and I have tried to keep them labelled as that.'),
    ],
  },

  // ── The cost of waiting ───────────────────────────────────────────────
  {
    slug: 'what-waiting-costs-putting-life-off-in-healthy-years-and-rupiah',
    title: 'What waiting costs: putting life off, in healthy years and rupiah',
    short: 'What waiting costs',
    kicker: 'Data · Dec 2026',
    claim:
      'Many of us put the big things off: saving, a house, marriage, until the money feels ready. I priced that wait with public data. At 25, a year of waiting uses about 2 to 2.6% of the healthy years left, and starting to save ten years later ends with about half to two thirds of the money. A subsidised house costs about four years of full average wages. None of this says rush. It says waiting has a price, and it is worth knowing it.',
    method: 'Data · WHO healthy life expectancy, BPS wages and youth statistics, Bank Indonesia house prices, scenario maths in Python',
    track: 'data',
    sort: 85,
    date: '2026-12-12',
    link: '',
    facts: ['Public data study', 'WHO, BPS, Bank Indonesia', 'Scenarios, not forecasts'],
    made: [
      { label: 'Role', value: 'Question, calculation, charts and writing' },
      { label: 'Data', value: 'WHO Global Health Observatory (Indonesia, 2023); BPS wage and youth statistics; Bank Indonesia residential property price survey; reported subsidised-house price ceiling' },
      { label: 'Tools', value: 'Python, numpy, matplotlib' },
      { label: 'Source', value: 'Public data only. No client or private project data' },
    ],
    blocks: [
      h('The question'),
      p('“Nanti dulu, kalau sudah siap.” Later, when I am ready. Most of us say it about something: starting to save, buying a place, getting married. Waiting is often the sensible choice. But it is never free, and I wanted to see its price in plain numbers instead of a feeling.'),
      p('I looked at it in two currencies: healthy years, which you cannot earn back, and rupiah, which compound while you wait.'),
      h('Healthy years, not just years'),
      p('The WHO estimates that someone born in Indonesia can expect about 72.7 years of life, and 63.7 of them in good health (2023). Healthy life expectancy is the one that matters for the things we put off, because a trip, a wedding or a first home is a different thing at 70 than at 30.'),
      p('There is a catch: 63.7 is an average from birth. Someone who has already reached 60 can expect about 14.6 more healthy years, so about 74.6 in total. I use both as a range rather than pretend there is one right answer.'),
      img('/work/cost-of-waiting/healthy-years-share.png', 1600, 920,
        'Line chart of the share of remaining healthy years used by one more year of waiting, from age 25 to 45. It rises from 2.0 to 2.6% at 25, to 2.5 to 3.5% at 35, and above 5% by 45 on the shorter assumption.',
        'One year of waiting, as a share of the healthy years still ahead. The band runs between the two WHO readings.'),
      p('At 25 you have roughly 39 to 50 healthy years ahead, so each year of waiting uses about 2.0 to 2.6% of them. At 35 it is 2.5 to 3.5%. Waiting ten years from 25 spends about a fifth to a quarter of everything healthy that is left. The later you are, the bigger the slice each year takes.'),
      p('One more thing in the WHO series surprised me. Healthy life expectancy fell from 63.4 in 2019 to 58.9 in 2021, during the pandemic, before recovering. Healthy years are not guaranteed even on average.'),
      h('Saving at 25 or at 35'),
      p('Now the rupiah. BPS puts the average wage of employees at 3.33 million rupiah a month in August 2025. Say someone saves 10% of that, about 333 thousand rupiah a month, until age 60. I compared starting at 25 with starting at 35, at three steady returns after inflation.'),
      img('/work/cost-of-waiting/start-25-vs-35.png', 1600, 920,
        'Grouped bars of savings at age 60 in today’s money. At 2% a year after inflation: 202 million rupiah starting at 25, 129 million starting at 35. At 4%: 300 and 169 million. At 6%: 457 and 225 million.',
        'The same monthly saving, started ten years apart. These are scenarios, not forecasts.'),
      tbl([
        'Return after inflation | Start at 25 | Start at 35 | Monthly saving needed from 35 to catch up',
        '2% a year | 202 million | 129 million | about 520 thousand',
        '4% a year | 300 million | 169 million | about 589 thousand',
        '6% a year | 457 million | 225 million | about 676 thousand',
      ]),
      p('Ten years of waiting leaves between a third and a half of the money on the table. To catch up, the person starting at 35 has to save more each month, and the better the return, the bigger the gap, because the early years are the ones that compound longest.'),
      h('What a house costs in years of work'),
      p('For the house, I used the government ceiling for a subsidised house in Java outside Jabodetabek: 166 million rupiah in 2024, as reported by Bisnis.com (162 million in 2023). Against the average wage of August 2024, 3.27 million a month, that house costs about 4.2 years of full wages.'),
      img('/work/cost-of-waiting/house-years.png', 1600, 760,
        'Horizontal bars of years needed to save, at 10% of the average wage: 4.2 years for a 10% down payment, 8.5 years for 20%, and 42.3 years for the whole house.',
        'Years of saving 10% of the average wage for a subsidised house. No interest and no price rises are included.'),
      p('Saving 10% of that wage, a 10% down payment takes about 4.2 years and a 20% down payment about 8.5. Saving for the whole house in cash would take 42 years, which is why nearly everyone borrows. Subsidised mortgage schemes can ask for smaller down payments than these; I used 10% and 20% as plain, round cases.'),
      p('Here is a result I did not expect. Lately, house prices are not running away from wages. Bank Indonesia’s residential property price index rose 0.84% in the year to the third quarter of 2025, while the average wage rose 1.94% between August 2024 and August 2025. The two measures cover different things, so this is only a rough comparison. The hard part is not that prices are racing ahead. It is that the starting price is several years of a wage that is not high to begin with.'),
      h('Marriage, later and later'),
      img('/work/cost-of-waiting/unmarried-youth.png', 1600, 880,
        'Line chart of the share of Indonesians aged 16 to 30 who are not yet married: 55.8% in 2015, 59.8% in 2020, 64.6% in 2022 and 71.0% in 2025.',
        'Share of young people aged 16 to 30 not yet married. The dotted part marks years without figures here.'),
      p('BPS youth statistics show the share of 16 to 30 year olds who are not yet married rising from 55.8% in 2015 to 71.0% in March 2025. That is a big shift in ten years. It is not the same as the age at first marriage, but it points the same way: young Indonesians are marrying later.'),
      p('It is tempting to blame house prices and living costs, and they may well be part of it. This data cannot show that. More years in education, different work, different expectations and plain choice all move the same line. I am showing the trend, not its cause.'),
      h('What I take from it'),
      p('None of this is an argument to rush into marriage or a mortgage. Waiting can be the right call, and a bad decision made early costs more than a good one made late. What the numbers do say is that waiting has two prices that are easy to forget: healthy years, which only go one way, and compounding, which rewards the early years most.'),
      q('So the small things are worth starting before you feel ready: a little saving, a little planning. They cost the least early, and they make the big decisions easier when you do get to them.'),
      h('Method, sources and limits'),
      b('Healthy life expectancy: WHO Global Health Observatory, Indonesia, both sexes. At birth 63.7 (2023); 63.4 (2019), 62.3 (2020), 58.9 (2021), 62.4 (2022). At age 60: 14.6 more years (2023). Life expectancy at birth 72.7 (2023).'),
      b('Share of healthy years per year of waiting: 1 divided by the healthy years left at each age, between an end at 63.7 and an end at 74.6.'),
      b('Wages: BPS average employee wage, 3.33 million rupiah a month in August 2025 and 3.27 million in August 2024 (BPS release of 5 November 2025).'),
      b('Saving scenarios: 10% of the August 2025 wage each month to age 60, compounded monthly at 2%, 4% or 6% a year after inflation. Scenarios only; real returns vary, and wages usually rise over a career.'),
      b('House: subsidised-house ceiling for Java outside Jabodetabek as reported by Bisnis.com, 166 million rupiah (2024). I could not open the regulation itself, so treat the figure as reported. No interest, fees or price rises are included in the saving years.'),
      b('House prices: Bank Indonesia residential property price survey, index up 0.84% year on year in the third quarter of 2025. It covers new homes in large cities, not the whole market.'),
      b('Unmarried youth: BPS, Statistik Pemuda Indonesia, as compiled by GoodStats. No figures for 2017 to 2019 in that compilation.'),
    ],
  },
  // ── The achievement society ───────────────────────────────────────────
  // Byung-Chul Han's idea is the frame and the hypothesis, not a finding.
  // Each chapter asks what we would see if he were right, then what the
  // public data shows, and says where the data cannot answer.
  {
    slug: 'you-can-so-you-must-the-achievement-society-in-public-data',
    title: 'You can, so you must: the achievement society in public data',
    short: 'The achievement society',
    kicker: 'Data · Dec 2026',
    claim:
      'Byung-Chul Han says we no longer need a boss to push us: we push ourselves, and the bill comes as exhaustion. I took his idea as a hypothesis and held it against public data on work, business and sport. The countries that work longest make the least per hour, Indonesia’s hours went up while others cut theirs, gymnastics medals moved to sixteen year olds until rules stepped in, and most Olympians go home with nothing. The tiredness itself barely shows up in the numbers, and I say why.',
    method: 'Data · Penn World Table, Global Entrepreneurship Monitor, World Happiness Report, IHME, 120 years of Olympic results, Python',
    track: 'data',
    sort: 86,
    date: '2026-12-12',
    link: '',
    facts: ['Public data study', 'Five public datasets', 'A hypothesis tested, not proven'],
    made: [
      { label: 'Role', value: 'Question, framing, calculation, charts and writing' },
      { label: 'Data', value: 'Penn World Table 10.0 (hours and output per hour); Global Entrepreneurship Monitor (plans to start a business); World Happiness Report 2022; IHME Global Burden of Disease (mental disorders); 120 years of Olympic history, 1896–2016' },
      { label: 'Tools', value: 'Python, pandas, numpy, matplotlib' },
      { label: 'Source', value: 'Public data only. No client or private project data' },
    ],
    blocks: [
      h('The idea'),
      p('In The Burnout Society (2010), the philosopher Byung-Chul Han argues that we have swapped one kind of pressure for another. The old society ran on “you should”: bosses, rules, someone telling you what to do. Ours runs on “you can”. Nobody has to force us any more, because we drive ourselves, and we call it freedom. The cost, he says, is not rebellion but exhaustion: burnout and depression as the illnesses of a society that never tells you to stop.'),
      p('It is a sharp idea, and it is a philosophy book, not a study. So I did the thing a data analyst can do with it: turn it into questions the numbers could answer, and see where they agree, where they push back, and where they go quiet.'),
      q('If Han is right, what would we expect to see? More hours that do not pay off, everyone becoming their own business, competition reaching into childhood, and a mental-health bill. I checked each one.'),
      h('Work: more hours, less per hour'),
      p('The Penn World Table has hours worked per worker and output per hour for 66 countries in 2019. Plot one against the other and the pattern is hard to miss.'),
      img('/work/achievement-society/hours-vs-productivity.png', 1600, 1000,
        'Scatter of 66 countries in 2019: hours worked per worker against output per hour on a log scale. Norway, Denmark and Germany work about 1,380 hours and make 70 to 100 dollars an hour. Cambodia and Myanmar work over 2,400 hours and make 3 to 5 dollars. Indonesia sits at about 2,020 hours and 12 dollars an hour.',
        'Hours worked against output per hour, 66 countries, 2019. Indonesia in orange.'),
      p('Denmark’s workers put in about 1,381 hours a year and produce about 76 dollars an hour (2017 dollars, adjusted for prices). Indonesia’s put in about 2,020 hours and produce about 12. Cambodia’s work the longest, nearly 2,475 hours, for about 3.4. Across all 66 countries the rank correlation is −0.70: the more hours, the less each hour makes.'),
      p('This is where I have to be careful. The easy story is “overwork makes you less productive”, and this chart cannot show it. The arrow most likely runs the other way: rich countries, with more machines and better tools, can afford to work less. When I take income out of the picture, the link shrinks to about −0.33. Still there, but much weaker. What the chart does show is simpler, and still relevant to Han: long hours are not what makes a country rich.'),
      img('/work/achievement-society/hours-over-time.png', 1600, 960,
        'Line chart of annual hours per worker from 1970 to 2019. South Korea falls from about 2,900 to about 1,980, Japan from about 2,140 to 1,690, Germany from about 1,970 to 1,390. Malaysia stays near 2,200. Indonesia rises from about 1,890 to about 2,020.',
        'Annual hours per worker, 1970–2019.'),
      p('The history is the part that surprised me. Most countries cut their hours as they got richer: South Korea from about 2,900 hours in 1970 to about 1,980 in 2019, Germany from about 1,970 to 1,390. Indonesia went the other way, from about 1,890 to about 2,020, even as output per hour grew about five times. Richer, and working more. That is at least consistent with Han’s picture of growth that does not turn into rest.'),
      h('Business: everyone an entrepreneur'),
      p('Han’s achievement-subject is an “entrepreneur of the self”: your life as a project, your skills as capital, always building. The Global Entrepreneurship Monitor asks adults whether they plan to start a business in the next three years. Here is that answer for 90 countries, against how rich each one is.'),
      img('/work/achievement-society/business-intent-vs-income.png', 1600, 1000,
        'Scatter of 90 countries: share of adults planning to start a business against GDP per person on a log scale. Malawi and Senegal are near 67%, Indonesia about 28%, Japan about 3%, Norway 5% and Germany about 7%.',
        'Plans to start a business against income, 90 countries, 2013–2017 averages.'),
      p('In Indonesia, about 28% of adults said they planned to start a business (the average of 2013 to 2017; it ran from 35% in 2013 to 23% in 2016). In Japan it was about 3%, in Germany about 7%. In Malawi and Senegal, two in three. Across the 90 countries the correlation with income is −0.65: the poorer the country, the more people plan to be their own boss.'),
      p('This one pushes back on the frame. Han writes about rich societies, where being your own project is sold as freedom. The data says the urge to start something is strongest where jobs are scarce and there is little else to fall back on. In Indonesia, “bikin usaha sendiri” is often less a dream of self-realisation than a way to make the month work. Both can be true for the same person, and a survey answer cannot tell them apart.'),
      h('Sport: the podium and the price of getting there'),
      p('Sport is the purest achievement society there is: a number, a ranking, a podium. I used a public record of every Summer Olympian from 1896 to 2016 to look at two things: who wins, and how young winning has to start.'),
      img('/work/achievement-society/who-gets-a-medal.png', 1600, 760,
        'Two stacked bars. Every Summer Olympian in 2016: 5.5% won gold, 11.1% another medal, 83.4% no medal. Indonesia’s Olympians from 1952 to 2016: 3.1% gold, 8.5% another medal, 88.4% no medal.',
        'Who goes home with a medal. Each athlete counted once per Games.'),
      p('In Rio in 2016, 11,179 athletes competed and 83.4% went home without a medal. That share has hardly moved in sixty years (85.0% in 1960, 82.7% in 2000), because the Games kept adding events as the field grew. Indonesia has sent athletes to 15 Summer Games since 1952: 352 appearances, 41 of them with a medal, and every one of those medals came from badminton, weightlifting or archery. The best in the country, years of training, and nearly nine in ten come home empty-handed. That is not a failure of the athletes. It is how a podium works.'),
      img('/work/achievement-society/gymnastics-age.png', 1600, 920,
        'Line chart of the median age of women’s gymnastics medallists at the Summer Olympics. About 23 to 25 from 1948 to 1964, falling to 16 in 1984 and staying around 16 to 17 until the late 2000s, then 19 in 2016. Dashed lines mark the minimum age rules: 14 in 1970, 15 in 1981, 16 in 1997.',
        'Median age of Olympic medallists in women’s artistic gymnastics, 1928–2016.'),
      p('The gymnastics line is the clearest picture of the cost I found. In 1948 the typical medallist was 25. By 1984 she was 16. Smaller, lighter, younger bodies scored better, so the sport moved into childhood, and the gymnastics federation had to step in with age limits: 14 in 1970, 15 from 1981, 16 from 1997. Even then, the median stayed around 16 to 17 for years. When the drive to achieve has no ceiling, someone has to build one from outside. That is close to Han’s point.'),
      p('A caution: each Games has only about 20 medallists in this event, so single points move a lot, and some recorded ages are known to have been falsified to get under the limits.'),
      h('The bill: where the data goes quiet'),
      p('Han’s main claim is about the cost: exhaustion, burnout, depression. This is where I expected the clearest result, and got the most complicated one.'),
      img('/work/achievement-society/hours-and-wellbeing.png', 2000, 920,
        'Two scatters against hours worked. Left: life satisfaction falls as hours rise, from about 7.5 in the shortest-hour countries to about 4.5 to 5 in the longest; Indonesia is at 5.35. Right: the modelled share of people with any mental disorder also falls as hours rise, from about 15% to about 11 to 12%; Indonesia is at 11.5%.',
        'Life satisfaction (66 countries) and recorded mental disorders (64 countries) against hours worked.'),
      p('Life satisfaction goes the way Han would predict. In the World Happiness Report, people in long-hour countries rate their lives lower: correlation −0.68, and still −0.38 after taking income out. Indonesia scores 5.35 out of 10, Denmark 7.61.'),
      p('Mental disorders go the other way. In the IHME estimates, countries that work longer have fewer recorded disorders (−0.54, and −0.29 after income). Indonesia’s rate is 11.5%, below the world’s 13.2%, and it has barely moved since 1990 (11.8%). Taken at face value, that says hard-working countries are mentally healthier, which I do not believe for a second.'),
      p('The likely reason is measurement. These figures are modelled from surveys and diagnoses, and diagnoses need doctors, money and a culture where you can say you are not okay. Countries with more of those record more. Burnout, the thing Han actually describes, is not in this data at all: the WHO treats it as a work phenomenon, not a medical condition, and no country-level series counts it. So the honest answer is that the cost Han names is mostly invisible to the public numbers I could find. That is a finding too.'),
      h('Scorecard'),
      tbl([
        'If Han is right, we would see | What the data shows | Verdict',
        'Long hours that do not pay off | Longest-working countries make the least per hour; Indonesia’s hours rose as it grew | Fits, but income explains much of it',
        'Everyone becoming their own business | Plans to start a business are highest where money is short | Pushes back: necessity, not just self-realisation',
        'Achievement reaching into childhood | Gymnastics medallists fell from 25 to 16 until age rules stepped in | Fits',
        'A winner-take-all scoreboard | 83% of Olympians win nothing, steady for sixty years | Fits',
        'A mental-health bill | Lower life satisfaction, but fewer recorded disorders | Can’t tell: the data does not measure burnout',
      ]),
      h('What I take from it'),
      p('Han’s idea holds up better as a lens than as a law. The public data agrees that more effort is not the same as more reward, and that competition without limits pushes into places it should not reach. It disagrees that the “entrepreneur of the self” is mostly a rich-country story. And on the cost he cares about most, it has almost nothing to say, because nobody is counting it.'),
      q('Which is maybe the point. We count hours, output, medals and start-ups very carefully. The tiredness that comes with them, we mostly do not count at all.'),
      h('Method, sources and limits'),
      b('Byung-Chul Han, The Burnout Society (Müdigkeitsgesellschaft, 2010; English edition 2015). Used as the framing and the hypotheses, in my own paraphrase. Nothing here tests his philosophy as a whole.'),
      b('Hours and output per hour: Penn World Table 10.0 (Feenstra, Inklaar and Timmer), via Our World in Data’s dataset repository. Output per hour in 2017 US dollars at purchasing power parity. 66 countries with hours data in 2019. Indonesia’s hours series has jumps, for example between 1985 and 1986, that look like changes in the underlying surveys, so read the long trend rather than single years.'),
      b('Plans to start a business: Global Entrepreneurship Monitor adult population survey, via Our World in Data. Averages over the years each country was surveyed between 2013 and 2017; 90 countries matched to Penn World Table GDP per person.'),
      b('Life satisfaction: World Happiness Report 2022 (Cantril ladder, 0 to 10), averaged over 2017 to 2019 and matched to 2019 hours. Mental disorders: IHME Global Burden of Disease, age-standardised prevalence of any mental disorder, 2016, matched to 2016 hours (64 countries).'),
      b('“After taking income out” means the correlation between what is left of each variable after a straight-line fit on log GDP per person. It is a simple control, not a model of cause.'),
      b('Olympics: “120 years of Olympic history”, athletes and results scraped from sports-reference.com by Randi Griffin, Summer Games 1896–2016, art competitions removed. Each athlete counted once per Games; an athlete with any gold counts as gold. Gymnastics is women’s artistic gymnastics, each medallist once per Games. Minimum-age rules (14 from 1970, 15 from 1981, 16 from 1997) as summarised by Wikipedia’s article on age requirements in gymnastics.'),
      b('Burnout: the WHO’s ICD-11 (2019) describes burnout as an occupational phenomenon, not a medical condition, which is why no country series counts it.'),
      b('All correlations are across countries, not people. They describe how countries differ, not what happens to any one worker, founder or athlete. Nothing here measures a motive or proves a cause.'),
    ],
  },
];

// ── Earlier drafts ────────────────────────────────────────────────────────
// Already brought in and, in most cases, renamed and edited in the studio, so
// they are no longer part of the import: importing them again by their old
// slugs would add duplicates. Kept here as the record of what was written.
export const EARLIER_DRAFTS: ProjectDraft[] = [
  // ── CraftLeadTree ─────────────────────────────────────────────────────
  // The row already exists as an empty shelf slot (seed-projects.sql).
  // The generator only fills it while it is still empty.
  {
    slug: 'craftleadtree',
    title: "A small studio's week, on one screen",
    short: 'CraftLeadTree',
    kicker: 'Product · Nov–Dec 2026',
    claim:
      "A small studio's work lives in chats, notes and someone's memory. CraftLeadTree puts the work, the hours left and who is carrying it on one screen, and lets other apps hand work in instead of having it typed twice.",
    method: 'Product · a local-first PWA for a small creative team’s work, capacity and publishing',
    track: 'apps',
    sort: 5,
    date: '2026-12-01',
    link: '',
    facts: ['Product + build', 'PWA · local-first', '2026'],
    made: [
      { label: 'Role', value: 'Product, design and build' },
      { label: 'Stack', value: 'React and Vite, Tailwind, a Workbox service worker; saved in the browser first, with optional Firebase Auth and Firestore sync' },
      { label: 'Tested', value: 'No automated tests yet. Checked against its own PRD in a 12-finding audit table' },
      { label: 'Span', value: '30 November to 1 December 2026, 33 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/craftleadtree at commit f7482b2, with docs/PRD.md' },
    ],
    blocks: [
      h('The problem'),
      p("Small creative studios rarely lose work because nobody is busy. They lose it because the work sits in five places at once: a chat, a note, a spreadsheet, somebody's head. Every Monday asks the same three questions. What is due, how many hours are still left on it, and who is already full?"),
      h('What it is'),
      p('CraftLeadTree is an operations app for a small studio. Home opens on today: what is due and what is waiting. Work is a list of cards, and each one opens a sheet where you log time, re-estimate or complete it. Planning sets the week’s capacity against the hours still open. Content follows each piece through a publishing pipeline. Clients are read from the work itself, so there is no second list to keep in sync.'),
      h('The decisions that shaped it'),
      b('Local first. Everything saves to the browser before anything else, so the app works with no account and no network. Signing in only adds sync.'),
      b('Paste instead of retype. The New item form takes pasted text and fills itself: JSON, “Key: value” lines with English or Indonesian keys, dates like “5 Desember 2026”, effort like “2,5 jam”. The parser runs in the browser with no network call and no AI, and you review the result before saving.'),
      b('Other apps hand work in. A companion app such as SalesPal writes work to its own outbox; CraftLeadTree listens to it and shows each item in a Work Inbox to accept or reject, then writes the answer back. Each app keeps its own database.'),
      b('Phone and desktop navigate differently on purpose. On a phone the bottom bar is the navigation, so the hamburger drawer that duplicated it was removed.'),
      b('Roles before invites. Each team member carries an access level, Owner, Manager, Member or Viewer, and the interface hides what that level cannot do.'),
      h('Measured against its own brief'),
      p('The PRD sets the bar in plain terms: every visible control does something, and a new user can create work in two taps or fewer from anywhere. I audited the app against it in a table of twelve findings. Several are fixed; the rest are listed as open rather than quietly dropped.'),
      h('What is not done'),
      p('This is two days of work, and the gaps are where you would expect. There are no automated tests. The shared workspace, the email invites and the Firestore role rules are written but not yet tested, so I do not count team mode as finished. Assigning work started as free-text names and has only partly moved onto real accounts.'),
    ],
  },

  // ── UNTMD Sport ───────────────────────────────────────────────────────
  {
    slug: 'untmd-sport',
    title: 'A photography business that runs from its own site',
    short: 'UNTMD Sport',
    kicker: 'Product · Aug–Oct 2026',
    claim:
      'UNTMD Sport is my sports photography service, mostly padel. The public site sells coverage by session length; behind it, an admin runs the schedule, pricing, stories, leads and client photo selection without touching code.',
    method: 'Product · the site and back office of my own photography service',
    track: 'apps',
    sort: 70,
    date: '2026-10-29',
    link: 'https://untmd-sports.vercel.app',
    facts: ['Product + build', 'Web · Indonesia', '2026'],
    made: [
      { label: 'Role', value: 'Owner, product and design; built with Claude Code as a pair' },
      { label: 'Stack', value: 'Next.js 15 and Tailwind v4; Firebase Auth and Firestore; Supabase Storage; Vercel Analytics' },
      { label: 'Tested', value: '13 of 13 server tests on photo selection limits; 13 of 13 Firestore rules cases on the lead form, run against production' },
      { label: 'Span', value: '12 August to 29 October 2026, 170 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/untmd_sport at commit d6cabf5, with its docs/PRD files' },
    ],
    blocks: [
      h('The business behind it'),
      p('I shoot sport, mostly padel, and sell coverage by session length, from one hour to four. The site has two jobs: show the work well enough that someone books, and run the business after the booking so the admin does not live in five different apps.'),
      h('The admin'),
      p('Behind a Google sign-in sits a panel with tabs for home, analytics, gallery, pricing, schedule, content, stories, collage, watermark and client selection. Pricing and story pages are edited there and appear on the site without a deploy.'),
      h('An honest zero is not a zero'),
      p('When I asked for a home tab with leads, schedule and pricing, two of the six things had nothing behind them. Every call to action on the site was an email or WhatsApp link that took the visitor off the site, so no enquiry had ever reached the database. The leads card said exactly that and named the fix, instead of showing a zero that would read as “no leads this month”.'),
      p('The fix shipped next: a lead form that writes to Firestore. It is the only collection anyone can write to without logging in, so its rules were tested case by case against production, 13 of 13, including the two that matter most: nobody outside can read or delete a lead.'),
      h('A calendar pull, without a new secret'),
      p('Signing in with Google gives identity, not calendar access. A background sync would have meant storing a long-lived refresh token for a feature one person uses a few times a month. So the schedule tab has a manual, one-way pull: grant calendar read in a popup, pick a calendar, and the next six months land in the form, not the database. I delete anything personal, then save.'),
      h('Clients pick their own photos'),
      p('After a shoot the client gets a private link, marks the photos they want edited and sends the choice. The quota, unknown photo ids and the lock after sending are all enforced on the server, and all 13 tests pass. Each session is one JSON file in Supabase Storage rather than a Postgres table, because that needed no setup and could be tested the same day; the cost is no atomic writes, which one client per link can live with.'),
      p('It is half finished, and the PRD says so on its first line. Photos still have to be uploaded to the site library first. Reading straight from the shoot’s Google Drive folder is the part that makes it useful for a 200-photo shoot, and it is not built yet.'),
      h('Rebuilt once instead of patched twice'),
      p('The collage tool began as boxes in a grid. Seven reference layouts broke two of its assumptions: the background can be a photo, not only a colour, and photos overlap freely at different sizes instead of sitting in cells. Patching both would have left two render paths fighting each other, so the model was replaced once: one frame, one ground, and freely placed photos and text on top.'),
      h('Checked'),
      p('Accessibility and UI audits on 15 August 2026 found five high-severity issues, and all five are fixed. The project keeps a ledger of shipped work apart from its open list, so done and not done are never mixed.'),
    ],
  },

  // ── BeUntamed ─────────────────────────────────────────────────────────
  {
    slug: 'beuntamed',
    title: 'A photo archive, and the audit that found its dead ends',
    short: 'BeUntamed',
    kicker: 'Product · Aug–Dec 2026',
    claim:
      'BeUntamed is my photographic archive: open galleries, galleries held back for members, a guestbook and an owner-only darkroom. The part worth reading is the audit, three passes and seventeen fixes, and the four things that looked broken and were not.',
    method: 'Product · a photo archive on Next.js and Supabase, with a security and dead-end audit',
    track: 'apps',
    sort: 71,
    date: '2026-12-06',
    link: 'https://beuntamed-photo.vercel.app',
    facts: ['Product + build', 'Web · archive', '2026'],
    made: [
      { label: 'Role', value: 'Owner, product and design; built with Claude Code as a pair' },
      { label: 'Stack', value: 'Next.js 16; Supabase Auth, Postgres with row-level security, and Storage; a design-token stylesheet; GitHub Actions' },
      { label: 'Tested', value: 'A measure harness that asserts the design brief; checks on every push; an audit of every row-level security policy' },
      { label: 'Span', value: '23 August to 6 December 2026, 245 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/beuntamedphoto at commit 3c9a7c1, with docs/PRD-dead-ends-and-the-audit.md' },
    ],
    blocks: [
      h('What it is'),
      p('An archive for my photographs. Visitors browse open galleries by genre. Some galleries are held back: a visitor can see that they exist, and a signed-in member can open them through links that expire after an hour. There is a guestbook, and a darkroom where I upload, sort and feature photos. The first account to sign up becomes the owner; nobody else can.'),
      p('The archive also feeds other sites. A small feed endpoint serves photos by genre, and my food and product photography site reads from it, so one upload shows up in both places.'),
      h('Security that was checked, not assumed'),
      b('Visitors could once promote themselves to owner by sending one field. A migration now allows profile updates to the display name only, and a trigger refuses self-promotion.'),
      b('No service-role key is deployed. Every write goes through the signed-in user and the database’s own policies.'),
      b('All nine darkroom server actions check for the owner before doing anything. The audit listed them by name.'),
      b('Every row-level security policy was read against what the product intends. All but one held, and the one that did not is written up in the audit.'),
      h('The audit: three passes, seventeen fixes'),
      p('I asked for an audit of dead ends, loops and bugs. The worst finding was simple: the site had no 404 and no error page. Five different routes ended on the framework’s blank default screen, with nothing to click. One root not-found page closed all five.'),
      p('Others were less visible. The sign-in redirect could be pointed at another website, and the same faulty check existed in three copies; it now parses the address properly in one place. Six components each asked the server who the visitor was on every page load, six uncacheable requests for one answer, now shared as one. The photo uploader had six awaited steps and not one error handler.'),
      h('Four things that looked wrong and were not'),
      q('Suspect the instrument before the code.'),
      p('The build tool called a modern CSS selector a typo eight times; reading the built stylesheet showed every rule shipped intact. Two files with near-identical names looked duplicated; they do different jobs. A spacing defect the design notes described had already been fixed by a later rule, and “fixing” it again changed nothing at five widths. Each of these was one step from being corrected into a real bug.'),
      h('What is still open'),
      p('The audit ends with what it did not cover and what needs my own hands: two image re-exports, a privacy and terms page, and two database migrations to run. They are listed in the repository rather than left out of the story.'),
    ],
  },

  // ── Visufavor ─────────────────────────────────────────────────────────
  {
    slug: 'visufavor',
    title: 'A studio site with no build step and one source of truth',
    short: 'Visufavor',
    kicker: 'Product · Aug–Oct 2026',
    claim:
      'Visufavor is my food and product photography studio. The site is plain HTML, CSS and JavaScript with no build step, but its photos, prices and leads all come from my other systems, so nothing is kept in two places.',
    method: 'Product · a static studio site wired to an archive feed and a sales tool',
    track: 'apps',
    sort: 72,
    date: '2026-10-29',
    link: 'https://visufavor.vercel.app',
    facts: ['Product + build', 'Static web · Indonesia', '2026'],
    made: [
      { label: 'Role', value: 'Owner, product and design; built with Claude Code as a pair' },
      { label: 'Stack', value: 'Static HTML, CSS and JavaScript; Supabase for uploads; Firebase Google sign-in for the admin; a Python sync script; GitHub Actions' },
      { label: 'Tested', value: 'A content check on every push: text in sync with the page, seed in sync, every JSON file parses' },
      { label: 'Span', value: '18 August to 29 October 2026, 47 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/visufavor at commit cec0928' },
    ],
    blocks: [
      h('The brief'),
      p('Visufavor shoots for restaurants, home kitchens and food labels. The first version of the site was built before any research, and the research that followed was blunt: the look held up, but there was no WhatsApp button, no packages, and nothing that showed it was a working studio. Indonesian food and drink buyers start anything transactional on WhatsApp, not by email, so the goal became simple: someone who likes the work can start a conversation in under 30 seconds.'),
      h('Photos come from the archive'),
      p('The gallery reads from my photo archive’s feed first, so a photo I upload there appears here without touching this repository. If the feed cannot be reached, the page falls back to a saved export of 14 photos, so a visitor never sees an empty gallery.'),
      h('Text has one source'),
      p('All page copy lives in one content file. Search engines still need the words in the HTML itself, so a small sync script writes the content into the page, and the check that runs on every push fails if the two ever drift apart. The same check rebuilds the seed data and parses every JSON file.'),
      h('Prices and leads live in the sales tool'),
      p('The shoot menu reads its prices from SalesPal, the sales tool I built separately, and can be edited there or in the site’s own admin; if SalesPal cannot be reached, the menu uses the last good copy and then the content file. Leads land in SalesPal too: every new member on first sign-in, anyone who takes the welcome offer, and every shoot brief planned on the account page, which also opens WhatsApp with the brief filled in.'),
      p('SalesPal is the one place every one of my sites sends its leads, so a lead from this site is never left sitting in an inbox.'),
      h('Why no framework'),
      p('A studio site changes its photos and its prices far more often than its layout. Keeping the site static keeps it fast and cheap to host, and moving the parts that change into the archive and the sales tool means the site itself rarely needs a deploy.'),
    ],
  },

  // ── Excelsio Learning Camp ────────────────────────────────────────────
  {
    slug: 'excelsio',
    title: 'Free Excel lessons in Bahasa Indonesia',
    short: 'Excelsio',
    kicker: 'Product · Jun–Aug 2026',
    claim:
      'Excelsio Learning Camp is a free site for learning Excel in Bahasa Indonesia: six courses, eighteen lessons, progress saved without an account. The course structure is built; the videos are not recorded yet.',
    method: 'Product · a learning site with file-based content and no accounts',
    track: 'apps',
    sort: 73,
    date: '2026-08-03',
    link: 'https://excelsio-learning-camp.vercel.app',
    facts: ['Product + build', 'Web · Bahasa Indonesia', '2026'],
    made: [
      { label: 'Role', value: 'Product, design and content structure; built with Claude Code as a pair' },
      { label: 'Stack', value: 'Next.js and TypeScript; course content in one typed data file; progress in the browser’s local storage' },
      { label: 'Span', value: '23 June to 3 August 2026, 18 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/excelsiolearningcamp at commit 77037ba' },
    ],
    blocks: [
      h('Why'),
      p('Most good Excel tutorials are in English, what exists in Indonesian is scattered across random videos and blogs, and paid course platforms put a sign-up and a payment between a learner and the first lesson. Excelsio is a free, structured curriculum in Bahasa Indonesia, from zero to advanced, for beginners, students, fresh graduates and office workers.'),
      p('The rule for the experience is three steps: open, watch, continue. That is why there are no accounts.'),
      h('What is built'),
      b('Six courses and eighteen lessons, kept in one typed content file, so adding a lesson is an edit and not a database migration.'),
      b('Progress saved in the browser, with no account and no sign-up between a learner and the first lesson.'),
      b('A category filter, and a command-palette search that shipped on 3 August 2026.'),
      b('A risograph visual identity, two-colour print with paper grain, so the site is easy to remember.'),
      h('What comes next, in order'),
      p('A plan for interactive features was approved on 1 August 2026 with a fixed order: search first, then a four-question quiz at the end of each lesson, then a certificate for a score of 70 percent or more. Search is done. The quiz and the certificate are not built yet.'),
      h('What is honest to say'),
      p('Every lesson has a place for its video, and none of the eighteen videos is recorded yet. Today Excelsio is a finished structure waiting for its content, and I would rather say that here than let the course list suggest otherwise.'),
    ],
  },

  // ── vibing-director ───────────────────────────────────────────────────
  {
    slug: 'vibing-director',
    title: 'A director for AI coding sessions',
    short: 'vibing-director',
    kicker: 'Tool · May 2026',
    claim:
      'vibing-director is a small command-line tool that runs Claude Code as a team of three roles, Advisor, Dev and Prod, sharing one file-based project memory so each new session starts knowing what the last one learned.',
    method: 'Tool · a CLI that gives AI coding sessions roles and shared memory',
    track: 'early',
    sort: 74,
    date: '2026-05-19',
    link: '',
    facts: ['Tool', 'Node.js CLI', '2026'],
    made: [
      { label: 'Role', value: 'Design and build' },
      { label: 'Stack', value: 'Node.js command-line tool; plain Markdown and JSON files for memory' },
      { label: 'Status', value: 'Version 0.0.1, a pre-release scaffold, not yet published to npm' },
      { label: 'Source', value: 'Repository SurfingWhale/vibing_director at commit fc80334' },
    ],
    blocks: [
      h('The problem'),
      p('An AI coding session forgets everything when it ends. The next one rediscovers the same files, repeats the same mistakes and re-asks the same questions. And one session asked to plan, build and ship at once tends to do all three a little worse.'),
      h('How it works'),
      p('Running vd init creates a .wolf folder in the project: who the project is, a map of its files, the conventions and decisions to keep, an append-only session log, a bug history and the team roster. Each role command, vd advisor, vd dev or vd commit, builds a prompt from that role’s brief plus the last lines of the log and the list of things not to repeat, and copies it to the clipboard to paste into a fresh session.'),
      b('Advisor thinks through the problem before any code.'),
      b('Dev writes the code.'),
      b('Prod commits and ships.'),
      h('Where it stands'),
      p('It is an early scaffold, one commit, and not on npm yet. I include it because the idea, roles plus a shared memory the sessions write back to, is how I have worked with AI coding tools on every project since.'),
    ],
  },
];
