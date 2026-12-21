// Várvédők – rajzolás (vászon, pálya, tornyok, ellenségek, effektek)
const $=q=>document.querySelector(q);
const cv=$('#cv'),cx=cv.getContext('2d'),wrap=$('#wrap');let T=40,DPR=1,bg=null;
// OY: átlátszó sáv a tábla fölött, hogy a felső sor tornyai (és repülők) ne vágódjanak le
let OY=0;const cvR=()=>{const r=cv.getBoundingClientRect();return{left:r.left,right:r.right,top:r.top+OY,bottom:r.bottom,width:r.width,height:r.height-OY,x:r.left,y:r.top+OY}};
function fit(){if(typeof LV==="undefined"||!LV)return;const sp=document.getElementById('spells'),w=wrap.clientWidth,h=wrap.clientHeight;T=Math.max(16,Math.floor(Math.min(w/COLS,h/ROWS)));DPR=Math.min(3,window.devicePixelRatio||1);OY=Math.round(T*.9);cv.style.width=COLS*T+'px';cv.style.height=(ROWS*T+OY)+'px';cv.style.marginTop=-OY+'px';cv.width=COLS*T*DPR;cv.height=Math.round((ROWS*T+OY)*DPR);bg=drawBg();fillAround();if(typeof placeHud==='function')placeHud();if(typeof placePop==='function')placePop()}
// a pálya körüli üres részt a pálya saját talajával töltjük ki, hogy ne legyen felesleges üres sáv
function fillAround(){try{const W=LV.world||'forest',gl=GROUND[W]||GROUND.forest,n=gl[LEVELS.indexOf(LV)%gl.length];wrap.style.background=`linear-gradient(#00000000,#00000000),url(assets/ground/${n}.jpg) ${cv.offsetLeft}px ${cv.offsetTop+OY}px/${T*4}px repeat`}catch(e){}}
const ro=new ResizeObserver(fit);ro.observe(wrap);

function ell(g,x,y,rx,ry){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
function circ(g,x,y,r){g.beginPath();g.arc(x,y,r,0,7);g.fill()}
// Festett toronyképek (amelyik toronyhoz már van kép; a többit kóddal rajzoljuk)
const SPRITES={archer:'123AB',cannon:'123AB',mage:'123AB',lightning:'123AB',barracks:'123AB',ballista:'123AB'},SPR={};
// betöltéskor megmérjük a kép tényleges szélességét, hogy minden torony pontosan egy mezőnyi széles legyen
function measure(im){try{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.drawImage(im,0,0,64,64);const d=g.getImageData(0,0,64,64).data;let a=64,b=0;for(let y=0;y<64;y++)for(let x=0;x<64;x++)if(d[(y*64+x)*4+3]>60){if(x<a)a=x;if(x>b)b=x}im.wf=b>a?(b-a+1)/64:.7}catch(e){im.wf=.7}}
for(const k in SPRITES)for(const c of SPRITES[k]){const im=new Image();im.onload=()=>measure(im);im.src=`assets/towers/${k}_${c}.webp?b=1797875267`;SPR[k+c]=im}
function sprOf(t){const im=SPR[t.k+(t.l<3?t.l+1:'ABS'[t.br]||'A')];return im&&im.complete&&im.naturalWidth?im:null}
function towerImg(k){return SPRITES[k]?`<img class="tspr" src="assets/towers/${k}_1.webp?b=1797875267" alt="">`:''}
// Világonkénti színek és díszek
const THEMES={
 forest:{g1:'#5d9b45',g2:'#64a44b',tuft:'#4b8538',edge:'#7d5f37',road:'#d6b574',lite:'#e5cb92',flowers:['#f6e27e','#f4efe4']},
 desert:{g1:'#d7b673',g2:'#dfc183',tuft:'#bf9a5c',edge:'#8a6a3d',road:'#c4955a',lite:'#d6ad74',flowers:['#e9d4a2','#b98a52']},
 snow:{g1:'#e3ebf1',g2:'#ecf2f6',tuft:'#c6d4de',edge:'#6f6258',road:'#a8998b',lite:'#c4b7aa',flowers:['#ffffff','#cfe3f0']}
};
let BGQ=1; // nagyításkor élesebb háttér (a memória miatt legfeljebb 4× felbontás)
// a tábla talajának széle lágyan beleolvad a körülötte lévő (ugyanabból a képből rakott) talajba
function featherBg(g,W,H){const f=T*.6;g.save();g.globalCompositeOperation='destination-out';
 for(const [x0,y0,x1,y1,x,y,w,h] of [[0,0,0,f,0,0,W,f],[0,H,0,H-f*.6,0,H-f*.6,W,f*.6],[0,0,f,0,0,0,f,H],[W,0,W-f,0,W-f,0,f,H]]){const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'#000');gr.addColorStop(1,'#0000');g.fillStyle=gr;g.fillRect(x,y,w,h)}g.restore()}
