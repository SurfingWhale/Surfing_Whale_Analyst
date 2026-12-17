import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
F='kota-hijau'
SRC='Sumber: UN-Habitat Urban Indicators Database (citra satelit Landsat dan Sentinel) lewat TidyTuesday, 22 September 2026. Hitungan sendiri.'
u=pd.read_csv('data/green/urban.csv'); S='averageShareOfGreenAreaInCityUrbanAreaPct'; C='greenAreaPerCapitaM2'
i=u[u.countryOrTerritoryName=='Indonesia']; p=i.pivot_table(index='cityName',columns='year',values=S)
def fm(v): return f'{v:.0f}'
# 1 dumbbell 1990 vs 2020
p=p.assign(chg=p[2020]-p[1990]).sort_values('chg',ascending=False)
fig,ax=new(9.4,5.6)
for k,(n,r) in enumerate(p.iterrows()):
    a,b=r[1990],r[2020]; col=ORANGE if b<a else AQUA
    ax.plot([a,b],[k,k],color=col,lw=2.6,alpha=.55); ax.scatter([a],[k],color=MUTE,s=46,zorder=3); ax.scatter([b],[k],color=col,s=56,zorder=3)
    ax.text(max(a,b)+1.2,k,f'{fm(a)}% → {fm(b)}%',va='center',fontsize=8.5,color=INK)
ax.set_yticks(range(len(p))); ax.set_yticklabels(p.index,fontsize=9.5); ax.grid(axis='y',visible=False)
ax.set_xlim(0,66); ax.set_xticks(range(0,61,10)); ax.set_xticklabels([f'{v}%' for v in range(0,61,10)])
ax.scatter([],[],color=MUTE,s=46,label='1990'); ax.scatter([],[],color=ORANGE,s=56,label='2020'); ax.legend(loc='lower right',fontsize=9)
ax.set_title('Lima belas kota, lima belas kehilangan'); subtitle(ax,'Porsi lahan kota yang tertutup tumbuhan, 1990 dan 2020.')
save(fig,F,'lima-belas-kota',SRC)
print(p.round(1))
# 2 small multiples
order=p.sort_values(1990,ascending=False).index
fig,axs=plt.subplots(3,5,figsize=(11,5.6),sharex=True,sharey=True)
yrs=[1990,2000,2010,2020,2025]
for ax,n in zip(axs.flat,order):
    r=p.loc[n,yrs]; ok=r.notna()
    ax.fill_between(np.array(yrs)[ok],r[ok].values,color=AQUA,alpha=.18,lw=0); ax.plot(np.array(yrs)[ok],r[ok].values,color='#00866b',lw=2)
    ax.set_title(n,fontsize=9.5,pad=4,loc='left')
    ax.text(1992,r[1990]+3,fm(r[1990]),fontsize=7.5,color=SUB); last=r[ok].index[-1]; ax.text(last,r[last]+3,fm(r[last]),fontsize=7.5,color='#00866b',ha='right',fontweight='bold')
    ax.set_ylim(0,62); ax.set_yticks([0,25,50]); ax.set_xticks([1990,2020]); ax.tick_params(labelsize=8)
