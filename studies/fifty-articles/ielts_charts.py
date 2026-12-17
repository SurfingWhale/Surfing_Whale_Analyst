import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
D='data/ielts/'; F='ielts-bicara'
SRC='Sumber: IELTS test statistics (Academic) lewat TidyTuesday 2026-08-18. Olahan Surfing Whale.'
n=pd.read_csv(D+'performance_by_nationality.csv'); n=n[n.type=='Academic']
SK=['listening','reading','speaking','writing']; LAB={'listening':'Listening','reading':'Reading','speaking':'Speaking','writing':'Writing'}
a=n[n.year=='2024-2025'].pivot(index='nationality',columns='part',values='score')

# 1 profil: dot plot, Indonesia per skill per year + median 40 negara
fig,ax=new(9.4,5.0)
cols={'2022-2023':MUTE,'2023-2024':'#8fb8ea','2024-2025':BLUE}
for i,s in enumerate(SK):
    for y,c in cols.items():
        v=n[(n.year==y)&(n.nationality=='Indonesia')&(n.part==s)].score.iloc[0]
        ax.scatter(v,i,s=110,color=c,zorder=3,label=f'Indonesia {y}' if i==0 else None)
    med=a[s].median(); ax.scatter(med,i,marker='|',s=500,color=ORANGE,lw=2.5,zorder=4,label='Median 40 negara, 2024-25' if i==0 else None)
    v=a.loc['Indonesia',s]; ax.text(v,i+0.27,f'{v:.2f}'.replace('.',','),ha='center',fontsize=10,color=BLUE,fontweight='bold')
ax.set_yticks(range(4)); ax.set_yticklabels([LAB[s] for s in SK]); ax.invert_yaxis(); ax.set_xlim(5.8,7.4); ax.set_ylim(3.6,-1.3)
ax.set_xlabel('Rata-rata band (1–9)')
ax.set_title('Peserta Indonesia kuat di listening dan reading,\nlalu turun saat harus bicara dan menulis')
subtitle(ax,'Rata-rata skor peserta IELTS Academic berkewarganegaraan Indonesia, tiga tahun data')
ax.legend(loc='upper left',fontsize=9,ncol=2)
save(fig,F,'profil',SRC)

# 2 strip: 40 negara per skill, Indonesia ditandai
fig,ax=new(9.6,5.2)
rng=np.random.default_rng(3)
for i,s in enumerate(SK):
    v=a[s]; y=i+rng.uniform(-.18,.18,len(v))
    ax.scatter(v,y,s=28,color=MUTE,alpha=.8,zorder=2)
    iv=a.loc['Indonesia',s]; rk=(a[s]>iv).sum()+1
    ax.scatter(iv,i,s=140,color=ORANGE,edgecolor='white',lw=1.5,zorder=4)
    ax.text(iv,i-0.3,f'peringkat {rk}',ha='center',fontsize=10,color=ORANGE,fontweight='bold')
ax.set_yticks(range(4)); ax.set_yticklabels([LAB[s] for s in SK]); ax.invert_yaxis(); ax.set_ylim(3.5,-0.65)
ax.set_xlabel('Rata-rata band, 2024-25')
ax.set_title('Di listening Indonesia masuk 7 besar dari 40 negara.\nDi speaking, Indonesia hanya di tengah')
subtitle(ax,'Setiap titik abu-abu satu kewarganegaraan, titik oranye Indonesia')
save(fig,F,'peringkat',SRC)

# 3 scatter listening vs speaking
fig,ax=new(8.6,6.2)
ax.plot([4.8,8.3],[4.8,8.3],color=MUTE,lw=1,ls='--',zorder=1)
ax.text(5.25,5.36,'speaking = listening',fontsize=9,color=SUB,rotation=45)
ax.scatter(a.listening,a.speaking,s=40,color=MUTE,zorder=2)
for c,col in [('Indonesia',ORANGE),('Philippines',BLUE),('Malaysia',BLUE),('Vietnam',BLUE),('Nigeria',AQUA),('Ghana',AQUA),('Germany',PURPLE),('Japan',PURPLE),('India',PURPLE)]:
    x,y=a.loc[c,'listening'],a.loc[c,'speaking']
    ax.scatter(x,y,s=90 if c=='Indonesia' else 55,color=col,zorder=3,edgecolor='white')
    nm={'Indonesia':'Indonesia','Philippines':'Filipina','Malaysia':'Malaysia','Vietnam':'Vietnam','Nigeria':'Nigeria','Ghana':'Ghana','Germany':'Jerman','Japan':'Jepang','India':'India'}[c]
    dx,dy,ha=(0.06,-0.12,'left') if c in('Indonesia','Vietnam','Malaysia','Germany','Japan','Nigeria') else (-0.06,0.06,'right')
    ax.text(x+dx,y+dy,nm,fontsize=10,color=col,ha=ha,fontweight='bold' if c=='Indonesia' else 'normal')
