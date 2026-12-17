import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
from matplotlib.ticker import PercentFormatter, FuncFormatter
F='everest'; D='data/him/'
SRC='Sumber: The Himalayan Database (lewat TidyTuesday, 2020 dan 2025). Hitungan sendiri.'
Y=pd.read_csv(D+'everest_year.csv',index_col=0)
Y['n']=Y.n_c+Y.n_h; Y['d']=Y.died_c+Y.died_h; Y['s']=Y.succ_c+Y.succ_h
th=lambda v,_:f'{v:,.0f}'.replace(',','.')
# 1 people per year
y=Y.loc[1980:2024]
fig,ax=new(9,4.6)
ax.bar(y.index,y.n_c,color=BLUE,width=.8,label='Pendaki pembayar dan anggota ekspedisi')
ax.bar(y.index,y.n_h,bottom=y.n_c,color='#9cc4f0',width=.8,label='Staf yang dibayar, kebanyakan Sherpa')
for yr,t in [(2014,'Longsor\n2014'),(2015,'Gempa\n2015'),(2020,'Pandemi\n2020')]:
    ax.text(yr,max(Y.loc[yr,'n'],180)+40,t,ha='center',fontsize=8,color=SUB)
ax.yaxis.set_major_formatter(FuncFormatter(th)); ax.grid(axis='x',visible=False); ax.set_ylim(0,1500)
ax.legend(loc='upper left',fontsize=9); ax.set_ylabel('Orang di ekspedisi Everest')
ax.set_title('Everest tiga kali lebih ramai dibanding tahun 1990-an')
subtitle(ax,'Jumlah orang yang terdaftar dalam ekspedisi ke Everest per tahun, 1980–2024.')
save(fig,F,'makin-ramai',SRC)
# 2 period comparison
P=[('1990-an',1990,1999),('2000-an',2000,2009),('2010-an',2010,2019),('2021–2024',2021,2024)]
rows=[]
for lab,a,b in P:
    s=Y.loc[a:b]; rows.append((lab,s.n.mean(),s.s.sum()/s.n.sum()*100,s.d.sum()/s.n.sum()*100,s.d.sum()/s.s.sum()*100))
R=pd.DataFrame(rows,columns=['p','n','succ','death','dps']).set_index('p'); print(R.round(2))
fig,axs=new(10,4.4,ncols=2)
ax=axs[0]; ax.bar(R.index,R.succ,color=AQUA,width=.6)
for i,v in enumerate(R.succ): ax.text(i,v+1.5,f'{v:.0f}%',ha='center',fontweight='bold',fontsize=10)
ax.set_ylim(0,75); ax.yaxis.set_major_formatter(PercentFormatter()); ax.grid(axis='x',visible=False)
ax.set_title('Yang sampai ke puncak',fontsize=12,pad=10)
ax=axs[1]; ax.bar(R.index,R.dps,color=ORANGE,width=.6)
for i,v in enumerate(R.dps): ax.text(i,v+.15,f'{v:.1f}'.replace('.',','),ha='center',fontweight='bold',fontsize=10)
ax.set_ylim(0,8); ax.grid(axis='x',visible=False)
ax.set_title('Kematian per 100 orang yang sampai puncak',fontsize=12,pad=10)
fig.suptitle('Lebih banyak yang sampai puncak, jauh lebih sedikit yang meninggal',x=0.01,ha='left',fontsize=14,fontweight='bold')
save(fig,F,'makin-aman',SRC+' Semua orang di ekspedisi, termasuk staf.')
# 3 death rate per year with labels
y=Y.loc[1990:2024].drop(2020)
rate=y.d/y.n*100
fig,ax=new(9,4.6)
ax.plot(rate.index,rate.values,color=SUB,lw=1.2)
ax.scatter(rate.index,rate.values,s=[max(8,v*12) for v in y.d],color=[ORANGE if yr in (1996,2014,2019,2023) else '#9cc4f0' for yr in rate.index],zorder=3)
for yr,dy in [(1996,.25),(2014,.25),(2019,.3),(2023,.3)]:
    ax.text(yr,rate[yr]+dy,f'{yr}: {int(y.d[yr])} meninggal\ndari {int(y.n[yr]):,}'.replace(',','.')+' orang',ha='center',fontsize=8.5,color=INK)
