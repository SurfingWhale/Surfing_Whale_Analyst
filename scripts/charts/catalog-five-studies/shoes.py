import sys, json
sys.path.insert(0,'/home/claude/work/scripts'); import style; from style import *
style.OUT=sys.argv[1]; F='running-shoes'
# Verified figures (company releases filed with the SEC / On IR). Fiscal years.
nike_rev={2019:39117,2020:37403,2021:44538,2022:46710,2023:51217,2024:51362,2025:46309,2026:46398}
nike_gm={2019:44.7,2020:43.4,2021:44.8,2022:46.0,2023:43.5,2024:44.6,2025:42.7,2026:42.9}
nike_inv={2019:5622,2020:7367,2021:6854,2022:8420,2023:8454,2024:7519,2025:7489,2026:7501}
nike_dir={2019:11753,2020:12382,2021:16370,2022:18726,2023:21308,2024:21519,2025:18783,2026:17700}
nike_whs={2019:25423,2020:23156,2021:25898,2022:25608,2023:27397,2024:27758,2025:25883,2026:27500}
hoka={2020:352.6,2021:571.2,2022:891.6,2023:1413,2024:1807,2025:2233,2026:2587}
deck_rev={2019:2020.4,2020:2132.7,2021:2545.6,2022:3150.3,2023:3627.3,2024:4287.8,2025:4985.6,2026:5472.3}
deck_gm={2019:51.5,2020:51.8,2021:54.0,2022:51.0,2023:50.3,2024:55.6,2025:57.9,2026:57.7}
deck_inv={2019:278.8,2020:311.6,2021:278.2,2022:506.8,2023:532.9,2024:474.3,2025:495.2,2026:487.0}
deck_dtc={2020:736.9,2021:1067,2022:1214,2023:1467,2024:1855,2025:2130,2026:2264}
on_rev={2020:425.3,2021:724.6,2022:1222.1,2023:1792.1,2024:2318.3,2025:3014.0}
on_gm={2020:54.3,2021:59.4,2022:56.0,2023:59.6,2024:60.6,2025:62.8}
on_inv={2020:102.9,2021:134.2,2022:395.6,2023:356.5,2024:419.2,2025:419.8}
on_dtc={2020:37.7,2021:275.8/724.6*100,2022:445.1/1222.1*100,2023:671.8/1792.1*100,2024:942.8/2318.3*100,2025:1260.5/3014.0*100}
out={}
idx=lambda d: {y:v/d[2020]*100 for y,v in d.items() if y>=2020}
NI,HI,OI=idx(nike_rev),idx(hoka),idx(on_rev)
out['index']={'nike':NI,'hoka':HI,'on':OI}
def lab(v): return f'{v:,.0f}'.replace(',','.')
# 1 index
fig,ax=new(8,5)
for d,c,n,lw in [(OI,AQUA,'On',2.4),(HI,BLUE,'Hoka',2.4),(NI,ORANGE,'Nike',2.4)]:
  xs=sorted(d); ax.plot(xs,[d[x] for x in xs],color=c,lw=lw,marker='o',ms=4)
  ax.text(xs[-1]+0.15,d[xs[-1]]+(-25 if n=='On' else 0),f'{n}  {lab(d[xs[-1]])}',color=c,va='center',fontweight='bold')
ax.axhline(100,color=MUTE,lw=1)
ax.set_xlim(2019.8,2026.9); ax.set_xticks(range(2020,2027))
ax.set_ylabel('Penjualan, tahun fiskal 2020 = 100')
ax.set_title('Hoka dan On jadi tujuh kali lebih besar. Nike naik seperempat',loc='left')
save(fig,F,'revenue-index','Sumber: laporan hasil tahunan Nike, Deckers (merek Hoka) dan On Holding. Tahun fiskal: Nike berakhir Mei, Deckers Maret,\nOn Desember. On 2026 belum dilaporkan. Indeks dihitung dari mata uang laporan masing-masing. Grafik saya.')
# 2 margin vs growth scatter with trails
fig,ax=new(9,5.4)
def trail(rev,gm,c,n):
  ys=[y for y in sorted(rev) if y-1 in rev and y in gm]
  g=[(rev[y]/rev[y-1]-1)*100 for y in ys]; m=[gm[y] for y in ys]
  ax.plot(m,g,color=c,lw=1.2,alpha=.6); ax.scatter(m,g,color=c,s=30,zorder=3)
  ax.scatter(m[-1],g[-1],color=c,s=80,zorder=4)
  ax.annotate(f'{n} {ys[-1]}',(m[-1],g[-1]),xytext=(7,-3) if n!='Nike' else (10,10),textcoords='offset points',color=c,fontweight='bold')
  ax.annotate(f'{ys[0]}',(m[0],g[0]),xytext=(6,4),textcoords='offset points',color=SUB,fontsize=8.5)
  return dict(zip(ys,zip(m,[round(x,1) for x in g])))
