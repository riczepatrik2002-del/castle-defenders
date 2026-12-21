// Várvédők – III. fejezet: az Üresség Titánja a háttérben (85. pálya, id: void-5)
// Amíg a valódi Titán (mini-boss, utolsó hullám) nem jön, egy óriási, áttetsző Titán lépdel a csatatér mögött (a pálya felső részén).
// Kb. 11 mp-enként kiszemel egy tornyot (1,3 mp jelölés), majd lesújt: a torony 4 mp-re megbénul (a Szilánkpajzs megvédi).
// Amikor a valódi Titán megjelenik az úton, a háttérbeli eltűnik: „lelép a csatatérre”.
(function(){
const ID='void-5',ON=()=>typeof LV!=='undefined'&&LV&&LV.id===ID&&!(window.isEndless&&isEndless());
const TX={hu:['Az Üresség Titánja a háttérben jár!','Titánököl!','A Titán lelép a csatatérre!'],en:['The Void Titan walks in the background!','Titan fist!','The Titan steps onto the battlefield!'],
 de:['Der Leerentitan wandert im Hintergrund!','Titanenfaust!','Der Titan betritt das Schlachtfeld!'],es:['¡El Titán del Vacío camina al fondo!','¡Puño del titán!','¡El Titán entra en el campo de batalla!'],
 fr:['Le Titan du Néant marche à l’arrière-plan !','Poing du titan !','Le Titan entre sur le champ de bataille !'],it:['Il Titano del Vuoto cammina sullo sfondo!','Pugno del titano!','Il Titano scende sul campo di battaglia!'],
 pt:['O Titã do Vazio caminha ao fundo!','Punho do titã!','O Titã entra no campo de batalha!'],nl:['De Leegtetitaan loopt op de achtergrond!','Titanenvuist!','De Titaan stapt het slagveld op!'],
 pl:['Tytan Pustki kroczy w tle!','Pięść tytana!','Tytan wkracza na pole bitwy!'],tr:['Boşluk Titanı arka planda yürüyor!','Titan yumruğu!','Titan savaş alanına iniyor!'],
 ru:['Титан Пустоты шагает на заднем плане!','Кулак титана!','Титан выходит на поле боя!'],ja:['虚無の巨人が背後を歩いている！','巨人の拳！','巨人が戦場に降り立つ！'],
 ko:['공허의 거인이 뒤편을 걷고 있다!','거인의 주먹!','거인이 전장에 내려선다!'],zh:['虚空泰坦在后方行走！','泰坦之拳！','泰坦踏入战场！']};
const tx=()=>TX[lang]||TX.en;
const SP=.32,EVERY=11,WIND=1.3;
// képek: assets/units/titan_bg.webp (6 kockás járás, fw 354, fh 402), assets/fx/titanfist.webp (6 kocka × 362, átlátszó; a becsapódás a 3. kockánál)
const TB=new Image();TB.src='assets/units/titan_bg.webp?b=1797873569';const TF=new Image();TF.src='assets/fx/titanfist.webp?b=1797873569';const ok=i=>i.complete&&i.naturalWidth>0;
const _sg=startGame;startGame=function(i){const r=_sg.apply(this,arguments);if(S)S.tit=ON()?{x:-1.5,dir:1,d:0,cd:EVERY*.7,tg:null,wind:0,gone:false,said:false}:null;return r};
const _sp=spawn;spawn=function(k){const r=_sp.apply(this,arguments);
 if(ON()&&k==='voidtitan'&&S&&S.tit&&!S.tit.gone){const m=S.tit,e=S.enemies[S.enemies.length-1];m.gone=true;m.tg=null;
  for(let i=0;i<30;i++)puff(m.x,2.4,i%2?'#6a3a8a':'#c080ff',1,2.6,.1,.9,-.3);if(e)for(let i=0;i<20;i++)puff(e.x,e.y,'#8a7a9a',1,2.2,.12,.8,-.2);
  S.fx.push({x:COLS/2,y:ROWS*.35,txt:'⚠ '+tx()[2],col:'#e0b0ff',t:0,life:2.4,big:1});shake(1,.6);sfx('boom')}
 return r};
const _u=update;update=function(dt){_u(dt);const m=S&&S.tit;if(!m||m.gone||S.over||!ON())return;
 m.x+=m.dir*SP*dt;m.d+=SP*dt;if(m.x>COLS+.5)m.dir=-1;if(m.x<-.5)m.dir=1;
 if(!S.running&&S.wave===0)return;
 if(!m.said){m.said=true;S.fx.push({x:COLS/2,y:ROWS*.3,txt:tx()[0],col:'#e0b0ff',t:0,life:2.6,big:1})}
 if(m.tg){m.wind-=dt;if(!S.towers.includes(m.tg)){m.tg=null;return}
  if(m.wind<=.35&&!m.fx){m.fx=1;S.fx.push({tfist:1,txt:'',x:m.tg.x+.5,y:m.tg.y+.6,t:0,life:.9})}
  if(m.wind<=0){const t=m.tg;m.tg=null;const X=t.x+.5,Y=t.y+.5;shake(.7,.35);sfx('boom');
   for(let i=0;i<18;i++)puff(X,Y,i%3?'#5a4a6a':'#c080ff',1,2,.09,.7,-.3);S.fx.push({ring:1,col:'#c080ff',x:X,y:Y,r:1.1,t:0,life:.5});
   if(S.shieldT>0)S.fx.push({x:X,y:Y-.6,txt:'🛡',col:'#ffe58a',t:0,life:1.2,big:1});
   else{t.scream=Math.max(t.scream||0,4);t.scC='#c080ff';S.fx.push({x:X,y:Y-.6,txt:tx()[1],col:'#e0b0ff',t:0,life:1.4})}}
  return}
 m.cd-=dt;if(m.cd<=0&&S.towers.length){m.cd=EVERY;const ts=S.towers.filter(t=>!(t.scream>0)).sort((a,b)=>Math.abs(a.x+.5-m.x)-Math.abs(b.x+.5-m.x));
  const t=ts[Math.floor(Math.random()*Math.min(3,ts.length))];if(t){m.tg=t;m.wind=WIND;m.fx=0}}};
// rajz: a csatatér mögött (a tornyok és szörnyek előtt rajzolódik ki), külön vásznon nagyítva, áttetszően
let off=null;const FS=(()=>{try{const t=document.createElement('canvas').getContext('2d');t.filter='blur(1px)';return t.filter==='blur(1px)'}catch(e){return false}})();
function drawTitan(now){const m=S&&S.tit;if(!m||m.gone||!ON())return;
 if(ok(TB)){const g=cx,fw=TB.naturalWidth/6,fh=TB.naturalHeight,h=T*5.2,w=h*fw/fh,X=m.x*T,Y=4.2*T,k=Math.floor(now/280)%6;g.save();g.globalAlpha=.78;if(FS)g.filter='brightness(.85)';
  g.translate(X,Y);g.scale(m.dir<0?-1:1,1);g.drawImage(TB,k*fw,0,fw,fh,-w/2,-h,w,h);g.restore();drawMark(now);return}const U=T*3.2,r=(ED.voidtitan.sz||.5)*U,S2=Math.ceil(r*5); // a kirajzolt alak kb. 3,3·r magas
 if(!off)off=document.createElement('canvas');if(off.width!==S2){off.width=S2;off.height=S2}const o=off.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,S2,S2);
 const fake={k:'voidtitan',x:S2/2/U,y:S2*.84/U,hp:1,max:1,d:m.d*3,vx:m.dir,vy:0,slow:0,sf:0,burn:0,stun:0,frz:0,under:0,seen:true,ht:0,at:0};
 try{drawEnemy0(fake,o,U,now)}catch(e){return}
 const g=cx,X=m.x*T,Y=4.2*T;g.save();g.globalAlpha=.72;if(FS)g.filter='brightness(.8) saturate(.9)';g.drawImage(off,X-S2/2,Y-S2*.84);g.restore();
 drawMark(now)}
function drawMark(now){const m=S.tit,g=cx;
 if(m.tg){const t=m.tg,p=1-m.wind/WIND,Xt=(t.x+.5)*T,Yt=(t.y+.6)*T;g.save();g.strokeStyle=`rgba(200,120,255,${.5+.5*Math.sin(now/80)})`;g.lineWidth=3;g.setLineDash([6,5]);
  g.beginPath();g.ellipse(Xt,Yt,T*(.9-.35*p),T*(.6-.24*p),0,0,7);g.stroke();g.setLineDash([]);g.fillStyle=`rgba(120,40,180,${.25*p})`;g.beginPath();g.ellipse(Xt,Yt,T*.55,T*.38,0,0,7);g.fill();g.restore()}}
// az ököl a tornyok fölé rajzolódik
const _dw=drawWeather;drawWeather=function(now){_dw.apply(this,arguments);if(!S||!ON()||!ok(TF))return;const g=cx,cw=TF.naturalWidth/6,ch=TF.naturalHeight;
 for(const f of S.fx)if(f.tfist){const k=Math.min(5,Math.floor(f.t/f.life*6)),w=T*2.1,h=w*ch/cw;g.drawImage(TF,k*cw,0,cw,ch,f.x*T-w/2,f.y*T-h*.725,w,h)}};
const _df=drawFlag;drawFlag=function(now){try{drawTitan(now)}catch(e){}return _df.apply(this,arguments)};
})();
