import sys, os, numpy as np, pandas as pd
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
D, OUT = sys.argv[1], sys.argv[2]
INK='#191919'; SUB='#666666'; GRID='#e6e6e6'; MUTE='#b5b5b5'
BLUE='#257de0'; ORANGE='#f47230'; AQUA='#00b894'; YELLOW='#f2a600'; MAGENTA='#ee7fac'
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':11,'text.color':INK,'axes.edgecolor':MUTE,'axes.labelcolor':SUB,
  'xtick.color':SUB,'ytick.color':SUB,'axes.spines.top':False,'axes.spines.right':False,'axes.grid':True,'grid.color':GRID,
  'grid.linewidth':0.8,'axes.axisbelow':True,'figure.facecolor':'white','axes.facecolor':'white','axes.titlelocation':'left',
  'axes.titlesize':14,'axes.titleweight':'bold','axes.titlepad':14})
def new(w=8,h=5): fig,ax=plt.subplots(figsize=(w,h)); return fig,ax
def save(fig,folder,name,src):
    os.makedirs(f'{OUT}/{folder}',exist_ok=True)
    fig.text(0.01,0.01,src,fontsize=8.5,color=SUB,ha='left',va='bottom')
    fig.tight_layout(rect=(0,0.04,1,1)); fig.savefig(f'{OUT}/{folder}/{name}.png',dpi=200); plt.close(fig)
peers=['Indonesia','Vietnam','Thailand','Malaysia','Philippines']

# ---------------- electricity
e=pd.read_csv(f'{D}/owid-energy-data.csv'); i=e[e.country=='Indonesia'].set_index('year').loc[2000:2024]
SRC_E='Source: Our World in Data energy dataset (Ember, Energy Institute). 2024 figures may still be revised.'
other=i[['solar_electricity','wind_electricity','biofuel_electricity','other_renewable_exc_biofuel_electricity']].sum(axis=1)
layers=[('Coal',i.coal_electricity,BLUE),('Gas',i.gas_electricity,ORANGE),('Hydro',i.hydro_electricity,AQUA),('Oil',i.oil_electricity,YELLOW),('Geothermal, bio, solar, wind',other,MAGENTA)]
fig,ax=new()
ys=np.vstack([l[1].values for l in layers]); ax.stackplot(i.index,ys,colors=[l[2] for l in layers],edgecolor='white',linewidth=1.2)
cum=ys.cumsum(axis=0)
for k,(n,s,c) in enumerate(layers):
    mid=(cum[k][-1]-ys[k][-1]/2); ax.annotate(f'{n} {ys[k][-1]:.0f}',(2024,mid),xytext=(6,0),textcoords='offset points',va='center',fontsize=9.5,color=INK)
ax.set_xlim(2000,2024); ax.set_ylabel('TWh generated per year'); ax.set_title('Indonesia’s electricity by source, 2000–2024')
ax.margins(x=0); fig.subplots_adjust(right=0.75)
save(fig,'electricity','mix-2000-2024',SRC_E)

d=(i.select_dtypes("number").loc[2024]-i.select_dtypes("number").loc[2015])
parts=[('Coal',d.coal_electricity),('Gas',d.gas_electricity),('Hydro',d.hydro_electricity),('Bio and geothermal',d.biofuel_electricity+d.other_renewable_exc_biofuel_electricity),('Solar and wind',d.solar_electricity+d.wind_electricity),('Oil',d.oil_electricity)]
fig,ax=new(8,4.6)
names=[p[0] for p in parts][::-1]; vals=[p[1] for p in parts][::-1]
ax.barh(names,vals,color=[BLUE if n=='Coal' else MUTE for n in names],height=0.6)
for n,v in zip(names,vals): ax.annotate(f'{v:+.1f} TWh'.replace('-','−'),(max(v,0),n),xytext=(6,0),textcoords='offset points',va='center',ha='left',fontsize=10)
ax.axvline(0,color=SUB,lw=0.8); ax.grid(axis='y',visible=False); ax.set_xlabel('Change in yearly generation, 2015 to 2024 (TWh)')
ax.set_xlim(-35,125); ax.set_title('Of the 128 TWh added since 2015, coal supplied 104')
save(fig,'electricity','where-growth-came-from',SRC_E)

