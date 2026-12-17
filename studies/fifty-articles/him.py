import pandas as pd, numpy as np
D='data/him/'
m=pd.read_csv(D+'2020_2020-09-22_members.csv')
ev=m[m.peak_name=='Everest']
y=ev.groupby(['year','hired']).agg(n=('member_id','size'),succ=('success','sum'),died=('died','sum')).unstack()
y.columns=[f'{a}_{"h" if b else "c"}' for a,b in y.columns]
y=y.fillna(0)
e=pd.read_csv(D+'2025_2025-01-21_exped_tidy.csv',encoding='latin-1'); e=e[e.PEAKID=='EVER']
z=e.groupby('YEAR').agg(n_c=('TOTMEMBERS','sum'),succ_c=('SMTMEMBERS','sum'),died_c=('MDEATHS','sum'),n_h=('TOTHIRED','sum'),succ_h=('SMTHIRED','sum'),died_h=('HDEATHS','sum'))
print(z)
# overlap check 2019 not in z; combine
Y=pd.concat([y.loc[1953:2019],z]); Y.index.name='year'
Y.to_csv(D+'everest_year.csv')
Y['dec']=(Y.index//10)*10
d=Y.groupby('dec').sum()
d['death_c']=d.died_c/d.n_c*100; d['death_h']=d.died_h/d.n_h*100
d['succ_rate_c']=d.succ_c/d.n_c*100; d['death_per_summit']=(d.died_c+d.died_h)/(d.succ_c+d.succ_h)*100
print(d[['n_c','n_h','succ_c','succ_h','died_c','died_h','death_c','death_h','succ_rate_c','death_per_summit']].round(2).to_string())
# share of deaths that are hired
for a,b in [(1953,1999),(2000,2019),(2010,2024)]:
    s=Y.loc[a:b]; print(a,b,'hired share of deaths',s.died_h.sum()/(s.died_h+s.died_c).sum(),'hired share of people',s.n_h.sum()/(s.n_h+s.n_c).sum())
