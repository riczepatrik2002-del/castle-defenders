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
 const SHEETS={ork:{a:{n:6,fw:199,fh:172},d:{n:6,fw:228,fh:149}},wolf:{a: {n: 6, fw: 299, fh: 140}, d: {n: 6, fw: 260, fh: 169}},goblin:{a: {n: 6, fw: 254, fh: 143}, d: {n: 6, fw: 207, fh: 149}, l: {n: 4, fw: 187, fh: 144}},knight:{a: {n: 6, fw: 180, fh: 159}, d: {n: 6, fw: 192, fh: 151}},troll:{a: {n: 6, fw: 199, fh: 198}, d: {n: 6, fw: 203, fh: 163}},rider:{a: {n: 6, fw: 188, fh: 153}, d: {n: 6, fw: 153, fh: 161}},priest:{a: {n: 6, fw: 251, fh: 174}, d: {n: 6, fw: 246, fh: 161}},treant:{a: {n: 6, fw: 252, fh: 177}, d: {n: 6, fw: 195, fh: 164}},entlord:{d: {n: 6, fw: 211, fh: 188}},nomadork:{a: {n: 6, fw: 229, fh: 177}, d: {n: 6, fw: 234, fh: 153}},jackal:{a: {n: 6, fw: 351, fh: 173}, d: {n: 6, fw: 289, fh: 184}},mummy:{a: {n: 6, fw: 310, fh: 170}, d: {n: 6, fw: 227, fh: 151}},sandgob:{a: {n: 6, fw: 288, fh: 163}, d: {n: 6, fw: 200, fh: 144}},thief:{a: {n: 6, fw: 356, fh: 162}, d: {n: 6, fw: 221, fh: 151}},slime:{a: {n: 6, fw: 405, fh: 215}, d: {n: 6, fw: 327, fh: 194}},vulture:{d: {n: 6, fw: 219, fh: 151}},guardian:{a: {n: 6, fw: 193, fh: 161}, d: {n: 6, fw: 200, fh: 147}},shaman:{a: {n: 6, fw: 296, fh: 171}, d: {n: 6, fw: 257, fh: 155}},golem:{a: {n: 6, fw: 193, fh: 173}, d: {n: 6, fw: 197, fh: 169}},sandtroll:{a: {n: 6, fw: 221, fh: 188}, d: {n: 6, fw: 238, fh: 155}},mummypriest:{a: {n: 6, fw: 279, fh: 165}, d: {n: 6, fw: 197, fh: 140}},worm:{a: {n: 6, fw: 216, fh: 181}, d: {n: 6, fw: 243, fh: 166}},scorpqueen:{d: {n: 6, fw: 217, fh: 173}},bat:{d: {n: 6, fw: 300, fh: 200}},northork:{a: {n: 6, fw: 212, fh: 180}, d: {n: 6, fw: 235, fh: 143}},snowwolf:{a: {n: 6, fw: 512, fh: 198}, d: {n: 6, fw: 330, fh: 198}},icebat:{d: {n: 6, fw: 230, fh: 172}},northknight:{a: {n: 6, fw: 275, fh: 174}, d: {n: 6, fw: 201, fh: 151}},icebeetle:{a: {n: 6, fw: 431, fh: 214}, d: {n: 6, fw: 334, fh: 202}},furgob:{a: {n: 6, fw: 296, fh: 154}, d: {n: 6, fw: 219, fh: 153}},snowbandit:{a: {n: 6, fw: 317, fh: 170}, d: {n: 6, fw: 250, fh: 163}},frosttroll:{a: {n: 6, fw: 282, fh: 182}, d: {n: 6, fw: 248, fh: 158}},icegolem:{a: {n: 6, fw: 191, fh: 163}, d: {n: 6, fw: 195, fh: 144}},frostgob:{a: {n: 6, fw: 296, fh: 146}, d: {n: 6, fw: 213, fh: 145}},frostnecro:{a: {n: 6, fw: 304, fh: 165}, d: {n: 6, fw: 231, fh: 165}},snowshaman:{a: {n: 6, fw: 316, fh: 176}, d: {n: 6, fw: 241, fh: 157}},sled:{a: {n: 6, fw: 221, fh: 180}, d: {n: 6, fw: 221, fh: 174}},northpriest:{a: {n: 6, fw: 294, fh: 163}, d: {n: 6, fw: 225, fh: 155}},icemage:{a: {n: 6, fw: 212, fh: 168}, d: {n: 6, fw: 245, fh: 154}},yeti:{a: {n: 6, fw: 176, fh: 174}, d: {n: 6, fw: 198, fh: 164}},icebear:{a: {n: 6, fw: 246, fh: 227}, d: {n: 6, fw: 255, fh: 183}},dragon:{a: {n: 6, fw: 322, fh: 139}, d: {n: 6, fw: 229, fh: 147}},colossus:{a: {n: 6, fw: 210, fh: 176}, d: {n: 6, fw: 215, fh: 174}},snowtreant:{a: {n: 6, fw: 251, fh: 176}, d: {n: 6, fw: 219, fh: 173}},icedrake:{a: {n: 6, fw: 232, fh: 138}, d: {n: 6, fw: 225, fh: 144}},iceworm:{a: {n: 6, fw: 246, fh: 186}, d: {n: 6, fw: 255, fh: 177}},frostwyrm:{a: {n: 6, fw: 214, fh: 151}, d: {n: 6, fw: 206, fh: 149}}};
 const LD={};
 function img(k,t){const key=k+t;if(LD[key])return LD[key].ok?LD[key]:null;const im=LD[key]=new Image();
  im.onload=()=>{const mk=c=>{const v=document.createElement('canvas');v.width=im.width;v.height=im.height;const x=v.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.width,v.height);return v};im.white=mk('#fff');im.ice=mk('#8fdcff');im.ok=1};
  im.src=`assets/enemies/${k}_${t}.webp?b=1797781233`;return null}
 const ALIAS={warboar:'rider',gobchief:'goblin',mini:'slime',icebeetlem:'icebeetle'};const al=k=>SHEETS[k]?k:ALIAS[k]&&SHEETS[ALIAS[k]]?ALIAS[k]:k;
 A.has=k=>!!SHEETS[al(k)]&&!/anim2off/.test(location.search);
 A.sheet=function(e,k){if(!A.has(k))return null;k=al(k);const S0=SHEETS[k];
  if(S0.d)img(k,'d');
  if(S0.l&&e.land>0){const im=img(k,'l');if(im)return{im,f:Math.min(S0.l.n-1,Math.floor((1-e.land/.45)*S0.l.n)),fw:S0.l.fw,fh:S0.l.fh}}
  if(S0.a&&ED[e.k]&&ED[e.k].fly&&e.ab!=null){const T=ED[e.k].abT||6,s=T-e.ab;let f=-1;if(e.ab<.45)f=Math.min(2,Math.floor((.45-e.ab)/.15));else if(s<.45)f=3+Math.min(2,Math.floor(s/.15));if(f>=0){const im=img(k,'a');if(im)return{im,f,fw:S0.a.fw,fh:S0.a.fh}}} /* repülő boss: lehelet a képesség körül */
  if(S0.a&&e.block&&!e.block.dead){const im=img(k,'a');if(!im)return null;let f;
   if(e.sw>0)f=3+Math.min(2,Math.floor((.3-e.sw)/.1));else f=e.at>.5?0:e.at>.3?1:2;
   return{im,f,fw:S0.a.fw,fh:S0.a.fh}}
  return null};
 // ---- halál: a test külön listán dől el / gurul / omlik össze, a játéklogikától függetlenül ----
 const CORPSE=[];
 const _kill=kill;kill=function(e){const an=e._an;if(an&&(ON.has(e.k)||A.has(e.k))&&CORPSE.length<14&&!e.gone)CORPSE.push({k:e.k,an,t:0,dir:an.flip,ph:Math.random()*6});return _kill.apply(this,arguments)};
 const _sg=startGame;startGame=function(){CORPSE.length=0;return _sg.apply(this,arguments)};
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
