import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon, Ellipse, PathPatch
from matplotlib.path import Path
import re
from geom import G
fig = plt.figure(figsize=(7, 6.3), dpi=200)
ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, 400); ax.set_ylim(360, 0); ax.axis("off")
PLANE, EDGE, HOLE = "#e4e1db", "#8d8a83", "#c2683a"
for w in G["wingL"], G["wingR"], G["tailL"], G["tailR"]:
    ax.add_patch(Polygon(w, closed=True, fc=PLANE, ec=EDGE, lw=1.2))
# fuselage path
toks = re.findall(r"[MCLZ]|-?\d+\.?\d*", G["fuse"])
verts, codes, i = [], [], 0
while i < len(toks):
    t = toks[i]
    if t == "M": verts.append((float(toks[i+1]), float(toks[i+2]))); codes.append(Path.MOVETO); i += 3
    elif t == "L": verts.append((float(toks[i+1]), float(toks[i+2]))); codes.append(Path.LINETO); i += 3
    elif t == "C":
        for k in range(3): verts.append((float(toks[i+1+2*k]), float(toks[i+2+2*k]))); codes.append(Path.CURVE4)
        i += 7
    elif t == "Z": verts.append(verts[0]); codes.append(Path.CLOSEPOLY); i += 1
ax.add_patch(PathPatch(Path(verts, codes), fc=PLANE, ec=EDGE, lw=1.2))
for x, y in G["eng"]: ax.add_patch(Ellipse((x, y), 2*G["erx"], 2*G["ery"], fc=PLANE, ec=EDGE, lw=1.2))
cx, cy, rx, ry = G["cock"]; ax.add_patch(Ellipse((cx, cy), 2*rx, 2*ry, fc=PLANE, ec=EDGE, lw=1.2))
xs, ys = zip(*G["holes"]); ax.scatter(xs, ys, s=14, c=HOLE, zorder=5, lw=0)
fig.savefig("out/lagu-jadul/pesawat-wald.png", dpi=200, facecolor="white")
print("saved")
