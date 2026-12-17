import sys; sys.path.insert(0,'.')
from style import *
from matplotlib.ticker import FuncFormatter
COM=FuncFormatter(lambda v,p: f'{v:.2f}'.rstrip('0').rstrip('.').replace('.',','))
import pandas as pd, numpy as np, statsmodels.formula.api as smf, statsmodels.api as sm, warnings; warnings.filterwarnings('ignore')
d0=pd.read_csv('data/data6/chol.csv'); d0=d0[(d0.age>=20)&(d0.followup_months>0)].dropna(subset=['total_chol','hdl']).copy()
d0['py']=d0.followup_months/12; d0['male']=(d0.sex=='Male').astype(int)
d0['heart']=d0.cause_of_death.isin(['Heart disease','Cerebrovascular (stroke)']).astype(int)
d0['other']=((d0.died==1)&(d0.heart==0)).astype(int)
F='kolesterol-baik'; SRC='Sumber: NHANES 1999–2018 tertaut data kematian NCHS sampai 2019, via TidyTuesday (2026-11-17). Olahan sendiri.'
def fit(d,outcome,var,bins,lab,ref):
    d=d.copy(); d['g']=pd.cut(d[var],bins,right=False,labels=lab).astype(str)
    m=smf.glm(f"{outcome} ~ C(g, Treatment('{ref}')) + age + I(age**2) + male", data=d, family=sm.families.Poisson(), offset=np.log(d.py)).fit()
    p=m.params.filter(like='C(g'); ci=m.conf_int().loc[p.index]
    r={k.split('T.')[1][:-1]:(np.exp(v),np.exp(ci.loc[k,0]),np.exp(ci.loc[k,1])) for k,v in p.items()}; r[ref]=(1,1,1); return r
# 1 histogram of HDL
fig,ax=new(9,4.8)
h=d0.hdl.clip(upper=150)
ax.hist(h[h<100],bins=np.arange(10,101,5),color=BLUE,edgecolor='white')
ax.hist(h[h>=100],bins=np.arange(100,155,5),color=ORANGE,edgecolor='white')
n100=(d0.hdl>=100).sum(); sh=n100/len(d0)*100
ax.annotate(f'100 mg/dL ke atas:\n{n100} orang ({sh:.1f}%)'.replace('.',','),xy=(110,300),xytext=(112,2600),fontsize=10,color=ORANGE,fontweight='bold')
ax.axvline(40,color=INK,lw=1,ls=':'); ax.text(39,6900,'batas "rendah"\n40 mg/dL',fontsize=9,color=SUB,va='top',ha='right')
ax.set_xlabel('HDL ("kolesterol baik"), mg/dL. Nilai di atas 150 digabung ke 150'); ax.set_ylabel('Jumlah orang')
ax.set_title('Cuma sekitar 1 dari 80 orang punya HDL 100 ke atas')
subtitle(ax,f'Sebaran HDL {len(d0):,} orang dewasa Amerika dalam survei NHANES 1999–2018.'.replace(',','.'))
save(fig,F,'sebaran',SRC)
print('median hdl',d0.hdl.median(), 'share<40',(d0.hdl<40).mean())
# 2 U curve: fine bins, line + band
hb=[0,30,35,40,45,50,55,60,65,70,80,90,100,400]; hl=[f'{a}' for a in hb[:-1]]
r=fit(d0,'died','hdl',hb,hl,'55')
mid={'0':27,'30':32.5,'35':37.5,'40':42.5,'45':47.5,'50':52.5,'55':57.5,'60':62.5,'65':67.5,'70':75,'80':85,'90':95,'100':110}
x=np.array([mid[k] for k in hl]); y=np.array([r[k][0] for k in hl]); lo=np.array([r[k][1] for k in hl]); hi=np.array([r[k][2] for k in hl])
fig,ax=new(9,5.2)
ax.fill_between(x,lo,hi,color=BLUE,alpha=.15,lw=0); ax.plot(x,y,color=BLUE,lw=2.6,marker='o',ms=5)
ax.axhline(1,color=INK,lw=1)
ax.scatter([x[-1]],[y[-1]],s=90,color=ORANGE,zorder=5)
ax.text(x[-1]-1,y[-1]+0.08,f'100+: {y[-1]:.2f}×'.replace('.',','),ha='right',fontsize=10.5,color=ORANGE,fontweight='bold')
ax.text(x[0]+1,y[0]+0.07,f'di bawah 30: {y[0]:.2f}×'.replace('.',','),fontsize=10,color=BLUE,fontweight='bold')
ax.text(57.5,0.83,'pembanding: 55–59',ha='center',fontsize=9.5,color=SUB)
ax.set_ylim(0.75,1.95); ax.set_xlim(22,116); ax.set_xticks([30,40,50,60,70,80,90,100,110]); ax.set_xticklabels(['30','40','50','60','70','80','90','100','100+'])
ax.set_xlabel('HDL, mg/dL'); ax.set_ylabel('Laju kematian relatif'); ax.yaxis.set_major_formatter(COM)
ax.set_title('Kurva "kolesterol baik" berbentuk senyum, bukan tangga')
subtitle(ax,'Laju kematian dibanding HDL 55–59, sudah disesuaikan usia dan jenis kelamin. Pita: selang kepercayaan 95%.')
save(fig,F,'senyum',SRC)
print({k:tuple(round(v,2) for v in r[k]) for k in hl})
# 3 forest: robustness for 100+ and <40
hb2=[0,40,50,60,80,100,400]; hl2=['<40','40-49','50-59','60-79','80-99','100+']
d3=d0[d0.followup_months>36].copy(); d3['py']=(d3.followup_months-36)/12
cuts=[('Semua orang',d0,'died'),('Tanpa 3 tahun pertama',d3,'died'),('Laki-laki',d0[d0.male==1],'died'),('Perempuan',d0[d0.male==0],'died'),
      ('Usia di bawah 60',d0[d0.age<60],'died'),('Usia 60 ke atas',d0[d0.age>=60],'died')]
