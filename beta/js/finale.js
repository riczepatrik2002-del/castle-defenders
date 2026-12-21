// Várvédők – III. fejezet fináléja (90. pálya, id: void-10): Hazatérés
// Az 1. pálya erdei útja elátkozott változatban (vörös ég, parázs), a hullámok és az erő a 90. pályáé maradnak.
// Szirka, az Árnyékkirálynő 3 fázisban:
//   1. fázis (100–66%): a megszokott árnyhullám (chapter3.js).
//   2. fázis (66%): „Az Árnyékkirálynő haragja” – árnykutyákat és ürességlovagokat idéz, 30%-kal gyorsabb.
//   3. fázis (33%): Malgor megérkezik. Ha megbíztál benne (SAVE.malgor!=='no'): a vár mellett áll, 4 mp-enként vörös villámmal
//      sújtja Szirkát (a max. életerő 3%-a + kábítás), és felszabadítja a megbénított tornyokat.
//      Ha nem: a kapunál jelenik meg, egyszer 15%-ot gyógyít Szirkán, 6 mp-enként 2 tornyot megbénít, 8 mp-enként 2 lidércet idéz.
(function(){
const ID='void-10',FIN=()=>typeof LV!=='undefined'&&LV&&LV.id===ID;
// pálya: az 1. pálya elrendezése
{const L=LEVELS.find(l=>l.id===ID),F=LEVELS.find(l=>l.id==='forest-1');
 if(L&&F){L.world='forest';L.cursed=1;L.path=JSON.parse(JSON.stringify(F.path));delete L.paths;L.castle={...F.castle};L.trees=JSON.parse(JSON.stringify(F.trees));L.rocks=JSON.parse(JSON.stringify(F.rocks));
  L.waves=L.waves.map(w=>(Array.isArray(w)?w:parseWave(w)).map(g=>[g[0],g[1],g[2]]))}}
HSHEETS.malgor={src:'assets/units/hs_malgor.png?b=1797881626',fw:405,fh:237,fig:171}; // 10 kocka: 0 áll, 1–4 lép, 5 áll, 6–9 varázsol
const spawnNear=(k,e,n)=>{for(let i=0;i<n;i++)spawn(k,e.r,Math.max(0,e.d-.35-i*.3),hpScale(k,S.wave))};
// szövegek: [2. fázis, 3. fázis – melléd áll, 3. fázis – elárul, Malgor villáma]
const TX={hu:['Az Árnyékkirálynő haragja!','Malgor melléd áll!','Malgor elárult!','Malgor villáma!'],en:['The Shadow Queen’s fury!','Malgor stands with you!','Malgor betrayed you!','Malgor’s bolt!'],
 de:['Der Zorn der Schattenkönigin!','Malgor steht dir bei!','Malgor hat dich verraten!','Malgors Blitz!'],es:['¡La furia de la Reina de las Sombras!','¡Malgor lucha a tu lado!','¡Malgor te ha traicionado!','¡Rayo de Malgor!'],
 fr:['La fureur de la Reine des Ombres !','Malgor se range à tes côtés !','Malgor t’a trahi !','L’éclair de Malgor !'],it:['La furia della Regina delle Ombre!','Malgor è al tuo fianco!','Malgor ti ha tradito!','Il fulmine di Malgor!'],
 pt:['A fúria da Rainha das Sombras!','Malgor está ao seu lado!','Malgor traiu você!','O raio de Malgor!'],nl:['De woede van de Schaduwkoningin!','Malgor staat aan je zijde!','Malgor heeft je verraden!','Malgors bliksem!'],
 pl:['Gniew Królowej Cieni!','Malgor staje po twojej stronie!','Malgor cię zdradził!','Piorun Malgora!'],tr:['Gölge Kraliçesi’nin öfkesi!','Malgor senin yanında!','Malgor sana ihanet etti!','Malgor’un şimşeği!'],
 ru:['Ярость Королевы Теней!','Малгор на твоей стороне!','Малгор предал тебя!','Молния Малгора!'],ja:['影の女王の怒り！','マルゴルが味方についた！','マルゴルが裏切った！','マルゴルの雷！'],
 ko:['그림자 여왕의 분노!','말고르가 당신 편에 섰다!','말고르가 배신했다!','말고르의 번개!'],zh:['暗影女王之怒！','马尔戈站在你这边！','马尔戈背叛了你！','马尔戈之雷！']};
const tx=()=>TX[lang]||TX.en;
// effektképek (átlátszó webp): Szirka haragja 8 kocka × 272, Malgor villáma 6 kocka × 362; vörös égbolt (multiply, sodródó csempe)
const img=s=>{const i=new Image();i.src='assets/fx/'+s;return i},SR=img('szirkarage.webp'),MB=img('malgorbolt.webp'),RS=img('redsky.webp'),ok=i=>i.complete&&i.naturalWidth>0;
const banner=(s,col)=>{S.fx.push({x:COLS/2,y:ROWS*.38,txt:s,col,t:0,life:2.4,big:1});S.flash=.3;shake(.5,.3);sfx('horn')};
const towersNear=(x,y,n)=>S.towers.filter(t=>!(t.scream>0)).sort((a,b)=>Math.hypot(a.x+.5-x,a.y+.5-y)-Math.hypot(b.x+.5-x,b.y+.5-y)).slice(0,n);
function phase2(e){banner('⚡ '+tx()[0],'#ff7ad0');S.fx.push({rage:1,txt:'',x:e.x,y:e.y,t:0,life:.9});for(let i=0;i<24;i++)puff(e.x,e.y-.3,i%2?'#b040ff':'#ff3a6a',1,2.6,.08,.7,-.4);
 spawnNear('shadowhound',e,4);spawnNear('voidknight',e,2)}
function phase3(e){const trust=SAVE.malgor!=='no',c=LV.castle,p0=posAt(e.r,0);
 S.mal=trust?{trust,x:c.x+c.w+.4,y:c.y+.75,t:0,cd:1.2,f:0,cast:0}:{trust,x:Math.max(.6,Math.min(COLS-.6,p0.x+.9)),y:Math.max(1,p0.y+1.1),t:0,cd:2,cd2:4,f:0,cast:0};
 for(let i=0;i<30;i++)puff(S.mal.x,S.mal.y-.4,i%3?'#ff3a2a':'#1a0008',1,2.4,.08,.8,-.4);
 if(trust)banner('🔥 '+tx()[1],'#ff9a7a');else{banner('💀 '+tx()[2],'#ff4a4a');e.hp=Math.min(e.max,e.hp+e.max*.15);S.fx.push({ring:1,col:'#ff3a2a',x:e.x,y:e.y,r:1.4,t:0,life:.6})}}
const bolt=(a,b,col)=>{if(ok(MB))S.fx.push({mbolt:1,txt:'',x0:a.x,y0:a.y-.9,x1:b.x,y1:b.y-.3,t:0,life:.45});else S.fx.push({bolt:[{x:a.x,y:a.y-.9},{x:b.x,y:b.y-.3}],col,t:0,life:.4})};
const _u=update;update=function(dt){_u(dt);if(!S||S.over||!FIN())return;
 const q=S.enemies.find(e=>!e.gone&&e.k==='szirkaq');
 if(q){const f=q.hp/q.max;if(!q.ph2&&f<=.66){q.ph2=1;phase2(q)}if(!q.ph3&&f<=.33){q.ph3=1;phase3(q)}
  if(q.ph2&&!(q.stun>0)&&!(q.frz>0))q.d+=ED.szirkaq.sp*(q.spm||1)*.3*dt}
 const m=S.mal;if(!m)return;m.t+=dt;m.cast=Math.max(0,m.cast-dt);
 if(!q){if(!m.gone){m.gone=1;for(let i=0;i<20;i++)puff(m.x,m.y-.4,'#ff6a4a',1,2,.07,.7,-.4)}return}
 m.cd-=dt;
 if(m.trust){if(m.cd<=0){m.cd=4;m.cast=.6;const dmg=q.max*.03;hit(q,dmg,'magic');if(!q.gone)q.stun=Math.max(q.stun||0,.8);bolt(m,q,'#ff4a3a');sfx('lightning');
   S.fx.push({x:q.x,y:q.y-.9,txt:tx()[3],col:'#ff9a7a',t:0,life:1.2});for(const t of S.towers)if(t.scream>0){t.scream=0;S.fx.push({ring:1,col:'#ff8a6a',x:t.x+.5,y:t.y+.5,r:.6,t:0,life:.4})}}}
 else{if(m.cd<=0){m.cd=6;m.cast=.6;for(const t of towersNear(q.x,q.y,2)){t.scream=3;t.scC='#ff3a2a';bolt(m,{x:t.x+.5,y:t.y+.6},'#ff2a2a')}sfx('lightning')}
  m.cd2-=dt;if(m.cd2<=0){m.cd2=8;m.cast=.6;spawnNear('voidwraith',q,2);puff(q.x,q.y,'#ff3a2a',10,1.6,.07,.5)}}};
// rajz: vörös ég, parázs, Malgor alakja
const _dw=drawWeather;drawWeather=function(now){_dw.apply(this,arguments);if(!S||!FIN())return;const g=cx;
 g.save();g.setTransform(1,0,0,1,0,0);const W=g.canvas.width,H=g.canvas.height;g.globalCompositeOperation='multiply';
 if(ok(RS)){g.globalAlpha=.5;const tl=Math.round(Math.max(W,H)*.9),ox=Math.round((now/90)%tl),oy=Math.round((now/260)%tl);for(let y=-oy;y<H;y+=tl)for(let x=-ox;x<W;x+=tl)g.drawImage(RS,x,y,tl,tl)}
 else{g.globalAlpha=.55;g.fillStyle='#b8302a';g.fillRect(0,0,W,H)}
 g.globalCompositeOperation='source-over';const pulse=.5+.5*Math.sin(now/1400);g.globalAlpha=.24+.05*pulse;const gr=g.createRadialGradient(W/2,H*.45,Math.min(W,H)*.25,W/2,H*.45,Math.max(W,H)*.7);
 gr.addColorStop(0,'#0000');gr.addColorStop(1,'#1a0004');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore();
 // parázs és lila foszlányok
 if(!S.paused&&Math.random()<.35)puff(Math.random()*COLS,ROWS+.2,Math.random()<.7?'#ff6a2a':'#b040ff',1,.6,.04,2.6,-1.1);
 for(const f of S.fx){
  if(f.rage&&ok(SR)){const k=Math.min(7,Math.floor(f.t/f.life*8)),cw=SR.naturalWidth/8,ch=SR.naturalHeight,w=T*3.4,h=w*ch/cw;g.drawImage(SR,k*cw,0,cw,ch,f.x*T-w/2,f.y*T-h*.72,w,h)}
  if(f.mbolt&&ok(MB)){const k=Math.min(5,Math.floor(f.t/f.life*6)),cw=MB.naturalWidth/6,ch=MB.naturalHeight,X0=f.x0*T,Y0=f.y0*T,dx=f.x1*T-X0,dy=f.y1*T-Y0,L=Math.hypot(dx,dy),sx=L/(cw*.86),sy=Math.min(sx,T*1.1/ch*1.6);
   g.save();g.translate(X0,Y0);g.rotate(Math.atan2(dy,dx));g.drawImage(MB,k*cw,0,cw,ch,-cw*.07*sx,-ch*.51*sy,cw*sx,ch*sy);g.restore()}}
 const m=S.mal;if(m&&!m.gone&&hsReady('malgor')){const X=m.x*T,Y=m.y*T,fr=m.cast>0?(m.cast>.3?8:9):(Math.floor(now/260)%2?0:5),ap=Math.min(1,m.t*2);
  g.save();g.globalAlpha=ap;const rg=g.createRadialGradient(X,Y-T*.4,0,X,Y-T*.4,T*.9);rg.addColorStop(0,m.trust?'#ff6a3a55':'#ff1a1a66');rg.addColorStop(1,'#0000');g.fillStyle=rg;g.fillRect(X-T,Y-T*1.4,T*2,T*2);
  drawHS(g,'malgor',X,Y,T*1.3,m.trust?-1:1,fr,0);g.restore()}};
// a pályán kívüli háttér (wrap) is vörösesre színezve
const _fa=fillAround;fillAround=function(){_fa.apply(this,arguments);try{if(FIN())wrap.style.background=wrap.style.background.replace(/linear-gradient\([^)]*\)\s*,\s*linear-gradient\([^)]*\)|linear-gradient\(#00000000,\s*#00000000\)|linear-gradient\(rgba\(0, 0, 0, 0\), rgba\(0, 0, 0, 0\)\)/,'linear-gradient(rgba(80,4,4,.8),rgba(28,0,6,.88))')}catch(e){}};
// a háttér egyszer elsötétítve és kifakítva (elátkozott erdő)
const FS=(()=>{try{const t=document.createElement('canvas').getContext('2d');t.filter='blur(1px)';return t.filter==='blur(1px)'}catch(e){return false}})();
const _db=drawBg;drawBg=function(){const b=_db.apply(this,arguments);if(!FIN()||!b)return b;const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const x=c.getContext('2d');
 if(FS){x.filter='saturate(.4) brightness(.6) sepia(.35) contrast(1.1)';x.drawImage(b,0,0);x.filter='none'}else{x.drawImage(b,0,0);x.globalCompositeOperation='multiply';x.fillStyle='#6a4a48';x.fillRect(0,0,c.width,c.height)}
 return c};
const _sg=startGame;startGame=function(i){const r=_sg.apply(this,arguments);if(S)S.mal=null;if(FIN())hsReady('malgor');return r};
})();
