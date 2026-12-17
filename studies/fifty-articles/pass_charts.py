import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np, json
from matplotlib.patches import Rectangle
F='paspor'; D='data/pass/'
m=pd.read_csv('data/pass/merged.csv')
NM={'ID':'Indonesia','MY':'Malaysia','TL':'Timor-Leste','TH':'Thailand','PH':'Filipina','VN':'Vietnam','SG':'Singapura','AE':'Uni Emirat Arab','CN':'Tiongkok','IN':'India','SA':'Arab Saudi','BR':'Brasil','KH':'Kamboja','LA':'Laos','BN':'Brunei','MM':'Myanmar'}
SRC1="Sumber: Henley Passport Index 2025 lewat TidyTuesday; PDB per kapita Bank Dunia. Hitungan sendiri."
# 1 scatter
fig,ax=new(9,5.2)
ax.scatter(m.pc,m.visa_free_count,s=14,color=MUTE,alpha=.6,lw=0)
x=np.logspace(np.log10(m.pc.min()),np.log10(m.pc.max()),50); b=np.polyfit(m.lpc,m.visa_free_count,1)
ax.plot(x,np.polyval(b,np.log10(x)),color=SUB,lw=1,ls='--')
off={'ID':(0,12,'center'),'MY':(-8,6,'right'),'TL':(8,-2,'left'),'SG':(-8,4,'right'),'AE':(-8,6,'right'),'TH':(8,-10,'left'),'VN':(8,-6,'left'),'PH':(-8,8,'right')}
for c,(dx,dy,ha) in off.items():
    r=m[m.code==c].iloc[0]; col=ORANGE if c=='ID' else (BLUE if c in ['MY','TL','AE'] else INK)
    ax.scatter(r.pc,r.visa_free_count,s=42,color=col,zorder=3)
    ax.annotate(f"{NM[c]} {int(r.visa_free_count)}",(r.pc,r.visa_free_count),xytext=(dx,dy),textcoords='offset points',ha=ha,fontsize=9,color=col,fontweight='bold' if c=='ID' else 'normal')
ax.set_xscale('log'); ax.set_xticks([300,1000,3000,10000,30000,100000]); ax.set_xticklabels(['300','1.000','3.000','10.000','30.000','100.000'])
ax.set_xlabel('PDB per kapita, dolar AS (skala log)'); ax.set_ylabel('Tujuan tanpa visa sebelumnya')
ax.set_title('Paspor Indonesia lebih lemah dari pendapatannya')
subtitle(ax,'Setiap titik satu negara, 2025. Garis putus-putus: perkiraan dari pendapatan saja (R² 0,68).')
save(fig,F,'pendapatan',SRC1)
# 2 gap bars SE Asia
sea=['SG','MY','BN','TL','TH','ID','PH','VN','KH','LA','MM']
s=m[m.code.isin(sea)].sort_values('gap')
fig,ax=new(8.6,4.8)
cols=[ORANGE if c=='ID' else (BLUE if g>0 else MUTE) for c,g in zip(s.code,s.gap)]
ax.barh([NM[c] for c in s.code],s.gap,color=cols,height=.62)
for k,(v,rk,n) in enumerate(zip(s.gap,s.gaprank,s.visa_free_count)):
    ax.text(v+(1.2 if v>=0 else -1.2),k,f"{v:+.0f} tujuan, peringkat {rk}",va='center',ha='left' if v>=0 else 'right',fontsize=8.5)
ax.axvline(0,color=SUB,lw=1); ax.set_xlim(-95,95); ax.grid(axis='y',visible=False)
ax.set_xlabel('Tujuan di atas atau di bawah perkiraan dari pendapatan')
ax.set_title('Di Asia Tenggara, Malaysia juara, Indonesia di bawah rata-rata')
subtitle(ax,'Selisih jumlah tujuan bebas visa dari perkiraan pendapatan. Peringkat dari 191 negara, 2025.')
save(fig,F,'tetangga',SRC1)
# 3 lines over time with Schengen markers
r=pd.read_csv(D+'rank_by_year.csv'); r=r[(r.visa_free_count>0)&(r.year>=2010)]
fig,ax=new(9,4.9)
for c,col,lw in [('MY',BLUE,1.6),('AE',PURPLE,2.6),('TL',AQUA,1.6),('ID',ORANGE,2.6)]:
    t=r[r.code==c].sort_values('year'); ax.plot(t.year,t.visa_free_count,color=col,lw=lw,marker='o',ms=3)
    ax.text(2025.3,t.visa_free_count.iloc[-1]+{'MY':-6,'AE':5,'TL':0,'ID':0}[c],f"{NM[c]} {t.visa_free_count.iloc[-1]}",color=col,fontsize=9,va='center')
