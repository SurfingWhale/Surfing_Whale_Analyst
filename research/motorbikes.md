# More motorbikes, more deaths? Indonesia, Viet Nam and Thailand

- Site folder: `public/work/motorbikes/` · Slug: `more-motorbikes-more-deaths-indonesia-viet-nam-and-thailand`
- Article text read for this note: the English draft and the Indonesian argument rewrite ("Bukan jumlah motornya, tapi cara berkendara yang membuat jalan mematikan"), as held in the site repo on `main` @ ba94890. The published text lives in the site database and may have been edited since.
- Scripts: `studies/five-life-studies/ch_others.py` (MOTORBIKES block: bikes-vs-deaths, counted-deaths, helmet-law), `studies/deep-batch-3/charts.py` (section 3: germany-crashes-deaths)
- Note written: 2026-12-17

## The question

The common explanation for deadly roads in Indonesia is "too many motorbikes". The study asks whether countries with more motorbikes per person really have more road deaths, using Viet Nam and Thailand as neighbours that also live on two wheels, and whether behaviour and rules matter more than the number of bikes.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | WHO, Global status report on road safety 2023: country and territory profiles | Per country: population, WHO estimated deaths and rate, reported deaths, registered vehicles, powered 2- and 3-wheelers, reported deaths by road user | https://www.who.int/publications/i/item/9789240087712 ; single profiles at https://cdn.who.int/media/docs/default-source/country-profiles/road-safety/road-safety-2023-idn.pdf (and -vnm, -tha, -phl, -mys, -jpn) | CC BY-NC-SA 3.0 IGO | data year 2021; profiles page dated 17 Dec 2024 | 2026-12-17: the six profiles opened, every figure used matches |
| S2 | WHO Thailand, "Road safety" page | Motorcyclists 83.8% of road deaths in 2021 | https://www.who.int/thailand/our-work/road-safety | WHO website terms | 2021 data | 2026-12-17: reachable, matches |
| S3 | Passmore, Nguyen, Nguyen, Olivé, "The formulation and implementation of a national helmet law: a case study from Viet Nam", Bulletin of the WHO 88(10), 783-787, 2010 | Da Nang helmet use before and after the law of 15 Dec 2007; head injury and death risk in 20 hospitals | https://pmc.ncbi.nlm.nih.gov/articles/PMC2947039 | © WHO 2010, all rights reserved | Nov 2007 to Jun 2008 | 2026-12-17: reachable, figures match; title differs from the one the article gives |
| S4 | VietnamPlus (Viet Nam News Agency), "Vietnam's road accident-related deaths fall by 43.5% in 2011-2020" | WHO rate 25.4 (2010) and 17.7 (2021) per 100,000 | https://en.vietnamplus.vn/vietnam-s-road-accident-related-deaths-fall-by-43-5-in-2011-2020/274868.vnp | News, all rights reserved | Dec 2023 | 2026-12-17: reachable, both rates match |
| S5 | Destatis, German road deaths and accidents 1950-2016, via owid/owid-datasets on GitHub | Accidents reported to police, deaths, injuries; West Germany to 1990 | https://github.com/owid/owid-datasets | Repo archived 14 Apr 2025, no licence file; Destatis data licence dl-de/by-2-0 applies | to 2016 | 2026-12-17: CSV downloaded, recomputed |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Indonesia 2021: about 122 million registered two- and three-wheelers out of 147 million vehicles | 121,602,401 of 147,110,303 | S1 | text only | checked at source |
| C2 | Registered motorbikes per 1,000 people: Viet Nam 719, Indonesia 444, Thailand 305, Philippines 71 | 719.3, 444.2, 305.4, 70.9 | S1 (counts and printed populations) | `studies/five-life-studies/ch_others.py` (bikes-vs-deaths) | recomputed |
| C3 | Populations used: Indonesia 273.8 m, Viet Nam 97.5 m, Thailand 71.6 m, Philippines 113.9 m | as stated | S1 | typed into `studies/five-life-studies/ch_others.py` | checked at source |
| C4 | WHO estimated road deaths per 100,000: Thailand 25.4, Viet Nam 17.7, Indonesia 11.3, Philippines 9.7 | as stated | S1 | typed into `studies/five-life-studies/ch_others.py` | checked at source |
| C5 | Of Indonesia's reported road deaths in 2021, 80% were on two- and three-wheelers and 2% in cars; the rest other or unknown | 80%, 2%, 18% other/unknown | S1 | text only | checked at source |
| C6 | In Thailand motorcycle users were 83.8% of road deaths | 83.8% (2021) | S2 | text only | checked at source |
| C7 | Indonesia reported 25,266 deaths against a WHO estimate of about 31,063, "one in five missing" | 81% reported | S1 | `studies/five-life-studies/ch_others.py` (counted-deaths) | checked at source |
| C8 | Viet Nam reported 5,699 against about 17,229, "two in three missing" | 33% reported | S1 | `studies/five-life-studies/ch_others.py` (counted-deaths) | checked at source |
| C9 | Reported as share of estimate: Japan 97% (3,205 / 3,304), Malaysia 97% (4,539 / 4,680), Thailand 93% (16,957 / 18,218), Philippines 79% (8,746 reported for 2020 / 11,062) | 97.0, 97.0, 93.1, 79.1 | S1 | `studies/five-life-studies/ch_others.py` (counted-deaths) | checked at source |
| C10 | Missing deaths are usually people who die later in hospital, at home or far from where police report | general explanation, no source in the article | none | none | interpretation |
| C11 | Viet Nam made helmets compulsory on all roads in December 2007 | in force 15 Dec 2007 | S3 | text only | checked at source |
| C12 | Da Nang helmet use: riders 27% to 99%, passengers 21% to 99% | as stated | S3 | typed into `studies/five-life-studies/ch_others.py` (helmet-law) | checked at source |
| C13 | In twenty hospitals, head injury risk fell 16% and death risk 18%; the authors say their design cannot prove the law caused all of it | as stated (first three months) | S3 | text only | checked at source |
| C14 | The helmet study's title is "Impact of mandatory motorcycle helmet wearing legislation on head injuries in Viet Nam" | see note | S3 | text only | unverified |
| C15 | Viet Nam's WHO estimated rate fell from 25.4 (2010) to 17.7 (2021) per 100,000 | as stated (-30%) | S4 | text only | checked at source |
| C16 | Germany: deaths peaked at 19,193 in 1970 with 1,392,007 crashes reported to police | as stated; 1970 is the maximum | S5 | `studies/deep-batch-3/charts.py` (germany-crashes-deaths) | recomputed |
| C17 | West Germany 1970 to 1990: crashes +44% to 2,010,575, deaths -59% to 7,906 | +44.4%, -58.8% | S5 | `studies/deep-batch-3/charts.py` | recomputed |
| C18 | All Germany 1991 to 2016: crashes +12% to 2,585,327, deaths -72% from 11,300 to 3,206 | +11.8%, -71.6% | S5 | `studies/deep-batch-3/charts.py` | recomputed |
| C19 | Deaths per 1,000 crashes: 13.8 (1970), 3.9 (1990), 4.9 (1991), 1.2 (2016); crashes 0.26 m in 1950 | 13.79, 3.93, 4.89, 1.24; 260,761 | S5 | none (recomputed for this note) | recomputed |
| C20 | Chart title "Crashes kept rising. Deaths fell by five-sixths" (1970 peak to 2016) | 19,193 to 3,206 is -83%, about five-sixths | S5 | `studies/deep-batch-3/charts.py` | recomputed |
| C21 | The number of motorbikes alone does not set the death rate; behaviour and the system around it do | argument from C2 and C4; four countries cannot show what does | S1 | none | interpretation |
| C22 | Simple, enforced rules that apply to everyone can change behaviour fast | argument from C12, C13 | S3 | none | interpretation |

