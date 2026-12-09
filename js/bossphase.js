// Várvédők – a II. fejezet főbossainak fázisai (12-09)
// Ősi Hidra: 75/50/25% életerőnél új fejet növeszt: 2 békaharcost hív, és fejenként gyorsabb (a régi „düh” helyett).
// Lávasárkány: 66%-nál „Tűzeső” (2 torony elnémul, 3 szalamandra, sűrűbb kitörések), 33%-nál „tombol” (gyorsabb, 3 torony elnémul, 2 lávaelementál).
(function(){
const TX={hu:['Új fej nőtt!','Tűzeső!','A Lávasárkány tombol!'],en:['A new head grows!','Fire rain!','The Lava Dragon rages!'],de:['Ein neuer Kopf wächst!','Feuerregen!','Der Lavadrache tobt!'],
 es:['¡Le crece una cabeza nueva!','¡Lluvia de fuego!','¡El Dragón de Lava enfurece!'],fr:['Une nouvelle tête pousse !','Pluie de feu !','Le Dragon de Lave enrage !'],it:['Spunta una nuova testa!','Pioggia di fuoco!','Il Drago di Lava si scatena!'],
 pt:['Nasce uma nova cabeça!','Chuva de fogo!','O Dragão de Lava enfurece!'],nl:['Er groeit een nieuwe kop!','Vuurregen!','De Lavadraak raast!'],pl:['Wyrasta nowa głowa!','Deszcz ognia!','Smok Lawy szaleje!'],
 tr:['Yeni bir kafa çıktı!','Ateş yağmuru!','Lav Ejderhası kudurdu!'],ru:['Выросла новая голова!','Огненный дождь!','Лавовый дракон в ярости!'],ja:['新しい首が生えた！','火の雨！','溶岩竜が暴れ出した！'],
 ko:['새 머리가 돋았습니다!','불의 비!','용암 용이 날뜁니다!'],zh:['长出了新的头！','火雨！','熔岩巨龙狂暴了！']};
const X=()=>TX[lang]||TX.en;
if(ED.hydra)ED.hydra.rage=0;if(ED.lavadragon)ED.lavadragon.rage=0;
const HY=[.75,.5,.25],HSP=.10,LD=[.66,.33];
// egyensúly (szimulátor, 12-09)
if(ED.hydra)ED.hydra.hp=2300;if(ED.spiderqueen)ED.spiderqueen.hp=8000;if(ED.lavadragon)ED.lavadragon.hp=8000;
function big(e,txt,col){S.fx.push({x:e.x,y:e.y-.9,txt,col,t:0,life:1.8,big:1});if(typeof shake==='function')shake(.25,.5);sfx('boom')}
function spawnNear(k,e,n){for(let i=0;i<n;i++)spawn(k,e.r,Math.max(0,e.d-.35-i*.3),hpScale(k,S.wave))}
const _u=update;update=function(dt){_u(dt);if(!S||S.over)return;
 for(const e of S.enemies){if(e.gone)continue;
  if(e.k==='hydra'){e.ph=e.ph||0;while(e.ph<HY.length&&e.hp<=e.max*HY[e.ph]){e.ph++;spawnNear('frogwar',e,2);
    for(let i=0;i<18;i++)puff(e.x,e.y-.3,i%2?'#7dff9a':'#2f8a3a',1,1.8,.08,.7,-.5);big(e,X()[0],'#9dff7a')}
   // fejenként gyorsabb
   if(e.ph&&!(e.stun>0)&&!(e.frz>0)&&!e.block)e.d+=ED.hydra.sp*HSP*e.ph*(e.slow>0?1-e.sf:1)*dt}
  else if(e.k==='lavadragon'){e.ph=e.ph||0;
   if(e.ph<1&&e.hp<=e.max*LD[0]){e.ph=1;if(window.VERUPT){VERUPT();VERUPT()}spawnNear('salamander',e,3);for(let i=0;i<20;i++)puff(e.x,e.y-.4,i%2?'#ff6a1a':'#ffd65a',1,2.4,.09,.8,-.6);big(e,X()[1],'#ffb347')}
   if(e.ph<2&&e.hp<=e.max*LD[1]){e.ph=2;e.rg=1;if(window.VERUPT){VERUPT();VERUPT();VERUPT()}spawnNear('lavaelem',e,2);for(let i=0;i<24;i++)puff(e.x,e.y-.4,i%2?'#ff3a1a':'#ffb347',1,2.8,.1,.9,-.6);big(e,X()[2],'#ff6a4a')}
   // tűzeső után a kitörések kétszer sűrűbbek, amíg a sárkány él
   if(e.ph>=1&&S.erT!==undefined)S.erT-=dt}}};
})();
