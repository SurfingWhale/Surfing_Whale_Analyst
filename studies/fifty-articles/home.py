import pandas as pd, numpy as np
df=pd.read_csv('data/leagues.csv',parse_dates=['date'])
df=df[~df.season.isin(['2026-27'])]
df['res']=np.sign(df.hg-df.ag)
df['hpts']=df.res.map({1:3,0:1,-1:0}); df['apts']=df.res.map({1:0,0:1,-1:3})
GH={'en':('2020-06-17','2021-05-20'),'de':('2020-05-16','2021-05-22'),'es':('2020-06-11','2021-05-23'),
    'it':('2020-06-20','2021-05-23'),'fr':('2020-10-30','2021-05-23')}
def era(r):
    g=GH.get(r.lg)
    if g and pd.Timestamp(g[0])<=r.date<=pd.Timestamp(g[1]): return 'kosong'
    if r.date<pd.Timestamp('2020-03-10'): return 'sebelum'
    if r.date>=pd.Timestamp('2021-08-01'): return 'sesudah'
    return 'transisi'
def summ(x): 
    n=len(x); return pd.Series(dict(n=n,hw=(x.res==1).mean(),dr=(x.res==0).mean(),aw=(x.res==-1).mean(),
      pdiff=(x.hpts-x.apts).mean(),gdiff=(x.hg-x.ag).mean(),hpts=x.hpts.mean()))
