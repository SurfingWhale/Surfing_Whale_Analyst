from style import *
from elo import run_elo
import pandas as pd, numpy as np
r,R=run_elo()
SRC='Sumber: hasil pertandingan internasional (martj42/international_results), rating Elo hitungan sendiri.'
F='timnas'
def team(T):
    i=r[(r.home_team==T)|(r.away_team==T)].copy(); ih=i.home_team==T
    i['elo_post']=np.nan
    return i,ih
# Elo after each match: recompute by tracking
def series(T):
    i=r[(r.home_team==T)|(r.away_team==T)].copy(); ih=i.home_team==T
    pre=np.where(ih,i.elo_h,i.elo_a)
    s=pd.Series(pre,index=i.date)
    return s.resample('QE').last().dropna()
fig,ax=new(8,5)
cols={'Indonesia':ORANGE,'Vietnam':BLUE,'Thailand':AQUA,'Malaysia':MUTE}
for t,c in cols.items():
    s=series(t)['2005':]
    ax.plot(s.index,s.values,color=c,lw=2.6 if t=='Indonesia' else 1.6,label=t)
ax.axvspan(pd.Timestamp('2020-01-01'),pd.Timestamp('2025-01-06'),color='#f4f4f4',zorder=0)
ax.text(pd.Timestamp('2020-03-01'),1215,'Era Shin Tae-yong',fontsize=9,color=SUB)
for d,y,t in [('2021-05-01',('2017-06-01',1250),'Mei 2021:\n0% naturalisasi'),('2024-10-01',('2023-01-01',1640),'Okt 2024:\n±48%'),('2025-03-15',('2026-06-01',1380),'Mar 2025:\n±74%')]:
    ax.annotate(t,(pd.Timestamp(d),series('Indonesia')[:d].iloc[-1]),xytext=(pd.Timestamp(y[0]),y[1]),fontsize=8.5,color=ORANGE,ha='center',arrowprops=dict(arrowstyle='-',color=ORANGE,lw=.8))
ax.set_ylim(1200,1720); ax.set_ylabel('Rating Elo')
ax.legend(loc='upper left',ncol=2,fontsize=9)
ax.set_title('Timnas naik paling cepat sebelum gelombang naturalisasi')
subtitle(ax,'Rating Elo per kuartal, 2005–2026. Persentase: porsi pemain naturalisasi di skuad (Databoks).')
save(fig,F,'elo-asean',SRC)

# period stats
T='Indonesia'
i=r[(r.home_team==T)|(r.away_team==T)].copy(); ih=i.home_team==T
i['gf']=np.where(ih,i.home_score,i.away_score); i['ga']=np.where(ih,i.away_score,i.home_score)
i['opp_elo']=np.where(ih,i.elo_a,i.elo_h); i['opp']=np.where(ih,i.away_team,i.home_team)
i['exp']=np.where(ih,i.exp_h,1-i.exp_h); res=np.sign(i.gf-i.ga); i['pts']=res.map({1:3,0:1,-1:0}); i['score']=res.map({1:1,0:.5,-1:0})
def per(d):
    if d<pd.Timestamp('2020-01-01'): return '2015–2019'
    if d<pd.Timestamp('2024-01-01'): return '2020–2023'
    if d<pd.Timestamp('2026-01-01'): return '2024–2025'
    return '2026'
j=i[i.date>='2015-01-01'].copy(); j['per']=j.date.map(per)
j['tier']=pd.cut(j.opp_elo,[0,1450,1650,3000],labels=['Lebih lemah (<1450)','Setara (1450–1650)','Kuat (>1650)'])
P=['2015–2019','2020–2023','2024–2025','2026']
ct=j.groupby(['per','tier'],observed=False).size().unstack().reindex(P)
fig,ax=new(8,4.6)
left=np.zeros(len(P)); cc=[MUTE,BLUE,ORANGE]
for k,c in zip(ct.columns,cc):
    ax.barh(P,ct[k],left=left,color=c,label=k,height=.6)
    for y,(l,v) in enumerate(zip(left,ct[k])):
        if v>0: ax.text(l+v/2,y,int(v),ha='center',va='center',color='white',fontsize=10,fontweight='bold')
    left+=ct[k].values
ax.invert_yaxis(); ax.set_xlabel('Jumlah pertandingan'); ax.grid(axis='y',visible=False)
ax.legend(loc='lower right',fontsize=9)
ax.set_title('Lawan timnas tiba-tiba jauh lebih berat')
subtitle(ax,'Pertandingan per periode, dikelompokkan menurut rating Elo lawan saat itu.')
save(fig,F,'lawan',SRC)

