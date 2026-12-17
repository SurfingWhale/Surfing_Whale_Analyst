import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
exec(open('data/nfx_explore.py').read())
F='netflix-ekor-panjang'
SRC='Sumber: Netflix, What We Watched (engagement report), lewat TidyTuesday (29 Juli 2025). Hitungan sendiri.'
a['rd']=pd.to_datetime(a.release_date,errors='coerce')
g=a[a.report=='2025Jan-Jun'].dropna(subset=['views']).copy()
def lor(vals):
    v=np.sort(vals)[::-1]; c=np.cumsum(v)/v.sum(); x=np.arange(1,len(v)+1)/len(v); return np.r_[0,x]*100,np.r_[0,c]*100
# 1 Lorenz
x,y=lor(g.views.values); n=len(g)
fig,ax=new(8.6,5.2)
ax.fill_between(x,y,x,color=BLUE,alpha=.12); ax.plot(x,y,color=BLUE,lw=3)
ax.plot([0,100],[0,100],color=MUTE,lw=1.2,ls=(0,(4,3)))
ax.text(80,62,'Kalau semua judul\nditonton sama banyak',color=SUB,fontsize=9,rotation=0)
def mark(px,txt,dx,dy):
    py=np.interp(px,x,y); ax.scatter(px,py,color=BLUE,s=50,zorder=4)
    ax.annotate(txt,(px,py),xytext=(px+dx,py+dy),fontsize=9.5,color=INK,arrowprops=dict(arrowstyle='-',color=MUTE))
