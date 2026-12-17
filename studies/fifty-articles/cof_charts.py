import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
F='uji-rasa-kopi'; d=pd.read_csv('data/cof/coffee_survey.csv')
SRC='Sumber: Great American Coffee Taste Test (James Hoffmann dan Cometeer, Oktober 2023) lewat TidyTuesday. Hitungan sendiri.'
d['exp']=pd.cut(d.expertise,[0,3,5,7,10],labels=['1–3','4–5','6–7','8–10'])
d['roast']=d.roast_level.replace({'Nordic':'Light','Blonde':'Light','Italian':'Dark','French':'Dark'})
LAB={'Coffee A':'A: light roast','Coffee B':'B: medium roast','Coffee C':'C: dark roast','Coffee D':'D: fermentasi, fruity'}
COL={'Coffee A':YELLOW,'Coffee B':'#b07a4f','Coffee C':'#5b3a24','Coffee D':MAGENTA}
# 1 stacked 100% by expertise
ct=pd.crosstab(d.exp,d.prefer_overall,normalize='index')*100; n=pd.crosstab(d.exp,d.prefer_overall).sum(axis=1)
fig,ax=new(9.2,4.6)
for k,e in enumerate(ct.index):
    left=0
    for c in ['Coffee D','Coffee A','Coffee B','Coffee C']:
        v=ct.loc[e,c]; ax.barh(k,v,left=left,color=COL[c],height=.62,label=LAB[c] if k==0 else None)
        ax.text(left+v/2,k,f'{v:.0f}%',ha='center',va='center',fontsize=9,color='white' if c!='Coffee A' else INK); left+=v
ax.set_yticks(range(4)); ax.set_yticklabels([f'Keahlian {e}\n({n[e]:,} orang)'.replace(',','.') for e in ct.index]); ax.set_xlim(0,100)
ax.grid(axis='y',visible=False); ax.set_xlabel('% yang memilih kopi ini sebagai favorit, tanpa tahu kopi apa')
ax.legend(ncol=4,loc='upper left',bbox_to_anchor=(0,-.2),fontsize=8.5)
ax.set_title('Juara uji rasa tergantung siapa yang mencicipi')
subtitle(ax,'Kopi favorit dalam uji buta, menurut penilaian keahlian diri sendiri (1 sampai 10).')
save(fig,F,'juara',SRC)
# 2 two-panel dot: perceived acidity vs liking of coffee D
g=d.groupby('exp',observed=True)[['coffee_d_acidity','coffee_d_personal_preference']].mean()
fig,axs=plt.subplots(1,2,figsize=(9.4,4.4),sharey=True)
for ax,col,tt,cc in [(axs[0],'coffee_d_acidity','Seberapa asam rasanya',AQUA),(axs[1],'coffee_d_personal_preference','Seberapa suka',MAGENTA)]:
    ax.hlines(range(4),1,g[col],color=GRID,lw=3); ax.scatter(g[col],range(4),color=cc,s=90,zorder=3)
    for k,v in enumerate(g[col]): ax.text(v+.08,k,f'{v:.1f}'.replace('.',','),va='center',fontsize=9.5,color=cc,fontweight='bold')
    ax.set_xlim(1,5); ax.set_xticks([1,2,3,4,5]); ax.set_title(tt+' (skala 1–5)',fontsize=11,loc='left',pad=8); ax.grid(axis='y',visible=False)
axs[0].set_yticks(range(4)); axs[0].set_yticklabels([f'Keahlian {e}' for e in g.index])
fig.text(0.01,0.97,'Semua merasakan asamnya, tidak semua menyukainya',fontsize=14,fontweight='bold',va='top')
fig.text(0.01,0.905,'Penilaian rata-rata untuk kopi D, menurut keahlian diri sendiri.',fontsize=10,color=SUB,va='top')
fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
fig.subplots_adjust(left=.14,right=.98,top=.74,bottom=.12,wspace=.08)
fig.savefig(f'{REPO}/{F}/asam-dan-suka.png',dpi=200); plt.close(fig); print('asam-dan-suka 1880 880')
# 3 slope chart A B C liking by roast fan
gg=d.groupby('roast')[['coffee_a_personal_preference','coffee_b_personal_preference','coffee_c_personal_preference']].mean()
NMR={'Light':'Penyuka light roast','Medium':'Penyuka medium roast','Dark':'Penyuka dark roast'}
CR={'Light':YELLOW,'Medium':'#b07a4f','Dark':'#5b3a24'}
fig,ax=new(8.4,5)
for r in ['Light','Medium','Dark']:
    v=gg.loc[r].values; ax.plot([0,1,2],v,color=CR[r],lw=3,marker='o',ms=8)
    for x,val in zip([0,1,2],v): ax.annotate(f'{val:.1f}'.replace('.',','),(x,val),xytext=(0,9),textcoords='offset points',ha='center',fontsize=9,color=CR[r])
    ax.text(2.1,v[-1],f'{NMR[r]} ({(d.roast==r).sum():,})'.replace(',','.'),color=CR[r],fontsize=9.5,va='center')
