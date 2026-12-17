from elo import run_elo
import pandas as pd, numpy as np
r,R=run_elo()
T='Indonesia'
i=r[(r.home_team==T)|(r.away_team==T)].copy()
ih=i.home_team==T
i['gf']=np.where(ih,i.home_score,i.away_score); i['ga']=np.where(ih,i.away_score,i.home_score)
i['elo']=np.where(ih,i.elo_h,i.elo_a); i['opp_elo']=np.where(ih,i.elo_a,i.elo_h)
i['opp']=np.where(ih,i.away_team,i.home_team)
i['exp']=np.where(ih,i.exp_h,1-i.exp_h)
i['res']=np.sign(i.gf-i.ga); i['pts']=i.res.map({1:3,0:1,-1:0}); i['score']=i.res.map({1:1,0:.5,-1:0})
def per(d):
    if d<pd.Timestamp('2020-01-01'): return '2015–2019'
    if d<pd.Timestamp('2024-01-01'): return '2020–2023'
    if d<pd.Timestamp('2026-01-01'): return '2024–2025'
    return '2026'
j=i[i.date>='2015-01-01'].copy(); j['per']=j.date.map(per)
j['tier']=pd.cut(j.opp_elo,[0,1450,1650,3000],labels=['lemah','setara','kuat'])
print(j.groupby('per').agg(n=('pts','size'),ppg=('pts','mean'),gf=('gf','mean'),ga=('ga','mean'),oppelo=('opp_elo','mean'),over=('score',lambda s: 0)).round(2))
j['over']=j.score-j.exp
print(j.groupby('per').over.agg(['sum','mean']).round(3))
print(j.groupby(['per','tier']).agg(n=('pts','size'),ppg=('pts','mean'),ga=('ga','mean'),gf=('gf','mean')).round(2))
# elo yearly end
y=i.set_index('date').elo.resample('YE').last().dropna()
print(y['2000':].round(0).to_string())
print('elo after last match', R[T])
