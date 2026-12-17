import sys; sys.path.insert(0,'.')
import style; from style import *
style.OUT=sys.argv[1]
import numpy as np
F='cost-of-waiting'
# --- numbers
HALE0=63.7; HALE60=60+14.6
wage25=3.33  # juta, Aug 2025
save_m=0.10*wage25
out={}
# 1 healthy years
ages=np.arange(25,46)
lo=HALE0-ages; hi=HALE60-ages
fig,ax=new(8,4.6)
ax.fill_between(ages,100/hi,100/lo,color=BLUE,alpha=.18,lw=0)
ax.plot(ages,100/lo,color=BLUE,lw=2); ax.plot(ages,100/hi,color=BLUE,lw=2,ls='--')
ax.set_xlim(25,45); ax.set_ylim(0,6.5)
ax.set_ylabel('% of remaining healthy years'); ax.set_xlabel('Age at which you wait one more year')
ax.set_title('One year of waiting uses a bigger slice of what is left',loc='left')
ax.text(44.7,100/(HALE0-44.7)+.15,'if healthy life ends at 63.7',color=BLUE,ha='right',fontsize=9.5)
ax.text(44.7,100/(HALE60-44.7)-.55,'if it ends at 74.6',color=BLUE,ha='right',fontsize=9.5)
for a in (25,35):
  ax.plot([a,a],[100/(HALE60-a),100/(HALE0-a)],color=INK,lw=1)
  ax.text(a+.3,100/(HALE60-a)-.55,f'age {a}: {100/(HALE60-a):.1f}–{100/(HALE0-a):.1f}%',fontsize=9.5,color=INK)
ax.set_xticks(range(25,46,5))
save(fig,F,'healthy-years-share','Source: WHO Global Health Observatory, Indonesia 2023: healthy life expectancy 63.7 at birth, 14.6 more at age 60.\nThe band runs between those two readings. My calculation.')
for a in (25,30,35,40): out[f'share{a}']=(round(100/(HALE60-a),1),round(100/(HALE0-a),1),round(HALE0-a,1),round(HALE60-a,1))
# 2 investing
def fv(months,r,pm): i=(1+r)**(1/12)-1; return pm*((1+i)**months-1)/i
res={}
for r in (.02,.04,.06):
  a=fv(35*12,r,save_m); b=fv(25*12,r,save_m); need=save_m*a/b
  res[r]=(a,b,need)
out['invest']={r:tuple(round(x,1) if j<2 else round(x*1000) for j,x in enumerate(v)) for r,v in res.items()}
fig,ax=new(8,4.6)
x=np.arange(3); w=.36
A=[res[r][0] for r in res]; B=[res[r][1] for r in res]
ax.bar(x-w/2-.01,A,w,color=AQUA,label='start at 25'); ax.bar(x+w/2+.01,B,w,color=ORANGE,label='start at 35')
for i,(a,b) in enumerate(zip(A,B)):
  ax.text(i-w/2,a+4,f'{a:.0f}',ha='center',fontsize=10); ax.text(i+w/2,b+4,f'{b:.0f}',ha='center',fontsize=10)
ax.set_xticks(x,[f'{int(r*100)}% a year after inflation' for r in res]); ax.grid(axis='x',visible=False)
ax.set_ylabel('million rupiah at age 60, in today\'s money')
ax.set_title('The same monthly saving, started ten years apart',loc='left')
ax.legend(frameon=False,loc='upper left')
save(fig,F,'start-25-vs-35','Scenario, not a forecast: 10% of the BPS average wage (3.33 million rupiah a month, August 2025) saved every month until 60,\nat a steady real return. My calculation.')
# 3 house
price=166.0; wage24=3.27
yrs_wages=price/(wage24*12); s=0.10*wage24*12
rows=[('10% down payment',0.1*price/s),('20% down payment',0.2*price/s),('The whole house',price/s)]
out['house']=(round(yrs_wages,2),[(n,round(v,1)) for n,v in rows])
fig,ax=new(8,3.8)
ys=np.arange(len(rows))[::-1]
ax.barh(ys,[v for _,v in rows],color=[BLUE,BLUE,YELLOW],height=.55)
for y,(n,v) in zip(ys,rows): ax.text(v+.3,y,f'{v:.1f} years',va='center',fontsize=10)
ax.set_yticks(ys,[n for n,_ in rows]); ax.grid(axis='y',visible=False); ax.set_xlim(0,48)
ax.set_xlabel('years of saving 10% of the average wage')
ax.set_title('A subsidised house costs about four years of full wages',loc='left')
save(fig,F,'house-years','Price: subsidised-house ceiling for Java outside Jabodetabek, 166 million rupiah (2024), as reported by Bisnis.com.\nWage: BPS average worker wage, 3.27 million rupiah a month, August 2024. No interest, no price rises. My calculation.')
# 4 unmarried youth
yr=[2015,2016,2020,2021,2022,2023,2024,2025]; v=[55.79,58.10,59.82,61.09,64.56,68.29,69.75,71.04]
fig,ax=new(8,4.4)
ax.plot(yr[:2],v[:2],color=MAGENTA,lw=2); ax.plot(yr[2:],v[2:],color=MAGENTA,lw=2)
ax.plot([2016,2020],[58.10,59.82],color=MAGENTA,lw=1.5,ls=':')
ax.plot(yr,v,ls='none',color=MAGENTA,marker='o',ms=6,mec='white',mew=1.5)
for a,b in zip(yr,v):
  if a in (2015,2020,2025): ax.text(a,b+1.2,f'{b:.1f}%',ha='center',fontsize=10)
ax.set_ylim(50,76); ax.set_ylabel('% of people aged 16–30 not yet married')
ax.set_title('More young Indonesians are single, year after year',loc='left')
ax.text(2018,55.6,'no figures for\n2017–2019 here',color=SUB,fontsize=8.5,ha='center')
save(fig,F,'unmarried-youth','Source: BPS, Statistik Pemuda Indonesia, as compiled by GoodStats. 2025 is the March survey.')
print(out)
