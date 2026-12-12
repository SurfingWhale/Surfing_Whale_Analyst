import sys; sys.path.insert(0,'/tmp/sw5/scripts')
from style import *
import numpy as np
# ---------- MINIMARKET ----------
F='minimarket'
pop={'IDN':285721236,'JPN':123366734,'KOR':51684564,'THA':71619863}
rows=[('South Korea\n(all chains, 2024)',51751065/54852),('Taiwan\n(all chains, 2023)',1703),('Japan\n(all chains, 2025)',pop['JPN']/56054),
      ('Thailand\n(7-Eleven only, 2025)',pop['THA']/15945),('Indonesia\n(Indomaret, Alfamart,\nAlfamidi, 2025)',pop['IDN']/(23195+21120+2507))]
fig,ax=new(8.5,5)
labs=[r[0] for r in rows][::-1]; v=[r[1] for r in rows][::-1]
ax.barh(labs,v,color=[ORANGE,MUTE,BLUE,BLUE,BLUE],height=0.6)
for i,x in enumerate(v): ax.text(x+80,i,f'1 store per {x:,.0f} people',va='center',fontsize=9.5)
ax.set_xlim(0,8200); ax.set_xlabel('People per store (fewer = denser)')
ax.set_title('People per convenience store')
save(fig,F,'people-per-store','Data: Japan Franchise Association; Korea industry count from MOTIE data (Asia Economy); Taiwan MOEA (Focus Taiwan); CP ALL; Databoks/Katadata; World Bank population. Counts are not all like for like.')
print('ppl',[(r[0].split(chr(10))[0],round(r[1])) for r in rows])
# K2 growth vs saturation
fig,ax=new(8.5,4.8)
ax.plot([2022,2023,2024],[21251,22456,23107],color=ORANGE,marker='o',lw=2.2,label='Indomaret (Indonesia)')
ax.plot([2023,2024,2025],[19087,round(21120/1.0497),21120],color=YELLOW,marker='o',lw=2.2,label='Alfamart (Indonesia)')
ax.plot([2023,2024],[54875/2.4,54852/2.4],color=BLUE,lw=0,marker=None)
ax.set_ylabel('Stores'); ax.set_xticks([2022,2023,2024,2025])
for x,y in [(2022,21251),(2024,23107),(2023,19087),(2025,21120)]: ax.annotate(f'{y:,}',(x,y),xytext=(0,7),textcoords='offset points',ha='center',fontsize=9)
ax.set_ylim(18000,24500); ax.legend(frameon=False,loc='upper left')
ax.set_title('Indonesia is still adding a thousand stores a year')
ax.text(2022.02,18350,'Japan and Korea have stopped growing: Japan 55,736 → 56,054 stores (2024 → 2025);\nKorea 54,875 → 54,852 (2023 → 2024), its first fall in 36 years.',fontsize=8.8,color=SUB)
save(fig,F,'store-growth','Data: Bisnis.com (Indomaret 2022–24; Alfamart end-2023); Databoks/Katadata (Alfamart end-2025, +4.97%, so 2024 is derived); JFA; Asia Economy. Alfamart also closed 300–400 stores in 2024.')
# K3 where people buy essentials
ch=[('Warung / traditional shop',53),('Alfamart',48),('Indomaret',47),('Traditional market',43),('Superindo',27),('Alfamidi',25),('Hypermart',23)]
fig,ax=new(8,4.6)
ax.barh([c[0] for c in ch][::-1],[c[1] for c in ch][::-1],color=[MUTE,MUTE,MUTE,AQUA,BLUE,BLUE,ORANGE],height=0.6)
for i,c in enumerate(ch[::-1]): ax.text(c[1]+0.8,i,f'{c[1]}%',va='center',fontsize=9.5)
ax.set_xlim(0,62); ax.set_xlabel('% of offline shoppers who buy daily essentials there (several answers allowed)',fontsize=10)
ax.set_title('The warung is still the first stop')
save(fig,F,'where-we-buy','Data: Snapcart survey, 2026, 621 regular offline shoppers, as reported by Databoks/Katadata.')
# K4 Japan konbini year
sales=12058.3e9; spend=737.9; stores=56054
visits=sales/spend; per_store_day=visits/365/stores; per_person=visits/pop['JPN']
print('japan visits',round(visits/1e9,2),'bn; per store/day',round(per_store_day),'; per person/yr',round(per_person,1))
fig,ax=new(8,5); ax.axis('off')
items=[(f'{visits/1e9:.1f} billion','visits in 2025'),(f'{per_person:.0f}','visits per person a year, about {:.1f} a week'.format(per_person/52)),(f'{per_store_day:,.0f}','customers per store, per day'),('¥738','spent per visit, on average')]
for i,(big,small) in enumerate(items):
    x=0.02+(i%2)*0.5; y=0.78-(i//2)*0.47
    ax.text(x,y,big,fontsize=26,fontweight='bold',color=[BLUE,ORANGE,BLUE,BLUE][i],transform=ax.transAxes,va='center')
    ax.text(x,y-0.15,small,fontsize=10.5,color=SUB,transform=ax.transAxes,va='center')
ax.set_title('A year of konbini in Japan, worked out')
save(fig,F,'konbini-year','Data: Japan Franchise Association 2025 (sales ¥12,058.3bn, ¥737.9 per customer, 56,054 stores); World Bank population. Visits = sales ÷ spend per visit.')
# ---------- COMMUTE ----------
F='commute'
c=[('Manila',31.75,143),('Bandung',32.43,129),('Medan',31.92,132),('Surabaya',27.9,94),('Tokyo',27.52,100),('Jakarta',26.32,125),('Bangkok',22.98,115),('Singapore',21.35,81),('Kuala Lumpur',17.92,84)]
c=sorted(c,key=lambda r:r[2])
idn={'Jakarta','Bandung','Medan','Surabaya'}
fig,(a1,a2)=plt.subplots(1,2,figsize=(9.5,5),sharey=True)
names=[r[0] for r in c]; cols=[ORANGE if n in idn else MUTE for n in names]
a1.barh(names,[r[1] for r in c],color=cols,height=0.6); a1.set_title('Minutes to drive 10 km',fontsize=11.5)
for i,r in enumerate(c): a1.text(r[1]+0.4,i,f'{int(r[1])}:{int(round((r[1]%1)*60)):02d}',va='center',fontsize=9)
a2.barh(names,[r[2] for r in c],color=cols,height=0.6); a2.set_title('Hours lost in rush hour, per year',fontsize=11.5)
for i,r in enumerate(c): a2.text(r[2]+2,i,f'{r[2]}',va='center',fontsize=9)
a1.set_xlim(0,40); a2.set_xlim(0,170)
fig.suptitle('Four Indonesian cities among the slowest in the region (2025)',x=0.02,ha='left',fontweight='bold',fontsize=14)
save(fig,F,'cities','Data: TomTom Traffic Index 2025, city pages. Driving only; trains, walking and motorbikes are not in it.')
# C2 BPS commute time
fig,ax=new(8,4.2)
labs=['Under 30 minutes','30 to 59 minutes','An hour or more']; v=[100-38.7-35.5,38.7,35.5]
ax.bar(labs,v,color=[MUTE,BLUE,ORANGE],width=0.55)
for i,x in enumerate(v): ax.text(i,x+1,f'{x:.1f}%',ha='center',fontsize=11)
ax.set_ylim(0,48); ax.set_ylabel('% of Jabodetabek commuters')
ax.set_title('One in three Jabodetabek commuters needs an hour or more')
save(fig,F,'commute-time','Data: BPS Jabodetabek Commuter Survey 2023, as reported by Tirto. The "under 30" share is the remainder.')
# C3 lifetime
mins=[30,45,60,90]; days=240; yrs=35
wy=[2*m/60*days*yrs/(16*365) for m in mins]
fig,ax=new(8.5,4.8)
ax.bar([f'{m} min\neach way' for m in mins],wy,color=[MUTE,BLUE,BLUE,ORANGE],width=0.55)
for i,x in enumerate(wy): ax.text(i,x+0.08,f'{x:.1f} years',ha='center',fontsize=11)
ax.set_ylabel('Waking years spent commuting'); ax.set_ylim(0,5.2)
ax.set_title('A working life on the road, in waking years')
save(fig,F,'lifetime','Own calculation: 2 trips a day, 240 working days a year, 35 working years, 16 waking hours a day. Scenarios, not measurements.')
print('waking years',[round(x,2) for x in wy], 'hours/yr', [2*m/60*days for m in mins])
# ---------- MOTORBIKES ----------
F='motorbikes'
data=[('Viet Nam',70113559/97468029*1000,17.7),('Indonesia',121602401/273753191*1000,11.3),('Thailand',21864326/71601103*1000,25.4),('Philippines',8070821/113880328*1000,9.7)]
fig,(a1,a2)=plt.subplots(1,2,figsize=(9.5,4.6),sharey=True)
names=[d[0] for d in data][::-1]
a1.barh(names,[d[1] for d in data][::-1],color=BLUE,height=0.55); a1.set_title('Registered motorbikes per 1,000 people',fontsize=11.5)
for i,d in enumerate(data[::-1]): a1.text(d[1]+10,i,f'{d[1]:.0f}',va='center',fontsize=9.5)
a2.barh(names,[d[2] for d in data][::-1],color=ORANGE,height=0.55); a2.set_title('Road deaths per 100,000 people',fontsize=11.5)
for i,d in enumerate(data[::-1]): a2.text(d[2]+0.4,i,f'{d[2]}',va='center',fontsize=9.5)
a1.set_xlim(0,850); a2.set_xlim(0,30)
fig.suptitle('More motorbikes does not mean more deaths',x=0.02,ha='left',fontweight='bold',fontsize=14)
save(fig,F,'bikes-vs-deaths','Data: WHO Global status report on road safety 2023, country profiles (2021). Registered counts include bikes no longer on the road.')
print('bikes/1000',[(d[0],round(d[1])) for d in data])
rep=[('Japan',3205,3304),('Malaysia',4539,4680),('Thailand',16957,18218),('Indonesia',25266,31063),('Philippines*',8746,11062),('Viet Nam',5699,17229)]
fig,ax=new(8.5,4.8)
names=[r[0] for r in rep]; sh=[r[1]/r[2]*100 for r in rep]
ax.barh(names[::-1],[100]*len(rep),color=GRID,height=0.6)
ax.barh(names[::-1],sh[::-1],color=[ORANGE if s<60 else BLUE for s in sh[::-1]],height=0.6)
for i,r in enumerate(rep[::-1]): ax.text(101,i,f'{r[1]:,} reported of ~{r[2]:,} estimated ({r[1]/r[2]*100:.0f}%)',va='center',fontsize=9)
ax.set_xlim(0,175); ax.set_xticks([0,25,50,75,100]); ax.set_xlabel('Reported deaths as % of WHO estimate')
ax.set_title('Official counts miss a lot of road deaths')
save(fig,F,'counted-deaths','Data: WHO Global status report on road safety 2023, country profiles. 2021, except *Philippines reported count is 2020.')
fig,ax=new(8,4.2)
ax.bar(['Riders','Passengers'],[27,21],color=MUTE,width=0.35,label='Before the law')
ax.bar([0.38,1.38],[99,99],color=AQUA,width=0.35,label='After the law')
for x,v in [(0,27),(1,21),(0.38,99),(1.38,99)]: ax.text(x,v+2,f'{v}%',ha='center',fontsize=10)
ax.set_xticks([0.19,1.19]); ax.set_xticklabels(['Riders','Passengers']); ax.grid(axis='x',visible=False); ax.set_ylim(0,115); ax.set_ylabel('Wearing a helmet (%)')
ax.legend(frameon=False,loc='upper left',bbox_to_anchor=(0,1.02),ncol=2)
ax.set_title('Da Nang, Viet Nam: helmets before and after the 2007 law')
save(fig,F,'helmet-law','Data: Passmore et al., Bulletin of the WHO 88(10), 2010. Da Nang observations, not national figures.')
# ---------- KOREA ----------
F='korea-births'
pts=[(1970,4.53),(1983,2.06),(2000,1.48),(2010,1.23),(2015,1.24),(2023,0.72),(2024,0.75),(2025,0.80)]
fig,ax=new(8.5,4.8)
ax.plot([p[0] for p in pts],[p[1] for p in pts],color=MUTE,lw=1.2,ls='--')
ax.scatter([p[0] for p in pts],[p[1] for p in pts],color=[BLUE]*5+[ORANGE]*3,s=45,zorder=3)
offs={2023:(-14,-16),2024:(0,10),2025:(14,-16)}
for x,y in pts: ax.annotate(f'{y:.2f}',(x,y),xytext=offs.get(x,(0,8)),textcoords='offset points',ha='center',fontsize=9.5)
ax.axhline(2.1,color=AQUA,lw=1,ls=':'); ax.text(1990,2.2,'2.1: replacement level',fontsize=9,color=SUB)
ax.set_ylabel('Children per woman'); ax.set_ylim(0,5)
ax.set_title('South Korea: from 4.5 children per woman to under 1')
save(fig,F,'tfr','Data: Statistics Korea, via its index.go.kr indicators and reporting in the Korea Herald and Korea Times. The dashed line only joins the years shown.')
fig,(a1,a2)=plt.subplots(2,1,figsize=(8.5,6),sharex=True)
import pandas as pd
d=pd.read_csv('/tmp/sw5/dl/owid/owid-datasets/datasets/Penn World Table version 10.0/Penn World Table version 10.0.csv')
k=d[(d.Entity=='South Korea')&(d.Year>=1970)].set_index('Year')['Annual working hours per worker'].dropna()
a1.plot(k.index,k.values,color=BLUE,lw=2.2); a1.set_ylabel('Hours worked\nper worker, per year'); a1.set_title('Koreans now work far less. Births fell anyway')
a1.annotate(f'{k.loc[1970]:,.0f}',(1970,k.loc[1970]),xytext=(4,-12),textcoords='offset points',fontsize=9); a1.annotate(f'{k.loc[2019]:,.0f}',(2019,k.loc[2019]),xytext=(-14,8),textcoords='offset points',fontsize=9)
p2=[p for p in pts if p[0]<=2019]+[(2023,0.72)]
a2.plot([p[0] for p in p2],[p[1] for p in p2],color=ORANGE,lw=1.5,ls='--',marker='o'); a2.set_ylabel('Children per woman')
for x,y in p2: a2.annotate(f'{y:.2f}',(x,y),xytext=(0,7),textcoords='offset points',ha='center',fontsize=9)
a2.set_ylim(0,5.3)
save(fig,F,'hours-and-births','Data: Penn World Table 10.0 via Our World in Data (hours, to 2019); Statistics Korea (fertility). Both fell together; that does not make one the cause of the other.')
b=pd.read_csv('/tmp/sw5/dl/owid/owid-datasets/datasets/Births outside of marriage/Births outside of marriage.csv')
bc=b.columns[-1]; l=b.sort_values('Year').groupby('Entity').tail(1)
pick=['Korea','Japan','Italy','Germany','United States','United Kingdom','Sweden','France','Chile']
l=l[l.Entity.isin(pick)].sort_values(bc)
fig,ax=new(8.5,4.8)
cols=[ORANGE if e in('Korea','Japan') else MUTE for e in l.Entity]
ax.barh(l.Entity.replace({'Korea':'South Korea'}),l[bc],color=cols,height=0.6)
for i,(e,v,y) in enumerate(zip(l.Entity,l[bc],l.Year)): ax.text(v+0.8,i,f'{v:.1f}% ({y})',va='center',fontsize=9)
ax.set_xlim(0,85); ax.set_xlabel('% of births outside marriage')
ax.set_title('In Korea, almost every baby comes after a wedding')
save(fig,F,'outside-marriage','Data: OECD Family Database via Our World in Data (2012–2014). Korea reached 5.8% in 2024 (Statistics Korea, via Korea Times).')
bk=[('Less crowding in cities\n(to OECD average)',0.41),('More births outside marriage\n(to OECD average)',0.16),('More young people in work\n(to OECD average)',0.12),('Longer parental leave actually\ntaken (to OECD average)',0.10),('More family spending\n(to OECD average)',0.06),('House prices back\nto 2015 levels',0.002)]
fig,ax=new(8.5,5)
ax.barh([x[0] for x in bk][::-1],[x[1] for x in bk][::-1],color=[MUTE,BLUE,BLUE,BLUE,BLUE,ORANGE],height=0.6)
for i,x in enumerate(bk[::-1]): ax.text(x[1]+0.008,i,f'+{x[1]:.3f}' if x[1]<0.01 else f'+{x[1]:.2f}',va='center',fontsize=9.5)
ax.set_xlim(0,0.5); ax.set_xlabel('Modelled rise in children per woman')
ax.set_title("What would raise births? A central bank's model")
save(fig,F,'bok-levers','Data: Bank of Korea report on ultra-low fertility (Dec 2023), as reported by Asia Economy. Each bar: Korea moved to the OECD average on that one thing. Model estimates, not observed effects.')
