import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
d=pd.read_csv('data/data6/eplp.csv')
num=['mat_m_ld_bb','mat_m_ld_ab','mat_v_ld_bb','mat_v_ld_ab','co_ld','par1_ld','par1_second_parent']
for c in num: d[c]=d[c].where(d[c]>=0)
d['fo']=d.co_ld.fillna(0)+d.par1_second_parent.fillna(0)
d['mat']=d[['mat_m_ld_bb','mat_m_ld_ab','mat_v_ld_bb','mat_v_ld_ab']].sum(axis=1,min_count=1)
NM={'AT':'Austria','BE':'Belgia','CZ':'Ceko','DE':'Jerman','DK':'Denmark','EE':'Estonia','ES':'Spanyol','FI':'Finlandia','FR':'Prancis','GR':'Yunani','HU':'Hungaria','IE':'Irlandia','IT':'Italia','LT':'Lituania','NL':'Belanda','NO':'Norwegia','PL':'Polandia','SE':'Swedia','SI':'Slovenia','SK':'Slowakia','UK':'Inggris'}
F='cuti-ayah'; SRC='Sumber: European Parenting Leave Policies (EPLP) Dataset, Spitzer dkk. 2025, via TidyTuesday 2026-06-02. Olahan sendiri.'
# 1 lines over time
y=d.groupby('year').agg(share=('par1_for_whom',lambda x:x.isin(['either','co-parents']).sum()),fo=('fo',lambda x:(x>0).sum()),fo_med=('fo','median'),fo2=('fo',lambda x:(x>=8).sum()),mat_med=('mat','median'))
print(y.loc[[1970,1980,1990,1993,2000,2010,2018,2020,2021,2022,2023,2024]].round(1))
fig,ax=new(9.5,5.2)
for col,c in [('share',MUTE),('fo',BLUE),('fo2',ORANGE)]:
    ax.step(y.index,y[col],where='post',color=c,lw=2.6)
    ax.text(2024.6,y[col].iloc[-1],f'{y[col].iloc[-1]}',color=c,fontsize=10.5,fontweight='bold',va='center')
ax.text(1975.5,9.2,'Cuti orang tua yang boleh\ndiambil ibu atau ayah',color='#888888',fontsize=9.3)
ax.text(1993.5,4.3,'Ada waktu yang hanya\nbisa dipakai ayah',color=BLUE,fontsize=9.3)
ax.text(2007.5,1.2,'Waktu khusus ayah\n8 minggu atau lebih',color=ORANGE,fontsize=9.3)
ax.axvline(2019,color=INK,lw=.8,ls=':'); ax.text(2018.6,14.5,'Direktif UE\n2019',ha='right',fontsize=8.5,color=SUB)
ax.set_xlim(1969,2027); ax.set_ylim(0,22); ax.set_yticks([0,5,10,15,20]); ax.set_ylabel('Jumlah negara (dari 21)')
ax.set_title('Ayah boleh cuti sejak lama, jatahnya datang belakangan')
subtitle(ax,'Jumlah negara Eropa dengan tiap jenis aturan, 1970–2024.')
save(fig,F,'tiga-garis',SRC)
# 2 dumbbell 2024 mother vs co-parent, plus Indonesia
l=d[d.year==2024].set_index('country')
o=l[['mat','fo']].rename(columns={'fo':'co_ld'}).copy()
o.loc['ID']=[13.0,0.4]; NM['ID']='Indonesia*'
o=o.sort_values(['co_ld','mat'])
fig,ax=new(9,7.6); yy=np.arange(len(o))
for i,(k,r) in enumerate(o.iterrows()):
    isid=k=='ID'
    ax.hlines(i,r.co_ld,r.mat,color=GRID if not isid else '#f7c9b1',lw=5)
    ax.scatter(r.mat,i,color=MAGENTA,s=120,zorder=3,edgecolor=INK if isid else 'white',lw=1.2 if isid else .6)
    ax.scatter(r.co_ld,i,color=BLUE,s=55,zorder=4,edgecolor=INK if isid else 'white',lw=1.2 if isid else .6)
ax.set_yticks(yy); ax.set_yticklabels([NM[k] for k in o.index])
for t in ax.get_yticklabels():
    if t.get_text().startswith('Indonesia'): t.set_fontweight('bold'); t.set_color('#b04a10')
