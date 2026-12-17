import sys, json, numpy as np, pandas as pd
sys.path.insert(0,'./ach'); import style; from style import *
style.OUT=sys.argv[1]; F='achievement-society'
O='./owid/owid-datasets/datasets/'
pwt=pd.read_csv(O+'Penn World Table version 10.0/Penn World Table version 10.0.csv')
H='Annual working hours per worker'; P='Productivity: output per hour worked'; G='GDP per capita (output, multiple price benchmarks)'
out={}
PWT='Penn World Table 10.0, via Our World in Data'
def partial(df,a,b,z):
  Z=np.c_[np.ones(len(df)),np.log(df[z])]
  r=lambda c: df[c]-Z@np.linalg.lstsq(Z,df[c],rcond=None)[0]
  return float(np.corrcoef(r(a),r(b))[0,1])
spear=lambda df,a,b: float(df[[a,b]].corr('spearman').iloc[0,1])
# 1 hours vs productivity 2019
c=pwt[pwt.Year==2019].dropna(subset=[H,P,G]).copy()
out['hp']=dict(n=len(c),rho=round(spear(c,H,P),2),partial=round(partial(c,H,P,G),2))
fig,ax=new(8,5)
ax.scatter(c[H],c[P],s=26,color=MUTE,alpha=.9,lw=0)
lab={'Indonesia':ORANGE,'Denmark':BLUE,'Germany':BLUE,'Norway':BLUE,'Cambodia':BLUE,'Myanmar':BLUE,'Singapore':BLUE,'Malaysia':BLUE,'South Korea':BLUE,'Japan':BLUE,'Philippines':BLUE,'Vietnam':BLUE}
for e,col in lab.items():
  r=c[c.Entity==e].iloc[0]; ax.scatter(r[H],r[P],s=60 if e=='Indonesia' else 34,color=col,zorder=3,lw=0)
  off={'Germany':(6,-12),'Denmark':(-62,4)}.get(e,(6,3))
  ax.annotate(e,(r[H],r[P]),xytext=off,textcoords='offset points',fontsize=9.5 if e!='Indonesia' else 11,color=INK,fontweight='bold' if e=='Indonesia' else 'normal')
ax.set_yscale('log'); ax.set_yticks([2,5,10,20,50,100],['2','5','10','20','50','100'])
ax.set_xlabel('Hours worked per worker in 2019'); ax.set_ylabel('Output per hour worked (2017 US$, PPP, log scale)')
ax.set_title('The countries that work longest make the least per hour',loc='left')
save(fig,F,'hours-vs-productivity',f'Source: {PWT}. {len(c)} countries with hours data, 2019.\nA correlation, not a cause: richer countries can afford to work less. My chart.')
# 2 hours over time
fig,ax=new(8,4.8)
cs=[('Indonesia',ORANGE,2.6),('South Korea',BLUE,1.6),('Germany',AQUA,1.6),('Japan',MAGENTA,1.6),('Malaysia',YELLOW,1.6)]
out['ht']={}
for e,col,lw in cs:
  s=pwt[(pwt.Entity==e)&(pwt.Year>=1970)].set_index('Year')[H].dropna()
  ax.plot(s.index,s.values,color=col,lw=lw); ax.text(2019.6,s.iloc[-1]+{'Indonesia':18,'South Korea':-30}.get(e,0),e,color=col,va='center',fontsize=10,fontweight='bold' if e=='Indonesia' else 'normal')
  out['ht'][e]=(int(s.index[0]),round(s.iloc[0]),round(s.loc[1990]) if 1990 in s.index else None,round(s.iloc[-1]))
