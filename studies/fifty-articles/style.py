import os
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
REPO='out'
INK='#191919'; SUB='#666666'; GRID='#e6e6e6'; MUTE='#b5b5b5'
BLUE='#257de0'; ORANGE='#f47230'; AQUA='#00b894'; YELLOW='#f2a600'; MAGENTA='#ee7fac'; PURPLE='#7b61ff'
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':11,'text.color':INK,'axes.edgecolor':MUTE,'axes.labelcolor':SUB,
  'xtick.color':SUB,'ytick.color':SUB,'axes.spines.top':False,'axes.spines.right':False,'axes.grid':True,'grid.color':GRID,
  'grid.linewidth':0.8,'axes.axisbelow':True,'figure.facecolor':'white','axes.facecolor':'white','axes.titlelocation':'left',
  'axes.titlesize':14,'axes.titleweight':'bold','axes.titlepad':26,'legend.frameon':False})
def new(w=8,h=5,**k): return plt.subplots(figsize=(w,h),**k)
SIZES={}
def save(fig,folder,name,src):
    os.makedirs(f'{REPO}/{folder}',exist_ok=True)
    fig.text(0.01,0.01,src,fontsize=8.5,color=SUB,ha='left',va='bottom')
    fig.tight_layout(rect=(0,0.04,1,1)); p=f'{REPO}/{folder}/{name}.png'; fig.savefig(p,dpi=200)
    w,h=fig.get_size_inches()*200; plt.close(fig); print(p,int(w),int(h))
def subtitle(ax,t): ax.text(0,1.02,t,transform=ax.transAxes,fontsize=10,color=SUB,va='bottom')
