import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np, statsmodels.api as sm
F='zona-biru'; D='data/old/'
le=pd.read_csv(D+'life_expectancy.csv'); le=le[le.Code.notna()&(le.Code.str.len()==3)]
g=pd.read_csv('data/oly/gdp.csv').rename(columns={'Country Code':'Code','Value':'gdp'})
p=pd.read_csv('data/oly/population.csv').rename(columns={'Country Code':'Code','Value':'pop'})
NM={'JPN':'Jepang','ITA':'Italia','GRC':'Yunani','CRI':'Kosta Rika','USA':'Amerika Serikat','IDN':'Indonesia','ESP':'Spanyol','KOR':'Korea Selatan','CHL':'Chili','SGP':'Singapura','THA':'Thailand','CHN':'Tiongkok','IND':'India','FRA':'Prancis','GBR':'Inggris','BRA':'Brasil'}
BZ=['JPN','ITA','GRC','CRI']; NB=['ESP','KOR','CHL']
# 1 scatter LE vs income 2019
y=2019
m=le[le.Year==y].merge(g[g.Year==y][['Code','gdp']],on='Code').merge(p[p.Year==y][['Code','pop']],on='Code')
m['gdppc']=m.gdp/m['pop']; m=m[m['pop']>1e6].copy()
r=sm.OLS(m.LifeExpectancy,sm.add_constant(np.log(m.gdppc))).fit(); m['res']=r.resid
print('R2',round(r.rsquared,2),len(m)); print(m[m.Code.isin(BZ+NB+['USA','IDN'])][['Code','LifeExpectancy','gdppc','res']].round(1))
m=m.sort_values('res',ascending=False).reset_index(drop=True); m['rk']=m.index+1
print(m[m.Code.isin(BZ+NB+['USA','IDN'])][['Code','rk','res']])
print('countries above Japan', (m.res>m[m.Code=='JPN'].res.iloc[0]).sum())
sel=m[m.Code.isin(BZ+NB+['USA','IDN'])].sort_values('res')
fig,ax=new(8.6,4.8)
cols=[BLUE if c in BZ else (ORANGE if c in NB else MUTE) for c in sel.Code]
ax.barh([NM[c] for c in sel.Code],sel.res,color=cols,height=.6)
for k,(c,v,rk) in enumerate(zip(sel.Code,sel.res,sel.rk)):
    ax.text(v+(.12 if v>=0 else -.12),k,f"{v:+.1f} tahun · peringkat {rk}".replace('.',',',1) if False else (f"{v:+.1f}".replace('.',',')+f" tahun, peringkat {rk}"),va='center',ha='left' if v>=0 else 'right',fontsize=8.5,color=INK)
ax.axvline(0,color=SUB,lw=1); ax.set_xlim(-10,6.8); ax.grid(axis='y',visible=False)
ax.set_xlabel('Tahun di atas atau di bawah harapan hidup yang diperkirakan dari pendapatan')
ax.set_title('Zona biru tidak membuat negaranya istimewa')
subtitle(ax,'Biru: negara dengan zona biru. Oranye: tanpa zona biru. Peringkat dari 155 negara, 2019.')
save(fig,F,'pendapatan',"Sumber: Our World in Data (harapan hidup, UN WPP) lewat TidyTuesday; PDB dan penduduk Bank Dunia. Hitungan sendiri.")
# 2 life expectancy over time
fig,ax=new(9,4.8)
for c in BZ+NB:
    s=le[le.Code==c].set_index('Year').LifeExpectancy.sort_index(); s=s[s.index>=1960]
    col=BLUE if c in BZ else ORANGE
    ax.plot(s.index,s,color=col,lw=2.4 if c in ['JPN','KOR'] else 1.4,alpha=1 if c in ['JPN','KOR'] else .45)
    if c in ['JPN','KOR','CRI','CHL']: ax.text(2022,s.iloc[-1]+{'JPN':.9,'KOR':-.6,'CRI':-1.0,'CHL':.8}[c],NM[c],fontsize=8.5,color=col,va='center')
k=le[le.Code=='KOR'].set_index('Year').LifeExpectancy
ax.annotate(f'Korea Selatan: {k[1960]:.0f} tahun (1960)'.replace('.',','),(1960,k[1960]),xytext=(14,-4),textcoords='offset points',fontsize=8.5,color=ORANGE)
ax.set_xlim(1960,2032); ax.set_ylabel('Harapan hidup saat lahir (tahun)'); ax.grid(axis='x',visible=False)
ax.set_title('Korea Selatan menyusul Jepang tanpa label zona biru')
subtitle(ax,'Harapan hidup 1960–2021. Biru: negara dengan zona biru. Oranye: tanpa zona biru.')
save(fig,F,'menyusul',"Sumber: Our World in Data (UN World Population Prospects) lewat TidyTuesday, Desember 2023.")
print(le[le.Code.isin(BZ+NB)&le.Year.isin([1960,2019,2021])].pivot(index='Code',columns='Year',values='LifeExpectancy').round(1))
# 3 verified oldest per 10 million
o=pd.read_csv(D+'centenarians.csv')
o['cc']=o.place_of_death_or_residence.str.replace(r' \(.*\)','',regex=True)
cnt=o.cc.value_counts()
iso={'United States':'USA','Japan':'JPN','France':'FRA','Italy':'ITA','Spain':'ESP','United Kingdom':'GBR','Brazil':'BRA','Greece':'GRC','Costa Rica':'CRI','Indonesia':'IDN','China':'CHN'}
rows=[]
for n,c in iso.items():
    pop=p[(p.Code==c)&(p.Year==2000)]['pop'].iloc[0]
    rows.append((c,int(cnt.get(n,0)),cnt.get(n,0)/pop*1e7))
t=pd.DataFrame(rows,columns=['c','n','per']).sort_values('per'); print(t.round(2))
fig,ax=new(8.6,4.8)
cols=[BLUE if c in BZ else MUTE for c in t.c]
ax.barh([NM[c] for c in t.c],t.per,color=cols,height=.6)
for k,(c,n,v) in enumerate(t.itertuples(index=False)):
    ax.text(v+.05,k,f'{n} orang' if n else '0 orang',va='center',fontsize=8.5,color=INK if c in BZ else SUB)
ax.set_xlabel('Orang di daftar 200 tertua terverifikasi, per 10 juta penduduk (2000)'); ax.grid(axis='y',visible=False)
ax.set_title('Dua negara zona biru tidak masuk daftar manusia tertua')
subtitle(ax,'200 orang tertua yang umurnya dicek dokumen. Biru: negara dengan zona biru.')
from matplotlib.ticker import FuncFormatter
ax.xaxis.set_major_formatter(FuncFormatter(lambda v,_:f'{v:.1f}'.replace('.',',')))
save(fig,F,'daftar-tertua',"Sumber: Wikipedia, List of the verified oldest people, lewat TidyTuesday Mei 2023; penduduk Bank Dunia. Hitungan sendiri.")
