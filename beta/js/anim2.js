// Animáció 2.0 (próba): központi „deformáló” réteg a meglévő festett képekre, új rajz nélkül.
// A képkockát vízszintes sávokban rajzolja: a sávok eltolásával hajlik (súlypontváltás, utánlengés), nyúlik/lapul (légzés, felhúzás, ütés),
// és a szörny saját állapota szerint mozog: járás → támadás (felhúzás / ütés a sebzés pillanatában / visszahúzódás) → járás, találat, halál.
// Kikapcsolás: ?anim2off a címben. Csak látvány: a játéklogika nem változik.
(function(){
 const ON=new Set(/anim2off/.test(location.search)?[]:['']);
 // mozgáscsaládok és szörnyenkénti beállítások
 const FAM={
  hum:{lean:1,sway:1,breath:.03,wind:.13,strike:.24,squash:.07,die:'fall',dieT:1.05},
  beast:{lean:.35,sway:.55,breath:.025,wind:.06,strike:.1,squash:.14,pounce:.22,die:'roll',dieT:.95},
  giant:{lean:.45,sway:1.8,breath:.018,wind:.09,strike:.16,squash:.09,slam:1,die:'crumble',dieT:1.7}};
 const CH={ork:{f:'hum',tempo:1},wolf:{f:'beast',tempo:1.3},entlord:{f:'giant',tempo:.6}};
 const cfg=k=>FAM[(CH[k]||{}).f||'hum'];
 const ease=x=>x<0?0:x>1?1:x*x*(3-2*x),eo=x=>x<0?0:x>1?1:1-(1-x)**3;
 const A=window.ANIM2={on:k=>ON.has(k)};
 // sávos rajz: bend(v) a sáv vízszintes eltolása (v=0 talp … 1 fejtető), wid(v) szélesség-szorzó
 function strips(g,src,sx0,fw,fh,w,h,bend,wid,N){const sh=fh/N,dh=h/N;for(let i=0;i<N;i++){const v=1-(i+.5)/N,bx=bend(v),ww=w*wid(v);g.drawImage(src,sx0,i*sh,fw,sh+.6,-ww/2+bx,-h+i*dh,ww,dh+.6)}}
 function nStrips(){const n=S&&S.enemies?S.enemies.length:0;return n>40?4:n>22?6:8}
 // egy szörny pózának kiszámítása (élő)
 function pose(e,d,now){const c=cfg(e.k),ch=CH[e.k]||{},t=now/1000,tp=ch.tempo||1,P={lean:0,sway:0,sy:1,sx:1,dx:0,breath:0};
  const walking=!(e.stun>0||e.frz>0||e.block);
  // járás: súlypontváltás és késleltetett utánlengés (fej, köpeny, lomb)
  const ph=(e.d||0)*9*tp;if(walking){P.lean+=Math.sin(ph)*.018*c.lean;P.sway+=Math.sin(ph-1.3)*.035*c.sway}
  // légzés (álláskor erősebb)
  P.breath=Math.sin(t*2.4*tp+(e.ph||0))*c.breath*(walking?.5:1);
  // támadás: felhúzás az ütés előtti 0,35 mp-ben, ütés a sebzés pillanatában (e.sw: .3 → 0)
  if(e.block&&!e.block.dead){const w=e.at<.35?ease(1-e.at/.35):0,sw=e.sw>0?e.sw/.3:0,st=sw>.55?eo((1-sw)/.45):sw>0?1-ease((.55-sw)/.55):0;
   P.lean+=-c.wind*w+c.strike*st;P.sy*=1-c.squash*w+c.squash*.7*st;P.sx*=1+c.squash*.5*w-c.squash*.3*st;P.sway+=-.05*w*c.sway+.08*st*c.sway;
   if(c.pounce)P.dx+=c.pounce*st-.06*w;if(c.slam&&sw>0&&sw<.55&&!e._sl){e._sl=1;if(window.puff)puff(e.x+(e.vx||0)*.4,e.y+.2,'#8a7a5a',10,1.2,.06,.5,0);if(S)S.shk=Math.max(S.shk||0,.18)}if(c.slam&&sw===0)e._sl=0}
  // találat: hátralökés és csillapodó remegés
  if(e.hf>0){const k=e.hf/.12;P.lean-=.09*k;P.sway+=Math.sin((1-k)*18)*.07*k}
  return P}
 A.draw=function(g,src,f,fw,fh,w,h,e,d,now){const c=cfg(e.k),P=pose(e,d,now),N=nStrips();
  g.save();g.scale(P.sx,P.sy);g.translate(P.dx*w,0);
  strips(g,src,f*fw,fw,fh,w,h,v=>(P.lean*v+P.sway*v*v)*h,v=>1+P.breath*Math.max(0,Math.sin(v*Math.PI)),N);
  g.restore()};

 // ---- rajzolt képsorok (ChatGPT): támadás és halál szörnyenként; a járás a szokásos _w lapon ----
 // a: támadás (0 készenlét, 1–2 felhúzás, 3 lecsapás = a sebzés pillanata, 4–5 visszahúzódás), d: halál (az utolsó kocka a fekvő test)
 const SHEETS={ork:{a: {n: 6, fw: 185, fh: 160}, d: {n: 6, fw: 228, fh: 149}},wolf:{a: {n: 6, fw: 268, fh: 125}, d: {n: 6, fw: 230, fh: 149}},goblin:{a: {n: 6, fw: 233, fh: 131}, d: {n: 6, fw: 184, fh: 132}, l: {n: 4, fw: 179, fh: 138}},knight:{a: {n: 6, fw: 163, fh: 144}, d: {n: 6, fw: 171, fh: 134}},troll:{a: {n: 6, fw: 170, fh: 170}, d: {n: 6, fw: 182, fh: 146}},rider:{a: {n: 6, fw: 165, fh: 134}, d: {n: 6, fw: 126, fh: 132}},priest:{a: {n: 6, fw: 226, fh: 157}, d: {n: 6, fw: 217, fh: 142}},treant:{a: {n: 6, fw: 210, fh: 148}, d: {n: 6, fw: 171, fh: 144}},entlord:{d: {n: 6, fw: 174, fh: 155}},nomadork:{a: {n: 6, fw: 203, fh: 157}, d: {n: 6, fw: 209, fh: 137}},jackal:{a: {n: 6, fw: 287, fh: 141}, d: {n: 6, fw: 225, fh: 143}},mummy:{a: {n: 6, fw: 293, fh: 160}, d: {n: 6, fw: 217, fh: 144}},sandgob:{a: {n: 6, fw: 265, fh: 150}, d: {n: 6, fw: 192, fh: 138}},thief:{a: {n: 6, fw: 321, fh: 146}, d: {n: 6, fw: 195, fh: 134}},slime:{a: {n: 6, fw: 343, fh: 182}, d: {n: 6, fw: 264, fh: 156}},vulture:{d: {n: 6, fw: 172, fh: 118}},guardian:{a: {n: 6, fw: 171, fh: 143}, d: {n: 6, fw: 178, fh: 131}},shaman:{a: {n: 6, fw: 278, fh: 160}, d: {n: 6, fw: 240, fh: 145}},golem:{a: {n: 6, fw: 179, fh: 161}, d: {n: 6, fw: 173, fh: 148}},sandtroll:{a: {n: 6, fw: 211, fh: 180}, d: {n: 6, fw: 221, fh: 144}},mummypriest:{a: {n: 6, fw: 268, fh: 158}, d: {n: 6, fw: 179, fh: 127}},worm:{a: {n: 6, fw: 196, fh: 164}, d: {n: 6, fw: 220, fh: 150}},scorpqueen:{d: {n: 6, fw: 179, fh: 143}},bat:{d: {n: 6, fw: 217, fh: 144}},northork:{a: {n: 6, fw: 195, fh: 165}, d: {n: 6, fw: 235, fh: 143}},snowwolf:{a: {n: 6, fw: 393, fh: 152}, d: {n: 6, fw: 266, fh: 160}},icebat:{d: {n: 6, fw: 178, fh: 133}},northknight:{a: {n: 6, fw: 248, fh: 157}, d: {n: 6, fw: 179, fh: 135}},icebeetle:{a: {n: 6, fw: 369, fh: 183}, d: {n: 6, fw: 285, fh: 172}},furgob:{a: {n: 6, fw: 284, fh: 148}, d: {n: 6, fw: 210, fh: 147}},snowbandit:{a: {n: 6, fw: 280, fh: 150}, d: {n: 6, fw: 218, fh: 142}},frosttroll:{a: {n: 6, fw: 261, fh: 169}, d: {n: 6, fw: 221, fh: 141}},icegolem:{a: {n: 6, fw: 171, fh: 146}, d: {n: 6, fw: 171, fh: 126}},frostgob:{a: {n: 6, fw: 296, fh: 146}, d: {n: 6, fw: 195, fh: 133}},frostnecro:{a: {n: 6, fw: 293, fh: 159}, d: {n: 6, fw: 214, fh: 153}},snowshaman:{a: {n: 6, fw: 306, fh: 170}, d: {n: 6, fw: 214, fh: 139}},sled:{a: {n: 6, fw: 182, fh: 148}, d: {n: 6, fw: 187, fh: 147}},northpriest:{a: {n: 6, fw: 282, fh: 156}, d: {n: 6, fw: 210, fh: 145}},icemage:{a: {n: 6, fw: 203, fh: 161}, d: {n: 6, fw: 225, fh: 141}},yeti:{a: {n: 6, fw: 155, fh: 153}, d: {n: 6, fw: 169, fh: 140}},icebear:{a: {n: 6, fw: 195, fh: 180}, d: {n: 6, fw: 213, fh: 153}},dragon:{a: {n: 6, fw: 295, fh: 127}, d: {n: 6, fw: 194, fh: 124}},colossus:{a: {n: 6, fw: 181, fh: 151}, d: {n: 6, fw: 183, fh: 148}},snowtreant:{a: {n: 6, fw: 215, fh: 151}, d: {n: 6, fw: 189, fh: 149}},icedrake:{a: {n: 6, fw: 215, fh: 128}, d: {n: 6, fw: 192, fh: 123}},iceworm:{a: {n: 6, fw: 219, fh: 166}, d: {n: 6, fw: 209, fh: 145}},frostwyrm:{a: {n: 6, fw: 184, fh: 130}, d: {n: 6, fw: 166, fh: 120}},frogwar:{d: {n: 6, fw: 347, fh: 209}},mosquito:{d: {n: 6, fw: 195, fh: 137}},mushman:{a: {n: 6, fw: 207, fh: 155}, d: {n: 6, fw: 199, fh: 149}},wisp:{d: {n: 6, fw: 167, fh: 147}},swampwitch:{a: {n: 6, fw: 278, fh: 163}, d: {n: 6, fw: 220, fh: 148}},boggiant:{a: {n: 6, fw: 175, fh: 159}, d: {n: 6, fw: 172, fh: 142}},crocwar:{a: {n: 6, fw: 217, fh: 165}, d: {n: 6, fw: 227, fh: 154}},hydra:{d: {n: 6, fw: 237, fh: 157}},crystalspider:{a: {n: 6, fw: 256, fh: 156}, d: {n: 6, fw: 232, fh: 179}},koboldminer:{a: {n: 6, fw: 184, fh: 167}, d: {n: 6, fw: 193, fh: 152}},cavewraith:{d: {n: 6, fw: 175, fh: 150}},crystalfairy:{d: {n: 6, fw: 177, fh: 146}},crystalgolem:{a: {n: 6, fw: 177, fh: 152}, d: {n: 6, fw: 180, fh: 140}},koboldboss:{a: {n: 6, fw: 199, fh: 161}, d: {n: 6, fw: 191, fh: 141}},spiderqueen:{d: {n: 6, fw: 237, fh: 149}},imp:{a: {n: 6, fw: 244, fh: 139}, d: {n: 6, fw: 188, fh: 158}},lavaelem:{a: {n: 6, fw: 168, fh: 153}, d: {n: 6, fw: 162, fh: 142}},salamander:{a: {n: 6, fw: 270, fh: 146}, d: {n: 6, fw: 274, fh: 149}},ashgolem:{a: {n: 6, fw: 178, fh: 139}, d: {n: 6, fw: 160, fh: 136}},babydragon:{d: {n: 6, fw: 205, fh: 136}},volctroll:{a: {n: 6, fw: 220, fh: 169}, d: {n: 6, fw: 198, fh: 150}},firegiant:{a: {n: 6, fw: 167, fh: 174}, d: {n: 6, fw: 184, fh: 135}},lavadragon:{a: {n: 6, fw: 487, fh: 154}, d: {n: 6, fw: 279, fh: 155}},ghost:{d: {n: 6, fw: 217, fh: 146}},zombie:{a: {n: 6, fw: 251, fh: 152}, d: {n: 6, fw: 184, fh: 151}},ghoul:{d: {n: 6, fw: 312, fh: 171}},graveknight:{a: {n: 6, fw: 238, fh: 155}, d: {n: 6, fw: 198, fh: 145}},crow:{d: {n: 6, fw: 227, fh: 140}},cultist:{a: {n: 6, fw: 281, fh: 171}, d: {n: 6, fw: 224, fh: 153}},cryptkeeper:{a: {n: 6, fw: 186, fh: 147}, d: {n: 6, fw: 193, fh: 147}},banshee:{d: {n: 6, fw: 136, fh: 147}},mirrorphantom:{a: {n: 6, fw: 191, fh: 144}, d: {n: 6, fw: 110, fh: 142}},assassin:{a: {n: 6, fw: 281, fh: 143}, d: {n: 6, fw: 219, fh: 145}},possarmor:{a: {n: 6, fw: 241, fh: 157}, d: {n: 6, fw: 194, fh: 144}},gargoyle:{d: {n: 6, fw: 161, fh: 136}},puppeteer:{a: {n: 6, fw: 280, fh: 151}, d: {n: 6, fw: 231, fh: 145}},shadowhound:{a: {n: 6, fw: 268, fh: 159}, d: {n: 6, fw: 225, fh: 157}},mirrorknight:{a: {n: 6, fw: 259, fh: 153}, d: {n: 6, fw: 201, fh: 144}},warden:{d: {n: 6, fw: 193, fh: 138}},voidwraith:{d: {n: 6, fw: 232, fh: 150}},stareater:{a: {n: 6, fw: 236, fh: 164}, d: {n: 6, fw: 212, fh: 151}},floateye:{d: {n: 6, fw: 211, fh: 153}},voiddrake:{d: {n: 6, fw: 241, fh: 130}},voidknight:{a: {n: 6, fw: 218, fh: 159}, d: {n: 6, fw: 216, fh: 141}},runeleech:{a: {n: 6, fw: 335, fh: 177}, d: {n: 6, fw: 292, fh: 160}},voidtitan:{a: {n: 6, fw: 173, fh: 161}, d: {n: 6, fw: 175, fh: 147}},szirkaq:{d: {n: 6, fw: 230, fh: 148}}};
 const LD={};
 function img(k,t){const key=k+t;if(LD[key])return LD[key].ok?LD[key]:null;const im=LD[key]=new Image();
  im.onload=()=>{TINT(im);const go=()=>{im.ok=1};im.decode?im.decode().then(go,go):go()};
  im.src=`assets/enemies/${k}_${t}.webp?b=1797972533`;return null}
 const ALIAS={warboar:'rider',gobchief:'goblin',mini:'slime',icebeetlem:'icebeetle',spiderling:'crystalspider',ember:'lavaelem',phantomshard:'mirrorphantom',starling:'stareater'};const al=k=>SHEETS[k]?k:ALIAS[k]&&SHEETS[ALIAS[k]]?ALIAS[k]:k;
 A.has=k=>!!SHEETS[al(k)]&&!/anim2off/.test(location.search);
 A.sheet=function(e,k){if(!A.has(k))return null;k=al(k);const S0=SHEETS[k];
  if(S0.d)img(k,'d');
  if(S0.l&&e.land>0){const im=img(k,'l');if(im)return{im,f:Math.min(S0.l.n-1,Math.floor((1-e.land/.45)*S0.l.n)),fw:S0.l.fw,fh:S0.l.fh}}
  if(S0.a&&ED[e.k]&&(ED[e.k].fly||ED[e.k].lord)&&e.ab!=null){const T=ED[e.k].abT||6,s=T-e.ab;let f=-1;if(e.ab<.45)f=Math.min(2,Math.floor((.45-e.ab)/.15));else if(s<.45)f=3+Math.min(2,Math.floor(s/.15));if(f>=0){const im=img(k,'a');if(im)return{im,f,fw:S0.a.fw,fh:S0.a.fh}}} /* repülő boss: lehelet a képesség körül */
  if(S0.a&&e.block&&!e.block.dead){const im=img(k,'a');if(!im)return null;let f;
   if(e.sw>0)f=3+Math.min(2,Math.floor((.3-e.sw)/.1));else f=e.at>.5?0:e.at>.3?1:2;
   return{im,f,fw:S0.a.fw,fh:S0.a.fh}}
  return null};
 // ---- halál: a test külön listán dől el / gurul / omlik össze, a játéklogikától függetlenül ----
 const CORPSE=[];
 const _kill=kill;kill=function(e){const an=e._an;if(an&&(ON.has(e.k)||A.has(e.k))&&CORPSE.length<14&&!e.gone)CORPSE.push({k:e.k,an,t:0,dir:an.flip,ph:Math.random()*6});return _kill.apply(this,arguments)};
 // a pálya szörnyeinek támadás- és halál-képsorai előre, egyesével töltődnek (csata közben ne akadjon); a korábbi pályáké felszabadul
 let PLT=0;function preload(){clearTimeout(PLT);tintFree();const ks=[],seen=new Set();
  try{for(const w of LV.waves)for(const g of parseWave(w))wantEAll(g[0],seen);for(const k0 of seen){const k=al(k0);if(SHEETS[k]&&!ks.includes(k))ks.push(k)}}catch(e){}
  for(const key in LD)if(!ks.includes(key.slice(0,-1)))delete LD[key];
  const q=[];for(const k of ks)for(const t of['d','a','l'])if(SHEETS[k][t])q.push([k,t]);
  // bemelegítés: a képet és a fehér (találat) másolatát már a csata előtt kirajzoljuk egy pici vászonra, így az első találat vagy halál nem ránt a játékon
  const w=[],W1=document.createElement('canvas');W1.width=W1.height=8;const wx=W1.getContext('2d',{willReadFrequently:false}),touch=i=>{try{if(i.naturalWidth)SMALL.warm(i);else wx.drawImage(i,0,0,8,8)}catch(e){}};
  for(const k of seen){const wi=typeof EWI!=='undefined'&&EWI[k];if(wi)w.push([()=>wi.ok?wi:null,0])}
  for(const x of q)w.push([()=>img(x[0],x[1]),0]);
  const step=()=>{const x=w.shift();if(!x)return;const im=x[0]();
   if(!im){if(++x[1]<25)w.push(x);PLT=setTimeout(step,60);return}
   if(!x[2]){x[2]=1;touch(im);w.unshift(x)}else touch(im.white);
   PLT=setTimeout(step,60)};PLT=setTimeout(step,400)}
 const _sg=startGame;startGame=function(){CORPSE.length=0;const r=_sg.apply(this,arguments);preload();return r};
 const _up=update;update=function(dt){const r=_up(dt);if(S&&!S.paused)for(const e of S.enemies){if(e.hide>0){e.hide-=dt;continue}if(e.land>0){e.land-=dt;const p=1-Math.max(0,e.land)/.45;e.jy=Math.sin(Math.PI*p)*.45;if(e.land<=0){e.jy=0;if(window.puff)puff(e.x,e.y+.2,'#c8b48a',6,.9,.05,.4,0)}}}if(S&&!S.paused)for(const c of CORPSE)c.t+=dt;for(let i=CORPSE.length-1;i>=0;i--){const c=CORPSE[i];if(c.t>(SHEETS[al(c.k)]&&SHEETS[al(c.k)].d?1.7:cfg(c.k).dieT))CORPSE.splice(i,1)}return r};
 function drawCorpse(c,now){const ck=al(c.k),SD=SHEETS[ck]&&SHEETS[ck].d,di=SD&&img(ck,'d');
  if(di){const a=c.an,t=c.t,f=Math.min(SD.n-1,Math.floor(t/.1)),sc=a.sc*T/a.U,w=SD.fw*sc,h=SD.fh*sc,fade=t>1.15?1-(t-1.15)/.55:1;if(fade<=0)return;
   const g=cx;g.save();g.globalAlpha=Math.max(0,fade);g.translate(a.bx*T,a.by*T);g.scale(a.flip,1);g.drawImage(di,f*SD.fw,0,SD.fw,SD.fh,-w/2,-h,w,h);
   if(t<.1){g.globalAlpha=(1-t/.1)*.8;g.drawImage(di.white,f*SD.fw,0,SD.fw,SD.fh,-w/2,-h,w,h)}g.restore();return}
const g=cx,a=c.an,F=cfg(c.k),T0=F.dieT,t=c.t,src=EWI[c.k];if(!src)return;const fade=t>T0*.6?1-(t-T0*.6)/(T0*.4):1;if(fade<=0)return;
  const X=a.bx*T,Y=a.by*T,w=a.w*T/a.U,h=a.h*T/a.U;g.save();g.globalAlpha=Math.max(0,fade);
  if(F.die==='fall'){// felbukik hátra, földet ér, kicsit visszapattan
   const p=Math.min(1,t/.38),rot=ease(p)*1.45+(t>.38&&t<.5?Math.sin((t-.38)/.12*Math.PI)*-.08:0),kb=eo(Math.min(1,t/.3))*.25;
   g.translate(X-a.flip*kb*T,Y);g.scale(a.flip,1);g.rotate(-rot);if(t<.08){g.drawImage(src.white||src,a.f*a.fw,0,a.fw,a.fh,-w/2,-h,w,h)}else g.drawImage(src,a.f*a.fw,0,a.fw,a.fh,-w/2,-h,w,h)}
  else if(F.die==='roll'){// oldalra dől, lapul, elcsúszik
   const p=eo(Math.min(1,t/.28));g.translate(X+a.flip*p*.18*T,Y);g.scale(a.flip,1-p*.25);g.rotate(p*1.25+Math.sin(t*30)*.03*(1-p));g.drawImage(src,a.f*a.fw,0,a.fw,a.fh,-w/2,-h,w,h)}
  else{// összeomlik: megremeg, a sávok szétválnak és lezuhannak
   g.translate(X,Y);g.scale(a.flip,1);const N=8,sh=a.fh/N,dh=h/N,sk=t<.45?Math.sin(t*70)*T*.04*(1-t/.45):0;
   for(let i=0;i<N;i++){const v=1-(i+.5)/N,del=(1-v)*.15,q=Math.max(0,t-.4-del)/1,fall=q*q*h*1.6*(.4+v),spread=(i%2?1:-1)*q*w*.25*v,rot=(i%2?1:-1)*q*.6*v;
    g.save();g.translate(sk+spread,-h+i*dh+dh/2+Math.min(fall,h*(1-(i+.5)/N)+dh*.2));g.rotate(rot);g.drawImage(src,a.f*a.fw,i*sh,a.fw,sh+.6,-w/2,-dh/2,w,dh+.6);g.restore()}
   if(t>.4&&t<.45&&!c.dust){c.dust=1;if(window.puff){puff(a.bx,a.by,'#7a6a4a',22,1.8,.08,.8,0);puff(a.bx,a.by-.6,'#5f8f3a',14,1.4,.06,1,.2)}if(S)S.shk=Math.max(S.shk||0,.3)}}
  g.restore()}
 const _df=drawFlag;drawFlag=function(now){const r=_df.apply(this,arguments);for(const c of CORPSE)drawCorpse(c,now);return r};
})();
