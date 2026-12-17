from style import *
import pandas as pd, numpy as np
from scipy.stats import binomtest, norm
F='adu-penalti'; SRC='Sumber: martj42/international_results (shootouts.csv), Apesteguia & Palacios-Huerta (2010), Kocher, Lenz & Sutter (2010). Hitungan sendiri.'
s=pd.read_csv('data/shootouts.csv',parse_dates=['date'])
r=pd.read_csv('data/results.csv',parse_dates=['date'])
k=s.dropna(subset=['first_shooter']).assign(fw=lambda d:d.first_shooter==d.winner)
rows=[('Apesteguia & Palacios-\nHuerta (2010)',78,129,MUTE),('Kocher, Lenz &\nSutter (2010)',140,262,MUTE)]
a=k[k.date.dt.year<=2009]; b=k[k.date.dt.year>=2010]
rows+= [('Data ini, semua\n(1976–2026)',int(k.fw.sum()),len(k),BLUE),('Data ini,\n1976–2009',int(a.fw.sum()),len(a),BLUE),('Data ini,\n2010–2026',int(b.fw.sum()),len(b),ORANGE)]
fig,ax=new(8.4,5)
for y,(lab,w,n,c) in enumerate(rows):
    t=binomtest(w,n); lo,hi=t.proportion_ci(); p=w/n
    ax.plot([lo*100,hi*100],[y,y],color=c,lw=6,alpha=.35,solid_capstyle='round'); ax.plot(p*100,y,'o',color=c,ms=10)
    ax.text(hi*100+1,y,f'{p*100:.1f}%  ({w} dari {n})'.replace('.',','),va='center',fontsize=9.5)
ax.axvline(50,color=INK,lw=1,ls='--'); ax.text(50.4,-0.45,'50%: tidak ada keuntungan',fontsize=8.5,color=SUB)
ax.set_yticks(range(len(rows))); ax.set_yticklabels([x[0] for x in rows],fontsize=9.5); ax.invert_yaxis(); ax.set_xlim(35,85)
ax.set_xlabel('Porsi adu penalti yang dimenangkan tim yang menendang pertama (%)'); ax.grid(axis='y',visible=False)
ax.set_title('Keuntungan menendang pertama menghilang setelah 2010')
subtitle(ax,'Titik: porsi kemenangan. Pita: selang kepercayaan 95%.')
save(fig,F,'penendang-pertama',SRC)

c=s.groupby(s.date.dt.year).size().reindex(range(1970,2027),fill_value=0)
fig,ax=new(8,4.4)
ax.bar(c.index,c.values,color=BLUE,width=.8)
roll=c.rolling(5,center=True).mean(); ax.plot(roll.index,roll.values,color=ORANGE,lw=2,label='Rata-rata 5 tahun')
ax.set_title('Adu penalti makin sering terjadi'); subtitle(ax,'Jumlah adu penalti di laga internasional pria per tahun, 1970–2026.')
ax.annotate('2020: pandemi,\nhanya 4',(2020,4),xytext=(2008,30),fontsize=8.5,color=SUB,arrowprops=dict(arrowstyle='-',color=MUTE))
ax.legend(fontsize=9,loc='upper left'); ax.grid(axis='x',visible=False)
save(fig,F,'per-tahun','Sumber: martj42/international_results (shootouts.csv).')

# power curve
fig,ax=new(8,4.6)
ps=np.linspace(0.52,0.65,100)
def nreq(p,alpha=.05,power=.8):
    za=norm.ppf(1-alpha/2); zb=norm.ppf(power)
    return ((za*0.5+zb*np.sqrt(p*(1-p)))/(p-0.5))**2
ax.plot(ps*100,nreq(ps),color=BLUE,lw=2.5); ax.set_yscale('log'); import matplotlib.ticker as mt; ax.yaxis.set_major_formatter(mt.FuncFormatter(lambda v,_: f'{v:,.0f}'.replace(',','.'))); ax.set_yticks([100,200,500,1000,2000,5000])
for p,lab in [(0.6,'60%'),(0.55,'55%'),(0.53,'53%')]:
    n=nreq(p); ax.plot(p*100,n,'o',color=ORANGE); ax.text(p*100+.3,n*1.15,f'{lab}: ±{n:,.0f} adu penalti'.replace(',','.'),fontsize=9)
ax.axhline(268,color=MUTE,ls='--'); ax.text(63,290,'Data ini: 268',fontsize=9,color=SUB)
ax.set_xlabel('Peluang menang tim penendang pertama yang ingin dideteksi (%)'); ax.set_ylabel('Adu penalti yang dibutuhkan')
ax.set_title('Keuntungan kecil butuh sampel yang sangat besar'); subtitle(ax,'Jumlah adu penalti untuk mendeteksi keuntungan dengan kekuatan uji 80% (α = 5%).')
save(fig,F,'ukuran-sampel','Sumber: hitungan sendiri, uji binomial dua sisi dengan pendekatan normal.')
for p in (0.53,0.55,0.6): print(p, round(nreq(p)))

m=s.merge(r,on=['date','home_team','away_team'],how='left'); nn=m[m.neutral==False]
hw=int((nn.winner==nn.home_team).sum()); nt=len(nn)
ne=m[m.neutral==True]; print('neutral first listed',(ne.winner==ne.home_team).mean(),len(ne))
fig,ax=new(8,3.6)
lo,hi=binomtest(hw,nt).proportion_ci(); kk=k.copy()
data=[('Tuan rumah (stadion sendiri)',hw,nt,AQUA),('Penendang pertama (semua)',int(k.fw.sum()),len(k),BLUE)]
for y,(lab,w,n,cc) in enumerate(data):
    lo,hi=binomtest(w,n).proportion_ci(); ax.plot([lo*100,hi*100],[y,y],color=cc,lw=6,alpha=.35); ax.plot(w/n*100,y,'o',color=cc,ms=10)
    ax.text(hi*100+1,y,f'{w/n*100:.1f}%  ({w} dari {n})'.replace('.',','),va='center',fontsize=9.5)
ax.axvline(50,color=INK,ls='--',lw=1); ax.set_yticks([0,1]); ax.set_yticklabels([d[0] for d in data]); ax.invert_yaxis(); ax.set_xlim(40,70); ax.grid(axis='y',visible=False)
ax.set_xlabel('Porsi adu penalti yang dimenangkan (%)'); ax.set_title('Penonton sendiri tampak lebih membantu daripada urutan')
subtitle(ax,'Adu penalti di stadion tuan rumah (bukan tempat netral), 1970–2026.')
save(fig,F,'tuan-rumah',SRC.split(', Apes')[0]+'.')
print(hw,nt,binomtest(hw,nt).pvalue)
