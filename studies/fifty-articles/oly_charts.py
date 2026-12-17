import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np, statsmodels.api as sm
from matplotlib.ticker import FuncFormatter
F='medali-olimpiade'
D='data/oly/'
df=pd.read_csv(D+'model.csv',index_col=0)
df=df[~df.index.isin(['RUS','BLR'])].copy()
X=sm.add_constant(df[['lg']]); mod=sm.GLM(df.total,X,family=sm.families.Poisson()).fit()
df['pred']=mod.predict(X); df['ratio']=df.total/df.pred
print('pseudoR2',1-mod.deviance/mod.null_deviance,'n',len(df),'coef',mod.params.lg)
X2=sm.add_constant(df[['lg','lp']]); m2=sm.GLM(df.total,X2,family=sm.families.Poisson()).fit()
print('with pop pseudoR2',1-m2.deviance/m2.null_deviance, m2.params.to_dict(), m2.pvalues.to_dict())
print(df.loc[['IDN','UZB','THA','PHL','MYS','VNM','IND','KEN','GEO','TUR','MEX','NLD']][['total','pred','gdp','pop']].assign(gdp=lambda x:x.gdp/1e9,pop=lambda x:x['pop']/1e6).round(1))
SRCP='Sumber: tabel medali Paris 2024 (Wikipedia); PDB dan penduduk 2023 (Bank Dunia). Hitungan sendiri.'
NAME={'IDN':'Indonesia','UZB':'Uzbekistan','KEN':'Kenya','GEO':'Georgia','IND':'India','USA':'Amerika Serikat','CHN':'Tiongkok','THA':'Thailand','PHL':'Filipina','MEX':'Meksiko','TUR':'Turki','JPN':'Jepang','NLD':'Belanda','HUN':'Hungaria','GBR':'Inggris Raya','JAM':'Jamaika','PAK':'Pakistan','NGA':'Nigeria','VNM':'Vietnam','BGD':'Bangladesh','FRA':'Prancis','ITA':'Italia','KOR':'Korea Selatan','DEU':'Jerman','EGY':'Mesir','IRN':'Iran','BRA':'Brasil'}
# 1 scatter gdp vs medals
fig,ax=new(9,5.6)
oth=df[~df.index.isin(['IDN'])]
ax.scatter(oth.gdp/1e9,oth.total+0.5,s=22,color='#9cc4f0',edgecolor='none')
xs=np.logspace(np.log10(df.gdp.min()),np.log10(df.gdp.max()),100)
ax.plot(xs/1e9,np.exp(mod.params.const+mod.params.lg*np.log(xs))+0.5,color=SUB,lw=1.2,ls='--')
i=df.loc['IDN']; ax.scatter(i.gdp/1e9,i.total+.5,s=80,color=ORANGE,zorder=3)
ax.annotate('Indonesia: 3 medali\nmodel memperkirakan sekitar 16',(i.gdp/1e9,i.total+.5),xytext=(i.gdp/1e9*0.12,1.6),fontsize=9.5,color=ORANGE,arrowprops=dict(arrowstyle='-',color=ORANGE,lw=.8))
for c,dx,dy in [('UZB',7,2),('KEN',7,-9),('USA',-95,4),('CHN',-70,6),('IND',8,-4),('GEO',-50,8),('MEX',8,-10),('JAM',-55,-4)]:
    r=df.loc[c]; ax.annotate(NAME[c],(r.gdp/1e9,r.total+.5),xytext=(dx,dy),textcoords='offset points',fontsize=8.5,color=INK)