ax.set_xlim(4.9,8.1); ax.set_ylim(4.9,8.1); ax.set_aspect('equal')
ax.set_xlabel('Rata-rata listening'); ax.set_ylabel('Rata-rata speaking')
ax.set_title('Indonesia jauh di bawah garis:\nmendengar lebih baik daripada berbicara')
subtitle(ax,'40 kewarganegaraan, IELTS Academic 2024-25')
save(fig,F,'dengar-bicara',SRC)

# 4 heatmap: skill minus own overall per first language
p=pd.read_csv(D+'performance_by_first_language.csv'); p=p[(p.type=='Academic')&(p.year=='2024-2025')]
L=[('English','Inggris (penutur asli)'),('German','Jerman'),('Spanish','Spanyol'),('Indonesian','Indonesia'),('Tagalog','Tagalog'),('Burmese','Burma'),('Vietnamese','Vietnam'),('Thai','Thai'),('Korean','Korea'),('Japanese','Jepang'),('Chinese','Tionghoa'),('Hindi','Hindi'),('Yoruba','Yoruba'),('Swahili','Swahili'),('Arabic','Arab')]
L=[l for l in L if l[0] in set(p.language)]
M=np.array([[p[(p.language==l)&(p.part==s)].score.iloc[0]-p[(p.language==l)&(p.part=='overall')].score.iloc[0] for s in SK] for l,_ in L])
fig,ax=new(8.4,7.0); ax.grid(False)
im=ax.imshow(M,cmap='RdBu',vmin=-1,vmax=1,aspect='auto')
for i in range(len(L)):
    for j in range(4):
        v=M[i,j]; ax.text(j,i,(f'{v:+.1f}').replace('.',','),ha='center',va='center',fontsize=10,color='white' if abs(v)>.55 else INK,fontweight='bold' if L[i][0]=='Indonesian' else 'normal')
ax.set_xticks(range(4)); ax.set_xticklabels([LAB[s] for s in SK]); ax.xaxis.tick_top()
ax.set_yticks(range(len(L))); ax.set_yticklabels([b for _,b in L])
for t in ax.get_yticklabels():
    if t.get_text()=='Indonesia': t.set_color(ORANGE); t.set_fontweight('bold')
ax.spines[:].set_visible(False)
ax.set_title('Writing di bawah rata-rata untuk semua bahasa ibu,\ntermasuk penutur asli bahasa Inggris',pad=62)
subtitle(ax,'Selisih skor tiap bagian dengan skor overall, menurut bahasa ibu, 2024-25'); ax.texts[-1].set_position((0,1.075))
save(fig,F,'bahasa-ibu',SRC)
print(dict(zip([l for l,_ in L],M.round(2).tolist())))

# 5 band distribution Indonesia
d=pd.read_csv(D+'demo_by_nationality.csv'); d=d[(d.type=='Academic')&(d.year=='2024-2025')&(d.nationality=='Indonesia')]
order=['<4','4','4.5','5','5.5','6','6.5','7','7.5','8','8.5','9']
v=d.set_index('band').percent.reindex(order).fillna(0)*100
fig,ax=new(9.4,4.8)
c=[MUTE if i<6 else BLUE for i in range(len(order))]
ax.bar(range(len(order)),v,color=c,width=.78)
for i,x in enumerate(v):
    if x>=1: ax.text(i,x+.5,f'{x:.0f}%',ha='center',fontsize=9.5,color=SUB)
ax.axvline(5.5,color=ORANGE,lw=1.5,ls='--')
lo=v.iloc[:6].sum(); hi=v.iloc[6:].sum()
ax.text(5.35,25,f'di bawah 6,5:\n{lo:.0f}%',ha='right',fontsize=10.5,color=SUB)
ax.text(5.65,25,f'6,5 ke atas:\n{hi:.0f}%',ha='left',fontsize=10.5,color=BLUE,fontweight='bold')
ax.set_xticks(range(len(order))); ax.set_xticklabels([o.replace('.',',') for o in order]); ax.set_ylim(0,30)
ax.set_xlabel('Band overall'); ax.set_ylabel('% peserta'); ax.grid(axis='x',visible=False)
ax.set_title('Sekitar 7 dari 10 peserta Indonesia sudah mencapai 6,5')
subtitle(ax,'Sebaran band overall peserta IELTS Academic berkewarganegaraan Indonesia, 2024-25')
save(fig,F,'ambang',SRC)
print('lo',lo,'hi',hi)