g=j.groupby(['per','tier'],observed=False).agg(ppg=('pts','mean'),ga=('ga','mean'),n=('pts','size')).reset_index()
fig,(a1,a2)=new(9,4.6,ncols=2)
for ax,col,tt in [(a1,'ppg','Poin per laga'),(a2,'ga','Kebobolan per laga')]:
    for k,(tier,c) in enumerate(zip(['Setara (1450–1650)','Kuat (>1650)'],[BLUE,ORANGE])):
        d=g[g.tier==tier].set_index('per').reindex(P)
        x=np.arange(len(P))+(k-.5)*.38
        ax.bar(x,d[col],width=.36,color=c,label=tier)
        for xx,v,n in zip(x,d[col],d.n):
            if n>0: ax.text(xx,v+0.05,f'{v:.2f}'.replace('.',','),ha='center',fontsize=8.5)
    ax.set_xticks(range(len(P))); ax.set_xticklabels(P,fontsize=9); ax.set_title(tt,fontsize=12); ax.grid(axis='x',visible=False)
a1.legend(fontsize=8.5,loc='upper left')
fig.suptitle('Melawan tim setara, timnas berubah dari kalah jadi bersaing',x=0.02,ha='left',fontweight='bold',fontsize=14)
save(fig,F,'setara-kuat',SRC+' Tanpa laga melawan tim kuat pada 2026.')

# matches vs strong 2024-2025 dot plot
s=j[(j.per=='2024–2025')&(j.opp_elo>1650)].sort_values('date')
fig,ax=new(8,5)
for y,(_,m) in enumerate(s.iterrows()):
    c=AQUA if m.gf>m.ga else (YELLOW if m.gf==m.ga else ORANGE)
    ax.barh(y,m.gf-m.ga,color=c,height=.6)
    ax.text(0.15 if m.gf-m.ga<=0 else -0.15,y,f"{m.opp} {int(m.gf)}–{int(m.ga)} ({m.date:%b %Y})",va='center',ha='left' if m.gf-m.ga<=0 else 'right',fontsize=8.5)
ax.set_yticks([]); ax.axvline(0,color=MUTE); ax.invert_yaxis(); ax.set_xlabel('Selisih gol (positif = menang)'); ax.set_xlim(-6.5,3)
ax.set_title('13 laga melawan tim kuat: satu menang, dua seri')
subtitle(ax,'Lawan dengan rating Elo di atas 1650, 2024–2025.')
save(fig,F,'tim-kuat',SRC)
print(len(s),(s.gf>s.ga).sum(),(s.gf==s.ga).sum())

# Staircase: points per game by opponent tier, one panel per tier
TIERS=[('Lebih lemah (<1450)','Anak tangga 1: tim lebih lemah','2020–2023'),
       ('Setara (1450–1650)','Anak tangga 2: tim setara','2024–2025'),
       ('Kuat (>1650)','Anak tangga 3: tim kuat',None)]
fig,axs=new(11,4.6,ncols=3,sharey=True)
for ax,(tier,tt,hl) in zip(axs,TIERS):
    d=g[g.tier==tier].set_index('per').reindex(P)
    cols=[ORANGE if p==hl else MUTE for p in P]
    ax.bar(range(len(P)),d.ppg.fillna(0),color=cols,width=.62)
    for x,(v,n) in enumerate(zip(d.ppg,d.n)):
        lab='tidak\nada laga' if not n else f'{v:.2f}'.replace('.',',')+f'\n({int(n)} laga)'
        ax.text(x,(0 if not n else v)+0.06,lab,ha='center',va='bottom',fontsize=8.5,color=INK if n else SUB)
    ax.set_xticks(range(len(P))); ax.set_xticklabels(P,fontsize=8.5); ax.set_title(tt,fontsize=11.5,pad=8); ax.grid(axis='x',visible=False)
    ax.set_ylim(0,3.1)
axs[0].set_ylabel('Poin per laga (maksimal 3)')
from matplotlib.ticker import FuncFormatter
axs[0].yaxis.set_major_formatter(FuncFormatter(lambda v,_: f'{v:.1f}'.replace('.',',')))
axs[2].text(1.5,1.6,'Belum naik',ha='center',fontsize=12,color=ORANGE,fontweight='bold')
fig.suptitle('Timnas naik kelas seperti menaiki tangga, satu anak tangga per periode',x=0.02,ha='left',fontweight='bold',fontsize=14)
save(fig,F,'tangga',SRC)
