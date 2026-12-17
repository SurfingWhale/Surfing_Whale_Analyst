import sys, pandas as pd, numpy as np
D=sys.argv[1]
peers=['Indonesia','Vietnam','Thailand','Malaysia','Philippines']
c=pd.read_csv(f'{D}/cpi.csv')
print(c.Country[c.Country.str.contains('Viet|Philip|Malay|Thai|Indon')].unique())
c=c.replace({'Viet Nam':'Vietnam'})
for k in peers:
    s=c[c.Country==k].set_index('Year').CPI
    if len(s)==0: print(k,'missing'); continue
    print(k, 'years',s.index.min(),s.index.max(), 'kept from 2000:', round(1e6*s[2000]/s[2025]), 'from 2010:', round(1e6*s[2010]/s[2025]),
      'avg infl 2000-25 %.2f'%((s[2025]/s[2000])**(1/25)*100-100), 'avg 2015-25 %.2f'%((s[2025]/s[2015])**(1/10)*100-100), 'x prices 2000-25 %.2f'%(s[2025]/s[2000]))
s=c[c.Country=='Indonesia'].set_index('Year').CPI
yoy=(s/s.shift()-1)*100
print(yoy.loc[1995:2025].round(1).to_string())
co=pd.read_csv(f'{D}/owid-co2-data.csv')
print([x for x in co.columns if 'gdp' in x])
for k in peers:
    x=co[co.country==k].set_index('year')
    print(k, x.loc[[1990,2000,2010,2022],['co2','co2_per_gdp','co2_per_capita','gdp','population']].round(3).to_string())
x=co[co.country=='Indonesia'].set_index('year')
for a,b in [(1990,2022),(2000,2022),(2010,2022)]:
    print(a,b,'co2 x%.2f gdp x%.2f intensity x%.2f'%(x.co2[b]/x.co2[a], x.gdp[b]/x.gdp[a], x.co2_per_gdp[b]/x.co2_per_gdp[a]))
print(x.loc[2015:2025,['co2','coal_co2','co2_per_capita','land_use_change_co2','co2_including_luc']].round(1))
