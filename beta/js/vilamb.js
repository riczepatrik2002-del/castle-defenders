// Élő falu: vízesés, lobogó várzászlók, füstölgő kémények, kovácsszikra, lámpások és fáklyák, madarak, felhőárnyékok, csillogó tó,
// napszakok a valódi idő szerint (reggel, nappal, alkonyat, éjszaka: csillagok, szentjánosbogarak, erősebb fények).
(function(){
 // helyek a háttérképen (941×2613), a szélesség és a magasság %-ában
 const TORCH=[[41.6,6.0],[58.3,6.0]];
 const LAMP=[[7,15.3],[92.5,15.3],[16,24.4],[83,24.4],[15,64.3],[81,63.8],[13,76.3],[86,78.3]];
 const FLAG=[[36.3,.55,41.8,1.95],[64.3,.55,70.2,1.95]];          // várzászlók (oszloponként hullámzanak)
 const BANNER=[[28.2,6.2,33.4,9.3],[66.6,6.2,71.8,9.3]];          // oszlopos lobogók (soronként lengenek)
 const FALL=[81.8,4.7,91.4,8.5];                                   // vízesés
 const POND=[[19,93.6,49,97.2],[63,90.8,80,93.4]];
 // kémények és kohó az épületképeken (a kép szélességének/magasságának hányadában), fokozatonként
 const SMOKE={forge:{1:[.68,.1],2:[.73,.1]},tavern:{1:[.75,.1],2:[.8,.3]},pub:{1:[.7,.2],2:[.7,.2]}};
 const FORGE={1:[.45,.56],2:[.4,.62]};
 let cv=null,g=null,cw=null,gw=null,tint=null,bgc=null,gb=null,bgk='',raf=0,last=0,W=0,H=0,bg=null;const OFF={};
 let smoke=[],sparks=[],flock=null,flT=4,motes=[],sparkT=0;
 const clouds=[0,1].map(i=>({x:Math.random(),y:.2+i*.4,r:.35+Math.random()*.15}));
 const stars=Array.from({length:40},()=>({x:Math.random(),y:Math.random()*.045,p:Math.random()*6,s:.5+Math.random()}));
 // napszak: 0 éjszaka … 1 nappal, plusz alkonyat/hajnal szín
 function daylight(){const d=new Date(),h=d.getHours()+d.getMinutes()/60;
  if(window.VIL_HOUR!==undefined)return dl(window.VIL_HOUR);return dl(h)}
 function dl(h){if(h>=7&&h<18)return{day:1,dusk:0};if(h>=18&&h<20)return{day:1-(h-18)/2,dusk:Math.sin((h-18)/2*Math.PI)};if(h>=5&&h<7)return{day:(h-5)/2,dusk:Math.sin((h-5)/2*Math.PI)*.8};return{day:0,dusk:0}}
 const glow=(x,y,r,col,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)};
 const P=(px,py)=>[px/100*W,py/100*H];
 function ensure(){const host=document.getElementById('vilin');if(!host)return false;
  // a rétegek a falu újrarajzolásakor megmaradnak, csak visszakerülnek a helyükre (nem kell mindent újra felépíteni)
  if(cv&&!host.contains(cv)){const b0=host.querySelector('.vbg');b0.after(bgc);bgc.after(tint);tint.after(cw);host.appendChild(cv);tint.dataset.c=''}
  if(!cv){bgc=document.createElement('canvas');bgc.id='vilbg';bgc.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';gb=bgc.getContext('2d');cv=document.createElement('canvas');cv.id='vilfx';cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:6';g=cv.getContext('2d');
   tint=document.createElement('div');tint.id='viltint';tint.style.cssText='position:absolute;inset:0;pointer-events:none;mix-blend-mode:multiply';
   cw=document.createElement('canvas');cw.id='vilwalk';cw.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';gw=cw.getContext('2d');
   const bgi=host.querySelector('.vbg');if(bgi){bgi.after(bgc);bgc.after(tint);tint.after(cw)}else{host.prepend(cw);host.prepend(tint)}host.appendChild(cv)}
  bg=host.querySelector('.vbg');const r=host.getBoundingClientRect(),lv=GFX.lv(),dpr=Math.min(lv?2:1,window.devicePixelRatio||1);BAKE=lv<2;tint.style.display=BAKE?'none':'';bgc.style.display=BAKE?'':'none';bg.style.visibility=BAKE?'hidden':'';
  if(Math.round(r.width*dpr)!==cv.width||Math.round(r.height*dpr)!==cv.height){cv.width=cw.width=Math.round(r.width*dpr);cv.height=cw.height=Math.round(r.height*dpr)}
  W=r.width;H=r.height;g.setTransform(dpr,0,0,dpr,0,0);gw.setTransform(dpr,0,0,dpr,0,0);return W>0}
 // egy épület képének téglalapja a #vilin-en belül
 function bldBox(k){const b=document.querySelector(`#vilin .vb[data-k="${k}"] img`);if(!b||!b.complete)return null;const h=document.getElementById('vilin').getBoundingClientRect(),r=b.getBoundingClientRect();return{x:r.left-h.left,y:r.top-h.top,w:r.width,h:r.height,st:+((b.src.match(/(\d)\.webp/)||[])[1]||0)}}

 // ---- sétáló falusiak: az utak hálózatán járnak, a csomópontokban irányt választanak, néha megállnak ----
 const NODES={A:[50,10.6],B:[50,25.5],C:[50,38.2],D:[50.5,60],E:[48.8,77],F:[50,95.5],L1:[1,28.4],R1:[99,29],L2:[21.5,38.5],R2:[78.5,38.5]}; /* a végpontok nem a lámpaoszlopokon állnak */
 const EDGES=[['A','B',[[48.5,14],[51.5,20]]],['B','C',[[45.5,27.2],[40.5,29.8],[38.6,32.4],[39,35],[43.5,37.4]]] /* a kút bal oldalán kerül */,['C','D',[[49,44],[48.5,48],[49.8,54]]],['D','E',[[49.5,64],[47.6,69],[47.5,72.5]]],['E','F',[[48,81.5],[45.2,85.5],[47.5,89.5],[50,92]]],
  ['B','L1',[[30,25.6],[15,25.9],[8,26.8]]],['B','R1',[[70,25.6],[85,25.9],[90.5,27.4]]],['C','L2',[[33,38.4]]],['C','R2',[[67,38.4]]]];
 const ADJ={};for(const [a,b,via] of EDGES){(ADJ[a]=ADJ[a]||[]).push({to:b,pts:[NODES[a],...via,NODES[b]]});(ADJ[b]=ADJ[b]||[]).push({to:a,pts:[NODES[b],...via.slice().reverse(),NODES[a]]})}
 // figuratípusok: lap, kockaméret, járókockák, álló és különleges kocka, magasság (a falu szélességének hányada), sebesség, animációs tempó
 const KINDS={
  guard:{st:1.0,src:'assets/units/ss_soldier.png?b=1797975305',fw:228,fh:175,fig:152,walk:[1,2,3,4],idle:0,sp:6,fps:7,h:.07},
  farmer:{st:1.1,src:'assets/village/vl_farmer.webp?b=1797975305',fw:120,fh:132,fig:130,walk:[1,2,3,4,5,6],idle:0,spec:7,sp:6,fps:9,h:.066},
  woman:{st:1.0,src:'assets/village/vl_woman.webp?b=1797975305',fw:97,fh:134,fig:130,walk:[1,2,3,4,5,6],idle:0,spec:7,sp:5.6,fps:9,h:.064},
  child:{st:1.35,src:'assets/village/vl_child.webp?b=1797975305',fw:137,fh:128,fig:120,walk:[1,2,3,4,5,6],idle:0,spec:7,sp:9,fps:13,h:.05},
  oldman:{st:0.75,src:'assets/village/vl_oldman.webp?b=1797975305',fw:108,fh:133,fig:130,walk:[1,2,3,4,5,6],idle:0,spec:7,sp:3.5,fps:6,h:.064},
  dog:{st:1.7,src:'assets/village/vl_dog.webp?b=1797975305',fw:131,fh:103,fig:100,walk:[1,2,3,4,5,6],idle:0,spec:7,sp:10,fps:12,h:.036},
  hen:{st:0.55,src:'assets/village/vl_hen.webp?b=1797975305',fw:108,fh:92,fig:90,walk:[1,2,3,4],idle:0,peck:[5,6,6,5],sp:1.8,fps:8,h:.028}};
 window.VIL_KINDS=KINDS;
 const IMG={},TINT={};
 // a kutya három színben: a barna szőr képpontjait átszínezzük
 function recolor(im,v){const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const q=c.getContext('2d');q.drawImage(im,0,0);if(!v)return c;
  let d;try{d=q.getImageData(0,0,c.width,c.height)}catch(e){return c}const a=d.data;
  for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2];if(a[i+3]<10||!(r>g&&g>b&&r-b>45))continue;const l=(r*.3+g*.59+b*.11)/255;
   if(v===1){a[i]=a[i+1]=Math.min(255,l*95);a[i+2]=Math.min(255,l*105)}else{a[i]=Math.min(255,l*330);a[i+1]=Math.min(255,l*250);a[i+2]=Math.min(255,l*120)}}
  q.putImageData(d,0,0);return c}
 const sheet=(k,v)=>{const key=k.src+'|'+(v||0);let e=IMG[key];if(!e){e=IMG[key]={};const im=new Image();im.onload=()=>{e.c=recolor(im,v)};im.src=k.src}return e.c||null};
 const tinted=(k,v,col)=>{const sh=sheet(k,v);if(!sh)return null;const key=k.src+'|'+(v||0);let c=TINT[key];if(!c){c=TINT[key]=document.createElement('canvas');c.width=sh.width;c.height=sh.height;c.col=''}
  if(c.col!==col){const q=c.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,c.width,c.height);q.drawImage(sh,0,0);q.globalCompositeOperation='multiply';q.fillStyle=col;q.fillRect(0,0,c.width,c.height);q.globalCompositeOperation='destination-in';q.drawImage(sh,0,0);c.col=col}return c};
 // tyúkudvarok (szabadon kapirgálnak benne)
 const YARD=[[9,58.6,31,62.4],[64,58.4,88,62]];
 let walkers=[];
 const rnd=(a,b)=>a+Math.random()*(b-a);
 function spawn(id){const k=KINDS[id],w={id,k,v:id==='dog'?Math.floor(Math.random()*3):0,sp:rnd(.85,1.15),an:Math.random()*10,wait:rnd(0,2),dir:Math.random()<.5?-1:1};
  if(id==='hen'){const y=YARD[walkers.filter(o=>o.id==='hen').length%YARD.length];w.yard=y;w.x=rnd(y[0],y[2]);w.y=rnd(y[1],y[3]);w.tx=w.x;w.ty=w.y}
  else{const keys=Object.keys(ADJ),n=keys[Math.floor(Math.random()*keys.length)];w.from=n;w.e=ADJ[n][Math.floor(Math.random()*ADJ[n].length)];w.seg=0;w.u=Math.random()}
  walkers.push(w)}
 function stepWalker(w,dt){const k=w.k;if(w.wait>0){w.wait-=dt;w.an+=dt*k.fps*.5;return}
  if(w.yard){const dx=(w.tx-w.x)*W/100,dy=(w.ty-w.y)*H/100,L=Math.hypot(dx,dy);if(L<1){w.wait=rnd(1,3.5);w.peck=Math.random()<.7;const y=w.yard;w.tx=Math.max(y[0],Math.min(y[2],w.x+rnd(-6,6)));w.ty=Math.max(y[1],Math.min(y[3],w.y+rnd(-1.5,1.5)));return}
   const v=k.sp*w.sp*W*.01*dt,m=Math.min(v,L);w.x+=dx/L*m*100/W;w.y+=dy/L*m*100/H;w.dir=dx<0?-1:1;w.peck=false;w.an+=m/(W*k.h*1.2*k.st)*k.walk.length;return}
  const P0=w.e.pts[w.seg],P1=w.e.pts[w.seg+1],dx=(P1[0]-P0[0])*W/100,dy=(P1[1]-P0[1])*H/100,L=Math.hypot(dx,dy)||1;
  const mv=dt*k.sp*w.sp*W*.01;w.u+=mv/L;w.an+=mv/(W*k.h*1.2*k.st)*k.walk.length; /* a lépések a megtett utat követik */ if(Math.abs(dx)>.5)w.dir=dx<0?-1:1;
  if(w.u>=1){w.u=0;w.seg++;if(w.seg>=w.e.pts.length-1){const at=w.e.to,opts=ADJ[at],back=w.from;let nx=opts.filter(o=>o.to!==back);if(!nx.length)nx=opts;w.from=at;w.e=nx[Math.floor(Math.random()*nx.length)];w.seg=0;
   if(Math.random()<.35){w.wait=rnd(1,3.5);w.spec=k.spec!==undefined&&Math.random()<.5}}}}
 function frameOf(w,t){const k=w.k;if(w.wait>0){if(w.peck&&k.peck)return k.peck[Math.floor(w.an)%k.peck.length];if(w.spec&&k.spec!==undefined&&w.wait>.5)return k.spec;return k.idle}return k.walk[Math.floor(w.an)%k.walk.length]}
 function drawWalkers(t,tcol){walkers.sort((a,b)=>pos(a)[1]-pos(b)[1]);const hb=document.getElementById('vilin').getBoundingClientRect(),boxes=[...document.querySelectorAll('#vilin .vb img')].map(im=>{const r=im.getBoundingClientRect();return{x0:r.left-hb.left,x1:r.right-hb.left,y0:r.top-hb.top,y1:r.bottom-hb.top}});
  for(const w of walkers){const k=w.k,c=tinted(k,w.v,tcol);if(!c)continue;const[x,y]=pos(w),hh=W*k.h*1.2,sc=hh/k.fig,fw=k.fw*sc,fh=k.fh*sc,fr=frameOf(w,t),flip=w.dir<0;
   // ha egy épület mögött jár, az épületek alatti rétegre kerül, különben fölé
   const behind=boxes.some(b=>x>b.x0+fw*.2&&x<b.x1-fw*.2&&y<b.y1-H*.006&&y>b.y0+fh*.3),q=behind?gw:g;
   q.fillStyle='rgba(0,0,0,.22)';q.beginPath();q.ellipse(x,y,fw*.2,fw*.06,0,0,7);q.fill();
   q.save();q.translate(x,y);if(flip)q.scale(-1,1);q.drawImage(c,fr*k.fw,0,k.fw,k.fh,-fw/2,-fh*.97,fw,fh);q.restore()}}
 function pos(w){if(w.yard)return[w.x/100*W,w.y/100*H];const P0=w.e.pts[w.seg],P1=w.e.pts[w.seg+1];return[(P0[0]+(P1[0]-P0[0])*w.u)/100*W,(P0[1]+(P1[1]-P0[1])*w.u)/100*H]}
 // a háttér a napszak színével együtt egyetlen kész képpé áll össze: nem darabokban jelenik meg, és nem kell képenként keverni
 function bake(tcol){if(!BAKE||!bg||!bg.complete||!bg.naturalWidth)return;const w=Math.min(bg.naturalWidth,Math.round(W*Math.min(GFX.lv()?2:1.5,window.devicePixelRatio||1))),h=Math.round(w*bg.naturalHeight/bg.naturalWidth),k=w+tcol;if(k===bgk&&bgc.width===w)return;bgk=k;bgc.width=w;bgc.height=h;gb.imageSmoothingQuality='high';gb.drawImage(bg,0,0,w,h);if(tcol!=='rgb(255,255,255)'){gb.globalCompositeOperation='multiply';gb.fillStyle=tcol;gb.fillRect(0,0,w,h);gb.globalCompositeOperation='source-over'}}
 let BAKE=false;
 function frame(now){raf=0;if(screen!=='vil'||document.hidden){return}raf=requestAnimationFrame(frame);if(last&&now-last<30&&!GFX.lv())return;if(!ensure())return;
  const dt=Math.min(.05,(now-(last||now))/1000);last=now;const t=now/1000,D=daylight(),night=1-D.day;
  // napszak színezés (szorzó réteg)
  const nn=night**1.4,tr=Math.round(255-nn*165),tg=Math.round(255-nn*145-D.dusk*45),tb=Math.round(255-nn*65-D.dusk*95),tcol=`rgb(${tr},${tg},${tb})`;
  if(tint.dataset.c!==tcol){tint.dataset.c=tcol;tint.style.background=tcol;const f=`brightness(${(1-nn*.5).toFixed(3)}) saturate(${(1-nn*.25).toFixed(3)}) sepia(${(D.dusk*.3).toFixed(3)})`;document.querySelectorAll('#vilin .vb img').forEach(i=>i.style.filter=(nn||D.dusk?f:'')+(GFX.lv()?' drop-shadow(0 6px 6px #0008)':'')||'none')}
  bake(tcol);g.clearRect(0,0,W,H);
  // lobogó várzászlók és oszlopos lobogók: a háttérkép kis darabjait rajzoljuk vissza eltolva
  if(bg&&bg.complete&&bg.naturalWidth){const kx=bg.naturalWidth/W,ky=bg.naturalHeight/H;
   // a háttér darabját előbb egy kis vászonra másoljuk és a napszak színével szorozzuk, onnan rajzoljuk hullámoztatva
   const crop=(a,b,c,d,i)=>{const[x0,y0]=P(a,b),[x1,y1]=P(c,d),w=x1-x0,h=y1-y0,sw=Math.max(1,Math.round(w*kx)),sh=Math.max(1,Math.round(h*ky));let o=OFF[i];if(!o||o.width!==sw||o.height!==sh){o=OFF[i]=document.createElement('canvas');o.width=sw;o.height=sh;o.c=''}
    if(o.c!==tcol){const q=o.getContext('2d');q.globalCompositeOperation='source-over';q.drawImage(bg,x0*kx,y0*ky,sw,sh,0,0,sw,sh);q.globalCompositeOperation='multiply';q.fillStyle=tcol;q.fillRect(0,0,sw,sh);o.c=tcol}return{o,x0,y0,w,h,sw,sh}};
   FLAG.forEach(([a,b,c,d],i)=>{const{o,x0,y0,w,h,sw,sh}=crop(a,b,c,d,'f'+i);for(let x=0;x<w;x++){const u=x/w,dy=Math.sin(t*6.5-u*5+a)*u*h*.09;g.drawImage(o,x/w*sw,0,Math.max(1,sw/w),sh,x0+x,y0+dy,1.2,h)}});
   BANNER.forEach(([a,b,c,d],i)=>{const{o,x0,y0,w,h,sw,sh}=crop(a,b,c,d,'b'+i);for(let y=0;y<h;y++){const u=y/h,dx=Math.sin(t*2.2-u*3+a)*u*w*.035;g.drawImage(o,0,y/h*sh,sw,Math.max(1,sh/h),x0+dx,y0+y,w,1.2)}})}
  // felhőárnyékok (nappal)
  if(D.day>.3)for(const c of clouds){c.x+=dt*.012;if(c.x-c.r>1.3){c.x=-c.r;c.y=Math.random()}const x=c.x*W,y=c.y*H,r=c.r*W*1.4,gr=g.createRadialGradient(x,y,r*.2,x,y,r);gr.addColorStop(0,`rgba(10,30,20,${.12*D.day})`);gr.addColorStop(1,'rgba(10,30,20,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r*1.2,r*.7,.3,0,7);g.fill()}
  // vízesés: lefelé futó fénycsíkok és pára a lábánál
  {const[x0,y0]=P(FALL[0],FALL[1]),[x1,y1]=P(FALL[2],FALL[3]),w=x1-x0,h=y1-y0;g.save();g.beginPath();g.moveTo(x0+w*.28,y0);g.lineTo(x0+w*.62,y0);g.lineTo(x1,y1);g.lineTo(x0,y1);g.closePath();g.clip();
   g.strokeStyle='rgba(255,255,255,.55)';g.lineCap='round';for(let i=0;i<16;i++){const u=(i*.618)%1,x=x0+w*(.3+u*.5)+(u-.5)*w*.4*((t*0+1)),ph=((t*1.6+i*.37)%1),y=y0+ph*h*1.2-h*.1;g.lineWidth=1+(i%3)*.6;g.beginPath();g.moveTo(x+(y-y0)/h*w*(u-.5)*.5,y);g.lineTo(x+(y-y0+h*.12)/h*w*(u-.5)*.5,y+h*.12);g.stroke()}g.restore();
   for(let i=0;i<5;i++){const ph=(t*.5+i*.2)%1,x=x0+w*(.15+i*.18),y=y1+H*.002;glow(x,y-ph*H*.006,W*(.025+ph*.03),'240,250,255',.35*(1-ph))}}
  // tavacska: csillogás és fodrok
  for(const [a,b,c,d] of POND){const[x0,y0]=P(a,b),[x1,y1]=P(c,d);for(let i=0;i<4;i++){const ph=(t*.35+i*.27+a*.1)%1,x=x0+(x1-x0)*((i*.37+a*.013)%1),y=y0+(y1-y0)*((i*.61)%1),r=W*(.01+ph*.03);g.strokeStyle=`rgba(230,250,255,${.5*(1-ph)})`;g.lineWidth=1;g.beginPath();g.ellipse(x,y,r,r*.45,0,0,7);g.stroke()}
   const p=Math.max(0,Math.sin(t*2.3+a))**10;if(p>.05){g.globalCompositeOperation='lighter';glow(x0+(x1-x0)*.4,y0+(y1-y0)*.5,W*.025*p+1,'255,255,255',p*.7);g.globalCompositeOperation='source-over'}}
  // falusiak (éjjel kevesebben)
  gw.clearRect(0,0,W,H);{const want=night>.6?['guard','guard','dog']:['guard','farmer','woman','child','oldman','dog','hen','hen','hen'],key=want.join();
   if(walkers.key!==key){walkers=walkers.filter(w=>want.includes(w.id));const have={};for(const w of walkers)have[w.id]=(have[w.id]||0)+1;const need={};for(const id of want)need[id]=(need[id]||0)+1;
    for(const id in need){while((have[id]||0)>need[id]){walkers.splice(walkers.findIndex(w=>w.id===id),1);have[id]--}while((have[id]||0)<need[id]){spawn(id);have[id]=(have[id]||0)+1}}walkers.key=key}
   for(const w of walkers)stepWalker(w,dt);drawWalkers(t,tcol)}
  // füst a kéményekből
  for(const k in SMOKE){const b=bldBox(k);if(!b||!b.st||!SMOKE[k][b.st])continue;const[fx,fy]=SMOKE[k][b.st];if(Math.random()<dt*3.5)smoke.push({x:b.x+b.w*fx,y:b.y+b.h*fy,t:0,l:3+Math.random()*1.5,vx:4+Math.random()*4,r:b.w*.03})}
  for(const s of smoke){s.t+=dt;s.x+=s.vx*dt;s.y-=14*dt;const k=s.t/s.l,r=s.r*(1+k*2.5);g.fillStyle=`rgba(225,225,230,${.4*(1-k)})`;g.beginPath();g.arc(s.x,s.y,r,0,7);g.fill()}smoke=smoke.filter(s=>s.t<s.l);
  // kovácsszikra a kohóból
  {const b=bldBox('forge');if(b&&b.st&&FORGE[b.st]){sparkT-=dt;const[fx,fy]=FORGE[b.st],ox=b.x+b.w*fx,oy=b.y+b.h*fy;glow(ox,oy,b.w*(.16+.03*Math.sin(t*11)),'255,150,50',.25+.1*Math.sin(t*7));
   if(sparkT<=0){sparkT=.9+Math.random()*1.4;for(let i=0;i<9;i++){const a=-Math.PI/2+(Math.random()-.5)*2.2,v=30+Math.random()*50;sparks.push({x:ox,y:oy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,l:.5+Math.random()*.5})}}}}
  g.globalCompositeOperation='lighter';for(const s of sparks){s.t+=dt;s.vy+=90*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const k=s.t/s.l;g.fillStyle=`rgba(255,${200-k*100|0},90,${1-k})`;g.fillRect(s.x-1,s.y-1,2,2)}g.globalCompositeOperation='source-over';sparks=sparks.filter(s=>s.t<s.l);
  // fáklyák és lámpások (éjjel erősebben, fénytócsával)
  g.globalCompositeOperation='lighter';
  for(const [a,b] of TORCH){const[x,y]=P(a,b),fl=.6+.25*Math.sin(t*13+a)+.15*Math.sin(t*29+b);glow(x,y,W*(.05+.04*night)*(.9+.1*fl),'255,170,70',(.35+.35*night)*fl)}
  for(const [a,b] of LAMP){const[x,y]=P(a,b),fl=.8+.12*Math.sin(t*9+a)+.08*Math.sin(t*23+b);glow(x,y,W*(.035+.05*night),'255,200,110',(.18+.5*night)*fl);if(night>.2)glow(x,y+H*.012,W*.09,'255,190,100',.18*night)}
  g.globalCompositeOperation='source-over';
  // csillagok az égen (éjjel)
  if(night>.3)for(const s of stars){const a=(night-.3)*(.5+.5*Math.sin(t*2+s.p));g.fillStyle=`rgba(255,255,240,${a})`;g.fillRect(s.x*W,s.y*H,s.s*1.4,s.s*1.4)}
  // szentjánosbogarak (este, éjjel) és pillangók (nappal)
  const nm=night>.4?22:6;while(motes.length<nm)motes.push({x:Math.random(),y:.1+Math.random()*.88,t:0,l:4+Math.random()*4,p:Math.random()*6,c:['#fff3a0','#ffd0f0','#cfe8ff','#ffffff'][Math.floor(Math.random()*4)]});if(motes.length>nm)motes.length=nm;
  for(const m of motes){m.t+=dt;const x=(m.x+Math.sin(m.t*.4+m.p)*.03)*W,y=(m.y+Math.cos(m.t*.33+m.p)*.012)*H,k=Math.sin(Math.PI*m.t/m.l);
   if(night>.4){g.globalCompositeOperation='lighter';glow(x,y,W*.012,'215,255,120',k*(.5+.5*Math.sin(t*3+m.p)));g.globalCompositeOperation='source-over'}
   else{const f=Math.abs(Math.sin(t*14+m.p))*W*.008+W*.002;g.fillStyle=m.c;g.globalAlpha=k*.9;g.beginPath();g.ellipse(x-f*.6,y,f,W*.004,0,0,7);g.ellipse(x+f*.6,y,f,W*.004,0,0,7);g.fill();g.globalAlpha=1}}
  motes=motes.filter(m=>m.t<m.l);
  // madárcsapat a vár fölött (nappal)
  flT-=dt;if(!flock&&flT<=0&&D.day>.5){flT=14+Math.random()*12;flock={x:-.1,y:.01+Math.random()*.04,n:5+Math.floor(Math.random()*3)}}
  if(flock){flock.x+=dt*.07;if(flock.x>1.2)flock=null;else for(let i=0;i<flock.n;i++){const o=i===0?0:Math.ceil(i/2)*(i%2?1:-1),x=(flock.x-Math.abs(o)*.025)*W,y=(flock.y+o*.004)*H,w=Math.sin(t*11+i)*W*.008;g.strokeStyle='rgba(40,30,25,.85)';g.lineWidth=1.4;g.beginPath();g.moveTo(x-W*.014,y-w);g.quadraticCurveTo(x-W*.005,y-w*.3,x,y);g.quadraticCurveTo(x+W*.005,y-w*.3,x+W*.014,y-w);g.stroke()}}}
 function start(){if(!raf){last=0;raf=requestAnimationFrame(frame)}}
 const _rv=window.renderVillage;window.renderVillage=function(){const r=_rv.apply(this,arguments);if(cv)ensure();if(tint)tint.dataset.c='';start();return r};
 const _ov=window.openVillage;window.openVillage=function(){const r=_ov.apply(this,arguments);start();return r};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&screen==='vil')start()});
})();
