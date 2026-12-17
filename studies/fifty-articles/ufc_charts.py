import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np, warnings; warnings.filterwarnings('ignore')
F='ufc-kejutan'
SRC='Sumber: Ultimate UFC Dataset (Kaggle, mdabbert) lewat TidyTuesday 2026-07-07. Olahan Surfing Whale.'
d=pd.read_csv('data/ufc/ultimate_ufc_dataset.csv',low_memory=False).copy()
ip=lambda o: np.where(o<0,-o/(-o+100),100/(o+100))
pay=lambda o: np.where(o<0,100/(-o),o/100)
d=d.dropna(subset=['r_odds','b_odds']); d=d[d.winner.isin(['Red','Blue'])].copy()
pr=ip(d.r_odds.values); pb=ip(d.b_odds.values); d['prn']=pr/(pr+pb); d=d[d.prn!=.5].copy()
d['dog_p']=np.minimum(d.prn,1-d.prn); d['dog_won']=np.where(d.prn<.5,d.winner=='Red',d.winner=='Blue')
d['dog_odds']=np.where(d.prn<.5,d.r_odds,d.b_odds); d['fav_odds']=np.where(d.prn<.5,d.b_odds,d.r_odds)
d['dog_ret']=np.where(d.dog_won,pay(d.dog_odds),-1); d['fav_ret']=np.where(~d.dog_won,pay(d.fav_odds),-1)
d['yr']=pd.to_datetime(d.date).dt.year
big=d[d.dog_p<=.25]; rest=d[d.dog_p>.25]
print('N',len(d),'big',len(big),big.dog_p.mean(),big.dog_won.mean(),'ret dog',big.dog_ret.mean(),'ret fav',big.fav_ret.mean(),'rest dog ret',rest.dog_ret.mean(),rest.fav_ret.mean())
print('rest',len(rest),rest.dog_p.mean(),rest.dog_won.mean())

# 1 kalibrasi
bins=[0,.15,.2,.25,.3,.35,.4,.45,.5]
d['b']=pd.cut(d.dog_p,bins)
g=d.groupby('b',observed=True).agg(n=('dog_won','size'),imp=('dog_p','mean'),act=('dog_won','mean')).reset_index()
print(g.round(3))
fig,ax=new(8.8,6.4)
ax.plot([0,.55],[0,.55],color=MUTE,ls='--',lw=1)
ax.text(.44,.465,'tepat sesuai odds',rotation=45,fontsize=9.5,color=SUB)
c=[ORANGE if r.imp<=.25 else BLUE for r in g.itertuples()]
ax.scatter(g.imp,g.act,s=g.n/2.2,color=c,alpha=.85,edgecolor='white',zorder=3)
for r in g.itertuples():
    ax.annotate('',xy=(r.imp,r.act),xytext=(r.imp,r.imp),arrowprops=dict(arrowstyle='-',color=c[r.Index],lw=1.2,alpha=.6))
for r in g.itertuples():
    if r.imp<=.25: ax.text(r.imp+.012,r.act-.02,f'{r.imp*100:.0f}% → {r.act*100:.0f}%',fontsize=9.5,color=ORANGE,va='top')
ax.text(.10,.40,'Underdog besar\nmenang lebih jarang\ndaripada harganya',fontsize=10.5,color=ORANGE,fontweight='bold')
ax.text(.36,.24,'Laga ketat:\nodds hampir tepat',fontsize=10.5,color=BLUE,fontweight='bold')
ax.set_xlim(.08,.52); ax.set_ylim(.04,.54)
ax.xaxis.set_major_formatter(plt.FuncFormatter(lambda v,_:f'{v*100:.0f}%')); ax.yaxis.set_major_formatter(plt.FuncFormatter(lambda v,_:f'{v*100:.0f}%'))
ax.set_xlabel('Peluang menang underdog menurut odds'); ax.set_ylabel('Seberapa sering underdog benar-benar menang')
ax.set_title('Odds UFC tepat untuk laga ketat,\ntetapi terlalu murah hati pada underdog besar')
subtitle(ax,'6.796 laga UFC 2010–2026, dikelompokkan menurut peluang underdog. Ukuran titik = jumlah laga')
save(fig,F,'kalibrasi',SRC)

# 2 unit chart per 100 laga underdog besar
exp=round(big.dog_p.mean()*100); act=round(big.dog_won.mean()*100)
fig,axs=plt.subplots(1,2,figsize=(9.6,5.4))
for ax,k,lab,col in [(axs[0],exp,f'Menurut odds:\n{exp} kejutan',MUTE),(axs[1],act,f'Kenyataannya:\n{act} kejutan',ORANGE)]:
    ax.set_axis_off()
    for i in range(100):
        x,y=i%10,9-i//10
        ax.add_patch(plt.Rectangle((x,y),.84,.84,color=(col if i<k else '#eeeeee'),lw=0))
    ax.set_xlim(-.2,10); ax.set_ylim(-.3,10.1); ax.set_aspect('equal')
    ax.text(0,10.4,lab,fontsize=13,fontweight='bold',color=INK if col==MUTE else ORANGE,va='bottom')