rows=[]
for lab,dd,o in cuts:
    rr=fit(dd,o,'hdl',hb2,hl2,'50-59'); rows.append((lab,)+rr['100+']+rr['<40'])
t=pd.DataFrame(rows,columns=['lab','h','hl','hh','l','ll','lh']); print(t.round(2))
fig,ax=new(9,5.2); y=np.arange(len(t))[::-1]
ax.errorbar(t.h,y+0.13,xerr=[t.h-t.hl,t.hh-t.h],fmt='o',color=ORANGE,ms=8,capsize=0,lw=2,label='HDL 100 ke atas')
ax.errorbar(t.l,y-0.13,xerr=[t.l-t.ll,t.lh-t.l],fmt='s',color=BLUE,ms=7,capsize=0,lw=2,label='HDL di bawah 40')
ax.axvline(1,color=INK,lw=1); ax.set_yticks(y); ax.set_yticklabels(t.lab); ax.grid(axis='y',visible=False)
ax.set_xlim(0.7,2.8); ax.set_xlabel('Laju kematian relatif dibanding HDL 50–59 (garis: selang kepercayaan 95%)')
ax.legend(loc='lower right',fontsize=10); ax.xaxis.set_major_formatter(COM)
ax.set_title('Pola di dua ujung bertahan saat datanya diiris')
subtitle(ax,'Setiap baris adalah model terpisah, disesuaikan usia dan jenis kelamin.')
save(fig,F,'irisan',SRC)
# 4 heart vs other deaths
rh=fit(d0,'heart','hdl',hb2,hl2,'50-59'); ro=fit(d0,'other','hdl',hb2,hl2,'50-59')
fig,axs=plt.subplots(1,2,figsize=(9,4.9),sharey=True)
for ax,rr,ttl,c in [(axs[0],rh,'Kematian jantung dan stroke',PURPLE),(axs[1],ro,'Kematian karena sebab lain',YELLOW)]:
    v=[rr[k][0] for k in hl2]; yy=np.arange(len(hl2))
    ax.hlines(yy,1,v,color=c,lw=3); ax.scatter(v,yy,color=c,s=70,zorder=3); ax.axvline(1,color=INK,lw=1)
    for a,b in zip(v,yy): ax.text(a+(0.04 if a>=1 else -0.04),b,f'{a:.2f}'.replace('.',','),va='center',ha='left' if a>=1 else 'right',fontsize=9.5,color=SUB)
    ax.set_title(ttl,loc='left',fontsize=11.5,pad=8); ax.xaxis.set_major_formatter(COM); ax.set_xlim(0.6,1.9); ax.grid(axis='y',visible=False)
axs[0].set_yticks(np.arange(len(hl2))); axs[0].set_yticklabels([f'HDL {k}' for k in hl2])
fig.suptitle('HDL rendah dekat dengan jantung. HDL sangat tinggi tidak',x=0.01,ha='left',fontsize=14,fontweight='bold',y=0.98)
fig.text(0.01,0.885,'Laju kematian relatif dibanding HDL 50–59, disesuaikan usia dan jenis kelamin.',fontsize=10,color=SUB)
fig.tight_layout(rect=(0,0.05,1,0.86)); fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
p=f'{REPO}/{F}/penyebab.png'; fig.savefig(p,dpi=200); w,h=fig.get_size_inches()*200; plt.close(fig); print(p,int(w),int(h))
print('heart',{k:tuple(round(v,2) for v in rh[k]) for k in hl2}); print('other',{k:tuple(round(v,2) for v in ro[k]) for k in hl2})
print('n',len(d0),'deaths',d0.died.sum(),'py',round(d0.py.sum()),'heart deaths',d0.heart.sum(), 'median fu yrs',d0.followup_months.median()/12)
tb=[0,160,200,240,280,1000]; tl=['<160','160-199','200-239','240-279','280+']
print('TC',{k:tuple(round(v,2) for v in fit(d0,'died','total_chol',tb,tl,'160-199')[k]) for k in tl})
print('TC heart',{k:tuple(round(v,2) for v in fit(d0,'heart','total_chol',tb,tl,'160-199')[k]) for k in tl})