function drawBg(){const Q=DPR*BGQ,b=document.createElement('canvas');b.width=Math.round(COLS*T*Q);b.height=Math.round(ROWS*T*Q);const g=b.getContext('2d');g.scale(Q,Q);
 const th=THEMES[LV.world]||THEMES.forest,W=LV.world;
 const AM=!!(window.AMB&&AMB.on(LV));if(AM)AMB.T=[];const nearC=(X,Y)=>{const C=LV.castle;return X/T>C.x-.6&&X/T<C.x+C.w+.6&&Y/T>ROWS-2.6};
 let sd=7+LEVELS.indexOf(LV)*131;const R=()=>(sd=sd*16807%2147483647)/2147483647,Wd=COLS*T,Hd=ROWS*T;
 // talaj: alapszín + lágy foltok + fűszálak
 g.fillStyle=th.g1;g.fillRect(0,0,Wd,Hd);
 const gl=GROUND[W]||GROUND.forest,gim=SCN[gl[LEVELS.indexOf(LV)%gl.length]],tex=!!(gim&&gim.ok);
 if(tex){const pt=g.createPattern(gim,'repeat');if(pt.setTransform)pt.setTransform(new DOMMatrix().scaleSelf(T*4/gim.width));g.fillStyle=pt;g.fillRect(0,0,Wd,Hd)}
 if(tex)g.globalAlpha=.35;
 for(let i=0;i<COLS*ROWS*.9;i++){const x=R()*Wd,y=R()*Hd,r=T*(.5+R()*1.3),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,R()<.5?th.g2+'cc':th.tuft+'66');gr.addColorStop(1,th.g1+'00');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
 g.globalAlpha=1;g.lineCap='round';
 if(!tex&&W!='snow')for(let i=0;i<COLS*ROWS*7;i++){const x=R()*Wd,y=R()*Hd,h=T*(.06+R()*.08);g.strokeStyle=R()<.5?th.tuft+'aa':th.g2;g.lineWidth=Math.max(1,T*.022);g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*h*.8,y-h);g.stroke()}
 else if(!tex)for(let i=0;i<COLS*ROWS*2;i++){g.fillStyle=R()<.5?'#ffffffaa':'#c9d8e3aa';ell(g,R()*Wd,R()*Hd,T*(.05+R()*.12),T*(.02+R()*.04))}
 g.strokeStyle=th.tuft;g.lineWidth=Math.max(1,T*.03);
 if(!tex)for(const t of TUFTS){const x=t.x*T,y=t.y*T;
  if(t.f){g.fillStyle='#0002';circ(g,x+T*.02,y+T*.02,T*.05);for(let a=0;a<5;a++){g.fillStyle=th.flowers[t.c=='#f6e27e'?0:1];circ(g,x+Math.cos(a*1.26)*T*.04,y+Math.sin(a*1.26)*T*.04,T*.032)}g.fillStyle='#f2a93b';circ(g,x,y,T*.022)}
  else if(W=='desert'){g.fillStyle='#0002';ell(g,x+T*.03,y+T*.03,T*.08,T*.04);g.fillStyle=th.edge;ell(g,x,y,T*.07,T*.045);g.fillStyle=th.lite;ell(g,x-T*.02,y-T*.015,T*.035,T*.02)}
  else if(W=='snow'){g.strokeStyle='#a9bccb';g.beginPath();g.moveTo(x-T*.08,y);g.quadraticCurveTo(x,y-T*.07,x+T*.08,y);g.stroke()}
  else{g.fillStyle='#0002';ell(g,x,y+T*.03,T*.12,T*.04);for(const[c,o]of[['#2f6b2c',-1],['#3f8a3a',1],['#57a548',0]]){g.strokeStyle=c;g.beginPath();g.moveTo(x+o*T*.02,y);g.quadraticCurveTo(x+o*T*.05,y-T*.08,x+o*T*.1,y-T*.13);g.stroke()}}}
 g.lineJoin='round';
 const roadPath=(gg)=>{for(const pa of PATHS){gg.beginPath();pa.P.forEach((p,i)=>i?gg.lineTo(p.x*T,p.y*T):gg.moveTo(p.x*T,p.y*T));gg.stroke()}};
 featherBg(g,Wd,Hd);
 // út: lágy árnyék-szél, majd textúrázott burkolat
 g.strokeStyle='#0000001a';for(const w of[1.06,.98,.92]){g.lineWidth=T*w;roadPath(g)}
 g.strokeStyle=th.edge;g.lineWidth=T*.86;roadPath(g);
 const rc=document.createElement('canvas');rc.width=b.width;rc.height=b.height;const r=rc.getContext('2d');r.scale(Q,Q);r.lineJoin=r.lineCap='round';
 r.strokeStyle=th.road;r.lineWidth=T*.74;roadPath(r);r.globalCompositeOperation='source-atop';
 for(let i=0;i<COLS*ROWS*.7;i++){const x=R()*Wd,y=R()*Hd,rr=T*(.15+R()*.45),gr=r.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,R()<.5?th.lite+'aa':th.edge+'55');gr.addColorStop(1,th.road+'00');r.fillStyle=gr;r.fillRect(x-rr,y-rr,rr*2,rr*2)}
 for(const pa of PATHS)for(const sg of pa.SEG)for(let d=0;d<sg.l;d+=.18){const t=d/sg.l,x=(sg.a.x+(sg.b.x-sg.a.x)*t)*T,y=(sg.a.y+(sg.b.y-sg.a.y)*t)*T,nx=-(sg.b.y-sg.a.y)/sg.l,ny=(sg.b.x-sg.a.x)/sg.l;
  for(const o of[-.17,.17]){r.fillStyle=th.edge+'40';circ(r,x+nx*T*o,y+ny*T*o,T*.045)}
  if(R()<.45){const o=(R()-.5)*.6,px=x+nx*T*o,py=y+ny*T*o,ps=T*(.025+R()*.035);r.fillStyle='#0003';ell(r,px+ps*.3,py+ps*.4,ps,ps*.7);r.fillStyle=R()<.5?'#cfc6b4':'#a39a88';ell(r,px,py,ps,ps*.75)}}
 g.drawImage(rc,0,0,Wd,Hd);
 // fűcsomók az út szélén
 if(W=='forest')for(const pa of PATHS)for(const sg of pa.SEG)for(let d=0;d<sg.l;d+=.3){if(R()<.35)continue;const t=d/sg.l,s2=R()<.5?-1:1,o=.4+R()*.06,nx=-(sg.b.y-sg.a.y)/sg.l,ny=(sg.b.x-sg.a.x)/sg.l,x=(sg.a.x+(sg.b.x-sg.a.x)*t+nx*o*s2)*T,y=(sg.a.y+(sg.b.y-sg.a.y)*t+ny*o*s2)*T;
  g.strokeStyle=W=='snow'?'#ffffff':'#4b8a3a';g.lineWidth=Math.max(1,T*.03);for(const a of[-.5,0,.5]){g.beginPath();g.moveTo(x,y);g.lineTo(x+a*T*.08,y-T*(.08+R()*.06));g.stroke()}}
 // barlang minden bejáratnál
 const cave=SCN['cave_'+W];
 if(cave&&cave.ok)for(const pa of PATHS){const s0=pa.P[0],side=s0.x<0||s0.x>COLS,ex=(s0.x<0?0:s0.x>COLS?COLS:s0.x)*T,ey=(s0.y<0?0:s0.y)*T,box=T*(side?1.5:1.7);
  g.fillStyle='#00000040';ell(g,ex,ey+T*(side?.5:.85),box*.4,T*.14);g.drawImage(cave,ex-box/2,ey+T*(side?.62:.95)-box,box,box)}
 else for(const pa of PATHS){const s=pa.P[0],side=s.x<0||s.x>COLS,ex=(s.x<0?0:s.x>COLS?COLS:s.x)*T,ey=(s.y<0?0:s.y)*T,w=side?.42:.62,h=side?.62:.42;
  g.fillStyle=W=='snow'?'#7f8c96':W=='desert'?'#9a6f42':'#3d3a36';ell(g,ex,ey,T*w,T*h);g.fillStyle='#1c1a1f';ell(g,ex,ey,T*w*.72,T*h*.72)}
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const c=B[y][x],X=(x+.5)*T,Y=(y+.5)*T;
  // közvetlenül egy építési hely alatt nagy fa helyett kis bokor, hogy ne olvadjon bele a toronyba
  if(c=='t'&&spotAt(x,y-1)){const im=decoImg(W,'x',x,y);if(im){const box=T*.62;g.fillStyle='#00000026';ell(g,X+T*.03,Y+T*.32,T*.24,T*.08);if(AM&&!nearC(X,Y))AMB.T.push({im,x:X/T,y:(Y+T*.42)/T,b:.62,a:1.4});else g.drawImage(im,X-box/2,Y+T*.42-box,box,box);continue}}
  if((c=='t'||c=='r')&&decoImg(W,c,x,y)){const im=decoImg(W,c,x,y),big=c=='t',box=T*(big?1.35:1.05);g.fillStyle='#0000002e';ell(g,X+T*.04,Y+T*.36,T*(big?.42:.36),T*.12);if(AM&&big&&!nearC(X,Y))AMB.T.push({im,x:X/T,y:(Y+T*.46)/T,b:1.35,a:1});else g.drawImage(im,X-box/2,Y+T*.46-box,box,box);continue}
  if(c=='t'){g.fillStyle='#0003';ell(g,X,Y+T*.3,T*.36,T*.12);
   if(W=='desert'){g.fillStyle='#3f7a35';const k=(a,b,w,h)=>{g.beginPath();g.roundRect?g.roundRect(X+a*T,Y+b*T,w*T,h*T,w*T/2):g.rect(X+a*T,Y+b*T,w*T,h*T);g.fill()};k(-.09,-.36,.18,.66);k(-.3,-.16,.14,.3);k(.16,-.26,.14,.26);g.fillStyle='#5aa04c';k(-.05,-.32,.06,.5);g.fillStyle='#f28ab0';circ(g,X,Y-T*.37,T*.05)}
   else if(W=='snow'){g.fillStyle='#5b3f26';g.fillRect(X-T*.05,Y+T*.12,T*.1,T*.18);g.fillStyle='#24513f';for(const[s,o]of[[.38,.14],[.3,-.06],[.22,-.24]]){g.beginPath();g.moveTo(X-T*s,Y+T*o);g.lineTo(X,Y+T*(o-.32));g.lineTo(X+T*s,Y+T*o);g.fill()}g.fillStyle='#fff';for(const[s,o]of[[.38,.14],[.3,-.06],[.22,-.24]]){g.beginPath();g.moveTo(X-T*s*.5,Y+T*(o-.16));g.lineTo(X,Y+T*(o-.32));g.lineTo(X+T*s*.5,Y+T*(o-.16));g.fill()}}
   else{g.fillStyle='#5a3a1e';g.fillRect(X-T*.06,Y+T*.02,T*.12,T*.3);g.fillStyle='#1f4a26';circ(g,X+T*.04,Y-T*.04,T*.4);for(const[a,b2,rr,c]of[[-.18,.02,.22,'#2c6331'],[.17,0,.22,'#2c6331'],[0,-.2,.25,'#357a38'],[-.1,-.08,.24,'#3f8a40'],[.08,-.14,.2,'#4a9a45'],[-.14,-.2,.13,'#62b354'],[.02,-.3,.1,'#7cc663']]){g.fillStyle=c;circ(g,X+a*T,Y+b2*T,rr*T)}}}
  if(c=='r'){const rc=W=='desert'?['#a8653a','#cf8f5b']:W=='snow'?['#8fb4cc','#d7ebf7']:['#7f8588','#a8adb0'];
   g.fillStyle='#0003';ell(g,X,Y+T*.2,T*.3,T*.1);g.fillStyle=rc[0];ell(g,X,Y+T*.05,T*.3,T*.2);g.fillStyle=rc[1];ell(g,X-T*.07,Y-T*.02,T*.14,T*.08)}}
 // szórt kisebb díszletek az üres, úttól távolabbi mezőkön
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(B[y][x]||spotAt(x,y)||((x*31+y*17+LEVELS.indexOf(LV)*5)%9))continue;if(ROADPTS.some(p=>Math.hypot(p.x-x-.5,p.y-y-.5)<.9))continue;
  const im=decoImg(W,'x',x,y);if(!im)continue;const box=T*.72,X=(x+.5)*T,Y=(y+.5)*T;g.fillStyle='#00000026';ell(g,X+T*.03,Y+T*.3,T*.26,T*.08);if(AM&&!nearC(X,Y))AMB.T.push({im,x:X/T,y:(Y+T*.38)/T,b:.72,a:1.4});else g.drawImage(im,X-box/2,Y+T*.38-box,box,box)}
 // építési helyek: kőkerettel szegélyezett földkör
 for(const o of SPOTS)drawSpot(g,(o.x+.5)*T,(o.y+.58)*T,W);
 // (a régi széli sötétítés kikerült: a keret nélküli tábla a körülötte lévő talajba olvad)
 // vár
 {const cim=SCN['castle_'+W];if(cim&&cim.ok){const C=LV.castle,box=C.w*T*1.15,cxm=(C.x+1.5)*T;g.fillStyle='#0005';ell(g,cxm,ROWS*T,box*.48,T*.3);{const fc=AM&&AMB.castle(W);g.drawImage(fc?fc.base:cim,cxm-box/2,ROWS*T+T*.12-box,box,box)}return b}}
 const C=LV.castle,ox=C.x+1.5,cx0=C.x*T,cy0=(C.y+.1)*T,cw=C.w*T;g.fillStyle='#0004';ell(g,cx0+cw/2,ROWS*T,cw*.55,T*.2);
 g.fillStyle='#8c8476';g.fillRect(cx0+T*.25,cy0,cw-T*.5,T*.9);g.fillStyle='#b8b0a2';g.fillRect(cx0+T*.25,cy0,cw-T*.5,T*.14);
 for(const tx of [cx0+T*.05,cx0+cw-T*.65]){g.fillStyle='#9c9486';g.fillRect(tx,cy0-T*.4,T*.6,T*1.3);g.fillStyle='#c6beb0';for(let i=0;i<3;i++)g.fillRect(tx+i*T*.22,cy0-T*.55,T*.16,T*.18);g.fillStyle='#3a2a1a';g.fillRect(tx+T*.24,cy0-T*.1,T*.12,T*.22)}
 g.fillStyle=LV.world=='snow'?'#ffffff':'#c6beb0';for(let i=0;i<5;i++)g.fillRect(cx0+T*.75+i*T*.34,cy0-T*.14,T*.18,T*.16);
 g.fillStyle='#2e2016';g.beginPath();g.moveTo((ox-.3)*T,ROWS*T);g.lineTo((ox-.3)*T,cy0+T*.42);g.arc(ox*T,cy0+T*.42,T*.3,Math.PI,0);g.lineTo((ox+.3)*T,ROWS*T);g.fill();
 g.strokeStyle='#4a3a2a';g.lineWidth=T*.04;g.beginPath();g.moveTo(ox*T,cy0-T*.15);g.lineTo(ox*T,cy0-T*.75);g.stroke();
 return b}

