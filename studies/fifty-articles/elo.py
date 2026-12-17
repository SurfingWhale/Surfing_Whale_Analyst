import pandas as pd, numpy as np
def run_elo(path='data/results.csv'):
    r=pd.read_csv(path,parse_dates=['date']).dropna(subset=['home_score','away_score'])
    r=r.sort_values('date').reset_index(drop=True)
    def K(t):
        t=t.lower()
        if t=='fifa world cup': return 60
        if 'qualification' in t: return 40
        if t in('afc asian cup','uefa euro','copa américa','african cup of nations','concacaf gold cup','aff championship','asean championship'): return 50
        if t=='friendly': return 20
        return 30
    R={}; rows=[]
    for i,m in r.iterrows():
        h,a=m.home_team,m.away_team; rh=R.get(h,1500); ra=R.get(a,1500)
        adv=0 if m.neutral else 100
        we=1/(10**(-(rh+adv-ra)/400)+1)
        gd=abs(m.home_score-m.away_score)
        g=1 if gd<=1 else (1.5 if gd==2 else (11+gd)/8)
        w=1 if m.home_score>m.away_score else (0.5 if m.home_score==m.away_score else 0)
        d=K(m.tournament)*g*(w-we)
        rows.append((rh,ra,we))
        R[h]=rh+d; R[a]=ra-d
    r[['elo_h','elo_a','exp_h']]=pd.DataFrame(rows,index=r.index)
    return r,R
