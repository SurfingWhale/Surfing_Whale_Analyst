import pandas as pd, numpy as np, pycountry, statsmodels.api as sm
D='data/oly/'
m=pd.read_csv(D+'paris2024.csv')
fix={'Great Britain':'GBR','South Korea':'KOR','North Korea':'PRK','Iran':'IRN','Czech Republic':'CZE','Chinese Taipei':None,'Hong Kong':'HKG','Turkey':'TUR','Kosovo':'XKX','Moldova':'MDA','Ivory Coast':'CIV','Cape Verde':'CPV','Russia':'RUS','Saint Lucia':'LCA','Puerto Rico':'PRI'}
def iso(n):
    if n in fix: return fix[n]
    try: return pycountry.countries.lookup(n).alpha_3
    except LookupError: return None
m['iso']=m.NOC.map(iso)
print('unmapped',m[m.iso.isna()].NOC.tolist())
g=pd.read_csv(D+'gdp.csv');p=pd.read_csv(D+'population.csv')
g=g[g.Year==2023].set_index('Country Code').Value; p=p[p.Year==2023].set_index('Country Code').Value
codes={c.alpha_3 for c in pycountry.countries}|{'XKX'}
df=pd.DataFrame({'gdp':g,'pop':p}).dropna()
df=df[df.index.isin(codes)]
df=df.join(m.set_index('iso')[['NOC','gold','silver','bronze','total']],how='left').fillna({'gold':0,'silver':0,'bronze':0,'total':0})
df=df[df['pop']>100000]
print('countries',len(df),'medal winners',(df.total>0).sum(),'medals',df.total.sum())
df['lg']=np.log(df.gdp); df['lp']=np.log(df['pop'])
# medal share model: total medals, poisson with log gdp
X=sm.add_constant(df[['lg']]); mod=sm.GLM(df.total,X,family=sm.families.Poisson()).fit()
X2=sm.add_constant(df[['lg','lp']]); mod2=sm.GLM(df.total,X2,family=sm.families.Poisson()).fit()
print(mod.params, mod2.params)
df['pred']=mod.predict(X)
# pseudo r2
for mm,name in [(mod,'gdp'),(mod2,'gdp+pop')]:
    print(name,'pseudoR2',1-mm.deviance/mm.null_deviance)
print('corr log pop vs total', np.corrcoef(df.lp,df.total)[0,1], 'log gdp', np.corrcoef(df.lg,df.total)[0,1])
from scipy.stats import spearmanr
print('spearman pop',spearmanr(df['pop'],df.total)[0],'gdp',spearmanr(df.gdp,df.total)[0])
df['ratio']=df.total/df.pred
big=df[df['pop']>50e6].sort_values('ratio')
print(big[['NOC','pop','gdp','total','pred','ratio']].assign(pop=lambda x:x['pop']/1e6,gdp=lambda x:x.gdp/1e9).round(2).to_string())
print(df.sort_values('ratio',ascending=False).head(15)[['NOC','total','pred','ratio']].round(2))
df.to_csv(D+'model.csv')
