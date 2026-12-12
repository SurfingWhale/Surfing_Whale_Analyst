# All inputs for the third-place study, with their source. Nothing here is estimated
# unless the comment says MODEL.
# BLS Business Employment Dynamics, Table 7, survival since birth (%), US.
FOOD = {  # NAICS 72 accommodation and food services
 1994:[100,79.9,68.2,61.0,54.4,49.4,45.3,42.0,38.8,36.8,34.6,33.0,31.6,29.9,28.5,27.1,26.2,25.3,24.4,23.7,22.9,22.1,21.3,20.7,20.1,19.3,18.4,17.3,16.8,16.1,15.3,14.7,14.1],
 2004:[100,80.5,69.6,61.7,55.8,50.8,47.1,44.2,41.6,39.4,37.4,35.6,34.0,32.6,30.9,29.4,27.7,26.0,25.3,23.9,22.6,21.7,20.8],
 2014:[100,87.0,77.9,71.2,64.9,59.2,53.7,49.8,47.6,44.3,41.3,38.6,36.3],
 2019:[100,82.6,73.4,69.5,63.1,57.4,52.9,48.9],
}
ALLPRIV = {
 1994:[100,79.6,68.1,60.6,54.3,49.6,45.2,41.5,38.3,35.7,33.6,31.8,30.4,28.7,27.2,25.5,24.1,23.0,22.0,21.2,20.3,19.5,18.8,18.0,17.2,16.6,15.8,15.0,14.4,13.7,13.1,12.6,12.0],
 2014:[100,79.7,69.3,61.8,55.8,50.8,46.5,43.2,40.7,37.7,34.9,32.6,30.4],
}
# Fore Kopi Indonesia, abridged prospectus (March 2025), billions of rupiah.
FORE = {
 'FY2021':dict(outlets=96, sales=107.367, cogs=46.294, op=-33.320, net=-33.808, lease=14.489),
 'FY2022':dict(outlets=122,sales=286.715, cogs=118.126,op=-25.719, net=-59.931, lease=25.579),
 'FY2023':dict(outlets=172,sales=482.071, cogs=179.892,op=0.067,   net=1.155,   lease=63.381),
 '9M 2024':dict(outlets=217,sales=727.371,cogs=280.819,op=48.125,  net=42.348,  lease=72.126),
}
FORE_9M25 = dict(sales=1040.0, net=60.10)   # Bisnis.com, 4 Dec 2025 / 25 Feb 2026
FORE_CAPEX = 2000  # million rupiah per outlet, Fore director, Bisnis.com 25 Feb 2026
# BPS Statistik Penyediaan Makanan dan Minuman 2023: national.
BPS_2023 = dict(n=4.85e6, sales_T=998.37, spend_T=601.21, workers=9.80e6, n2016=4.01e6)
BPS_2024_N = 5.28e6
# Top-10 provinces by number of F&B businesses, 2023 (BPS via Databoks).
TOP10 = [('West Java',1.23e6),('East Java',791597),('Central Java',701474),('Jakarta',351696),
 ('North Sumatra',236703),('Banten',225153),('Riau',103856),('South Sulawesi',95046),
 ('West Sumatra',89283),('Lampung',86286)]
# Mid-2025 population, BPS (as listed on Wikipedia, Provinces of Indonesia).
POP = {'Aceh':5626000,'North Sumatra':15785800,'West Sumatra':5914300,'Riau':6811200,'Jambi':3768500,
 'South Sumatra':8928500,'Bengkulu':2138000,'Lampung':9522900,'Bangka Belitung':1550800,'Riau Islands':2213500,
 'Jakarta':10678000,'West Java':50759000,'Central Java':38233900,'Yogyakarta':3781500,'East Java':42089300,
 'Banten':12537400,'Bali':4461300,'West Nusa Tenggara':5731100,'East Nusa Tenggara':5742600,
 'West Kalimantan':5766000,'Central Kalimantan':2845000,'South Kalimantan':4323300,'East Kalimantan':4267600,
 'North Kalimantan':749400,'North Sulawesi':2721400,'Central Sulawesi':3156100,'South Sulawesi':9563100,
 'Southeast Sulawesi':2836700,'Gorontalo':1242200,'West Sulawesi':1525300,'Maluku':1970600,'North Maluku':1373800,
 'Papua':1073600,'West Papua':587600,'South Papua':549700,'Central Papua':1492300,'Highland Papua':1484900,
 'Southwest Papua':636400}
# Food and beverage GRDP at current prices, 2025, billions of rupiah (BPS via Databoks).
GRDP = [('East Java',190840),('Jakarta',178220),('West Java',88420),('Central Java',64410),('Bali',31580),
 ('North Sumatra',24960),('Banten',22190),('Yogyakarta',19000),('South Sumatra',13300),
 ('East Kalimantan',9839.71),('West Kalimantan',5277.91),('Highland Papua',60.58)]
GRDP_NATIONAL_AVG = 18620  # per province, 2025, billions (Databoks)
