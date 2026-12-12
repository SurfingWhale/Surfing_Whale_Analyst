import os
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
OUT="/home/claude/surfing_whale_analyst/public/work"
INK='#191919'; SUB='#666666'; GRID='#e6e6e6'; MUTE='#b5b5b5'
BLUE='#257de0'; ORANGE='#f47230'; AQUA='#00b894'; YELLOW='#f2a600'; MAGENTA='#ee7fac'
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':11,'text.color':INK,'axes.edgecolor':MUTE,'axes.labelcolor':SUB,
  'xtick.color':SUB,'ytick.color':SUB,'axes.spines.top':False,'axes.spines.right':False,'axes.grid':True,'grid.color':GRID,
  'grid.linewidth':0.8,'axes.axisbelow':True,'figure.facecolor':'white','axes.facecolor':'white','axes.titlelocation':'left',
  'axes.titlesize':14,'axes.titleweight':'bold','axes.titlepad':14})
def new(w=8,h=5): fig,ax=plt.subplots(figsize=(w,h)); return fig,ax
def save(fig,folder,name,src):
    os.makedirs(f'{OUT}/{folder}',exist_ok=True)
    import textwrap
    w=int(fig.get_size_inches()[0]*15)
    lines=textwrap.wrap(src,w); fig.text(0.01,0.01,'\n'.join(lines),fontsize=8.5,color=SUB,ha='left',va='bottom')
    fig.tight_layout(rect=(0,0.03+0.032*len(lines)*5/fig.get_size_inches()[1],1,1)); fig.savefig(f'{OUT}/{folder}/{name}.png',dpi=200); plt.close(fig)
