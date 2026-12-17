import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
F='campak'; D='data/mea/'
SRC='Sumber: WHO, data bulanan campak dan rubela (provisional) lewat TidyTuesday. Hitungan sendiri.'
m=pd.read_csv(D+'cases_month.csv'); y=pd.read_csv(D+'cases_year.csv')
i=m[m.iso3=='IDN'].sort_values(['year','month']).copy(); i['t']=i.year+(i.month-.5)/12
# 1 annotated timeline
fig,ax=new(9.6,5.0)
ax.fill_between(i.t,i.measles_total,color=ORANGE,alpha=.25,lw=0); ax.plot(i.t,i.measles_total,color=ORANGE,lw=1.6)
ax.axvspan(2020+2/12,2022,color=GRID,alpha=.7,lw=0)
ax.text(2020.25,2450,'Pandemi:\nposyandu tutup,\npetugas dialihkan',fontsize=8.5,color=SUB,va='top')
pk=i.loc[i.measles_total.idxmax()]
ax.annotate(f"Maret 2023: {int(pk.measles_total):,} kasus\ndalam sebulan".replace(',','.'),(pk.t,pk.measles_total),xytext=(-150,-8),textcoords='offset points',fontsize=8.5,arrowprops=dict(arrowstyle='-',color=SUB,lw=.8))
for yr,lab,yy in [(2019,'2019: 1.822 kasus\nsetahun',1150),(2021,'2021: 290\nkasus setahun',900)]:
    ax.text(yr+.05 if yr==2019 else 2021.05,yy,lab,fontsize=8.5,color=INK)
ax.set_xlim(2012,2025.4); ax.set_ylim(0,3500); ax.set_ylabel('Kasus campak per bulan'); ax.grid(axis='x',visible=False)
ax.set_xticks(range(2012,2026,2))
ax.set_title('Dua tahun sepi, lalu ledakan terbesar dalam satu dekade')
subtitle(ax,'Kasus campak terkonfirmasi di Indonesia per bulan, Januari 2012 sampai Maret 2025.')
save(fig,F,'garis-waktu',SRC)
# 2 slope chart coverage (CDC MMWR)
cov={'Dosis pertama':(88,76,72,84),'Dosis kedua':(71,60,50,67)}
fig,ax=new(8,5)
xs=[0,1,2,3]
for (lab,v),col in zip(cov.items(),[BLUE,PURPLE]):
    ax.plot(xs,v,color=col,lw=3,marker='o',ms=8)
    for x,val in zip(xs,v): ax.annotate(f'{val}%',(x,val),xytext=(0,10),textcoords='offset points',ha='center',fontsize=9.5,color=col,fontweight='bold')
    ax.text(3.15,v[-1],lab,color=col,fontsize=10,va='center')
ax.set_xticks(xs); ax.set_xticklabels(['2019','2020','2021','2022']); ax.set_xlim(-.3,3.9); ax.set_ylim(40,95)
ax.set_ylabel('% anak yang mendapat vaksin MR'); ax.grid(axis='x',visible=False)
ax.set_title('Cakupan imunisasi jatuh tepat saat pandemi')
subtitle(ax,'Cakupan imunisasi campak-rubela rutin di Indonesia, dosis pertama dan kedua.')
save(fig,F,'cakupan',"Sumber: CDC MMWR, Progress Toward Measles and Rubella Elimination, Indonesia 2013–2022 (Oktober 2023).")
# 3 surveillance dumbbell
yi=y[y.iso3=='IDN'].set_index('year')
fig,ax=new(9,4.8)
yrs=list(range(2016,2025))
for k,yr in enumerate(yrs):
    s_=yi.loc[yr,'total_suspected_measles_rubella_cases']; c_=yi.loc[yr,'measles_total']
    ax.plot([c_,s_],[k,k],color=MUTE,lw=2,zorder=1)
    ax.scatter(s_,k,color=SUB,s=40,zorder=2); ax.scatter(c_,k,color=ORANGE,s=40,zorder=3)
    ax.text(s_+600,k,f'{int(s_):,}'.replace(',','.'),va='center',fontsize=8.5,color=SUB)
ax.set_yticks(range(len(yrs))); ax.set_yticklabels(yrs); ax.invert_yaxis(); ax.grid(axis='y',visible=False)
ax.set_xlim(0,44000); ax.set_xlabel('Jumlah kasus')
ax.scatter([],[],color=SUB,label='Kasus suspek yang dilaporkan'); ax.scatter([],[],color=ORANGE,label='Kasus campak terkonfirmasi'); ax.legend(loc='lower right',fontsize=8.5)
ax.set_title('Tahun sepi juga tahun yang kurang terlihat')
subtitle(ax,'Kasus suspek campak dan rubela yang dilaporkan dan diperiksa, dibanding kasus campak, Indonesia.')
save(fig,F,'pengawasan',"Sumber: WHO, data tahunan campak dan rubela (provisional) lewat TidyTuesday.")
# 4 small multiples SE Asia
NM={'IDN':'Indonesia','MYS':'Malaysia','PHL':'Filipina','THA':'Thailand','VNM':'Vietnam'}
COV={'IDN':(88,72),'MYS':(97,96),'PHL':(83,64),'THA':(96,93),'VNM':(95,89)}
fig,axs=plt.subplots(1,5,figsize=(11,3.9),sharey=True)
for ax,c_ in zip(axs,['IDN','PHL','VNM','MYS','THA']):
    s=y[y.iso3==c_].set_index('year').measles_incidence_rate_per_1000000_total_population.loc[2015:2024]
    ax.bar(s.index,s.values,color=[MUTE if yr<2020 else (GRID if yr<2022 else ORANGE) for yr in s.index],width=.8)
    ax.set_yscale('symlog',linthresh=10); ax.set_ylim(0,700)
    ax.set_title(NM[c_],fontsize=11,pad=22,loc='left')
    a,b=COV[c_]; ax.text(0,1.02,f'Cakupan dosis 1: {a}% → {b}%',transform=ax.transAxes,fontsize=8,color=SUB)
    ax.set_xticks([2015,2020,2024]); ax.grid(axis='x',visible=False); ax.tick_params(labelsize=8)
axs[0].set_ylabel('Kasus per 1 juta penduduk (skala log)'); axs[0].set_yticks([0,1,10,100,500]); axs[0].set_yticklabels(['0','1','10','100','500'])
fig.text(0.01,0.97,'Pola yang sama di seluruh kawasan: sepi saat pandemi, lalu kambuh',fontsize=14,fontweight='bold',va='top')
fig.text(0.01,0.905,'Kasus campak per 1 juta penduduk, 2015–2024. Oranye: setelah 2021. Cakupan: 2019 → 2021.',fontsize=10,color=SUB,va='top')
fig.text(0.01,0.01,'Sumber: WHO lewat TidyTuesday; cakupan imunisasi WHO/UNICEF lewat Bank Dunia (SH.IMM.MEAS, revisi 2026).',fontsize=8.5,color=SUB)
fig.subplots_adjust(left=.07,right=.99,top=.72,bottom=.12,wspace=.12)
fig.savefig(f'{REPO}/{F}/tetangga.png',dpi=200); plt.close(fig); print('tetangga 2200 780')
