import pandas as pd, re, numpy as np
s=pd.read_csv('data/nfx/shows.csv'); m=pd.read_csv('data/nfx/movies.csv')
s['kind']='show'; m['kind']='movie'; a=pd.concat([s,m]); a['title']=a.title.fillna('').astype(str)
def lang(t):
    if '//' not in t: return 'none'
    o=t.split('//',1)[1]
    for k,r in [('Korea','[가-힣]'),('Jepang','[぀-ヿ]'),('Mandarin','[一-鿿]'),('Thai','[฀-๿]'),('Arab','[؀-ۿ]'),('Hindi','[ऀ-ॿ]'),('Rusia','[Ѐ-ӿ]')]:
        if re.search(r,o): return k
    return 'Latin lain'
a['lang']=a.title.map(lang)
