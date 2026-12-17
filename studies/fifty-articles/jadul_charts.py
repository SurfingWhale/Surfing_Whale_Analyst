import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
from matplotlib.patches import Rectangle
from matplotlib.ticker import FuncFormatter
s=pd.read_pickle('data/data7/songs.pkl'); s=s[s.year<=2019].copy()
F='lagu-jadul'; SRC='Sumber: Billboard Hot 100 1959–2019 dan skor popularitas Spotify (sekitar 2021) via TidyTuesday 2021-09-14. Olahan sendiri.'
C={'hi':ORANGE,'mid':BLUE,'lo':'#9DB9E8','miss':MUTE}
LAB={'hi':'Masih sering diputar (skor 60+)','mid':'Kadang diputar (30–59)','lo':'Hampir senyap (di bawah 30)','miss':'Tidak ketemu di Spotify'}
ORDER=['hi','mid','lo','miss']
# 1 waffle 1965 (706 songs -> each square one song? use 706 tiny squares)
t=s[s.year==1965]; cnt=t.cat.value_counts()
fig,ax=new(9.5,5.2); cols=36; i=0
for k in ORDER:
    for _ in range(cnt.get(k,0)):
        r,c=divmod(i,cols); ax.add_patch(Rectangle((c,-r),0.86,0.86,color=C[k])); i+=1
rows=(i-1)//cols+1
ax.set_xlim(-0.5,cols+16); ax.set_ylim(-rows-0.5,1.5); ax.set_aspect('equal'); ax.axis('off')
y0=0.4
for k in ORDER:
    n=cnt.get(k,0); ax.add_patch(Rectangle((cols+1,y0-0.2),0.9,0.9,color=C[k]))
    ax.text(cols+2.4,y0+0.25,f'{LAB[k]}\n{n} lagu ({n/len(t)*100:.1f}%)'.replace('.',','),va='center',fontsize=9,color=INK); y0-=3.2
