import sys; sys.path.insert(0,'.')
exec(open('data/home.py').read())
from style import *
from scipy import stats
import numpy as np
F='kandang'; SRC='Sumber: openfootball/football.json (CC0), liga utama Inggris, Jerman, Spanyol, Italia dan Prancis. Hitungan sendiri.'
B=['en','de','es','it','fr']; NM={'en':'Inggris','de':'Jerman','es':'Spanyol','it':'Italia','fr':'Prancis'}
b=df[df.lg.isin(B)&(df.season>='2014-15')&(df.season<='2024-25')].copy(); b['era']=b.apply(era,axis=1)
b['gap']=b.hpts-b.apts
E=b[b.era.isin(['sebelum','kosong','sesudah'])]
agg=E.groupby('era').apply(summ); print(agg.round(3))
for e in ['sebelum','kosong','sesudah']:
    x=E[E.era==e].gap; print(e,len(x),round(x.mean(),3),'CI',np.round(stats.t.interval(.95,len(x)-1,x.mean(),x.sem()),3))
print('t pre vs post',stats.ttest_ind(E[E.era=='sebelum'].gap,E[E.era=='sesudah'].gap,equal_var=False))
# 1 season line
s=b.groupby('season').gap.mean(); seasons=list(s.index)
fig,ax=new(8.6,4.8)
x=np.arange(len(seasons))
ax.axvspan(seasons.index('2019-20')+0.5-0.5,seasons.index('2020-21')+0.5,color='#fde7dc',zorder=0)
ax.text(seasons.index('2020-21'),0.66,'stadion kosong\n(sebagian 2019-20\ndan 2020-21)',ha='center',fontsize=8.5,color=ORANGE,va='top')
ax.plot(x,s.values,color=BLUE,lw=2.4,marker='o')
for xx,v in zip(x,s.values): ax.text(xx,v+0.025,f'{v:.2f}'.replace('.',','),ha='center',fontsize=8.5)
ax.axhline(0,color=MUTE,lw=1)
ax.set_xticks(x); ax.set_xticklabels(seasons,rotation=45,fontsize=8.5); ax.set_ylim(-0.05,0.7)
ax.yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v,_: f'{v:.1f}'.replace('.',',')))
ax.set_ylabel('Poin kandang dikurangi poin tandang per laga'); ax.grid(axis='x',visible=False)
ax.set_title('Keuntungan kandang hampir lenyap saat stadion kosong')
subtitle(ax,'Lima liga terbesar Eropa, rata-rata per musim. 0 berarti tidak ada keuntungan kandang.')
save(fig,F,'per-musim',SRC)
# 2 per league before/empty/after
g=E.groupby(['lg','era']).gap.mean().unstack()
order=g.sort_values('sebelum').index
fig,ax=new(8.4,4.6)
for i,l in enumerate(order):
    r=g.loc[l]; ax.plot([r.min(),r.max()],[i,i],color=GRID,lw=6,zorder=1)
    for e,c,mk in [('sebelum',MUTE,'o'),('sesudah',BLUE,'o'),('kosong',ORANGE,'D')]:
        ax.scatter(r[e],i,color=c,s=90,zorder=3,marker=mk,label=None if i else {'sebelum':'Sebelum pandemi','kosong':'Stadion kosong','sesudah':'Penonton kembali'}[e])
        ax.text(r[e],i+0.22,f'{r[e]:.2f}'.replace('.',','),ha='center',fontsize=8,color=c if e!='sebelum' else SUB)
ax.axvline(0,color=MUTE,lw=1)
ax.set_yticks(range(len(order))); ax.set_yticklabels([NM[l] for l in order]); ax.grid(axis='y',visible=False); ax.set_ylim(-0.5,len(order)-0.3)
ax.xaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v,_: f'{v:.1f}'.replace('.',',').replace('-','−')))
ax.set_xlabel('Poin kandang dikurangi poin tandang per laga')
ax.legend(loc='upper center',fontsize=8.5,ncol=3,bbox_to_anchor=(0.5,-0.18))
ax.set_title('Di Inggris dan Prancis, tim tamu malah lebih untung')
subtitle(ax,'Selisih poin per laga menurut periode. Spanyol tetap punya keuntungan kandang.')
save(fig,F,'per-liga',SRC)
# 3 stacked outcome share
fig,ax=new(8.2,3.6)
labs=[('sebelum','Sebelum pandemi\n2014–2020'),('kosong','Stadion kosong\n2020–2021'),('sesudah','Penonton kembali\n2021–2025')]
for i,(e,l) in enumerate(labs):
    r=agg.loc[e]; left=0
    for k,c,t in [('hw',BLUE,'Tuan rumah menang'),('dr',MUTE,'Seri'),('aw',ORANGE,'Tamu menang')]:
        ax.barh(i,r[k],left=left,color=c,height=.62,label=t if i==0 else None)
        ax.text(left+r[k]/2,i,f'{r[k]*100:.1f}%'.replace('.',','),ha='center',va='center',color='white',fontweight='bold',fontsize=10)
        left+=r[k]
ax.set_yticks(range(3)); ax.set_yticklabels([l for _,l in labs]); ax.invert_yaxis(); ax.set_xlim(0,1); ax.set_xticks([])
ax.grid(False); ax.spines['bottom'].set_visible(False); ax.spines['left'].set_visible(False)
ax.legend(ncol=3,loc='upper center',bbox_to_anchor=(0.5,-0.02),fontsize=9)
ax.set_title('Tanpa penonton, tim tamu menang lebih sering')
subtitle(ax,'Hasil laga di lima liga terbesar Eropa.')
save(fig,F,'hasil',SRC)
# 4 referee evidence from published studies
fig,ax=new(8.2,3.9)
lab=['Tuan rumah','Tim tamu']
vals=[26.2,2.8]
ax.barh([0,1],vals,color=[BLUE,ORANGE],height=.55)
for i,v in enumerate(vals): ax.text(v+0.6,i,f'+{v:.1f}%'.replace('.',','),va='center',fontsize=11,fontweight='bold')
ax.set_yticks([0,1]); ax.set_yticklabels(lab); ax.invert_yaxis(); ax.set_xlim(0,32); ax.grid(axis='y',visible=False)
ax.set_xlabel('Kenaikan kartu kuning untuk pelanggaran (%)')
ax.set_title('Tanpa penonton, tuan rumah lebih sering dikartu')
subtitle(ax,'Laga tanpa penonton dibanding musim sebelumnya, 1.286 laga di 8 liga Eropa.')
save(fig,F,'wasit','Sumber: Leitner dan Richlan (2021), Frontiers in Sports and Active Living. Grafik digambar ulang dari angka di makalah.')
