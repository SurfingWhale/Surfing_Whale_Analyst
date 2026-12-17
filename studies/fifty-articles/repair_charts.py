import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
D='data/repair'
r=pd.read_csv(f'{D}/repairs.csv');t=pd.read_csv(f'{D}/repairs_text.csv')
r=r[r.repaired.isin(['yes','no','half'])].copy()
F='servis-barang'; SRC='Sumber: Repair Monitor via TidyTuesday, 178.746 percobaan perbaikan di Repair Café, 2015–2026'
CAT={'Textile':'Pakaian & kain','Tools non-electric':'Perkakas manual','Jewelry':'Perhiasan','Bicycles':'Sepeda',
 'Household appliances non-electric':'Alat rumah non-listrik','Furniture':'Furnitur','Toys non-electric':'Mainan non-listrik',
 'Other':'Lainnya','Clocks / alarm clocks':'Jam & weker','Household appliances electric':'Alat rumah listrik',
 'Toys electric':'Mainan listrik','Tools electric':'Perkakas listrik','Computer equipment / phones':'Komputer & ponsel',
 'Display and sound equipment':'TV, layar & audio'}
# 1 stacked
c=pd.crosstab(r.category,r.repaired,normalize='index')*100;n=r.category.value_counts()
c=c.sort_values('yes')
fig,ax=new(9,6.2)
y=np.arange(len(c))
ax.barh(y,c['yes'],color=AQUA,height=.68,label='berhasil');ax.barh(y,c['half'],left=c['yes'],color=YELLOW,height=.68,label='sebagian')
ax.barh(y,c['no'],left=c['yes']+c['half'],color=MUTE,height=.68,label='gagal')
for i,(cat,row) in enumerate(c.iterrows()):
    ax.text(row['yes']-1.5,i,f"{row['yes']:.0f}%",ha='right',va='center',color='white',fontsize=9.5,fontweight='bold')
    ax.text(101.5,i,f'{n[cat]/1000:.1f} rb'.replace('.',','),va='center',fontsize=9,color=SUB)
ax.set_yticks(y);ax.set_yticklabels([CAT[k] for k in c.index]);ax.set_xlim(0,100);ax.grid(visible=False)
ax.set_xlabel('Bagian percobaan perbaikan (%)');ax.legend(loc='upper center',bbox_to_anchor=(.5,-0.11),ncol=3,fontsize=9.5)
ax.set_title('Elektronik berlayar paling susah hidup lagi')
subtitle(ax,'Hasil perbaikan per jenis barang. Angka kanan: jumlah percobaan.')
save(fig,F,'kategori',SRC)
# 2 waffle failure reasons
d=r.merge(t,on='repair_id');f=d[(d.repaired=='no')&d.failure_reasons.notna()].copy()
grp={'No way to open the product':'Tidak bisa dibuka','Spare parts not available at repair session':'Suku cadang','Spare parts not available on the market':'Suku cadang','Spare parts too expensive':'Suku cadang','No way to fix the product':'Rusak parah','Too worn out':'Rusak parah','Unidentified failure':'Kerusakan tak ketemu'}
f['g']=f.failure_reasons.map(grp).fillna('Waktu, alat, info')
order=['Rusak parah','Suku cadang','Kerusakan tak ketemu','Tidak bisa dibuka','Waktu, alat, info']
share=f.g.value_counts(normalize=True).reindex(order)*100
cnt=np.round(share.values).astype(int);cnt[np.argmax(cnt)]+=100-cnt.sum()
cols=[INK,ORANGE,PURPLE,BLUE,MUTE]
fig,ax=new(9,5.2);ax.set_aspect('equal');ax.axis('off')
k=0
for gi,m in enumerate(cnt):
    for _ in range(m):
        col,row=k//10,k%10
        ax.add_patch(plt.Rectangle((col,9-row),0.86,0.86,color=cols[gi]));k+=1
ax.set_xlim(-0.2,10);ax.set_ylim(-0.3,10.1)
for gi,(g,m) in enumerate(zip(order,cnt)):
    ax.text(10.8,8.6-gi*1.9,f'{m}',fontsize=20,fontweight='bold',color=cols[gi] if cols[gi]!=MUTE else SUB,va='center')
    ax.text(12.4,8.6-gi*1.9,g,fontsize=11.5,va='center',color=INK)
