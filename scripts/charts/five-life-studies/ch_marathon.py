import sys; sys.path.insert(0,'/tmp/sw5/scripts')
from style import *
import pandas as pd, numpy as np
D='/tmp/sw5/dl/m/data4marathons/data-raw/'
F='marathon'; SRC='Data: Allen, Dechow, Pope & Wu (2017) marathon results, via byuidatascience/data4marathons'
r=pd.read_csv(D+'race_info/race_info.csv'); r['marathon']=r.marathon.str.replace(r'\s+',' ',regex=True)
ny=r[(r.marathon=='New York City Marathon')&(r.year>=1976)].sort_values('year')
# M1
fig,(a1,a2)=plt.subplots(2,1,figsize=(8,6.4),sharex=True,gridspec_kw={'height_ratios':[1,1]})
a1.bar(ny.year,ny.finishers/1000,color=BLUE,width=0.8)
a1.set_title('New York City Marathon: more runners, slower average'); a1.set_ylabel('Finishers (thousands)')
for y in [1980,2013]:
    v=ny[ny.year==y].finishers.iloc[0]; a1.annotate(f'{v:,.0f}',(y,v/1000),xytext=(0,4),textcoords='offset points',ha='center',fontsize=9,color=INK)
a2.plot(ny.year,ny.mean_time/60,color=ORANGE,lw=2.2,marker='o',ms=3)
a2.set_ylabel('Average finish (hours)')
for y in [1980,2013]:
    v=ny[ny.year==y].mean_time.iloc[0]; a2.annotate(f'{int(v//60)}:{int(round(v%60)):02d}',(y,v/60),xytext=(0,8),textcoords='offset points',ha='center',fontsize=9)
a2.text(2012,3.72,'no race\nin 2012',fontsize=8,color=SUB,ha='center')
save(fig,F,'nyc-boom',SRC+'. NYC race totals 1976–2013.')
# M2
n=pd.read_csv(D+'marathon_nyc/marathon_nyc.csv')
n['band']=pd.cut(n.age,[0,29,39,49,59,99],labels=['<30','30-39','40-49','50-59','60+'])
a=n[n.year==1999].groupby(['gender','band'],observed=True).size(); a=a/a.sum()
m13=n[n.year==2013].groupby(['gender','band'],observed=True).chiptime.mean()
m99=n[n.year==1999].groupby(['gender','band'],observed=True).chiptime.mean()
t99=n[n.year==1999].chiptime.mean(); t13=n[n.year==2013].chiptime.mean(); mix=(m13*a).sum()
fig,ax=new(8,4.6)
vals=[t13-t99, mix-t99, t13-mix]; labs=['Actual change\n1999 → 2013','Change if the field\nhad stayed like 1999','Change from who\nshowed up']
cols=[INK,BLUE,ORANGE]
ax.barh(labs[::-1],vals[::-1],color=cols[::-1],height=0.55)
for i,v in enumerate(vals[::-1]): ax.text(v+0.08,i,f'+{v:.1f} min',va='center',fontsize=10)
ax.set_xlabel('Minutes added to the average finish'); ax.set_xlim(0,7.5)
ax.set_title('Most of the slowdown is about who runs, not how fast')
save(fig,F,'who-runs-now',SRC+'. NYC 50% sample; mix = gender × age band.')
# M3 age curve
d=pd.read_csv(D+'marathon_2010/marathon_2010.csv')
d=d[(d.chiptime>120)&(d.chiptime<600)&(d.age>=18)&(d.age<=75)]
fig,ax=new(8,5)
for g,c,l in [('M',BLUE,'Men'),('F',ORANGE,'Women')]:
    s=d[d.gender==g].groupby('age').chiptime; cnt=s.size(); ok=cnt[cnt>=200].index
    med=s.median()[ok]/60; p10=s.quantile(.1)[ok]/60
    ax.plot(med.index,med.values,color=c,lw=2.2,label=f'{l}: typical (median)')
    ax.plot(p10.index,p10.values,color=c,lw=1.4,ls='--',label=f'{l}: fastest 10%')
ax.axvspan(25,45,color=AQUA,alpha=0.08); ax.text(35,4.42,'flat from 25 to 45',ha='center',fontsize=9,color=SUB)
ax.set_xlabel('Age'); ax.set_ylabel('Finish time (hours)'); ax.legend(frameon=False,fontsize=9,ncol=2,loc='upper left')
ax.set_title('For the ordinary runner, the 40s are not the decline')
save(fig,F,'age-curve',SRC+'. All 2010 finishers with age and gender recorded (462k).')
# M4 4-hour wall
t=np.floor(d.chiptime).astype(int); h=t.value_counts().sort_index().loc[150:390]
fig,ax=new(9,4.8)
cols=[ORANGE if (m%30 in range(25,30) and m in range(175,335)) else MUTE for m in h.index]
ax.bar(h.index,h.values/1000,width=1.0,color=cols)
for m,lab in [(180,'3:00'),(210,'3:30'),(240,'4:00'),(270,'4:30'),(300,'5:00')]:
    ax.axvline(m,color=INK,lw=0.8,ls=':'); ax.text(m,h.max()/1000*1.02,lab,ha='center',fontsize=9)
ax.set_xticks([150,180,210,240,270,300,330,360,390]); ax.set_xticklabels(['2:30','3:00','3:30','4:00','4:30','5:00','5:30','6:00','6:30'])
ax.set_ylabel('Finishers per minute (thousands)'); ax.set_xlabel('Finish time')
ax.set_title('The wall at four hours: runners sprint to beat a round number')
save(fig,F,'four-hour-wall',SRC+'. 2010 finishers; orange = last five minutes before a half hour.')
# M5 London ballot
fig,ax=new(8,4.2)
yrs=['2025 race','2026 race','2027 race']; v=[840318,1133813,1338544]
ax.bar(yrs,[x/1e6 for x in v],color=[MUTE,BLUE,ORANGE],width=0.55)
for i,x in enumerate(v): ax.text(i,x/1e6+0.03,f'{x:,}',ha='center',fontsize=10)
ax.set_ylabel('Ballot applications (millions)'); ax.set_ylim(0,1.6)
ax.set_title('London Marathon: more people want in than ever')
save(fig,F,'london-ballot','Data: London Marathon Events (2025, 2026 ballots); Dawn/AFP report (2027 ballot). About 60,000 finish each year.')
print('ok',t99,t13,mix)
