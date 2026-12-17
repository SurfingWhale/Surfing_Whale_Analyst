import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
F='penonton-wsl'
SRC='Sumber: English Women\'s Football Database (Rob Clapp, Mei 2024) lewat TidyTuesday, 16 Juli 2024. Liga tingkat teratas. Hitungan sendiri.'
m=pd.read_csv('data/ewf/ewf_matches.csv'); m=m[(m.tier==1)&m.attendance.notna()].copy()
def lab(s):
    a,b=s.split('-'); return a if a==b else f'{a}–{b[2:]}'
m['lab']=m.season.map(lab); S=list(dict.fromkeys(m.sort_values('date').lab))
g=m.groupby('lab').attendance.agg(med='median',mean='mean',p25=lambda s:s.quantile(.25),p75=lambda s:s.quantile(.75),n='size').reindex(S)
print(g.round(0))
def fmt(v): return f'{v:,.0f}'.replace(',','.')
# 1 median vs mean
fig,ax=new(9.6,5.0); x=np.arange(len(S))
ax.fill_between(x,g.p25,g.p75,color=AQUA,alpha=.18,lw=0,label='Separuh pertandingan di tengah (persentil 25–75)')
ax.plot(x,g.med,color=AQUA,lw=3,marker='o',label='Median: pertandingan biasa')
ax.plot(x,g['mean'],color=ORANGE,lw=2.4,marker='o',ls='--',label='Rata-rata: ditarik laga besar')
for i in [len(S)-1]:
    ax.text(i+.15,g.med.iloc[i],fmt(g.med.iloc[i]),color='#00866b',fontweight='bold',fontsize=10,va='center')
    ax.text(i+.15,g['mean'].iloc[i],fmt(g['mean'].iloc[i]),color='#c2561f',fontweight='bold',fontsize=10,va='center')
i22=S.index('2022–23'); ax.axvline(i22-.5,color=MUTE,lw=1,ls=':'); ax.text(i22-.6,7900,'Inggris juara\nEuro Juli 2022',fontsize=8.5,color=SUB,va='top',ha='right')
ax.set_xticks(x); ax.set_xticklabels(S,fontsize=9,rotation=0); ax.set_xlim(-.4,len(S)-.1+.9)
ax.set_yticks(range(0,8001,2000)); ax.set_yticklabels([fmt(v) for v in range(0,8001,2000)]); ax.set_ylim(0,8200)
ax.legend(loc='upper left',fontsize=9)
ax.set_title('Penonton naik di laga besar dan laga biasa'); subtitle(ax,'Penonton per pertandingan liga teratas sepak bola perempuan Inggris. 2020–21 tanpa data (pandemi).')
save(fig,F,'tren',SRC)
# 2 stacked buckets by season (from 2015)
SS=[s for s in S if s>='2015']
bk=pd.cut(m.attendance,[0,999,2999,9999,1e6],labels=['Di bawah 1.000','1.000–2.999','3.000–9.999','10.000 ke atas'])
ct=pd.crosstab(m.lab,bk,normalize='index').reindex(SS)*100; print(ct.round(0))
fig,ax=new(9.6,4.8); cols=['#dfe7ea','#9fd9cc',AQUA,'#00664f']
for i,s in enumerate(SS):
    b=0
    for c,col in zip(ct.columns,cols):
        v=ct.loc[s,c]; ax.bar(i,v,bottom=b,color=col,width=.7,label=c if i==0 else None)
        if v>=5.5: ax.text(i,b+v/2,f'{v:.0f}%',ha='center',va='center',fontsize=8.5,color='white' if col in (AQUA,'#00664f') else INK)
        b+=v
