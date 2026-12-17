import pandas as pd, numpy as np
b=pd.read_csv('data/data7/billboard.csv'); a=pd.read_csv('data/data7/audio_features.csv')
b['date']=pd.to_datetime(b.week_id,format='%m/%d/%Y')
s=b.groupby('song_id').agg(first=('date','min'),peak=('peak_position','min'),weeks=('weeks_on_chart','max'),perf=('performer','first'),song=('song','first')).reset_index()
s['year']=s['first'].dt.year
a=a.drop_duplicates('song_id')
s=s.merge(a[['song_id','spotify_track_id','spotify_track_popularity']],on='song_id',how='left')
s=s[(s.year>=1959)&(s.year<=2020)].copy()
s['pop']=s.spotify_track_popularity
def cat(p):
    if pd.isna(p): return 'miss'
    if p>=60: return 'hi'
    if p>=30: return 'mid'
    return 'lo'
s['cat']=s['pop'].map(cat)
s.to_pickle('data/data7/songs.pkl')
