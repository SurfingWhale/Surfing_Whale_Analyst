import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
from matplotlib.ticker import FuncFormatter
F='london-marathon'; D='data/lm/'
SRC='Sumber: London Marathon Events lewat TidyTuesday (1981–2020) dan Wikipedia, London Marathon (2021–2027). Hitungan sendiri.'
d=pd.read_csv(D+'london_marathon.csv')[['Year','Applicants','Accepted','Finishers','Raised']]
d=d[d.Year<=2019]
extra=pd.DataFrame([(2021,np.nan,np.nan,35596,np.nan),(2022,350000,np.nan,40619,np.nan),(2023,np.nan,49675,43965,63.0),(2024,578304,65725,53000,67.0),(2025,840318,np.nan,56640,87.3),(2026,1133813,np.nan,np.nan,np.nan),(2027,1338544,np.nan,np.nan,np.nan)],columns=d.columns)
d=pd.concat([d,extra]).set_index('Year')
d.to_csv(D+'lm_all.csv')
fmt=FuncFormatter(lambda v,_:f'{v/1000:,.0f} rb'.replace(',','.') if v<1e6 else f'{v/1e6:.1f} jt'.replace('.',','))
# 1
fig,ax=new(9,4.9)
a=d.Applicants.dropna(); f=d.Finishers.dropna()
ax.plot(a.index,a,color=ORANGE,lw=2.6,marker='o',ms=3,label='Pendaftar undian')
ax.plot(f.index,f,color=BLUE,lw=2.6,marker='o',ms=3,label='Pelari yang finis')
for y,v,c,dy in [(1981,a[1981],ORANGE,(0,12)),(2019,a[2019],ORANGE,(0,10)),(2027,a[2027],ORANGE,(-10,-4)),(2019,f[2019],BLUE,(0,8)),(2025,f[2025],BLUE,(0,8))]:
    ax.annotate(fmt(v,0),(y,v),xytext=dy,textcoords='offset points',ha='right' if dy[0]<0 else 'center',fontsize=8.5,color=c,fontweight='bold')
ax.yaxis.set_major_formatter(fmt); ax.set_ylim(0,1.45e6); ax.legend(loc='upper left',fontsize=9); ax.grid(axis='x',visible=False)
ax.text(2026.3,a[2027]*0.88,'undian\nuntuk 2027',fontsize=8,color=SUB,ha='right')
ax.set_title('Pendaftar naik 67 kali lipat, pelarinya hanya 9 kali')
subtitle(ax,'London Marathon per tahun lomba, 1981–2027. Tahun 2020 dilewati karena pandemi.')
save(fig,F,'pendaftar-pelari',SRC)
# 2 seats per 100 applicants
s=(f/a*100).dropna()
fig,ax=new(9,4.4)
ax.bar(s.index,s,color=[ORANGE if y>=2024 else BLUE for y in s.index],width=.75)
for y in [1981,1990,2000,2010,2019,2024,2025]:
    if y in s.index: ax.text(y,s[y]+.8,f'{s[y]:.0f}',ha='center',fontsize=8.5,color=INK)
ax.set_ylabel('Pelari finis per 100 pendaftar'); ax.grid(axis='x',visible=False); ax.set_xlim(1979.5,2026.5)
ax.set_title('Dari 1 kursi untuk 3 pendaftar, menjadi 1 untuk 15')
subtitle(ax,'Jumlah pelari yang finis dibagi jumlah pendaftar undian. Ini batas atas peluang lewat undian.')
save(fig,F,'peluang',SRC)
print(s.round(1).to_string())
# 3 money raised per finisher
r=(d.Raised*1e6/d.Finishers).dropna()
fig,ax=new(9,4.4)
ax.plot(d.Raised.dropna().index,d.Raised.dropna(),color=AQUA,lw=2.6,marker='o',ms=4)
for y in [2007,2019,2025]:
    ax.annotate(f'{d.Raised[y]:.1f} juta pound'.replace('.',','),(y,d.Raised[y]),xytext=(0,9),textcoords='offset points',ha='center',fontsize=8.5,color=INK,fontweight='bold')
ax.set_ylim(0,100); ax.set_ylabel('Donasi terkumpul (juta pound, nominal)'); ax.grid(axis='x',visible=False); ax.set_xlim(2005.5,2026); ax.set_xticks([2007,2010,2013,2016,2019,2022,2025])
ax.set_title('Kursi yang langka dibayar dengan donasi')
subtitle(ax,'Uang yang dikumpulkan pelari London Marathon untuk amal, 2007–2025, sebelum inflasi.')
save(fig,F,'donasi',SRC)
print(r.round(0).to_string())

