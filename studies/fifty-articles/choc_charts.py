import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np, statsmodels.formula.api as smf
F='cokelat-pekat'
SRC='Sumber: Flavors of Cacao, 2.530 ulasan cokelat batangan 2006–2021, lewat TidyTuesday (18 Januari 2022). Hitungan sendiri.'
d=pd.read_csv('data/choc/chocolate.csv'); d['pct']=d.cocoa_percent.str.rstrip('%').astype(float)
BINS=['≤65%','66–69%','70%','71–74%','75–79%','80–89%','90–100%']
d['bin']=pd.cut(d.pct,[0,65,69.9,70,74.9,79.9,89.9,100],labels=BINS)
cnt=d.bin.value_counts().reindex(BINS)
# 1 diverging stacked
cat=pd.cut(d.rating,[0,1.99,2.99,3.49,3.99,5],labels=['Tidak enak','Mengecewakan','Direkomendasikan','Sangat direkomendasikan','Luar biasa'])
ct=pd.crosstab(d.bin,cat,normalize='index').reindex(BINS)*100
print(ct.round(1))
fig,ax=new(9.6,5.0)
neg=[('Mengecewakan',ORANGE),('Tidak enak','#b8402a')]; pos=[('Direkomendasikan','#b9d3f2'),('Sangat direkomendasikan',BLUE),('Luar biasa','#123f7a')]
for i,bn in enumerate(BINS[::-1]):
    left=0
    for nm,col in pos:
        v=ct.loc[bn,nm]; ax.barh(i,v,left=left,color=col,height=.62,label=nm if i==0 else None); left+=v
    left=0
    for nm,col in neg:
        v=ct.loc[bn,nm]; ax.barh(i,-v,left=-left,color=col,height=.62,label=nm if i==0 else None); left+=v
    ax.text(-left-1.5,i,f'{left:.0f}%',ha='right',va='center',fontsize=9,color='#b8402a',fontweight='bold')
    hr=ct.loc[bn,'Sangat direkomendasikan']+ct.loc[bn,'Luar biasa']
    ax.text(101,i,f'{hr:.0f}%',ha='left',va='center',fontsize=9,color=BLUE,fontweight='bold')
ax.axvline(0,color=INK,lw=1)
ax.set_yticks(range(len(BINS))); ax.set_yticklabels([f'{b} ({cnt[b]:,})'.replace(',','.') for b in BINS[::-1]])
ax.set_xlim(-100,112); ax.set_xticks([-80,-60,-40,-20,0,20,40,60,80,100]); ax.set_xticklabels(['80%','60%','40%','20%','0','20%','40%','60%','80%','100%'])
ax.grid(axis='y',visible=False); ax.legend(ncol=5,fontsize=8,loc='upper left',bbox_to_anchor=(0,-.1),frameon=False)
ax.text(101,len(BINS)-.35,'Nilai 3,5+',fontsize=8.5,color=BLUE); ax.text(-99,len(BINS)-.35,'Nilai di bawah 3',fontsize=8.5,color='#b8402a')
ax.set_title('Di atas 80%, rapor cokelat memburuk')
subtitle(ax,'Kategori nilai ulasan menurut kadar kakao (jumlah ulasan dalam kurung).')
save(fig,F,'rapor',SRC)
# 2 dot: raw vs same-maker estimate, difference vs 70%
m=smf.ols('rating ~ C(bin, Treatment("70%")) + C(company_manufacturer)',data=d).fit()
m0=smf.ols('rating ~ C(bin, Treatment("70%"))',data=d).fit()
def get(mod,b): return 0 if b=='70%' else mod.params[f'C(bin, Treatment("70%"))[T.{b}]']
def se(mod,b): return 0 if b=='70%' else mod.bse[f'C(bin, Treatment("70%"))[T.{b}]']
raw=[get(m0,b) for b in BINS]; fe=[get(m,b) for b in BINS]; fse=[se(m,b) for b in BINS]
print('raw',np.round(raw,3),'fe',np.round(fe,3),'se',np.round(fse,3))
fig,ax=new(9.4,4.8); x=np.arange(len(BINS))
ax.axhline(0,color=INK,lw=1)
ax.errorbar(x+.12,fe,yerr=1.96*np.array(fse),fmt='o',color=MAGENTA,ms=8,ecolor=GRID,elinewidth=4,label='Dibandingkan dalam produsen yang sama')
ax.scatter(x-.12,raw,color=MUTE,s=60,zorder=3,label='Semua ulasan, tanpa pembanding')
for xi,v in zip(x,fe):
    if xi!=2: ax.text(xi+.25,v,f'{v:+.2f}'.replace('.',',').replace('-','−'),fontsize=9,color=MAGENTA,va='center')