function drawSpot(g,X,Y,W){const rx=T*.45,ry=T*.31;
 const st=W=='snow'?['#7f8d98','#aab7c1','#d4dee5']:W=='desert'?['#8f6c47','#b8956a','#d9bd92']:['#6f6a60','#99928a','#c2bbb0'];
 g.fillStyle='#00000038';ell(g,X+T*.03,Y+T*.06,rx*1.06,ry*1.1);
 g.fillStyle='#2a2119';ell(g,X,Y+T*.03,rx,ry);g.fillStyle=st[0];ell(g,X,Y,rx,ry);
 // kőlapos burkolat: fugák, eltolt sorokban lerakott lapok
 g.save();g.beginPath();g.ellipse(X,Y,rx*.86,ry*.84,0,0,7);g.clip();g.fillStyle=st[0];g.fillRect(X-rx,Y-ry,rx*2,ry*2);g.fillStyle='#0000002a';g.fillRect(X-rx,Y-ry,rx*2,ry*2);
 const sw=T*.32,sh=T*.2,gp=Math.max(.8,T*.014);let n=0;
 for(let row=-2;row<=2;row++){const yy=Y+row*sh-sh/2,off=row%2?sw/2:0;for(let col=-2;col<=2;col++){const xx=X+col*sw-sw/2+off;n++;
  g.fillStyle=[st[1],st[2],st[2],st[1]][(n*5+row*3)&3];g.beginPath();g.roundRect?g.roundRect(xx+gp,yy+gp,sw-gp*2,sh-gp*2,T*.025):g.rect(xx+gp,yy+gp,sw-gp*2,sh-gp*2);g.fill();
  g.fillStyle='#ffffff26';g.fillRect(xx+gp*1.5,yy+gp*1.2,sw-gp*3,Math.max(1,T*.012))}}
 g.restore();
 g.strokeStyle='#0000004d';g.lineWidth=Math.max(1,T*.02);g.beginPath();g.ellipse(X,Y,rx,ry,0,0,7);g.stroke();
 if(W=='snow'){g.fillStyle='#ffffffd9';ell(g,X-rx*.5,Y-ry*.55,T*.1,T*.035);ell(g,X+rx*.45,Y+ry*.5,T*.07,T*.025)}
 else if(W=='forest'){g.fillStyle='#4f8a3c';for(const[a,b2]of[[-.95,.1],[.9,-.2],[.2,.95]])ell(g,X+rx*a,Y+ry*b2,T*.06,T*.03)}}
// Torony aktuális szintadatai (1–3. szint vagy a választott ág)
const stat=t=>t.l<3?TD[t.k].lv[t.l]:TD[t.k].b[t.br];

