import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
D='data/likely'
a=pd.read_csv(f'{D}/absolute_judgements.csv');p=pd.read_csv(f'{D}/pairwise_comparisons.csv')
F='kata-peluang'; SRC='Sumber: kuis CAPphrase (Adam Kucharski) via TidyTuesday, 5.174 responden, Jan–Feb 2026'
w=a.pivot(index='response_id',columns='term',values='probability')
ID={'Almost No Chance':'Almost no chance','Highly Unlikely':'Highly unlikely','Remote Chance':'Remote chance','Chances are Slight':'Chances are slight',
 'Improbable':'Improbable','Little Chance':'Little chance','Unlikely':'Unlikely','May Happen':'May happen','Might Happen':'Might happen','Could Happen':'Could happen',
 'About Even':'About even','Better than Even':'Better than even','Realistic Possibility':'Realistic possibility','Likely':'Likely','Probable':'Probable',
 'Very Good Chance':'Very good chance','Highly Likely':'Highly likely','Almost Certain':'Almost certain','Will Happen':'Will happen'}
q=a.groupby('term').probability.quantile([.1,.25,.5,.75,.9]).unstack()
q['mean']=a.groupby('term').probability.mean()
q=q.sort_values([.5,'mean'])
# 1 interval chart
fig,ax=new(8.6,7.4)
hot={'Realistic Possibility':ORANGE,'May Happen':BLUE,'Might Happen':BLUE,'Could Happen':BLUE}
for i,(t,r) in enumerate(q.iterrows()):
    c=hot.get(t,MUTE); ci=hot.get(t,INK)
    ax.plot([r[.1],r[.9]],[i,i],color=c,lw=2,alpha=.55,solid_capstyle='round')
    ax.plot([r[.25],r[.75]],[i,i],color=c,lw=7,alpha=.9,solid_capstyle='butt')
    ax.scatter([r[.5]],[i],s=46,color='white',edgecolor=ci,lw=2,zorder=3)
ax.set_yticks(range(len(q)));ax.set_yticklabels([ID[t] for t in q.index]);ax.set_xlim(-2,102)
ax.set_xlabel('Peluang yang dibayangkan (%)');ax.grid(axis='y',visible=False)
ax.set_title('Satu kata, banyak angka')
subtitle(ax,'Garis tipis: 80% jawaban di tengah. Balok: separuh di tengah. Lingkaran: median.')
save(fig,F,'rentang',SRC)
# 2 stacked vs yardstick
ys=[('Remote Chance',0,5),('Highly Unlikely',10,20),('Unlikely',25,35),('Realistic Possibility',40,49),('Likely',55,75),('Probable',55,75),('Highly Likely',80,90),('Almost Certain',95,99)]
rows=[]
for t,lo,hi in ys:
    s=w[t]; rows.append((t,(s<lo).mean()*100,((s>=lo)&(s<=hi)).mean()*100,(s>hi).mean()*100,lo,hi))
fig,ax=new(9,5.6)
for i,(t,b,inn,ab,lo,hi) in enumerate(rows[::-1]):
    ax.barh(i,b,color=BLUE,height=.62);ax.barh(i,inn,left=b,color=AQUA,height=.62);ax.barh(i,ab,left=b+inn,color=ORANGE,height=.62)
    ax.text(b+inn/2,i,f'{inn:.0f}%',ha='center',va='center',color='white',fontsize=10,fontweight='bold')
    rng=f'{lo}–{hi}%' if t not in('Realistic Possibility','Almost Certain','Remote Chance') else {'Realistic Possibility':'40–<50%','Almost Certain':'95–<100%','Remote Chance':'≤5%'}[t]
    ax.text(101.5,i,rng,va='center',fontsize=9.5,color=SUB)
