// Várvédők – toronyeffektek képekből (6 kockás, animált). A gyűrű alakúaknak a hátsó fele a torony MÖGÉ, az elülső fele ELÉ kerül,
// így a torony benne áll a jégben/lángban/méregben. A lávakő a torony tetejére, a hős aurája a földre (a tornyok alá) kerül.
// Képek: assets/fx/<név>_b.png (hátsó réteg) és <név>_f.png (elülső réteg). Fekete hátterű (fény) effektek: összeadó keverés.
(function(){
const META={"freeze":{"fw":200,"fh":187,"add":false,"cx":101.2,"cy":113.2,"w":97.9,"h":62.2},"colfreeze":{"fw":200,"fh":181,"add":false,"cx":99.7,"cy":93.6,"w":92.8,"h":43.9},"chill":{"fw":200,"fh":148,"add":true,"cx":100.3,"cy":76.9,"w":97.7,"h":50.9},"icebolt":{"fw":200,"fh":189,"add":false,"cx":96.9,"cy":113.7,"w":134.2,"h":93.2},"scorch":{"fw":200,"fh":172,"add":true,"cx":100.0,"cy":99.4,"w":84.1,"h":61.4},"venom":{"fw":200,"fh":189,"add":true,"cx":96.9,"cy":112.0,"w":108.1,"h":62.4},"venom2":{"fw":200,"fh":216,"add":true,"cx":98.5,"cy":134.8,"w":95.3,"h":70.8},"lava":{"fw":200,"fh":217,"add":false},"horn":{"fw":200,"fh":209,"add":true,"cx":100.0,"cy":154.4,"w":118.5,"h":47.4},"aura":{"fw":200,"fh":165,"add":true}};
const IMG={};
for(const n in META)for(const l of['b','f']){if(l==='b'&&!('cx' in META[n]))continue;const im=new Image();im.onload=()=>{im.ok=1};im.src=`assets/fx/${n}_${l}.png?b=1796765692`;IMG[n+'_'+l]=im}
// a hős-aura szürke változata (kijelölés nélkül): betöltéskor egyszer előállítva (a ctx.filter nem mindenhol működik)
{const src=IMG.aura_f,mk=()=>{try{const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const x=c.getContext('2d');x.drawImage(src,0,0);
 const d=x.getImageData(0,0,c.width,c.height),p=d.data;for(let i=0;i<p.length;i+=4){const v=Math.min(255,(p[i]*.3+p[i+1]*.59+p[i+2]*.11)*1.05+18);p[i]=p[i+1]=p[i+2]=v}x.putImageData(d,0,0);c.ok=1;IMG.aura_g=c}catch(e){}};
 if(src){const o=src.onload;src.onload=()=>{o&&o();mk()}}}
const ok=n=>!!(IMG[n+'_f']&&IMG[n+'_f'].ok&&(!('cx' in META[n])||(IMG[n+'_b']&&IMG[n+'_b'].ok)));
const FPS=110,ADD=false,RW=1.1,OP=.72; // RW: a gyűrű külső szélessége (torony-talpnyi, a toronymező arányában), OP: átlátszóság; // fény-effektek: normál keverés (világos talajon is telített marad)
function frame(now,seed){return Math.floor(now/FPS+seed)%6}
function blit(g,n,l,f,dx,dy,s,a){const m=META[n],im=IMG[n+'_'+l];if(!im||!im.ok||a<=0)return;g.save();if(m.add&&ADD)g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a);
 g.drawImage(im,f*m.fw,0,m.fw,m.fh,dx,dy,m.fw*s,m.fh*s);g.restore()}
// a gyűrű közepe a torony talpára kerül; a KÜLSŐ szélessége a torony körvonalához igazodik
function ring(g,n,l,t,now,a){const m=META[n],X=(t.x+.5)*T,Y=(t.y+.5)*T+T*.36,s=T*RW/m.fw,f=frame(now,t.x*1.7+t.y*2.3+n.length);blit(g,n,l,f,X-m.cx*s,Y-m.cy*s,s,a*OP)}
// a tornyon épp aktív effektek (név, átlátszóság) – a földközeliek elöl a listában
function list(t){const o=[];
 if(S.boostT>0)o.push(['horn',S.boostT*2]);
 if(t.chilled>0)o.push(['chill',1]);
 if(t.psn>0)o.push([(t.psnM||.65)<=.5?'venom2':'venom',t.psn*2]);
 if(t.scorch>0)o.push(['scorch',t.scorch*3]);
 if(t.icy>0)o.push(['icebolt',t.icy*3]);
 if(t.frz>0)o.push([t.frzK==='col'?'colfreeze':'freeze',t.frz*3]);
 return o.filter(e=>ok(e[0]))}
const _dt=drawTower;drawTower=function(t,now){const g=cx,L=S?list(t):[];
 for(const[n,a]of L)ring(g,n,'b',t,now,a);
 const r=_dt.apply(this,arguments);
 for(const[n,a]of L)ring(g,n,'f',t,now,a);
 // kitörés: a lávakő a torony tetejére esik
 if(t.lava>0&&ok('lava')){const m=META.lava,im=sprOf(t),sz=im?Math.min(T*1.08/(im.wf||.7),T*1.6):T*.9,X=(t.x+.5)*T,top=(t.y+.5)*T+T*.46-sz,
   w=T*.6,s=w/m.fw,p=Math.min(1,(3-t.lava)/.3),cy=top+sz*.28-(1-p)*T*2.2;blit(g,'lava','f',frame(now,t.x+t.y),X-w/2,cy-m.fh*s*.55,s,Math.min(1,t.lava*3)*.88)}
 return r};
// a hős aurája: mindig a hős lába alatt (kicsi kör); kijelölve (a hős gombja aktív) arany, egyébként szürke
function ground(now){const h=S&&S.hero;if(!h||h.dead||!ok('aura'))return;const sel=S.aim==='hero',l=sel||!(IMG.aura_g&&IMG.aura_g.ok)?'f':'g';
 const m=META.aura,w=T*1.25,s=w/m.fw,X=h.x*T,Y=h.y*T+T*.2;blit(cx,'aura',l,frame(now,0),X-w/2,Y-m.fh*s*.62,s,sel?.9:.55)}
window.TFX={ok,ground};
})();
