# Geometry of the illustrative bomber (top view, nose up, viewBox 400x360)
# and its bullet holes, shared by the TS viz file and the static PNG.
import random, json, math
random.seed(1943)
FUSE = "M200,20 C213,24 216,48 216,80 L214,300 C213,322 207,336 200,338 C193,336 187,322 186,300 L184,80 C184,48 187,24 200,20 Z"
def mir(poly): return [(400-x,y) for x,y in poly]
WING_L = [(185,128),(28,166),(22,184),(185,184)]
TAIL_L = [(186,284),(126,302),(124,316),(186,314)]
def lead(x): return 128 + (185-x)*38/157
ENG = [(cx, round(lead(cx)-1,1)) for cx in (72,130,270,328)]
ENG = [(72,lead(72)-6),(130,lead(130)-6)]; ENG += [(400-x,y) for x,y in ENG]
ENG = [(round(x,1),round(y,1)) for x,y in ENG]
ERX, ERY = 9, 19
COCK = (200,60,12,22)
def inpoly(p,poly):
    x,y=p; c=False; n=len(poly)
    for i in range(n):
        x1,y1=poly[i]; x2,y2=poly[(i+1)%n]
        if (y1>y)!=(y2>y) and x < (x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
def inell(p,cx,cy,rx,ry): return ((p[0]-cx)/rx)**2+((p[1]-cy)/ry)**2<=1
def near_engine(p,m=1.5): return any(inell(p,cx,cy,ERX*m,ERY*m) for cx,cy in ENG)
def pts(n, test, box, mind=7):
    out=[]; tries=0
    while len(out)<n and tries<20000:
        tries+=1
        p=(random.uniform(box[0],box[2]),random.uniform(box[1],box[3]))
        if test(p) and all(math.dist(p,q)>=mind for q in out): out.append((round(p[0],1),round(p[1],1)))
    return out
inw = lambda p: inpoly(p,WING_L) or inpoly(p,mir(WING_L))
wing = lambda p: all(inw((p[0]+dx,p[1]+dy)) for dx,dy in ((5,0),(-5,0),(0,5),(0,-5))) and not near_engine(p,1.35) and abs(p[0]-200)>20
body = lambda p: 190<=p[0]<=210 and 96<=p[1]<=318
int_ = lambda p: inpoly(p,TAIL_L) or inpoly(p,mir(TAIL_L))
tail = lambda p: all(int_((p[0]+dx,p[1]+dy)) for dx,dy in ((4,0),(-4,0),(0,4),(0,-4))) and abs(p[0]-200)>18
holes = pts(40,wing,(22,128,378,184),mind=11) + pts(22,body,(190,96,210,318),mind=10) + pts(12,tail,(124,284,276,316))
eng_hits = []
for cx,cy in ENG:
    eng_hits += pts(3, lambda p,cx=cx,cy=cy: inell(p,cx,cy,ERX-2,ERY-3), (cx-9,cy-19,cx+9,cy+19), mind=6)
cock_hits = pts(4, lambda p: inell(p,200,60,10,19), (190,40,210,80), mind=6)
G = dict(fuse=FUSE, wingL=WING_L, wingR=mir(WING_L), tailL=TAIL_L, tailR=mir(TAIL_L), eng=ENG, erx=ERX, ery=ERY,
         cock=COCK, holes=holes, lost=eng_hits+cock_hits)
if __name__=="__main__":
    print(len(holes), len(eng_hits), len(cock_hits))