fig,ax=new(8,5)
for c in peers:
    x=e[e.country==c].set_index('year').loc[2000:2024,'coal_share_elec']
    col=BLUE if c=='Indonesia' else MUTE; lw=2.6 if c=='Indonesia' else 1.6
    ax.plot(x.index,x.values,color=col,lw=lw); ax.annotate(f'{c} {x.iloc[-1]:.0f}%',(2024,x.iloc[-1]),xytext=(6,0),textcoords='offset points',va='center',fontsize=9.5,color=INK)
ax.set_xlim(2000,2024); ax.set_ylim(0,70); ax.set_ylabel('Coal, % of electricity'); ax.set_title('Coal’s share of electricity in five ASEAN countries'); fig.subplots_adjust(right=0.78)
save(fig,'electricity','coal-share-asean',SRC_E)

fig,ax=new(8,4.2)
sw={c:(e[(e.country==c)&(e.year==2024)][['solar_share_elec','wind_share_elec']].sum(axis=1).iloc[0]) for c in peers}
order=sorted(sw,key=sw.get)
ax.barh(order,[sw[c] for c in order],color=[BLUE if c=='Indonesia' else MUTE for c in order],height=0.6)
for c in order: ax.annotate(f'{sw[c]:.1f}%',(sw[c],c),xytext=(6,0),textcoords='offset points',va='center',fontsize=10)
ax.grid(axis='y',visible=False); ax.set_xlabel('Solar and wind, % of electricity in 2024'); ax.set_xlim(0,15); ax.set_title('Solar and wind in 2024: Indonesia is last of the five')
save(fig,'electricity','solar-wind-2024',SRC_E)

# ---------------- CPI
c=pd.read_csv(f'{D}/cpi.csv').replace({'Viet Nam':'Vietnam'})
SRC_C='Source: World Bank consumer price index (annual average), via the datahub.io cpi dataset.'
s=c[c.Country=='Indonesia'].set_index('Year').CPI.loc[2000:2025]
val=1e6*s.iloc[0]/s
fig,ax=new()
ax.fill_between(val.index,val.values/1000,color=BLUE,alpha=0.12,lw=0); ax.plot(val.index,val.values/1000,color=BLUE,lw=2.4)
for y in [2000,2010,2020,2025]:
    ax.plot(y,val[y]/1000,'o',color=BLUE,ms=8,mec='white',mew=2); ax.annotate('Rp1m' if y==2000 else f'Rp{val[y]/1000:,.0f}k',(y,val[y]/1000),xytext=(0,10),textcoords='offset points',ha='center',fontsize=10)
ax.set_ylim(0,1100); ax.set_xlim(1999.5,2025.8); ax.set_ylabel('Buying power, thousand rupiah of 2000')
ax.set_title('What a Rp1 million note from 2000 still buys, year by year')
save(fig,'purchasing-power','rp1-million-since-2000',SRC_C)

kept={k:100*c[c.Country==k].set_index('Year').CPI[2000]/c[c.Country==k].set_index('Year').CPI[2025] for k in peers}
order=sorted(kept,key=kept.get)
fig,ax=new(8,4.2)
ax.barh(order,[kept[k] for k in order],color=[BLUE if k=='Indonesia' else MUTE for k in order],height=0.6)
for k in order: ax.annotate(f'{kept[k]:.0f}%',(kept[k],k),xytext=(6,0),textcoords='offset points',va='center',fontsize=10)
ax.set_xlim(0,100); ax.grid(axis='y',visible=False); ax.set_xlabel('% of year-2000 buying power left in 2025, each in its own currency')
ax.set_title('Money saved in 2000 under the mattress, in five countries')
save(fig,'purchasing-power','asean-kept',SRC_C)

s2=c[c.Country=='Indonesia'].set_index('Year').CPI; yoy=(s2/s2.shift()-1)*100; yoy=yoy.loc[1990:2025]
fig,ax=new(8,4.6)
ax.bar(yoy.index,yoy.values,color=[BLUE if y==1998 else MUTE for y in yoy.index],width=0.75)
ax.annotate('1998: 58.5%',(1998,yoy[1998]),xytext=(8,-4),textcoords='offset points',va='top',fontsize=10)
ax.annotate(f'2025: {yoy[2025]:.1f}%',(2025,yoy[2025]),xytext=(0,6),textcoords='offset points',ha='center',fontsize=9.5)
ax.grid(axis='x',visible=False); ax.set_ylabel('Price rise on the year before, %'); ax.set_title('Indonesia’s yearly inflation, 1990–2025')
save(fig,'purchasing-power','inflation-yearly',SRC_C)