function drawTower(t,now){const X=(t.x+.5)*T,Y=(t.y+.5)*T,g=cx,br=t.l===3,im=sprOf(t);
 if(im){g.fillStyle='#0005';ell(g,X+T*.04,Y+T*.36,T*.46,T*.15);
  if(S.boostT>0&&!(window.TFX&&TFX.ok('horn'))){g.strokeStyle='#ffd65acc';g.lineWidth=T*.05;g.beginPath();g.ellipse(X,Y+T*.3,T*.5,T*.2,0,0,7);g.stroke()}
  if(t.chilled>0&&!(window.TFX&&TFX.ok('chill'))){g.strokeStyle='#9fe0ffaa';g.lineWidth=T*.06;g.beginPath();g.ellipse(X,Y+T*.3,T*.48,T*.18,0,0,7);g.stroke()}
  const k2=t.kick>0?t.kick:0,sz=Math.min(T*1.08/(im.wf||.7),T*1.6),sy=sz*(1-k2*.25),sx=sz*(1+k2*.12);g.drawImage(im,X-sx/2,Y+T*.46-sy,sx,sy);
  if(t.frz>0&&!(window.TFX&&TFX.ok(t.frzK==='col'?'colfreeze':'freeze'))){g.globalAlpha=.55;g.fillStyle='#bfefff';g.beginPath();g.ellipse(X,Y-T*.1,T*.42,T*.55,0,0,7);g.fill();g.globalAlpha=1;g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.ellipse(X,Y-T*.1,T*.42,T*.55,0,0,7);g.stroke()}
  if(t.scorch>0&&!(window.TFX&&TFX.ok('scorch'))){g.fillStyle='#ff6a1a';for(let i=0;i<3;i++){const a=now/200+i*2.1;circ(g,X+Math.cos(a)*T*.3,Y-T*.2+Math.sin(a*1.3)*T*.15,T*.06)}}
  if(k2>0){g.globalAlpha=Math.min(1,k2*5);g.fillStyle='#fff6c8';circ(g,X+Math.cos(t.a)*T*.25,Y-T*.35+Math.sin(t.a)*T*.15,T*.07);g.globalAlpha=1}
  return}
 g.fillStyle='#0004';ell(g,X,Y+T*.3,T*.4,T*.14);g.fillStyle='#6e695f';circ(g,X,Y+T*.06,T*.4);
 g.fillStyle=br?'#c9a24a':'#a19a8d';circ(g,X,Y,T*.37);g.fillStyle=br?'#ecd07a':'#bdb6a8';circ(g,X-T*.08,Y-T*.08,T*.15);
 if(S.boostT>0){g.strokeStyle='#ffd65acc';g.lineWidth=T*.05;g.beginPath();g.arc(X,Y,T*.45,0,7);g.stroke()}
 if(t.chilled>0){g.strokeStyle='#9fe0ffaa';g.lineWidth=T*.06;g.beginPath();g.arc(X,Y,T*.4,0,7);g.stroke()}
 const k=t.k;
 if(k=='archer'){g.fillStyle='#7b4e25';g.fillRect(X-T*.2,Y-T*.18,T*.4,T*.34);g.fillStyle='#3a2410';g.fillRect(X-T*.05,Y-T*.08,T*.1,T*.14);g.fillStyle=br?(t.br?'#2b6fb3':'#8a2b2b'):t.l>1?'#2f7f3c':'#3f8f4a';g.beginPath();g.moveTo(X-T*.3,Y-T*.15);g.lineTo(X,Y-T*.5);g.lineTo(X+T*.3,Y-T*.15);g.fill();g.fillStyle='#ffffff30';g.beginPath();g.moveTo(X-T*.3,Y-T*.15);g.lineTo(X,Y-T*.5);g.lineTo(X-T*.05,Y-T*.15);g.fill()}
 if(k=='cannon'){const L2=br&&!t.br?1.25:1;g.save();g.translate(X,Y);g.rotate(t.a);g.translate(-(t.kick>0?t.kick:0)*T*.5,0);g.fillStyle='#24272c';g.fillRect(0,-T*.09*L2,T*.42*L2,T*.18*L2);if(br&&t.br){g.fillRect(0,-T*.2,T*.36,T*.08);g.fillRect(0,T*.12,T*.36,T*.08)}g.fillStyle='#3a3f47';g.fillRect(T*.34*L2,-T*.11*L2,T*.1,T*.22*L2);g.restore();g.fillStyle='#4a4f58';circ(g,X,Y,T*.2);g.fillStyle='#6b717b';circ(g,X-T*.05,Y-T*.05,T*.08)}
 if(k=='mage'){const oc=br?(t.br?['#ffd08a','#ff7a1a']:['#e8fbff','#7fd8ff']):['#fff','#c9a6ff'];g.fillStyle=br?(t.br?'#7a2a14':'#1f4f7a'):'#4b2f7a';g.beginPath();g.moveTo(X-T*.22,Y+T*.12);g.lineTo(X-T*.12,Y-T*.28);g.lineTo(X+T*.12,Y-T*.28);g.lineTo(X+T*.22,Y+T*.12);g.fill();
  const p=.5+.5*Math.sin(now/260+t.x)+(t.kick>0?t.kick*5:0),r=T*(.13+.03*p),gr=g.createRadialGradient(X,Y-T*.38,0,X,Y-T*.38,r*2.2);gr.addColorStop(0,oc[0]);gr.addColorStop(.35,oc[1]);gr.addColorStop(1,'#0000');g.fillStyle=gr;circ(g,X,Y-T*.38,r*2.2)}
 if(k=='lightning'){g.fillStyle='#3b4656';g.beginPath();g.moveTo(X-T*.2,Y+T*.14);g.lineTo(X-T*.08,Y-T*.3);g.lineTo(X+T*.08,Y-T*.3);g.lineTo(X+T*.2,Y+T*.14);g.fill();
  g.strokeStyle='#c9a24a';g.lineWidth=T*.04;for(const yy of[-.18,-.05,.08]){g.beginPath();g.moveTo(X-T*(.14-yy*.25),Y+T*yy);g.lineTo(X+T*(.14-yy*.25),Y+T*yy);g.stroke()}
  const p=.5+.5*Math.sin(now/120+t.y*3),gr=g.createRadialGradient(X,Y-T*.38,0,X,Y-T*.38,T*.3);gr.addColorStop(0,'#fff');gr.addColorStop(.3,br&&t.br?'#fff27a':'#7fd4ff');gr.addColorStop(1,'#0000');g.fillStyle=gr;circ(g,X,Y-T*.38,T*(.24+.06*p))}
 if(k=='barracks'){g.fillStyle=br&&!t.br?'#8d96a0':'#a0623a';g.fillRect(X-T*.24,Y-T*.12,T*.48,T*.3);g.fillStyle=br?(t.br?'#7a1f1f':'#3d5f8a'):'#b8322a';g.beginPath();g.moveTo(X-T*.3,Y-T*.1);g.lineTo(X,Y-T*.38);g.lineTo(X+T*.3,Y-T*.1);g.fill();g.fillStyle='#3a2410';g.fillRect(X-T*.06,Y+T*.02,T*.12,T*.16);
  g.strokeStyle='#4a3a2a';g.lineWidth=T*.03;g.beginPath();g.moveTo(X+T*.2,Y-T*.2);g.lineTo(X+T*.2,Y-T*.52);g.stroke();g.fillStyle='#ffd65a';g.beginPath();g.moveTo(X+T*.2,Y-T*.52);g.lineTo(X+T*.38,Y-T*.46);g.lineTo(X+T*.2,Y-T*.4);g.fill()}
 if(k=='ballista'){g.fillStyle='#6b4423';circ(g,X,Y,T*.2);g.save();g.translate(X,Y);g.rotate(t.a);g.fillStyle='#8b5a2b';g.fillRect(-T*.12,-T*.05,T*.46,T*.1);
  g.strokeStyle=br&&!t.br?'#c4462f':'#3a2410';g.lineWidth=T*.06;g.beginPath();g.arc(T*.12,0,T*.26,-1.25,1.25);g.stroke();g.strokeStyle='#eee';g.lineWidth=T*.015;g.beginPath();g.moveTo(T*.12+Math.cos(1.25)*T*.26,Math.sin(1.25)*T*.26);g.lineTo(-T*.08,0);g.lineTo(T*.12+Math.cos(-1.25)*T*.26,Math.sin(-1.25)*T*.26);g.stroke();g.restore()}
 // fejlesztési szintek látható jelei: 2. szinttől zászlócskák, 3. szinttől arany perem
 if(!br&&t.l>=1){const fc=t.l>=2?'#ffd65a':'#e0503c';for(const s of[-1,1]){const fx=X+s*T*.3,fy=Y-T*.05;g.strokeStyle='#4a3a2a';g.lineWidth=Math.max(1,T*.025);g.beginPath();g.moveTo(fx,fy+T*.12);g.lineTo(fx,fy-T*.26);g.stroke();g.fillStyle=fc;g.beginPath();g.moveTo(fx,fy-T*.26);g.lineTo(fx+s*T*.14,fy-T*.21+Math.sin(now/220+s)*T*.02);g.lineTo(fx,fy-T*.15);g.fill()}}
 if(!br&&t.l>=2){g.strokeStyle='#e9b63b';g.lineWidth=Math.max(1.5,T*.04);g.beginPath();g.arc(X,Y+T*.02,T*.37,.15,Math.PI-.15);g.stroke()}
 if(t.kick>0&&(k=='archer'||k=='ballista')){g.globalAlpha=t.kick*5;g.fillStyle='#fff6c8';circ(g,X+Math.cos(t.a)*T*.3,Y+Math.sin(t.a)*T*.3-T*.1,T*.06);g.globalAlpha=1}
 if(br){g.fillStyle='#ffd65a';g.strokeStyle='#5a3b12';g.lineWidth=1;const sx=X,sy=Y+T*.34,R=T*.1;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?R*.45:R;g.lineTo(sx+Math.cos(a)*rr,sy+Math.sin(a)*rr)}g.closePath();g.fill();g.stroke()}
 else{g.fillStyle='#e9b63b';for(let i=0;i<=t.l;i++)circ(g,X+(i-t.l/2)*T*.14,Y+T*.33,T*.05)}}

// Lövedékek: nyíl, ágyúgolyó (ívben), varázsgömb / jégszilánk / tűzgolyó, ballistanyíl
function drawShot(o,now){const g=cx,X=o.x*T;let Y=o.y*T;
 const prog=o.d0?Math.min(1,Math.max(0,1-Math.hypot(o.tx-o.x,o.ty-o.y)/o.d0)):1;
 if(o.k==='cannon'){const h=Math.min(1.3,o.d0*.45)*Math.sin(Math.PI*prog);g.fillStyle='#0004';ell(g,X,Y,T*.09,T*.04);Y-=h*T}
 o.tr=o.tr||[];o.tr.push({x:X,y:Y});if(o.tr.length>7)o.tr.shift();
 const trail=(col,w)=>{g.lineCap='round';for(let i=1;i<o.tr.length;i++){const f=i/o.tr.length;g.strokeStyle=col;g.globalAlpha=f*.6;g.lineWidth=w*f;g.beginPath();g.moveTo(o.tr[i-1].x,o.tr[i-1].y);g.lineTo(o.tr[i].x,o.tr[i].y);g.stroke()}g.globalAlpha=1};
 const glow=(r,c0,c1)=>{const gr=g.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,c0);gr.addColorStop(.35,c1);gr.addColorStop(1,'#0000');g.fillStyle=gr;circ(g,X,Y,r)};
 if(o.k==='archer'){const sharp=o.br===0,len=T*(sharp?.48:.36);trail(sharp?'#ffd65a':'#ffffff',T*(sharp?.07:.035));
  g.save();g.translate(X,Y);g.rotate(o.a);
  if(sharp){g.globalAlpha=.5;g.fillStyle='#ffe58a55';ell(g,-len*.4,0,len*.7,T*.06);g.globalAlpha=1}
  g.strokeStyle=sharp?'#7a4a12':'#6b4423';g.lineWidth=Math.max(1.5,T*.035);g.beginPath();g.moveTo(-len,0);g.lineTo(0,0);g.stroke();
  g.fillStyle=sharp?'#ffd65a':'#cfd6dc';g.beginPath();g.moveTo(T*.09,0);g.lineTo(-T*.02,-T*.045);g.lineTo(-T*.02,T*.045);g.fill();
  g.fillStyle=sharp?'#c4302b':'#f4f1e8';for(const s2 of[-1,1]){g.beginPath();g.moveTo(-len+T*.1,0);g.lineTo(-len,s2*T*.05);g.lineTo(-len-T*.03,s2*T*.05);g.lineTo(-len+T*.04,0);g.fill()}
  g.restore();return}
 if(o.k==='ballista'){const dr=o.br===0,len=T*(dr?.62:.48);trail(dr?'#ff7a5a':'#e8dcc0',T*.05);
  g.save();g.translate(X,Y);g.rotate(o.a);g.fillStyle='#0003';g.fillRect(-len,T*.05,len,T*.05);
  g.strokeStyle=dr?'#7a1f1f':'#5a3a18';g.lineWidth=Math.max(2,T*.07);g.beginPath();g.moveTo(-len,0);g.lineTo(0,0);g.stroke();
  g.fillStyle='#d9dde2';g.beginPath();g.moveTo(T*.16,0);g.lineTo(-T*.02,-T*.08);g.lineTo(T*.02,0);g.lineTo(-T*.02,T*.08);g.fill();
  if(dr){g.fillStyle='#b8bec6';for(const s2 of[-1,1]){g.beginPath();g.moveTo(-T*.02,s2*T*.08);g.lineTo(-T*.1,s2*T*.12);g.lineTo(-T*.06,s2*T*.04);g.fill()}}
  g.fillStyle=dr?'#e0503c':'#c9a24a';for(const s2 of[-1,1]){g.beginPath();g.moveTo(-len+T*.14,0);g.lineTo(-len,s2*T*.09);g.lineTo(-len+T*.02,0);g.fill()}
  g.restore();return}
 if(o.k==='cannon'){const big=o.br===0,rap=o.br===1,r=T*(big?.13:rap?.07:.095);
  if(Math.random()<.5)puff(o.x,Y/T,'#6a625acc',1,.2,big?.07:.05,.5,-.3);
  g.fillStyle='#14161a';circ(g,X,Y,r);g.fillStyle='#4a4f58';circ(g,X-r*.3,Y-r*.3,r*.45);g.fillStyle='#ffffff55';circ(g,X-r*.4,Y-r*.4,r*.18);
  if(big){g.fillStyle='#ffb347';circ(g,X+r*.6,Y-r*.7,r*.25)}return}
 if(o.k==='mage'){
  if(o.L.burn){trail('#ff6a1a',T*.2);if(Math.random()<.7)puff(o.x,Y/T,Math.random()<.5?'#ffb347':'#ff5a1a',1,.4,.05,.3,-.6);glow(T*.36,'#fff6d0','#ff8a2a');g.fillStyle='#fff3c0';circ(g,X,Y,T*.08);return}
  if(o.L.sd){trail('#bfefff',T*.12);glow(T*.3,'#ffffff','#7fd8ff');g.save();g.translate(X,Y);g.rotate(o.a);g.fillStyle='#e8fbff';g.beginPath();g.moveTo(T*.18,0);g.lineTo(0,-T*.07);g.lineTo(-T*.14,0);g.lineTo(0,T*.07);g.fill();g.restore();if(Math.random()<.4)puff(o.x,Y/T,'#ffffff',1,.3,.03,.4);return}
  trail('#b77dff',T*.14);glow(T*.32,'#ffffff','#b77dff');g.fillStyle='#fff';circ(g,X,Y,T*.06);const sp=now/80;g.fillStyle='#f3e6ff';for(let i=0;i<3;i++){const a2=sp+i*2.1;circ(g,X+Math.cos(a2)*T*.16,Y+Math.sin(a2)*T*.16,T*.03)}return}}

