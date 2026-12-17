import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np, statsmodels.api as sm
F='cappuccino-barista'; D='data/cap/'
SRC='Sumber: Cappuccino Index, survei penonton James Hoffmann, lewat TidyTuesday September 2026. Hitungan sendiri.'
f=pd.read_csv(D+'cafe.csv'); f.country=f.country.str.replace('\xa0',' ')
NM={'Vietnam':'Vietnam','Indonesia':'Indonesia','India':'India','Philippines':'Filipina','Malaysia':'Malaysia','Mexico':'Meksiko','Brazil':'Brasil','Turkey':'Turki','Japan':'Jepang','China':'Tiongkok','Singapore':'Singapura','Poland':'Polandia','France':'Prancis','Spain':'Spanyol','USA':'Amerika Serikat','UK':'Inggris','Germany':'Jerman','Canada':'Kanada','Italy':'Italia','Switzerland':'Swiss','Australia':'Australia','Denmark':'Denmark','South Africa':'Afrika Selatan','Colombia':'Kolombia','Greece':'Yunani','Netherlands':'Belanda','Norway':'Norwegia','Argentina':'Argentina'}
rng=np.random.default_rng(7)
def idx(df): return df.price_gbp.sum()/df.hourly_wage_gbp.sum()*60
rows=[]
for c,df in f.groupby('country'):
    if len(df)<5 or c not in NM: continue
    bs=[idx(df.sample(len(df),replace=True,random_state=int(rng.integers(1e9)))) for _ in range(2000)]
    rows.append((c,len(df),idx(df),*np.percentile(bs,[5,95])))
t=pd.DataFrame(rows,columns=['c','n','i','lo','hi']).sort_values('i')
print(t.round(1).to_string())
ASIA=['Indonesia','Vietnam','India','Philippines','Malaysia']
fig,ax=new(8.8,6.4)
y=np.arange(len(t))
cols=[ORANGE if c=='Indonesia' else (BLUE if c in ASIA else MUTE) for c in t.c]
ax.barh(y,t.i,color=cols,height=.62)
ax.errorbar(t.i,y,xerr=[t.i-t.lo,t.hi-t.i],fmt='none',ecolor=INK,elinewidth=.8,capsize=2,alpha=.6)
for k,r in enumerate(t.itertuples()):
    lab=f"{r.i:.0f} menit"+(f" (n={r.n})" if r.c in ASIA else '')
    ax.text(r.hi+3,k,lab,va='center',fontsize=8,color=INK if r.c in ASIA else SUB,fontweight='bold' if r.c=='Indonesia' else 'normal')
ax.set_yticks(y); ax.set_yticklabels([NM[c] for c in t.c],fontsize=9); ax.grid(axis='y',visible=False)
ax.set_xlim(0,330); ax.set_xlabel('Menit kerja barista untuk membeli satu cappuccino kecil')
ax.set_title('Barista Indonesia bekerja 78 menit untuk satu cappuccino')
subtitle(ax,'Negara dengan minimal 5 kafe di survei. Garis tipis: rentang 90% dari bootstrap.')
save(fig,F,'menit-kerja',SRC)
# 2 price vs wage
cc=f.groupby('country').agg(p=('price_gbp','median'),w=('hourly_wage_gbp','median'),n=('price','size')); cc=cc[cc.n>=5]
r=sm.OLS(np.log(cc.p),sm.add_constant(np.log(cc.w))).fit(); print(r.params, r.rsquared)
fig,ax=new(8.8,5.2)
ax.scatter(cc.w,cc.p,s=28,color=MUTE,lw=0)
xs=np.linspace(np.log(.6),np.log(24),40); ax.plot(np.exp(xs),np.exp(r.params.iloc[0]+r.params.iloc[1]*xs),color=BLUE,lw=2)
w0=cc.w.median(); p0=np.exp(r.params.iloc[0]+r.params.iloc[1]*np.log(w0))
ax.plot(np.exp(xs),p0*np.exp(xs)/w0,color=SUB,lw=1.2,ls='--')
ax.text(2.4,.62,'Garis putus-putus: kalau harga\nikut naik-turun seperti upah',fontsize=8.5,color=SUB)
ax.text(18,np.exp(r.params.iloc[0]+r.params.iloc[1]*np.log(18))*0.8,'Kenyataannya',fontsize=8.5,color=BLUE,ha='center')
lab={'Indonesia':(6,-12),'Vietnam':(-6,8),'India':(6,6),'Switzerland':(-8,6),'Australia':(6,-10),'UK':(-6,8),'Italy':(6,-10),'Denmark':(-8,6)}
for c,(dx,dy) in lab.items():
    rr=cc.loc[c]; col=ORANGE if c=='Indonesia' else INK
    ax.scatter(rr.w,rr.p,s=50,color=col,zorder=3)
    ax.annotate(f"{NM[c]}",(rr.w,rr.p),xytext=(dx,dy),textcoords='offset points',fontsize=8.5,color=col,ha='right' if dx<0 else 'left',fontweight='bold' if c=='Indonesia' else 'normal')
