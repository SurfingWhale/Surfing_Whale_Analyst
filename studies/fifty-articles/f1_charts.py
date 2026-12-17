import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
from matplotlib.ticker import FuncFormatter, PercentFormatter
F='f1-mudah-ditebak'; SRC='Sumber: f1db (CC BY 4.0), hasil semua Grand Prix kejuaraan dunia 1950–2026. Hitungan sendiri.'
df=pd.read_csv('data/f1_results.csv'); df['pos']=pd.to_numeric(df.pos,errors='coerce'); df['grid']=pd.to_numeric(df.grid,errors='coerce')
w=df[df.pos==1].drop_duplicates(['year','round']).copy()
n=w.groupby('year').size(); top=w.groupby(['year','team']).size().groupby('year').max()/n
tname=w.groupby(['year','team']).size().reset_index().sort_values(0).groupby('year').team.last()
NM={'mclaren':'McLaren','ferrari':'Ferrari','mercedes':'Mercedes','red-bull':'Red Bull','alfa-romeo':'Alfa Romeo','williams':'Williams'}
# 1 dominance per season
fig,ax=new(9,4.8)
c=[ORANGE if v>=0.75 else '#9cc4f0' for v in top.values]
ax.bar(top.index,top.values*100,color=c,width=.8)
for y in [1988,2002,2016,2023]:
    ax.text(y,top[y]*100+2,f'{NM.get(tname[y],tname[y])}\n{y}',ha='center',fontsize=8,color=INK)
ax.axhline(75,color=SUB,lw=.8,ls='--'); ax.text(2028.5,76.5,'75%',fontsize=8,color=SUB,ha='center')
ax.set_ylim(0,112); ax.yaxis.set_major_formatter(PercentFormatter()); ax.grid(axis='x',visible=False)
ax.set_ylabel('Kemenangan tim terkuat musim itu')
ax.set_title('Dominasi satu tim bukan hal baru, tapi 2023 adalah rekornya')
subtitle(ax,'Persentase balapan yang dimenangi tim paling sukses tiap musim. Oranye: 75% atau lebih.')
save(fig,F,'dominasi',SRC)
# 2 pole to win by decade
w['dec']=(w.year//10)*10
pw=w.groupby('dec').apply(lambda g:(g.grid==1).mean())
fig,ax=new(8,4.2)
ax.bar([f'{d}-an' for d in pw.index],pw.values*100,color=[ORANGE if d==2020 else BLUE for d in pw.index],width=.62)
for i,v in enumerate(pw.values): ax.text(i,v*100+1,f'{v*100:.0f}%',ha='center',fontsize=10,fontweight='bold')
ax.set_ylim(0,70); ax.yaxis.set_major_formatter(PercentFormatter()); ax.grid(axis='x',visible=False)
ax.set_ylabel('Balapan dimenangi pembalap dari posisi pertama')
ax.set_title('Pemenang makin sering sudah terlihat sejak hari Sabtu')
subtitle(ax,'Persentase balapan yang dimenangi pembalap yang start dari pole position, per dekade.')
save(fig,F,'pole',SRC+' 2020-an: 2020–2026.')
# 3 cycles after rule changes
fig,ax=new(8,4.4)
for start,end,col,lab in [(2014,2021,BLUE,'Era mesin hibrida, mulai 2014'),(2022,2025,ORANGE,'Era aerodinamika baru, mulai 2022')]:
    ys=list(range(start,end+1)); ax.plot([y-start+1 for y in ys],[top[y]*100 for y in ys],color=col,lw=2.6,marker='o',label=lab)
    off=3 if col==BLUE else -5.5
    for y in ys: ax.text(y-start+1,top[y]*100+(3 if y==2023 else off),f'{top[y]*100:.0f}%',ha='center',fontsize=8.5,color=col)
y=2026; ax.scatter(1,top[y]*100,color=PURPLE,s=70,zorder=3,label='Aturan baru 2026 (musim pertama)'); ax.text(1.12,top[y]*100-1,f'{top[y]*100:.0f}%',fontsize=8.5,color=PURPLE,va='center')
ax.set_xticks(range(1,9)); ax.set_xticklabels([f'Musim {i}' for i in range(1,9)],fontsize=9)
ax.set_ylim(28,108); ax.yaxis.set_major_formatter(PercentFormatter()); ax.grid(axis='x',visible=False)
ax.set_ylabel('Kemenangan tim terkuat'); ax.legend(fontsize=8.5,loc='upper right')
ax.set_title('Aturan baru membuka jarak, lalu jarak itu menyempit')
subtitle(ax,'Persentase kemenangan tim terkuat menurut musim ke berapa sejak perubahan aturan besar.')
save(fig,F,'siklus-aturan',SRC)
# 4 attendance vs dominance
fig,ax=new(8.4,4.6)
yrs=list(range(2018,2027)); dd=[top[y]*100 for y in yrs]
ax.bar(yrs,dd,color=[ORANGE if y==2023 else MUTE for y in yrs],width=.62,label='Kemenangan tim terkuat (%)')
for y,v in zip(yrs,dd): ax.text(y,v+1.5,f'{v:.0f}%',ha='center',fontsize=8.5,color=SUB if y!=2023 else ORANGE)
ax.set_ylim(0,115); ax.yaxis.set_major_formatter(PercentFormatter()); ax.grid(axis='x',visible=False)
ax.set_ylabel('Kemenangan tim terkuat')
a2=ax.twinx(); a2.spines['right'].set_visible(True); a2.grid(False)
a2.plot([2019,2025],[4.16,6.7],color=BLUE,lw=2.6,marker='o',ms=8)
a2.text(2019,4.16+0.35,'4,16 juta\npenonton',ha='center',fontsize=9,color=BLUE,fontweight='bold')
a2.text(2025,6.7+0.35,'6,7 juta\n(rekor)',ha='center',fontsize=9,color=BLUE,fontweight='bold')
a2.set_ylim(0,8.6); a2.set_ylabel('Penonton di sirkuit, juta',color=BLUE); a2.tick_params(axis='y',colors=BLUE)
a2.yaxis.set_major_formatter(FuncFormatter(lambda v,_: f'{v:.0f}'))
ax.set_xticks(yrs); ax.set_title('Penonton terus naik, juga setelah musim paling mudah ditebak')
subtitle(ax,'Batang: dominasi tim terkuat. Garis: total penonton musim 2019 dan 2025 menurut F1.')
save(fig,F,'penonton','Sumber: f1db (CC BY 4.0); penonton dari formula1.com, 19 Des 2019 dan 19 Des 2025.')
print(top.loc[2014:2026].round(3).to_dict()); print(pw.round(3).to_dict())
