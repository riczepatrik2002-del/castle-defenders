import sys;sys.path.insert(0,'/home/claude/tools')
from boss_img import unbg,bbox
from PIL import Image
U='/mnt/user-data/uploads/';A='/home/claude/varvedok/assets/'
def main_blob(im):
    import numpy as np
    from scipy import ndimage
    a=np.array(im);m=a[...,3]>30;lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=6))
    if n>1:
        sz=ndimage.sum(m,lab,range(1,n+1));keep=1+int(sz.argmax());a[...,3]=np.where(lab==keep,a[...,3],0)
    return Image.fromarray(a)
def fit(im,dst,S=192,pad=4):
    im=main_blob(im)
    im=im.crop(bbox(im));im.thumbnail((S-2*pad,S-2*pad),Image.LANCZOS)
    c=Image.new('RGBA',(S,S),(0,0,0,0));c.paste(im,((S-im.width)//2,S-im.height-2),im);c.save(dst,optimize=True)
def quads(src,names):
    im=unbg(Image.open(U+src));W,H=im.size
    for i,n in enumerate(names):
        x,y=i%2,i//2;fit(im.crop((x*W//2,y*H//2,(x+1)*W//2,(y+1)*H//2)),A+'decor/'+n+'.png')
def halves(src,w):
    im=unbg(Image.open(U+src));W,H=im.size
    fit(im.crop((0,0,W//2,H)),A+f'scene/castle_{w}.png');fit(im.crop((W//2,0,W,H)),A+f'scene/cave_{w}.png')
def ground(src,w):
    Image.open(U+src).convert('RGB').resize((512,512),Image.LANCZOS).save(A+f'ground/{w}.jpg',quality=86)
quads('a3c4fe6d-image.png',['swamp_tree','swamp_mush','swamp_pond','swamp_reed'])
quads('c7bac5c5-image.png',['crystal_cluster','crystal_stalag','crystal_cart','crystal_shroom'])
quads('8f67dd22-image.png',['volcano_tree','volcano_spikes','volcano_pool','volcano_rock'])
halves('b721b61c-image.png','swamp');halves('aa39bc3f-image.png','crystal');halves('322f9528-image.png','volcano')
ground('04c7b4a1-image.png','swamp');ground('199abcce-image.png','crystal');ground('11e2796f-image.png','volcano')
print('ok')
