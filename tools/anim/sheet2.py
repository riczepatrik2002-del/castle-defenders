# fehér hátterű lap: a hátteret a szélről induló elárasztással veszi ki, így a belső fehér részek (toll, szakáll, kötény) megmaradnak
import numpy as np,sys
from PIL import Image
import scipy.ndimage as nd
sys.path.insert(0,'/home/claude/work')
import sheet
def unbg2(im):
  a=np.array(im.convert('RGB')).astype(np.int16);mn=a.min(2);mx=a.max(2)
  white=(mn>228)&(mx-mn<22)
  lb,k=nd.label(white);edge=set(np.unique(np.r_[lb[0],lb[-1],lb[:,0],lb[:,-1]]))-{0}
  bgm=np.isin(lb,list(edge))
  # puha szél: a háttér melletti 1-2 px sávban a fehérség szerint áttetsző
  near=nd.binary_dilation(bgm,iterations=2)&~bgm
  alpha=np.where(bgm,0,255).astype(np.float32)
  wh=np.clip((mn-170)/(255-170),0,1)
  alpha[near]=(255*(1-wh[near]*.85))
  out=np.dstack([a.astype(np.uint8),alpha.astype(np.uint8)])
  return Image.fromarray(out,'RGBA')
sheet.unbg=unbg2
if __name__=='__main__':
  sheet.build(sys.argv[1],int(sys.argv[2]),sys.argv[3],int(sys.argv[4]))
