import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
from matplotlib.ticker import FuncFormatter
g=pd.read_csv('data/data6/games.csv'); g['yr']=pd.to_datetime(g.release_date).dt.year
t=g[(g.worldwide_box_office_currency=='$')&(g.category=='Theatrical releases')&(g.budget_currency=='$')].dropna(subset=['rotten_tomatoes','budget_high','worldwide_box_office']).copy()
t['budget']=(t.budget_low+t.budget_high)/2; t['roi']=t.worldwide_box_office/t.budget; t['box']=t.worldwide_box_office/1e6
gm={'A+':12,'A':11,'A-':10,'B+':9,'B':8,'B-':7,'C+':6,'C':5,'C-':4,'D+':3,'D':2,'D-':1,'F':0}
t['cs']=t.cinema_score.map(gm); t['new']=t.yr>=2019
F='film-game'; SRC='Sumber: Wikipedia, "List of films based on video games", via TidyTuesday (2026-06-09). Olahan sendiri.'
print('n',len(t), 'with cs',t.cs.notna().sum())
# 1 bubble timeline
fig,ax=new(9.5,5.4)
for new_,c in [(False,MUTE),(True,ORANGE)]:
    s=t[t.new==new_]; ax.scatter(s.yr,s.rotten_tomatoes,s=s.box/2.2+12,color=c,alpha=.55,edgecolor='white',lw=.8)
lab={'Mortal Kombat':1995,'Alone in the Dark':2005,'Warcraft':2016,'Sonic the Hedgehog 3':2024,'The Super Mario Bros. Movie':2023,'Borderlands':2024,'A Minecraft Movie':2025,'Pokémon Detective Pikachu':2019,'Lara Croft: Tomb Raider':2001}
for n,y in lab.items():
    r=t[(t.title==n)&(t.yr==y)].iloc[0]; short=n.replace('The Super Mario Bros. Movie','Super Mario Bros. Movie').replace('Pokémon Detective Pikachu','Detective Pikachu').replace('Lara Croft: Tomb Raider','Tomb Raider')
    dy=7 if n not in ['Borderlands','Alone in the Dark','A Minecraft Movie'] else -8
    ax.text(r.yr,r.rotten_tomatoes+dy,f'{short} ({y})',fontsize=8.5,color=INK,ha='center',va='center')
for era,x0,x1 in [(False,1993,2018.5),(True,2018.5,2026.5)]:
    m=t[t.new==era].rotten_tomatoes.median(); ax.hlines(m,x0,x1,color=ORANGE if era else SUB,lw=1.6,ls='--')
    ax.text(x0+0.2 if not era else x1-0.1,m+2 if not era else m-5,f'median {m:.0f}%'.replace('.',','),fontsize=9.5,color=ORANGE if era else SUB,ha='left' if not era else 'right')
ax.axvline(2018.5,color=GRID,lw=1)
ax.set_ylim(-8,100); ax.set_xlim(1992,2027); ax.set_ylabel('Skor kritikus Rotten Tomatoes (%)')
ax.set_title('Kritikus mulai lebih ramah sejak 2019')
subtitle(ax,f'{len(t)} film bioskop adaptasi game. Ukuran lingkaran: pendapatan box office dunia.')
save(fig,F,'kritikus',SRC)
# 2 dumbbell eras
rows=[('Skor kritikus (median, %)','rotten_tomatoes',1),('Box office dunia (median, juta US$)','box',1),('Box office dibagi anggaran (median)','roi',1)]
fig,axs=plt.subplots(3,1,figsize=(9,4.8))
for ax,(lab_,col,_) in zip(axs,rows):
    a=t[~t.new][col].median(); b=t[t.new][col].median()
    ax.hlines(0,a,b,color=MUTE,lw=3); ax.scatter([a],[0],color=SUB,s=90,zorder=3); ax.scatter([b],[0],color=ORANGE,s=110,zorder=3)
    fmt=(lambda v: f'{v:.0f}') if col!='roi' else (lambda v: f'{v:.1f}×'.replace('.',','))
    ax.text(a,0.45,fmt(a),ha='center',fontsize=10,color=SUB); ax.text(b,0.45,fmt(b),ha='center',fontsize=10.5,color=ORANGE,fontweight='bold')
    ax.set_yticks([]); ax.set_ylim(-0.6,1); ax.grid(False); ax.spines['left'].set_visible(False)
    ax.set_title(lab_,loc='left',fontsize=10.5,pad=2,fontweight='normal',color=INK)
    lo=min(a,b); hi=max(a,b); pad=(hi-lo)*0.6; ax.set_xlim(lo-pad,hi+pad); ax.set_xticks([]); ax.spines['bottom'].set_visible(False)
