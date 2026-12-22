// Várvédők – III. fejezet: a két Rúnaszív-szilánk mint ritka szuperképesség + napfogyatkozás
// Szilánkrobbanás (shard): célzott, a 61. pályától; óriási robbanás, nagy sebzés + kábítás. Pályánként EGYSZER.
// Szilánkpajzs (shield): azonnali, a 66. pályától; 10 mp-ig a vár nem veszít életet, a tornyokat semmi nem bénítja. Pályánként EGYSZER.
// Napfogyatkozás: a 81. pályától néhány hullámonként (81–84: minden 4., 85–88: minden 3., 89: minden 2., 90: mindig).
//   Ilyenkor az árnylények (light.js SHADOW listája) 25%-kal gyorsabbak és 20%-kal kevesebbet sebződnek – a Fénytorony (holy) kivétel.
(function(){
SPELLS.shard={unlock:60,cd:9999,col:'#d8302a'};SPELLS.shield={unlock:65,cd:9999,col:'#e8b830'};
const img=k=>`<img src="assets/ui/sp_${k}.png?b=1797971264" alt="" style="width:100%;height:100%;object-fit:contain">`;
SPICON.shard=img('shard');SPICON.shield=img('shield');
const ONCE=['shard','shield'];
// szövegek: [név robbanás, leírás, név pajzs, leírás, napfogyatkozás felcím, cím, szöveg, sáv-felirat]
const TX={
hu:['Szilánkrobbanás','Koppints a gombra, majd a pályára: a Rúnaszív szilánkja óriási robbanással csapódik be, hatalmasat sebez, és elkábítja a közeli szörnyeket. Pályánként egyszer használható.','Szilánkpajzs','A két szilánk aranypajzsot von a vár és a tornyok köré 10 másodpercre: a vár nem veszít életet, a tornyokat semmi nem bénítja meg. Pályánként egyszer használható.','Új veszély','Napfogyatkozás','Néhány hullámonként elsötétül az ég. Ilyenkor az árnylények gyorsabbak és szívósabbak – de a Fénytorony továbbra is teljes erővel égeti őket. A fejezet vége felé egyre gyakoribb.','Napfogyatkozás!'],
en:['Shard Blast','Tap the button, then the map: a Rune Heart shard crashes down in a huge explosion, dealing massive damage and stunning nearby monsters. Once per level.','Shard Shield','The two shards raise a golden shield around the castle and towers for 10 seconds: the castle loses no lives and nothing can disable your towers. Once per level.','New danger','Eclipse','Every few waves the sky goes dark. Shadow creatures become faster and tougher – but the Light Tower still burns them at full power. It gets more frequent toward the end of the chapter.','Eclipse!'],
de:['Splitterexplosion','Tippe auf den Knopf und dann auf die Karte: Ein Runenherz-Splitter schlägt mit gewaltiger Explosion ein, verursacht riesigen Schaden und betäubt Monster in der Nähe. Einmal pro Level.','Splitterschild','Die zwei Splitter legen 10 Sekunden lang einen goldenen Schild um Burg und Türme: Die Burg verliert keine Leben, und nichts kann deine Türme lähmen. Einmal pro Level.','Neue Gefahr','Sonnenfinsternis','Alle paar Wellen verdunkelt sich der Himmel. Schattenwesen werden schneller und zäher – doch der Lichtturm verbrennt sie weiter mit voller Kraft. Gegen Ende des Kapitels immer häufiger.','Sonnenfinsternis!'],
es:['Explosión de fragmento','Toca el botón y luego el mapa: un fragmento del Corazón de las Runas cae con una enorme explosión, causa un daño tremendo y aturde a los monstruos cercanos. Una vez por nivel.','Escudo de fragmentos','Los dos fragmentos alzan un escudo dorado sobre el castillo y las torres durante 10 segundos: el castillo no pierde vidas y nada puede inutilizar tus torres. Una vez por nivel.','Nuevo peligro','Eclipse','Cada pocas oleadas el cielo se oscurece. Las criaturas de sombra se vuelven más rápidas y resistentes, pero la Torre de luz las sigue quemando con toda su fuerza. Es más frecuente hacia el final del capítulo.','¡Eclipse!'],
fr:['Explosion d’éclat','Touche le bouton puis la carte : un éclat du Cœur de Rune s’écrase dans une énorme explosion, inflige des dégâts massifs et étourdit les monstres proches. Une fois par niveau.','Bouclier d’éclats','Les deux éclats dressent un bouclier doré autour du château et des tours pendant 10 secondes : le château ne perd aucune vie et rien ne peut neutraliser tes tours. Une fois par niveau.','Nouveau danger','Éclipse','Toutes les quelques vagues, le ciel s’assombrit. Les créatures de l’ombre deviennent plus rapides et plus résistantes – mais la Tour de lumière les brûle toujours à pleine puissance. De plus en plus fréquent vers la fin du chapitre.','Éclipse !'],
it:['Esplosione di frammento','Tocca il pulsante e poi la mappa: un frammento del Cuore delle Rune precipita con un’enorme esplosione, infligge danni enormi e stordisce i mostri vicini. Una volta per livello.','Scudo di frammenti','I due frammenti alzano uno scudo dorato attorno al castello e alle torri per 10 secondi: il castello non perde vite e nulla può bloccare le tue torri. Una volta per livello.','Nuovo pericolo','Eclissi','Ogni poche ondate il cielo si oscura. Le creature d’ombra diventano più veloci e resistenti, ma la Torre della luce le brucia sempre a piena potenza. Sempre più frequente verso la fine del capitolo.','Eclissi!'],
pt:['Explosão de fragmento','Toque no botão e depois no mapa: um fragmento do Coração das Runas cai numa enorme explosão, causando dano imenso e atordoando monstros próximos. Uma vez por fase.','Escudo de fragmentos','Os dois fragmentos erguem um escudo dourado em volta do castelo e das torres por 10 segundos: o castelo não perde vidas e nada pode desativar suas torres. Uma vez por fase.','Novo perigo','Eclipse','A cada poucas ondas o céu escurece. As criaturas sombrias ficam mais rápidas e resistentes, mas a Torre de luz ainda as queima com força total. Fica mais frequente perto do fim do capítulo.','Eclipse!'],
nl:['Scherfexplosie','Tik op de knop en dan op de kaart: een scherf van het Runenhart slaat in met een enorme explosie, doet gigantische schade en verdooft monsters in de buurt. Eén keer per level.','Scherfschild','De twee scherven leggen 10 seconden een gouden schild om kasteel en torens: het kasteel verliest geen levens en niets kan je torens uitschakelen. Eén keer per level.','Nieuw gevaar','Zonsverduistering','Om de paar golven wordt de hemel donker. Schaduwwezens worden sneller en taaier – maar de Lichttoren verbrandt ze nog steeds met volle kracht. Komt vaker voor tegen het einde van het hoofdstuk.','Zonsverduistering!'],
pl:['Wybuch odłamka','Dotknij przycisku, a potem mapy: odłamek Serca Run spada z potężnym wybuchem, zadaje ogromne obrażenia i ogłusza pobliskie potwory. Raz na poziom.','Tarcza odłamków','Dwa odłamki otaczają zamek i wieże złotą tarczą na 10 sekund: zamek nie traci życia, a nic nie może unieruchomić twoich wież. Raz na poziom.','Nowe zagrożenie','Zaćmienie','Co kilka fal niebo ciemnieje. Istoty cienia stają się szybsze i wytrzymalsze – ale Wieża światła wciąż pali je z pełną mocą. Pod koniec rozdziału zdarza się coraz częściej.','Zaćmienie!'],
tr:['Parça Patlaması','Düğmeye, sonra haritaya dokun: bir Rün Kalbi parçası dev bir patlamayla düşer, büyük hasar verir ve yakındaki canavarları sersemletir. Bölüm başına bir kez.','Parça Kalkanı','İki parça, kale ve kulelerin çevresine 10 saniyeliğine altın bir kalkan örer: kale can kaybetmez ve hiçbir şey kulelerini etkisiz bırakamaz. Bölüm başına bir kez.','Yeni tehlike','Güneş Tutulması','Birkaç dalgada bir gökyüzü kararır. Gölge yaratıkları hızlanır ve dayanıklılaşır – ama Işık kulesi onları hâlâ tam güçle yakar. Bölümün sonuna doğru daha sık olur.','Tutulma!'],
ru:['Взрыв осколка','Нажми кнопку, затем на карту: осколок Сердца Рун падает с огромным взрывом, наносит колоссальный урон и оглушает монстров рядом. Один раз за уровень.','Щит осколков','Два осколка окружают замок и башни золотым щитом на 10 секунд: замок не теряет жизней, и ничто не может обездвижить твои башни. Один раз за уровень.','Новая угроза','Затмение','Каждые несколько волн небо темнеет. Теневые существа становятся быстрее и крепче – но Башня света по-прежнему жжёт их в полную силу. К концу главы затмения всё чаще.','Затмение!'],
ja:['欠片の爆発','ボタンを押してからマップをタップ：ルーンの心臓の欠片が大爆発とともに落ち、大ダメージを与えて周囲のモンスターを気絶させる。1ステージに1回。','欠片の盾','二つの欠片が城と塔を10秒間黄金の盾で包む：城はライフを失わず、塔は何にも封じられない。1ステージに1回。','新たな脅威','日食','数ウェーブごとに空が暗くなる。影の魔物は速く、しぶとくなる――だが光の塔は変わらず全力で焼き払う。章の終わりに近づくほど頻繁になる。','日食！'],
ko:['조각 폭발','버튼을 누른 뒤 맵을 탭하세요: 룬 심장 조각이 거대한 폭발과 함께 떨어져 막대한 피해를 주고 주변 몬스터를 기절시킵니다. 스테이지당 한 번.','조각 방패','두 조각이 10초 동안 성과 타워를 황금 방패로 감쌉니다: 성은 생명을 잃지 않고, 타워는 어떤 것에도 봉쇄되지 않습니다. 스테이지당 한 번.','새로운 위험','일식','몇 웨이브마다 하늘이 어두워집니다. 그림자 생물이 더 빠르고 단단해지지만, 빛의 탑은 여전히 전력으로 태웁니다. 챕터 끝으로 갈수록 잦아집니다.','일식!'],
zh:['碎片爆裂','点击按钮，再点击地图：符文之心的碎片伴随巨大爆炸坠落，造成巨额伤害并眩晕附近怪物。每关一次。','碎片护盾','两块碎片为城堡和塔楼撑起10秒的金色护盾：城堡不会损失生命，塔楼也不会被任何东西封锁。每关一次。','新的危险','日食','每隔几波，天空就会变暗。暗影生物会变得更快更坚韧——但光明塔依然全力灼烧它们。越接近章节末尾越频繁。','日食！']};
for(const lg in I18N){const o=I18N[lg],t=TX[lg]||TX.en;if(!o)continue;o.spn=o.spn||{};o.spd=o.spd||{};o.spn.shard=t[0];o.spd.shard=t[1];o.spn.shield=t[2];o.spd.shield=t[3]}
const tx=()=>TX[lang]||TX.en;
// a gombok: pályánként egy töltet, nem töltődik vissza
const _rsS=reset;reset=function(){const r=_rsS.apply(this,arguments);if(S){S.ch=S.ch||{};S.cd=S.cd||{};for(const k of ONCE){S.ch[k]=1;S.cd[k]=0}S.shieldT=0;S.ecl=0;S.eclA=0}renderSpells();return r};
const SH=window.SHADOW_K||new Set();
// Szilánkpajzs: azonnal (a többi gombkezelő előtt elkapjuk)
$('#spells').addEventListener('click',e=>{const b=e.target.closest('.sp');if(!b||b.dataset.sp!=='shield')return;e.stopImmediatePropagation();
 if(b.disabled||!S||S.over||!(S.ch.shield>0))return;S.ch.shield=0;spellUsed();S.shieldT=10;sfx('boost');S.flash=.25;
 const c=LV.castle;S.fx.push({ring:1,col:'#ffd65a',x:c.x+c.w/2,y:c.y-.2,r:2.2,t:0,life:.7});
 for(const t of S.towers){t.scream=0;t.icy=0;S.fx.push({ring:1,col:'#ffe58a',x:t.x+.5,y:t.y+.5,r:.7,t:0,life:.5})}
 S.fx.push({x:COLS/2,y:ROWS*.35,txt:'🛡 '+tx()[2],col:'#ffe58a',t:0,life:1.8,big:1});updateSpellBar()},true);
// Szilánkrobbanás: célzott
const _ca=castAt;castAt=function(x,y){if(S.aim!=='shard')return _ca.apply(this,arguments);S.aim=null;
 if(!(S.ch.shard>0))return renderPanel();S.ch.shard=0;spellUsed();sfx('meteor');S.fx.push({shardfall:1,txt:'',x,y,t:0,life:1,dmg:(260+S.wave*50)*M.meteor()});renderPanel()};
const _up=updatePowers;updatePowers=function(dt){_up(dt);
 for(const f of S.fx)if(f.shardfall&&!f.hit&&f.t>=f.life*.28){f.hit=1;const R=2.4;
  for(const e of S.enemies)if(!e.gone&&!(e.under>0)&&Math.hypot(e.x-f.x,e.y-f.y)<=R){hit(e,f.dmg,'spell');if(!e.gone)e.stun=Math.max(e.stun||0,1.5)}
  S.fx.push({ring:1,col:'#ff3a2a',x:f.x,y:f.y,r:R,t:0,life:.55});S.fx.push({ring:1,col:'#ffd65a',x:f.x,y:f.y,r:R*.6,t:0,life:.4});
  blastFx(f.x,f.y,R);for(let i=0;i<22;i++)puff(f.x,f.y,i%3?'#ff3a2a':'#ffd65a',1,3.2,.09,.8,-.3);S.flash=.15;shake(.7,.35);sfx('boom')}
 if(S.shieldT>0){S.shieldT-=dt;for(const t of S.towers){t.scream=0;t.icy=0}}};
// a vár pajzs alatt nem veszít életet (game.js: S.shieldT>0 esetén 0 sebzés); itt csak a jelzés
// napfogyatkozás
const eclEvery=i=>i<80?0:i<84?4:i<88?3:i<89?2:1;
const _sw=startWave;startWave=function(){const r=_sw.apply(this,arguments);try{const n=(window.isEndless&&isEndless())?0:eclEvery(CUR);const on=!!(n&&S.wave%n===0);
 if(on&&!S.ecl){sfx('freeze');S.fx.push({x:COLS/2,y:ROWS*.4,txt:'🌑 '+tx()[7],col:'#d7b8ff',t:0,life:2.2,big:1});shake(.3,.15)}S.ecl=on?1:0;
 if(on&&!SAVE.seen.eclipse){SAVE.seen.eclipse=1;persist();const t=tx();showCard({icon:'<img src="assets/fx/eclipse.webp?b=1797971264" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">',col:'#6a2aa0',kicker:t[4],title:t[5],text:t[6]})}}catch(e){}return r};
const _h=hit;hit=function(e,amount,type){if(S&&S.ecl&&e&&SH.has(e.k)&&type!=='holy')amount*=.8;return _h(e,amount,type)};
const _u=update;update=function(dt){const l0=S?S.lives:0;_u(dt);if(!S)return;
 S.eclA=Math.max(0,Math.min(1,(S.eclA||0)+(S.ecl?dt:-dt)*.8));
 if(S.ecl&&!S.over)for(const e of S.enemies){if(e.gone||!SH.has(e.k)||e.stun>0||e.frz>0||e.under>0)continue;const E=ED[e.k];if(!E||!E.sp)continue;e.d+=E.sp*(e.spm||1)*(e.slow>0?1-e.sf:1)*.25*dt}};
// rajz: napfogyatkozás-réteg, aranypajzs, zuhanó szilánk
const EI=new Image();EI.src='assets/fx/eclipse.webp?b=1797971264';
// effektlapok (átlátszó hátterű webp, a fényességből számolt alfával): 8 kocka, 272 px széles cellák
const SB=new Image();SB.src='assets/fx/shardboom.webp?b=1797971264';const DI=new Image();DI.src='assets/fx/shielddome.webp?b=1797971264';
const ok=i=>i.complete&&i.naturalWidth>0;
const frame=(g,im,k,X,Y,w,ax,ay,a)=>{const cw=im.naturalWidth/8,ch=im.naturalHeight,h=w*ch/cw;g.save();g.globalCompositeOperation='source-over';g.globalAlpha=a;g.drawImage(im,k*cw,0,cw,ch,X-w*ax,Y-h*ay,w,h);g.restore()};
const _dw=drawWeather;drawWeather=function(now){_dw.apply(this,arguments);if(!S)return;const g=cx,W=COLS*T,H=ROWS*T;
 if(S.eclA>0&&!LV.cursed){g.save();g.setTransform(1,0,0,1,0,0);const W=g.canvas.width,H=g.canvas.height;g.globalAlpha=.55*S.eclA;g.globalCompositeOperation='multiply';if(EI.complete&&EI.naturalWidth)g.drawImage(EI,0,0,W,H);else{g.fillStyle='#4a2a6a';g.fillRect(0,0,W,H)}
  g.globalCompositeOperation='source-over';g.globalAlpha=.25*S.eclA;const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.65);gr.addColorStop(0,'#0000');gr.addColorStop(1,'#12001e');g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
 if(S.shieldT>0){const c=LV.castle,X=(c.x+c.w/2)*T,Y=(c.y-.2)*T,a=Math.min(1,S.shieldT/.6)*(.75+.25*Math.sin(now/140));
  if(ok(DI))frame(g,DI,Math.floor(now/95)%8,X,(c.y+1.15)*T,T*4.2,.5,.91,Math.min(1,S.shieldT/.6)*.72);g.save();if(!ok(DI)){
  const gr=g.createRadialGradient(X,Y,T*.3,X,Y,T*1.9);gr.addColorStop(0,'#ffe58a00');gr.addColorStop(.75,`rgba(255,214,90,${.22*a})`);gr.addColorStop(1,`rgba(255,240,170,${.5*a})`);g.fillStyle=gr;g.beginPath();g.ellipse(X,Y,T*1.9,T*1.6,0,0,7);g.fill();
  g.strokeStyle=`rgba(255,230,140,${.8*a})`;g.lineWidth=2.5;g.stroke()}
  for(const t of S.towers){g.strokeStyle=`rgba(255,220,110,${.55*a})`;g.lineWidth=2;g.beginPath();g.ellipse((t.x+.5)*T,(t.y+.6)*T,T*.5,T*.34,0,0,7);g.stroke()}g.restore()}
 for(const f of S.fx)if(f.shardfall&&ok(SB)){const k=Math.min(7,Math.floor(f.t/f.life*8)),w=2.4*2*T*272/245;frame(g,SB,k,f.x*T,f.y*T,w,.5,.72,k>5?1-(f.t/f.life-.75)*2:1)}
 else if(f.shardfall&&!f.hit){const p=f.t/f.life,X=f.x*T,Y=(f.y-(1-p)*4)*T,s=T*.32;g.save();g.translate(X,Y);g.rotate(p*5);
  g.shadowColor='#ff3a2a';g.shadowBlur=18;g.fillStyle='#e8242a';g.beginPath();g.moveTo(0,-s);g.lineTo(s*.55,0);g.lineTo(0,s);g.lineTo(-s*.55,0);g.closePath();g.fill();
  g.fillStyle='#ff9a8a';g.beginPath();g.moveTo(0,-s);g.lineTo(s*.2,0);g.lineTo(0,s*.6);g.closePath();g.fill();g.restore();
  g.strokeStyle=`rgba(255,80,60,${.5*p})`;g.lineWidth=2;g.setLineDash([5,5]);g.beginPath();g.arc(f.x*T,f.y*T,2.4*T,0,7);g.stroke();g.setLineDash([])}};
try{applyLang()}catch(e){}
})();