ax.set_xlim(1970,2027); ax.set_ylabel('Hours worked per worker per year')
ax.set_title('Others cut their hours as they grew. Indonesia’s went up',loc='left')
save(fig,F,'hours-over-time',f'Source: {PWT}. Annual hours per worker, 1970–2019. My chart.')
# 3 entrepreneurship intention vs income
gem=pd.read_csv(O+'Share of people who report having intentions to start business - Global Entrepreneurship Monitor/Share of people who report having intentions to start business - Global Entrepreneurship Monitor.csv'); E=gem.columns[2]
g=gem[gem.Year.between(2013,2017)].groupby('Entity')[E].mean().reset_index()
gd=pwt[pwt.Year.between(2013,2017)].groupby('Entity')[G].mean().reset_index()
z=g.merge(gd,on='Entity').dropna()
out['gem']=dict(n=len(z),r_log=round(float(np.corrcoef(z[E],np.log(z[G]))[0,1]),2),ina=gem[gem.Entity=='Indonesia'][['Year',E]].values.tolist())
fig,ax=new(8,5)
ax.scatter(z[G],z[E],s=26,color=MUTE,lw=0)
for e in ['Indonesia','Malaysia','Thailand','Vietnam','Philippines','Japan','South Korea','Germany','United States','Senegal','Malawi','Norway','China']:
  r=z[z.Entity==e]
  if len(r)==0: continue
  r=r.iloc[0]; col=ORANGE if e=='Indonesia' else BLUE
  ax.scatter(r[G],r[E],s=60 if e=='Indonesia' else 34,color=col,zorder=3,lw=0)
  ax.annotate(e,(r[G],r[E]),xytext=(6,3),textcoords='offset points',fontsize=11 if e=='Indonesia' else 9.5,fontweight='bold' if e=='Indonesia' else 'normal')
ax.set_xscale('log'); ax.set_xticks([1000,3000,10000,30000,100000],['1k','3k','10k','30k','100k'])
ax.set_xlabel('GDP per person (2017 US$, PPP, log scale), 2013–2017 average'); ax.set_ylabel('% of adults who plan to start a business')
ax.set_title('Everyone an entrepreneur, mostly where money is short',loc='left')
save(fig,F,'business-intent-vs-income',f'Source: Global Entrepreneurship Monitor adult survey, via Our World in Data; GDP from {PWT}.\n{len(z)} countries, averages over the years each was surveyed between 2013 and 2017. My chart.')
# 4 gymnastics age
d=pd.read_csv('data/Olympic_history/data/athlete_events.csv')
s=d[(d.Season=='Summer')&(d.Sport!='Art Competitions')].drop_duplicates(['ID','Games','Event'])
gy=s[(s.Sport=='Gymnastics')&(s.Sex=='F')&s.Medal.notna()].drop_duplicates(['ID','Year']).groupby('Year').Age.agg(['median','count'])
out['gym']=gy['median'].to_dict()
fig,ax=new(8,4.6)
ax.plot(gy.index,gy['median'],color=MAGENTA,lw=2.4,marker='o',ms=4)
for y,a,t,ty in [(1970,14,'minimum age 14',26.6),(1981,15,'raised to 15',25.6),(1997,16,'raised to 16',26.6)]:
  ax.axvline(y,color=MUTE,lw=1,ls='--'); ax.text(y+.6,ty,t,fontsize=9,color=SUB,va='top')
ax.set_ylim(13,27.2); ax.set_xlim(1926,2019); ax.set_ylabel('Median age of medallists')
ax.set_title('Women’s gymnastics medals went to ever younger girls',loc='left')
save(fig,F,'gymnastics-age','Source: 120 years of Olympic history (sports-reference.com, compiled by R. Griffin), Summer Games 1928–2016.\nEach medallist once per Games. Age rules: FIG, as summarised by Wikipedia. Some recorded ages are known to be false. My chart.')
# 5 who goes home with a medal
ath=s.groupby(['Year','ID']).Medal.agg(lambda x:'Gold' if (x=='Gold').any() else ('Other medal' if x.notna().any() else 'No medal'))
w16=ath.loc[2016].value_counts(normalize=True).mul(100)
ia=s[s.NOC=='INA'].groupby(['Year','ID']).Medal.agg(lambda x:'Gold' if (x=='Gold').any() else ('Other medal' if x.notna().any() else 'No medal'))
iv=ia.value_counts(normalize=True).mul(100); ic=ia.value_counts()
out['podium']=dict(w16={k:round(v,1) for k,v in w16.items()},n16=int(ath.loc[2016].size),ina={k:round(v,1) for k,v in iv.items()},ina_n={k:int(v) for k,v in ic.items()},
  share_none={int(y):round(float((ath.loc[y]=='No medal').mean()*100),1) for y in [1960,1980,2000,2016]})
