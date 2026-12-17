import re, sys, json, xml.etree.ElementTree as ET
import numpy as np
NS='{http://www.w3.org/2000/svg}'
def parse_tf(s):
    M=np.eye(3)
    for name,args in re.findall(r'(\w+)\(([^)]*)\)', s or ''):
        a=[float(x) for x in re.split(r'[ ,]+',args.strip()) if x]
        if name=='translate': T=np.array([[1,0,a[0]],[0,1,a[1] if len(a)>1 else 0],[0,0,1]])
        elif name=='scale': T=np.array([[a[0],0,0],[0,a[1] if len(a)>1 else a[0],0],[0,0,1]])
        elif name=='matrix': T=np.array([[a[0],a[2],a[4]],[a[1],a[3],a[5]],[0,0,1]])
        M=M@T
    return M
def toks(d):
    return re.findall(r'[MmLlHhVvCcZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?', d)
def path_polys(d):
    t=toks(d); i=0; cmd=None; cur=np.zeros(2); start=np.zeros(2); polys=[]; poly=[]
    def num():
        nonlocal i; v=float(t[i]); i+=1; return v
    while i<len(t):
        if re.match(r'[A-Za-z]',t[i]): cmd=t[i]; i+=1
        if cmd in 'Zz':
            poly.append(start.copy()); polys.append(poly); poly=[]; cur=start.copy(); cmd=None; continue
        if cmd in 'Mm':
            p=np.array([num(),num()]); cur = cur+p if cmd=='m' else p
            if poly: polys.append(poly)
            poly=[cur.copy()]; start=cur.copy(); cmd='l' if cmd=='m' else 'L'
        elif cmd in 'Ll':
            p=np.array([num(),num()]); cur = cur+p if cmd=='l' else p; poly.append(cur.copy())
        elif cmd in 'Hh':
            x=num(); cur=np.array([cur[0]+x if cmd=='h' else x, cur[1]]); poly.append(cur.copy())
        elif cmd in 'Vv':
            y=num(); cur=np.array([cur[0], cur[1]+y if cmd=='v' else y]); poly.append(cur.copy())
        elif cmd in 'Cc':
            ps=[np.array([num(),num()]) for _ in range(3)]
            if cmd=='c': ps=[cur+p for p in ps]
            p0=cur
            for s in np.linspace(0,1,9)[1:]:
                poly.append((1-s)**3*p0+3*(1-s)**2*s*ps[0]+3*(1-s)*s**2*ps[1]+s**3*ps[2])
            cur=ps[2]
        else: raise Exception(cmd)
    if poly: polys.append(poly)
    return polys
def ell(cx,cy,rx,ry):
    a=np.linspace(0,2*np.pi,40); return [np.c_[cx+rx*np.cos(a),cy+ry*np.sin(a)]]
lines=[]; dots=[]
def walk(e,M):
    tag=e.tag.replace(NS,'')
    M=M@parse_tf(e.get('transform'))
    st=e.get('style','')
    fill=(re.search(r'fill:([^;]+)',st) or [None,None])[1]
    def ap(P):
        P=np.asarray(P); Q=(M@np.c_[P,np.ones(len(P))].T).T[:,:2]; return Q
    if tag=='circle' and fill=='#c00000':
        c=ap([[float(e.get('cx')),float(e.get('cy'))]])[0]; dots.append(c.tolist())
    elif tag=='rect' and fill=='#ffffff' and e.get('id')=='rect1112': pass
    elif tag=='path':
        for p in path_polys(e.get('d')): lines.append((ap(p).tolist(), fill))
    elif tag in('ellipse','circle'):
        rx=float(e.get('rx',e.get('r',0)));ry=float(e.get('ry',e.get('r',0)))
        for p in ell(float(e.get('cx')),float(e.get('cy')),rx,ry): lines.append((ap(p).tolist(), fill))
    elif tag=='rect':
        x,y,w,h=[float(e.get(k)) for k in 'x y width height'.split()]
        lines.append((ap([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]).tolist(), fill))
    for k in e: walk(k,M)
r=ET.parse(sys.argv[1]).getroot()
walk(r,np.eye(3))
json.dump({'lines':lines,'dots':dots},open(sys.argv[2],'w'))
allp=np.concatenate([np.array(l) for l,_ in lines])
print(len(lines),len(dots),allp.min(0),allp.max(0))