mark(1,'1% judul teratas (161 judul):\n24% semua tontonan',8,-14)
mark(10,'10% judul teratas:\n65% tontonan',10,-16)
mark(50,'Separuh katalog:\n95% tontonan. Separuh sisanya\nhanya 5%',12,-30)
ax.set_xlim(0,100); ax.set_ylim(0,102)
ax.set_xlabel('% judul, diurutkan dari yang paling banyak ditonton'); ax.set_ylabel('% kumulatif tontonan')
ax.xaxis.set_major_formatter(lambda v,_:f'{v:.0f}%'); ax.yaxis.set_major_formatter(lambda v,_:f'{v:.0f}%')
ax.set_title('Ekor panjang Netflix nyaris rata dengan lantai')
subtitle(ax,f'{n:,} judul film dan serial, Januari–Juni 2025.'.replace(',','.'))
save(fig,F,'kurva',SRC)
# 2 waffle: 100 views
v=g.views.sort_values(ascending=False).values; T=v.sum(); c=[0,n//100,n//10,n//2,n]
sh=[v[c[i]:c[i+1]].sum()/T*100 for i in range(4)]; cnt=np.round(sh).astype(int); cnt[2]=100-cnt[0]-cnt[1]-cnt[3]
print('waffle',[round(s,1) for s in sh],cnt)
cols=[MAGENTA,BLUE,AQUA,YELLOW]; labs=[f'1% judul teratas ({c[1]} judul)',f'9% berikutnya ({c[2]-c[1]:,} judul)'.replace(',','.'),f'40% berikutnya ({c[3]-c[2]:,} judul)'.replace(',','.'),f'50% terbawah ({n-c[3]:,} judul)'.replace(',','.')]
fig=plt.figure(figsize=(9.4,4.8)); ax=fig.add_axes([0.03,0.12,0.45,0.66]); k=0
for tier,cn in enumerate(cnt):
    for _ in range(cn):
        r_,cc=divmod(k,10); ax.add_patch(plt.Rectangle((cc,9-r_),.88,.88,color=cols[tier])); k+=1
ax.set_xlim(0,10); ax.set_ylim(0,10); ax.set_aspect('equal'); ax.axis('off')
lx=fig.add_axes([0.52,0.12,0.46,0.66]); lx.axis('off')
for i,(lab,cn) in enumerate(zip(labs,cnt)):
    yy=.86-i*.25; lx.add_patch(plt.Rectangle((0,yy-.05),.06,.1,color=cols[i],transform=lx.transAxes))
    lx.text(.1,yy+.02,f'{cn} dari 100 tontonan',fontsize=12,fontweight='bold',color=INK,transform=lx.transAxes,va='center')
    lx.text(.1,yy-.07,lab,fontsize=9.5,color=SUB,transform=lx.transAxes,va='center')
fig.text(0.03,0.96,'Dari setiap 100 tontonan, 5 jatuh ke separuh katalog',fontsize=14,fontweight='bold',va='top')
fig.text(0.03,0.89,'Netflix, Januari–Juni 2025. Satu kotak = 1% dari semua tontonan.',fontsize=10,color=SUB,va='top')
fig.text(0.01,0.02,SRC,fontsize=8.5,color=SUB)
fig.savefig(f'{REPO}/{F}/seratus-tontonan.png',dpi=200); plt.close(fig); print('seratus 1880 960')
# 3 paired 100% bars: new releases share of titles vs views
nw=g.rd>=pd.Timestamp('2025-01-01'); old=g.rd.notna()&~nw; und=g.rd.isna()
segs=[('Tayang perdana Jan–Jun 2025',nw,MAGENTA),('Tayang perdana sebelum 2025',old,BLUE),('Tanpa tanggal tayang Netflix',und,MUTE)]
fig,ax=plt.subplots(figsize=(9.4,4.0))
for row,(lab,metric) in enumerate([('Jumlah judul',lambda m:m.mean()*100),('Jumlah tontonan',lambda m:g[m].views.sum()/T*100)]):
    left=0
    for nm,msk,col in segs:
        val=metric(msk); ax.barh(1-row,val,left=left,color=col,height=.55,label=nm if row==0 else None)
        if val>4: ax.text(left+val/2,1-row,f'{val:.0f}%',ha='center',va='center',color='white',fontsize=10,fontweight='bold')
        left+=val
        print(lab,nm,round(val,1))
ax.set_yticks([1,0]); ax.set_yticklabels(['% dari judul','% dari tontonan']); ax.set_xlim(0,100)
ax.xaxis.set_major_formatter(lambda v,_:f'{v:.0f}%'); ax.grid(axis='y',visible=False)
for sp in ['top','right']: ax.spines[sp].set_visible(False)
ax.legend(ncol=3,loc='upper left',bbox_to_anchor=(0,-.18),fontsize=8.8,frameon=False)
ax.set_title('Rilisan baru: 3% judul, 20% tontonan',loc='left',fontsize=14,fontweight='bold',pad=26)
ax.text(0,1.06,'Netflix, Januari–Juni 2025, menurut tanggal tayang perdana di Netflix.',transform=ax.transAxes,fontsize=10,color=SUB)
fig.text(0.01,0.01,SRC,fontsize=8.5,color=SUB)
fig.subplots_adjust(left=.17,right=.98,top=.80,bottom=.30)
fig.savefig(f'{REPO}/{F}/rilisan-baru.png',dpi=200); plt.close(fig); print('rilisan-baru 1880 800')
# 4 dot plot: top1% share by segment and period
rows=[]
for rep,h in a.dropna(subset=['views']).groupby('report'):
    w=np.sort(h.views.values)[::-1]; rows.append((f'Semua judul, {rep.replace("Jan-Jun"," Jan–Jun").replace("Jul-Dec"," Jul–Des")}',w[:len(w)//100].sum()/w.sum()*100,w[len(w)//2:].sum()/w.sum()*100))
for lab,h in [('Film, Jan–Jun 2025',g[g.kind=='movie']),('Serial, Jan–Jun 2025',g[g.kind=='show']),('Punya tanggal tayang Netflix',g[g.rd.notna()]),('Tanpa tanggal tayang Netflix',g[g.rd.isna()])]:
    w=np.sort(h.views.values)[::-1]; rows.append((lab,w[:len(w)//100].sum()/w.sum()*100,w[len(w)//2:].sum()/w.sum()*100))
print(rows)
fig,ax=new(9.4,5.2)
for i,(lab,t1,b50) in enumerate(rows[::-1]):
    ax.hlines(i,b50,t1,color=GRID,lw=4); ax.scatter(b50,i,color=YELLOW,s=80,zorder=3,label='50% judul terbawah' if i==0 else None)
    ax.scatter(t1,i,color=MAGENTA,s=80,zorder=3,label='1% judul teratas' if i==0 else None)
    ax.text(t1+.6,i,f'{t1:.0f}%',va='center',fontsize=9,color=MAGENTA); ax.text(b50-.6,i,f'{b50:.0f}%',va='center',ha='right',fontsize=9,color='#a07800')
ax.axhline(len(rows)-4-.5,color=MUTE,lw=.8)
ax.set_yticks(range(len(rows))); ax.set_yticklabels([r[0] for r in rows[::-1]],fontsize=9.5)
ax.set_xlim(0,30); ax.xaxis.set_major_formatter(lambda v,_:f'{v:.0f}%'); ax.set_xlabel('% dari tontonan kelompok itu')
ax.grid(axis='y',visible=False); ax.set_ylim(-1.4,len(rows)-.5); ax.legend(loc='lower right',ncol=2,fontsize=9)
ax.set_title('Potong datanya dengan cara apa pun, hasilnya sama')
subtitle(ax,'Porsi tontonan untuk 1% judul teratas dan 50% judul terbawah di tiap kelompok.')
save(fig,F,'potongan',SRC)