// Hős rangja a kovácsműhelyben megvett felszerelés összesített szintje szerint (0 paraszt … 4 bajnok)
const heroRankOf=x=>Math.floor(heroLvOf(x)/2);const heroLv=()=>heroLvOf(SAVE.heroXp||0);
const heroRank=()=>heroRankOf(SAVE.heroXp||0);
const heroImgName=()=>(window.heroSkin&&heroSkin())||('hr'+heroRank());
// Hős, katonák és díszletek képei
const USPR={},DSPR={};
USPR.white={};function loadU(k){if(USPR[k])return;const im=new Image();im.onload=()=>{im.ok=1;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#ff6a5a';g.fillRect(0,0,c.width,c.height);USPR.white[k]=c};im.src=`assets/units/${k}.png?b=1797875267`;USPR[k]=im}
for(const k of['soldier','knight','berserker'])loadU(k);loadU(heroImgName());
{const names=['forest_tree','forest_bush','forest_rock','forest_stump','desert_cactus','desert_palm','desert_rock','desert_skull','snow_pine','snow_rock','snow_crystal','snow_bush'];let left=names.length;
 for(const k of names){const im=new Image();im.onload=im.onerror=()=>{im.ok=im.naturalWidth>0;if(--left===0&&typeof LV!=='undefined'&&LV&&cv.width){bg=drawBg()}};im.src=`assets/decor/${k}.png?b=1797875267`;DSPR[k]=im}}
// Talajtextúrák, vár és barlangok
const SCN={};
for(const k of['grass','grass2','sand','snow']){const im=new Image();im.onload=()=>{im.ok=1;if(typeof LV!=='undefined'&&LV&&cv.width)bg=drawBg()};im.src=`assets/ground/${k}.jpg?b=1797875267`;SCN[k]=im}
for(const w of['forest','desert','snow'])for(const t of['castle','cave']){const im=new Image();im.onload=()=>{im.ok=1;if(typeof LV!=='undefined'&&LV&&cv.width)bg=drawBg()};im.src=`assets/scene/${t}_${w}.png?b=1797875267`;SCN[t+'_'+w]=im}
const GROUND={forest:['grass','grass2'],desert:['sand'],snow:['snow']};
const DECOR={forest:{t:['forest_tree','forest_tree','forest_bush','forest_tree'],r:['forest_rock','forest_stump'],x:['forest_bush','forest_rock','forest_stump']},
 desert:{t:['desert_cactus','desert_palm','desert_cactus'],r:['desert_rock','desert_skull'],x:['desert_rock','desert_skull','desert_cactus']},
 snow:{t:['snow_pine','snow_pine','snow_bush'],r:['snow_rock','snow_crystal'],x:['snow_bush','snow_rock','snow_crystal']}};
function decoImg(W,kind,x,y){const L=DECOR[W]||DECOR.forest,a=L[kind],im=DSPR[a[(x*7+y*13)%a.length]];return im&&im.ok?im:null}
// Festett szörnyképek + előre elkészített fehér (találat) és kék (fagyás) változat
// Szörnyképek lusta betöltése (12-09): a kép csak akkor töltődik le, amikor egy pálya/lexikon/spawn kéri (wantE). Gyorsabb indulás.
window.EIMG_Q={};function lazyE(im,src,k){(EIMG_Q[k]=EIMG_Q[k]||[]).push([im,src])}
let _lexRT=0;function _eLoaded(){const b=window._bkE;if(b&&typeof drawEnemyIcon==='function'&&!document.getElementById('bk').hidden){try{b.gg.clearRect(0,0,120,110);drawEnemyIcon(b.gg,b.k,b.u)}catch(e){}}if(typeof screen!=='undefined'&&screen==='lex'&&typeof renderLex==='function'){clearTimeout(_lexRT);_lexRT=setTimeout(renderLex,150)}}
function wantE(k){if(!k)return;let q=EIMG_Q[k];if(!q){const a=typeof ESPR!=='undefined'&&ESPR[k],b=typeof EWI!=='undefined'&&EWI[k];for(const kk in EIMG_Q)if(EIMG_Q[kk].some(([im])=>im===a||im===b)){q=EIMG_Q[kk];k=kk;break}}
 if(!q)return;delete EIMG_Q[k];for(const[im,src]of q){im.addEventListener('load',_eLoaded);im.src=src}}
// egy szörnyfajta és minden, amit idézhet / amivé szétesik
function wantEAll(k,seen){seen=seen||new Set();if(!k||seen.has(k))return;seen.add(k);wantE(k);const E=typeof ED!=='undefined'&&ED[k];if(!E)return;
 for(const x of[E.minion,E.burstK,E.burst,E.split?(E.splitK||'mini'):null,E.summon?(E.summonK||'imp'):null])if(x)wantEAll(x,seen)}
function wantLevel(lv){if(!lv||!lv.waves)return;const s=new Set();for(const w of lv.waves)for(const g of parseWave(w))wantEAll(g[0],s)}
const ESPR={},EBOX={bat:4.1,dragon:3.5,worm:3.1,slime:3,mini:3.2,troll:3.1,golem:3.1,colossus:3.1,ork:3.2,icedrake:3.5,icebear:3.2,yeti:3.1,boar:2.2,sled:3.5};
for(const k of Object.keys(ED)){const im=new Image();im.onload=()=>{const mk=c=>{const cv2=document.createElement('canvas');cv2.width=im.width;cv2.height=im.height;const g=cv2.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,cv2.width,cv2.height);return cv2};
 im.white=mk('#ffffff');im.ice=mk('#8fdcff');im.hf=.9;try{const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.drawImage(im,0,0,48,48);const d=g.getImageData(0,0,48,48).data;let top=48;for(let i=0;i<48*48;i++)if(d[i*4+3]>60){top=Math.floor(i/48);break}im.hf=(48-top)/48;let l=48,r=0;for(let i=0;i<48*48;i++)if(d[i*4+3]>60){const x=i%48;if(x<l)l=x;if(x>r)r=x}im.wf=(r-l+1)/48}catch(e){}im.ok=1};im.onerror=()=>{if(!im.rt){im.rt=1;setTimeout(()=>{im.src=`assets/enemies/${k}.webp?r=${Date.now()}`},400)}};lazyE(im,`assets/enemies/${k}.webp?b=1797875267`,k);ESPR[k]=im}
// Sétáló szörnyek képsorból (6 kocka, jobbra néznek)
const EWALK={entlord:[160,154,147],worm:[171,152,147],wolf:[205,129,160],goblin:[169,133,126],ork:[134,150,147],thief:[202,152,144],golem:[153,152,156],colossus:[167,152,159],treant:[148,150,141],dragon:[203,152,140],mini:[143,91,94],bat:[213,152,156],imp:[168,152,158],necro:[155,151,147],priest:[140,149,136],shaman:[172,152,155],knight:[135,146,138],troll:[146,142,140],slime:[238,152,156],rider:[116,140,141],boar:[150,160,141],frostgob:[134,154,163],sled:[178,152,155],icebear:[179,152,160],yeti:[140,152,146],icemage:[147,152,147],icedrake:[215,152,128]},EWI={};

for(const k in EWALK){const im=new Image();im.onload=()=>{const mk=c=>{const v=document.createElement('canvas');v.width=im.width;v.height=im.height;const x=v.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.width,v.height);return v};im.white=mk('#fff');im.ice=mk('#8fdcff');im.n=Math.max(1,Math.round(im.width/EWALK[k][0]));im.ok=1};im.onerror=()=>{if(!im.rt){im.rt=1;setTimeout(()=>{im.src=`assets/enemies/${k}_w.webp?r=${Date.now()}`},400)}};lazyE(im,`assets/enemies/${k}_w.webp?b=1797875267`,k);EWI[k]=im}
function drawEnemySprite(e,d,g,U,now,X,Y,Y0,r,im){const WI=EWI[e.k],anim=!!(WI&&WI.ok);const k=e.k,box=r*(EBOX[k]||3.4),still=e.stun>0||e.frz>0||e.block;
 const rot=d.fly||still||anim?0:Math.sin((e.d||0)*9)*.07,sy=anim?1:d.fly?1+Math.sin(now/90+(e.d||0)*7)*.07:1+(still?0:Math.abs(Math.sin((e.d||0)*9))*.05-.025),
  bottom=(d.fly?Y+box*.45:Y0+r*.9-(Y0-Y))-(e.jy||0)*U,flip=anim?((e.vx||0)<-.05?-1:1):k==='wolf'||k==='thief'?(e.vx>.2?-1:1):1;
 const lb=e.sw>0&&e.block?Math.sin((1-e.sw/.3)*Math.PI):0,lx=lb?(e.block.x-e.x):0,ly=lb?(e.block.y-e.y):0,lL=Math.hypot(lx,ly)||1;
 const hk=e.hf>0?e.hf/.12:0,rcx=hk&&e.rc?-(e.vx||0)*e.rc*T*hk:0,rcy=hk&&e.rc?-(e.vy||0)*e.rc*T*hk:0;g.save();g.translate(X+lx/lL*lb*T*.13+rcx,bottom+ly/lL*lb*T*.13+rcy);g.rotate(rot+lb*.18*(lx<0?-1:1));g.scale(flip*(1+.1*hk),sy*(1-.08*hk));
 if(anim){const [fw,fh,fg]=EWALK[k],sc=d.fly&&im.wf?box*im.wf/(fw*.92):box*(im.hf||.9)/fg,w=fw*sc,h=fh*sc,f=d.fly?Math.floor(now/90+(e.d||0)*3)%(WI.n||6):still?0:Math.floor((e.d||0)*(d.boss?4:7))%(WI.n||6),a2=window.ANIM2&&ANIM2.on(k),st=window.ANIM2&&ANIM2.sheet(e,k),SI=st?st.im:WI,ff=st?st.f:f,FW=st?st.fw:fw,FH=st?st.fh:fh,W2=FW*sc,H2=FH*sc,dr=src=>a2&&!st?ANIM2.draw(g,src,f,fw,fh,w,h,e,d,now):g.drawImage(src,ff*FW,0,FW,FH,-W2/2,-H2,W2,H2);if((a2||window.ANIM2&&ANIM2.has(k))&&U===T)e._an={f,fw,fh,w,h,U,sc,flip,bx:X/U,by:bottom/U};dr(SI);
  if(e.frz>0){g.globalAlpha*=.55;dr(SI.ice)}if(e.hf>0){g.globalAlpha=Math.min(1,e.hf*7)*.8*(e._fa??1);dr(SI.white)}}
 else{g.drawImage(im,-box/2,-box,box,box);
 if(e.frz>0){g.globalAlpha*=.55;g.drawImage(im.ice,-box/2,-box,box,box)}
 if(e.hf>0){g.globalAlpha=Math.min(1,e.hf*7)*.8*(e._fa??1);g.drawImage(im.white,-box/2,-box,box,box)}}
 g.restore();g.globalAlpha=(d.stealth&&!e.seen?.3:1)*(e._fa??1);
 const top=bottom-box*(im.hf||.9)*sy;
 if(e.slow>0){g.strokeStyle='#9fd4ffcc';g.lineWidth=Math.max(1.5,U*.04);g.beginPath();g.ellipse(X,Y0+r*.85,r*1.1,r*.4,0,0,7);g.stroke()}
 if(e.burn>0){g.fillStyle='#ff8a2a';for(let i=0;i<3;i++){const a=now/150+i*2.1;circ(g,X+Math.cos(a)*r*.7,(top+bottom)/2+Math.sin(a*1.7)*r*.3,r*.15)}}
 if(e.stun>0){g.fillStyle='#fff27a';for(let i=0;i<3;i++){const a=now/200+i*2.1;circ(g,X+Math.cos(a)*r*.8,top-r*.15+Math.sin(a)*r*.2,r*.1)}}
 if(e.frz>0){g.fillStyle='#e8fbffcc';for(const[a,b]of[[-.5,.2],[.45,.35],[0,.6]]){const px=X+r*a,py=bottom-box*.2*b-r*.2;g.beginPath();g.moveTo(px,py-r*.4);g.lineTo(px+r*.15,py);g.lineTo(px-r*.15,py);g.fill()}}
 if(e.hp<e.max){const w=Math.max(U*.5,r*2),h=Math.max(3,U*.08),hy=top-h*1.8;g.fillStyle='#000a';g.fillRect(X-w/2-1,hy-1,w+2,h+2);g.fillStyle=e.hp/e.max>.4?'#7ddc4c':'#e0503c';g.fillRect(X-w/2,hy,w*Math.max(0,e.hp/e.max),h)}
 g.globalAlpha=1}

