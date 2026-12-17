import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
s=pd.read_csv('data/fide/september.csv');s['age']=2025-s.bday
F='catur-perempuan'; SRC='Sumber: daftar rating standar FIDE September 2025 via TidyTuesday, 203.191 pemain'
# 1 pyramid
bins=list(range(0,85,5))+[200];lab=[f'{b}–{b+4}' for b in bins[:-2]]+['80+']
s['ag']=pd.cut(s.age,bins,right=False,labels=lab)
c=s.groupby(['ag','sex'],observed=False).size().unstack(fill_value=0);c=c[c.sum(axis=1)>100]
fig,ax=new(8.6,6.4)
y=np.arange(len(c))
ax.barh(y,-c['M'],color=BLUE,height=.8);ax.barh(y,c['F']*1,color=ORANGE,height=.8)
for yi,(m,f) in enumerate(zip(c['M'],c['F'])):
    if m+f>500: ax.text(f+300,yi,f'{f/(m+f)*100:.0f}%',va='center',fontsize=9,color=ORANGE)
ax.set_yticks(y);ax.set_yticklabels(c.index);ax.set_ylabel('Umur pada 2025')
t=np.array([-25000,-20000,-15000,-10000,-5000,0,5000]);ax.set_xticks(t);ax.set_xticklabels([f'{abs(v)//1000} rb' if v else '0' for v in t])
ax.set_xlim(-c['M'].max()*1.04,9500);ax.grid(axis='y',visible=False);ax.axvline(0,color=INK,lw=.8)
ax.text(-13000,len(c)-0.6,'laki-laki',color=BLUE,fontsize=11,ha='center',fontweight='bold')
ax.text(5000,len(c)-0.6,'perempuan',color=ORANGE,fontsize=11,ha='center',fontweight='bold')
ax.set_title('Anak perempuan main catur, lalu menghilang')
subtitle(ax,'Jumlah pemain menurut umur. Angka oranye: bagian perempuan di kelompok umur itu.')
save(fig,F,'piramida',SRC)
# 2 expected vs actual top-k
rng=np.random.default_rng(2);s['ab']=s.age//2
M=s[s.sex=='M'];Fm=s[s.sex=='F'];need=Fm.ab.value_counts();groups={k:v.rating.values for k,v in M.groupby('ab')}
ks=[1,10,50,100,500,1000];ms=np.sort(M.rating.values)[::-1];fw=np.sort(Fm.rating.values)[::-1]
res=np.array([np.sort(np.concatenate([rng.choice(groups[k],n,replace=n>len(groups[k])) for k,n in need.items() if k in groups]))[::-1][[k-1 for k in ks]] for _ in range(200)]).mean(0)
fig,ax=new(8.8,5.2)
for i,k in enumerate(ks):
    ax.plot([fw[k-1],ms[k-1]],[i,i],color=GRID,lw=6,solid_capstyle='round',zorder=1)
    ax.scatter(ms[k-1],i,s=90,color=BLUE,zorder=3);ax.scatter(fw[k-1],i,s=90,color=ORANGE,zorder=3)
    ax.scatter(res[i],i,s=90,facecolor='white',edgecolor=INK,lw=1.8,zorder=4,marker='D')
    ex=(ms[k-1]-res[i])/(ms[k-1]-fw[k-1])*100
    ax.text(ms[k-1]+14,i,f'{ex:.0f}%',va='center',fontsize=10,color=INK)
