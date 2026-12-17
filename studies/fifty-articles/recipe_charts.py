import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
D='data/recipes/data'
a=pd.read_csv(f'{D}/all_recipes.csv'); c=pd.read_csv(f'{D}/cuisines.csv')
r=a.dropna(subset=['avg_rating','total_ratings']).copy()
F='bintang-resep'; SRC='Sumber: Allrecipes.com lewat paket tastyR (TidyTuesday 2025-09-16), 13.454 resep dengan rating'
# 1 histogram
v=r.avg_rating.round(1).value_counts().sort_index(); v=v[v.index>=3.0]
low=(r.avg_rating<3).sum()
fig,ax=new(9,5.2)
cols=[BLUE if x>=4.5 else ('#9cc3f0' if x>=4 else MUTE) for x in v.index]
ax.bar(v.index,v.values,width=0.085,color=cols)
ax.set_xlim(2.94,5.06); ax.set_xticks(np.arange(3,5.01,0.5)); ax.set_xticklabels(['3,0','3,5','4,0','4,5','5,0'])
ax.set_ylabel('Jumlah resep'); ax.grid(axis='x',visible=False)
p45=(r.avg_rating>=4.5).mean()*100; p4=(r.avg_rating>=4).mean()*100
ax.text(4.72,2380,f'{p45:.0f}% resep\nbintang 4,5 ke atas',ha='center',fontsize=10.5,color=BLUE,fontweight='bold')
ax.text(3.45,700,f'Di bawah 4,0: {100-p4:.0f}% resep\n({low} di bawah 3,0, tidak tampak di sini)',ha='center',fontsize=9.5,color=SUB)
ax.set_ylim(0,2700)
ax.set_title('Hampir semua resep dapat bintang tinggi')
subtitle(ax,'Jumlah resep menurut rata-rata bintang, dibulatkan ke 0,1.')
save(fig,F,'sebaran',SRC)
# 2 funnel scatter
rng=np.random.default_rng(1)
fig,ax=new(9,5.8)
x=r.total_ratings*np.exp(rng.normal(0,0.06,len(r))); y=r.avg_rating+rng.normal(0,0.02,len(r))
ax.scatter(x,y,s=5,color=BLUE,alpha=.18,lw=0)
bins=[1,2,3,5,8,13,21,34,55,89,144,233,377,610,1000]
r['bb']=pd.cut(r.total_ratings,bins,right=False)
q=r.groupby('bb',observed=True).avg_rating.quantile([.05,.5,.95]).unstack()
mid=[np.sqrt(b.left*b.right) for b in q.index]
ax.fill_between(mid,q[0.05],q[0.95],color=ORANGE,alpha=.12,lw=0)
ax.plot(mid,q[0.05],color=ORANGE,lw=1.6); ax.plot(mid,q[0.95],color=ORANGE,lw=1.6); ax.plot(mid,q[0.5],color=INK,lw=2)
ax.set_xscale('log'); ax.set_xlim(0.8,1100); ax.set_ylim(0.9,5.15)
ax.set_xticks([1,10,100,1000]); ax.set_xticklabels(['1','10','100','1.000'])
ax.set_xlabel('Jumlah rating (skala log)'); ax.set_ylabel('Rata-rata bintang')
ax.text(1.1,1.35,'Garis hitam: median. Pita oranye: 90% resep di tengah.',fontsize=9.5,color=SUB)
ax.text(14,2.3,'Rata-rata 5,0 dan di bawah 3,0 hampir hanya\nada pada resep dengan kurang dari 10 rating.',fontsize=10,color=INK)
ax.set_title('Bintang ekstrem hanya muncul saat penilainya sedikit')
subtitle(ax,'Satu titik = satu resep. Mediannya hampir tidak bergerak, sebarannya yang menyempit.')
save(fig,F,'corong',SRC)
print(q.round(2))
# 3 dot plot share 5.0 and <4 per bucket
b2=[0,4,9,24,49,99,249,999]; labs=['1–4','5–9','10–24','25–49','50–99','100–249','250+']
r['b2']=pd.cut(r.total_ratings,b2,labels=labs)
g=r.groupby('b2',observed=True).agg(five=('avg_rating',lambda s:(s==5).mean()*100),low=('avg_rating',lambda s:(s<4).mean()*100),n=('avg_rating','size'),med=('avg_rating','median'))
fig,ax=new(9,5.4); yy=np.arange(len(g))[::-1]
ax.hlines(yy,g.low,g.five,color=GRID,lw=3)
ax.scatter(g.five,yy,s=90,color=BLUE,zorder=3,label='persis 5,0'); ax.scatter(g.low,yy,s=90,color=ORANGE,zorder=3,label='di bawah 4,0')
for yv,(k,row) in zip(yy,g.iterrows()):
    if row.low<row.five:
        ax.text(row.five+1.2,yv,f'{row.five:.0f}%',va='center',fontsize=9.5,color=BLUE); ax.text(row.low-1.2,yv,f'{row.low:.0f}%',va='center',ha='right',fontsize=9.5,color=ORANGE)
    else:
        ax.text(row.low+1.2,yv,f'{row.low:.0f}%',va='center',fontsize=9.5,color=ORANGE); ax.text(row.five,yv+0.3,f'{row.five:.0f}%',ha='center',fontsize=9.5,color=BLUE)
    ax.text(44,yv,f'median {row.med:.1f}'.replace('.',','),va='center',fontsize=9,color=SUB)