// Ellenség rajza; g/U megadásával máshova (pl. az ellenségkönyvbe) is rajzolható
function drawEnemy(e,g,U,now){g=g||cx;U=U||T;now=now||0;if(e.cv&&g===cx)return;const em=e.r&&e.r.caveD&&g===cx?Math.min(1,(e.d-e.r.caveD)/.5):1;if(em<1){g.save();g.globalAlpha*=Math.max(0,em);drawEnemy0(e,g,U,now);g.restore();return}drawEnemy0(e,g,U,now)}
function drawEnemy0(e,g,U,now){if(e.hide>0)return;const d=ED[e.k],X=e.x*U,Y0=e.y*U,r=d.sz*U,k=e.k;
 // a barlangból előjövet fokozatosan válik láthatóvá
 const fadeIn=g===cx&&e.r?Math.max(0,Math.min(1,((e.d||0)-(d.fly?.1:.85))/(d.fly?.5:.75))):1;if(fadeIn<=0)return;e._fa=fadeIn;g.globalAlpha=fadeIn;
 if(e.under>0){if(window.BURROW_DRAW&&BURROW_DRAW(g,e,X,Y0,r))return;g.fillStyle='#7a5a32';ell(g,X,Y0+r*.3,r*1.15,r*.45);g.fillStyle='#c49a62';ell(g,X-r*.25,Y0+r*.12,r*.6,r*.22);return}
 g.globalAlpha=d.stealth&&!e.seen?.3:1;
 const bob=d.fly||e.stun>0||e.frz>0||e.block?0:Math.abs(Math.sin((e.d||0)*9))*r*.22,Y=(d.fly?Y0-U*.32+Math.sin(now/160+(e.d||0)*3)*U*.03:Y0)-bob;
 g.fillStyle='#0004';ell(g,X,Y0+r*.85,r*(d.fly?.6:.9),r*(d.fly?.22:.32));
 {const im=ESPR[k];if(im&&im.ok)return drawEnemySprite(e,d,g,U,now,X,Y,Y0,r,im)}
 if(d.fly){const fl=Math.sin(now/90+e.d*7)*.4;g.fillStyle=d.dk;for(const s of[-1,1]){g.beginPath();g.moveTo(X+s*r*.45,Y-r*.1);g.lineTo(X+s*r*1.95,Y-r*(.75+fl));g.lineTo(X+s*r*1.6,Y+r*.15);g.lineTo(X+s*r*1.2,Y-r*.05);g.lineTo(X+s*r*.9,Y+r*.4);g.closePath();g.fill()}}
 g.fillStyle=d.dk;
 if(k=='goblin'||k=='thief'){g.beginPath();g.moveTo(X-r*.7,Y-r*.2);g.lineTo(X-r*1.35,Y-r*.6);g.lineTo(X-r*.6,Y+r*.15);g.moveTo(X+r*.7,Y-r*.2);g.lineTo(X+r*1.35,Y-r*.6);g.lineTo(X+r*.6,Y+r*.15);g.fill()}
 if(k=='wolf'||k=='bat'){g.beginPath();g.moveTo(X-r*.75,Y-r*.4);g.lineTo(X-r*.5,Y-r*1.25);g.lineTo(X-r*.1,Y-r*.8);g.moveTo(X+r*.75,Y-r*.4);g.lineTo(X+r*.5,Y-r*1.25);g.lineTo(X+r*.1,Y-r*.8);g.fill()}
 if(k=='troll'||k=='dragon'||k=='colossus'){g.fillStyle=k=='colossus'?'#e6f7ff':'#e8dcc0';g.beginPath();g.moveTo(X-r*.6,Y-r*.6);g.lineTo(X-r*.85,Y-r*1.3);g.lineTo(X-r*.25,Y-r*.85);g.moveTo(X+r*.6,Y-r*.6);g.lineTo(X+r*.85,Y-r*1.3);g.lineTo(X+r*.25,Y-r*.85);g.fill()}
 if(k=='shaman'){const fc=['#e0503c','#ffd65a','#3fa0e0'];for(let i=0;i<3;i++){g.fillStyle=fc[i];ell(g,X+(i-1)*r*.4,Y-r*1.05,r*.12,r*.38)}}
 if(k=='knight'){g.fillStyle='#c4302b';ell(g,X,Y-r*1.05,r*.16,r*.4)}
 if(k=='slime'||k=='mini'){g.fillStyle=d.dk;ell(g,X,Y+r*.1,r*1.12,r*.92);g.fillStyle=d.col;ell(g,X-r*.05,Y+r*.05,r,r*.82);g.fillStyle='#ffffff55';ell(g,X-r*.35,Y-r*.3,r*.28,r*.16)}
 else{g.fillStyle=d.dk;circ(g,X,Y,r);g.fillStyle=d.col;circ(g,X-r*.06,Y-r*.06,r*.88);g.fillStyle='#ffffff2a';circ(g,X-r*.3,Y-r*.35,r*.3)}
 if(k=='worm'){g.fillStyle=d.dk;for(let i=1;i<=2;i++)circ(g,X-e.vx*r*i*.9,Y-e.vy*r*i*.9+r*.2,r*(.7-i*.12))}
 if(k=='colossus'){g.fillStyle='#e6f7ff';for(const[a,b]of[[-.5,.4],[.45,.3],[.05,.6]]){g.beginPath();g.moveTo(X+r*a,Y+r*b-r*.35);g.lineTo(X+r*a+r*.14,Y+r*b);g.lineTo(X+r*a-r*.14,Y+r*b);g.fill()}}
 if(k=='thief'){g.fillStyle='#1b1c28';g.beginPath();g.arc(X,Y-r*.05,r*.92,Math.PI*1.05,Math.PI*1.95);g.lineTo(X,Y-r*1.25);g.fill()}
 if(k=='wolf'){g.fillStyle='#c9cbd2';ell(g,X+e.vx*r*.3,Y+r*.35,r*.42,r*.3);g.fillStyle='#222';circ(g,X+e.vx*r*.3,Y+r*.25,r*.12)}
 const ex=e.vx*r*.18,ey=e.vy*r*.18;
 if(k=='knight'){g.fillStyle='#2a2f35';g.fillRect(X-r*.6,Y-r*.25,r*1.2,r*.24);g.fillStyle='#ffd65a';circ(g,X-r*.3+ex,Y-r*.13,r*.08);circ(g,X+r*.3+ex,Y-r*.13,r*.08)}
 else{const pupil=k=='troll'||k=='dragon'?'#b3261e':k=='thief'?'#ffd65a':k=='colossus'?'#1f6f99':'#1b1b1b',white=k=='thief'?'#1b1c28':'#fff';
  for(const s of[-1,1]){g.fillStyle=white;circ(g,X+s*r*.34+ex*.5,Y-r*.12+ey*.5,r*.24);g.fillStyle=pupil;circ(g,X+s*r*.34+ex,Y-r*.12+ey,r*.12)}}
 if(k=='ork'||k=='troll'||k=='worm'){g.fillStyle='#f1ead6';for(const s of[-1,1]){g.beginPath();g.moveTo(X+s*r*.42,Y+r*.35);g.lineTo(X+s*r*.3,Y+r*.05);g.lineTo(X+s*r*.18,Y+r*.38);g.fill()}}
 if(k=='shaman'){g.strokeStyle='#5a3a18';g.lineWidth=U*.035;g.beginPath();g.moveTo(X+r*.95,Y+r*.8);g.lineTo(X+r*1.1,Y-r*.9);g.stroke();g.fillStyle='#7dff9a';circ(g,X+r*1.1,Y-r*.95,r*.16)}
 if(e.slow>0){g.strokeStyle='#9fd4ffcc';g.lineWidth=Math.max(1.5,U*.04);g.beginPath();g.arc(X,Y,r*1.18,0,7);g.stroke()}
 if(e.burn>0){g.fillStyle='#ff8a2a';for(let i=0;i<3;i++){const a=now/150+i*2.1;circ(g,X+Math.cos(a)*r*.7,Y-r*.6+Math.sin(a*1.7)*r*.2,r*.13)}}
 if(e.stun>0){g.fillStyle='#fff27a';for(let i=0;i<3;i++){const a=now/200+i*2.1;circ(g,X+Math.cos(a)*r*.8,Y-r*1.1+Math.sin(a)*r*.2,r*.1)}}
 if(e.hf>0){g.globalAlpha=Math.min(1,e.hf*7)*.75;g.fillStyle='#fff';circ(g,X,Y,r*1.02);g.globalAlpha=d.stealth&&!e.seen?.3:1}
 if(e.frz>0){g.fillStyle='#bfefffaa';g.strokeStyle='#ffffff';g.lineWidth=1.5;g.beginPath();g.rect(X-r*1.15,Y-r*1.15,r*2.3,r*2.3);g.fill();g.stroke()}
 if(e.hp<e.max){const w=Math.max(U*.5,r*2),h=Math.max(3,U*.08);g.fillStyle='#000a';g.fillRect(X-w/2,Y-r-h*2.4,w,h);g.fillStyle=e.hp/e.max>.4?'#7ddc4c':'#e0503c';g.fillRect(X-w/2,Y-r-h*2.4,w*Math.max(0,e.hp/e.max),h)}
 g.globalAlpha=1}