ax.set_xlim(0,47); ax.set_xlabel('Minggu'); ax.grid(axis='y',visible=False)
ax.text(o.loc['IE','mat']+0.8,list(o.index).index('IE'),'ibu','va' if False else None) if False else None
top=len(o)-1
ax.scatter([],[],color=MAGENTA,s=60,label='Cuti melahirkan untuk ibu'); ax.scatter([],[],color=BLUE,s=60,label='Waktu yang hanya bisa dipakai ayah')
ax.legend(loc='lower right',fontsize=9.5)
ax.set_title('Ibu dapat bulan, ayah kebanyakan dapat beberapa minggu')
subtitle(ax,'Aturan 2024. *Indonesia dari UU 4/2024 (KIA), bukan dari data EPLP: ibu 3 bulan, ayah 2 hari.')
save(fig,F,'ibu-ayah',SRC)
print(o)
# 3 stacked bar: shareable vs reserved, 2024
s=l[l.par1_ld>0][['par1_ld','fo']].fillna(0).rename(columns={'fo':'par1_second_parent'}).copy()
s['tot']=s.par1_ld+s.par1_second_parent; s['pct']=s.par1_second_parent/s.tot*100; s=s.sort_values('pct')
print(s.round(1))
fig,ax=new(9.5,6.6); yy=np.arange(len(s))
ax.barh(yy,s.par1_ld,color=MUTE,height=.62,label='Bisa diambil ibu atau ayah')
ax.barh(yy,s.par1_second_parent,left=s.par1_ld,color=ORANGE,height=.62,label='Hanya bisa dipakai ayah')
for i,(k,r) in enumerate(s.iterrows()):
    ax.text(r.tot+1.5,i,f'{r.pct:.0f}% khusus'.replace('.',','),va='center',fontsize=8.8,color=ORANGE if r.pct>0 else SUB)
ax.set_yticks(yy); ax.set_yticklabels([NM[k] for k in s.index]); ax.grid(axis='y',visible=False)
ax.set_xlim(0,175); ax.set_xlabel('Minggu cuti berbayar selain cuti melahirkan ibu')
ax.legend(loc='lower right',fontsize=9.5)
ax.set_title('Cuti yang panjang belum tentu memberi ruang untuk ayah')
subtitle(ax,'Aturan 2024. Abu-abu: cuti orang tua yang bisa dibagi. Oranye: waktu yang hanya bisa dipakai ayah.')
save(fig,F,'bisa-dibagi',SRC)
# 4 timeline dots: first year of co-parent leave and of reserved time
f=d[d.co_ld>0].groupby('country').year.min(); g=d[d.par1_second_parent>0].groupby('country').year.min()
t=pd.DataFrame({'co':f,'res':g}).reindex(list(NM.keys())[:21])
t['k']=t.co.fillna(2030); t=t.sort_values(['k','res'],ascending=False)
fig,ax=new(9.5,7); yy=np.arange(len(t))
for i,(k,r) in enumerate(t.iterrows()):
    if pd.notna(r.co) and pd.notna(r.res): ax.hlines(i,min(r.co,r.res),max(r.co,r.res),color=GRID,lw=3)
    if pd.notna(r.co): ax.scatter(r.co,i,color=BLUE,s=70,zorder=3,edgecolor='white')
    else: ax.text(2025.5,i,'belum ada cuti khusus ayah',fontsize=8.3,color=SUB,va='center',ha='right')
    if pd.notna(r.res): ax.scatter(r.res,i,color=ORANGE,s=70,zorder=3,edgecolor='white',marker='D')
ax.set_yticks(yy); ax.set_yticklabels([NM[k] for k in t.index]); ax.grid(axis='y',visible=False)
ax.axvspan(2019,2024.5,color=ORANGE,alpha=.07); ax.text(2019.3,len(t)-0.4,'setelah direktif\nUE 2019',fontsize=8.5,color=ORANGE,va='top')
ax.scatter([],[],color=BLUE,s=60,label='Pertama kali ada cuti khusus ayah'); ax.scatter([],[],color=ORANGE,marker='D',s=60,label='Pertama kali ada jatah ayah di cuti orang tua')
ax.legend(loc='lower left',fontsize=9.3); ax.set_xlim(1967,2026)
ax.set_title('Sembilan negara baru menambah jatah ayah sejak 2021')
subtitle(ax,'Tahun pertama tiap aturan berlaku menurut data EPLP, 21 negara Eropa.')
save(fig,F,'linimasa',SRC)
print(t)