# ---------------- emissions
co=pd.read_csv(f'{D}/owid-co2-data.csv')
SRC_O='Source: Our World in Data CO₂ dataset (Global Carbon Budget 2026; GDP from the Maddison Project, 2011 international $).'
x=co[co.country=='Indonesia'].set_index('year').loc[1990:2022]
fig,ax=new()
for col,lab,clr in [('gdp','GDP',INK),('co2','Fossil CO₂',BLUE)]:
    idx=100*x[col]/x[col].iloc[0]; ax.plot(idx.index,idx.values,color=clr,lw=2.4)
    ax.annotate(f'{lab} {idx.iloc[-1]:.0f}',(2022,idx.iloc[-1]),xytext=(6,6 if col=='gdp' else -8),textcoords='offset points',va='center',fontsize=10)
ax.set_ylabel('Index, 1990 = 100'); ax.set_xlim(1990,2022); fig.subplots_adjust(right=0.82)
ax.set_title('Indonesia’s economy and its fossil CO₂ grew almost in step')
save(fig,'emissions','gdp-vs-co2-index',SRC_O)

fig,ax=new()
for k in peers:
    y=co[co.country==k].set_index('year').loc[1990:2022,'co2_per_gdp']
    clr=BLUE if k=='Indonesia' else MUTE; ax.plot(y.index,y.values,color=clr,lw=2.6 if k=='Indonesia' else 1.6)
    off={'Indonesia':-2,'Thailand':6,'Philippines':0,'Vietnam':0,'Malaysia':0}[k]
    ax.annotate(f'{k} {y.iloc[-1]:.2f}',(2022,y.iloc[-1]),xytext=(6,off),textcoords='offset points',va='center',fontsize=9.5)
ax.set_xlim(1990,2022); ax.set_ylim(0,0.55); ax.set_ylabel('kg of fossil CO₂ per $ of GDP'); fig.subplots_adjust(right=0.8)
ax.set_title('Carbon per dollar of output, 1990–2022')
save(fig,'emissions','co2-per-gdp-asean',SRC_O)

y=co[co.country=='Indonesia'].set_index('year').loc[2000:2025]
fig,ax=new()
ax.bar(y.index,y.co2,color=BLUE,width=0.75,label='Fossil fuels and industry')
ax.bar(y.index,y.land_use_change_co2,bottom=y.co2,color=MUTE,width=0.75,label='Land-use change (estimated)')
ax.legend(frameon=False,loc='upper left'); ax.grid(axis='x',visible=False); ax.set_ylabel('Million tonnes of CO₂')
ax.annotate('2015 fires',(2015,y.co2[2015]+y.land_use_change_co2[2015]),xytext=(0,4),textcoords='offset points',ha='center',fontsize=9.5)
ax.set_title('Which emissions you count changes the story')
save(fig,'emissions','fossil-vs-land-use',SRC_O)

z=co[co.country=='Indonesia'].set_index('year').loc[2000:2025]
fig,ax=new(8,4.6)
oth=z.co2-z.coal_co2
ax.stackplot(z.index,[z.coal_co2,oth],colors=[BLUE,MUTE],edgecolor='white',linewidth=1.2)
ax.annotate(f'Coal {z.coal_co2.iloc[-1]:.0f}',(2025,z.coal_co2.iloc[-1]/2),xytext=(6,0),textcoords='offset points',va='center',fontsize=10)
ax.annotate(f'Oil, gas, cement\nand other {oth.iloc[-1]:.0f}',(2025,z.coal_co2.iloc[-1]+oth.iloc[-1]/2),xytext=(6,0),textcoords='offset points',va='center',fontsize=10)
ax.set_xlim(2000,2025); ax.set_ylabel('Million tonnes of fossil CO₂'); fig.subplots_adjust(right=0.78); ax.margins(x=0)
ax.set_title('Coal’s part of Indonesia’s fossil CO₂, 2000–2025')
save(fig,'emissions','coal-co2',SRC_O)
print('ok')
