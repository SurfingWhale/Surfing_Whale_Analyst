import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
from matplotlib.ticker import FuncFormatter
d=pd.read_csv('data/data6/health.csv')
d.columns=['id','city','country','km2','pop','inc','reg','hos','pha','hosd','phad','hospc','phapc','poph','popp','shh','shp']
d['dens']=d['pop']/d.km2
F='rumah-sakit'; SRC='Sumber: GHS Urban Centre Database R2024A (JRC Komisi Eropa) via TidyTuesday 2026-09-29. Olahan sendiri.'
IG=['High income','Upper Middle','Lower Middle','Low income']
LAB={'High income':'Tinggi','Upper Middle':'Menengah atas','Lower Middle':'Menengah bawah','Low income':'Rendah'}
COL={'High income':BLUE,'Upper Middle':AQUA,'Lower Middle':YELLOW,'Low income':ORANGE}
fmt=lambda v: f'{v:,.0f}'.replace(',','.')
x=d[d.hos.notna()].copy(); x['ppw']=x.poph/x.hos; print('ppw0',(x.ppw<=0).sum())
# 1 dot plot two panels
agg=x.groupby('inc').apply(lambda g: pd.Series({'h100k':g.hos.sum()/g['pop'].sum()*1e5,'shh':g.poph.sum()/g['pop'].sum()*100,'n':len(g)})).loc[IG]
print(agg.round(2))
fig,(a1,a2)=plt.subplots(1,2,figsize=(9.5,4.4),sharey=True,gridspec_kw={'wspace':0.12})
y=np.arange(4)[::-1]
for ax,col,xl,lim,f in [(a1,'h100k','Rumah sakit per 100 ribu warga',(0,7),lambda v:f'{v:.1f}'.replace('.',',')),(a2,'shh','% warga ≤1 km dari rumah sakit',(0,45),lambda v:f'{v:.0f}%')]:
    ax.hlines(y,0,agg[col],color=GRID,lw=6)
    ax.scatter(agg[col],y,c=[COL[i] for i in IG],s=160,zorder=3,edgecolor='white',lw=1)
    for yy,i in zip(y,IG): ax.text(agg[col][i]+lim[1]*0.04,yy,f(agg[col][i]),va='center',fontsize=10.5,fontweight='bold',color=COL[i])
    ax.set_xlim(*lim); ax.set_xlabel(xl); ax.grid(axis='y',visible=False)
a1.set_yticks(y); a1.set_yticklabels([LAB[i] for i in IG])
a1.set_title('Rumah sakit dua kali lebih jarang, warganya malah lebih dekat').set_in_layout(False)
subtitle(a1,f'{len(x):,} kota yang rumah sakitnya tercatat'.replace(',','.')+', dikelompokkan menurut pendapatan negara (Bank Dunia).').set_in_layout(False)
fig.subplots_adjust(left=0.165,right=0.97,top=0.8,bottom=0.22)
fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB,ha='left',va='bottom')
p=f'{REPO}/{F}/jarang-tapi-dekat.png'; fig.savefig(p,dpi=200); plt.close(fig); print(p,1900,880)
# 2 scatter big cities
b=x[(x['pop']>=1e6)&(x.ppw>0)].copy(); print('big',len(b))
fig,ax=new(9.5,6)
for i in IG:
    g=b[b.inc==i]; ax.scatter(g.dens,g.ppw,s=np.sqrt(g['pop'])/40,c=COL[i],alpha=.55,edgecolor='white',lw=.5,label=LAB[i])
lab={'Jakarta':(1.07,0.93,'left'),'Bandung':(0.96,1.0,'right'),'Surabaya':(0.96,0.92,'right'),'Yogyakarta':(0.96,1.0,'right'),'Makassar':(1.04,0.9,'left'),'Palembang':(1.04,1.1,'left'),
     'Tokyo':(0.96,1.0,'right'),'Dhaka':(1.04,1.0,'left'),'Singapore':(1.04,1.0,'left'),'Paris':(0.96,0.92,'right'),'Bangkok':(1.04,1.1,'left'),'Kinshasa':(0.97,1.12,'right')}