ax.set_yticks(range(len(ks)));ax.set_yticklabels([f'peringkat {k}' if k>1 else 'nomor 1' for k in ks]);ax.invert_yaxis()
ax.set_xlabel('Rating FIDE');ax.grid(axis='y',visible=False);ax.set_xlim(1980,2920)
ax.scatter([],[],color=BLUE,label='laki-laki');ax.scatter([],[],color=ORANGE,label='perempuan')
ax.scatter([],[],facecolor='white',edgecolor=INK,marker='D',label='perkiraan kalau perempuan = sampel acak\nlaki-laki dengan jumlah dan umur sama')
ax.legend(loc='upper left',fontsize=9)
ax.set_title('Berapa banyak jarak yang dijelaskan jumlah dan umur?')
subtitle(ax,'Angka di kanan: bagian jarak yang hilang kalau jumlah dan umur disamakan.')
save(fig,F,'jarak-teratas',SRC)
print([round(x) for x in res])
# 3 age-matched medians line
bins2=list(range(6,72,4));s['a4']=pd.cut(s.age,bins2,right=False)
g=s.groupby(['a4','sex'],observed=False).rating.median().unstack();n=s.groupby(['a4','sex'],observed=False).size().unstack()
g=g[n.min(axis=1)>=150];mid=[iv.left+2 for iv in g.index]
fig,ax=new(8.6,4.8)
ax.plot(mid,g['M'],color=BLUE,lw=2.6,marker='o',ms=5);ax.plot(mid,g['F'],color=ORANGE,lw=2.6,marker='o',ms=5)
ax.fill_between(mid,g['F'],g['M'],color=MUTE,alpha=.18,lw=0)
ax.text(mid[-1]+.8,g['M'].iloc[-1],'laki-laki',color=BLUE,va='center',fontsize=10)
ax.text(mid[-1]+.8,g['F'].iloc[-1],'perempuan',color=ORANGE,va='center',fontsize=10)
ax.set_xlim(mid[0]-1,mid[-1]+9);ax.set_xlabel('Umur');ax.set_ylabel('Rating median')
ax.set_title('Sampai umur 40, jaraknya kecil')
subtitle(ax,'Rating median per kelompok umur 4 tahun, hanya kelompok dengan 150+ perempuan.')
save(fig,F,'median-umur',SRC)
print(list(zip(mid,g['M'],g['F'])))
# 4 country scatter
r=[]
for fed,x in s.groupby('fed'):
    if len(x)<300: continue
    m=np.sort(x[x.sex=='M'].rating.values)[::-1];f=np.sort(x[x.sex=='F'].rating.values)[::-1]
    if len(f)<10: continue
    r.append((fed,(x.sex=='F').mean()*100,m[:10].mean()-f[:10].mean()))
r=pd.DataFrame(r,columns=['fed','fs','gap'])
fig,ax=new(8.6,5.6)
ax.scatter(r.fs,r.gap,s=34,color=MUTE,alpha=.8)
b=np.polyfit(r.fs,r.gap,1);xx=np.linspace(1,31,10);ax.plot(xx,np.polyval(b,xx),color=SUB,lw=1.2,ls='--')
NM={'INA':'Indonesia','CHN':'Tiongkok','GEO':'Georgia','NOR':'Norwegia','DEN':'Denmark','IND':'India','VIE':'Vietnam','ESP':'Spanyol','RUS':'Rusia','USA':'AS','KAZ':'Kazakhstan','BRA':'Brasil'}
for _,q in r[r.fed.isin(NM)].iterrows():
    hi=q.fed=='INA';ax.scatter(q.fs,q.gap,s=70 if hi else 40,color=ORANGE if hi else BLUE,zorder=3)
    off={'GEO':(-6,-14),'CHN':(6,4),'KAZ':(6,-12),'DEN':(6,4),'NOR':(10,6),'ESP':(-30,-16),'VIE':(-20,8),'RUS':(6,4)}.get(q.fed,(6,4))
    ax.annotate(NM[q.fed],(q.fs,q.gap),xytext=off,textcoords='offset points',fontsize=9.5,color=ORANGE if hi else INK,fontweight='bold' if hi else 'normal')
ax.set_xlabel('Bagian pemain perempuan di federasi (%)');ax.set_ylabel('Jarak rata-rata 10 terbaik (poin)')
ax.set_title('Makin banyak perempuan main, makin kecil jaraknya')
subtitle(ax,f'90 federasi dengan 300+ pemain dan 10+ perempuan. Korelasi {np.corrcoef(r.fs,r.gap)[0,1]:.2f}.')
save(fig,F,'federasi',SRC)
r=r.sort_values('gap');r['rk']=range(1,len(r)+1);print(r[r.fed=='INA'])