ax.set_title(f'Dari {len(t)} lagu hit tahun 1965, cuma {cnt["hi"]} yang masih hidup',loc='left')
subtitle(ax,'Satu kotak = satu lagu yang pertama kali masuk Billboard Hot 100 pada 1965.')
save(fig,F,'1965',SRC)
# 2 dense scatter all songs
m=s.dropna(subset=['pop']); rng=np.random.default_rng(3)
fig,ax=new(10,5.8)
x=m['first'].dt.year+m['first'].dt.dayofyear/366
ax.scatter(x,m['pop']+rng.uniform(-.4,.4,len(m)),s=1.2,color=BLUE,alpha=.18,lw=0)
med=m.groupby('year')['pop'].median(); top=m.groupby('year')['pop'].apply(lambda v:v.nlargest(5).mean())
ax.plot(med.index+.5,med.values,color=INK,lw=2.2); ax.plot(top.index+.5,top.values,color=ORANGE,lw=2.2)
ax.text(1961,med.loc[1962]-9,'Lagu tengah-tengah\n(median tiap tahun)',fontsize=9,color=INK)
ax.text(1961,top.loc[1961]+9,'Rata-rata 5 lagu paling diputar tiap tahun',fontsize=9,color=ORANGE)
ax.set_xlim(1959,2020); ax.set_ylim(-3,103); ax.set_ylabel('Skor popularitas Spotify (0–100)')
ax.set_title('Lagu terbaik tiap zaman sama-sama diputar. Bedanya ada di bawah',loc='left')
subtitle(ax,f'{len(m):,}'.replace(',','.')+' lagu Billboard Hot 100 yang ketemu di Spotify, menurut tahun pertama masuk chart. Satu titik = satu lagu.')
save(fig,F,'semua-lagu',SRC)
# 3 stacked area shares by year
ct=pd.crosstab(s.year,s.cat,normalize='index')[ORDER]*100
fig,ax=new(10,5.4)
ax.stackplot(ct.index,[ct[k] for k in ORDER],colors=[C[k] for k in ORDER],lw=0,alpha=.95)
pos={'hi':(2009,14,'white'),'mid':(1995,48,'white'),'lo':(1966,62,INK),'miss':(1963,90,INK)}
for k,(xx,yy,cc) in pos.items(): ax.text(xx,yy,LAB[k],fontsize=9.5,color=cc,ha='center')
ax.set_xlim(1959,2019); ax.set_ylim(0,100); ax.yaxis.set_major_formatter(FuncFormatter(lambda v,p:f'{v:.0f}%'))
ax.set_title('Makin tua angkatannya, makin banyak yang dikubur waktu',loc='left')
subtitle(ax,'Porsi lagu Billboard Hot 100 tiap tahun menurut seberapa sering diputar di Spotify sekarang.')
save(fig,F,'kuburan',SRC)
print(ct.loc[[1960,1970,1980,1990,2000,2010,2015]].round(1))
# 4 dumbbell decades: top10 avg vs median
s['dec']=(s.year//10)*10; m=s.dropna(subset=['pop'])
decs=[1960,1970,1980,1990,2000,2010]
med=m.groupby('dec')['pop'].median().loc[decs]; top=m.groupby('dec')['pop'].apply(lambda v:v.nlargest(10).mean()).loc[decs]
fig,ax=new(9,5); y=np.arange(len(decs))[::-1]
ax.hlines(y,med,top,color=GRID,lw=6)
ax.scatter(med,y,color=INK,s=90,zorder=3,label='Lagu median'); ax.scatter(top,y,color=ORANGE,s=90,zorder=3,label='Rata-rata 10 lagu teratas')
for yy,a_,b_ in zip(y,med,top):
    ax.text(a_-2,yy,f'{a_:.0f}',ha='right',va='center',fontsize=9,color=INK); ax.text(b_+1.5,yy,f'{b_:.0f}',va='center',fontsize=9,color=ORANGE)
ax.set_yticks(y); ax.set_yticklabels([f'{d}-an' for d in decs]); ax.set_xlim(0,105); ax.grid(axis='y',visible=False)
ax.set_xlabel('Skor popularitas Spotify'); ax.legend(loc='lower left',frameon=False,fontsize=9)
ax.set_title('Yang terbaik tidak makin buruk. Yang biasa yang menghilang',loc='left')
subtitle(ax,'Per dekade masuk chart: 10 lagu paling diputar dibanding lagu yang ada di tengah.')
save(fig,F,'puncak-vs-tengah',SRC)
print(pd.DataFrame({'med':med,'top':top}).round(1))
# 5 heatmap decade x peak share still popular
s['pk']=pd.cut(s.peak,[0,1,10,40,100],labels=['Nomor 1','Puncak 2–10','Puncak 11–40','Puncak 41–100'])
hm=s[s.dec.isin(decs)].groupby(['pk','dec'],observed=True).cat.apply(lambda v:(v=='hi').mean()*100).unstack()
fig,ax=new(9.5,4.6)
im=ax.imshow(hm.values,cmap='Oranges',vmin=0,vmax=100,aspect='auto')
for i in range(hm.shape[0]):
    for j in range(hm.shape[1]):
        v=hm.values[i,j]; ax.text(j,i,f'{v:.0f}%',ha='center',va='center',fontsize=10,color='white' if v>55 else INK)
ax.set_xticks(range(len(decs))); ax.set_xticklabels([f'{d}-an' for d in decs]); ax.set_yticks(range(4)); ax.set_yticklabels(hm.index)
ax.grid(False)
for sp in ax.spines.values(): sp.set_visible(False)
ax.set_title('Bahkan lagu nomor satu tahun 60-an kebanyakan sudah dilupakan',loc='left')
subtitle(ax,'Porsi lagu yang masih sering diputar (skor Spotify 60+), menurut posisi puncak di chart dan dekade.')
save(fig,F,'nomor-satu',SRC)
print(hm.round(1)); print(s[s.dec.isin(decs)].groupby(['pk','dec'],observed=True).size().unstack())
