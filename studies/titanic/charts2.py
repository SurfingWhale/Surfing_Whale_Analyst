import sys, os, json, numpy as np, pandas as pd
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
exec(open('style.py').read())
D,OUT=sys.argv[1],sys.argv[2]
# ---------- plants
q=pd.read_csv(f'{D}/idn_plants.csv')
stack=(q.latitude.round(4)==-2.5213)&(q.longitude.round(3)==121.357)&(q.name!='Balambano')
q['placed']=np.where(stack,'stacked','ok')
q.loc[stack,'region']='Location unreliable'
q.loc[q.name=='Tenau Kupang','region']='Bali & Nusa Tenggara'
SRC_P='Source: WRI Global Power Plant Database v1.3.0 (2021), 178 Indonesian plants.'
g=q.groupby('region').capacity_mw.sum().sort_values()
fig,ax=new(8,4.6)
ax.barh(g.index,g.values/1000,color=[BLUE if r=='Jawa' else MUTE for r in g.index],height=0.6)
tot=q.capacity_mw.sum()
for r,v in g.items(): ax.annotate(f'{v/1000:.1f} GW · '+(f'{v/tot*100:.0f}%' if v/tot>=0.01 else 'under 1%'),(v/1000,r),xytext=(6,0),textcoords='offset points',va='center',fontsize=10)
ax.set_yticks(range(len(g))); ax.set_yticklabels(['Java' if r=='Jawa' else r for r in g.index])
ax.set_xlim(0,45); ax.grid(axis='y',visible=False); ax.set_xlabel('Listed capacity, GW'); ax.set_title('Three quarters of the listed capacity sits on Java')
save(fig,'power-plants','capacity-by-region',SRC_P)
f=q.groupby('primary_fuel').agg(mw=('capacity_mw','sum'),n=('name','size')).sort_values('mw')
fig,ax=new(8,4.2)
ax.barh(f.index,f.mw/1000,color=[BLUE if x=='Coal' else MUTE for x in f.index],height=0.6)
for x,r in f.iterrows(): ax.annotate(f'{r.mw/1000:.1f} GW, {int(r.n)} plants',(r.mw/1000,x),xytext=(6,0),textcoords='offset points',va='center',fontsize=10)
ax.set_xlim(0,38); ax.grid(axis='y',visible=False); ax.set_xlabel('Listed capacity, GW'); ax.set_title('Coal is 60% of the capacity in the list')
save(fig,'power-plants','capacity-by-fuel',SRC_P)
# map data
col={'Coal':'#257de0','Gas':'#f47230','Hydro':'#00b894','Geothermal':'#00b894','Oil':'#8c8c8c'}
feats=[{'n':r['name'],'f':r.primary_fuel,'mw':round(float(r.capacity_mw),1),'lat':r.latitude,'lon':r.longitude,'c':col[r.primary_fuel],'bad':bool(r.placed=='stacked'),
        'y':(int(r.commissioning_year) if not pd.isna(r.commissioning_year) else None)} for _,r in q.iterrows()]
json.dump(feats,open(f'{D}/plants.json','w'))
q.to_csv(f'{D}/idn_plants_final.csv',index=False)
print(g.round(0).to_dict(), 'stacked', stack.sum(), q[stack].capacity_mw.sum())
