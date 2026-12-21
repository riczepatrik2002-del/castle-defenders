// Várvédők – III. fejezet: Árnyék-ág (Malgor ajándéka)
// A 3. szintű torony harmadik ága (br=2). Elérhető a 76. pályától (CUR>=75) a III. fejezetben, ha a játékos nem utasította el Malgort
// (csak ha a 75. pálya utáni döntésnél megbízott Malgorban: SAVE.malgor==='yes' – comic.js malgorAsk).
// Ára a normál ág-ár 3×-a; kb. 1,8–2× olyan erős, mint a jobbik normál ág, és felfedi a láthatatlan szörnyeket a hatótávjában.
// Statok: TD[k].b[2] a data.js-ben. Képek: assets/towers/<k>_S.webp. A választás végleges (nincs A/B csere).
(function(){
const SK6=['archer','cannon','mage','lightning','barracks','ballista','light'];
// Fénytorony Árnyék-ága: „Fekete Nap” – árnyfény 2 célpontra, nagy hatótáv (a Holdkútja ~2×-e)
if(TD.light&&!TD.light.b[2])TD.light.b[2]={d:62,r:3.9,f:1.6,multi:2};
const VIO='#b46cff',VIO2='#5a2a8a';
const onAt=i=>{const l=LEVELS[i];return !!(l&&l.ch3&&i>=75&&SAVE.malgor==='yes')};
window.shadowOn=()=>typeof CUR!=='undefined'&&onAt(CUR);
brList=function(t){return shadowOn()&&SK6.includes(t.k)&&TD[t.k].b[2]?[0,1,2]:[0,1]};
brCost=function(k,b){return TD[k].br*(b===2?3:1)};
// képek
for(const k of SK6){if(!SPRITES[k]||SPRITES[k].includes('S')&&SPR[k+'S'])continue;SPRITES[k]+='S';const im=new Image();im.onload=()=>measure(im);
 // ha a képe még nincs meg (light_S.webp), a Napoltár képe lilásfeketére színezve
 im.onerror=()=>{const a=SPR[k+'A'];const mk=()=>{const c=document.createElement('canvas');c.width=a.naturalWidth;c.height=a.naturalHeight;const x=c.getContext('2d');try{x.filter='grayscale(.6) brightness(.55) sepia(1) hue-rotate(225deg) saturate(2.4)'}catch(e){}x.drawImage(a,0,0);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;SPR[k+'S']=c;try{measure(c)}catch(e){}};if(a&&a.complete&&a.naturalWidth)mk();else if(a)a.addEventListener('load',mk)};
 im.src=`assets/towers/${k}_S.webp?b=1797875737`;SPR[k+'S']=im}
const isS=t=>t&&t.l===3&&t.br===2;
// felfedi a láthatatlant + vásárláskor árnyrobbanás
const _u=update;update=function(dt){_u(dt);if(!S)return;
 for(const t of S.towers)if(isS(t)&&!t.shFx){t.shFx=1;const x=t.x+.5,y=t.y+.2;for(let i=0;i<26;i++)puff(x,y,i%2?VIO:'#1a0b2a',1,2.6,.08,.8,-.5);
  S.fx.push({ring:1,col:VIO,x,y,r:1.6,t:0,life:.55});S.fx.push({x,y:y-.8,txt:(TX[lang]||TX.en)[0][t.k],col:'#e2c8ff',t:0,life:1.8,big:1});S.flash=.15;shake(.15,.12)}
 const sh=S.towers.filter(isS);if(!sh.length)return;
 for(const e of S.enemies)if(!e.gone&&ED[e.k].stealth&&!e.seen&&sh.some(t=>Math.hypot(e.x-t.x-.5,e.y-t.y-.5)<=range(t)))e.seen=true};
const _ch=canHit;canHit=function(t,e){if(isS(t)&&ED[e.k].stealth&&!e.seen&&Math.hypot(e.x-t.x-.5,e.y-t.y-.5)<=range(t))e.seen=true;return _ch(t,e)};
// fekete-lila láncvillám
const _cn=chain;chain=function(t){const n=S.fx.length;_cn.apply(this,arguments);if(isS(t))for(let i=n;i<S.fx.length;i++)if(S.fx[i].bolt)S.fx[i].col=VIO};
// lövedék: lila árnyfény a lövedék körül
const _ds=drawShot;drawShot=function(o,now){if(o.br===2){const g=cx,X=o.x*T,Y=o.y*T,r=T*(o.k==='cannon'?.3:.22),gr=g.createRadialGradient(X,Y,0,X,Y,r);
  gr.addColorStop(0,VIO+'cc');gr.addColorStop(.5,VIO2+'88');gr.addColorStop(1,'#0000');g.fillStyle=gr;circ(g,X,Y,r);if(Math.random()<.25)puff(o.x,o.y,VIO,1,.4,.05,.35)}
 return _ds.apply(this,arguments)};
// torony: lassan szálló árnyfoszlányok
const _dt=drawTower;drawTower=function(t,now){_dt.apply(this,arguments);if(isS(t)&&S&&!S.paused&&Math.random()<.05)puff(t.x+.5+(Math.random()-.5)*.5,t.y+.1,Math.random()<.5?VIO:'#2a123f',1,.5,.06,.9,-.6)};
// árnyékkatona: amíg nincs saját lapja (assets/units/ss_shadow.png → HSHEETS.s_shadow), a lovag sötétre színezve, lila aurával
const _dso=drawSoldier;drawSoldier=function(s,arm,kind){if(kind!=='shadow')return _dso.apply(this,arguments);
 if(typeof hsReady==='function'&&HSHEETS.s_shadow&&hsReady('s_shadow'))return _dso(s,arm,'shadow');
 const g=cx,X=s.x*T,Y=s.y*T,gr=g.createRadialGradient(X,Y,0,X,Y,T*.32);gr.addColorStop(0,VIO+'66');gr.addColorStop(1,'#0000');g.fillStyle=gr;circ(g,X,Y,T*.32);
 if(s.tk)return _dso(s,arm,'knight');
 g.save();try{g.filter='brightness(.55) sepia(1) hue-rotate(225deg) saturate(2.2)'}catch(e){}_dso(s,arm,'knight');g.restore();
 if(Math.random()<.04)puff(s.x+(Math.random()-.5)*.3,s.y-.25,VIO,1,.6,.04,.6,-.5)};
// gomb stílusa: az Árnyék-ág egy teljes sorban, sötétlila
{const st=document.createElement('style');st.textContent=`.brs .br.brS{grid-column:1/-1;display:grid;grid-template-columns:50px 1fr auto;grid-template-rows:auto auto;align-items:center;column-gap:10px;text-align:left;background:linear-gradient(180deg,#3a1d5c,#170a26)!important;border:1px solid #9a5cff!important;box-shadow:0 0 12px #8a4fd066,inset 0 1px 0 #ffffff22}
.brs .br.brS .tspr{grid-row:1/3;grid-column:1;margin:0}.brs .br.brS b{grid-column:2;color:#e9d4ff}.brs .br.brS span{grid-column:2;color:#c7b2e6}.brs .br.brS em{grid-column:3;grid-row:1/3}`;document.head.appendChild(st)}
// szövegek: [név], [leírás], [kártya: felcím, cím, szöveg]
const N=(a,c,m,l,b,ba)=>({archer:a,cannon:c,mage:m,lightning:l,barracks:b,ballista:ba});
const TX={
 hu:[N('Árnyéknyilas','Árnyékmozsár','Árnymágus','Fekete Vihar','Árnyéklégió','Éjszigony'),N('Árnyéknyilak 2 célpontra, gyors, nagy hatótáv','Hatalmas árnyrobbanás, gyors újratöltés','Árnytűz: erős égetés','Fekete villám, 3 ugrás, kábít','4 árnylovag: páncélos, kemény ütés','Óriási sebzés földre és levegőbe'),
  ['Malgor ajándéka','Árnyék-ág','Malgor sötét tudása a tornyaidba költözik. A 3. szint után egy harmadik, ÁRNYÉK-ág is választható: majdnem kétszer olyan erős, és felfedi a láthatatlan szörnyeket – de háromszor annyiba kerül. A választás végleges.']],
 en:[N('Shadow Archer','Shadow Mortar','Shadow Mage','Black Storm','Shadow Legion','Night Harpoon'),N('Shadow arrows at 2 targets, fast, long range','Huge shadow blast, quick reload','Shadowfire: strong burn','Black lightning, 3 jumps, stuns','4 shadow knights: armored, hard-hitting','Massive damage to ground and air'),
  ['Malgor’s gift','Shadow Branch','Malgor’s dark knowledge flows into your towers. After level 3 you can pick a third, SHADOW branch: almost twice as strong and it reveals invisible monsters – but it costs three times as much. The choice is final.']],
 de:[N('Schattenschütze','Schattenmörser','Schattenmagier','Schwarzer Sturm','Schattenlegion','Nachtharpune'),N('Schattenpfeile auf 2 Ziele, schnell, große Reichweite','Gewaltige Schattenexplosion, schnelles Nachladen','Schattenfeuer: starker Brand','Schwarzer Blitz, 3 Sprünge, betäubt','4 Schattenritter: gepanzert, harte Schläge','Riesiger Schaden am Boden und in der Luft'),
  ['Malgors Geschenk','Schattenzweig','Malgors dunkles Wissen fließt in deine Türme. Nach Stufe 3 kannst du einen dritten, SCHATTEN-Zweig wählen: fast doppelt so stark und er enthüllt unsichtbare Monster – kostet aber dreimal so viel. Die Wahl ist endgültig.']],
 es:[N('Arquero sombrío','Mortero sombrío','Mago sombrío','Tormenta negra','Legión sombría','Arpón nocturno'),N('Flechas de sombra a 2 objetivos, rápido, gran alcance','Enorme explosión de sombra, recarga rápida','Fuego sombrío: quemadura fuerte','Rayo negro, 3 saltos, aturde','4 caballeros sombríos: blindados, golpes duros','Daño enorme por tierra y aire'),
  ['El regalo de Malgor','Rama sombría','El saber oscuro de Malgor fluye a tus torres. Tras el nivel 3 puedes elegir una tercera rama SOMBRÍA: casi el doble de fuerte y revela a los monstruos invisibles, pero cuesta el triple. La elección es definitiva.']],
 fr:[N('Archer de l’ombre','Mortier de l’ombre','Mage de l’ombre','Tempête noire','Légion de l’ombre','Harpon nocturne'),N('Flèches d’ombre sur 2 cibles, rapide, longue portée','Énorme explosion d’ombre, rechargement rapide','Feu d’ombre : forte brûlure','Éclair noir, 3 rebonds, étourdit','4 chevaliers de l’ombre : blindés, coups puissants','Dégâts énormes au sol et dans les airs'),
  ['Le don de Malgor','Branche de l’ombre','Le savoir obscur de Malgor coule dans tes tours. Après le niveau 3, tu peux choisir une troisième branche, l’OMBRE : presque deux fois plus forte, elle révèle les monstres invisibles – mais coûte trois fois plus. Le choix est définitif.']],
 it:[N('Arciere d’ombra','Mortaio d’ombra','Mago d’ombra','Tempesta nera','Legione d’ombra','Arpione notturno'),N('Frecce d’ombra su 2 bersagli, veloce, gittata ampia','Enorme esplosione d’ombra, ricarica rapida','Fuoco d’ombra: forte bruciatura','Fulmine nero, 3 salti, stordisce','4 cavalieri d’ombra: corazzati, colpi duri','Danni enormi a terra e in aria'),
  ['Il dono di Malgor','Ramo d’ombra','Il sapere oscuro di Malgor scorre nelle tue torri. Dopo il livello 3 puoi scegliere un terzo ramo, l’OMBRA: quasi il doppio più forte e rivela i mostri invisibili, ma costa il triplo. La scelta è definitiva.']],
 pt:[N('Arqueiro sombrio','Morteiro sombrio','Mago sombrio','Tempestade negra','Legião sombria','Arpão noturno'),N('Flechas sombrias em 2 alvos, rápido, grande alcance','Enorme explosão sombria, recarga rápida','Fogo sombrio: queimadura forte','Raio negro, 3 saltos, atordoa','4 cavaleiros sombrios: blindados, golpes fortes','Dano enorme em terra e no ar'),
  ['O presente de Malgor','Ramo sombrio','O saber sombrio de Malgor flui para as suas torres. Após o nível 3 você pode escolher um terceiro ramo SOMBRIO: quase duas vezes mais forte e revela monstros invisíveis – mas custa o triplo. A escolha é definitiva.']],
 nl:[N('Schaduwboogschutter','Schaduwmortier','Schaduwmagiër','Zwarte storm','Schaduwlegioen','Nachtharpoen'),N('Schaduwpijlen op 2 doelen, snel, groot bereik','Enorme schaduwexplosie, snel herladen','Schaduwvuur: sterke brand','Zwarte bliksem, 3 sprongen, verdooft','4 schaduwridders: gepantserd, harde klappen','Enorme schade op de grond en in de lucht'),
  ['Malgors geschenk','Schaduwtak','Malgors duistere kennis stroomt je torens in. Na niveau 3 kun je een derde, SCHADUW-tak kiezen: bijna twee keer zo sterk en hij onthult onzichtbare monsters – maar kost drie keer zoveel. De keuze is definitief.']],
 pl:[N('Łucznik cienia','Moździerz cienia','Mag cienia','Czarna burza','Legion cienia','Nocny harpun'),N('Strzały cienia w 2 cele, szybko, duży zasięg','Potężny wybuch cienia, szybkie przeładowanie','Ogień cienia: silne podpalenie','Czarny piorun, 3 skoki, ogłusza','4 rycerzy cienia: opancerzeni, mocne ciosy','Ogromne obrażenia na ziemi i w powietrzu'),
  ['Dar Malgora','Gałąź cienia','Mroczna wiedza Malgora wnika w twoje wieże. Po 3. poziomie możesz wybrać trzecią gałąź – CIEŃ: prawie dwa razy silniejszą, odsłaniającą niewidzialne potwory, ale trzy razy droższą. Wybór jest ostateczny.']],
 tr:[N('Gölge Okçusu','Gölge Havanı','Gölge Büyücüsü','Kara Fırtına','Gölge Lejyonu','Gece Zıpkını'),N('2 hedefe gölge okları, hızlı, geniş menzil','Dev gölge patlaması, hızlı dolum','Gölge ateşi: güçlü yanma','Kara şimşek, 3 sıçrama, sersemletir','4 gölge şövalye: zırhlı, sert vuruş','Yerde ve havada devasa hasar'),
  ['Malgor’un armağanı','Gölge Dalı','Malgor’un karanlık bilgisi kulelerine akıyor. 3. seviyeden sonra üçüncü bir GÖLGE dalı seçebilirsin: neredeyse iki kat güçlü ve görünmez canavarları açığa çıkarır – ama üç kat pahalı. Seçim kesindir.']],
 ru:[N('Теневой лучник','Теневая мортира','Теневой маг','Чёрная буря','Теневой легион','Ночной гарпун'),N('Теневые стрелы в 2 цели, быстро, большая дальность','Мощный теневой взрыв, быстрая перезарядка','Теневой огонь: сильный поджог','Чёрная молния, 3 прыжка, оглушает','4 теневых рыцаря: в броне, мощные удары','Огромный урон по земле и воздуху'),
  ['Дар Малгора','Ветка тени','Тёмное знание Малгора наполняет твои башни. После 3-го уровня можно выбрать третью ветку — ТЕНЬ: почти вдвое сильнее и раскрывает невидимых монстров, но стоит втрое дороже. Выбор окончательный.']],
 ja:[N('影の射手','影の臼砲','影の魔術師','黒き嵐','影の軍団','夜の銛'),N('影の矢を2体に・速い・射程が長い','巨大な影の爆発・装填が速い','影の炎：強い炎上','黒い雷・3回跳ねる・気絶','影の騎士4人：重装・強打','地上も空中も大ダメージ'),
  ['マルゴルの贈り物','影の系統','マルゴルの闇の知恵が塔に流れ込む。レベル3のあと、第3の「影」系統を選べる：ほぼ2倍の強さで、見えないモンスターもあばく。ただし価格は3倍。選択は取り消せない。']],
 ko:[N('그림자 궁수','그림자 박격포','그림자 마법사','검은 폭풍','그림자 군단','밤의 작살'),N('그림자 화살 2대상, 빠름, 긴 사거리','거대한 그림자 폭발, 빠른 장전','그림자 불꽃: 강한 화상','검은 번개, 3회 튕김, 기절','그림자 기사 4명: 중갑, 강타','지상과 공중에 막대한 피해'),
  ['말고르의 선물','그림자 갈래','말고르의 어둠의 지식이 타워에 깃듭니다. 3레벨 이후 세 번째 그림자 갈래를 고를 수 있습니다: 거의 두 배 강하고 보이지 않는 몬스터를 드러내지만, 가격은 세 배입니다. 선택은 되돌릴 수 없습니다.']],
 zh:[N('暗影射手','暗影迫击炮','暗影法师','黑色风暴','暗影军团','夜之鱼叉'),N('暗影箭射2个目标，快速，射程远','巨大暗影爆炸，装填快','暗影之火：强力灼烧','黑色闪电，弹跳3次，眩晕','4名暗影骑士：重甲，重击','对地面和空中造成巨大伤害'),
  ['马尔戈的礼物','暗影分支','马尔戈的黑暗知识流入你的塔中。3级之后可选择第三条“暗影”分支：强度几乎翻倍，并能显现隐形怪物——但价格是三倍。选择不可更改。']]};
const LN={hu:['Fekete Nap','Árnyfény 2 célpontra, nagy hatótáv'],en:['Black Sun','Shadowlight at 2 targets, long range'],de:['Schwarze Sonne','Schattenlicht auf 2 Ziele, große Reichweite'],es:['Sol Negro','Luz sombría a 2 objetivos, gran alcance'],
 fr:['Soleil Noir','Lumière d’ombre sur 2 cibles, longue portée'],it:['Sole Nero','Luce d’ombra su 2 bersagli, gittata ampia'],pt:['Sol Negro','Luz sombria em 2 alvos, grande alcance'],nl:['Zwarte Zon','Schaduwlicht op 2 doelen, groot bereik'],
 pl:['Czarne Słońce','Światło cienia w 2 cele, duży zasięg'],tr:['Kara Güneş','2 hedefe gölge ışığı, geniş menzil'],ru:['Чёрное солнце','Теневой свет по 2 целям, большая дальность'],ja:['黒い太陽','影の光を2体に・射程が長い'],
 ko:['검은 태양','그림자 빛 2대상, 긴 사거리'],zh:['黑日','暗影之光射2个目标，射程远']};
for(const lg in I18N){const o=I18N[lg],t=TX[lg]||TX.en;if(!o||!o.bn||!o.bd)continue;for(const k of SK6){const nm=k==='light'?(LN[lg]||LN.en)[0]:t[0][k],ds=k==='light'?(LN[lg]||LN.en)[1]:t[1][k];if(o.bn[k])o.bn[k][2]=nm;if(o.bd[k])o.bd[k][2]=ds}}
// bemutatókártya Malgor portréjával, amikor először elérhető
const intro=(dl)=>{if(SAVE.seen['tower-shadow'])return;SAVE.seen['tower-shadow']=1;persist();const c=(TX[lang]||TX.en)[2];
  setTimeout(()=>showCard({icon:`<img src="assets/units/malgor.png?b=1797875737" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">`,col:'#7a3fc0',kicker:c[0],title:c[1],text:c[2]}),dl)};
window.SHADOW_INTRO=()=>{if(shadowOn())intro(300)};
const _sg=startGame;startGame=function(i){const r=_sg.apply(this,arguments);if(onAt(i))intro(400);return r};
// árnyékkatona animációs lapja
HSHEETS.s_shadow={src:'assets/units/ss_shadow.png?b=1797875737',fw:269,fh:167,fig:148};
try{if(typeof _packs!=='undefined')for(const k in _packs)delete _packs[k];applyLang()}catch(e){}
})();