fig.text(.06,.955,'Ada yang turun pelan, ada yang jatuh dalam satu dekade',fontsize=14,fontweight='bold')
fig.text(.06,.915,'Porsi hijau (%) per kota, 1990–2025. Data 2025 hanya tersedia untuk lima kota.',fontsize=10,color=SUB)
fig.text(.01,.01,SRC,fontsize=8.5,color=SUB)
fig.subplots_adjust(top=.83,bottom=.1,left=.06,right=.98,hspace=.42,wspace=.12); fig.savefig(f'{REPO}/{F}/per-kota.png',dpi=200); plt.close(fig); print('per-kota 2200x1120')
# 3 strip of change by region, all cities
w=u.pivot_table(index=['countryOrTerritoryName','cityName','sdgRegion'],columns='year',values=S).dropna(subset=[1990,2020]).reset_index(); w['chg']=w[2020]-w[1990]
RN={'Northern America and Europe':'Amerika Utara dan Eropa','Western Asia and Northern Africa':'Asia Barat dan Afrika Utara','Australia and New Zealand':'Australia dan Selandia Baru','Central Asia and Southern Asia':'Asia Tengah dan Selatan','Sub-Saharan Africa':'Afrika Sub-Sahara','Latin America and the Caribbean':'Amerika Latin dan Karibia','Eastern Asia and South-eastern Asia':'Asia Timur dan Tenggara'}
w=w[w.sdgRegion.isin(RN)]; w['reg']=w.sdgRegion.map(RN)
ordr=w.groupby('reg').chg.median().sort_values(ascending=False).index
fig,ax=new(9.6,5.2); rng=np.random.default_rng(3)
for k,rg in enumerate(ordr):
    v=w[(w.reg==rg)&(w.countryOrTerritoryName!='Indonesia')]; ax.scatter(v.chg.clip(-45,25),k+rng.uniform(-.25,.25,len(v)),s=9,color=MUTE,alpha=.55,lw=0)
    iv=w[(w.reg==rg)&(w.countryOrTerritoryName=='Indonesia')]
    if len(iv): ax.scatter(iv.chg,k+rng.uniform(-.2,.2,len(iv)),s=34,color=ORANGE,zorder=3,label='Kota Indonesia')
    md=w[w.reg==rg].chg.median(); ax.plot([md,md],[k-.35,k+.35],color=INK,lw=1.8)
    ax.text(27,k,f'{md:+.1f}'.replace('.',',').replace('-','−'),va='center',fontsize=9,fontweight='bold')
ax.text(27,len(ordr)-.4,'Median',fontsize=8.5,color=SUB)
ax.axvline(0,color=INK,lw=.8); ax.set_yticks(range(len(ordr))); ax.set_yticklabels([f'{r} ({(w.reg==r).sum()})' for r in ordr],fontsize=9.5); ax.grid(axis='y',visible=False)
ax.set_xlim(-47,33); ax.set_xticks(range(-40,21,10)); ax.set_xticklabels([f'{v:+d}'.replace('-','−').replace('+0','0') for v in range(-40,21,10)])
ax.set_xlabel('Perubahan porsi hijau 1990–2020 (poin persen)'); ax.legend(loc='lower left',fontsize=9)
ax.set_title('Kehilangan kota Indonesia jauh di atas kebanyakan kota dunia'); subtitle(ax,'Satu titik = satu kota (jumlah kota dalam kurung). Garis hitam = median kawasan.')
save(fig,F,'dunia',SRC)
print('global med',w.chg.median(), (w.chg<0).mean(), len(w))
# 4 grouped bars per capita
q=i.pivot_table(index='cityName',columns='year',values=C)
nae=u[u.sdgRegion=='Northern America and Europe'].groupby('year')[C].median(); allm=u.groupby('year')[C].median()
grp=pd.DataFrame({'15 kota Indonesia':q.median(),'Kota Amerika Utara dan Eropa':nae,'Semua kota di data':allm}).loc[[1990,2000,2010,2020]]
print(grp.round(1))
fig,ax=new(9.4,4.8); x=np.arange(4); wd=.26; cols=[ORANGE,BLUE,MUTE]
for j,(c,col) in enumerate(zip(grp.columns,cols)):
    ax.bar(x+(j-1)*wd,grp[c],width=wd,color=col,label=c)
    for xi,v in zip(x,grp[c]): ax.text(xi+(j-1)*wd,v+.7,fm(v),ha='center',fontsize=8.5,color=INK)
ax.set_xticks(x); ax.set_xticklabels(grp.index); ax.set_ylabel('m² hijau per penduduk (median)'); ax.legend(fontsize=9,loc='upper right'); ax.set_ylim(0,45); ax.grid(axis='x',visible=False)
ax.set_title('Per orang, kota Indonesia masih lebih hijau, tetapi selisihnya menyusut'); subtitle(ax,'Median luas tumbuhan per penduduk kota, meter persegi.')
save(fig,F,'per-orang',SRC)
