import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
D='data/names/data'
d=pd.read_csv(f'{D}/england_wales_names.csv')
F='nama-bayi'; SRC='Sumber: ONS, nama bayi Inggris dan Wales 1996–2024, via TidyTuesday (2026-06-16)'
def series(n,s):
    return d[(d.Sex==s)&(d.Name==n)].set_index('Year').Number.reindex(range(1996,2025)).fillna(0)
# 1 small multiples
P=[('Elsa','Girl',2014,'Frozen'),('Khaleesi','Girl',2011,'Game of Thrones'),('Rey','Girl',2016,'Star Wars VII'),
   ('Maeve','Girl',2019,'Sex Education'),('Arya','Girl',2011,'Game of Thrones'),('Daphne','Girl',2021,'Bridgerton')]
fig,axs=plt.subplots(2,3,figsize=(11,6.4))
for i,(ax,(n,s,t,src)) in enumerate(zip(axs.flat,P)):
    x=series(n,s); col=ORANGE if i<3 else BLUE
    ax.fill_between(x.index,x.values,color=col,alpha=.15,lw=0); ax.plot(x.index,x.values,color=col,lw=2.2)
    ax.axvline(t-0.5,color=INK,lw=1,ls=(0,(3,3)))
    ax.text(t-0.2,ax.get_ylim()[1]*0.99,src,fontsize=8.5,color=SUB,va='top')
    ax.set_title(n,fontsize=12.5,pad=6); ax.set_xlim(2004,2024); ax.set_xticks([2005,2015,2024])
    ax.text(2024,x[2024],f' {int(x[2024])}',fontsize=9,color=col,va='center',fontweight='bold')
axs[0,0].text(2004,-0.38,'',transform=None)
fig.suptitle('Sebagian nama padam setelah layar, sebagian terus naik',x=0.01,ha='left',fontsize=14,fontweight='bold',y=0.985)
fig.text(0.01,0.925,'Bayi per tahun dengan nama itu. Garis putus: tahun pertama setelah tayang. Atas: padam. Bawah: bertahan.',fontsize=10,color=SUB)
fig.tight_layout(rect=(0,0.04,1,0.91)); 
fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
p=f'{REPO}/{F}/naik-turun.png'; import os; os.makedirs(f'{REPO}/{F}',exist_ok=True); fig.savefig(p,dpi=200); w,h=fig.get_size_inches()*200; plt.close(fig); print(p,int(w),int(h))
# 2 dumbbell before vs peak
L=[('Khaleesi','Girl',2011),('Sansa','Girl',2011),('Rey','Girl',2016),('Moana','Girl',2017),('Merida','Girl',2012),('Mirabel','Girl',2022),
   ('Wednesday','Girl',2023),('Cullen','Boy',2009),('Kylo','Boy',2016),('Elsa','Girl',2014),('Arya','Girl',2011),('Maeve','Girl',2019),('Otis','Boy',2019),
   ('Daphne','Girl',2021),('Eloise','Girl',2021),('Penelope','Girl',2021),('Bella','Girl',2009),('Ada','Girl',2014),('Luna','Girl',2005)]
rows=[]
for n,s,t in L:
    x=series(n,s).clip(lower=1); pre=x[t-1]; pk=x.loc[t:t+4].max(); rows.append((n,pre,pk))
r=pd.DataFrame(rows,columns=['n','pre','pk']).sort_values('pre')
fig,ax=new(9,7.2); y=np.arange(len(r))
for i,row in enumerate(r.itertuples()):
    rare=row.pre<25; col=ORANGE if rare else BLUE
    ax.plot([row.pre,row.pk],[i,i],color=col,lw=2.4,alpha=.5)
    ax.scatter(row.pre,i,s=44,color='white',edgecolor=col,lw=1.8,zorder=3); ax.scatter(row.pk,i,s=60,color=col,zorder=3)
    ax.text(row.pk*1.18,i,f'{int(row.pk):,}'.replace(',','.'),va='center',fontsize=9,color=col)
