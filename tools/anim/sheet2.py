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
  # bezárt tiszta fehér foltok (ágak, karok közötti háttér): ha nagyobbak egy csillanásnál, azok is háttér
  pure=(mn>244)&(mx-mn<9);lb2,k2=nd.label(pure)
  if k2:
    sz=nd.sum(np.ones_like(lb2),lb2,range(1,k2+1));big=[];objs=nd.find_objects(lb2)
    for i in range(k2):
      if sz[i]<45:continue
      # csak akkor háttér, ha sötét körvonal veszi körül (fehér bundánál a folt körül világos szőr van)
      sl=objs[i];y0,y1=max(0,sl[0].start-4),sl[0].stop+4;x0,x1=max(0,sl[1].start-4),sl[1].stop+4
      m=lb2[y0:y1,x0:x1]==i+1;ring=nd.binary_dilation(m,iterations=3)&~nd.binary_dilation(m,iterations=1)
      if ring.any() and np.median(mn[y0:y1,x0:x1][ring])<150:big.append(i+1)
    if big:bgm|=np.isin(lb2,big)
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