out['scatter']={'nike':trail(nike_rev,nike_gm,ORANGE,'Nike'),'deckers':trail(deck_rev,deck_gm,BLUE,'Deckers (Hoka+UGG)'),'on':trail(on_rev,on_gm,AQUA,'On')}
ax.axhline(0,color=MUTE,lw=1)
ax.set_xlabel('Margin kotor (%)'); ax.set_ylabel('Pertumbuhan penjualan dari tahun sebelumnya (%)')
ax.set_title('Yang tumbuh paling cepat juga paling tebal margin kotornya',loc='left')
save(fig,F,'growth-vs-margin','Sumber: laporan hasil tahunan Nike, Deckers dan On Holding. Margin Deckers mencakup UGG; Hoka tidak dilaporkan terpisah.\nTitik besar = tahun terbaru. Grafik saya.')
# 3 DTC share
fig,ax=new(8,4.8)
nd={y:nike_dir[y]/(nike_dir[y]+nike_whs[y])*100 for y in nike_dir}
dd={y:deck_dtc[y]/deck_rev[y]*100 for y in deck_dtc}
out['dtc']={'nike':nd,'deckers':dd,'on':on_dtc}
for d,c,n in [(nd,ORANGE,'Nike'),(dd,BLUE,'Deckers'),(on_dtc,AQUA,'On')]:
  xs=sorted(d); ax.plot(xs,[d[x] for x in xs],color=c,lw=2.4,marker='o',ms=4)
  ax.text(xs[-1]+0.15,d[xs[-1]]+(1.2 if n=='Deckers' else (-2.2 if n=='On' else 0)),f'{n}  {d[xs[-1]]:.0f}%'.replace('.',','),color=c,va='center',fontweight='bold')
ax.set_xlim(2018.8,2026.9); ax.set_ylim(25,50)
ax.set_ylabel('Porsi penjualan langsung ke konsumen (%)')
ax.set_title('Nike mendorong penjualan langsung sampai 44%, lalu mundur',loc='left')
save(fig,F,'direct-share','Sumber: laporan hasil tahunan. Nike: NIKE Direct dibagi NIKE Direct + grosir (merek Nike saja). Deckers: seluruh perusahaan.\nNike 2026 dari angka bulat di rilis (US$17,7 dan 27,5 miliar). Grafik saya.')
# 4 inventory days
def days(inv,rev,gm): return {y:inv[y]/(rev[y]*(1-gm[y]/100))*365 for y in inv if y in rev and y in gm}
ndays,ddays,odays=days(nike_inv,nike_rev,nike_gm),days(deck_inv,deck_rev,deck_gm),days(on_inv,on_rev,on_gm)
out['days']={'nike':ndays,'deckers':ddays,'on':odays}
fig,ax=new(8,4.8)
for d,c,n in [(ndays,ORANGE,'Nike'),(ddays,BLUE,'Deckers'),(odays,AQUA,'On')]:
  xs=sorted(d); ax.plot(xs,[d[x] for x in xs],color=c,lw=2.4,marker='o',ms=4)
  ax.text(xs[-1]+0.15,d[xs[-1]],f'{n}  {d[xs[-1]]:.0f} hari',color=c,va='center',fontweight='bold')
ax.set_xlim(2018.8,2027.2); ax.set_xticks(range(2019,2027)); ax.set_ylabel('Hari persediaan di akhir tahun')
ax.set_title('Persediaan On melonjak pada 2022, lalu turun tiap tahun',loc='left')
save(fig,F,'inventory-days','Sumber: laporan hasil tahunan. Hari persediaan = persediaan akhir tahun ÷ (penjualan × (1 − margin kotor)) × 365.\nPerkiraan kasar dari angka yang dilaporkan. Grafik saya.')
# 5 Nike's lost sales vs Hoka size (USD only)
lost=nike_rev[2024]-nike_rev[2026]
fig,ax=new(10,3.8)
bars=[('Penjualan Nike yang turun, FY2024 ke FY2026',lost,ORANGE),('Seluruh penjualan Hoka, FY2026',hoka[2026],BLUE),('Tambahan penjualan Hoka, FY2024 ke FY2026',hoka[2026]-hoka[2024],AQUA)]
for i,(n,v,c) in enumerate(bars[::-1]):
  ax.barh(i,v,color=c,height=.6); ax.text(v+60,i,f'US$ {v/1000:.2f} miliar'.replace('.',','),va='center',fontweight='bold')
ax.set_yticks(range(3),[b[0] for b in bars[::-1]]); ax.set_xlim(0,7000); ax.grid(axis='y',visible=False)
ax.set_xlabel('Juta dolar AS')
ax.set_title('Penjualan Nike yang turun lebih besar dari seluruh Hoka',loc='left')
save(fig,F,'nike-gap-vs-hoka','Sumber: rilis hasil tahunan Nike (FY berakhir Mei) dan Deckers (FY berakhir Maret). Tidak berarti semua pembeli pindah ke Hoka.\nGrafik saya.')
out['lost']=lost
json.dump(out,open(sys.argv[2],'w'),indent=1,default=str)
print(json.dumps(out,indent=1,default=str)[:3000])