ax.set_yticks(range(len(rows)));ax.set_yticklabels([ID[r[0]] for r in rows[::-1]]);ax.set_xlim(0,100);ax.grid(visible=False)
ax.set_xlabel('Bagian responden (%)')
ax.set_title('Kamus intelijen Inggris vs pembaca biasa')
subtitle(ax,'Biru: di bawah rentang resmi. Hijau: pas. Oranye: di atas. Kanan: rentang resmi.')
save(fig,F,'kamus-resmi',SRC+'; rentang: PHIA Probability Yardstick 2025')
# 3 histogram RP
s=w['Realistic Possibility']
fig,ax=new(8.6,4.8)
cnt=s.value_counts().sort_index()
cols=[AQUA if 40<=v<50 else (ORANGE if v>=50 else BLUE) for v in cnt.index]
ax.bar(cnt.index,cnt.values,width=1.6,color=cols)
ax.axvspan(39.5,49.5,color=AQUA,alpha=.12,lw=0)
ax.text(44.5,cnt.max()*0.97,'rentang\nresmi',ha='center',va='top',fontsize=9.5,color=AQUA)
ax.set_xlim(-2,102);ax.set_xlabel('Angka yang diberikan untuk "realistic possibility" (%)');ax.set_ylabel('Jumlah orang')
ax.set_title('Ramalan "di bawah 50%" yang dibaca "di atas 50%"')
subtitle(ax,f'{(s>50).mean()*100:.0f}% responden memberi angka di atas 50; hanya {((s>=40)&(s<50)).mean()*100:.0f}% di rentang resmi.')
save(fig,F,'realistic-possibility',SRC)
# 4 consistency vs gap
med=a.groupby('term').probability.median()
p['v1']=[w.at[r,t] for r,t in zip(p.response_id,p.term1)];p['v2']=[w.at[r,t] for r,t in zip(p.response_id,p.term2)]
d=p[p.v1!=p.v2].copy();d['cons']=d.selected==np.where(d.v1>d.v2,d.term1,d.term2);d['gap']=abs(d.v1-d.v2)
bins=[0,5,10,20,40,100];lab=['1–5','6–10','11–20','21–40','>40']
c1=d.groupby(pd.cut(d.gap,bins)).cons.mean()*100
p['hi']=np.where(med[p.term1].values>=med[p.term2].values,p.term1,p.term2);p['mg']=abs(med[p.term1].values-med[p.term2].values)
e=p[p.mg>0];c2=e.groupby(pd.cut(e.mg,bins)).apply(lambda x:(x.selected==x.hi).mean()*100)
fig,ax=new(8.6,4.9)
x=np.arange(5)
ax.plot(x,c2.values,marker='o',color=BLUE,lw=2.4,ms=8,label='Sepakat dengan urutan orang banyak')
ax.plot(x,c1.values,marker='s',color=ORANGE,lw=2.4,ms=8,label='Konsisten dengan angka sendiri')
for xi,v in zip(x,c2.values): ax.text(xi,v+1.6,f'{v:.0f}',ha='center',color=BLUE,fontsize=9.5)
for xi,v in zip(x,c1.values): ax.text(xi,v-3.6,f'{v:.0f}',ha='center',color=ORANGE,fontsize=9.5)
ax.axhline(50,color=MUTE,lw=1,ls='--');ax.text(-0.1,51,'tebak koin',color=SUB,fontsize=9)
ax.set_xticks(x);ax.set_xticklabels(lab);ax.set_xlabel('Jarak antara dua kata (poin persen)');ax.set_ylabel('% pilihan "kata mana lebih besar"')
ax.set_ylim(45,103);ax.legend(loc='lower right',bbox_to_anchor=(1,0.1))
ax.set_title('Urutannya disepakati, jaraknya tidak')
subtitle(ax,'Kalau dua kata berdekatan, orang bahkan tak sepakat dengan jawabannya sendiri.')
save(fig,F,'urutan',SRC)
print(c1.round(1).tolist(),c2.round(1).tolist())
# 5 likely vs probable 2D
l=w['Likely'];pr=w['Probable']
H,xe,ye=np.histogram2d(l,pr,bins=[np.arange(-2.5,103,5)]*2)
fig,ax=new(7.2,6.4)
im=ax.imshow(np.log1p(H.T),origin='lower',extent=[-2.5,102.5,-2.5,102.5],cmap='Blues',aspect='equal')
ax.plot([0,100],[0,100],color=ORANGE,lw=1.2,ls='--')
ax.text(8,88,f'Probable lebih besar\n{(pr>l).mean()*100:.0f}% orang',fontsize=10,color=INK)
ax.text(62,8,f'Likely lebih besar\n{(l>pr).mean()*100:.0f}% orang',fontsize=10,color=INK)
ax.set_xlabel('Angka untuk "likely" (%)');ax.set_ylabel('Angka untuk "probable" (%)');ax.grid(visible=False)
ax.set_title('Likely atau probable, mana lebih besar?')
subtitle(ax,f'Kotak 5 poin; makin gelap makin ramai. Garis: sama besar ({(l==pr).mean()*100:.0f}% orang).')
save(fig,F,'likely-probable',SRC)
