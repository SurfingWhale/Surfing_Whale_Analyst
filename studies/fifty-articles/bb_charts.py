import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
F='lagu-hit-billboard'
SRC='Sumber: Billboard Hot 100 Number Ones Database (Chris Dalla Riva) lewat TidyTuesday, 26 Agustus 2025. 1.176 lagu, 1958–2024.'
d=pd.read_csv('data/bb/billboard.csv'); d['y']=pd.to_datetime(d.date).dt.year; d=d[d.y<=2024].copy()
d['m']=d.length_sec/60
def mmss(s): s=int(round(s)); return f'{s//60}:{s%60:02d}'
# 1 scatter + rolling median
fig,ax=new(9.4,5.0)
yr=d.groupby('y').length_sec.median(); roll=d.set_index('y').length_sec.groupby(level=0).apply(list)
rm={}
for y in yr.index:
    vals=sum([roll.get(k,[]) for k in range(y-2,y+3)],[]); rm[y]=np.median(vals)/60
rm=pd.Series(rm)
jit=np.random.default_rng(1).uniform(-.35,.35,len(d))
ax.scatter(d.y+jit,d.m.clip(upper=6.6),s=11,color=MUTE,alpha=.55,lw=0)
ax.plot(rm.index,rm.values,color=BLUE,lw=3)
pk=rm.idxmax(); ax.annotate(f'Puncak sekitar {pk}:\nmedian {mmss(rm.max()*60)}',(pk,rm.max()),(pk-14,5.6),fontsize=9.5,color=BLUE,fontweight='bold',arrowprops=dict(arrowstyle='-',color=BLUE,lw=.8))
ax.annotate(f'1958–1960: {mmss(rm.loc[1958]*60)}',(1958,rm.loc[1958]),(1960,1.25),fontsize=9.5,color=BLUE,fontweight='bold',arrowprops=dict(arrowstyle='-',color=BLUE,lw=.8))
ax.annotate(f'Sekitar 2022: {mmss(rm.loc[2022]*60)}',(2022,rm.loc[2022]),(2008,1.25),fontsize=9.5,color=BLUE,fontweight='bold',arrowprops=dict(arrowstyle='-',color=BLUE,lw=.8))
ax.text(2021,6.62,'All Too Well (10 menit) di luar grafik',fontsize=8,color=SUB,ha='right',va='bottom')
ax.set_ylim(1,6.9); ax.set_xlim(1956,2026); ax.set_ylabel('Durasi (menit)')
ax.set_yticks(range(1,7)); ax.set_yticklabels([f'{i}:00' for i in range(1,7)])
ax.set_title('Lagu nomor 1 memanjang lebih dari 30 tahun, lalu memendek'); subtitle(ax,'Satu titik = satu lagu nomor 1 Billboard. Garis = median lima tahun.')
save(fig,F,'durasi',SRC)
print('rm',{k:mmss(v*60) for k,v in rm.items() if k in (1958,1960,1975,1985,1990,1995,2000,2010,2018,2022)}, pk)
# 2 intro stacked bars by era
ERAS=[(1958,1964),(1965,1974),(1975,1984),(1985,1994),(1995,2004),(2005,2013),(2014,2018),(2019,2024)]
lab=[f'{a}–{str(b)[2:]}' for a,b in ERAS]
d['era']=None
for (a,b),l in zip(ERAS,lab): d.loc[(d.y>=a)&(d.y<=b),'era']=l
ib=pd.cut(d.intro_length_sec,[-1,5,15,30,999],labels=['5 detik atau kurang','6–15 detik','16–30 detik','Lebih dari 30 detik'])
ct=pd.crosstab(d.era,ib,normalize='index').reindex(lab)*100; print(ct.round(0))
med=d.groupby('era').intro_length_sec.median().reindex(lab); print(med)
fig,ax=new(9.6,5.0)
cols=['#123f7a',BLUE,'#9cc3ef','#dde9f7']
for i,l in enumerate(lab[::-1]):
    left=0
    for c,col in zip(ct.columns,cols):
        v=ct.loc[l,c]; ax.barh(i,v,left=left,color=col,height=.66,label=c if i==0 else None)
        if v>=9: ax.text(left+v/2,i,f'{v:.0f}%',ha='center',va='center',fontsize=8.5,color='white' if col in ('#123f7a',BLUE) else INK)
        left+=v
    ax.text(102,i,f'{med[l]:.0f} dtk',va='center',fontsize=9,color=INK,fontweight='bold')