nmid={'Singapore':'Singapura','Paris':'Paris','Tokyo':'Tokyo'}
for c,(fx,fy,ha) in lab.items():
    r=b[b.city==c].iloc[0]; isid=r.country=='Indonesia'
    ax.text(r.dens*fx,r.ppw*fy,nmid.get(c,c),fontsize=9,ha=ha,va='center',color=INK if not isid else '#b04a10',fontweight='bold' if isid else 'normal')
    if isid: ax.scatter(r.dens,r.ppw,s=np.sqrt(r['pop'])/40,facecolor='none',edgecolor=INK,lw=1.2)
ax.set_xscale('log'); ax.set_yscale('log')
ax.xaxis.set_major_formatter(FuncFormatter(lambda v,p: fmt(v))); ax.yaxis.set_major_formatter(FuncFormatter(lambda v,p: fmt(v)))
ax.set_xticks([1000,2000,5000,10000,20000]); ax.set_yticks([1000,3000,10000,30000,100000])
ax.set_xlabel('Kepadatan, warga per km² (skala log)'); ax.set_ylabel('Warga dalam radius 1 km per rumah sakit (log)')
r=np.corrcoef(np.log(b.dens),np.log(b.ppw))[0,1]; print('corr',r)
ax.legend(title='Pendapatan negara',loc='lower right',fontsize=9,title_fontsize=9,markerscale=.6)
ax.set_title('Kota padat: rumah sakitnya dekat, tapi dibagi ramai-ramai')
subtitle(ax,f'{len(b)} kota berpenduduk 1 juta ke atas. Lingkaran hitam: kota Indonesia. Korelasi (log): '+f'{r:.2f}'.replace('.',',')+'.')
save(fig,F,'padat-dibagi',SRC)
# 3 heatmap income x density band
x['db']=pd.qcut(x.dens,4,labels=['Paling jarang','Agak jarang','Agak padat','Paling padat'])
qs=x.dens.quantile([.25,.5,.75]).round(-1); print(qs)
pv=x.pivot_table(index='inc',columns='db',values='ppw',aggfunc='median',observed=False).loc[IG]
cn=x.pivot_table(index='inc',columns='db',values='ppw',aggfunc='count',observed=False).loc[IG]
print(pv.round(0)); print(cn)
fig,ax=new(9.5,4.6)
from matplotlib.colors import LinearSegmentedColormap
cm=LinearSegmentedColormap.from_list('o',['#fdf1e8',ORANGE,'#8a3208'])
im=ax.imshow(pv.values,cmap=cm,vmin=3000,vmax=21000,aspect='auto')
for i in range(4):
    for j in range(4):
        v=pv.values[i,j]; ax.text(j,i-0.08,fmt(round(v,-2)),ha='center',va='center',fontsize=11.5,fontweight='bold',color='white' if v>12000 else INK)
        ax.text(j,i+0.25,f'{cn.values[i,j]} kota',ha='center',va='center',fontsize=8,color='white' if pv.values[i,j]>12000 else SUB)