ax.set_yticks(yy); ax.set_yticklabels(labs); ax.set_ylabel('Jumlah rating per resep'); ax.set_xlim(-3,50)
ax.set_xlabel('% resep dalam kelompok'); ax.grid(axis='y',visible=False)
ax.legend(loc='center',bbox_to_anchor=(.6,.3),fontsize=9.5)
ax.set_title('Bintang 5,0 hampir selalu berarti penilainya sedikit')
subtitle(ax,'Bagian resep dengan bintang persis 5,0 dan di bawah 4,0, menurut banyaknya rating.')
save(fig,F,'lima-bintang',SRC)
print(g.round(2))
# 4 slope chart Indonesian recipes raw vs adjusted
prior=r.avg_rating.mean(); m=25
i=c[(c.country=='Indonesian')].dropna(subset=['avg_rating']).copy()
i['adj']=(i.avg_rating*i.total_ratings+prior*m)/(i.total_ratings+m)
i['r_raw']=i.avg_rating.rank(ascending=False,method='first'); i['r_adj']=i.adj.rank(ascending=False,method='first')
short={'Ayam Bakar (Indonesian Grilled Chicken)':'Ayam bakar','Sop Buntut (Indonesian Oxtail Soup)':'Sop buntut','Nasi Goreng (Indonesian Fried Rice)':'Nasi goreng',
 'How to Make Beef Satay':'Sate sapi','Chef John\'s Beef Rendang':'Rendang','Ayam Penyet Pedas (Indonesian Spicy Penyet Chicken)':'Ayam penyet','Indonesian Pork Satay':'Sate babi',
 'Indonesian Satay':'Sate (klasik)','Indonesian Chicken Skewers with Peanut Sauce (Satay Ayam)':'Sate ayam','Satay Sauce':'Bumbu sate','Spicy Tomato Chicken (Ayam Masak Merah)':'Ayam masak merah',
 'Indonesian Spiced Rice':'Nasi berempah','Prawn Nasi Goreng':'Nasi goreng udang','Mie Goreng - Indonesian Fried Noodles':'Mi goreng','Telur Balado (Spicy Chile Sauce with Eggs)':'Telur balado',
 'Kecap Manis (Sweet Soy Sauce)':'Kecap manis','Erin\'s Indonesian Chicken':'Ayam ala Erin','Spicy Sambal Shrimp':'Udang sambal','Cap Cai':'Capcai','Pisang Goreng (Indonesian Banana Fritters)':'Pisang goreng',
 'Chicken In Coconut Sauce':'Ayam santan','Jemput Jemput (Banana Fritters)':'Jemput-jemput'}
i['s']=i.name.map(short)
fig,ax=new(8.6,8.2); n=len(i)
for row in i.itertuples():
    moved=row.r_adj-row.r_raw
    col=ORANGE if moved>=5 else (AQUA if moved<=-5 else MUTE); lw=2.2 if col!=MUTE else 1.1
    ax.plot([0,1],[row.r_raw,row.r_adj],color=col,lw=lw)
    ax.text(-0.03,row.r_raw,f'{row.s}  {str(row.avg_rating).replace(".",",")} ({int(row.total_ratings)})',ha='right',va='center',fontsize=8.8,color=col if col!=MUTE else SUB)
    ax.text(1.03,row.r_adj,f'{row.adj:.2f}  {row.s}'.replace('.',','),ha='left',va='center',fontsize=8.8,color=col if col!=MUTE else SUB)
ax.set_ylim(n+1.8,0.3); ax.set_xlim(-0.95,1.95); ax.axis('off')
ax.text(-0.03,-0.6,'Urut bintang mentah\n(jumlah rating)',ha='right',fontsize=9.5,fontweight='bold')
ax.text(1.03,-0.6,'Urut bintang yang\ndisesuaikan',ha='left',fontsize=9.5,fontweight='bold')
ax.set_title('Resep Indonesia di Allrecipes, sebelum dan sesudah disesuaikan',pad=40)
ax.text(-0.95,n+1.4,'Oranye: turun 5 peringkat atau lebih. Hijau: naik 5 peringkat atau lebih.',fontsize=9.5,color=SUB)
save(fig,F,'resep-indonesia','Sumber: Allrecipes.com lewat tastyR (TidyTuesday 2025-09-16). Penyesuaian: rata-rata berbobot dengan 25 rating semu bernilai 4,53.')
print(prior); print(i[['s','avg_rating','total_ratings','adj','r_raw','r_adj']].sort_values('r_adj').round(2).to_string())