ax.text(102,len(lab)-.35,'Median',fontsize=8.5,color=SUB)
ax.set_yticks(range(len(lab))); ax.set_yticklabels([f'{l} ({(d.era==l).sum()})' for l in lab[::-1]])
ax.set_xlim(0,112); ax.set_xticks([0,25,50,75,100]); ax.set_xticklabels(['0','25%','50%','75%','100%']); ax.grid(axis='y',visible=False)
ax.legend(ncol=4,loc='upper center',bbox_to_anchor=(.48,-.08),fontsize=9)
ax.set_title('Pembuka lagu menyusut lebih cepat daripada lagunya'); subtitle(ax,'Lama pembuka sebelum bait atau refrein pertama (jumlah lagu dalam kurung).')
save(fig,F,'pembuka',SRC)
# 3 fade-out area by era (line)
fo=d.groupby('era').fade_out.mean().reindex(lab)*100; un=d.groupby('era').length_sec.apply(lambda s:(s<180).mean()*100).reindex(lab)
print(fo.round(0).to_dict(), un.round(0).to_dict())
fig,ax=new(9.4,4.6); x=np.arange(len(lab))
ax.fill_between(x,fo.values,color=PURPLE,alpha=.15); ax.plot(x,fo.values,color=PURPLE,lw=3,marker='o')
for xi,v in zip(x,fo.values): ax.text(xi,v+4,f'{v:.0f}%',ha='center',fontsize=9,color=PURPLE,fontweight='bold')
ax.set_xticks(x); ax.set_xticklabels(lab,fontsize=9.5); ax.set_ylim(0,90); ax.set_yticks([0,25,50,75]); ax.set_yticklabels(['0','25%','50%','75%'])
ax.set_title('Lagu hit berhenti memudar di akhir'); subtitle(ax,'Persentase lagu nomor 1 yang ditutup dengan fade-out (suara mengecil perlahan).')
save(fig,F,'fade-out',SRC)
# 4 histogram 2014-18 vs 2019-24
a=d[(d.y>=2014)&(d.y<=2018)].m; b=d[(d.y>=2019)].m
fig,axs=plt.subplots(2,1,figsize=(9.4,5.4),sharex=True)
bins=np.arange(1.5,6.01,.25)
for ax,s,col,t in [(axs[0],a,MUTE,'2014–2018'),(axs[1],b,ORANGE,'2019–2024')]:
    ax.hist(s.clip(upper=5.99),bins=bins,color=col,edgecolor='white')
    ax.axvline(3,color=INK,lw=1,ls='--'); ax.text(4.55,ax.get_ylim()[1]*.92,f'{t}: {len(s)} lagu\n{(s<3).mean()*100:.0f}% di bawah 3 menit, median {mmss(s.median()*60)}',fontsize=9.5,color=INK if col==MUTE else '#b8541d',fontweight='bold',va='top')
    ax.set_ylabel('Lagu')
axs[1].set_xticks(np.arange(2,6.1,.5)); axs[1].set_xticklabels([mmss(v*60) for v in np.arange(2,6.1,.5)]); axs[1].set_xlabel('Durasi')
fig.text(.065,.955,'Patahan tajam terjadi sekitar 2019',fontsize=14,fontweight='bold')
fig.text(.065,.915,'Sebaran durasi lagu nomor 1, lima tahun sebelum dan sesudah. Garis putus-putus = 3 menit.',fontsize=10,color=SUB)
fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
fig.subplots_adjust(top=.85,bottom=.15,left=.075,right=.98,hspace=.18); p=f'{REPO}/{F}/patahan.png'; fig.savefig(p,dpi=200); print(p)
print(len(d), a.median()*60, b.median()*60)