ax.set_xticks(range(4)); ax.set_xticklabels([f'{c}\n' for c in pv.columns],fontsize=9.5)
lim=['<'+fmt(qs[.25]),fmt(qs[.25])+'–'+fmt(qs[.5]),fmt(qs[.5])+'–'+fmt(qs[.75]),'>'+fmt(qs[.75])]
ax.set_xticklabels([f'{c}\n{l}/km²' for c,l in zip(pv.columns,lim)],fontsize=9)
ax.set_yticks(range(4)); ax.set_yticklabels([LAB[i] for i in IG]); ax.set_ylabel('Pendapatan negara'); ax.grid(False)
for s in ax.spines.values(): s.set_visible(False)
ax.tick_params(length=0)
ax.set_title('Di kota yang sama-sama jarang, beban rumah sakit nyaris sama')
subtitle(ax,'Median warga dalam radius 1 km per rumah sakit, menurut kepadatan kota dan pendapatan negara.')
save(fig,F,'beban-kepadatan',SRC)
# 4 lollipop Indonesian cities
idn=x[x.country=='Indonesia'].sort_values('pop',ascending=False).head(14).sort_values('ppw')
bm=b.groupby('inc').ppw.median(); print(bm.round(0))
fig,ax=new(9,6.4); y=np.arange(len(idn))
ax.hlines(y,0,idn.ppw,color=ORANGE,lw=2.4); ax.scatter(idn.ppw,y,color=ORANGE,s=50,zorder=3)
ax.set_yticks(y); ax.set_yticklabels([f'{c}' for c in idn.city])
for yy,(_,r) in zip(y,idn.iterrows()): ax.text(r.ppw+500,yy,f'{fmt(round(r.ppw,-2))}  ·  {r.shh:.0f}% dalam 1 km',va='center',fontsize=8.6,color=SUB)
for i,ls in [('High income','--'),('Low income',':')]:
    ax.axvline(bm[i],color=COL[i],lw=1.3,ls=ls)
ax.text(bm['High income']+300,len(idn)+1.1,f'median kota besar\nnegara kaya: {fmt(round(bm["High income"],-2))}',fontsize=8.5,color=BLUE,va='top')
ax.text(bm['Low income']+300,len(idn)+1.1,f'median kota besar\nnegara miskin: {fmt(round(bm["Low income"],-2))}',fontsize=8.5,color=ORANGE,va='top')
ax.set_xlim(0,42000); ax.set_ylim(-.7,len(idn)+1.3); ax.grid(axis='y',visible=False)
ax.xaxis.set_major_formatter(FuncFormatter(lambda v,p: fmt(v)))
ax.set_xlabel('Warga dalam radius 1 km per rumah sakit')
ax.set_title('Kota Indonesia: rumah sakit dekat, tapi banyak tetangganya')
subtitle(ax,'14 kota terbesar. Angka kedua: persen warga yang tinggal paling jauh 1 km dari rumah sakit.')
save(fig,F,'kota-indonesia',SRC)
print(idn[['city','pop','hos','shh','ppw']].round(0).to_string())
# 5 recording rate stacked bars (counterargument)
rec=d.groupby('inc').apply(lambda g: pd.Series({'hos':g.hos.notna().mean()*100,'pha':g.pha.notna().mean()*100})).loc[IG]
recb=d[d['pop']>=1e6].groupby('inc').apply(lambda g: g.hos.notna().mean()*100).loc[IG]
print(rec.round(0)); print(recb.round(0))
fig,ax=new(9.5,4.4); y=np.arange(4)[::-1]
ax.barh(y,100,color=GRID,height=.6)
ax.barh(y,rec.hos,color=[COL[i] for i in IG],height=.6)
ax.scatter(recb,y,marker='|',s=500,color=INK,lw=2,zorder=4)
for yy,i in zip(y,IG):
    ax.text(rec.hos[i]-2,yy,f'{rec.hos[i]:.0f}%',ha='right',va='center',color='white',fontweight='bold',fontsize=10)
    ax.text(101.5,yy,f'kota ≥1 juta: {recb[i]:.0f}%',va='center',fontsize=9,color=INK)
ax.set_yticks(y); ax.set_yticklabels([LAB[i] for i in IG]); ax.set_xlim(0,128); ax.set_xticks([0,25,50,75,100])
ax.xaxis.set_major_formatter(FuncFormatter(lambda v,p: f'{v:.0f}%')); ax.grid(axis='y',visible=False)
ax.set_xlabel('Persen kota yang punya data rumah sakit (minimal 2 tercatat)')
ax.set_title('Peta rumah sakit di negara miskin masih banyak bolongnya')
subtitle(ax,'Batang: semua kota 50 ribu warga ke atas. Garis hitam: kota sejuta warga ke atas.')
save(fig,F,'peta-bolong',SRC)
