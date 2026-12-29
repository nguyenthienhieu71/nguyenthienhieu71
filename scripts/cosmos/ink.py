"""Redraw the two poses that work with their hands in the portfolio's ink style: grey suit, pale plates, black lines.
usage: python ink.py <folder with the original reach.webp and hammer.webp, from scripts/cosmos/sprites in commit fa28a08>   (needs pillow and numpy)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
PLATES={ # what stays pale on the dark suit, in picture pixels
 'reach':[('e',230,-6,394,182),('p',(98,225),(125,60),(148,28),(235,22),(238,125),(200,140),(160,160),(128,195)),('p',(272,206),(364,206),(364,274),(272,274)),
  ('p',(28,366),(50,348),(108,356),(118,440),(70,460),(28,440)),('p',(545,175),(605,140),(621,150),(621,215),(560,226),(525,205)),
  ('p',(448,206),(518,180),(550,228),(470,264),(444,256)),('p',(58,286),(76,250),(132,276),(110,342),(50,334)),('e',138,158,218,232),
  ('e',258,536,326,602),('e',92,546,172,612),('p',(0,672),(66,690),(66,752),(0,752)),('p',(168,672),(246,690),(248,752),(178,730))],
 'hammer':[('e',247,-6,411,182),('p',(409,30),(470,22),(514,60),(574,320),(548,360),(500,352),(488,190),(455,145),(410,125)),('p',(276,208),(368,208),(368,276),(276,276)),
  ('p',(150,340),(172,322),(222,336),(218,392),(175,394)),('p',(258,372),(296,340),(342,372),(322,398),(300,418),(268,418)),
  ('p',(332,290),(392,262),(424,312),(352,364),(318,336)),('e',404,150,482,226),('p',(222,300),(250,282),(284,304),(258,356),(226,340)),
  ('e',236,536,312,608),('e',428,546,506,618),('p',(188,700),(312,686),(312,760),(188,760)),('p',(504,694),(574,690),(574,775),(504,775))]}
HAMMER=[(0,375),(40,232),(125,255),(118,316),(168,340),(210,345),(262,374),(362,400),(350,432),(300,416),(215,378),(160,356),(105,340),(80,395)]
def blur(a,r):return np.asarray(Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)),float)/255
def shape(size,items,**k):
    m=Image.new('L',size);d=ImageDraw.Draw(m)
    for t,*v in items:(d.ellipse(v,**k) if t=='e' else d.polygon(v,**k) if 'fill' in k else d.line(v+[v[0]],joint='curve',**k))
    return np.asarray(m,float)/255
for name,plates in PLATES.items():
    im=Image.open(Path(sys.argv[1])/f'{name}.webp').convert('RGBA');pad=8
    big=Image.new('RGBA',im.size);big.paste(im);a=np.asarray(big,float)/255;rgb,al=a[...,:3],a[...,3]
    lum=(rgb*[.3,.55,.15]).sum(-1)*al+(1-al)*.8;sat=rgb.max(-1)-rgb.min(-1)
    if name=='reach':hand=blur(shape(im.size,[('p',(526,178),(600,140),(621,146),(621,218),(556,228),(530,210))],fill=255),3);lum=lum*(1+.75*hand*al)
    plate=shape(im.size,plates,fill=255);edge=np.clip(plate-np.asarray(Image.fromarray((plate*255).astype('uint8')).filter(ImageFilter.MinFilter(5)),float)/255,0,1)
    keep=shape(im.size,[('p',*HAMMER)],fill=255) if name=='hammer' else np.zeros_like(plate)
    glass=(shape(im.size,[('e',268,34,396,172)] if name=='reach' else [('e',244,34,374,172)],fill=255))
    # flat tones with a crisp step between them, like brushed ink
    base=np.clip((blur(lum,1.6)-.30)/.55,0,1);step=lambda e,w=.035:1/(1+np.exp(-(base-e)/w))
    tone=.16+.30*step(.28)+.26*step(.55)+.28*step(.80)
    cloth=tone[...,None]*np.array([.50,.52,.58]);pale=tone[...,None]*np.array([.95,.94,.92])
    c=cloth*(1-plate[...,None])+pale*plate[...,None]
    band=((sat>.33)&(glass<.5)&(keep<.5)&(lum>.12))[...,None]*blur(((sat>.33)*1.),1)[...,None]
    c=c*(1-band)+tone[...,None]*np.array([.78,.70,.60])*band                      # the stripes turn into plain straps
    metal=np.clip((rgb-.5)*1.35+.46,0,1);c=c*(1-keep[...,None])+metal*keep[...,None]
    c=c*(1-glass[...,None])+np.clip((rgb-.5)*1.15+.5,0,1)*glass[...,None]
    # the old picture had the black hole in the visor: wipe it, the scenes put in what he is really looking at
    H,W=lum.shape;yy,xx=np.mgrid[:H,:W];cx,hx=(336,(340,378)) if name=='reach' else (303,(262,300))
    hole=blur(((((xx-cx)/58.)**2+((yy-108)/46.)**2<1)&~((yy<82)&(xx>hx[0])&(xx<hx[1])&(lum>.45)&(sat<.25)))*1.,3)[...,None]*glass[...,None]
    dark=np.array([.045,.05,.075])+np.clip((150-yy)/110,0,1)[...,None]*np.array([.03,.045,.07]);c=c*(1-hole)+dark*hole
    line=np.clip((blur(lum,2.6)-blur(lum,.8))*11-.26,0,1)*(1-glass)             # creases and seams
    line=np.maximum(line,.85*blur(edge,.6)*(1-glass)*(1-keep));c*=(1-.92*line)[...,None]
    m=Image.fromarray((al*255).astype('uint8'));inner=np.asarray(m.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.GaussianBlur(.8)),float)/255
    c=c*inner[...,None]+np.array([.03,.03,.045])*(1-inner[...,None])               # and the heavy outline
    out=Image.fromarray((np.dstack([np.clip(c,0,1),al])*255).astype('uint8'),'RGBA');out.save(Path(__file__).parent/f'sprites/{name}.webp',quality=90,method=6)
