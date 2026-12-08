# Fehér hátterű ChatGPT-képekből álló kép (192x192) és járás-sor (6 kocka) a játékhoz.
import sys,numpy as np
from PIL import Image
from scipy import ndimage
def unbg(im):
    a=np.array(im.convert('RGBA')).astype(int);rgb=a[...,:3]
    wh=(rgb.min(2)>222)&(rgb.max(2)-rgb.min(2)<22)
    lab,n=ndimage.label(wh);h,w=wh.shape
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    sizes=ndimage.sum(wh,lab,range(1,n+1))
    kill=np.isin(lab,[i for i in range(1,n+1) if i in border or sizes[i-1]>120])
    al=np.where(kill,0,a[...,3])
    # fehér szegély lecsípése (2 kör)
    for _ in range(2):
        edge=ndimage.binary_dilation(al==0)&(al>0)&(rgb.min(2)>190)
        al=np.where(edge,0,al)
    # puha szél
    edge=ndimage.binary_dilation(al==0)&(al>0);al=np.where(edge,(al*.55).astype(int),al)
    a[...,3]=al;return Image.fromarray(a.astype('uint8'))
def bbox(im,th=40):
    al=np.array(im)[...,3];ys,xs=np.where(al>th);return xs.min(),ys.min(),xs.max()+1,ys.max()+1
def static(src,dst):
    im=unbg(Image.open(src));im=im.crop(bbox(im));im.thumbnail((184,184),Image.LANCZOS)
    c=Image.new('RGBA',(192,192),(0,0,0,0));c.paste(im,((192-im.width)//2,192-im.height-2),im);c.save(dst,optimize=True)
def sheet(src,dst,H=150,n=6,fly=False,keep=False):
    im=unbg(Image.open(src));W=im.width;cw=W/n;fr=[]
    if keep:
        al=__import__('numpy').array(im)[...,3];ys=__import__('numpy').where(al.max(1)>40)[0];y0,y1=ys.min(),ys.max()+1
    for i in range(n):
        c=im.crop((round(i*cw),0,round((i+1)*cw),im.height));b=bbox(c)
        if keep:b=(b[0],y0,b[2],y1)
        fr.append(c.crop(b))
    mh=max(f.height for f in fr);s=H/mh;fr=[f.resize((max(1,round(f.width*s)),max(1,round(f.height*s))),Image.LANCZOS) for f in fr]
    fw=max(f.width for f in fr)+6;fh=H+4;out=Image.new('RGBA',(fw*n,fh),(0,0,0,0))
    for i,f in enumerate(fr):out.paste(f,(i*fw+(fw-f.width)//2,(fh-f.height)//2 if fly else fh-f.height-2),f)
    out.save(dst,optimize=True);print(dst,[fw,fh,H])
if __name__=='__main__':
    if sys.argv[1]=='static':static(sys.argv[2],sys.argv[3])
    elif sys.argv[1]=='first':
        im=unbg(Image.open(sys.argv[2]));c=im.crop((0,0,im.width//6,im.height));c=c.crop(bbox(c));c.thumbnail((184,184),Image.LANCZOS)
        o=Image.new('RGBA',(192,192),(0,0,0,0));o.paste(c,((192-c.width)//2,192-c.height-2),c);o.save(sys.argv[3],optimize=True)
    else:sheet(sys.argv[2],sys.argv[3],fly=sys.argv[1]=='fly',keep=sys.argv[1]=='keep')