ax.set_xticks([0,1,2]); ax.set_xticklabels(['A: light','B: medium','C: dark']); ax.set_xlim(-.3,3.3); ax.set_ylim(2.2,4.1)
ax.set_yticks([2.5,3,3.5,4]); ax.set_yticklabels(['2,5','3,0','3,5','4,0']); ax.set_ylabel('Rata-rata rasa suka (1–5)'); ax.grid(axis='x',visible=False)
ax.set_title('Biji yang sama, tiga tingkat sangrai, dua selera')
subtitle(ax,'Kopi A, B dan C adalah biji Kenya yang sama. Yang berbeda hanya tingkat sangrainya.')
save(fig,F,'sangrai',SRC)
# 4 heatmap stated roast x blind pick ABC
h=pd.crosstab(d.roast,d.prefer_abc,normalize='index').loc[['Light','Medium','Dark']]*100
fig,ax=new(9.4,4.4)
im=ax.imshow(h.values,cmap='Oranges',vmin=0,vmax=70,aspect='auto')
for i in range(3):
    for j in range(3): ax.text(j,i,f'{h.values[i,j]:.0f}%',ha='center',va='center',fontsize=12,color='white' if h.values[i,j]>45 else INK,fontweight='bold')
ax.set_xticks(range(3)); ax.set_xticklabels(['Pilih A (light)','Pilih B (medium)','Pilih C (dark)'])
ax.set_yticks(range(3)); ax.set_yticklabels(['Bilang suka light','Bilang suka medium','Bilang suka dark']); ax.grid(False)
for s_ in ax.spines.values(): s_.set_visible(False)
ax.set_title('Lidah mereka cocok dengan pengakuan mereka')
subtitle(ax,'Pilihan di antara A, B dan C saat uji buta, menurut sangrai favorit yang disebut lebih dulu.')
save(fig,F,'pengakuan',SRC)

# 5 dumbbell: black vs milk within expertise
d['black']=d.additions.fillna('').str.strip().eq('No - just black')
r=d[d.prefer_overall.notna()].groupby(['exp','black'],observed=True).prefer_overall.apply(lambda x:(x=='Coffee D').mean()*100).unstack()
fig,ax=new(9.2,4.4)
for k,e in enumerate(r.index):
    a,b=r.loc[e,False],r.loc[e,True]
    ax.plot([a,b],[k,k],color=GRID,lw=5,zorder=1)
    ax.scatter(a,k,s=110,color=AQUA,zorder=3,label='Pakai susu, gula atau sirup' if k==0 else None)
    ax.scatter(b,k,s=110,color=MAGENTA,zorder=3,label='Kopi hitam saja' if k==0 else None)
    ax.text(a-1.2,k,f'{a:.0f}%',ha='right',va='center',fontsize=9.5,color=AQUA,fontweight='bold')
    ax.text(b+1.2,k,f'{b:.0f}%',ha='left',va='center',fontsize=9.5,color=MAGENTA,fontweight='bold')
ax.set_yticks(range(4)); ax.set_yticklabels([f'Keahlian {e}' for e in r.index]); ax.set_xlim(10,60)
ax.set_xlabel('% yang memilih kopi D sebagai favorit'); ax.grid(axis='y',visible=False)
ax.legend(loc='lower right',fontsize=9)
ax.set_title('Kebiasaan minum ikut menentukan juara')
subtitle(ax,'Di setiap tingkat keahlian, peminum kopi hitam lebih sering memilih kopi fruity.')
save(fig,F,'hitam-atau-susu',SRC)
