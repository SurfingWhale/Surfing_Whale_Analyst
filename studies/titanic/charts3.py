import sys, os, numpy as np, pandas as pd
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
exec(open('style.py').read())
D,OUT=sys.argv[1],sys.argv[2]
t=pd.read_csv(f'{D}/titanic.csv')
SRC='Source: Titanic passenger data, 891 passengers (seaborn-data copy of the widely used teaching set). Crew not included.'
CL={1:'First',2:'Second',3:'Third'}
# 1 class x sex
fig,ax=new(8,4.8)
g=t.groupby(['pclass','sex']).survived.agg(['mean','size']).reset_index()
xs=np.arange(3); w=0.36
for k,(sex,clr) in enumerate([('female',ORANGE),('male',BLUE)]):
    s=g[g.sex==sex]; xx=xs+(k-0.5)*w
    ax.bar(xx,s['mean']*100,width=w-0.04,color=clr,label='Women' if sex=='female' else 'Men')
    for x,(m,n) in zip(xx,zip(s['mean'],s['size'])): ax.annotate(f'{m*100:.0f}%\n(n={n})',(x,m*100),xytext=(0,4),textcoords='offset points',ha='center',fontsize=9.5)
ax.set_xticks(xs); ax.set_xticklabels([f'{CL[c]} class' for c in [1,2,3]]); ax.set_ylim(0,112); ax.set_yticks(range(0,101,20))
ax.set_ylabel('Survived, %'); ax.grid(axis='x',visible=False); ax.legend(frameon=False,loc='upper right',ncol=2)
ax.set_title('Who survived: class and sex do most of the work')
save(fig,'titanic','survival-class-sex',SRC)
# 2 fare band within class
t['band']=t.groupby('pclass').fare.transform(lambda s: pd.qcut(s.rank(method='first'),3,labels=['Cheapest third','Middle third','Dearest third']))
b=t.groupby(['pclass','band'],observed=True).survived.agg(['mean','size']).reset_index()
fig,ax=new(8,4.8)
shades=['#c9dff7','#7fb2ec',BLUE]
for k,(band,clr) in enumerate(zip(['Cheapest third','Middle third','Dearest third'],shades)):
    s=b[b.band==band]; xx=xs+(k-1)*0.27
    ax.bar(xx,s['mean']*100,width=0.25,color=clr,label=band)
    for x,m in zip(xx,s['mean']): ax.annotate(f'{m*100:.0f}%',(x,m*100),xytext=(0,4),textcoords='offset points',ha='center',fontsize=9.5)
ax.set_xticks(xs); ax.set_xticklabels([f'{CL[c]} class' for c in [1,2,3]]); ax.set_ylim(0,100); ax.set_ylabel('Survived, %')
ax.grid(axis='x',visible=False); ax.legend(frameon=False,loc='upper right',title='Fare, within the class',title_fontsize=9.5,fontsize=9.5)
ax.set_title('Paying more inside a class looks like it helped')
save(fig,'titanic','survival-by-fare-band',SRC)
# 3 fare vs party size
t['party']=(t.sibsp+t.parch+1).clip(upper=7)
fig,axs=plt.subplots(1,3,figsize=(9,4.4),sharey=False)
for ax,c in zip(axs,[1,2,3]):
    s=t[t.pclass==c]; med=s.groupby('party').fare.median()
    rng=np.random.default_rng(c); ax.scatter(s.party+rng.uniform(-0.18,0.18,len(s)),s.fare,s=10,color=MUTE,alpha=0.7,lw=0)
    ax.plot(med.index,med.values,color=BLUE,lw=2.2,marker='o',ms=5,mec='white')
    ax.set_title(f'{CL[c]} class  r = {s.fare.corr(s.sibsp+s.parch+1):.2f}',fontsize=11.5); ax.set_xticks(range(1,8)); ax.set_xticklabels(['1','2','3','4','5','6','7+'])
    ax.set_xlabel('Family members aboard, incl. self'); ax.set_ylim(0, s.fare.quantile(0.98)*1.1)
axs[0].set_ylabel('Fare paid (pounds)')
fig.suptitle('In third class, a dearer ticket mostly meant a bigger family on it',x=0.01,ha='left',fontsize=14,fontweight='bold')
save(fig,'titanic','fare-is-family-size',SRC+' Blue line: median fare.')
# 4 coefficient plot
d=t.copy(); d['female']=(d.sex=='female')*1.0; d['c2']=(d.pclass==2)*1.0; d['c3']=(d.pclass==3)*1.0; d['child']=(d.who=='child')*1.0; d['lf']=np.log1p(d.fare)
def logit(X,y):
    bb=np.zeros(X.shape[1])
    for _ in range(50):
        p=1/(1+np.exp(-X@bb)); W=p*(1-p); H=X.T@(X*W[:,None]); bb=bb+np.linalg.solve(H,X.T@(y-p))
    return bb,np.sqrt(np.diag(np.linalg.inv(H)))
rows=[]
for lab,cols in [('Fare alone',['lf']),('Fare + class',['c2','c3','lf']),('Fare + class + sex + child',['c2','c3','female','child','lf'])]:
    X=np.column_stack([np.ones(len(d))]+[d[c] for c in cols]); bb,se=logit(X,d.survived.values.astype(float)); rows.append((lab,bb[-1],se[-1]))
fig,ax=new(9,3.8)
for k,(lab,bb,se) in enumerate(rows[::-1]):
    ax.plot([bb-1.96*se,bb+1.96*se],[k,k],color=BLUE,lw=2.2); ax.plot(bb,k,'o',color=BLUE,ms=9,mec='white',mew=2)
    ax.annotate(f'{bb:.2f}  (95% interval {bb-1.96*se:.2f} to {bb+1.96*se:.2f})',(bb+1.96*se,k),xytext=(8,0),textcoords='offset points',va='center',fontsize=9.5)
ax.axvline(0,color=SUB,lw=0.9,ls='--'); ax.set_yticks(range(3)); ax.set_yticklabels([r[0] for r in rows[::-1]]); ax.set_xlim(-0.4,2.1)
ax.grid(axis='y',visible=False); ax.set_xlabel('Effect of log(fare) on the log-odds of surviving')
ax.set_title('Add who the passenger was, and the fare stops mattering')
save(fig,'titanic','fare-effect-shrinks','Source: Titanic passenger data, 891 passengers. Logistic regression; bars are 95% intervals.')
for r in rows: print(r)
