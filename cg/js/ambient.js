// Élő pálya: ringó növények, széllökések, felhőárnyékok, napsugarak, madárcsapatok, lobogó zászlók, biomonkénti részecskék
// (levelek, por, köd, szentjánosbogarak, parázs, homok, csillogás) és élő díszek (tavacska, lávató, lámpa, kristály).
(function(){
 // biomonkénti beállítások
 const CFG={
  forest:{sway:1,clouds:'10,30,20',ca:.14,rays:'255,244,200',ra:1,leaves:['#7fb83a','#a5c94a','#d9b84a','#5e9a34'],dust:'196,164,112',fog:'225,232,226',birds:'45,35,30',motes:null},
  desert:{sway:.6,clouds:'60,30,10',ca:.1,rays:'255,226,160',ra:1.3,leaves:null,dust:'214,176,112',fog:'230,205,160',birds:'60,40,25',motes:{c:'240,215,160',n:18,up:-.05,dr:.9,sz:.035,glow:0},tumble:1},
  snow:{sway:.55,clouds:'40,60,90',ca:.1,rays:'225,240,255',ra:.8,leaves:null,dust:'240,246,252',fog:'235,242,250',birds:'40,45,55',motes:null},
  swamp:{sway:.8,clouds:'10,30,20',ca:.12,rays:'220,255,200',ra:.6,leaves:['#6e8f3a','#8aa24a','#5b7a33'],dust:null,fog:'200,225,205',birds:'30,30,25',motes:{c:'215,255,120',n:14,up:0,dr:.25,sz:.045,glow:1,blink:1},mist:'205,230,210'},
  crystal:{sway:.3,clouds:null,rays:null,leaves:null,dust:'170,160,190',fog:'190,210,255',birds:null,motes:{c:'150,240,255',n:22,up:-.06,dr:.15,sz:.03,glow:1,blink:1}},
  volcano:{sway:.35,clouds:'30,10,5',ca:.16,rays:'255,170,110',ra:.7,leaves:null,dust:'120,95,85',fog:'150,140,135',birds:null,motes:{c:'255,150,60',n:26,up:-.55,dr:.3,sz:.035,glow:1}},
  grave:{sway:.5,clouds:'20,10,30',ca:.16,rays:null,leaves:['#8a6a3a','#6e5a3a','#9a7b45'],dust:'150,140,130',fog:'210,215,230',birds:'25,22,28',motes:{c:'170,230,255',n:8,up:-.05,dr:.35,sz:.05,glow:1,blink:1},mist:'200,205,225'},
  mirror:{sway:.4,clouds:'30,10,40',ca:.12,rays:'230,200,255',ra:.6,leaves:null,dust:'170,150,180',fog:'215,200,235',birds:'35,25,40',motes:{c:'255,235,255',n:16,up:-.04,dr:.2,sz:.028,glow:1,blink:1}},
  void:{sway:.4,clouds:null,rays:'200,170,255',ra:.7,leaves:null,dust:'170,140,210',fog:'200,180,245',birds:null,motes:{c:'200,170,255',n:28,up:-.18,dr:.2,sz:.03,glow:1,blink:1}}};
 const AMB=window.AMB={T:[],on:lv=>GFX.lv()>0&&!!lv&&!!CFG[lv.world]&&!lv.cursed};
 const cf=()=>CFG[LV.world]||CFG.forest;
 // melyik dísz ring (növények); a többi mozdulatlan, néhány saját életet kap
 const FLEX={forest_tree:1,forest_bush:1.4,desert_palm:1.1,desert_cactus:.15,snow_pine:.7,snow_bush:1.2,swamp_tree:.9,swamp_reed:1.8,grave_tree:.5,void_tree:.6,volcano_tree:.35,crystal_shroom:.35};
 const nm=im=>{const m=/decor\/([a-z_]+)\./.exec(im.src||'');return m?m[1]:''};
 let dust=[],fog=[],leaves=[],motes=[],mist=[],tumb=null,dT=0,fT=0,lT=0,flock=null,flT=6,tuT=8;
 const clouds=[0,1,2].map(i=>({x:Math.random()*9,y:i*5+Math.random()*3,r:2.6+Math.random()*1.6}));
 // szél: lassú alaphullám + időnként balról jobbra végigsöprő széllökés
 const wind=(x,now)=>{const t=now/1000;return Math.sin(t*1.3+x*.45)*.55+Math.sin(t*.37)*.35+Math.max(0,Math.sin(t*.21-x*.25))**6*1.6};
 // előre megrajzolt lágy foltok, sugár és a képernyőre méretezett díszek: képkockánként nem készül színátmenet és nem kell nagy képet kicsinyíteni
 const SP={},soft=(col,r0)=>{const k=col+r0;if(SP[k])return SP[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,r0*32,32,32,32);gr.addColorStop(0,`rgb(${col})`);gr.addColorStop(1,`rgba(${col},0)`);x.fillStyle=gr;x.fillRect(0,0,64,64);return SP[k]=c};
 const beam=col=>{const k='b'+col;if(SP[k])return SP[k];const c=document.createElement('canvas');c.width=64;c.height=1;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,64,0);gr.addColorStop(0,`rgba(${col},0)`);gr.addColorStop(.5,`rgb(${col})`);gr.addColorStop(1,`rgba(${col},0)`);x.fillStyle=gr;x.fillRect(0,0,64,1);return SP[k]=c};
 const glow=(g,x,y,r,col,a)=>{const o=g.globalAlpha;g.globalAlpha=o*Math.max(0,Math.min(1,a));g.drawImage(soft(col,0),x-r,y-r,r*2,r*2);g.globalAlpha=o};
 let DC=new Map(),DK='';const scaled=(im,w)=>{const px=Math.max(1,Math.round(w*DPR*Math.min(2,Math.max(1,ZM.z)))),k=T+'|'+DPR+'|'+(ZM.z>1.3);if(k!==DK){DK=k;DC.clear()}
  if(px>=im.naturalWidth)return im;let m=DC.get(im);if(!m)DC.set(im,m={});const key=w.toFixed(1);if(m[key])return m[key];const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,px,px);return m[key]=c};

 // ---- lobogó zászlók a váron: a zászló képpontjait kivesszük a várképből, és oszloponként hullámoztatva rajzoljuk vissza ----
 const FB={forest:[[38,40,67,57],[153,40,181,57]],desert:[[40,39,70,57],[154,39,184,57]],snow:[[43,45,67,57],[154,45,180,57]],swamp:[[44,17,71,32],[150,17,180,32]],
  crystal:[[49,37,79,52],[143,38,170,53]],volcano:[[50,22,90,39],[141,23,183,40]],grave:[[98,51,119,63],[57,70,72,80],[141,70,157,80]],mirror:[[111,20,135,40],[150,64,168,78],[30,72,47,84]],void:[[99,11,129,27],[52,53,74,64],[141,54,157,66]]};
 const FC={};
 AMB.castle=function(W){if(FC[W])return FC[W];const im=SCN['castle_'+W];if(!im||!im.ok||!FB[W])return null;const n=im.naturalWidth,k=n/192;
  const base=document.createElement('canvas');base.width=base.height=n;const bg=base.getContext('2d');bg.drawImage(im,0,0);
  const fl=document.createElement('canvas');fl.width=fl.height=n;const fg=fl.getContext('2d');
  let d;try{d=bg.getImageData(0,0,n,n)}catch(e){return null}
  const fd=fg.createImageData(n,n),a=d.data,b=fd.data;
  for(const [x0,y0,x1,y1] of FB[W])for(let y=Math.floor(y0*k);y<=y1*k;y++)for(let x=Math.floor((x0+2)*k);x<=x1*k;x++){const i=(y*n+x)*4;if(a[i+3]<20)continue;const r=a[i]/255,g=a[i+1]/255,bb=a[i+2]/255,mx=Math.max(r,g,bb),mn=Math.min(r,g,bb),sat=(mx-mn)/(mx+1e-6);
   if(sat<.3||(mx>.88&&sat<.5))continue;for(let c=0;c<4;c++){b[i+c]=a[i+c];a[i+c]=0}}
  bg.putImageData(d,0,0);fg.putImageData(fd,0,0);return FC[W]={base,fl,box:FB[W],k}};
 AMB.drawFlags=function(now){const W=LV.world,c=LV.base?null:AMB.castle(W);if(!c)return;const C=LV.castle,box=C.w*T*1.15,cxm=(C.x+1.5)*T,X0=cxm-box/2,Y0=ROWS*T+T*.12-box,sc=box/c.fl.width,t=now/1000,g=cx;
  for(const [x0,y0,x1,y1] of c.box){const sx0=Math.floor((x0+2)*c.k),sx1=Math.ceil(x1*c.k),sy0=Math.floor((y0-3)*c.k),sh=Math.ceil((y1-y0+6)*c.k),L=sx1-sx0;
   for(let x=sx0;x<=sx1;x++){const u=(x-sx0)/L,dy=Math.sin(t*7-u*5+x0)*u*1.6*c.k+Math.sin(t*3.1+x0)*u*.6*c.k;g.drawImage(c.fl,x,sy0,1,sh,X0+x*sc,Y0+(sy0+dy)*sc,sc+.6,sh*sc)}}};

 // ---- talajszint (a tornyok és szörnyek alatt) ----
 AMB.ground=function(now){const g=cx,C=cf(),t=now/1000;AMB.drawFlags(now);
  if(C.mist&&GFX.lv()>1)for(const m of mist){const k=m.t/m.l;g.save();g.translate(m.x*T,m.y*T);g.scale(1.8,1);glow(g,0,0,m.r*T,C.mist,.16*Math.sin(Math.PI*k));g.restore()}
  if(C.dust)for(const d of dust){const k=d.t/d.l,r=T*(.12+k*.32);g.fillStyle=`rgba(${C.dust},${.32*(1-k)})`;g.beginPath();g.ellipse(d.x*T,d.y*T,r,r*.6,0,0,7);g.fill()}
  for(const f of fog){const k=f.t/f.l;glow(g,f.x*T,f.y*T,T*(.35+k*.9),C.fog,.2*Math.sin(Math.PI*k))}
  if(tumb){const r=T*.2,hy=Math.abs(Math.sin(tumb.x*3))*T*.25;g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(tumb.x*T,tumb.y*T+r,r,r*.3,0,0,7);g.fill();g.save();g.translate(tumb.x*T,tumb.y*T-hy);g.rotate(tumb.x*4);g.strokeStyle='#8a6a3e';g.lineWidth=Math.max(1,T*.025);for(let i=0;i<6;i++){g.beginPath();g.arc(0,0,r*(.4+i*.1),i,i+3.5);g.stroke()}g.restore()}
  for(const o of AMB.T){if(!o.im||!o.im.ok||o.hide)continue;const n=o.n||(o.n=nm(o.im)),w=o.b*T,im=scaled(o.im,w),h=w,X=o.x*T,Y=o.y*T,fx=(FLEX[n]||0)*C.sway;
   if(n==='volcano_pool')glow(g,X,Y-h*.3,w*.7,'255,120,30',.35+.15*Math.sin(t*2+o.x));
   if(fx){const sk=wind(o.x,now)*.045*fx+Math.sin(t*2.1+o.x*3+o.y*7)*.008*fx;g.save();g.translate(X,Y);g.transform(1,0,-sk,1,0,0);g.drawImage(im,-w/2,-h,w,h);g.restore()}
   else g.drawImage(im,X-w/2,Y-h,w,h);
   if(n==='swamp_pond'){const k=(t*.6+o.x*.37)%1;g.strokeStyle=`rgba(230,255,240,${.45*(1-k)})`;g.lineWidth=Math.max(1,T*.02);g.beginPath();g.ellipse(X,Y-h*.32,w*.08+k*w*.22,(w*.08+k*w*.22)*.45,0,0,7);g.stroke()}
   if(n==='volcano_pool'){const ph=t*.9+o.y*.53,k=ph%1;g.fillStyle=`rgba(255,210,120,${.8*(1-k)})`;g.beginPath();g.arc(X+Math.sin(o.x*9+Math.floor(ph))*w*.15,Y-h*.32-k*h*.1,T*.04*(1-k*.5),0,7);g.fill()}
   if(n==='mirror_lamp'){g.globalCompositeOperation='lighter';glow(g,X,Y-h*.72,w*.45,'255,200,110',.3+.12*Math.sin(t*9+o.x)+.08*Math.sin(t*23+o.y));g.globalCompositeOperation='source-over'}
   if(/crystal|glass|rune/.test(n)){const p=Math.max(0,Math.sin(t*1.7+o.x*5+o.y*3))**8;if(p>.02){g.globalCompositeOperation='lighter';const sx=X+w*.12,sy=Y-h*.62,s=T*.12*p;g.strokeStyle=`rgba(255,255,255,${p})`;g.lineWidth=Math.max(1,T*.018);g.beginPath();g.moveTo(sx-s,sy);g.lineTo(sx+s,sy);g.moveTo(sx,sy-s);g.lineTo(sx,sy+s);g.stroke();glow(g,sx,sy,s*1.4,'220,245,255',p*.5);g.globalCompositeOperation='source-over'}}}};

 // ---- felső réteg (halványan mindenen felül) ----
 const _dr=draw;draw=function(now){_dr(now);if(screen!=='game'||!S||!AMB.on(LV))return;const C=cf(),g=cx,z=ZM.z,t=now/1000;g.save();g.setTransform(DPR*z,0,0,DPR*z,DPR*ZM.x,DPR*(ZM.y+OY));
  g.beginPath();g.rect(0,0,COLS*T,ROWS*T);g.clip();
  // a vár fáklyái (azokon a várakon, ahol a kapu mellett fáklya van)
  if(!LV.base&&(LV.world==='forest'||LV.world==='desert'||LV.world==='snow')){const Cs=LV.castle,box=Cs.w*T*1.15,cxm=(Cs.x+1.5)*T,by=ROWS*T+T*.12;g.globalCompositeOperation='lighter';for(const fx of[-.205,.23]){const fl=.55+.25*Math.sin(now/70+fx*9)+.2*Math.sin(now/37+fx*5);glow(g,cxm+fx*box,by-box*.235,T*(.42+.08*fl),'255,170,70',.42*fl)}g.globalCompositeOperation='source-over'}
  // részecskék
  if(C.motes){const M=C.motes;g.globalCompositeOperation=M.glow?'lighter':'source-over';for(const p of motes){const k=p.t/p.l,a=Math.sin(Math.PI*k)*(M.blink?(.5+.5*Math.sin(t*3+p.ph)):1);if(a<=.02)continue;const x=p.x*T,y=p.y*T,r=T*M.sz*p.s;if(M.glow)glow(g,x,y,r*4,M.c,a*.35);g.fillStyle=`rgba(${M.c},${Math.min(1,a)})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.globalCompositeOperation='source-over'}
  // napsugarak
  if(C.rays&&GFX.lv()>1){g.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const ph=now/9000+i*2.1,x=((Math.sin(ph)*.5+.5)*COLS+i*3)%(COLS+4)-2,a=(.045+.025*Math.sin(now/2300+i*1.7))*C.ra;g.save();g.translate(x*T,0);g.transform(1,0,-.55,1,0,0);g.globalAlpha=Math.max(0,a);g.drawImage(beam(C.rays),-T*.9,0,T*1.8,ROWS*T);g.restore()}g.globalCompositeOperation='source-over'}
  // madárcsapat
  if(flock&&C.birds){const f=flock;for(let i=0;i<f.n;i++){const o=i===0?0:Math.ceil(i/2)*(i%2?1:-1),bx=(f.x-Math.abs(o)*.35*f.dx)*T+o*.3*T*f.dy,by=(f.y-Math.abs(o)*.35*f.dy)*T-o*.3*T*f.dx,w=Math.sin(now/90+i*1.3)*T*.07;
    g.fillStyle='rgba(0,0,0,.13)';g.beginPath();g.ellipse(bx+T*.9,by+T*1.6,T*.09,T*.035,0,0,7);g.fill();
    g.strokeStyle=`rgba(${C.birds},.9)`;g.lineWidth=Math.max(1.3,T*.028);g.lineCap='round';g.beginPath();g.moveTo(bx-T*.13,by-w);g.quadraticCurveTo(bx-T*.05,by-w*.3-T*.02,bx,by);g.quadraticCurveTo(bx+T*.05,by-w*.3-T*.02,bx+T*.13,by-w);g.stroke()}}
  // felhőárnyékok
  if(C.clouds&&GFX.lv()>1){const o=g.globalAlpha;g.globalAlpha=C.ca;for(const c of clouds){const r=c.r*T;g.drawImage(soft(C.clouds,.2),c.x*T-r*1.15,c.y*T-r*.85,r*2.3,r*1.7)}g.globalAlpha=o}
  // hulló levelek
  if(C.leaves)for(const l of leaves){const k=l.t/l.l;g.save();g.translate(l.x*T,l.y*T);g.rotate(l.rot);g.globalAlpha=Math.min(1,(1-k)*3)*.9;g.fillStyle=l.c;g.beginPath();g.ellipse(0,0,T*.07,T*.035*Math.abs(Math.cos(l.t*4+l.ph))+T*.008,0,0,7);g.fill();g.restore()}
  g.restore()};

 const _up=update;update=function(dt){const r=_up(dt);if(!S||!AMB.on(LV))return r;const C=cf(),now=performance.now();
  for(const c of clouds){c.x+=dt*.22;c.y+=dt*.08;if(c.x-c.r*1.3>COLS){c.x=-c.r*1.3;c.y=Math.random()*ROWS}}
  // por a szörnyek lába nyomán (havon hópára)
  dT+=dt;if(C.dust&&dT>.12){dT=0;for(const e of S.enemies){if(e.gone||e.cv||e.dead||ED[e.k].fly||Math.random()<.55)continue;if(dust.length<70)dust.push({x:e.x+(Math.random()-.5)*.2,y:e.y+.25,t:0,l:.7+Math.random()*.4})}}
  for(const d of dust){d.t+=dt;d.y-=dt*.08}dust=dust.filter(d=>d.t<d.l);
  // köd a barlang szájából, az út irányába sodródik
  fT+=dt;if(fT>.35){fT=0;for(const p of PATHS){const a=p.P[0],b=p.P[Math.min(6,p.P.length-1)],L=Math.hypot(b.x-a.x,b.y-a.y)||1,x=Math.max(.2,Math.min(COLS-.2,a.x)),y=Math.max(.1,Math.min(ROWS-.2,a.y));if(fog.length<24)fog.push({x:x+(Math.random()-.5)*.5,y:y+.2,vx:(b.x-a.x)/L*.22,vy:(b.y-a.y)/L*.22,t:0,l:3+Math.random()*1.5})}}
  for(const f of fog){f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt}fog=fog.filter(f=>f.t<f.l);
  // lebegő ködpaplanok (mocsár, temető)
  if(C.mist&&mist.length<7&&Math.random()<dt*.8)mist.push({x:-1+Math.random()*(COLS+1),y:Math.random()*ROWS,r:1.2+Math.random()*1.2,vx:.12+Math.random()*.1,t:0,l:9+Math.random()*6});
  for(const m of mist){m.t+=dt;m.x+=m.vx*dt}mist=mist.filter(m=>m.t<m.l);
  // hulló levelek a ringó fákról
  lT+=dt;const big=AMB.T.filter(o=>o.b>1&&(FLEX[o.n||(o.n=nm(o.im))]||0)>=.5);if(C.leaves&&lT>.9&&big.length&&leaves.length<14){lT=0;const o=big[Math.floor(Math.random()*big.length)];leaves.push({x:o.x+(Math.random()-.5)*.8,y:o.y-o.b*.7,t:0,l:3.5+Math.random()*2,rot:Math.random()*6,ph:Math.random()*6,c:C.leaves[Math.floor(Math.random()*C.leaves.length)]})}
  for(const l of leaves){l.t+=dt;const w=wind(l.x,now);l.x+=(.25+w*.35)*dt;l.y+=.32*dt;l.rot+=dt*(1.5+w)}leaves=leaves.filter(l=>l.t<l.l);
  // részecskék: szentjánosbogár, parázs, homokszem, csillogás
  if(C.motes){const M=C.motes;while(motes.length<M.n)motes.push({x:Math.random()*COLS,y:M.up<-.3?ROWS*(.4+Math.random()*.7):Math.random()*ROWS,t:Math.random()*3,l:3+Math.random()*4,ph:Math.random()*6,s:.6+Math.random()*.8,vx:(Math.random()-.5)*M.dr,vy:M.up*(.6+Math.random()*.8)});
   for(const p of motes){p.t+=dt;p.x+=(p.vx+Math.sin(p.t*1.3+p.ph)*M.dr*.4)*dt;p.y+=p.vy*dt}motes=motes.filter(p=>p.t<p.l)}
  // ördögszekér a sivatagban
  if(C.tumble){tuT-=dt;if(!tumb&&tuT<=0){tuT=14+Math.random()*12;tumb={x:-.5,y:1+Math.random()*(ROWS-3)}}if(tumb){tumb.x+=dt*(1.3+wind(tumb.x,now)*.4);if(tumb.x>COLS+.6)tumb=null}}
  // madárcsapat 20–35 mp-enként
  flT-=dt;if(C.birds&&!flock&&flT<=0){flT=20+Math.random()*15;const ang=-.35+Math.random()*.7,dx=Math.cos(ang),dy=Math.sin(ang)+.15,L=Math.hypot(dx,dy);flock={x:-1.5,y:1+Math.random()*(ROWS-4),dx:dx/L,dy:dy/L,n:5+Math.floor(Math.random()*3)}}
  if(flock){flock.x+=flock.dx*dt*1.6;flock.y+=flock.dy*dt*1.6;if(flock.x>COLS+3||flock.y>ROWS+3||flock.y<-3)flock=null}
  return r};
 const _sg=startGame;startGame=function(){dust=[];fog=[];leaves=[];motes=[];mist=[];tumb=null;flock=null;flT=6;tuT=8;return _sg.apply(this,arguments)};
})();
