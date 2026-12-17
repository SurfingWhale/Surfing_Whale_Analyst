import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
D='data/food/data'
d=pd.read_csv(f'{D}/food_security.csv'); i=d[d.Area=='Indonesia']
F='gizi-indonesia'; SRC='Sumber: FAO, Suite of Food Security Indicators, via TidyTuesday (2025-10-14)'
def s(item): return i[i.Item==item].set_index('Year_End').Value
UN='Prevalence of undernourishment (percent) (3-year average)'; OB='Prevalence of obesity in the adult population (18 years and older) (percent)'
ST='Percentage of children under 5 years of age who are stunted (modelled estimates) (percent)'; AN='Prevalence of anemia among women of reproductive age (15-49 years) (percent)'
# 1 crossing lines
un,ob=s(UN),s(OB)
fig,ax=new(9,5.2)
ax.plot(un.index,un.values,color=ORANGE,lw=2.6); ax.plot(ob.index,ob.values,color=PURPLE,lw=2.6)
ax.text(2007.2,un[2007]+0.6,'Kurang makan (seluruh penduduk)',color=ORANGE,fontsize=10.5,fontweight='bold')
ax.text(2022.3,ob[2022],f'Obesitas dewasa\n{ob[2022]:.1f}%'.replace('.',','),color=PURPLE,fontsize=10,fontweight='bold',va='center')
ax.text(2024.3,un[2024],f'{un[2024]:.1f}%'.replace('.',','),color=ORANGE,fontsize=10,fontweight='bold',va='center')
ax.scatter([2016],[7.45],s=160,facecolor='none',edgecolor=INK,lw=1.2); ax.text(2016,9.6,'garis bersilang\nsekitar 2016',ha='center',fontsize=9.5,color=INK)
ax.set_xlim(2005,2026.5); ax.set_ylim(0,20); ax.set_ylabel('% penduduk'); ax.set_xticks([2005,2010,2015,2020,2024])
ax.set_title('Di Indonesia, obesitas sudah menyalip kurang makan')
subtitle(ax,'Prevalensi kurang gizi (rata-rata 3 tahun) dan obesitas dewasa 18 tahun ke atas.')
save(fig,F,'bersilang',SRC)
# 2 diverging change bars
items=[('Kurang makan',UN,2007,2024),('Anak pendek (stunting)',ST,2005,2024),('Anemia perempuan 15–49',AN,2005,2023),
 ('Obesitas dewasa',OB,2005,2022),('Protein hewani per orang','Average supply of protein of animal origin (g/cap/day) (3-year average)',2007,2022),
 ('Lemak per orang','Average fat supply (g/cap/day) (3-year average)',2007,2022),('Kalori per orang','Dietary energy supply used in the estimation of the prevalence of undernourishment (kcal/cap/day) (3-year average)',2007,2024)]
rows=[]
for lab,it,a,b in items:
    x=s(it); rows.append((lab,x[a],x[b],(x[b]/x[a]-1)*100,a,b))
r=pd.DataFrame(rows,columns=['lab','a','b','chg','ya','yb'])
fig,ax=new(9,5.4); y=np.arange(len(r))[::-1]
cols=[AQUA,AQUA,YELLOW,PURPLE,BLUE,BLUE,BLUE]
ax.barh(y,r.chg,color=cols,height=.62); ax.axvline(0,color=INK,lw=1)
for yy,row in zip(y,r.itertuples()):
    t=f'{row.chg:+.0f}%  ({row.ya}–{str(row.yb)[2:]})'.replace('-','−')
    ax.text(row.chg+4 if row.chg>0 else 4,yy,t,va='center',ha='left',fontsize=9.5,color=SUB)
ax.set_yticks(y); ax.set_yticklabels(r.lab); ax.set_xlim(-100,270); ax.grid(axis='y',visible=False)
ax.set_xlabel('Perubahan relatif'); ax.set_xticks([-100,-50,0,50,100,150,200,250]); ax.set_xticklabels(['−100%','−50%','0','+50%','+100%','+150%','+200%','+250%'])
ax.set_title('Kurang makan turun cepat. Anemia hampir tidak bergerak')
subtitle(ax,'Perubahan indikator gizi Indonesia dari awal sampai akhir data.')
save(fig,F,'perubahan',SRC)
print(r.round(1))
# 3 plate: share of energy from cereals/roots + fat/protein 2007 vs 2022
cer=s('Share of dietary energy supply derived from cereals, roots and tubers (percent) (3-year average)')
fat=s('Average fat supply (g/cap/day) (3-year average)'); prot=s('Average protein supply (g/cap/day) (3-year average)'); kc=s('Dietary energy supply used in the estimation of the prevalence of undernourishment (kcal/cap/day) (3-year average)')
fig,axs=plt.subplots(1,2,figsize=(9,4.8))
for ax,yr in zip(axs,[2007,2022]):
    c=cer[yr]; fk=fat[yr]*9/kc[yr]*100; oth=100-c
    vals=[c,oth]; ax.pie(vals,colors=[YELLOW,BLUE],startangle=90,counterclock=False,wedgeprops=dict(width=0.36,edgecolor='white',linewidth=2))
    ax.text(0,0.08,f'{c:.0f}%',ha='center',fontsize=22,fontweight='bold',color=YELLOW); ax.text(0,-0.2,'dari nasi, umbi\ndan serealia',ha='center',fontsize=9,color=SUB,va='top')
    ax.set_title(f'{yr}',loc='center',fontsize=14,pad=6)
    ax.text(0,-1.32,f'{kc[yr]:,.0f} kkal/hari · lemak {fat[yr]:.0f} g'.replace(',','.'),ha='center',fontsize=9.5,color=INK)
