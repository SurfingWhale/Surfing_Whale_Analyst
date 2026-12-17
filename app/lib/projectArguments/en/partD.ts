// app/lib/projectArguments/en/partD.ts
// English versions of the Indonesian argumentative rewrites in ../partD.ts,
// written by hand (12 Dec 2026), not machine translated. Same numbers in
// English notation, same pictures, same sections in the same order.
import type { PreparedTranslation } from "../../projectTranslations";
import { p, h, b, q, fn, img } from "../blocks";

const PUBLIC = { label: "Source", value: "Public data only. No client or private project data" };

export const EN_PART_D: PreparedTranslation[] = [
  // ── The commute ───────────────────────────────────────────────────────
  {
    lang: "en",
    match: {
      titles: ["Rumah murah di pinggir kota dibayar dengan tiga tahun hidupmu"],
      slugs: ["how-many-years-of-your-life-go-to-the-commute"],
      shorts: ["The commute"],
    },
    title: "The cheap house on the edge of town is paid for with three years of your life",
    kicker: "Data · Dec 2026",
    claim:
      "A cheaper house on the edge of Greater Jakarta is often not really cheaper. An hour each way uses up almost three waking years over a career, plus money and mood. Traffic is not just a daily annoyance. It is part of the house price that the brochure leaves out.",
    method:
      "Data · BPS Greater Jakarta Commuter Survey 2023, TomTom Traffic Index 2025, published research on commuting and wellbeing, scenario calculations in Python",
    facts: ["Public data study", "BPS, TomTom", "Scenarios, not forecasts"],
    made: [
      { label: "Role", value: "Chosen, checked and published by me; calculations, charts and first draft made with Claude" },
      {
        label: "Data",
        value:
          "BPS Greater Jakarta Commuter Survey 2023, as reported by Tirto, Katadata and GoodStats; TomTom Traffic Index 2025 city pages; Kahneman and colleagues (Science, 2004); Stutzer and Frey (2008)",
      },
      { label: "Tools", value: "Python, matplotlib" },
      PUBLIC,
    ],
    blocks: [
      h("We complain about traffic every day, but we rarely count it"),
      p("Picture an office worker who lives in Bekasi and works on Sudirman. They leave before dawn prayers are over and come home after their child is asleep. Ask them how their day was, and the first answer is almost always about the road: “The traffic was terrible.”"),
      p("We complain about traffic so often that the complaint no longer sounds like a number. Most of us accept it as a fair price. A house on the edge of town is cheaper and bigger, so a long journey feels like a sensible compromise."),
      p("I want to argue against that. My claim: a long commute is the cost of a house that people most often forget to count. It is paid in three currencies at once: years of life, rupiah and mood."),
      p("This study is a companion to my study on the cost of putting life off. That one counted the years we spend waiting for something. This one counts the hours we can never use at all. The question is simple: what does one trip to the office really cost?"),

      h("A third of Greater Jakarta’s commuters need an hour or more each way"),
      p("Start with the most basic measure: how long the trip takes. Look at the bar on the far right of the next chart, the commuters who need an hour or more."),
      img("/work/commute/commute-time.png", 1600, 840,
        "Bar chart of one-way commute times in Greater Jakarta: 25.8% under 30 minutes, 38.7% between 30 and 59 minutes, 35.5% an hour or more.",
        "Only about a quarter of Greater Jakarta’s commuters reach work in under half an hour, according to the BPS survey of October 2023."),
      p("Statistics Indonesia (BPS) surveyed 19,050 households in Greater Jakarta in October 2023. [1] About 3.6 million people travel to work in another city every day. Of all commuters, 38.7% need 30 minutes to an hour each way. Another 35.5% need an hour or more."),
      p("So an hour-long trip is not an extreme case. It is what a third of commuters live with. Only about a quarter arrive in under half an hour."),

      h("Jakarta is no longer the most congested city in Indonesia"),
      p("So how slow are the roads? TomTom measures it from the GPS of millions of cars. [2] In the next chart, look at where the Indonesian cities, in orange, sit compared with their neighbours."),
      img("/work/commute/cities.png", 1900, 1000,
        "Two bar charts for nine Asian cities in 2025. Time to travel 10 km: Bandung 32 min 26 s, Medan 31 min 55 s, Manila 31 min 45 s, Surabaya 27 min 54 s, Tokyo 27 min 31 s, Jakarta 26 min 19 s, Bangkok 22 min 59 s, Singapore 21 min 21 s, Kuala Lumpur 17 min 55 s. Hours lost at rush hour per year: Manila 143, Medan 132, Bandung 129, Jakarta 125, Bangkok 115, Tokyo 100, Surabaya 94, Kuala Lumpur 84, Singapore 81.",
        "In 2025 Bandung and Medan were slower than Jakarta, and drivers in four Indonesian cities lost more hours at rush hour than drivers in Kuala Lumpur or Singapore."),
      p("In 2025, it took an average of 26 minutes 19 seconds to travel 10 kilometres in Jakarta. A Jakarta driver lost 125 hours at rush hour over the year. That is 2.5 hours more than in 2024. Rush-hour speed was only 17.8 kilometres an hour. A reasonably fit cyclist could go faster."),
      p("The surprise is outside the capital. Bandung (32 minutes 26 seconds per 10 km) and Medan (31 minutes 55 seconds) are now slower than Jakarta. A Medan driver lost 132 hours, while a Kuala Lumpur driver lost only 84."),
      p("Singapore and Tokyo have traffic too. The difference is that they built rail early, so their residents have another way to get to work. That clue matters for the end of this piece."),

      h("An hour each way equals almost three waking years"),
      p("Hours per year still feel abstract. So I added them up over a career. [3] Look at the third bar in the next chart, an hour each way."),
      img("/work/commute/lifetime.png", 1700, 960,
        "Bar chart of waking years spent commuting over 35 working years: 1.4 years for 30 minutes each way, 2.2 years for 45 minutes, 2.9 years for 60 minutes and 4.3 years for 90 minutes.",
        "A 90-minute commute each way uses up 4.3 waking years in one career, longer than most undergraduate degrees; this is a scenario, not a measurement."),
      p("I used an ordinary career: 240 working days a year for 35 years. An hour each way means 480 hours a year. Over a career, that adds up to about 2.9 waking years, counting 16 waking hours a day."),
      p("At 90 minutes each way, it is 4.3 years. Plenty of people from Bogor or Bekasi know a trip that long. That is longer than a typical undergraduate degree. All of it spent sitting in traffic or standing on a train."),
      p("TomTom’s 125 hours a year can be added up the same way. That is only the delay on top of a normal trip. Over the same career, the delay alone comes to about three quarters of a waking year."),

      h("The road also cuts your pay, by about Rp 6 million a year"),
      p("The second cost is money. In the same BPS survey, 43.99% of commuters from South Tangerang spent more than Rp 25 thousand a day on the trip. [1] The share was 37.86% for commuters from Depok and 34.74% from the city of Bogor."),
      p("Over 240 working days, Rp 25 thousand a day becomes Rp 6 million a year. That is before any other spending. The gap in house prices that felt so big starts to wear away through a cost paid a little at a time, every morning."),

      h("The morning commute is the least liked part of the day"),
      p("This is where commuting stops being a matter of logistics and becomes a matter of wellbeing. In 2004, Daniel Kahneman and colleagues asked 909 working women in Texas to rebuild the previous day, hour by hour. [4] They then rated how they felt during each part of it."),
      p("The morning commute got the lowest score of every activity they rated. It came in below work itself."),
      p("The economists Alois Stutzer and Bruno Frey later found what they called the commuting paradox. [5] People with longer commutes report lower life satisfaction. Higher pay or a cheaper house does not fully make up for it. When we choose where to live, we tend to underestimate how much the daily trip will drain us."),
      p("Research in Indonesia points the same way. A University of Indonesia study reported by Tirto linked every extra 10 minutes of commuting with a 0.8 to 1.8% higher tendency towards stress. [6] A generation that carefully tracks its steps and sleep hours almost never tracks its biggest daily habit: the trip to the office."),
      q("Every hour on the road is an hour not spent sleeping, exercising, cooking, or with the people you love. The commute does not show up in a fitness app, but it shapes everything that does."),

      h("The strongest objection: people choose a distant house knowingly"),
      p("The strongest counterargument goes like this. Adults are not foolish. They know the trip is long, and they still choose the bigger, cheaper house. If that choice were bad, why would millions of people make it?"),
      p("Part of this argument is right. Many people simply have no better option on the pay they earn. But Stutzer and Frey’s research answers the other part. People with longer commutes are not compensated enough by pay or house prices. That means the choice is often made with too low an estimate of the cost."),
      p("There is also a limit I have to admit. I do not have data on the house price gap between Jakarta and its outskirts. So I cannot work out the break-even point for any one family. I can only show the side of the cost that usually goes uncounted."),
      p("A second objection is also fair. Passengers on the KRL commuter train or the MRT can read or rest, unlike car drivers. TomTom’s data does cover only cars, so its delay figures do not apply to them. But the BPS commute times cover all commuters, and a third of them still need an hour or more."),

      h("What this data cannot show"),
      b("TomTom covers only cars. Motorcyclists and passengers on the KRL, MRT and TransJakarta buses are not in its figures, even though they are most of the people actually on the move."),
      b("The BPS survey gives commute times in ranges, so I cannot work out an exact average trip. The lifetime figures are scenarios with round numbers, not anyone’s real commute."),
      b("The stress study and the wellbeing research show associations, not proof that commuting causes stress for any one person. People choose where to live, and that choice comes with other differences."),
      b("I could not open the BPS report itself. I used the figures as reported by Tirto, Katadata and GoodStats."),

      h("My position: count the commute as part of the house price"),
      p("Nobody chooses a long commute for its own sake. It comes with a job, a rent and an affordable home. But I believe it has to be counted honestly when we make that choice."),
      p("An hour each way means about three waking years and a real blow to mood. For a commuter paying Rp 25 thousand a day, it also costs about Rp 6 million a year. A cheaper house on the edge of town is only truly cheaper if those years are worth less to you than the price difference."),
      p("If you are looking for a house: write the commute in years, not minutes, and put it next to the house price. For policymakers: cities that built rail early still have traffic, but their residents have a way out. Bandung and Medan are now slower than Jakarta, so this is no longer only the capital’s problem."),
      p("What is still uncertain: how big this cost is for motorcyclists and train passengers, whom TomTom’s data does not cover. I also do not yet know how big a house price gap would make up for it."),

      h("Method, sources and limits"),
      fn("Commute times: BPS, Greater Jakarta Commuter Survey 2023, data collected in October 2023, 19,050 households. The 38.7% and 35.5% figures as reported by Tirto; the share under 30 minutes is the remainder. About 3.6 million work commuters as reported by GoodStats. Daily cost shares as reported by Katadata."),
      fn("City traffic: TomTom Traffic Index 2025, each city’s page. Time per 10 km is the yearly average; hours lost is the time lost at rush hour on a typical commute."),
      fn("Lifetime scenario: two trips a day, 240 working days a year, 35 working years, 16 waking hours a day (5,840 waking hours a year). TomTom’s 125 hours a year over 35 years comes to about 0.75 waking years."),
      fn("Wellbeing: Kahneman, Krueger, Schkade, Schwarz and Stone, “A survey method for characterizing daily life experience: the day reconstruction method”, Science, 2004."),
      fn("Stutzer and Frey, “Stress that doesn’t pay: the commuting paradox”, Scandinavian Journal of Economics, 2008."),
      fn("The University of Indonesia stress finding as reported by Tirto."),
    ],
  },

  // ── The motorbike ─────────────────────────────────────────────────────
  {
    lang: "en",
    match: {
      titles: ["Bukan jumlah motornya, tapi cara berkendara yang membuat jalan mematikan"],
      slugs: ["more-motorbikes-more-deaths-indonesia-viet-nam-and-thailand"],
      shorts: ["The motorbike"],
    },
    title: "It is not the number of motorbikes but how people ride that makes roads deadly",
    kicker: "Data · Dec 2026",
    claim:
      "Many people think Indonesia’s roads are deadly because there are too many motorbikes. WHO data for 2021 says otherwise: Viet Nam has the most motorbikes per person and Thailand the fewest, yet Thailand’s roads are the deadliest. What decides it is how people ride and the system around them, and that can be changed with rules.",
    method:
      "Data · WHO Global Status Report on Road Safety 2023 country profiles, a WHO study of Viet Nam’s helmet law, Python",
    facts: ["Public data study", "WHO road safety data, 2021", "Correlation, not cause and effect"],
    made: [
      { label: "Role", value: "Chosen, checked and published by me; calculations, charts and first draft made with Claude" },
      {
        label: "Data",
        value:
          "WHO Global Status Report on Road Safety 2023, country profiles for Indonesia, Viet Nam, Thailand, the Philippines, Malaysia and Japan (2021 data); Passmore and colleagues, Bulletin of the World Health Organization, 2010",
      },
      { label: "Tools", value: "Python, matplotlib" },
      PUBLIC,
    ],
    blocks: [
      h("In Indonesia, a motorbike is not just a vehicle"),
      p("Picture an ordinary morning on any road in Indonesia. One motorbike carries a father, a mother, two children and a sack of rice. Next to it, a ride-hailing driver chases the first order of the day. In Indonesia, a motorbike is not just a vehicle. It is infrastructure."),
      p("In 2021 there were about 122 million registered two- and three-wheelers in Indonesia, out of 147 million vehicles of all kinds. [1] And every Lebaran holiday, the news counts the dead on the roads."),
      p("So the conclusion feels obvious: our roads are dangerous because there are too many motorbikes. I want to argue against that conclusion. My claim: the number of motorbikes is not the main thing that decides how many people die on the road. What decides it is how people ride and the system around them."),
      p("To test this, I compared Indonesia with two neighbours that also live on motorbikes, Viet Nam and Thailand. I used the Philippines as a different kind of comparison."),

      h("Viet Nam has the most motorbikes, but Thailand is the deadliest"),
      p("The next chart has two panels. Note the order of the countries in the left panel, then compare it with the order in the right panel."),
      img("/work/motorbikes/bikes-vs-deaths.png", 1900, 920,
        "Two bar charts for 2021. Registered motorbikes per 1,000 people: Viet Nam 719, Indonesia 444, Thailand 305, the Philippines 71. Road deaths per 100,000 people: Thailand 25.4, Viet Nam 17.7, Indonesia 11.3, the Philippines 9.7.",
        "In 2021 Thailand had fewer motorbikes per person than Viet Nam and Indonesia, but the highest road death rate."),
      p("Viet Nam has the most motorbikes, about 719 registered motorbikes for every 1,000 people. [2] Indonesia has 444. Thailand has 305, and the Philippines only 71."),
      p("Now look at the death rates. I used the WHO estimates, which correct for deaths that never make it into official records. Thailand, with the fewest motorbikes of the three, has the highest death rate: 25.4 per 100,000 people. Viet Nam 17.7, Indonesia 11.3, and the Philippines 9.7."),
      p("If the number of motorbikes alone decided the death rate, the order would be reversed. This data does not prove what does decide it. But it is enough to knock down the simplest story."),

      h("But the people dying on the roads are still mostly motorcyclists"),
      p("This is where the story gets more complicated. The number of motorbikes may not decide the death rate. But the people who die on the road are mostly on motorbikes."),
      p("Of the road deaths Indonesia reported in 2021, 80% were riders or passengers of two- and three-wheelers. Only 2% were inside cars. The rest were pedestrians, cyclists, other road users, or not recorded. In Thailand, the WHO records motorcycle users as 83.8% of all road deaths. [3]"),
      p("These two things do not contradict each other. A motorbike is the most vulnerable place to be when a crash happens. But how often fatal crashes happen depends on other things: speed, alcohol, helmets, road conditions, and the distance to the nearest hospital."),

      h("A fifth of Indonesia’s road deaths never make it into the official count"),
      p("The next chart is the one I think about most. It compares reported deaths with the WHO estimates. Notice how far Indonesia and Viet Nam are from 100%."),
      img("/work/motorbikes/counted-deaths.png", 1700, 960,
        "Bar chart of reported road deaths as a share of the WHO estimate, 2021: Japan 97%, Malaysia 97%, Thailand 93%, Indonesia 81%, the Philippines 79% (2020 report) and Viet Nam 33%.",
        "Indonesia’s official records hold only about four in five of the road deaths the WHO estimates, and Viet Nam’s only a third."),
      p("Indonesia reported 25,266 road deaths in 2021. The WHO estimates the real number at about 31,063. About one in five deaths is missing from the records. Viet Nam reported 5,699 deaths, while the estimate is about 17,229. Two in three deaths in Viet Nam are missing from the records."),
      p("The missing deaths are usually people who die later in hospital, at home, or far from where the police write their report. That is why official figures often look better than reality on the road. A country that improves its records can even look more dangerous for a few years."),

      h("One helmet law changed behaviour almost overnight"),
      p("If how people ride is what decides it, can rules change that? Viet Nam offers one answer. Look at the gap between the before and after bars in the next chart."),
      img("/work/motorbikes/helmet-law.png", 1600, 840,
        "Grouped bar chart of helmet use in Da Nang, Viet Nam: riders 27% before the law and 99% after; passengers 21% before and 99% after.",
        "After Viet Nam made helmets compulsory in December 2007, helmet use in Da Nang rose to 99% for riders and passengers alike."),
      p("Viet Nam made helmets compulsory on all roads in December 2007. A study published by the WHO observed riders in Da Nang before and after the law. [4] Helmet use rose from 27% to 99% for riders, and from 21% to 99% for passengers."),
      p("In the twenty hospitals studied, the risk of head injury from a road crash fell by 16%. The risk of death fell by 18%."),
      p("The authors are careful. They state that their study design cannot prove the law caused the whole drop. I will not claim more either. But this is a rare case of behaviour changing almost overnight. It changed because the rule was simple, enforced, and applied to everyone."),
      p("Viet Nam’s estimated death rate fell from 25.4 per 100,000 people in 2010 to 17.7 in 2021. [5] That drop happened in the country with the most motorbikes per person of these four."),

      h("The strongest objection: four countries are too few to prove anything"),
      p("The strongest objection to this piece is the sample size. Four countries are not a sample. Rich and poor, crowded and sparse countries differ in a hundred ways besides their motorbikes. Thailand may be deadly for reasons that have nothing to do with motorbikes."),
      p("I agree, and I will not pretend otherwise. This data cannot measure the relationship between the number of motorbikes and deaths. It also cannot show which factor matters most."),
      p("But my claim is narrower than that. I am not saying motorbikes are safe. I am saying that “too many motorbikes” is not enough to explain the differences between countries. To knock down an explanation that simple, one counterexample is enough. Viet Nam and Thailand provide it."),
      p("A second objection: maybe Viet Nam’s rate is low because many of its deaths go unrecorded. The choice of data already answers this. The comparison above uses the WHO estimates, not the reported figures, precisely to correct for that problem."),

      h("What this data cannot show"),
      b("Four countries are not a sample. Rich, poor, crowded and sparse countries differ in a hundred ways besides their motorbikes."),
      b("Registered vehicles include many that are no longer used, because few people cancel the registration of an old motorbike. The number actually in use is lower, by a gap nobody knows."),
      b("The WHO estimates come from a model. They are the best figures to compare across countries, but every figure has a range, and the gaps between countries are not exact."),
      b("I could not find a consistent yearly series of Indonesian road deaths by type of road user. So I cannot show how the motorcyclists’ share has changed over time."),
      b("The WHO profiles for Viet Nam and Thailand present who died in a way I could not read with confidence, so I did not use them."),

      h("My position: stop blaming the number of motorbikes, start working on how people ride"),
      p("“Too many motorbikes” is an easy explanation, and this data does not support it. Viet Nam rides more and dies less on its roads than Thailand. Indonesia sits between the two."),
      p("What sets them apart is how people ride and how the system around them works. To me that is good news. The number of motorbikes is hard to cut in a country that depends on them, but behaviour and systems can change."),
      p("For policymakers, there are two lessons. First, count properly: unrecorded deaths make the problem look smaller. Second, a rule that is simple, enforced and applies to everyone has been shown to change behaviour fast, as in Da Nang."),
      q("Helmets are a habit Indonesia mostly has already. The next habits are harder: speed, riding home tired, and small children sitting at the front with no helmet at all."),
      p("What is still uncertain: which factor matters most, whether speed, alcohol, roads, or distance to a hospital. Data from four countries cannot separate them."),

      h("Method, sources and limits"),
      fn("All country figures: WHO Global Status Report on Road Safety 2023, country profiles, 2021 data. Estimated deaths and rates per 100,000 people; reported deaths (the Philippines’ reported figure is for 2020); registered vehicles and two- and three-wheelers; Indonesia’s reported deaths by type of road user."),
      fn("Motorbikes per 1,000 people use the population printed in each profile: Indonesia 273.8 million, Viet Nam 97.5 million, Thailand 71.6 million, the Philippines 113.9 million."),
      fn("Motorcycle users’ share of deaths in Thailand: the WHO road safety page for Thailand, 83.8%."),
      fn("Helmet law: Passmore and colleagues, “Impact of mandatory motorcycle helmet wearing legislation on head injuries in Viet Nam”, Bulletin of the World Health Organization 88(10), 2010. Observations in Da Nang and twenty hospitals, not national figures."),
      fn("Viet Nam’s 25.4 in 2010 from the WHO as quoted by the Viet Nam News Agency."),
    ],
  },

  // ── Korea's birth rate ────────────────────────────────────────────────
  {
    lang: "en",
    match: {
      titles: ["Bayi Korea yang hilang: masalahnya ada di pernikahan, bukan jam kerja"],
      slugs: ["korea-s-missing-babies-shorter-hours-later-weddings"],
      shorts: ["Korea’s missing babies"],
    },
    title: "Korea’s missing babies: the problem is marriage, not working hours",
    kicker: "Data · Dec 2026",
    claim:
      "Most people blame long working hours and house prices for South Korea’s birth rate, the lowest in the world. The data tells a different story: working hours fell by about a third while births kept falling, and almost every Korean baby is born to a married couple. The key is marriage, and when marriages jumped in 2024, births rose for the first time in nine years.",
    method:
      "Data · Statistics Korea, Penn World Table 10.0, OECD Family Database, a Bank of Korea model, Python",
    facts: ["Public data study", "Statistics Korea, PWT, OECD, Bank of Korea", "Trends, not one cause"],
    made: [
      { label: "Role", value: "Chosen, checked and published by me; calculations, charts and first draft made with Claude" },
      {
        label: "Data",
        value:
          "Statistics Korea, via the index.go.kr indicators and reporting by the Korea Herald and Korea Times; hours per worker from Penn World Table 10.0; births outside marriage from the OECD Family Database, via Our World in Data; Bank of Korea report on very low fertility (2023), as reported by Asia Economy",
      },
      { label: "Tools", value: "Python, pandas, matplotlib" },
      PUBLIC,
    ],
    blocks: [
      h("A hundred adults, thirty-six children, thirteen grandchildren"),
      p("Picture a hundred adults in Seoul. If they had children at South Korea’s 2023 rate, they would have about 36 children between them. Those 36 children would then have about 13 children. [1] In two generations, a hundred people shrink to thirteen."),
      p("In 1970, a South Korean woman had 4.53 children on average. In 2023 the figure was 0.72. [2] This measure is called the total fertility rate (TFR), and 0.72 is the lowest in the world. Look at the dotted line in the next chart, the 2.1-child mark."),
      img("/work/korea-births/tfr.png", 1700, 960,
        "Line chart of South Korea’s total fertility rate: 4.53 in 1970, 2.06 in 1983, 1.48 in 2000, 1.23 in 2010, 1.24 in 2015, 0.72 in 2023, 0.75 in 2024 and 0.80 in 2025. A dotted line marks the replacement level of 2.1.",
        "South Korea’s birth rate fell below the replacement level of 2.1 in the early 1980s and only began to rise slightly after 2023."),
      p("The 2.1 mark is the level that keeps a population stable without migration. South Korea fell below it in the early 1980s. Since then the rate has fallen almost without a break for four decades."),
      p("Anyone who has watched a Korean drama knows the backdrop. Brutal working hours, unaffordable apartments, careers that cannot be paused for children. That explanation is satisfying. But I think it points to the wrong place."),
      p("My claim: births in Korea fell mainly through marriage. Work pressure and the cost of living do not directly stop people having babies. They make marriage feel out of reach, and in Korea marriage almost always comes first. This matters to us, because many countries around Indonesia, and perhaps Indonesia itself one day, are heading the same way."),

      h("The first suspect, working hours, has an alibi"),
      p("Start with the most popular suspect. The next chart has two panels: working hours at the top and births at the bottom. Notice which way the two lines go."),
      img("/work/korea-births/hours-and-births.png", 1700, 1200,
        "Two panels since 1970. Top: hours worked per worker per year fall from 2,919 in 1970 to 1,980 in 2019. Bottom: the total fertility rate falls from 4.53 in 1970 to 0.72 in 2023.",
        "Koreans work about a third less than in 1970, yet births kept falling throughout."),
      p("Koreans do work long hours. But they work far less than they used to. In 1970, the average Korean worker worked about 2,919 hours a year. [3] In 2019 the figure was 1,980, down about a third. Over that time, births kept falling."),
      p("This does not prove working hours do not matter. Korea still works longer than Japan (1,691 hours) and much longer than Germany (1,386 hours). The hours that matter most to young parents may be the evenings and the after-work drinking, which an average does not show."),
      p("But it does mean “they work too much” cannot be the whole story. If it were, the past fifty years should have moved the other way."),

      h("The clue that changes the picture: in Korea, babies almost always come after marriage"),
      p("The next chart compares the share of babies born outside marriage in several countries. Look at the two bars at the bottom, Japan and South Korea."),
      img("/work/korea-births/outside-marriage.png", 1700, 960,
        "Bar chart of the share of births outside marriage around 2014: Chile 71.1%, France 56.7%, Sweden 54.6%, the United Kingdom 47.6%, the United States 40.2%, Germany 35.0%, Italy 28.8%, Japan 2.3% and South Korea 1.9%.",
        "In many rich countries a third to a half of babies are born outside marriage, while in South Korea the share was only 1.9% in 2014."),
      p("In most rich countries, a third to a half of babies are born to unmarried parents. In Korea the share was 1.9% in 2014 [4] and still only 5.8% in 2024. [5] About 94% of Korean babies are born to married couples, on average two and a half years after the wedding."),
      p("So in Korea, fewer marriages means fewer babies, almost one for one. And marriage has collapsed. The number fell from about 400,000 in 1996 to about 193,000 in 2021 and about 192,000 in 2022. That 2022 figure was the lowest since records began in 1970."),
      p("People are also marrying later. In 2023, the average age at first marriage was 34.0 for men and 31.5 for women. That leaves less time for a second child."),
      p("This finding changes how to see working hours and housing. The pressures of life do not need to stop people having babies directly. It is enough that they make marriage feel out of reach, along with the apartment, the savings and the family expectations that come with it."),

      h("When marriages come back, babies come back"),
      p("If this marriage story is right, it makes one prediction that can be tested. A rise in marriages should be followed by a rise in births a year or two later. Then something moved."),
      p("Marriages rose to 222,422 in 2024, up 14.9%. That was the biggest jump since 1970. Korean officials put it down partly to weddings delayed by the pandemic, and partly to new incentives for couples."),
      p("Births followed. The number of births rose 3.6% in 2024, the first rise in nine years. In 2025 births rose again, by 6.7% to about 254,300. The total fertility rate moved from 0.72 to 0.75, then to 0.80."),
      p("Two years are not yet a trend, and 0.80 is still far below any other country. But the order of events, marriage first and then babies a year or two later, is exactly what the marriage story predicts."),

      h("The third suspect, house prices, barely matters in the central bank’s model"),
      p("What about housing? The Bank of Korea, South Korea’s central bank, built a model of this. Look at the top and bottom bars in the next chart."),
      img("/work/korea-births/bok-levers.png", 1700, 1000,
        "Horizontal bar chart of the modelled rise in the total fertility rate if Korea reached the OECD average on one factor: lower urban density +0.41, more births outside marriage +0.16, more young people in work +0.12, longer parental leave that is actually taken +0.10, higher family spending +0.06, and house prices back at 2015 levels +0.002.",
        "In the Bank of Korea’s model, bringing urban density down to the OECD average raises the birth rate by 0.41, while returning house prices to 2015 levels raises it by only 0.002."),
      p("In December 2023, the Bank of Korea modelled what would happen if Korea moved to the OECD average on several things, one at a time. [6] The biggest lever was not housing. The biggest lever was density."),
      p("So many young Koreans live in and around Seoul, competing for the same jobs, schools and apartments. According to the model, bringing urban concentration down to the OECD average alone would add about 0.41 to the birth rate."),
      p("More births outside marriage would add 0.16. More young people in work would add 0.12. Parental leave that is actually taken would add 0.10. Combined, the bank estimated a rise of up to 0.85."),
      p("House prices back at 2015 levels would add almost nothing: 0.002. That does not mean housing does not matter. It means that in the bank’s model, the problem is not the price tag but the whole competition around Seoul, and house prices are only one part of it."),
      p("The same report cites a Gallup survey. Young adults under high competitive pressure wanted fewer children (0.73) than those under less pressure (0.87)."),

      h("The strongest objection: marriage is just the channel, the real cause is still money and work"),
      p("The strongest objection to my claim goes like this. Marriage is not the cause. It is just the channel. People put off marriage because of work, competition and the cost of living, so the real cause is still there."),
      p("I agree with most of this objection. My data cannot separate whether people do not marry because of economic pressure, because of changes in women’s education and work, or because of something else. All of these moved together over fifty years."),
      p("But the channel still matters, because it decides where policy works. Support given only after a baby is born misses the step before it, which is marriage. The 2024 jump shows that when marriages rise, births rise too."),
      p("There is also an objection I cannot answer yet. Part of the 2024 jump in marriages came from weddings delayed by the pandemic. If so, the rise may be temporary. I will only be convinced after a few more years."),

      h("What this data cannot show"),
      b("Every chart here is a trend or a comparison, not cause and effect. Working hours, housing, marriage and births moved together for fifty years, along with education, women’s work, city life and much else."),
      b("The Bank of Korea figures are model estimates, not observed effects. I read them through news reports because I could not open the report itself."),
      b("I could not get a long series of Korean house prices from a source I could open. So housing only appears here through the central bank’s model."),
      b("The hours series is an average over all workers. It cannot show the hours of the young couples who matter most here."),

      h("My position: the question is not why no babies, but why marriage feels like it needs everything ready"),
      p("Korea’s birth rate is usually told as a story about work. The numbers tell a story about marriage. In Korea, babies almost always come after the wedding. So whatever makes marriage feel like an unreachable finish line shows up in the maternity ward a year or two later."),
      p("In my view, policymakers should look at what makes young couples put off marriage, not only at what makes them put off children. The Bank of Korea’s model points to the competition around one big city, not to house prices alone."),
      p("This is also worth keeping in mind in Indonesia, where the share of young people who are not yet married is rising fast."),
      q("The question is not only “why are they not having babies?” It is “why does starting a family feel like it has to wait until everything is ready?”"),
      p("What is still uncertain: whether the rises of 2024 and 2025 will last once the pandemic effect has passed. I also cannot yet separate how much of the decision to put off marriage comes from economics and how much from cultural change."),

      h("Method, sources and limits"),
      fn("The 36 children and 13 grandchildren are simple arithmetic at a fixed 0.72: 100 adults form 50 couples and 36 children; those 36 children form 18 couples and about 13 children."),
      fn("Fertility: Statistics Korea. The figures 4.53 (1970), 2.06 (1983), 1.48 (2000) and 1.23 (2010) from index.go.kr; 1.24 (2015), 0.72 (2023), 0.75 (2024) and 0.80 (2025) as reported by the Korea Herald and Korea Times."),
      fn("Working hours: Penn World Table 10.0, average annual hours per person employed, via Our World in Data; the series ends in 2019. Japan’s 1,691 and Germany’s 1,386 are 2019 figures from the same table."),
      fn("Births outside marriage: OECD Family Database via Our World in Data, the latest year for each country between 2012 and 2014."),
      fn("Births, marriages and ages: Statistics Korea as reported by the Korea Herald and Korea Times. Births up 3.6% in 2024 and 6.7% in 2025 (about 254,300); marriages about 192,000 in 2022, the lowest since 1970 (Korea Herald, 16 March 2023), and 222,422 in 2024; 5.8% of 2024 births outside marriage; average age of mothers 33.7 (2024); age at first marriage 34.0 and 31.5 (2023)."),
      fn("Bank of Korea: December 2023 report on the causes of very low fertility, as reported by Asia Economy. Each figure is the modelled change in the total fertility rate if that one factor moved to the OECD average, with house prices returned to 2015 levels."),
    ],
  },
];
