import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
from matplotlib.ticker import PercentFormatter
F='bpjs-dompet'; D='data/hs/'
SRC='Sumber: WHO Global Health Expenditure Database (lewat ONE Data dan TidyTuesday, April 2026). Hitungan sendiri.'
d=pd.read_csv(D+'hs_merged.csv')
f=pd.read_csv(D+'financing_schemes.csv')
i=f[(f.iso3_code=='IDN')&f.indicator_code.isin(['hf1_che','hf3_che','hf2_che'])].pivot(index='year',columns='indicator_code',values='value')
# 1 shares
fig,ax=new(9,4.8)
ax.plot(i.index,i.hf3_che,color=ORANGE,lw=2.6,label='Dibayar langsung dari kantong rumah tangga')
ax.plot(i.index,i.hf1_che,color=BLUE,lw=2.6,label='Dibayar negara dan jaminan wajib (termasuk BPJS)')
ax.plot(i.index,i.hf2_che,color=MUTE,lw=1.8,label='Asuransi swasta dan skema sukarela')
ax.axvline(2014,color=SUB,ls='--',lw=1); ax.text(2014.2,66,'JKN mulai\nJanuari 2014',fontsize=8.5,color=SUB)
for y in [2010,2013,2023]:
    ax.text(y,i.hf3_che[y]+2,f'{i.hf3_che[y]:.0f}%',ha='center',fontsize=9,color=ORANGE,fontweight='bold')
ax.text(2023,i.hf1_che[2023]+2,f'{i.hf1_che[2023]:.0f}%',ha='center',fontsize=9,color=BLUE,fontweight='bold')
ax.set_ylim(0,72); ax.yaxis.set_major_formatter(PercentFormatter()); ax.legend(loc='upper left',fontsize=8.5)
ax.set_ylabel('Porsi belanja kesehatan'); ax.grid(axis='x',visible=False)
ax.set_title('Sejak BPJS, garis "bayar sendiri" dan "dibayar negara" bertukar tempat')
subtitle(ax,'Siapa yang membayar belanja kesehatan di Indonesia, 2000–2023.')
save(fig,F,'siapa-membayar',SRC)
# 2 per person constant USD
x=d[d.iso3_code=='IDN'].set_index('year')
fig,ax=new(9,4.6)
ax.plot(x.index,x.oop_pc,color=ORANGE,lw=2.6,marker='o',ms=3.5,label='Dari kantong rumah tangga')
ax.plot(x.index,x.gov_pc,color=BLUE,lw=2.6,marker='o',ms=3.5,label='Dari negara dan jaminan wajib')
ax.axvline(2014,color=SUB,ls='--',lw=1)
for y,c,col in [(2013,'oop_pc',ORANGE),(2023,'oop_pc',ORANGE),(2013,'gov_pc',BLUE),(2023,'gov_pc',BLUE)]:
    ax.text(y,x.loc[y,c]+(3 if not (y==2013 and c=='gov_pc') else -7),f'{x.loc[y,c]:.0f} dolar',ha='center',fontsize=9,color=col,fontweight='bold')
ax.set_ylim(0,max(x.gov_pc)*1.12); ax.legend(loc='upper left',fontsize=9); ax.grid(axis='x',visible=False)
ax.set_ylabel('Dolar AS per orang (harga 2023)')
ax.set_title('Uang yang keluar dari kantong turun, bukan hanya porsinya')
subtitle(ax,'Belanja kesehatan per orang per tahun di Indonesia, dolar AS dengan harga tetap 2023.')
save(fig,F,'per-orang',SRC+' Penduduk dari Bank Dunia.')
# 3 dumbbell neighbours
C={'IDN':'Indonesia','THA':'Thailand','VNM':'Vietnam','PHL':'Filipina','MYS':'Malaysia','IND':'India','CHN':'Tiongkok','KHM':'Kamboja','LAO':'Laos','MMR':'Myanmar'}
r=d[d.iso3_code.isin(C)&d.year.isin([2013,2023])].pivot(index='iso3_code',columns='year',values='oop_sh').dropna()
r=r.sort_values(2023)
fig,ax=new(8.6,5)
for k,c in enumerate(r.index):
    a,b=r.loc[c,2013],r.loc[c,2023]; col=ORANGE if c=='IDN' else (AQUA if b<a else MUTE)
    ax.plot([a,b],[k,k],color=col,lw=2.4); ax.scatter([a],[k],color='white',edgecolor=col,s=50,zorder=3); ax.scatter([b],[k],color=col,s=55,zorder=3)
    ax.text(max(a,b)+2,k,f'{a:.0f}% → {b:.0f}%',va='center',fontsize=9,color=INK if c=='IDN' else SUB,fontweight='bold' if c=='IDN' else 'normal')
ax.set_yticks(range(len(r))); ax.set_yticklabels([C[c] for c in r.index]); ax.set_xlim(0,95)
ax.xaxis.set_major_formatter(PercentFormatter()); ax.grid(axis='y',visible=False)
ax.set_xlabel('Porsi belanja kesehatan yang dibayar langsung dari kantong')
ax.set_title('Indonesia turun 20 poin, kedua tercepat setelah India')
subtitle(ax,'Lingkaran kosong: 2013. Lingkaran penuh: 2023. Hijau: turun. Abu-abu: naik atau tetap.')
save(fig,F,'tetangga',SRC)
# 4 total per person 2023 and share of GDP
g=pd.read_csv('data/oly/gdp.csv').rename(columns={'Country Code':'iso3_code','Year':'year','Value':'gdp'})
t=d[d.year==2023].merge(g,on=['iso3_code','year'])
t=t[t.iso3_code.isin(C)].assign(sh=lambda x:x.che/x.gdp*100).set_index('iso3_code').sort_values('che_pc')
print(t[['che_pc','sh','oop_pc','gov_pc']].round(1))
fig,ax=new(8.6,4.8)
ax.barh([C[c] for c in t.index],t.gov_pc,color=BLUE,height=.6,label='Negara dan jaminan wajib')
ax.barh([C[c] for c in t.index],t.che_pc-t.gov_pc,left=t.gov_pc,color='#f9b48f',height=.6,label='Kantong, asuransi swasta, lainnya')
for k,c in enumerate(t.index): ax.text(t.che_pc[c]+8,k,f'{t.che_pc[c]:.0f} dolar, {t.sh[c]:.1f}% PDB'.replace('.',',',1) if False else f'{t.che_pc[c]:.0f} dolar · {t.sh[c]:.1f}% PDB'.replace('.',','),va='center',fontsize=8.5,color=INK if c=='IDN' else SUB,fontweight='bold' if c=='IDN' else 'normal')
ax.set_xlim(0,1000); ax.grid(axis='y',visible=False); ax.legend(loc='lower right',fontsize=8.5)
ax.set_xlabel('Belanja kesehatan per orang, 2023 (dolar AS)')
ax.set_title('Masalah berikutnya: Indonesia membelanjakan terlalu sedikit')
subtitle(ax,'Total belanja kesehatan per orang dan sebagai persen PDB, 2023.')
save(fig,F,'terlalu-sedikit',SRC+' PDB dari Bank Dunia.')