fig.suptitle('Piring Indonesia makin sedikit nasi, makin banyak yang lain',x=0.01,ha='left',fontsize=14,fontweight='bold',y=0.98)
fig.text(0.01,0.89,'Bagian energi dari serealia, akar dan umbi (kuning). Biru: sumber energi lain. Rata-rata 3 tahun.',fontsize=10,color=SUB)
fig.tight_layout(rect=(0,0.05,1,0.87)); fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
p=f'{REPO}/{F}/piring.png'; fig.savefig(p,dpi=200); w,h=fig.get_size_inches()*200; plt.close(fig); print(p,int(w),int(h))
print(cer[[2007,2022]],fat[[2007,2022]],prot[[2007,2022]],kc[[2007,2022]])
# 4 scatter stunting vs undernourishment, all countries
def latest(item,yr): x=d[(d.Item==item)&(d.Year_End==yr)].dropna(subset=['Value']); return x.groupby('Area').Value.last()
t=pd.concat([latest(ST,2024),latest(UN,2024)],axis=1,keys=['st','un']).dropna()
agg='Africa|Asia|World|Europe|America|Oceania|countries|Caribbean|Melanesia|Micronesia|Polynesia|Australia and|income|States|Union|Developing|Developed|Least|Small|Land|Net|region'
t=t[~t.index.str.contains(agg,regex=True)|t.index.isin(['South Africa','Central African Republic'])]
t=t[t.un<45]
fig,ax=new(9,6)
ax.scatter(t.un,t.st,s=26,color=MUTE,alpha=.8,lw=0)
b=np.polyfit(t.un,t.st,1); xx=np.linspace(2.5,t.un.max(),50); ax.plot(xx,np.polyval(b,xx),color=SUB,lw=1.2,ls=(0,(4,3)))
hl={'Indonesia':ORANGE,'Viet Nam':BLUE,'Thailand':BLUE,'Philippines':BLUE,'Malaysia':BLUE,'Sri Lanka':AQUA,'Ghana':AQUA,'Peru':AQUA}
nm={'Viet Nam':'Vietnam','Thailand':'Thailand','Philippines':'Filipina','Malaysia':'Malaysia','Sri Lanka':'Sri Lanka','Ghana':'Ghana','Peru':'Peru','Indonesia':'Indonesia'}
off={'Indonesia':(0.5,1.2),'Viet Nam':(0.5,-1.8),'Thailand':(-0.4,0.9),'Philippines':(0.5,0.8),'Malaysia':(0.5,0.8),'Sri Lanka':(0.5,-1.8),'Ghana':(0.5,0.6),'Peru':(0.6,0.3)}
for c,col in hl.items():
    if c in t.index:
        ax.scatter(t.loc[c,'un'],t.loc[c,'st'],s=70 if c=='Indonesia' else 46,color=col,zorder=3)
        ax.text(t.loc[c,'un']+off[c][0],t.loc[c,'st']+off[c][1],nm[c],ha='right' if off[c][0]<0 else 'left',fontsize=10 if c=='Indonesia' else 9,color=col,fontweight='bold' if c=='Indonesia' else 'normal')
ax.set_xlabel('% penduduk kurang makan (2022–2024)'); ax.set_ylabel('% balita pendek (stunting), 2024')
ax.set_title('Kalori cukup tidak otomatis membuat anak tumbuh tinggi')
subtitle(ax,f'{len(t)} negara. Garis putus: tren umum. Indonesia jauh di atasnya.')
save(fig,F,'antarnegara',SRC)
r_=np.corrcoef(t.un,t.st)[0,1]; pred=np.polyval(b,t.loc['Indonesia','un']); print('r',r_,'pred',pred,len(t))
sim=t[(t.un>=5)&(t.un<=8)]; print(sim.sort_values('st').to_string()); print(sim.st.median(), len(sim), (sim.st<22.6).mean())