# ---- deeper cuts (12 Des, permintaan visual beragam) ----
from matplotlib.patches import Rectangle
L=pd.read_csv(D+'london_marathon.csv')
# slope chart index 2015=100
pts={'Pendaftar':(172888,414168,840318),'Pelari finis':(37793,42549,56640)}
fig,ax=new(8.4,5.2)
xs=[0,1,2]
for (lab,v),col in zip(pts.items(),[ORANGE,BLUE]):
    idx=[x/v[0]*100 for x in v]
    ax.plot(xs,idx,color=col,lw=3,marker='o',ms=8)
    for x,i,raw in zip(xs,idx,v):
        ax.annotate(f"{i:.0f}\n({raw:,.0f})".replace(',','.'),(x,i),xytext=(0,10 if lab=='Pendaftar' else -30),textcoords='offset points',ha='center',fontsize=8.5,color=col)
    ax.text(2.12,idx[-1],lab,color=col,fontsize=10,fontweight='bold',va='center')
ax.set_xticks(xs); ax.set_xticklabels(['2015','2019','2025']); ax.set_xlim(-.3,2.7); ax.set_ylim(0,560)
ax.set_ylabel('Indeks, 2015 = 100'); ax.grid(axis='x',visible=False)
ax.set_title('Setelah 2015, keinginan melesat, pelari naik pelan')
subtitle(ax,'Pendaftar undian dan pelari finis, indeks 2015 = 100. Angka asli dalam kurung.')
save(fig,F,'sejak-2015',SRC)
# waffle + dot strip
L=L[(L.Year<=2019)]; L['noshow']=(1-L.Starters/L.Accepted)*100
r=L[L.Year==2019].iloc[0]
fin=round(r.Finishers/r.Accepted*100); dnf=round((r.Starters-r.Finishers)/r.Accepted*100); ns=100-fin-dnf
fig=plt.figure(figsize=(9.4,5.0)); a1=fig.add_axes([0.03,0.21,0.36,0.58]); a2=fig.add_axes([0.52,0.17,0.45,0.58])
cols=[BLUE]*fin+[YELLOW]*dnf+[MUTE]*ns
for k,cl in enumerate(cols):
    i,j=k%10,k//10; a1.add_patch(Rectangle((i,9-j),.86,.86,color=cl))
a1.set_xlim(0,10); a1.set_ylim(0,10); a1.set_aspect('equal'); a1.axis('off')
a1.text(0,-0.4,f"■ {fin} finis",color=BLUE,fontsize=9.5,va='top'); a1.text(3.2,-0.4,f"■ {dnf} berhenti di jalan",color='#a37000',fontsize=9.5,va='top')
a1.text(0,-1.5,f"■ {ns} tidak datang ke garis start",color=SUB,fontsize=9.5,va='top')
a1.set_title('Dari 100 yang dapat kursi, 2019',fontsize=11,pad=8,loc='left')
a2.scatter(L.Year,L.noshow,color=MUTE,s=26,zorder=3)
a2.scatter([2019],[r.noshow],color=ORANGE,s=40,zorder=4)
a2.axhspan(L[L.Year>=1986].noshow.min(),L[L.Year>=1986].noshow.max(),color=GRID,alpha=.5,lw=0)
a2.set_ylim(0,35); a2.set_xlim(1979,2021); a2.set_ylabel('% yang diterima tapi tidak start'); a2.grid(axis='x',visible=False)
a2.set_title('Setiap tahun sejak 1986: 23% sampai 31%',fontsize=11,pad=8,loc='left')
for s_ in ['top','right']: a2.spines[s_].set_visible(False)
fig.text(0.03,0.95,'Satu dari empat pemenang kursi tidak pernah berlari',fontsize=14,fontweight='bold',va='top')
fig.text(0.03,0.885,'Celah antara niat dan tindakan ada sebelum garis start, bukan di rute.',fontsize=10,color=SUB,va='top')
fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
fig.savefig(f'{REPO}/{F}/tidak-datang.png',dpi=200); plt.close(fig); print('tidak-datang 1880 1000')
print('no-show 2019',r.noshow, 'range since 1986',L[L.Year>=1986].noshow.min(),L[L.Year>=1986].noshow.max(),'fin',fin,dnf,ns)