Unverified claims:

- C14: The Bulletin paper at the cited volume and pages (88(10), 783-787, 2010, by Passmore and colleagues) is titled "The formulation and implementation of a national helmet law: a case study from Viet Nam". No paper with the title the article gives was found. The figures match the real paper; the title in the footnote should be corrected.

## How the data was cleaned

- WHO figures are typed into `ch_others.py`. Motorbikes per 1,000 = powered 2- and 3-wheelers / the population printed in the same profile x 1,000.
- Reported share = reported deaths / WHO estimated deaths. The Philippines' reported count is for 2020, set against the 2021 estimate.
- Helmet-use shares are typed in from the Bulletin paper.
- Germany: the OWID columns renamed; two separate line segments, 1950 to 1990 (West Germany) and 1991 to 2016 (all Germany), with no join across reunification. Deaths per 1,000 crashes are computed from the two columns.

## Caveats

- Four countries are not a sample; they differ in income, density, roads, alcohol, enforcement and distance to hospitals.
- Registered vehicles include many that are no longer on the road, so real bikes in use are fewer, by an unknown amount that may differ by country.
- WHO estimates are model outputs with wide intervals (Indonesia 27,226 to 34,901), so small gaps between countries are not exact.
- The Germany series has no vehicle type for victims and covers a car country, so it shows direction, not a recipe.
- The Da Nang figures are one city in the first months after the law, not national figures.

## Open questions

- Add more countries from the same WHO profiles (Malaysia, Cambodia, Laos, India) and plot bikes per 1,000 against estimated deaths per 100,000, with the WHO 95% intervals as error bars.
- Compare WHO GSRRS 2018 and 2023 profiles for Indonesia to see whether the reported share (81%) has changed, which would show if counting improved.
- Find Korlantas Polri yearly crash statistics by road user type to build the Indonesian time series the article says it lacked.
- Use the WHO profiles' law ratings (speed limits, drink-driving, helmet standard, enforcement scores) as a second axis against the death rates.
- Check Germany's deaths per 1,000 crashes against the years of key rules (seat-belt fines 1984, 0.5 alcohol limit 1998) in the Destatis series.
