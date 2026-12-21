// Várvédők – III. fejezet: Fénytorony (a 61. pályától építhető)
// Fénygolyót lő; a hatótávjában lévő láthatatlan szörnyeket felfedi; a III. fejezet árnylényeit 60%-kal jobban sebzi.
// Ágak: Napoltár (hatalmas napsugár egy célpontra), Holdkútja (3 célpontra világít, nagy hatótáv).
(function(){
TD.light={unlock:60,cost:95,col:'#e8b830',dt:'holy',air:1,ground:1,up:[75,120],br:235,
 lv:[{d:10,r:2.5,f:1.2},{d:17,r:2.7,f:1.35},{d:28,r:3,f:1.5}],
 b:[{d:85,r:3.4,f:.75},{d:22,r:3.7,f:1.6,multi:3}]};
SHOT_SPEED.light=11;
TICON.light='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#ffe27a"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="#ffe27a" stroke-width="2" stroke-linecap="round"/></svg>';
SPRITES.light='123AB';for(const c of'123AB'){const im=new Image();im.onload=()=>measure(im);im.src=`assets/towers/light_${c}.webp?b=1797887486`;SPR['light'+c]=im}
const SHADOW=new Set(['ghost','zombie','ghoul','graveknight','crow','cultist','cryptkeeper','banshee','mirrorphantom','phantomshard','assassin','possarmor','gargoyle','puppeteer','shadowhound','mirrorknight','warden',
 'voidwraith','stareater','starling','floateye','voiddrake','voidknight','runeleech','voidtitan','szirkaq']);window.SHADOW_K=SHADOW;
// szent fény: az árnylényeket jobban sebzi; egyébként varázssebzésként számít
const _h=hit;hit=function(e,amount,type){if(type==='holy'){if(e&&SHADOW.has(e.k))amount*=1.6*(typeof MAST==='function'&&MAST('light')?1.25:1);type='magic'}return _h(e,amount,type)};
// a láthatatlan szörnyeket a fénytorony is felfedi (a mágus és a villám mellett)
const _u=update;update=function(dt){_u(dt);if(!S)return;const L=S.towers.filter(t=>t.k==='light');if(!L.length)return;
 for(const e of S.enemies)if(!e.gone&&ED[e.k].stealth&&!e.seen&&L.some(t=>Math.hypot(e.x-t.x-.5,e.y-t.y-.5)<=range(t)))e.seen=true};
// a fénytorony a látható ellenséget célozza: a felfedés a lövés előtt is kell
const _ch=canHit;canHit=function(t,e){if(t.k==='light'&&ED[e.k].stealth&&!e.seen&&Math.hypot(e.x-t.x-.5,e.y-t.y-.5)<=range(t))e.seen=true;return _ch(t,e)};
// fénygolyó
const _ds=drawShot;drawShot=function(o,now){if(o.k!=='light')return _ds.apply(this,arguments);const g=cx,X=o.x*T,Y=o.y*T,sun=o.br===0;
 o.tr=o.tr||[];o.tr.push({x:X,y:Y});if(o.tr.length>8)o.tr.shift();g.lineCap='round';
 for(let i=1;i<o.tr.length;i++){const f=i/o.tr.length;g.strokeStyle=sun?'#ffd65a':o.br===1?'#bfe0ff':'#fff2a0';g.globalAlpha=f*.7;g.lineWidth=T*(sun?.14:.08)*f;g.beginPath();g.moveTo(o.tr[i-1].x,o.tr[i-1].y);g.lineTo(o.tr[i].x,o.tr[i].y);g.stroke()}
 g.globalAlpha=1;const r=T*(sun?.26:.17),gr=g.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.35,o.br===1?'#bfe0ffcc':'#ffe27acc');gr.addColorStop(1,'#0000');g.fillStyle=gr;circ(g,X,Y,r)};
// szövegek
const TX={hu:[['Fénytorony','Felfedi a láthatatlant'],['Napoltár','Holdkútja'],['Hatalmas napsugár egy célpontra','3 célpontra világít, nagy hatótáv'],'Fényt lövő torony. Felfedi a láthatatlan szörnyeket a hatótávjában, és a III. fejezet árnylényeit 60%-kal jobban sebzi.'],
 en:[['Light Tower','Reveals the unseen'],['Sun Altar','Moon Well'],['Huge sunbeam on one target','Shines on 3 targets, long range'],'A tower that shoots light. It reveals invisible monsters in its range and deals 60% more damage to the shadow creatures of Chapter III.'],
 de:[['Lichtturm','Enthüllt Unsichtbare'],['Sonnenaltar','Mondbrunnen'],['Gewaltiger Sonnenstrahl auf ein Ziel','Strahlt auf 3 Ziele, große Reichweite'],'Ein Turm, der Licht schießt. Er enthüllt unsichtbare Monster in seiner Reichweite und fügt den Schattenwesen aus Kapitel III 60 % mehr Schaden zu.'],
 es:[['Torre de luz','Revela lo invisible'],['Altar del sol','Pozo lunar'],['Enorme rayo solar a un objetivo','Ilumina 3 objetivos, gran alcance']],
 fr:[['Tour de lumière','Révèle l’invisible'],['Autel solaire','Puits de lune'],['Immense rayon de soleil sur une cible','Éclaire 3 cibles, grande portée']],
 it:[['Torre della luce','Rivela l’invisibile'],['Altare del sole','Pozzo della luna'],['Enorme raggio di sole su un bersaglio','Illumina 3 bersagli, gittata ampia']],
 pt:[['Torre de luz','Revela o invisível'],['Altar do sol','Poço da lua'],['Enorme raio de sol num alvo','Ilumina 3 alvos, grande alcance']],
 nl:[['Lichttoren','Onthult het onzichtbare'],['Zonnealtaar','Maanbron'],['Enorme zonnestraal op één doel','Schijnt op 3 doelen, groot bereik']],
 pl:[['Wieża światła','Odsłania niewidzialnych'],['Ołtarz słońca','Studnia księżyca'],['Potężny promień słońca w jeden cel','Oświetla 3 cele, duży zasięg']],
 tr:[['Işık kulesi','Görünmezleri açığa çıkarır'],['Güneş sunağı','Ay kuyusu'],['Tek hedefe dev güneş ışını','3 hedefi aydınlatır, geniş menzil']],
 ru:[['Башня света','Раскрывает невидимых'],['Солнечный алтарь','Лунный колодец'],['Огромный солнечный луч в одну цель','Освещает 3 цели, большая дальность']],
 ja:[['光の塔','見えない敵をあばく'],['太陽の祭壇','月の泉'],['1体に巨大な太陽光線','3体を照らす・射程が長い']],
 ko:[['빛의 탑','보이지 않는 적을 드러냄'],['태양 제단','달의 샘'],['한 대상에게 거대한 햇살','3대상을 비춤, 긴 사거리']],
 zh:[['光明塔','显现隐形敌人'],['太阳祭坛','月之泉'],['对单个目标发射巨大日光','照射3个目标，射程远']]};
for(const lg in I18N){const o=I18N[lg],t=TX[lg]||TX.en;if(!o)continue;o.tw=o.tw||{};o.bn=o.bn||{};o.bd=o.bd||{};o.tw.light=t[0];o.bn.light=t[1];o.bd.light=t[2]}
// bemutatókártya a 61. pálya elején (egyszer)
const _sg=startGame;startGame=function(i){const r=_sg.apply(this,arguments);
 if(LEVELS[i]&&LEVELS[i].ch3&&!SAVE.seen['tower-light']){SAVE.seen['tower-light']=1;persist();const t=TX[lang]||TX.en;
  setTimeout(()=>showCard({icon:`<img src="assets/towers/light_2.webp?b=1797887486" alt="" style="width:92%;height:92%;object-fit:contain;margin-top:-6%">`,col:TD.light.col,kicker:L.newT,title:t[0][0],text:t[3]||TX.en[3]}),300)}
 return r};
try{if(typeof _packs!=='undefined')for(const k in _packs)delete _packs[k];applyLang()}catch(e){}
})();
// Kovácsműhely: a Fénytorony is fejleszthető, miután feloldódott (61. pálya). Sávok: sebzés, hatótáv, tüzelési sebesség; mesterség: +25% az árnylények ellen.
(function(){
 FORGE.light=[{st:'dmg',v:.08},{st:'rng',v:.06},{st:'rate',v:.06}];
 SHOP.push(...FORGE.light.map((f,i)=>({id:`f_light_${i}`,grp:'tow',tw:'light',st:f.st,v:f.v,max:5,cost:[30,60,110,180,260]})));
 const _r=M.rate;M.rate=t=>_r(t)*(t&&t.k==='light'?1+.06*FL('light',2):1);
 const MT={hu:['Hajnalhozó','a fény +25%-kal jobban sebzi az árnylényeket'],en:['Dawnbringer','light deals +25% more damage to shadow creatures'],de:['Morgenbringer','Licht verursacht +25 % mehr Schaden an Schattenwesen'],es:['Portador del alba','la luz hace un 25% más de daño a las criaturas de sombra'],fr:['Porteur d\'aube','la lumière inflige +25 % de dégâts aux créatures d\'ombre'],it:['Portatore d\'alba','la luce infligge +25% di danni alle creature d\'ombra'],pt:['Portador da aurora','a luz causa +25% de dano às criaturas das sombras'],nl:['Dageraadbrenger','licht doet +25% meer schade aan schaduwwezens'],pl:['Zwiastun świtu','światło zadaje +25% obrażeń istotom cienia'],tr:['Şafak Getiren','ışık gölge yaratıklarına %25 daha fazla hasar verir'],ru:['Несущий рассвет','свет наносит теням на 25% больше урона'],ja:['夜明けをもたらす者','光が影の魔物に25%多くダメージを与える'],ko:['새벽을 부르는 자','빛이 그림자 생물에게 25% 더 많은 피해를 줍니다'],zh:['黎明使者','光对暗影生物造成的伤害提高25%']};
 for(const lg in I18N){const o=I18N[lg];if(o&&o.mast)o.mast.light=MT[lg]||MT.en}
})();
