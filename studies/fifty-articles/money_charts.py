import sys; sys.path.insert(0,'.')
exec(open('data/money.py').read())
from style import *
import scipy.stats as st, statsmodels.formula.api as smf
from matplotlib.ticker import FuncFormatter
F='belanja-liga-inggris'; SRC='Sumber: biaya transfer dari Transfermarkt melalui ewenme/transfers; poin dari openfootball/football.json. Hitungan sendiri.'
cm=lambda d=1: FuncFormatter(lambda v,_: (f'{v:.{d}f}').replace('.',',').replace('-','−'))
D['rel']=D['in']/D.groupby('year')['in'].transform('mean')
# 1 league total spending
tot=D.groupby('year')['in'].sum()/1000
fig,ax=new(8,4.2)
ax.bar(tot.index,tot.values,color=[ORANGE if y==2022 else BLUE for y in tot.index],width=.7)
for x,v in zip(tot.index,tot.values): ax.text(x,v+0.05,f'{v:.1f}'.replace('.',','),ha='center',fontsize=8.5)
ax.set_xticks(tot.index); ax.set_xticklabels([f'{y}-{str(y+1)[2:]}' for y in tot.index],rotation=45,fontsize=8.5)
ax.set_ylabel('Miliar euro'); ax.grid(axis='x',visible=False); ax.yaxis.set_major_formatter(cm(1))
ax.set_title('Belanja pemain klub Liga Inggris naik empat kali lipat')
subtitle(ax,'Total biaya transfer pemain yang dibeli 20 klub per musim, miliar euro.')
save(fig,F,'total',SRC)
# 2 level scatter
fig,ax=new(8,5)
ax.scatter(D.rel,D.pts,s=22,color=BLUE,alpha=.45,lw=0)
r=st.pearsonr(D.rel,D.pts)[0]
for c,y,dx,dy in [('Chelsea',2022,0,-9),('Leicester City',2015,0.15,3),('Manchester City',2017,-0.3,4),('Manchester United',2013,0.2,-8)]:
    z=D[(D.club==c)&(D.year==y)].iloc[0]; ax.scatter(z.rel,z.pts,color=ORANGE,s=50,zorder=3)
    ax.annotate(f'{c} {y}-{str(y+1)[2:]}',(z.rel,z.pts),(z.rel+dx,z.pts+dy),fontsize=8.5,color=INK,arrowprops=dict(arrowstyle='-',color=SUB,lw=.7))
ax.set_xlabel('Belanja transfer dibanding rata-rata liga musim itu (kali)'); ax.set_ylabel('Poin di akhir musim')
ax.xaxis.set_major_formatter(cm(0))
ax.set_title('Klub yang belanja banyak memang cenderung finis tinggi')
subtitle(ax,'260 musim klub, 2010-11 sampai 2022-23. Korelasi r = '+f'{r:.2f}'.replace('.',','))
save(fig,F,'belanja-poin',SRC)
# 3 change scatter
q=D.dropna(subset=['prev']).copy()
fig,ax=new(8,5)
ax.axhline(0,color=MUTE,lw=1); ax.axvline(0,color=MUTE,lw=1)
ax.scatter(q.net,q.dpts,s=22,color=BLUE,alpha=.45,lw=0)
r2=st.pearsonr(q.net_z,q.dpts)[0]
for c,y,dx,dy in [('Chelsea',2022,-200,-2),('Manchester City',2017,30,4),('Manchester United',2013,40,-6)]:
    z=q[(q.club==c)&(q.year==y)].iloc[0]; ax.scatter(z.net,z.dpts,color=ORANGE,s=50,zorder=3)
    ax.annotate(f'{c} {y}-{str(y+1)[2:]}',(z.net,z.dpts),(z.net+dx,z.dpts+dy),fontsize=8.5,arrowprops=dict(arrowstyle='-',color=SUB,lw=.7))
ax.set_xlabel('Belanja bersih musim itu (beli dikurangi jual), juta euro'); ax.set_ylabel('Perubahan poin dari musim sebelumnya')
ax.set_title('Tapi belanja besar hampir tidak meramalkan lompatan')
subtitle(ax,'204 musim klub yang juga main di Liga Inggris musim sebelumnya. Korelasi r = '+f'{r2:.2f}'.replace('.',','))
save(fig,F,'belanja-lompatan',SRC)
# 4 R2 bars
m1=smf.ols('pts ~ prev',q).fit().rsquared; m2=smf.ols('pts ~ in_z',q).fit().rsquared; m3=smf.ols('pts ~ prev + in_z',q).fit().rsquared
print(m1,m2,m3)
fig,ax=new(8,3.4)
labs=['Belanja transfer musim itu saja','Poin musim lalu saja','Poin musim lalu + belanja']
vals=[m2,m1,m3]
ax.barh(labs,[v*100 for v in vals],color=[MUTE,BLUE,AQUA],height=.55)
for i,v in enumerate(vals): ax.text(v*100+1,i,f'{v*100:.0f}%',va='center',fontweight='bold')
ax.set_xlim(0,70); ax.invert_yaxis(); ax.grid(axis='y',visible=False); ax.set_xlabel('Bagian variasi poin yang bisa dijelaskan (R²)')
ax.set_title('Musim lalu meramalkan poin jauh lebih baik dari bursa transfer')
subtitle(ax,'Regresi linear, 204 musim klub 2011-12 sampai 2022-23.')
save(fig,F,'ramalan',SRC)
# 5 top spenders outcome
q['top']=q.groupby('year').net.rank(ascending=False)<=3
def sh(x): return pd.Series(dict(naik=(x.dpts>0).mean(),sama=(x.dpts==0).mean(),turun=(x.dpts<0).mean(),n=len(x)))
o=q.groupby('top').apply(sh); print(o)
fig,ax=new(8,2.9)
rows=[(True,'Tiga pembelanja bersih\nterbesar tiap musim'),(False,'Klub lain')]
for i,(k,l) in enumerate(rows):
    rr=o.loc[k]; left=0
    for key,c,t in [('naik',AQUA,'Poin naik'),('sama',MUTE,'Sama'),('turun',ORANGE,'Poin turun')]:
        ax.barh(i,rr[key],left=left,color=c,height=.6,label=t if i==0 else None)
        if rr[key]>0.04: ax.text(left+rr[key]/2,i,f'{rr[key]*100:.0f}%',ha='center',va='center',color='white',fontweight='bold')
        left+=rr[key]
ax.set_yticks([0,1]); ax.set_yticklabels([l for _,l in rows]); ax.invert_yaxis(); ax.set_xlim(0,1); ax.set_xticks([])
ax.grid(False); ax.spines['bottom'].set_visible(False); ax.spines['left'].set_visible(False)
ax.legend(ncol=3,loc='upper center',bbox_to_anchor=(.5,0),fontsize=9)
ax.set_title('Satu dari tiga pembelanja terbesar justru turun')
subtitle(ax,f'Perubahan poin dibanding musim sebelumnya. {int(o.loc[True].n)} dan {int(o.loc[False].n)} musim klub.')
save(fig,F,'pembelanja-terbesar',SRC)