ax.set_xticks(x); ax.set_xticklabels(BINS); ax.set_ylim(-.95,.25)
ax.set_ylabel('Selisih nilai dibanding cokelat 70%'); ax.grid(axis='x',visible=False)
ax.yaxis.set_major_formatter(lambda v,_:f'{v:.1f}'.replace('.',',').replace('-','−'))
ax.legend(loc='lower left',fontsize=9)
ax.set_title('Produsen yang sama, nilai lebih rendah untuk batang yang lebih pekat')
subtitle(ax,'Garis abu-abu = rentang ketidakpastian 95%. Nilai 1 sampai 4.')
save(fig,F,'produsen-sama',SRC)
# 3 lines: bitter vs sweet mentions
d['bitter']=d.most_memorable_characteristics.str.contains('bitter',case=False,na=False)
d['sweet']=d.most_memorable_characteristics.str.contains('sweet',case=False,na=False)
bs=d.groupby('bin',observed=True)[['bitter','sweet']].mean().reindex(BINS)*100; print(bs.round(1))
fig,ax=new(9.0,4.6)
ax.plot(x,bs.sweet,color=YELLOW,lw=3,marker='o'); ax.plot(x,bs.bitter,color='#5b3a24',lw=3,marker='o')
ax.text(-.1,bs.sweet.iloc[0]+5,f'"sweet" {bs.sweet.iloc[0]:.0f}%',color='#a07800',fontsize=10,fontweight='bold')
ax.text(6.1,bs.bitter.iloc[-1],f'"bitter"\n{bs.bitter.iloc[-1]:.0f}%',color='#5b3a24',fontsize=10,fontweight='bold',va='center')
ax.text(4.92,bs.bitter.iloc[5]+7,f'{bs.bitter.iloc[5]:.0f}%',color='#5b3a24',fontsize=9.5,fontweight='bold',ha='right',va='center')
ax.set_xticks(x); ax.set_xticklabels(BINS); ax.set_xlim(-.4,6.9); ax.set_ylim(0,100)
ax.yaxis.set_major_formatter(lambda v,_:f'{v:.0f}%'); ax.set_ylabel('% ulasan yang menyebut kata itu'); ax.grid(axis='x',visible=False)
ax.set_title('Kata "pahit" muncul hampir hanya di atas 80%')
subtitle(ax,'Persentase ulasan yang menyebut "bitter" atau "sweet" sebagai ciri paling diingat.')
save(fig,F,'pahit-manis',SRC)
# 4 scatter: makers with both
c=d.groupby('company_manufacturer').apply(lambda g: pd.Series({'r70':g[g.pct.between(68,72)].rating.mean(),'r80':g[g.pct>=80].rating.mean()})).dropna()
print(len(c),(c.r70>c.r80).sum(),(c.r70==c.r80).sum(),(c.r70<c.r80).sum())
rng=np.random.default_rng(3); jx=rng.uniform(-.03,.03,len(c)); jy=rng.uniform(-.03,.03,len(c))
fig,ax=new(7.6,6.0)
ax.plot([1.5,4.1],[1.5,4.1],color=MUTE,ls=(0,(4,3)),lw=1.2)
col=np.where(c.r70>c.r80,MAGENTA,np.where(c.r70<c.r80,BLUE,MUTE))
ax.scatter(c.r70+jx,c.r80+jy,c=col,s=42,alpha=.8,edgecolor='white',lw=.5)
ax.text(3.55,2.0,f'{(c.r70>c.r80).sum()} produsen:\nbatang ~70% dinilai\nlebih tinggi',color=MAGENTA,fontsize=9.5,fontweight='bold')
ax.text(1.75,3.7,f'{(c.r70<c.r80).sum()} produsen:\nbatang 80%+\nlebih tinggi',color=BLUE,fontsize=9.5,fontweight='bold')
ax.set_xlim(1.5,4.1); ax.set_ylim(1.5,4.1); ax.set_aspect('equal')
ax.set_xlabel('Rata-rata nilai batang 68–72%'); ax.set_ylabel('Rata-rata nilai batang 80% ke atas')
ax.set_title(f'{len(c)} produsen yang membuat keduanya')
subtitle(ax,f'Garis putus-putus = nilai sama. {(c.r70==c.r80).sum()} produsen persis sama (abu-abu).')
save(fig,F,'produsen',SRC)
