"""Download Citi Bike's monthly trip files for one year and keep only small aggregates.

For each month: hourly trip starts by rider type, and daily trip starts per start
station by rider type. The raw zip is deleted after it is read.

usage: python3 bike_aggregate.py YEAR OUT_DIR
"""
import sys, os, zipfile, subprocess
import pandas as pd

year, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
for m in range(1, 13):
    tag = f'{year}{m:02d}'
    hourly_p = f'{out}/hourly-{tag}.parquet'
    if os.path.exists(hourly_p):
        continue
    z = f'{out}/{tag}.zip'
    if not os.path.exists(z):
        subprocess.run(['curl', '-s', '-f', '-o', z, f'https://s3.amazonaws.com/tripdata/{tag}-citibike-tripdata.zip'], check=True)
    hourly, station, coords = [], [], []
    with zipfile.ZipFile(z) as zf:
        for name in zf.namelist():
            if not name.endswith('.csv') or name.startswith('__MACOSX'):
                continue
            with zf.open(name) as f:
                for df in pd.read_csv(f, usecols=['started_at', 'start_station_id', 'start_station_name', 'start_lat', 'start_lng', 'member_casual'],
                                      dtype={'start_station_id': str, 'start_station_name': str}, chunksize=1_000_000):
                    t = pd.to_datetime(df['started_at'], format='mixed')
                    df['hour'] = t.dt.floor('h'); df['date'] = t.dt.date
                    hourly.append(df.groupby(['hour', 'member_casual']).size())
                    station.append(df.groupby(['start_station_name', 'date', 'member_casual']).size())
                    coords.append(df.groupby('start_station_name')[['start_lat', 'start_lng']].median())
    pd.concat(hourly).groupby(level=[0, 1]).sum().rename('trips').reset_index().to_parquet(hourly_p)
    pd.concat(station).groupby(level=[0, 1, 2]).sum().rename('trips').reset_index().to_parquet(f'{out}/station-{tag}.parquet')
    pd.concat(coords).groupby(level=0).median().reset_index().to_parquet(f'{out}/coords-{tag}.parquet')
    os.remove(z)
    print(tag, 'done', flush=True)