fig.suptitle('Sebelum 2019 dan sesudahnya',x=0.01,ha='left',fontsize=14,fontweight='bold',y=0.98)
fig.text(0.01,0.905,f'Abu-abu: {(~t.new).sum()} film 1993–2018. Oranye: {t.new.sum()} film 2019–2026.',fontsize=10,color=SUB)
fig.tight_layout(rect=(0,0.05,1,0.89)); fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
p=f'{REPO}/{F}/dua-era.png'; fig.savefig(p,dpi=200); w,h=fig.get_size_inches()*200; plt.close(fig); print(p,int(w),int(h))
print(t.groupby('new')[['rotten_tomatoes','box','roi']].median())
# 3 scatter RT vs ROI, coloured by cinemascore group
u=t.copy(); u['grp']=pd.cut(u.cs,[-1,6.5,9.5,12],labels=['C+ ke bawah','B- sampai B+','A- ke atas']).astype(str)
cols={'C+ ke bawah':PURPLE,'B- sampai B+':MUTE,'A- ke atas':AQUA,'nan':'#dddddd'}
fig,ax=new(9.5,5.6)
for gname in ['nan','B- sampai B+','C+ ke bawah','A- ke atas']:
    s=u[u.grp==gname]; ax.scatter(s.rotten_tomatoes,s.roi,color=cols[gname],s=60,alpha=.9,edgecolor='white',lw=.7,label=('tanpa nilai penonton' if gname=='nan' else 'penonton '+gname))
ax.set_yscale('log'); ax.yaxis.set_major_formatter(FuncFormatter(lambda v,p: f'{v:g}×'.replace('.',',')))
ax.set_yticks([0.3,0.5,1,2,5,10,20]); ax.axhline(1,color=INK,lw=.8)
for n,y,dx,dy,ha in [('Five Nights at Freddy\'s',2023,2,0,'left'),('The Super Mario Bros. Movie',2023,2,0,'left'),('Borderlands',2024,2,0,'left'),('Sonic the Hedgehog 3',2024,0,0.18,'center'),('Iron Lung',2026,2,0,'left'),('Alone in the Dark',2005,1,0.12,'left'),('Pokémon: The First Movie',1998,2,0,'left')]:
    r=u[(u.title==n)&(u.yr==y)].iloc[0]; ax.text(r.rotten_tomatoes+dx,r.roi*(1+dy),n.replace('The Super Mario Bros. Movie','Super Mario Bros. Movie').replace("Pokémon: The First Movie","Pokémon: The First Movie"),fontsize=8.5,ha=ha,va='center',color=INK)
ax.set_xlabel('Skor kritikus Rotten Tomatoes (%)'); ax.set_ylabel('Box office dunia dibagi anggaran (skala log)')
ax.legend(loc='lower right',fontsize=9,ncol=2)
ax.set_title('Warna titik lebih menjelaskan untung daripada letaknya')
subtitle(ax,'Tiap titik satu film. Warna: nilai penonton CinemaScore pada malam pembukaan.')
save(fig,F,'kritikus-vs-penonton',SRC)
# 4 strip: ROI by cinemascore grade groups
v=t.dropna(subset=['cs']).copy(); v['grp']=pd.cut(v.cs,[-1,4.5,6.5,8.5,9.5,12],labels=['D+ ke bawah','C sampai C+','B- sampai B','B+','A- ke atas'])
fig,ax=new(9,5); cats=list(v.grp.cat.categories); rng=np.random.default_rng(3)
for i,cname in enumerate(cats):
    s=v[v.grp==cname]; x=i+rng.uniform(-.16,.16,len(s))
    ax.scatter(x,s.roi,color=[PURPLE,PURPLE,MUTE,BLUE,AQUA][i],s=55,alpha=.85,edgecolor='white',lw=.7)
    m=s.roi.median(); ax.hlines(m,i-.3,i+.3,color=INK,lw=2.2); ax.text(i+.33,m,f'{m:.1f}×'.replace('.',','),va='center',fontsize=10,fontweight='bold')
    ax.text(i,0.17,f'{len(s)} film',ha='center',fontsize=9,color=SUB)
ax.set_yscale('log'); ax.yaxis.set_major_formatter(FuncFormatter(lambda v,p: f'{v:g}×'.replace('.',','))); ax.set_yticks([0.3,0.5,1,2,5,10,30])
ax.set_ylim(0.14,50); ax.set_xticks(range(len(cats))); ax.set_xticklabels(cats); ax.axhline(1,color=INK,lw=.8); ax.grid(axis='x',visible=False)
ax.set_xlabel('Nilai penonton CinemaScore'); ax.set_ylabel('Box office dibagi anggaran (log)')
ax.set_title('Makin tinggi nilai penonton, makin tebal hasilnya')
subtitle(ax,'Garis hitam: median tiap kelompok.')
save(fig,F,'nilai-penonton',SRC)
print(v.groupby('grp').roi.agg(['size','median']))