function drawSoldier(s,arm,kind){const X=s.x*T,Y=s.y*T,r=T*.15,g=cx;
 {const hk='s_'+(kind||'soldier');if(typeof hsReady==='function'&&hsReady(hk)){const box=T*(kind==='soldier'?.62:.68),dx=s.x-(s._lx??s.x),dy=s.y-(s._ly??s.y);s._lx=s.x;s._ly=s.y;const mv=Math.hypot(dx,dy)>.001;if(Math.abs(dx)>.002)s._f=dx<0?-1:1;
  const eng=!!(s.tg&&!s.tg.gone&&Math.hypot(s.tg.x-s.x,s.tg.y-s.y)<.45),f=s.sw>0?((1-s.sw/.28)<.45?8:9):eng&&(s.cd||0)<.25?7:eng?6:mv?1+Math.floor(performance.now()/120+s.x*7)%4:0,fl=eng?(s.tg.x<s.x?-1:1):(s._f||1);
  g.fillStyle='#0005';ell(g,X,Y+r*.9,r*1.05,r*.34);drawHS(g,hk,X,Y+r*1.05,box,fl,f,s.hf);
  if(s.hp<s.max){const w=T*.34,h=Math.max(2,T*.05),hy=Y+r*1.05-box*1.05;g.fillStyle='#000a';g.fillRect(X-w/2,hy,w,h);g.fillStyle='#5ab0ff';g.fillRect(X-w/2,hy,w*s.hp/s.max,h)}return}}
 {const im=USPR[kind||'soldier'];if(im&&im.ok){const box=T*(kind==='soldier'?.66:.72),fight=s.tg&&!s.tg.gone&&Math.hypot(s.tg.x-s.x,s.tg.y-s.y)<.4,rot=fight?Math.sin(performance.now()/90+s.x*9)*.12:0;g.fillStyle='#0005';ell(g,X,Y+r*.9,r*1.05,r*.34);const P=atkPose(s.cd||0,s.sw||0,.28,fight),ldx=s.tg?(s.tg.x-s.x):0,ldy=s.tg?(s.tg.y-s.y):0,ll=Math.hypot(ldx,ldy)||1;g.save();g.translate(X+ldx/ll*P.off*T*.8,Y+r*1.05+ldy/ll*P.off*T*.8);g.rotate((fight?rot*.4:0)+(s.tg&&s.tg.x<s.x-.05?-1:1)*P.rot);if(s.tg&&s.tg.x<s.x-.05)g.scale(-1,1);g.scale(2-P.sq,P.sq);g.drawImage(im,-box/2,-box,box,box);if(s.hf>0){g.globalAlpha=Math.min(1,s.hf*6)*.7;g.drawImage(USPR.white[kind||'soldier']||im,-box/2,-box,box,box);g.globalAlpha=1}g.restore();
  if(s.hp<s.max){const w=T*.34,h=Math.max(2,T*.05),hy=Y+r*1.05-box*.95;g.fillStyle='#000a';g.fillRect(X-w/2,hy,w,h);g.fillStyle='#5ab0ff';g.fillRect(X-w/2,hy,w*s.hp/s.max,h)}return}}
 g.fillStyle='#0004';ell(g,X,Y+r*.9,r*.9,r*.3);g.fillStyle=arm?'#6f7a86':'#24456e';circ(g,X,Y,r);g.fillStyle=arm?'#c4ccd4':'#3d6fb8';circ(g,X-r*.1,Y-r*.1,r*.8);
 g.fillStyle='#9aa3ad';g.beginPath();g.arc(X,Y-r*.2,r*.75,Math.PI,0);g.fill();
 g.strokeStyle='#e6e6e6';g.lineWidth=Math.max(1.5,T*.03);g.beginPath();g.moveTo(X+r*.8,Y+r*.4);g.lineTo(X+r*1.4,Y-r*.6);g.stroke();
 if(s.hp<s.max){const w=T*.34,h=Math.max(2,T*.05);g.fillStyle='#000a';g.fillRect(X-w/2,Y-r-h*2.5,w,h);g.fillStyle='#5ab0ff';g.fillRect(X-w/2,Y-r-h*2.5,w*s.hp/s.max,h)}}