ax.set_xscale('log'); ax.set_yticks(y); ax.set_yticklabels(r.n); ax.set_xlim(0.8,9000)
ax.set_xticks([1,10,100,1000]); ax.set_xticklabels(['≤2','10','100','1.000'])
ax.axvline(100,color=INK,lw=1,ls=(0,(3,3))); ax.text(105,len(r)-0.4,'100 bayi/tahun',fontsize=9,color=SUB)
ax.scatter([],[],s=44,color='white',edgecolor=SUB,label='tahun sebelum tayang'); ax.scatter([],[],s=60,color=SUB,label='puncak sesudahnya')
ax.legend(loc='lower right',fontsize=9.5)
ax.set_xlabel('Bayi per tahun (skala log)'); ax.grid(axis='y',visible=False)
ax.set_title('Nama yang nyaris nol sebelum tayang tak pernah lewat 200 bayi')
subtitle(ax,'Oranye: di bawah 25 bayi setahun sebelum tayang. Biru: sudah dipakai. Puncak: lima tahun sejak tayang.')
save(fig,F,'sebelum-puncak',SRC)
print(r.to_string())
# 3 top gainers
p=d.pivot_table(index=['Sex','Name'],columns='Year',values='Number').fillna(0)
g=(p[2024]-p[2014]).sort_values(ascending=False).head(20).iloc[::-1]
screen={'Maeve':'Sex Education','Arthur':'Peaky Blinders','Ada':'Peaky Blinders'}
fig,ax=new(9,7.2); y=np.arange(len(g))
cols=[ORANGE if n in screen else (AQUA if n=='Muhammad' else MUTE) for _,n in g.index]
ax.barh(y,g.values,color=cols,height=.7)
for i,((s,n),v) in enumerate(g.items()):
    ax.text(v+25,i,f'+{int(v):,}'.replace(',','.')+(f'  ({screen[n]})' if n in screen else ''),va='center',fontsize=9,color=SUB)
ax.set_yticks(y); ax.set_yticklabels([f'{n} ({"L" if s=="Boy" else "P"})' for s,n in g.index])
ax.set_xlim(0,2900); ax.grid(axis='y',visible=False); ax.set_xlabel('Tambahan bayi per tahun, 2024 dibanding 2014')
ax.set_title('Dari 20 nama yang paling melonjak, cuma dua punya kaitan layar')
subtitle(ax,'Oranye: terkait serial populer. Hijau: Muhammad, nama nomor 1 anak laki-laki 2024.')
save(fig,F,'paling-naik',SRC)
print(g)
# 4 concentration stacked area
rows=[]
for y_,gg in d.groupby('Year'):
    tot=gg.Number.sum(); s=pd.concat([gg[gg.Sex==k].sort_values('Number',ascending=False).Number.reset_index(drop=True) for k in ['Boy','Girl']],axis=1)
    t10=s.head(10).sum().sum(); t100=s.head(100).sum().sum()
    rows.append((y_,t10/tot*100,(t100-t10)/tot*100,100-t100/tot*100,len(gg)))
c=pd.DataFrame(rows,columns=['y','a','b','c','n']).set_index('y')
fig,ax=new(9,5.4)
ax.stackplot(c.index,c.a,c.b,c.c,colors=[BLUE,'#9cc3f0','#e9eef5'],lw=0)
ax.set_xlim(1996,2024); ax.set_ylim(0,100); ax.set_ylabel('% bayi')
for yy,lab,col in [(c.a.iloc[0]/2,'10 nama teratas',  'white'),(c.a.iloc[0]+c.b.iloc[0]/2,'nama ke-11 s.d. 100',INK),(85,'nama lainnya',INK)]:
    ax.text(1997,yy,lab,fontsize=10.5,color=col,va='center',fontweight='bold')
for yr in [1996,2024]:
    ax.text(yr+(0.3 if yr==1996 else -0.3),c.loc[yr,'a']+c.loc[yr,'b']+2,f"{c.loc[yr,'a']+c.loc[yr,'b']:.0f}%",ha='left' if yr==1996 else 'right',fontsize=10,fontweight='bold',color=BLUE)
ax.set_title('Anak Inggris makin jarang bernama sama')
subtitle(ax,'Bagian bayi yang memakai 100 nama teratas (per jenis kelamin).')
save(fig,F,'makin-beragam',SRC)
print(c.round(1).iloc[[0,4,8,12,16,20,24,28]])