ax.set_xticks(range(len(SS))); ax.set_xticklabels(SS,fontsize=9); ax.set_yticks([0,25,50,75,100]); ax.set_yticklabels(['0','25%','50%','75%','100%']); ax.grid(axis='x',visible=False)
ax.legend(ncol=4,loc='upper center',bbox_to_anchor=(.5,-.1),fontsize=9)
ax.set_title('Laga yang sepi hampir hilang'); subtitle(ax,'Porsi pertandingan menurut jumlah penonton, per musim.')
save(fig,F,'kelompok',SRC)
# 3 slope per club 2021-22 -> 2023-24
h=m[m.lab.isin(['2021–22','2023–24'])].groupby(['home_team_name','lab']).attendance.median().unstack().dropna()
h.index=[i.replace(' Women','').replace('Brighton and Hove Albion','Brighton').replace('Tottenham Hotspur','Tottenham').replace('Manchester','Man.').replace(' United',' United').replace(' City',' City') for i in h.index]
print(h)
h=h.sort_values('2023–24'); fig,ax=new(9.4,5.0)
for i,(n,r) in enumerate(h.iterrows()):
    a,b=r['2021–22'],r['2023–24']; col=ORANGE if n=='Arsenal' else AQUA
    ax.plot([a,b],[i,i],color=col,lw=2.4,alpha=.6); ax.scatter([a],[i],color=MUTE,s=50,zorder=3); ax.scatter([b],[i],color=col,s=60,zorder=3)
    ax.text(b*1.08 if b>=a else a*1.08,i,f'{fmt(a)} → {fmt(b)}',va='center',fontsize=8.5,color='#c2561f' if n=='Arsenal' else INK)
ax.set_xscale('log'); ax.set_xticks([500,1000,2000,5000,10000,40000]); ax.set_xticklabels([fmt(v) for v in [500,1000,2000,5000,10000,40000]]); ax.minorticks_off(); ax.set_xlim(380,120000)
ax.set_yticks(range(len(h))); ax.set_yticklabels(h.index,fontsize=9.5); ax.grid(axis='y',visible=False)
ax.scatter([],[],color=MUTE,s=50,label='2021–22'); ax.scatter([],[],color=AQUA,s=60,label='2023–24'); ax.legend(loc='lower right',fontsize=9)
ax.set_title('Sembilan dari sepuluh klub naik, Arsenal melompat'); subtitle(ax,'Median penonton laga kandang, klub yang ada di kedua musim. Skala logaritmik.')
save(fig,F,'klub',SRC)
# 4 strip 2023-24 by home club
t=m[m.lab=='2023–24'].copy(); t['club']=t.home_team_name.str.replace(' Women','').str.replace('Brighton and Hove Albion','Brighton').str.replace('Tottenham Hotspur','Tottenham').str.replace('Manchester','Man.')
order=t.groupby('club').attendance.median().sort_values().index
fig,ax=new(9.6,5.2); rng=np.random.default_rng(2)
for i,c in enumerate(order):
    v=t[t.club==c].attendance; col=ORANGE if c=='Arsenal' else AQUA
    ax.scatter(v,i+rng.uniform(-.18,.18,len(v)),s=26,color=col,alpha=.8,lw=0)
    ax.plot([v.median()]*2,[i-.3,i+.3],color=INK,lw=1.6)
ax.set_xscale('log'); ax.set_xticks([500,1000,3000,10000,30000,60000]); ax.set_xticklabels([fmt(v) for v in [500,1000,3000,10000,30000,60000]]); ax.minorticks_off()
ax.set_yticks(range(len(order))); ax.set_yticklabels(order,fontsize=9.5); ax.grid(axis='y',visible=False)
big=t.attendance.sort_values(ascending=False); share=big.head(13).sum()/big.sum()
ax.set_title('Satu musim, 132 pertandingan'); subtitle(ax,'2023–24: satu titik = satu laga, garis hitam = median klub tuan rumah. Skala logaritmik.')
save(fig,F,'per-laga',SRC)
print('top13 share',round(share,3),'n',len(t),'total',t.attendance.sum(),'arsenal share',round(t[t.club=='Arsenal'].attendance.sum()/t.attendance.sum(),3))
noars=t[t.club!='Arsenal'].attendance; print('median no arsenal',noars.median(),'2021-22 no arsenal',m[(m.lab=='2021–22')&(m.home_team_name!='Arsenal Women')].attendance.median())
print('>=20k by home', t[t.attendance>=20000].club.value_counts().to_dict())