ax.axhline((Y.loc[1990:1999].d.sum()/Y.loc[1990:1999].n.sum()*100),xmin=0,xmax=.3,color=ORANGE,ls='--',lw=1)
ax.text(1990,1.95,'rata-rata 1990-an: 1,8',fontsize=8.5,color=ORANGE)
ax.set_ylim(0,4.6); ax.set_ylabel('Meninggal per 100 orang'); ax.grid(axis='x',visible=False)
ax.yaxis.set_major_formatter(FuncFormatter(lambda v,_:f'{v:.0f}'))
ax.set_title('Musim antrean 2019 lebih aman dari rata-rata 1990-an')
subtitle(ax,'Kematian per 100 orang di ekspedisi Everest. Ukuran titik: jumlah yang meninggal. 2020 tidak ditampilkan.')
save(fig,F,'antrean',SRC)
# 4 cause of death by role
m=pd.read_csv(D+'2020_2020-09-22_members.csv'); ev=m[(m.peak_name=='Everest')&(m.year>=1990)&m.died]
grp={'Avalanche':'Longsor salju dan es','Icefall collapse':'Longsor salju dan es','Falling rock / ice':'Longsor salju dan es','Crevasse':'Jatuh atau terperosok','Fall':'Jatuh atau terperosok',
 'AMS':'Tubuh menyerah: penyakit ketinggian, kelelahan, kedinginan','Exhaustion':'Tubuh menyerah: penyakit ketinggian, kelelahan, kedinginan','Exposure / frostbite':'Tubuh menyerah: penyakit ketinggian, kelelahan, kedinginan','Illness (non-AMS)':'Lainnya','Disappearance (unexplained)':'Lainnya','Other':'Lainnya','Unknown':'Lainnya'}
ev=ev.assign(g=ev.death_cause.map(grp))
ct=pd.crosstab(ev.g,ev.hired); ct.columns=['Pendaki','Staf yang dibayar']; print(ct, ct.sum())
order=['Longsor salju dan es','Jatuh atau terperosok','Tubuh menyerah: penyakit ketinggian, kelelahan, kedinginan','Lainnya']
sh=(ct/ct.sum()*100).loc[order]
fig,ax=new(9,3.6)
cols=[ORANGE,YELLOW,BLUE,'#cfcfcf']; left=np.zeros(2)
for k,c in zip(order,cols):
    ax.barh(['Staf yang dibayar','Pendaki'],[sh.loc[k,'Staf yang dibayar'],sh.loc[k,'Pendaki']],left=left,color=c,height=.55,label=k.split(':')[0])
    for j,(role) in enumerate(['Staf yang dibayar','Pendaki']):
        v=sh.loc[k,role]
        if v>7: ax.text(left[j]+v/2,j,f'{v:.0f}%',ha='center',va='center',color='white',fontweight='bold',fontsize=10)
    left+=[sh.loc[k,'Staf yang dibayar'],sh.loc[k,'Pendaki']]
ax.set_xlim(0,100); ax.xaxis.set_major_formatter(PercentFormatter()); ax.grid(visible=False)
ax.legend(ncol=4,loc='upper center',bbox_to_anchor=(.5,-.12),fontsize=8.5)
ax.set_yticks([0,1]); ax.set_yticklabels([f'Staf dibayar ({ct["Staf yang dibayar"].sum()})',f'Pendaki ({ct["Pendaki"].sum()})'])
ax.set_title('Sherpa meninggal karena gunung, pendaki karena tubuh')
subtitle(ax,'Penyebab kematian di Everest 1990–2019. Dalam kurung: jumlah yang meninggal.')
save(fig,F,'penyebab',SRC)
