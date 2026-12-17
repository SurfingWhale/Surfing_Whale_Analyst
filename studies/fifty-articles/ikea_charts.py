import sys; sys.path.insert(0,'.')
from style import *
import pandas as pd, numpy as np
from matplotlib.ticker import FuncFormatter
D='data/data6'
s=pd.read_csv(f'{D}/ikea_seating.csv',dtype={'item_no':str}).drop_duplicates(['country','item_no'])
g=pd.read_csv(f'{D}/gdp.csv'); p=pd.read_csv(f'{D}/pop.csv')
iso={'ae':'ARE','at':'AUT','au':'AUS','be':'BEL','bh':'BHR','ca':'CAN','ch':'CHE','cl':'CHL','co':'COL','cz':'CZE','de':'DEU','dk':'DNK','ee':'EST','eg':'EGY','es':'ESP','fi':'FIN','fr':'FRA','gb':'GBR','hr':'HRV','hu':'HUN','ie':'IRL','il':'ISR','in':'IND','it':'ITA','jo':'JOR','jp':'JPN','kr':'KOR','kw':'KWT','lt':'LTU','lv':'LVA','ma':'MAR','mx':'MEX','my':'MYS','nl':'NLD','no':'NOR','nz':'NZL','om':'OMN','ph':'PHL','pl':'POL','pt':'PRT','qa':'QAT','ro':'ROU','rs':'SRB','sa':'SAU','se':'SWE','sg':'SGP','si':'SVN','sk':'SVK','th':'THA','us':'USA'}
nm={'ae':'Uni Emirat Arab','at':'Austria','au':'Australia','be':'Belgia','bh':'Bahrain','ca':'Kanada','ch':'Swiss','cl':'Cile','co':'Kolombia','cz':'Ceko','de':'Jerman','dk':'Denmark','ee':'Estonia','eg':'Mesir','es':'Spanyol','fi':'Finlandia','fr':'Prancis','gb':'Inggris','hr':'Kroasia','hu':'Hungaria','ie':'Irlandia','il':'Israel','in':'India','it':'Italia','jo':'Yordania','jp':'Jepang','kr':'Korea Selatan','kw':'Kuwait','lt':'Lituania','lv':'Latvia','ma':'Maroko','mx':'Meksiko','my':'Malaysia','nl':'Belanda','no':'Norwegia','nz':'Selandia Baru','om':'Oman','ph':'Filipina','pl':'Polandia','pt':'Portugal','qa':'Qatar','ro':'Rumania','rs':'Serbia','sa':'Arab Saudi','se':'Swedia','sg':'Singapura','si':'Slovenia','sk':'Slowakia','th':'Thailand','us':'Amerika Serikat'}
SEA=['sg','my','th','ph']
gg=g[g.Year==2024].set_index('Country Code').Value; pp=p[p.Year==2024].set_index('Country Code').Value
gdppc=pd.Series({k:gg[v]/pp[v] for k,v in iso.items()})
idn=gg['IDN']/pp['IDN']; print('IDN gdppc',idn)
F='sofa-ikea'; SRC='Sumber: harga ikea.com 28 Sep 2026 via TidyTuesday (2026-10-27); PDB per kapita 2024, Bank Dunia. Olahan sendiri.'
k=s[s.item_no=='40399314'].set_index('country').price_usd
d=pd.DataFrame({'usd':k,'gdppc':gdppc}).dropna(); d['days']=d.usd/(d.gdppc/365)
print(len(d), d.usd.min(), d.usd.max(), d.usd.median(), d.days.min(), d.days.max())
# 1 strip of USD price, KLIPPAN
fig,ax=new(9.5,4.6)
o=d.sort_values('usd'); y=np.zeros(len(o)); rng=np.random.default_rng(1)
col=[ORANGE if c in SEA else (PURPLE if c in ['eg','ma','jo','in','co','mx'] else MUTE) for c in o.index]
ax.scatter(o.usd,rng.uniform(-.25,.25,len(o)),c=col,s=80,edgecolor='white',lw=.7)
for c,dy in [('jp',.45),('th',-.45),('ph',.68),('kr',-.68),('sg',.45),('my',-.45),('ch',-.45),('us',.45),('mx',-.45),('il',.45),('eg',.45)]:
    ax.text(o.usd[c],dy,f'{nm[c]}\n${o.usd[c]:.0f}',ha='center',va='center',fontsize=8.5,color=ORANGE if c in SEA else INK)
