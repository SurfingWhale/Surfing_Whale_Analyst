"""Data for the interactive reading charts. Usage: python3 -I reading_data.py DLDIR
DLDIR holds cpi.csv (datasets/cpi), energy.csv (owid/energy-data), race_info.csv (data4marathons)."""
import csv, json, sys, os
d = sys.argv[1]
out = {}
# Electricity, Indonesia
rows = [r for r in csv.DictReader(open(os.path.join(d, "energy.csv"))) if r["iso_code"] == "IDN" and 2000 <= int(r["year"]) <= 2024]
f = lambda r, k: float(r[k]) if r[k] else 0.0
elec = []
for r in rows:
    coal, gas, oil, hydro = f(r,"coal_electricity"), f(r,"gas_electricity"), f(r,"oil_electricity"), f(r,"hydro_electricity")
    sw = f(r,"solar_electricity") + f(r,"wind_electricity")
    other = f(r,"other_renewable_electricity")  # includes bioenergy and geothermal
    total = f(r,"electricity_generation")
    elec.append([int(r["year"]), round(coal,2), round(gas,2), round(oil,2), round(hydro,2), round(other,2), round(sw,2), round(total,2), round(100*coal/total,1)])
out["electricity"] = elec
# CPI
cpi = {int(r["Year"]): float(r["CPI"]) for r in csv.DictReader(open(os.path.join(d, "cpi.csv"))) if r["Country Code"] == "IDN"}
base = cpi[2000]
out["rupiah"] = [[y, round(1_000_000 * base / cpi[y])] for y in range(2000, max(cpi)+1) if y in cpi]
# Marathon NYC
nyc = []
for r in csv.DictReader(open(os.path.join(d, "race_info.csv"))):
    if r["marathon"].replace("\n"," ").strip().startswith("New York City") and r["finishers"]:
        nyc.append([int(r["year"]), int(float(r["finishers"])), round(float(r["mean_time"]),1)])
out["marathon"] = sorted(nyc)
print(json.dumps(out))
