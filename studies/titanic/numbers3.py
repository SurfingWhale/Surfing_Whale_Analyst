import sys, pandas as pd, numpy as np
D=sys.argv[1]
p=pd.read_csv(f'{D}/global_power_plant_database.csv',low_memory=False); q=p[p.country=='IDN'].copy()
print('total MW',q.capacity_mw.sum().round(0), 'n',len(q))
print(q.groupby('primary_fuel').capacity_mw.agg(['count','sum']).assign(share=lambda d:(d['sum']/d['sum'].sum()*100).round(1)).sort_values('sum',ascending=False))
# Java + Madura box, exclude Bali (lon>114.42 & lat>-8.9) roughly
java=(q.longitude.between(105.0,114.42))&(q.latitude.between(-8.9,-5.8))
q['island']=np.where(java,'Java','Other')
# crude island assignment for others
def isl(r):
    lo,la=r.longitude,r.latitude
    if r.island=='Java': return 'Jawa'
    if lo<106.2 and la>-6.0: return 'Sumatra'
    if 108<lo<119.5 and la>-4.3 and la<7.5: return 'Kalimantan'
    if 118.7<lo<125.5 and -6<la<2: return 'Sulawesi'
    if 114.42<lo<119.5 and la<-7.9: return 'Bali & Nusa Tenggara'
    if lo>125.5: return 'Maluku & Papua'
    return 'Other'
q['region']=q.apply(isl,axis=1)
g=q.groupby('region').capacity_mw.agg(['count','sum']); g['share']=(g['sum']/g['sum'].sum()*100).round(1); print(g.sort_values('sum',ascending=False))
print(pd.crosstab(q.region,q.primary_fuel,values=q.capacity_mw,aggfunc='sum').round(0))
print(q.sort_values('capacity_mw',ascending=False)[['name','primary_fuel','capacity_mw','latitude','longitude','region','commissioning_year']].head(12).to_string())
print('Other region rows:'); print(q[q.region=='Other'][['name','latitude','longitude','capacity_mw']].to_string())
print('year_of_capacity_data', q.year_of_capacity_data.value_counts().to_dict(), 'source', q.source.value_counts().head(5).to_dict())
print('top10 share', (q.capacity_mw.nlargest(10).sum()/q.capacity_mw.sum()*100).round(1))
q[['name','primary_fuel','capacity_mw','latitude','longitude','region','commissioning_year']].to_csv(f'{D}/idn_plants.csv',index=False)