ax.axvline(2015,color=SUB,lw=.8,ls=':')
ax.text(2015.15,30,'Mei 2015: UEA dan Timor-Leste\nbebas visa ke Schengen',fontsize=8.5,color=SUB,va='bottom')
ax.set_xlim(2010,2028.5); ax.set_ylim(20,200); ax.set_ylabel('Tujuan tanpa visa sebelumnya'); ax.grid(axis='x',visible=False)
ax.set_xticks(range(2010,2026,5))
ax.set_title('Paspor bisa naik cepat, kalau ada perjanjian')
subtitle(ax,'Jumlah tujuan tanpa visa sebelumnya, 2010–2025. Lonjakan 2018 di semua negara akibat perubahan metode.')
save(fig,F,'naik-cepat',"Sumber: Henley Passport Index lewat TidyTuesday; tanggal bebas visa Schengen dari Wikipedia.")
# 4 composition ID MY TL
c=pd.read_csv(D+'country_lists.csv')
def n(x):
    v=json.loads(x); v=v[0] if v and isinstance(v[0],list) else v; return len(v)
cats=[('visa_free_access','Bebas visa',BLUE),('visa_on_arrival','Visa saat tiba',AQUA),('electronic_travel_authorisation','Izin elektronik',YELLOW),('visa_online','Visa online',MAGENTA),('visa_required','Wajib visa',MUTE)]
fig,ax=new(9,3.3)
rows=['MY','TL','ID']
for i,cc in enumerate(rows):
    left=0; rr=c[c.code==cc].iloc[0]
    for col,lab,colr in cats:
        v=n(rr[col]); ax.barh(i,v,left=left,color=colr,height=.6,label=lab if i==0 else None)
        if v>=12: ax.text(left+v/2,i,str(v),ha='center',va='center',fontsize=9,color='white' if colr not in [YELLOW,MUTE] else INK)
        left+=v
ax.set_yticks(range(3)); ax.set_yticklabels([NM[x] for x in rows]); ax.set_xlim(0,227); ax.grid(axis='y',visible=False)
ax.set_xlabel('Jumlah tujuan'); ax.legend(ncol=5,loc='upper left',bbox_to_anchor=(0,-0.30),fontsize=8.5)
ax.set_title('Orang Indonesia masih perlu visa ke 122 tujuan')
subtitle(ax,'Syarat masuk untuk pemegang paspor biasa, 2025.')
fig.text(0.01,0.01,"Sumber: Henley Passport Index 2025 lewat TidyTuesday.",fontsize=8.5,color=SUB)
fig.subplots_adjust(left=.13,right=.98,top=.80,bottom=.33); import os; os.makedirs(f'{REPO}/{F}',exist_ok=True)
fig.savefig(f'{REPO}/{F}/syarat-masuk.png',dpi=200); print('syarat-masuk',1800,660); plt.close(fig)

# 5 treemap of 98 destinations by group
def codes(x):
    v=json.loads(x); v=v[0] if v and isinstance(v[0],list) else v; return {d['code'] for d in v}
reg=pd.read_csv(D+'rank_by_year.csv').drop_duplicates('code').set_index('code').region.to_dict()
diff=codes(c[c.code=='ID'].visa_required.iloc[0])-codes(c[c.code=='MY'].visa_required.iloc[0])
SCH={'AT','BE','BG','HR','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','CH'}
lab={'EUROPE':'Eropa lain','AMERICAS':'Amerika','AFRICA':'Afrika','OCEANIA':'Oseania','ASIA':'Asia','CARIBBEAN':'Karibia','MIDDLE EAST':'Timur Tengah'}
from collections import Counter
cnt=Counter()
for x in diff:
    if x in SCH: cnt['29 negara Schengen']+=1
    elif x not in reg: cnt['Wilayah seberang laut']+=1
    else: cnt[lab[reg[x]]]+=1
items=sorted(cnt.items(),key=lambda t:-t[1]); print(items, sum(cnt.values()))
def squarify(vals,x,y,w,h):
    out=[]; vals=list(vals)
    def worst(row,side):
        s=sum(row); return max(max(side*side*r/(s*s), s*s/(side*side*r)) for r in row)
    while vals:
        side=min(w,h); row=[vals[0]]; i=1
        while i<len(vals) and worst(row+[vals[i]],side)<=worst(row,side): row.append(vals[i]); i+=1
        s=sum(row)
        if w>=h:
            cw=s/h; yy=y
            for r_ in row: out.append((x,yy,cw,r_/cw)); yy+=r_/cw
            x+=cw; w-=cw
        else:
            ch=s/w; xx=x
            for r_ in row: out.append((xx,y,r_/ch,ch)); xx+=r_/ch
            y+=ch; h-=ch
        vals=vals[i:]
    return out