ax.axvline(o.usd.median(),color=INK,lw=1,ls=':'); ax.text(o.usd.median()+4,-.82,f'median ${o.usd.median():.0f}',fontsize=9,color=SUB)
ax.set_yticks([]); ax.set_ylim(-.9,.9); ax.set_xlim(250,700); ax.grid(axis='y',visible=False); ax.set_xlabel('Harga KLIPPAN 2 dudukan dalam dolar AS')
ax.set_title('Harga sofa yang sama cuma beda sekitar dua kali lipat')
subtitle(ax,f'KLIPPAN 2 dudukan (artikel 403.993.14) di {len(o)} pasar IKEA. Oranye: Asia Tenggara.')
save(fig,F,'harga-dolar',SRC)
# 2 scatter: basket index vs GDPpc
c=s.groupby('item_no').country.nunique(); common=c[c>=30].index
x=s[s.item_no.isin(common)].copy(); x['rel']=x.price_usd/x.groupby('item_no').price_usd.transform('median')
idx=x.groupby('country').rel.median(); e=pd.DataFrame({'idx':idx,'gdppc':gdppc}).dropna()
r=np.corrcoef(np.log(e.gdppc),e.idx)[0,1]; print('basket items',len(common),'corr',r)
fig,ax=new(9.5,5.6)
ax.scatter(e.gdppc,e.idx*100,c=[ORANGE if cc in SEA else MUTE for cc in e.index],s=70,edgecolor='white',lw=.7)
off={'ch':(1.06,2),'us':(1.0,5),'ie':(1.06,-3)}
for cc in ['sg','my','th','ph','in','eg','mx','ma','ch','us','jp','se','ie']:
    fx,dy=off.get(cc,(1.06,0)); ha='center' if fx==1.0 else ('right' if fx<1 else 'left')
    ax.text(e.gdppc[cc]*fx,e.idx[cc]*100+dy,nm[cc],fontsize=8.8,va='center',ha=ha,color=ORANGE if cc in SEA else INK)
ax.set_xscale('log'); ax.set_xlim(2200,200000); ax.axhline(100,color=INK,lw=.8)
ax.xaxis.set_major_formatter(FuncFormatter(lambda v,p: f'${v/1000:g} rb'.replace('.',',')))
ax.set_xticks([2500,5000,10000,20000,50000,100000]); ax.set_xlabel('PDB per kapita 2024, dolar AS (skala log)')
ax.set_ylabel('Indeks harga IKEA (median dunia = 100)')
ax.set_title('Negara miskin tidak dapat harga IKEA yang lebih murah')
subtitle(ax,f'Indeks dari {len(common)} sofa dan kursi yang dijual di minimal 30 pasar. Korelasi dengan pendapatan: '+f'{r:.2f}'.replace('.',',')+'.')
save(fig,F,'indeks-pendapatan',SRC)
print(e.sort_values('idx').round(2).to_string())
# 3 lollipop: days of income for KLIPPAN, all countries
o=d.sort_values('days')
fig,ax=new(9,9.6); y=np.arange(len(o))
cl=[ORANGE if c in SEA else (PURPLE if o.days[c]>20 else BLUE) for c in o.index]
ax.hlines(y,0,o.days,color=cl,lw=2.2); ax.scatter(o.days,y,color=cl,s=36,zorder=3)
ax.set_yticks(y); ax.set_yticklabels([nm[c] for c in o.index],fontsize=8.6)
for yy,c in zip(y,o.index):
    ax.text(o.days[c]+0.8,yy,f'{o.days[c]:.1f}'.replace('.',','),va='center',fontsize=8,color=SUB)
for lab_ in ax.get_yticklabels():
    if lab_.get_text() in [nm[c] for c in SEA]: lab_.set_color(ORANGE); lab_.set_fontweight('bold')
ax.set_xlim(0,70); ax.set_ylim(-1,len(o)); ax.grid(axis='y',visible=False); ax.set_xlabel('Hari pendapatan rata-rata (PDB per kapita ÷ 365)')
ax.set_title('Sofa yang sama: sehari di Swiss, dua bulan di Mesir')
subtitle(ax,'Harga KLIPPAN 2 dudukan dibagi pendapatan rata-rata per hari.')
save(fig,F,'hari-pendapatan',SRC)
# 4 slope: rank by usd vs rank by days, SEA + a few
o2=d.copy(); o2['r_usd']=o2.usd.rank(); o2['r_days']=o2.days.rank(); n=len(o2)
fig,ax=new(8,6.6)
show=SEA+['jp','kr','ch','us','no','eg','mx','in'] if 'in' in o2.index else SEA+['jp','kr','ch','us','no','eg','mx']
for cc in o2.index:
    a,b=o2.r_usd[cc],o2.r_days[cc]; hl=cc in show
    ax.plot([0,1],[a,b],color=(ORANGE if cc in SEA else BLUE) if hl else GRID,lw=2.2 if hl else 1,zorder=3 if hl else 1)
    if hl:
        ax.text(-0.03,a,f'{nm[cc]}',ha='right',va='center',fontsize=8.8,color=ORANGE if cc in SEA else INK)
        ax.text(1.03,b,f'{nm[cc]}',ha='left',va='center',fontsize=8.8,color=ORANGE if cc in SEA else INK)
ax.set_xlim(-0.45,1.45); ax.set_ylim(n+1,0); ax.set_xticks([0,1]); ax.set_xticklabels(['Peringkat harga\ndalam dolar','Peringkat harga\ndalam hari pendapatan']); ax.set_yticks([1,10,20,30,40,n]); ax.set_yticklabels(['1 (termurah)','10','20','30','40',f'{n} (termahal)']); ax.grid(False)
ax.set_title('Termurah di kasir, termahal di dompet')
subtitle(ax,f'Peringkat {n} pasar untuk KLIPPAN 2 dudukan. Peringkat 1 = paling murah.')
save(fig,F,'peringkat',SRC)
print(o2.loc[show,['usd','days','r_usd','r_days']].sort_values('r_days').round(1))
sea_med=d.loc[SEA,'usd'].median(); print('SEA median usd',sea_med,'idn days',sea_med/(idn/365))
