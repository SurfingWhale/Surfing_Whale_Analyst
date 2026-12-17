import sys, pandas as pd
D=sys.argv[1]
peers=['Indonesia','Vietnam','Thailand','Malaysia','Philippines']
e=pd.read_csv(f'{D}/owid-energy-data.csv')
cols=['coal_share_elec','gas_share_elec','oil_share_elec','hydro_share_elec','renewables_share_elec','electricity_generation','per_capita_electricity']
print("== ENERGY shares 2000 / 2015 / 2024")
for c in peers:
    s=e[(e.country==c)&(e.year.isin([2000,2015,2024]))][['year']+cols]
    print(c); print(s.round(1).to_string(index=False))
i=e[e.country=='Indonesia'].set_index('year')
src=['coal_electricity','gas_electricity','oil_electricity','hydro_electricity','solar_electricity','wind_electricity','biofuel_electricity','other_renewable_exc_biofuel_electricity','nuclear_electricity']
print("== IDN TWh by source 2000, 2015, 2024")
print(i.loc[[2000,2015,2024],src+['electricity_generation']].round(1).T)
for a,b in [(2000,2024),(2015,2024)]:
    d=(i.loc[b,src]-i.loc[a,src]); tot=i.loc[b,'electricity_generation']-i.loc[a,'electricity_generation']
    print(f"increase {a}-{b}: total {tot:.1f} TWh; sum src {d.sum():.1f}"); print((d/tot*100).round(1))
print("== peer coal share change 2015->2024")
for c in peers:
    x=e[e.country==c].set_index('year')
    print(c, x.loc[2015,'coal_share_elec'].round(1), x.loc[2024,'coal_share_elec'].round(1), 'ren', x.loc[2015,'renewables_share_elec'].round(1), x.loc[2024,'renewables_share_elec'].round(1), 'solar+wind 2024', (x.loc[2024,'solar_share_elec']+x.loc[2024,'wind_share_elec']).round(1))