W,H=16,9; tot=sum(v for _,v in items)
rects=squarify([v*W*H/tot for _,v in items],0,0,W,H)
pal=[BLUE,MUTE,PURPLE,AQUA,YELLOW,MAGENTA,ORANGE,'#8fb8e8','#c9c9c9']
fig,ax=new(9,5.3)
for (name,v),(x,y,w,h),col in zip(items,rects,pal):
    ax.add_patch(Rectangle((x,H-y-h),w,h,facecolor=col,edgecolor='white',lw=2.5))
    big=w*h>3
    ax.text(x+.18,H-y-.25,f"{name}\n{v}" if big else f"{v}",ha='left',va='top',fontsize=11 if big else 9,color='white' if col not in [YELLOW,MUTE,'#c9c9c9','#8fb8e8'] else INK,fontweight='bold' if name.startswith('29') else 'normal')
small=[f"{n} {v}" for (n,v),(x,y,w,h) in zip(items,rects) if w*h<=3]
ax.set_xlim(0,W); ax.set_ylim(0,H); ax.axis('off')
ax.set_title('98 tujuan yang mewajibkan visa bagi kita, tapi tidak bagi Malaysia')
subtitle(ax,'Dikelompokkan per wilayah, 2025. Eropa dan wilayah seberang laut negara Barat: 60 dari 98.')
save(fig,F,'98-tujuan',"Sumber: Henley Passport Index 2025 lewat TidyTuesday. Wilayah seberang laut: misalnya Guam, Aruba, Réunion, Gibraltar.")

# 6 beeswarm: similar income, with vs without Schengen
c['sch']=c.apply(lambda r: 'FR' in (codes(r.visa_free_access)|codes(r.visa_on_arrival)|codes(r.electronic_travel_authorisation)),axis=1)
mm=m.merge(c[['code','sch']],on='code'); s=mm[mm.pc.between(3000,10000)].copy()
def swarm(vals,width=1.6,step=.11):
    ys=[]; placed=[]
    for v in vals:
        k=0
        while True:
            off=((k+1)//2)*step*(1 if k%2 else -1)
            if all(abs(v-pv)>width or abs(off-po)>step*.9 for pv,po in placed): break
            k+=1
        placed.append((v,off)); ys.append(off)
    return ys
fig,ax=new(9,4.6)
NM2={'ID':'Indonesia','CO':'Kolombia','PE':'Peru','UA':'Ukraina','TH':'Thailand','VN':'Vietnam'}
for row,(flag,col,lab) in enumerate([(False,MUTE,'Tanpa bebas visa Schengen'),(True,BLUE,'Dengan bebas visa Schengen')]):
    t=s[s.sch==flag].sort_values('visa_free_count'); ys=swarm(t.visa_free_count.values)
    for (_,rr),yy in zip(t.iterrows(),ys):
        cc=ORANGE if rr.code=='ID' else col
        ax.scatter(rr.visa_free_count,row+yy,s=46 if rr.code=='ID' else 30,color=cc,zorder=3,edgecolor='white',lw=.5)
        if rr.code in NM2:
            ax.annotate(NM2[rr.code],(rr.visa_free_count,row+yy),xytext=((-8,-3) if rr.code=='CO' else (0,-14 if yy<=0 else 8)),textcoords='offset points',ha=('right' if rr.code=='CO' else 'center'),fontsize=8,color=cc,fontweight='bold' if rr.code=='ID' else 'normal')
    med=t.visa_free_count.median(); ax.plot([med,med],[row-.34,row+.34],color=INK,lw=1.4)
    ax.text(med,row+.4,f'median {med:.0f}',ha='center',fontsize=8.5,color=INK)
ax.set_yticks([0,1]); ax.set_yticklabels(['Tanpa\nSchengen','Dengan\nSchengen']); ax.set_ylim(-.6,1.6); ax.grid(axis='y',visible=False)
ax.set_xlabel('Tujuan tanpa visa sebelumnya, 2025'); ax.set_xlim(25,160)
ax.set_title('Pendapatan sama, akses dua kali lipat')
subtitle(ax,f'55 negara dengan PDB per kapita 3.000 sampai 10.000 dolar. Setiap titik satu negara.')
save(fig,F,'pendapatan-sama',"Sumber: Henley Passport Index 2025 lewat TidyTuesday; PDB per kapita Bank Dunia. Hitungan sendiri.")