fig,ax=new(8,3.8)
rows=[('Every Summer Olympian, 2016',w16),('Indonesia’s Olympians, 1952–2016',iv)]
for yi,(n,v) in enumerate(rows[::-1]):
  left=0
  for k,col in [('Gold',YELLOW),('Other medal',AQUA),('No medal',GRID)]:
    val=v.get(k,0); ax.barh(yi,val,left=left,color=col,height=.55,edgecolor='white',label=k if yi==0 else None); left+=val
  ax.text(v.get('Gold',0)+v.get('Other medal',0)+2,yi,f"gold {v.get('Gold',0):.1f}%   other medal {v.get('Other medal',0):.1f}%   no medal {v.get('No medal',0):.1f}%",va='center',fontsize=9.5,color=INK)
ax.legend(frameon=False,ncol=3,loc='upper center',bbox_to_anchor=(.5,-.28),fontsize=9.5)
ax.set_yticks([0,1],[r[0] for r in rows[::-1]]); ax.set_xlim(0,100); ax.grid(axis='y',visible=False); ax.set_xlabel('% of athletes')
ax.set_title('Most Olympians go home without a medal',loc='left')
save(fig,F,'who-gets-a-medal',f'Source: 120 years of Olympic history (sports-reference.com, compiled by R. Griffin). Each athlete counted once per Games.\n2016: {ath.loc[2016].size:,} athletes. Indonesia: {ia.size} athlete appearances. My chart.')
# 6 cost: life satisfaction and recorded disorders vs hours
mh=pd.read_csv(O+'Mental and substance use disorder disaggregated - IHME/Mental and substance use disorder disaggregated - IHME.csv')
M='Prevalence - Mental health disorders: Both (age-standardized percent)'
wh=pd.read_csv(O+'World Happiness Report (2022)/World Happiness Report (2022).csv'); L=wh.columns[2]
w=wh[wh.Year.between(2017,2019)].groupby('Entity')[L].mean().reset_index()
y=c.merge(w,on='Entity')
c16=pwt[pwt.Year==2016].dropna(subset=[H,G])[['Entity',H,G]]
x=c16.merge(mh[mh.Year==2016][['Entity',M]],on='Entity')
out['ls']=dict(n=len(y),r=round(float(np.corrcoef(y[H],y[L])[0,1]),2),partial=round(partial(y,H,L,G),2),ina=round(float(y[y.Entity=='Indonesia'][L].iloc[0]),2),den=round(float(y[y.Entity=='Denmark'][L].iloc[0]),2))
out['mh']=dict(n=len(x),r=round(float(np.corrcoef(x[H],x[M])[0,1]),2),partial=round(partial(x,H,M,G),2),ina=round(float(x[x.Entity=='Indonesia'][M].iloc[0]),1))
tr=mh[mh.Entity.isin(['Indonesia','World'])].pivot(index='Year',columns='Entity',values=M)
out['mh_trend']={e:(round(tr[e].iloc[0],1),round(tr[e].iloc[-1],1)) for e in tr}
fig,(a1,a2)=plt.subplots(1,2,figsize=(10,4.6))
for ax,df,col,yl,t in [(a1,y,L,'Life satisfaction (0–10), 2017–19 average','Longer hours, less satisfied'),(a2,x,M,'% with any mental disorder (IHME model), 2016','Longer hours, fewer recorded disorders')]:
  ax.scatter(df[H],df[col],s=22,color=MUTE,lw=0); r=df[df.Entity=='Indonesia'].iloc[0]
  ax.scatter(r[H],r[col],s=55,color=ORANGE,zorder=3,lw=0); ax.annotate('Indonesia',(r[H],r[col]),xytext=(6,3),textcoords='offset points',fontsize=10,fontweight='bold')
  k=np.polyfit(df[H],df[col],1); xx=np.linspace(df[H].min(),df[H].max(),10); ax.plot(xx,np.polyval(k,xx),color=BLUE,lw=1.4)
  ax.set_xlabel('Hours worked per worker'); ax.set_ylabel(yl); ax.set_title(t,loc='left',fontsize=13)
save(fig,F,'hours-and-wellbeing',f'Sources: World Happiness Report 2022; IHME Global Burden of Disease (any mental disorder, age-standardised); hours: {PWT}.\nLeft: {len(y)} countries, hours in 2019. Right: {len(x)} countries, 2016. Both patterns shrink once income is taken into account. My chart.')
json.dump(out,open(sys.argv[1]+'/../ach-numbers.json','w'),indent=1,default=str); print(json.dumps(out,indent=1,default=str))
