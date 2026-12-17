import sys, pandas as pd, numpy as np
t=pd.read_csv(sys.argv[1])
print(len(t), 'survived', t.survived.mean().round(3), 'missing age', t.age.isna().sum(), 'fare0', (t.fare==0).sum())
print(t.groupby('pclass').agg(n=('survived','size'),rate=('survived','mean'),fare_med=('fare','median')).round(3))
print(t.groupby(['pclass','sex']).survived.agg(['size','mean']).round(3))
print(t.groupby('who').survived.agg(['size','mean']).round(3))
# within class fare tertiles
t['fare_band']=t.groupby('pclass').fare.transform(lambda s: pd.qcut(s.rank(method='first'),3,labels=['low','mid','high']))
print(t.groupby(['pclass','fare_band']).agg(n=('survived','size'),rate=('survived','mean'),fmin=('fare','min'),fmax=('fare','max')).round(3))
print(t.groupby(['pclass','sex','fare_band']).survived.agg(['size','mean']).round(2).unstack())
# group size proxy: sibsp+parch
t['party']=t.sibsp+t.parch+1
print('fare vs party corr within class', t.groupby('pclass').apply(lambda g: g.fare.corr(g.party)).round(2).to_dict())
print(t.groupby(['pclass', pd.cut(t.party,[0,1,4,20],labels=['alone','2-4','5+'])]).agg(n=('survived','size'),rate=('survived','mean'),fare_med=('fare','median')).round(2))
# logistic regression with numpy (IRLS): survived ~ class dummies + female + child + log fare
d=t.copy(); d['female']=(d.sex=='female')*1.0; d['c2']=(d.pclass==2)*1.0; d['c3']=(d.pclass==3)*1.0; d['child']=(d.who=='child')*1.0; d['lf']=np.log1p(d.fare)
def logit(X,y):
    b=np.zeros(X.shape[1])
    for _ in range(50):
        p=1/(1+np.exp(-X@b)); W=p*(1-p); H=X.T@(X*W[:,None]); b=b+np.linalg.solve(H,X.T@(y-p))
    se=np.sqrt(np.diag(np.linalg.inv(H))); return b,se
for cols in [['lf'],['c2','c3','lf'],['c2','c3','female','child','lf']]:
    X=np.column_stack([np.ones(len(d))]+[d[c] for c in cols]); b,se=logit(X,d.survived.values.astype(float))
    print(cols, ' '.join(f'{n}:{bb:.2f}(se{s:.2f})' for n,bb,s in zip(['const']+cols,b,se)))