ax.set_xscale('log'); ax.set_yscale('log')
ax.xaxis.set_major_formatter(FuncFormatter(lambda v,_:f'{v:,.0f}'.replace(',','.')))
ax.yaxis.set_major_formatter(FuncFormatter(lambda v,_:f'{v-0.5:,.0f}'.replace(',','.') if v>=1 else '0'))
ax.set_yticks([0.5,1.5,3.5,5.5,10.5,20.5,50.5,100.5]); ax.set_yticklabels(['0','1','3','5','10','20','50','100'])
ax.set_xlabel('PDB 2023, miliar dolar AS (skala log)'); ax.set_ylabel('Medali Paris 2024 (skala log)')
ax.set_title('Uang menjelaskan banyak hal di Olimpiade, kecuali Indonesia')
subtitle(ax,'Tiap titik satu negara. Garis putus-putus: perkiraan medali dari besar ekonomi saja.')
save(fig,F,'pdb-medali',SRCP)
# 2 big countries actual vs predicted
big=df[(df['pop']>50e6)].sort_values('ratio')
big=big[big.index.isin(['IDN','IND','PAK','MEX','PHL','TUR','THA','BRA','JPN','DEU','KOR','FRA','GBR','KEN','EGY','VNM','NGA'])]
fig,ax=new(9,6.2)
y=np.arange(len(big))
ax.barh(y,big.pred,color='#e3eefb',height=.72,label='Perkiraan dari besar ekonomi')
ax.barh(y,big.total,color=[ORANGE if c=='IDN' else BLUE for c in big.index],height=.4,label='Medali sebenarnya')
ax.set_yticks(y); ax.set_yticklabels([NAME.get(c,big.loc[c].NOC if isinstance(big.loc[c].NOC,str) else c) for c in big.index])
for k,c in enumerate(big.index): ax.text(max(big.loc[c].pred,big.loc[c].total)+1.5,k,f'{int(big.loc[c].total)}, perkiraan {big.loc[c].pred:.0f}',va='center',fontsize=8.5,color=SUB)
ax.set_xlim(0,82); ax.grid(axis='y',visible=False); ax.legend(loc='lower right',fontsize=9)
ax.set_xlabel('Medali Paris 2024')
ax.set_title('Indonesia termasuk negara besar yang paling jauh di bawah')
subtitle(ax,'Sebagian negara berpenduduk lebih dari 50 juta. Batang biru tua: medali sebenarnya.')
save(fig,F,'negara-besar',SRCP)
# 3 Indonesia history by discipline
r=pd.read_csv(D+'results.csv',low_memory=False)
r=r[(r.type=='Summer')&r.medal.notna()&~r.event.str.contains(r'\(YOG\)',na=False)]
u=r.drop_duplicates(['year','discipline','event','noc','medal'])
idn=u[u.noc=='INA'].copy()
idn['cab']=idn.discipline.map({'Badminton':'Bulu tangkis','Weightlifting':'Angkat besi','Archery':'Panahan'})
t=idn.groupby(['year','cab']).size().unstack(fill_value=0)
t.loc[2024]={'Bulu tangkis':1,'Angkat besi':1,'Panahan':0}
t.loc[2020,'Bulu tangkis']=2  # Ginting's bronze is missing in the dataset; Wikipedia table has 5 for Tokyo
t['Panjat tebing']=0; t.loc[2024,'Panjat tebing']=1
t.index=t.index.astype(int)
print(t, t.sum(), t.values.sum())
fig,ax=new(9,4.6)
cols={'Bulu tangkis':BLUE,'Angkat besi':ORANGE,'Panahan':AQUA,'Panjat tebing':PURPLE}
bot=np.zeros(len(t)); xs=[str(v) for v in t.index]
for c in ['Bulu tangkis','Angkat besi','Panahan','Panjat tebing']:
    ax.bar(xs,t[c],bottom=bot,color=cols[c],width=.62,label=c); bot+=t[c].values
for k,v in enumerate(bot): ax.text(k,v+.12,str(int(v)),ha='center',fontsize=10,fontweight='bold')
ax.set_ylim(0,7.4); ax.grid(axis='x',visible=False); ax.legend(ncol=4,loc='upper left',fontsize=9)
ax.set_ylabel('Medali'); ax.set_title('Sejak 1988, medali Indonesia hampir selalu dari dua cabang')
subtitle(ax,'Medali Olimpiade musim panas Indonesia per Olimpiade, menurut cabang.')
save(fig,F,'sejarah-indonesia','Sumber: Wikipedia, Indonesia at the Olympics (total per Olimpiade dan per cabang); rincian per tahun dari KeithGalli/Olympics-Dataset.')
# 4 pool sizes Paris
EV={'Atletik':48,'Renang':35,'Gulat':18,'Judo':15,'Menembak':15,'Senam artistik':14,'Dayung':14,'Tinju':13,'Anggar':12,'Balap sepeda trek':12,'Angkat besi':10,'Kano sprint':10,'Layar':10,'Taekwondo':8,'Bulu tangkis':5,'Panjat tebing':4}
COMBAT={'Gulat','Judo','Tinju','Taekwondo'}
pool={k:v*(4 if k in COMBAT else 3) for k,v in EV.items()}
print('pool',pool, 'combat', sum(pool[k] for k in COMBAT), 'idn', pool['Bulu tangkis']+pool['Angkat besi'])
ks=sorted(pool,key=pool.get)
fig,ax=new(8.6,6)
c=[ORANGE if k in ('Bulu tangkis','Angkat besi','Panjat tebing') else (PURPLE if k in COMBAT else '#9cc4f0') for k in ks]
ax.barh(ks,[pool[k] for k in ks],color=c,height=.7)
for j,k in enumerate(ks): ax.text(pool[k]+1.5,j,f'{pool[k]}  ({EV[k]} nomor)',va='center',fontsize=8.5,color=SUB)
ax.set_xlim(0,175); ax.grid(axis='y',visible=False); ax.set_xlabel('Perkiraan medali yang dibagikan di Paris 2024')
ax.set_title('Indonesia memancing di kolam-kolam kecil')
subtitle(ax,'Oranye: cabang medali Indonesia. Ungu: cabang bela diri, dua perunggu per nomor.')
save(fig,F,'kolam-medali','Sumber: jumlah nomor per cabang Paris 2024 (Wikipedia). Medali = nomor x 3, atau x 4 untuk bela diri. Hitungan sendiri.')