ax.set_xlim(-0.2,19)
ax.set_title('Dari 100 barang yang gagal diperbaiki',loc='left')
ax.text(0,10.35,'Hanya sekitar sepertiga yang memang rusak parah.',fontsize=10,color=SUB)
save(fig,F,'alasan-gagal',f'Sumber: Repair Monitor via TidyTuesday, {len(f):,} kegagalan dengan alasan tercatat'.replace(',','.'))
print(share.round(1).to_dict(),len(f))
# 3 small multiples age
r['y']=pd.to_datetime(r.repair_date).dt.year;r['age']=r.y-r.estimated_year_of_production;r['ok']=(r.repaired=='yes')*100
v=r[(r.estimated_year_of_production>=1950)&(r.age>=0)].copy()
labs=['0–2','3–5','6–10','11–20','21–30','>30']
v['ab']=pd.cut(v.age,[-1,2,5,10,20,30,80],labels=labs)
cats=['Household appliances electric','Tools electric','Display and sound equipment','Computer equipment / phones']
fig,axs=plt.subplots(1,4,figsize=(11,4.2),sharey=True)
for ax,cat in zip(axs,cats):
    g=v[v.category==cat].groupby('ab',observed=False).ok.agg(['mean','size'])
    g=g[g['size']>=100]
    xs=[labs.index(i) for i in g.index]
    ax.plot(xs,g['mean'],color=BLUE if 'Household' in cat else (AQUA if 'Tools' in cat else ORANGE),lw=2.6,marker='o',ms=5)
    ax.set_title(CAT[cat],fontsize=11.5,pad=8)
    ax.set_xticks(range(6));ax.set_xticklabels(labs,fontsize=8.5,rotation=0)
    ax.set_ylim(30,75);ax.text(xs[0],g['mean'].iloc[0]-4.5,f"{g['mean'].iloc[0]:.0f}",fontsize=9,ha='center',color=SUB)
    ax.text(xs[-1],g['mean'].iloc[-1]+2.5,f"{g['mean'].iloc[-1]:.0f}",fontsize=9,ha='center',color=SUB)
axs[0].set_ylabel('Berhasil diperbaiki (%)')
fig.supxlabel('Umur barang saat dibawa (tahun)',fontsize=10,color=SUB,y=0.07)
fig.suptitle('Alat rumah tua lebih sering selamat. Ponsel dan TV tidak',x=0.01,ha='left',fontsize=14,fontweight='bold',y=0.98)
save(fig,F,'umur-barang',SRC)
# 4 heatmap category x reason
f['cat']=f.category.map(CAT)
h=pd.crosstab(f.cat,f.g,normalize='index').reindex(columns=order)*100
nn=f.cat.value_counts();h=h[nn.reindex(h.index)>=300]
h=h.sort_values('Suku cadang')
fig,ax=new(9.2,6.4)
im=ax.imshow(h.values,cmap='Oranges',aspect='auto',vmin=0,vmax=60)
for i in range(h.shape[0]):
    for j in range(h.shape[1]):
        val=h.values[i,j];ax.text(j,i,f'{val:.0f}',ha='center',va='center',fontsize=10,color='white' if val>35 else INK)
ax.set_xticks(range(len(order)));ax.set_xticklabels([o.replace(' ','\n',1) for o in order],fontsize=9.5)
ax.set_yticks(range(len(h)));ax.set_yticklabels(h.index);ax.grid(visible=False)
ax.xaxis.tick_top();ax.tick_params(length=0)
for sp in ax.spines.values(): sp.set_visible(False)
ax.set_title('Kenapa gagal, per jenis barang',pad=70)
ax.text(0,1.16,'Persen kegagalan per baris. Kategori dengan 300+ kegagalan bercatatan alasan.',transform=ax.transAxes,fontsize=9.5,color=SUB)
save(fig,F,'alasan-kategori',SRC)
print(h.round(0))