fig.text(.02,.955,f'Dari setiap 100 laga dengan underdog besar,\nodds menjanjikan {exp} kejutan. Yang terjadi {act}',fontsize=14,fontweight='bold',va='top')
fig.text(.02,.83,f'Underdog besar = peluang menang 25% atau kurang menurut odds. {len(big):,} laga UFC 2010–2026'.replace(',','.'),fontsize=10,color=SUB,va='top')
fig.text(.01,.01,SRC,fontsize=8.5,color=SUB)
fig.subplots_adjust(left=.03,right=.97,top=.64,bottom=.07,wspace=.12)
p=f'{REPO}/{F}/per-seratus.png'; fig.savefig(p,dpi=200); print(p,*(fig.get_size_inches()*200).astype(int)); plt.close(fig)

# 3 dumbbell per periode
rows=[]
for (a,b) in [(2010,2017),(2018,2026)]:
    s=d[(d.yr>=a)&(d.yr<=b)]
    for nm,m in [('Underdog besar (≤25%)',s.dog_p<=.25),('Laga ketat (40–50%)',s.dog_p>.4)]:
        t=s[m]; rows.append((f'{a}–{b}',nm,t.dog_p.mean(),t.dog_won.mean(),len(t)))
r=pd.DataFrame(rows,columns=['per','grp','imp','act','n']); print(r.round(3))
fig,ax=new(9.6,4.6)
lab=[f'{g}\n{p}' for p,g in zip(r.per,r.grp)]
order=[0,2,1,3]
for yi,i in enumerate(order):
    rr=r.iloc[i]; col=ORANGE if 'besar' in rr.grp else BLUE
    ax.plot([rr.imp,rr.act],[yi,yi],color=col,lw=3,alpha=.5)
    ax.scatter(rr.imp,yi,s=110,color='white',edgecolor=col,lw=2,zorder=3)
    ax.scatter(rr.act,yi,s=110,color=col,zorder=3)
    ax.text(max(rr.imp,rr.act)+.012,yi,f'{rr.imp*100:.1f}% → {rr.act*100:.1f}%'.replace('.',','),va='center',fontsize=10,color=col)
ax.set_yticks(range(4)); ax.set_yticklabels([f'{r.iloc[i].grp}, {r.iloc[i].per}' for i in order]); ax.invert_yaxis()
ax.set_xlim(.08,.6); ax.xaxis.set_major_formatter(plt.FuncFormatter(lambda v,_:f'{v*100:.0f}%'))
ax.set_xlabel('Peluang menang underdog'); ax.set_ylim(3.6,-.9)
ax.scatter([],[],s=90,color='white',edgecolor=SUB,lw=2,label='menurut odds'); ax.scatter([],[],s=90,color=SUB,label='kenyataan')
ax.legend(loc='upper right',ncol=2,fontsize=9.5)
ax.set_title('Pola ini muncul di dua periode,\ndan makin jelas setelah 2018')
subtitle(ax,'Lingkaran kosong = menurut odds, titik penuh = kenyataan')
save(fig,F,'dua-periode',SRC)

# 4 props: harga vs kenyataan per cara menang
raw=pd.read_csv('data/ufc/ultimate_ufc_dataset.csv',low_memory=False).copy()
raw=raw[~raw.finish.isin(['CNC','Overturned'])&raw.finish.notna()]
rows=[]
for c in ['r','b']:
    w='Red' if c=='r' else 'Blue'
    for m,col,fin in [('KO/TKO','ko','KO/TKO'),('Submission','sub','SUB'),('Keputusan juri','dec','DEC')]:
        x=raw.dropna(subset=[f'{c}_{col}_odds'])
        hit=(x.winner==w)&(x.finish.str.contains(fin))
        rows.append(pd.DataFrame({'m':m,'p':ip(x[f'{c}_{col}_odds'].values),'hit':hit.values}))
r=pd.concat(rows).groupby('m').agg(n=('hit','size'),imp=('p','mean'),act=('hit','mean'))
r['ratio']=r.act/r.imp; r=r.loc[['Keputusan juri','KO/TKO','Submission']]; print(r.round(3))
fig,ax=new(9.6,4.8)
y=np.arange(3)
ax.barh(y-.19,r.imp*100,height=.36,color=MUTE,label='peluang menurut odds')
ax.barh(y+.19,r.act*100,height=.36,color=[BLUE,ORANGE,ORANGE],label='kenyataan')
for i,rr in enumerate(r.itertuples()):
    ax.text(rr.imp*100+.4,i-.19,f'{rr.imp*100:.1f}%'.replace('.',','),va='center',fontsize=9.5,color=SUB)
    ax.text(rr.act*100+.4,i+.19,f'{rr.act*100:.1f}%'.replace('.',','),va='center',fontsize=9.5,color=INK)
    ax.text(31.5,i,f'terjadi {rr.ratio*100:.0f} dari\n100 yang "dibayar"',va='center',fontsize=10,color=ORANGE if i else BLUE,fontweight='bold')
ax.set_yticks(y); ax.set_yticklabels(r.index); ax.invert_yaxis(); ax.set_xlim(0,40); ax.grid(axis='y',visible=False)
ax.set_xlabel('Rata-rata peluang per petarung (%)')
ax.set_title('Kemenangan KO dan submission paling mahal\ndibandingkan seberapa sering terjadi')
subtitle(ax,'Abu-abu = peluang menurut odds cara menang (termasuk margin bandar), berwarna = kenyataan')
save(fig,F,'cara-menang',SRC)
