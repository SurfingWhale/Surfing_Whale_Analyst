# Cuti ayah di Eropa lahir dari aturan, bukan dari kebiasaan

- Site folder: `public/work/cuti-ayah/` · Slug: `cuti-ayah-di-eropa-lahir-dari-aturan-bukan-dari-kebiasaan`
- Article text read for this note: the draft dumped from `app/lib/projectDrafts.ts` on `main` @ ba94890 (title, claim, method, facts, blocks, captions, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/cuti_charts.py` (draws `tiga-garis.png`, `ibu-ayah.png`, `bisa-dibagi.png`, `linimasa.png`), with `studies/fifty-articles/style.py`. The Indonesia values (13 weeks, 0.4 weeks) are typed into the script.
- Note written: 2026-12-17

## The question

Europe is pictured as a place where fathers have long shared baby care because the culture is equal. The study asks what came first: did fathers start taking leave when leave became shareable, or only when part of it was reserved for them and lost if unused? The timing across 21 countries, and the 2019 EU directive, is the test.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2026-06-02 "European Parenting Leave Policies", `eplp.csv`, curated by Nicola Rennie | 21 countries x 55 years (1970 to 2024): maternity, co-parent, paid parental leave (three dimensions) and job protection, in weeks; -98 = not applicable | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-06-02 | TidyTuesday repo CC0 1.0 | EPLP v2 | 2026-12-17: CSV downloaded again; every count, median, share and first year recomputed |
| S2 | Spitzer S. et al., "The European Parenting Leave Policies (EPLP) Dataset", Zenodo, doi 10.5281/zenodo.17648712 | Original workbook and documentation | https://zenodo.org/records/17648712 | CC BY 4.0 | v2, published 19 Nov 2025 | 2026-12-17: reachable; title, date, version and licence confirmed |
| S3 | Dahl G. B., Løken K. V., Mogstad M., "Peer Effects in Program Participation", NBER Working Paper 18198 (2012); American Economic Review 2014 | Norway's 1993 paternity quota and take-up | https://www.nber.org/papers/w18198 | NBER working paper | 2012 | 2026-12-17: reachable; abstract states take-up rose "from 3% to 35%" |
| S4 | Directive (EU) 2019/1158 on work-life balance for parents and carers | Minimum paternity and parental leave rules | https://eur-lex.europa.eu/eli/dir/2019/1158/oj | EU law, free reuse | 2019 | 2026-12-17: reachable; Art. 4(1), 5(2), 20(1) read |
| S5 | Undang-Undang Nomor 4 Tahun 2024 tentang Kesejahteraan Ibu dan Anak pada Fase Seribu Hari Pertama Kehidupan | Indonesian maternity and spouse leave | https://peraturan.go.id/files/uu-no-4-tahun-2024.pdf | Indonesian statute, public | 2024 | 2026-12-17: reachable; Pasal 4(3)a and 6(2)a read |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 21 European countries, every year 1970 to 2024, durations in weeks | 21; 1970 to 2024 | S1, S2 | none | recomputed |
| C2 | Paid parental leave either parent can take: 0 countries (1970), 10 (1991), 17 (2024) | as listed | S1 | `studies/fifty-articles/cuti_charts.py` (chart `tiga-garis`) | recomputed |
| C3 | Some time reserved for fathers: 1 country (1970), 7 (2000), 21 (2024) | as listed | S1 | `studies/fifty-articles/cuti_charts.py` (chart `tiga-garis`) | recomputed |
| C4 | Eight weeks or more reserved for fathers: 0 up to 1998, 7 in 2018, 18 in 2023 | 0 up to 1997, 1 from 1998 (Belgium); 7 in 2018; 18 in 2023 | S1 | `studies/fifty-articles/cuti_charts.py` (chart `tiga-garis`) | unverified |
| C5 | From 2020 to 2023 the count went from 8 to 18 countries; "dalam tiga tahun" | 8 (2019 and 2020), 9, 13, 18 (2023) | S1 | `studies/fifty-articles/cuti_charts.py` | recomputed |
| C6 | Median reserved time for fathers 2 weeks in 2018, 4.3 in 2020, 14.5 in 2023 | 2.0; 4.29; 14.47 | S1 | `studies/fifty-articles/cuti_charts.py` | recomputed |
| C7 | Median maternity leave 16 weeks | 16.0 (2022 to 2024) | S1 | `studies/fifty-articles/cuti_charts.py` | recomputed |
| C8 | Norway's reserved time rose from 2 to 6 weeks in 1993 | 2 (1992), 6 (1993) | S1 | none | recomputed |
| C9 | Norway 1993: father take-up rose from 3% to 35% after the four-week quota | "from 3% to 35%"; one month of leave | S3 | none | checked at source |
| C10 | 2024 shareable vs reserved: Estonia 68 and about 4 weeks (6%), Lithuania 88 and 13, UK 37 and 2, Netherlands 62% reserved | 67.9 and 4.3 (5.9%); 87.7 and 13.0; 37.0 and 2.0; 62.5% | S1 | `studies/fifty-articles/cuti_charts.py` (chart `bisa-dibagi`) | recomputed |
| C11 | Reserved share, 18 countries: Netherlands 62, Greece, Belgium, Ireland 55, France 54, Norway 49, Hungary 48, Italy 36, Finland 30, Poland 26, Denmark 24, Austria 23, Slovenia 22, Sweden 21, Germany 14, Lithuania 13, Estonia 6, UK 5 | as listed | S1 | `studies/fifty-articles/cuti_charts.py` (chart `bisa-dibagi`) | recomputed |
| C12 | Maternity vs father's reserved time 2024: Austria 16 and 35, France 16 and 30, Slovakia 28 and 28, Belgium 15 and 21, Norway 22 and 19, Germany 14 and 17, Finland 7 and 16, Spain 16 and 16, Ireland 42 and 11, Czechia 28 and 2, UK 2 and 2 | as listed (Austria 34.6, France 30.3, Germany 17.4, Finland 6.7 and 16.2) | S1 | `studies/fifty-articles/cuti_charts.py` (chart `ibu-ayah`) | recomputed |
| C13 | In 10 of 21 countries in 2024 the father's reserved time is at least as long as maternity leave | 10 (AT, BE, DE, DK, ES, FI, FR, SE, SK, UK) | S1 | not printed by the script; recomputed for this note | recomputed |
| C14 | Spain: fathers got 1 day in 1970; since 2021 both parents get 16 weeks | 0.14 weeks (1 day) in 1970; 16 and 16 from 2021 | S1 | none | recomputed |
| C15 | First year of a father's quota in parental leave: Sweden 1995, Belgium 1998, Austria 2002, Germany 2007, France 2015, Ireland 2019, Greece 2021, Denmark, Finland, Netherlands 2022, Hungary, Italy, Lithuania, Poland, Slovenia 2023; first co-parent leave: Sweden 1980, Belgium 1978, Spain 1970, Norway 1978, Slovakia 2022 | as listed | S1 | `studies/fifty-articles/cuti_charts.py` (chart `linimasa`) | recomputed |
| C16 | Nine countries, two of them Nordic, added the quota between 2021 and 2023 | 9 (GR, DK, FI, NL, HU, IT, LT, PL, SI) | S1 | `studies/fifty-articles/cuti_charts.py` (chart `linimasa`) | recomputed |
| C17 | EU directive 2019: at least 10 working days of paternity leave, 2 months of parental leave not transferable, deadline August 2022 | Art. 4(1) 10 working days; Art. 5(2) two months; Art. 20(1) 2 August 2022 | S4 | none | checked at source |
| C18 | Indonesia: husbands get 2 days, up to 3 more days or by agreement; mothers at least 3 months, up to 6 months in certain conditions | Pasal 6(2)a and 4(3)a as described | S5 | none | checked at source |
| C19 | Indonesia drawn as 13 weeks (mother) and 0.4 weeks (father) | typed in: 3 months ≈ 13 weeks; 2 days ≈ 0.4 weeks | S5 | `studies/fifty-articles/cuti_charts.py` (typed in, `o.loc['ID']`) | checked at source |
| C20 | EPLP dataset by Spitzer and others, Zenodo, 19 November 2025 | v2, CC BY 4.0 | S2 | none | checked at source |
| C21 | In Finland, Denmark and the UK much of the mother's leave is recorded as parental leave; Spain, Slovakia, Germany, Belgium, France and Austria have no such caveat | reading of the data structure | S1 | none | interpretation |
| C22 | Fathers did not start taking leave because culture changed first; reserved, use-it-or-lose-it time came first | argument | C2 to C6, C9, C15, C17 | none | interpretation |
| C23 | Two days of leave in Indonesia sends the message that a father's job ends after the birth | argument | C18 | none | interpretation |

Unverified claims:

- C4: The chart caption says no country had eight or more reserved weeks "sampai 1998" (up to 1998). In the data Belgium reaches 8 weeks in 1998, so the count is 0 up to 1997 and 1 from 1998 to 2000. The chart itself (a step line from the same data) is right; only the caption's year is off by one.

Other notes:

- C13: Sweden (14.0 weeks maternity, 14.9 reserved) is one of the ten but is not named in either list in the article's paragraph (C21). Worth a word if the paragraph is edited.
- C9: the NBER abstract describes the reform as one month of paid paternity leave for fathers of children born after 1 April 1993; the article's "four weeks" matches.

## How the data was cleaned

1. Read `eplp.csv`. For the seven duration columns (`mat_m_ld_bb`, `mat_m_ld_ab`, `mat_v_ld_bb`, `mat_v_ld_ab`, `co_ld`, `par1_ld`, `par1_second_parent`) negative codes (-98 not applicable and others) become missing.
2. Father's reserved time = `co_ld` + `par1_second_parent`, missing counted as 0.
3. Maternity leave = sum of the four maternity columns (mandatory and voluntary, before and after birth), missing only if all four are missing.
4. Shareable leave: countries with `par1_for_whom` in {either, co-parents}; dimension 1 is the paid scheme with the longest duration.
5. Per year: count of countries with shareable leave, with any reserved time, with 8+ reserved weeks; median reserved time and median maternity leave.
6. Stacked bars 2024: countries with `par1_ld > 0` (18 countries; Czechia, Spain and Slovakia drop out). Share reserved = reserved / (shareable + reserved).
7. Timeline: first year with `co_ld > 0` and first year with `par1_second_parent > 0` per country.
8. Indonesia added by hand from UU 4/2024: mother 13 weeks, father 0.4 weeks.

## Caveats

- EPLP records rules, not use. The 3% to 35% figure comes from one study in one country.
- Pay levels during reserved leave are not in this measure; a poorly paid quota may be little used.
- Reserved time adds two differently named schemes (co-parent leave and the second-parent share of parental leave); countries label them differently.
- Maternity leave in some countries looks short because much of it sits in parental leave (C21).
- The directive and national reforms overlap in time; the data show timing, not cause.
- Indonesia's figures come from the statute, apply to workers it covers, and are not EPLP-harmonised.

## Open questions

- Run the test the article proposes: father take-up in Italy and Poland before and after their 2023 quotas (national social security statistics, e.g. INPS for Italy, ZUS for Poland).
- Add pay: S1 has `par1_rr` and `par3_rr` (replacement rates), `par1_fr` and `par2_fr` (flat rates) and `par1_cap`; weight reserved weeks by the replacement rate.
- Compare countries that hit the 8-week mark before 2019 (Belgium 1998 onwards) with those that only did so after the directive, on a take-up series such as Eurostat or OECD Family Database data on fathers' leave use.
- Track Spain's steps in `co_ld` (1 day in 1970, 2 days 1976, about 2 weeks 2007, 4 in 2017, 5 in 2018, 8 in 2019, 12 in 2020, 16 in 2021) against Spain's statistics on paternity benefit claims.
- For Indonesia, look for any employer or BPJS Ketenagakerjaan data on how many men take the 2 to 5 days.