ax.set_xscale('log'); ax.set_yscale('log')
ax.set_xticks([.5,1,2,5,10,20]); ax.set_xticklabels(['0,5','1','2','5','10','20'])
ax.set_yticks([.5,1,2,5,10]); ax.set_yticklabels(['0,5','1','2','5','10']); ax.set_ylim(.4,14)
ax.set_xlabel('Upah barista per jam, pound sterling (skala log)'); ax.set_ylabel('Harga cappuccino kecil, pound (log)')
ax.set_title('Upah berbeda 35 kali lipat, harga kopi hanya 4 kali lipat')
subtitle(ax,'Median per negara, 46 negara dengan minimal 5 kafe.')
save(fig,F,'harga-upah',SRC)
print('wage ratio',cc.w.max()/cc.w.min(),'price ratio',cc.p.max()/cc.p.min())
print(f[f.country=='Indonesia'].assign(m=lambda d:d.price/d.hourly_wage*60)[['city','price','hourly_wage','m']].round(0))
# 3 two panels: price vs minutes for selected countries
sel=['Indonesia','Vietnam','India','Philippines','Malaysia','Japan','Singapore','Italy','UK','USA','Australia','Switzerland']
mins=t.set_index('c').i
dd=pd.DataFrame({'p':cc.p.reindex(sel),'m':mins.reindex(sel)}).sort_values('p')
fig,(a1,a2)=plt.subplots(1,2,figsize=(9,5),sharey=True,gridspec_kw={'wspace':.08})
for a in (a1,a2):
    a.spines[['top','right']].set_visible(False); a.grid(axis='x',color=GRID); a.set_axisbelow(True)
yy=np.arange(len(dd)); cols=[ORANGE if c=='Indonesia' else MUTE for c in dd.index]
a1.barh(yy,dd.p,color=cols,height=.6); a2.barh(yy,dd.m,color=cols,height=.6)
for k,(c,r) in enumerate(dd.iterrows()):
    a1.text(r.p+.08,k,f'{r.p:.1f}'.replace('.',','),va='center',fontsize=8.5,color=INK)
    a2.text(r.m+3,k,f'{r.m:.0f}',va='center',fontsize=8.5,color=INK)
a1.set_yticks(yy); a1.set_yticklabels([NM[c] for c in dd.index]); a1.set_xlim(0,6.5); a2.set_xlim(0,200)
a1.set_xlabel('Harga median (pound)'); a2.set_xlabel('Menit kerja barista')
a1.set_title('Bagi turis: termurah',fontsize=11,loc='left',color=INK); a2.set_title('Bagi barista: termasuk termahal',fontsize=11,loc='left',color=INK)
fig.text(.02,.96,'Cappuccino yang sama, dua cara menghitung mahal',fontsize=15,fontweight='bold',color=INK,va='top')
fig.text(.02,.905,'Harga median dalam pound dan menit kerja barista, 12 negara.',fontsize=10.5,color=SUB,va='top')
fig.text(.01,.015,SRC,fontsize=8,color=SUB)
fig.subplots_adjust(left=.17,right=.97,top=.76,bottom=.14,wspace=.08)
pth=f'{REPO}/{F}/dua-cara.png'; fig.savefig(pth,dpi=200)
from PIL import Image; print(pth,*Image.open(pth).size)
