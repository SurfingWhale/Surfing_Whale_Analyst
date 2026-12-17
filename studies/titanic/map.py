import sys, json
D,OUT=sys.argv[1],sys.argv[2]
data=json.load(open(f'{D}/plants.json'))
html='''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Indonesia's power plants, as listed in the WRI Global Power Plant Database (2021)</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css">
<script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"></script>
<style>
html,body{margin:0;height:100%;font:13px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;color:#191919;background:#fff}
#bar{position:absolute;top:0;left:0;right:0;z-index:1000;display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;background:rgba(255,255,255,.94);border-bottom:1px solid #e6e6e6}
#bar label{display:flex;align-items:center;gap:6px;padding:4px 9px;border:1px solid #d9d9d9;border-radius:999px;cursor:pointer;user-select:none;white-space:nowrap}
#bar input{margin:0}
.dot{width:10px;height:10px;border-radius:50%;display:inline-block}
#map{position:absolute;top:44px;bottom:0;left:0;right:0}
#note{position:absolute;bottom:8px;left:8px;z-index:1000;background:rgba(255,255,255,.94);padding:6px 9px;border-radius:6px;max-width:300px;color:#666;font-size:12px}
.leaflet-popup-content{font-size:13px}
.leaflet-popup-content b{display:block;margin-bottom:2px}
.warn{color:#9a4a00}
</style></head><body>
<div id="bar"></div>
<div id="map"></div>
<div id="note">Circle size follows capacity. Dashed rings: plants the database puts at one shared point, so their real location is elsewhere. Source: WRI Global Power Plant Database v1.3.0.</div>
<script>
const PLANTS=__DATA__;
const GROUPS=[["Coal","#257de0",["Coal"]],["Gas","#f47230",["Gas"]],["Hydro and geothermal","#00b894",["Hydro","Geothermal"]],["Oil","#8c8c8c",["Oil"]]];
const map=L.map('map',{zoomSnap:0.5}).fitBounds([[-11,95],[6,141]]);
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',{attribution:'&copy; OpenStreetMap contributors &copy; CARTO',subdomains:'abcd',maxZoom:18}).addTo(map);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const layers={};
const bar=document.getElementById('bar');
GROUPS.forEach(([name,color,fuels])=>{
  const items=PLANTS.filter(p=>fuels.includes(p.f)).sort((a,b)=>b.mw-a.mw);
  const g=L.layerGroup();
  items.forEach(p=>{
    const r=Math.max(4,Math.sqrt(p.mw)*0.55);
    const m=L.circleMarker([p.lat,p.lon],{radius:r,color:p.bad?'#191919':'#ffffff',weight:p.bad?1.5:2,dashArray:p.bad?'3 3':null,fillColor:color,fillOpacity:.78});
    const year=p.y?`Opened ${p.y}`:'Opening year not recorded';
    const bad=p.bad?'<div class="warn">Listed at the same point as 12 other plants. Its real location is somewhere else.</div>':'';
    m.bindPopup(`<b>${esc(p.n)}</b>${esc(p.f)} · ${p.mw.toLocaleString('en-GB')} MW<br>${year}${bad}`);
    m.bindTooltip(`${esc(p.n)} · ${p.mw.toLocaleString('en-GB')} MW`,{direction:'top',offset:[0,-r]});
    g.addLayer(m);
  });
  g.addTo(map); layers[name]=g;
  const gw=(items.reduce((s,p)=>s+p.mw,0)/1000).toFixed(1);
  const lab=document.createElement('label');
  lab.innerHTML=`<input type="checkbox" checked><span class="dot" style="background:${color}"></span>${name} · ${items.length} plants · ${gw} GW`;
  lab.querySelector('input').addEventListener('change',e=>e.target.checked?g.addTo(map):map.removeLayer(g));
  bar.appendChild(lab);
});
</script></body></html>'''
html=html.replace('__DATA__',json.dumps(data,separators=(',',':')).replace('</','<\\/'))
import os; os.makedirs(f'{OUT}/power-plants',exist_ok=True)
open(f'{OUT}/power-plants/plant-map.html','w').write(html)
print(len(html))
