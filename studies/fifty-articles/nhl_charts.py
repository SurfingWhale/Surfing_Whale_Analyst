import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
F='hoki-bulan-lahir'; D='data/nhl/'
b=pd.read_csv(D+'nhl_player_births.csv'); c=pd.read_csv(D+'canada_births_1991_2022.csv'); r=pd.read_csv(D+'nhl_rosters.csv')
b['q']=(b.birth_month-1)//3+1
SRC='Sumber: NHL API dan Statistics Canada lewat TidyTuesday (9 Januari 2024). Hitungan sendiri.'
BL=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des']
can=b[(b.birth_country=='CAN')]
m=can[can.birth_year>=1950]
ps=m.birth_month.value_counts(normalize=True).sort_index()*100
cb=c.groupby('month').births.sum(); bs=cb/cb.sum()*100
print('players1950',len(m),ps.round(1).tolist()); print('births',bs.round(1).tolist())
# 1 dot plot by month
fig,ax=new(9.4,4.8)
x=np.arange(12)
ax.vlines(x,bs,ps,color=GRID,lw=4,zorder=1)
ax.scatter(x,bs,s=70,color=MUTE,zorder=3,label='Bayi lahir di Kanada (1991–2022)')
ax.scatter(x,ps,s=90,color=BLUE,zorder=3,label='Pemain NHL kelahiran Kanada, lahir 1950 ke atas ('+f'{len(m):,}'.replace(',','.')+' orang)')
for i in [0,11]: ax.annotate(f'{ps.iloc[i]:.1f}%'.replace('.',','),(i,ps.iloc[i]),xytext=(0,10 if i==0 else -16),textcoords='offset points',ha='center',color=BLUE,fontsize=10,fontweight='bold')
ax.set_xticks(x); ax.set_xticklabels(BL); ax.set_ylim(5,12); ax.set_ylabel('% dari total')
ax.yaxis.set_major_formatter(lambda v,_:f'{v:.0f}%'); ax.grid(axis='x',visible=False)
ax.legend(loc='upper right',fontsize=9)
ax.set_title('Bayi lahir merata sepanjang tahun, pemain NHL tidak')
subtitle(ax,'Persentase menurut bulan lahir. Pemain lahir Januari hampir dua kali lebih banyak daripada Desember.')
save(fig,F,'bulan-lahir',SRC)
# 2 annotated timeline: Q1 minus Q4 by decade
can2=can.assign(dec=(can.birth_year//10)*10)
t=can2[(can2.dec>=1890)&(can2.dec<=1990)].groupby('dec').q.apply(lambda s:((s==1).mean()-(s==4).mean())*100)
n=can2.dec.value_counts()
print(t.round(1).to_dict())
fig,ax=new(9.4,4.6)
ax.axhline(0,color=INK,lw=1)
ax.fill_between(t.index,0,t.values,where=t.values>0,color=BLUE,alpha=.18,interpolate=True)
ax.fill_between(t.index,0,t.values,where=t.values<0,color=ORANGE,alpha=.18,interpolate=True)
ax.plot(t.index,t.values,color=BLUE,lw=3,marker='o',ms=7)
for d_,v in t.items(): ax.annotate(('0' if round(v)==0 else f'{v:+.0f}'),(d_,v),xytext=(0,9 if v>=0 else -16),textcoords='offset points',ha='center',fontsize=9,color=INK)
ax.annotate('Generasi 1920–1940-an:\nselisihnya nol atau terbalik',(1930,-2.2),xytext=(1903,14),fontsize=9.5,color=SUB,arrowprops=dict(arrowstyle='-',color=MUTE))
ax.annotate('Generasi 1990-an:\n32% lahir Jan–Mar, 15% Okt–Des',(1990,t[1990]),xytext=(1955,19),fontsize=9.5,color=BLUE,arrowprops=dict(arrowstyle='-',color=BLUE))
ax.set_xticks(t.index); ax.set_xticklabels([f'{d}-an' for d in t.index],fontsize=9)
ax.set_ylim(-8,24); ax.set_ylabel('Selisih poin persentase'); ax.grid(axis='x',visible=False)
ax.set_title('Keuntungan lahir awal tahun menguat sejak generasi 1950-an')
subtitle(ax,'% pemain lahir Januari–Maret dikurangi % lahir Oktober–Desember, menurut dekade lahir.')
save(fig,F,'per-generasi',SRC)
# 3 small multiples by country
C=[('CAN','Kanada'),('USA','Amerika Serikat'),('SWE','Swedia'),('FIN','Finlandia'),('RUS','Rusia'),('CZE','Ceko')]
fig,axs=plt.subplots(1,6,figsize=(11,4.2),sharey=True)
for ax,(code,name) in zip(axs,C):
    s=b[(b.birth_country==code)&(b.birth_year>=1950)]
    q=s.q.value_counts(normalize=True).sort_index()*100
    ax.bar(range(4),q.values,color=[BLUE,BLUE,MUTE,MUTE],width=.7)
    ax.axhline(25,color=INK,lw=1,ls=(0,(3,2)))
    for i,v in enumerate(q.values): ax.text(i,v+.8,f'{v:.0f}',ha='center',fontsize=8.5)
    ax.set_xticks(range(4)); ax.set_xticklabels(['K1','K2','K3','K4'],fontsize=8.5)
    ax.set_title(f'{name}\n({len(s):,} pemain)'.replace(',','.'),fontsize=9.5,loc='left')
    ax.grid(axis='x',visible=False); ax.set_ylim(0,40)
    for sp in ['top','right']: ax.spines[sp].set_visible(False)
axs[0].set_ylabel('% pemain')
fig.text(0.01,0.97,'Polanya muncul di semua negara hoki besar',fontsize=14,fontweight='bold',va='top')
fig.text(0.01,0.9,'% pemain NHL lahir 1950 ke atas per kuartal lahir (K1 = Jan–Mar). Garis putus-putus = 25%, bagian yang adil.',fontsize=10,color=SUB,va='top')
fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
fig.subplots_adjust(left=.06,right=.99,top=.66,bottom=.12,wspace=.15)
fig.savefig(f'{REPO}/{F}/per-negara.png',dpi=200); plt.close(fig); print('per-negara 2200 840')
# 4 two panel: adult height and 10+ seasons, born 1950-1985
seas=r.groupby('player_id').season.nunique(); h=r.groupby('player_id').height_in_centimeters.median()
y=can[(can.birth_year>=1950)&(can.birth_year<=1985)].copy(); y['s']=y.player_id.map(seas); y['h']=y.player_id.map(h); y=y.dropna(subset=['s'])
hh=y.groupby('q').h.mean(); ten=y.groupby('q').s.apply(lambda s:(s>=10).mean()*100); nn=y.groupby('q').size()
ci=1.96*np.sqrt(ten/100*(1-ten/100)/nn)*100
print(hh.round(1).tolist(),ten.round(1).tolist(),nn.tolist(),ci.round(1).tolist())
QL=['Jan–Mar','Apr–Jun','Jul–Sep','Okt–Des']
fig,axs=plt.subplots(1,2,figsize=(9.4,4.4),sharey=True)
ax=axs[0]; ax.scatter(hh.values,range(4),s=90,color=AQUA,zorder=3)
for k,v in enumerate(hh.values): ax.text(v+.12,k+.18,f'{v:.1f} cm'.replace('.',','),fontsize=9.5,color=AQUA,fontweight='bold')
ax.set_xlim(181,186); ax.set_title('Tinggi badan saat dewasa',fontsize=11,loc='left')
ax=axs[1]; ax.errorbar(ten.values,range(4),xerr=ci.values,fmt='o',color=MAGENTA,ms=9,ecolor=GRID,elinewidth=4,capsize=0)
for k,v in enumerate(ten.values): ax.text(v+.5,k+.18,f'{v:.0f}%',fontsize=9.5,color=MAGENTA,fontweight='bold')
ax.set_xlim(18,40); ax.set_title('Bermain 10 musim atau lebih',fontsize=11,loc='left')
axs[0].set_yticks(range(4)); axs[0].set_yticklabels([f'Lahir {q}\n({n_} pemain)' for q,n_ in zip(QL,nn.values)])
for ax in axs: ax.grid(axis='y',visible=False); ax.invert_yaxis() if ax is axs[0] else None
fig.text(0.01,0.97,'Yang lahir akhir tahun tidak kalah setelah lolos',fontsize=14,fontweight='bold',va='top')
fig.text(0.01,0.905,'Pemain NHL kelahiran Kanada, lahir 1950–1985. Garis abu-abu = rentang ketidakpastian 95%.',fontsize=10,color=SUB,va='top')
fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
fig.subplots_adjust(left=.17,right=.98,top=.74,bottom=.12,wspace=.08)
fig.savefig(f'{REPO}/{F}/setelah-lolos.png',dpi=200); plt.close(fig); print('setelah-lolos 1880 880')