function draw(now){const zz0=typeof ZM!=='undefined'?ZM:{z:1,x:0,y:0},sk=S&&S.shk>0&&SAVE.settings.shake!==false?(S.shkP||0)*T*.25*Math.min(1,S.shk*4):0,zz={z:zz0.z,x:zz0.x+(Math.random()-.5)*2*sk,y:zz0.y+(Math.random()-.5)*2*sk};cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);if(zz.z>1.001){cx.setTransform(DPR,0,0,DPR,0,DPR*OY);cx.fillStyle='#1a120a';cx.fillRect(0,0,COLS*T,ROWS*T)}cx.setTransform(DPR*zz.z,0,0,DPR*zz.z,DPR*zz.x,DPR*(zz.y+OY));if(bg)cx.drawImage(bg,0,0,COLS*T,ROWS*T);
 const s=S.sel;
 {const cheap=Math.min(...Object.values(TD).filter(d=>CUR>=d.unlock).map(d=>M.price(d.cost))),can=S.gold>=cheap&&!S.over,p=.5+.5*Math.sin(now/600);
  if(can)for(const o of SPOTS){if(S.towers.some(t=>t.x===o.x&&t.y===o.y)||(s&&!s.t&&s.x===o.x&&s.y===o.y))continue;cx.strokeStyle=`rgba(255,220,120,${.18+.17*p})`;cx.lineWidth=Math.max(1.5,T*.035);cx.beginPath();cx.ellipse((o.x+.5)*T,(o.y+.58)*T,T*.47,T*.33,0,0,7);cx.stroke()}}
 if(s&&!s.t){const X=(s.x+.5)*T,Y=(s.y+.58)*T,p=.5+.5*Math.sin(now/170);cx.fillStyle=`rgba(255,214,90,${.18+.12*p})`;ell(cx,X,Y,T*.46,T*.32);cx.strokeStyle='#ffd65a';cx.lineWidth=2.5+p*1.5;cx.beginPath();cx.ellipse(X,Y,T*.48,T*.34,0,0,7);cx.stroke()}
 if(s&&s.t){cx.fillStyle='#ffffff1c';cx.strokeStyle='#ffffffaa';cx.lineWidth=2;cx.beginPath();cx.arc((s.t.x+.5)*T,(s.t.y+.5)*T,range(s.t)*T,0,7);cx.fill();cx.stroke();
  if(s.t.rally){cx.strokeStyle='#ffd65a';cx.setLineDash([4,4]);cx.beginPath();cx.arc(s.t.rally.x*T,s.t.rally.y*T,T*.45,0,7);cx.stroke();cx.setLineDash([])}}
 if(window.AMB&&AMB.T&&AMB.on(LV))AMB.ground(now);
 if(window.TFX)TFX.ground(now);
 const items=[];
 for(const t of S.towers){items.push({y:t.y+.5,f:()=>drawTower(t,now)});if(t.sold)for(const so of t.sold)if(!so.dead)items.push({y:so.y,f:()=>drawSoldier(so,stat(t).arm,t.l===3?(t.br===2?'shadow':t.br?'berserker':'knight'):'soldier')})}
 if(S.hero&&!S.hero.dead)items.push({y:S.hero.y,f:()=>drawHero(now)});
 for(const e of S.enemies)items.push({y:e.y+(ED[e.k].fly?100:0),f:()=>drawEnemy(e,cx,T,now)});
 drawFlag(now);
 items.sort((a,b)=>a.y-b.y).forEach(i=>i.f());
 drawParts();
 for(const o of S.shots)drawShot(o,now);
 if(S.storm>0){const a=Math.min(1,S.storm)*.28;cx.fillStyle=`rgba(214,170,100,${a})`;cx.fillRect(0,0,COLS*T,ROWS*T);cx.strokeStyle=`rgba(255,230,180,${a*1.6})`;cx.lineWidth=1.5;for(let i=0;i<30;i++){const y=((i*37+now/4)%(ROWS*T)),x=((i*91+now/2)%(COLS*T+80))-40;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+40,y+6);cx.stroke()}}
 if(window.BFX)BFX.draw(now);
 tutDraw(now);
 drawWeather(now);
 if(S.bossIn>0){const a=Math.min(1,S.bossIn/.6)*(.4+.15*Math.sin(now/90)),gr=cx.createRadialGradient(COLS*T/2,ROWS*T/2,Math.max(COLS,ROWS)*T*.22,COLS*T/2,ROWS*T/2,Math.max(COLS,ROWS)*T*.5);gr.addColorStop(0,'rgba(200,30,20,0)');gr.addColorStop(1,`rgba(200,30,20,${a})`);cx.fillStyle=gr;cx.fillRect(0,0,COLS*T,ROWS*T)}
 if(S.flash>0){cx.fillStyle=`rgba(255,246,214,${Math.min(.55,S.flash*1.6)})`;cx.fillRect(0,0,COLS*T,ROWS*T)}
 for(const f of S.fx)if(f.meteor)drawMeteor(f);
 for(const f of S.fx){if(f.meteor)continue;const a=Math.max(0,1-f.t/f.life);cx.globalAlpha=a;
  if(f.bolt){cx.lineCap='round';cx.globalAlpha=a*.35;cx.strokeStyle=f.col||'#bfe9ff';cx.lineWidth=T*.22;cx.beginPath();f.bolt.forEach((p,i)=>i?cx.lineTo(p.x*T,p.y*T):cx.moveTo(p.x*T,p.y*T));cx.stroke();cx.globalAlpha=a;cx.strokeStyle=f.col||'#bfe9ff';cx.lineWidth=Math.max(2,T*.06)*a+1;cx.lineJoin='round';cx.beginPath();f.bolt.forEach((p,i)=>i?cx.lineTo(p.x*T,p.y*T):cx.moveTo(p.x*T,p.y*T));cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=1;cx.stroke()}
  else if(f.slash){const p=f.t/f.life;cx.save();cx.translate(f.x*T,f.y*T);cx.rotate(f.a);cx.strokeStyle='#fffbe6';cx.lineCap='round';cx.lineWidth=T*.07*(1-p)+1;cx.beginPath();cx.arc(0,0,T*.24,-1.3+p*1.2,-.2+p*1.4);cx.stroke();cx.strokeStyle='#ffd65a';cx.lineWidth=T*.03;cx.beginPath();cx.arc(0,0,T*.3,-1.2+p*1.2,-.3+p*1.4);cx.stroke();cx.restore()}
  else if(f.corpse){const im=ESPR[f.corpse],d=ED[f.corpse],r=T*d.sz,box=r*(EBOX[f.corpse]||3.4),p=f.t/f.life;cx.globalAlpha=a*.9;cx.save();cx.translate(f.x*T,f.y*T+r*.9);cx.scale(f.fl,1);cx.rotate(p*1.35);cx.scale(1,1-p*.35);cx.drawImage(im,-box/2,-box,box,box);cx.globalAlpha=a*.5;cx.drawImage(im.white,-box/2,-box,box,box);cx.restore()}
  else if(f.ring){cx.strokeStyle=f.col||'#ffb347';cx.lineWidth=T*.08*a+1;cx.beginPath();cx.arc(f.x*T,f.y*T,f.r*T*(.4+.6*f.t/f.life),0,7);cx.stroke()}
  else if(f.dmgn){cx.font=`900 ${Math.round(T*.24)}px Nunito,sans-serif`;cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='#000c';const yy=(f.y-f.t*.9)*T;cx.strokeText(f.txt,f.x*T,yy);cx.fillStyle=f.col;cx.fillText(f.txt,f.x*T,yy)}
  else if(f.wrap){cx.globalAlpha=Math.min(1,a*2.5);cx.font=`900 ${Math.round(T*.5)}px Nunito,sans-serif`;cx.textAlign='center';const words=String(f.txt??'').split(' '),lines=[];let ln='';for(const w of words){const t=ln?ln+' '+w:w;if(cx.measureText(t).width>COLS*T*.84&&ln){lines.push(ln);ln=w}else ln=t}lines.push(ln);
   const lh=T*.62,y0=f.y*T-lh*.75;cx.fillStyle='#1a0d08d9';cx.fillRect(0,y0,COLS*T,lh*lines.length+lh*.5);cx.fillStyle='#ff8a6a';cx.fillRect(0,y0,COLS*T,3);cx.fillRect(0,y0+lh*lines.length+lh*.5-3,COLS*T,3);
   lines.forEach((l,i)=>{const y=f.y*T+i*lh;cx.fillStyle='#ffe3d6';cx.fillText(l,COLS*T/2,y)})}
  else{cx.font=`800 ${Math.round(T*(f.big?.42:.3))}px Nunito,sans-serif`;cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='#000a';cx.strokeText(f.txt,f.x*T,(f.y-f.t*.6)*T);cx.fillStyle=f.col;cx.fillText(f.txt,f.x*T,(f.y-f.t*.6)*T)}
  cx.globalAlpha=1}}
