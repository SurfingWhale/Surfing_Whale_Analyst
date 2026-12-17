import pandas as pd, numpy as np
def norm(n): 
    n=n.replace('AFC ','').strip()
    for s in [' AFC',' FC']: 
        if n.endswith(s): n=n[:-len(s)]
    return n
t=pd.read_csv('data/transfers/data/premier-league.csv')
t['club']=t.club_name.map(norm); t['fee']=t.fee_cleaned.fillna(0)
sp=t.pivot_table(index=['club','year'],columns='transfer_movement',values='fee',aggfunc='sum',fill_value=0).reset_index()
sp['net']=sp['in']-sp['out']
l=pd.read_csv('data/leagues.csv'); l=l[l.lg=='en']
l['year']=l.season.str[:4].astype(int)
r=np.sign(l.hg-l.ag)
h=pd.DataFrame(dict(club=l.h.map(norm),year=l.year,pts=r.map({1:3,0:1,-1:0}),gf=l.hg,ga=l.ag))
a=pd.DataFrame(dict(club=l.a.map(norm),year=l.year,pts=r.map({1:0,0:1,-1:3}),gf=l.ag,ga=l.hg))
P=pd.concat([h,a]).groupby(['club','year']).agg(pts=('pts','sum'),n=('pts','size'),gd=('gf','sum')).reset_index()
P['gd']=P.gd-pd.concat([h,a]).groupby(['club','year']).ga.sum().values
P=P[P.n==38]
P['rank']=P.groupby('year').pts.rank(ascending=False,method='min')
D=P.merge(sp,on=['club','year'],how='left').fillna({'in':0,'out':0,'net':0})
D=D.sort_values(['club','year'])
D['prev']=D.groupby('club').pts.shift(); D['prevyear']=D.groupby('club').year.shift()
D.loc[D.prevyear!=D.year-1,'prev']=np.nan
D['dpts']=D.pts-D.prev
# season-relative spend: share of league gross spend that season
D['in_share']=D['in']/D.groupby('year')['in'].transform('sum')
D['net_z']=D.groupby('year').net.transform(lambda x:(x-x.mean())/x.std())
D['in_z']=D.groupby('year')['in'].transform(lambda x:(x-x.mean())/x.std())
D=D[(D.year>=2010)&(D.year<=2022)]
