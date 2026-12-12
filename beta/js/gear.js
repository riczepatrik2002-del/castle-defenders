// Hős-felszerelés ládákból. Bővíthető: új tárgy = új sor a GEAR listában (+ név a GN-ben + kép assets/gear/<id>.webp).
// Helyek: kard (sebzés), páncél (életerő), amulett (gyorsabb képesség és újraéledés). Ritkaság: 0 közönséges … 3 legendás.
(function(){
const RAR=[{b:.05,col:'#9aa3ad',dup:3},{b:.10,col:'#3d8fe0',dup:6},{b:.18,col:'#a456e8',dup:12},{b:.30,col:'#f0a020',dup:25}];
const GEAR=[
 {id:'sw0',slot:'sword',r:0},{id:'sw1',slot:'sword',r:1},{id:'sw2',slot:'sword',r:2},{id:'sw3',slot:'sword',r:3},
 {id:'ar0',slot:'armor',r:0},{id:'ar1',slot:'armor',r:1},{id:'ar2',slot:'armor',r:2},{id:'ar3',slot:'armor',r:3},
 {id:'am0',slot:'amulet',r:0},{id:'am1',slot:'amulet',r:1},{id:'am2',slot:'amulet',r:2},{id:'am3',slot:'amulet',r:3}];
const SLOTS=['sword','armor','amulet'];
// ládák: ritkaság-esélyek (közönséges, ritka, epikus, legendás)
const CHEST={wood:[80,18,2,0],silver:[55,35,9,1],gold:[25,45,24,6]};
const GN={
hu:{sw0:'Vaskard',sw1:'Ezüstpenge',sw2:'Rúnakard',sw3:'Sárkányölő',ar0:'Bőrvért',ar1:'Láncing',ar2:'Lovagi vért',ar3:'Napvért',am0:'Csontamulett',am1:'Holdkő',am2:'Rúnaamulett',am3:'Főnixszív'},
en:{sw0:'Iron Sword',sw1:'Silver Blade',sw2:'Rune Sword',sw3:'Dragonslayer',ar0:'Leather Armor',ar1:'Chainmail',ar2:'Knight’s Plate',ar3:'Sun Plate',am0:'Bone Amulet',am1:'Moonstone',am2:'Rune Amulet',am3:'Phoenix Heart'},
de:{sw0:'Eisenschwert',sw1:'Silberklinge',sw2:'Runenschwert',sw3:'Drachentöter',ar0:'Lederrüstung',ar1:'Kettenhemd',ar2:'Ritterrüstung',ar3:'Sonnenrüstung',am0:'Knochenamulett',am1:'Mondstein',am2:'Runenamulett',am3:'Phönixherz'},
es:{sw0:'Espada de hierro',sw1:'Hoja de plata',sw2:'Espada rúnica',sw3:'Matadragones',ar0:'Armadura de cuero',ar1:'Cota de malla',ar2:'Armadura de caballero',ar3:'Armadura solar',am0:'Amuleto de hueso',am1:'Piedra lunar',am2:'Amuleto rúnico',am3:'Corazón de fénix'},
fr:{sw0:'Épée de fer',sw1:'Lame d’argent',sw2:'Épée runique',sw3:'Tueuse de dragons',ar0:'Armure de cuir',ar1:'Cotte de mailles',ar2:'Armure de chevalier',ar3:'Armure solaire',am0:'Amulette d’os',am1:'Pierre de lune',am2:'Amulette runique',am3:'Cœur de phénix'},
it:{sw0:'Spada di ferro',sw1:'Lama d’argento',sw2:'Spada runica',sw3:'Ammazzadraghi',ar0:'Armatura di cuoio',ar1:'Cotta di maglia',ar2:'Armatura da cavaliere',ar3:'Armatura solare',am0:'Amuleto d’osso',am1:'Pietra di luna',am2:'Amuleto runico',am3:'Cuore di fenice'},
pt:{sw0:'Espada de ferro',sw1:'Lâmina de prata',sw2:'Espada rúnica',sw3:'Mata-dragões',ar0:'Armadura de couro',ar1:'Cota de malha',ar2:'Armadura de cavaleiro',ar3:'Armadura solar',am0:'Amuleto de osso',am1:'Pedra da lua',am2:'Amuleto rúnico',am3:'Coração de fênix'},
nl:{sw0:'IJzeren zwaard',sw1:'Zilveren kling',sw2:'Runenzwaard',sw3:'Drakendoder',ar0:'Leren harnas',ar1:'Maliënkolder',ar2:'Ridderharnas',ar3:'Zonneharnas',am0:'Botamulet',am1:'Maansteen',am2:'Runenamulet',am3:'Feniksenhart'},
pl:{sw0:'Żelazny miecz',sw1:'Srebrne ostrze',sw2:'Runiczny miecz',sw3:'Smokobójca',ar0:'Skórzana zbroja',ar1:'Kolczuga',ar2:'Zbroja rycerska',ar3:'Słoneczna zbroja',am0:'Kościany amulet',am1:'Kamień księżycowy',am2:'Runiczny amulet',am3:'Serce feniksa'},
tr:{sw0:'Demir Kılıç',sw1:'Gümüş Bıçak',sw2:'Rün Kılıcı',sw3:'Ejderha Avcısı',ar0:'Deri Zırh',ar1:'Zincir Zırh',ar2:'Şövalye Zırhı',ar3:'Güneş Zırhı',am0:'Kemik Muska',am1:'Ay Taşı',am2:'Rün Muskası',am3:'Anka Kalbi'},
ru:{sw0:'Железный меч',sw1:'Серебряный клинок',sw2:'Рунный меч',sw3:'Драконоборец',ar0:'Кожаный доспех',ar1:'Кольчуга',ar2:'Рыцарские латы',ar3:'Солнечные латы',am0:'Костяной амулет',am1:'Лунный камень',am2:'Рунный амулет',am3:'Сердце феникса'},
ja:{sw0:'鉄の剣',sw1:'銀の刃',sw2:'ルーンの剣',sw3:'竜殺し',ar0:'革の鎧',ar1:'鎖かたびら',ar2:'騎士の鎧',ar3:'太陽の鎧',am0:'骨のお守り',am1:'月長石',am2:'ルーンのお守り',am3:'不死鳥の心臓'},
ko:{sw0:'철검',sw1:'은빛 칼날',sw2:'룬 검',sw3:'드래곤 슬레이어',ar0:'가죽 갑옷',ar1:'사슬 갑옷',ar2:'기사의 판금',ar3:'태양 판금',am0:'뼈 부적',am1:'월장석',am2:'룬 부적',am3:'불사조의 심장'},
zh:{sw0:'铁剑',sw1:'银刃',sw2:'符文剑',sw3:'屠龙者',ar0:'皮甲',ar1:'锁子甲',ar2:'骑士板甲',ar3:'太阳板甲',am0:'骨护符',am1:'月光石',am2:'符文护符',am3:'凤凰之心'}};
// felület: 0 cím, 1 kard, 2 páncél, 3 amulett, 4 ritkaságok, 5 üres hely, 6 láda!, 7 koppints, 8 új tárgy, 9 már megvan→gyémánt, 10 felvesz, 11 felvéve, 12 napi láda, 13 holnap újra, 14 ládanevek, 15 hatások
const UX={
hu:['Tárgyak','Kard','Páncél','Amulett',['Közönséges','Ritka','Epikus','Legendás'],'Üres','Láda!','Koppints a kinyitáshoz','Új tárgy!','Már megvan – gyémánttá alakult','Felvesz','Felvéve','Napi ingyen láda','Holnap újra','{"wood":"Fa láda","silver":"Ezüst láda","gold":"Arany láda"}',['sebzés','életerő','gyorsabb képesség és újraéledés']],
en:['Items','Sword','Armor','Amulet',['Common','Rare','Epic','Legendary'],'Empty','Chest!','Tap to open','New item!','Already owned – turned into gems','Equip','Equipped','Daily free chest','Come back tomorrow','{"wood":"Wooden chest","silver":"Silver chest","gold":"Golden chest"}',['damage','health','faster ability & respawn']],
de:['Gegenstände','Schwert','Rüstung','Amulett',['Gewöhnlich','Selten','Episch','Legendär'],'Leer','Truhe!','Tippen zum Öffnen','Neuer Gegenstand!','Schon vorhanden – in Edelsteine umgewandelt','Anlegen','Angelegt','Tägliche Gratistruhe','Morgen wieder','{"wood":"Holztruhe","silver":"Silbertruhe","gold":"Goldtruhe"}',['Schaden','Leben','schnellere Fähigkeit & Wiederbelebung']],
es:['Objetos','Espada','Armadura','Amuleto',['Común','Raro','Épico','Legendario'],'Vacío','¡Cofre!','Toca para abrir','¡Objeto nuevo!','Ya lo tienes: convertido en gemas','Equipar','Equipado','Cofre diario gratis','Vuelve mañana','{"wood":"Cofre de madera","silver":"Cofre de plata","gold":"Cofre de oro"}',['daño','vida','habilidad y reaparición más rápidas']],
fr:['Objets','Épée','Armure','Amulette',['Commun','Rare','Épique','Légendaire'],'Vide','Coffre !','Touchez pour ouvrir','Nouvel objet !','Déjà possédé – converti en gemmes','Équiper','Équipé','Coffre quotidien gratuit','Reviens demain','{"wood":"Coffre en bois","silver":"Coffre en argent","gold":"Coffre en or"}',['dégâts','vie','compétence et réapparition plus rapides']],
it:['Oggetti','Spada','Armatura','Amuleto',['Comune','Raro','Epico','Leggendario'],'Vuoto','Forziere!','Tocca per aprire','Nuovo oggetto!','Già posseduto – trasformato in gemme','Equipaggia','Equipaggiato','Forziere giornaliero gratis','Torna domani','{"wood":"Forziere di legno","silver":"Forziere d’argento","gold":"Forziere d’oro"}',['danni','vita','abilità e rinascita più rapide']],
pt:['Itens','Espada','Armadura','Amuleto',['Comum','Raro','Épico','Lendário'],'Vazio','Baú!','Toque para abrir','Item novo!','Você já tem – virou gemas','Equipar','Equipado','Baú diário grátis','Volte amanhã','{"wood":"Baú de madeira","silver":"Baú de prata","gold":"Baú de ouro"}',['dano','vida','habilidade e renascimento mais rápidos']],
nl:['Voorwerpen','Zwaard','Harnas','Amulet',['Gewoon','Zeldzaam','Episch','Legendarisch'],'Leeg','Kist!','Tik om te openen','Nieuw voorwerp!','Al in bezit – omgezet in edelstenen','Uitrusten','Uitgerust','Dagelijkse gratis kist','Morgen weer','{"wood":"Houten kist","silver":"Zilveren kist","gold":"Gouden kist"}',['schade','leven','snellere vaardigheid en herrijzenis']],
pl:['Przedmioty','Miecz','Zbroja','Amulet',['Zwykły','Rzadki','Epicki','Legendarny'],'Puste','Skrzynia!','Dotknij, aby otworzyć','Nowy przedmiot!','Już masz – zamieniono na klejnoty','Załóż','Założone','Darmowa skrzynia dnia','Wróć jutro','{"wood":"Drewniana skrzynia","silver":"Srebrna skrzynia","gold":"Złota skrzynia"}',['obrażenia','zdrowie','szybsza umiejętność i odrodzenie']],
tr:['Eşyalar','Kılıç','Zırh','Muska',['Sıradan','Nadir','Destansı','Efsanevi'],'Boş','Sandık!','Açmak için dokun','Yeni eşya!','Zaten var – mücevhere dönüştü','Kuşan','Kuşanıldı','Günlük bedava sandık','Yarın tekrar gel','{"wood":"Ahşap sandık","silver":"Gümüş sandık","gold":"Altın sandık"}',['hasar','can','daha hızlı yetenek ve dirilme']],
ru:['Предметы','Меч','Доспех','Амулет',['Обычный','Редкий','Эпический','Легендарный'],'Пусто','Сундук!','Нажми, чтобы открыть','Новый предмет!','Уже есть – превращено в самоцветы','Надеть','Надето','Ежедневный бесплатный сундук','Возвращайся завтра','{"wood":"Деревянный сундук","silver":"Серебряный сундук","gold":"Золотой сундук"}',['урон','здоровье','быстрее умение и возрождение']],
ja:['アイテム','剣','鎧','お守り',['ノーマル','レア','エピック','レジェンド'],'空き','宝箱！','タップで開ける','新しいアイテム！','所持済み――宝石に変換','装備する','装備中','毎日の無料宝箱','また明日','{"wood":"木の宝箱","silver":"銀の宝箱","gold":"金の宝箱"}',['攻撃力','体力','スキルと復活が速くなる']],
ko:['아이템','검','갑옷','부적',['일반','희귀','에픽','전설'],'비어 있음','상자!','탭하여 열기','새 아이템!','이미 보유 – 보석으로 전환','장착','장착됨','매일 무료 상자','내일 다시','{"wood":"나무 상자","silver":"은 상자","gold":"황금 상자"}',['피해량','체력','더 빠른 스킬과 부활']],
zh:['物品','剑','护甲','护符',['普通','稀有','史诗','传说'],'空','宝箱！','点击打开','新物品！','已拥有——已转换为宝石','装备','已装备','每日免费宝箱','明天再来','{"wood":"木宝箱","silver":"银宝箱","gold":"金宝箱"}',['伤害','生命值','更快的技能与复活']]};
const LG=()=>typeof lang!=='undefined'&&UX[lang]?lang:'en';const U=()=>UX[LG()];const nm=id=>(GN[LG()]||GN.en)[id]||id;
const cname=k=>JSON.parse(U()[14])[k];
const G=()=>{SAVE.gear=SAVE.gear||{own:{},eq:{}};return SAVE.gear};
const byId=id=>GEAR.find(g=>g.id===id);
const bonus=slot=>{const id=G().eq[slot];const g=id&&byId(id);return g?RAR[g.r].b:0};
// hatások a meglévő szorzókra
if(typeof M!=='undefined'){const hp=M.heroHp,dm=M.heroDmg,rs=M.heroResp;
 M.heroHp=()=>hp()*(1+bonus('armor'));M.heroDmg=()=>dm()*(1+bonus('sword'));M.heroResp=()=>Math.round(rs()*(1-bonus('amulet'))*10)/10}
window.GEAR_AB=()=>1-bonus('amulet');
// képek (ha még nincs kép, egyszerű jel)
const IMG={},EMO={sword:'⚔️',armor:'🛡️',amulet:'📿'};
function img(path){if(!(path in IMG)){IMG[path]=null;const i=new Image();i.onload=()=>{IMG[path]=path};i.src=path}return IMG[path]}
['wood','silver','gold'].forEach(k=>{img(`assets/ui/chest_${k}.webp?b=1797072440`);img(`assets/ui/chest_${k}_o.webp?b=1797072440`)});GEAR.forEach(g=>img(`assets/gear/${g.id}.webp?b=1797072440`));
const icon=(g,sz)=>`<img src="assets/gear/${g.id}.webp?b=1797072440" alt="" style="width:${sz}px;height:${sz}px" onerror="this.outerHTML='<span style=font-size:${Math.round(sz*.6)}px>${EMO[g.slot]}</span>'">`;
const chestImg=(k,open)=>`<img src="assets/ui/chest_${k}${open?'_o':''}.webp" alt="" onerror="this.outerHTML='<span class=cemo>${open?'✨':'🧰'}</span>'">`;
const odds=k=>{const w=CHEST[k],t=w.reduce((a,b)=>a+b,0),u=U();return '<div class="chod">'+w.map((v,i)=>v?`<span style="--rc:${RAR[i].col}">${u[4][i]} <b>${Math.round(v/t*100)}%</b></span>`:'').join('')+'</div>'};
function roll(kind){let w=CHEST[kind];if(((SAVE.stat||{}).chests||0)<3)w=[w[0]+w[2]+w[3],w[1],0,0];let t=Math.random()*w.reduce((a,b)=>a+b,0),r=0;for(;r<w.length;r++){t-=w[r];if(t<0)break}r=Math.min(r,3);
 const pool=GEAR.filter(g=>g.r===r);return pool[Math.floor(Math.random()*pool.length)]}
function grant(kind){const g=roll(kind),S2=G();let dup=false;if(S2.own[g.id]){dup=true;SAVE.gems+=RAR[g.r].dup}else{S2.own[g.id]=1;const cur=S2.eq[g.slot]&&byId(S2.eq[g.slot]);if(!cur||cur.r<g.r)S2.eq[g.slot]=g.id}
 SAVE.stat=SAVE.stat||{};SAVE.stat.chests=(SAVE.stat.chests||0)+1;try{persist()}catch(e){}return{g,dup}}

const css=document.createElement('style');css.textContent=`#chx{position:fixed;inset:0;z-index:140;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:radial-gradient(circle at 50% 42%,#4a3418,#0b0704 72%);color:#f6e9c8;text-align:center;padding:16px}
#chx.on{display:flex}#chx .cht{font:900 clamp(26px,8vw,38px)/1 Georgia,serif;color:#ffd65a;text-shadow:0 3px 0 #6a3a08}#chx .chs{font:700 14px system-ui;opacity:.85}
#chx .chi{width:min(220px,60vw);height:min(220px,60vw);display:grid;place-items:center}#chx .chi img{width:100%;height:100%;object-fit:contain}#chx .cemo{font-size:110px}
#chx .chi.shk{animation:chshk .5s ease-in-out infinite}@keyframes chshk{0%,100%{transform:rotate(0)}25%{transform:rotate(-5deg) scale(1.03)}75%{transform:rotate(5deg) scale(1.03)}}
#chx .chit{display:flex;flex-direction:column;align-items:center;gap:6px;animation:chpop .45s cubic-bezier(.2,1.6,.4,1)}@keyframes chpop{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}
#chx .chit .ib{width:110px;height:110px;border-radius:18px;display:grid;place-items:center;background:#1c120899;border:3px solid var(--rc);box-shadow:0 0 26px var(--rc)}
#chx .chit b{font-size:20px}#chx .chit i{font-style:normal;font:800 12px system-ui;letter-spacing:.08em;text-transform:uppercase;color:var(--rc)}#chx .chit small{font-size:13px;opacity:.9}
#chx .chod{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:340px}#chx .chod span{font:700 12px system-ui;padding:4px 8px;border-radius:10px;background:#0006;border:1.5px solid var(--rc);color:#f6e9c8}#chx .chod b{color:var(--rc)}#chx button.ok{margin-top:10px;min-width:150px}
.gearsec{background:linear-gradient(#173a30ee,#0d2620ee);border:2px solid #3c6b52;border-radius:14px;padding:4px 10px 10px;margin-top:14px}.gearsec h3{margin-top:6px!important}.gearsec .gsl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gearsec .gsc{border-radius:12px;padding:8px 4px;text-align:center;background:#0008;border:2px solid var(--rc,#6a5236)}
.gearsec .gsc .gi{height:52px;display:grid;place-items:center}.gearsec .gsc b{display:block;font-size:12.5px;line-height:1.15;margin-top:3px}.gearsec .gsc small{display:block;font-size:11px;opacity:.85}
.gearsec .ginv{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.gearsec .gin{width:48px;height:48px;padding:0;min-height:0;border-radius:10px;display:grid;place-items:center;background:#0008;border:2px solid var(--rc);position:relative}
.gearsec .gin.eq::after{content:'✓';position:absolute;right:-4px;top:-6px;background:#2fa84f;color:#fff;border-radius:50%;width:18px;height:18px;font:800 11px/18px system-ui}.gearsec .gin.lk{opacity:.25;filter:grayscale(1)}
.gearsec .gday{margin-top:8px}`;document.head.appendChild(css);
const ov=document.createElement('div');ov.id='chx';document.body.appendChild(ov);
let q=[];
function openChest(kind,done){const u=U();ov.innerHTML=`<div class="cht">${u[6]}</div><div class="chs">${cname(kind)}</div><div class="chi shk">${chestImg(kind,false)}</div>${odds(kind)}<div class="chs">${u[7]}</div>`;ov.classList.add('on');try{sfx('click')}catch(e){}
 ov.onclick=()=>{ov.onclick=null;const res=grant(kind),g=res.g,rc=RAR[g.r].col,uu=U();try{sfx(g.r>=2?'rank':'coin')}catch(e){}
  ov.innerHTML=`<div class="chi">${chestImg(kind,true)}</div><div class="chit" style="--rc:${rc}"><div class="ib">${icon(g,84)}</div><i>${uu[4][g.r]}</i><b>${nm(g.id)}</b><small>+${Math.round(RAR[g.r].b*100)}% ${uu[15][SLOTS.indexOf(g.slot)]}</small><small>${res.dup?`${uu[9]}: +${RAR[g.r].dup} ${typeof GEMICON!=='undefined'?GEMICON:'💎'}`:uu[8]}</small></div><button class="primary ok">OK</button>`;
  ov.querySelector('.ok').onclick=e=>{e.stopPropagation();ov.classList.remove('on');try{typeof renderTop==='function'&&renderTop()}catch(x){}done&&done()}}}
window.GEAR_CHEST=openChest;

// láda a pálya végén
if(typeof end==='function'){const _en=end;end=function(win){const was=typeof S!=='undefined'&&S&&S.over;let pre=0,rk=0;try{const ls=levelSave(LV.id);pre=ls.stars||0;rk=ls.rank||0}catch(e){}
 const r=_en.apply(this,arguments);try{if(win&&!was&&!(window.isEndless&&isEndless())){const D=DIFF[diff()];let kind=null;
  if(CUR%10===9||D.rank===3)kind='gold';else if((S.stars||0)>=3&&pre<3)kind='silver';else if(Math.random()<.4)kind='wood';
  if(kind)setTimeout(()=>{const go=()=>openChest(kind);(document.getElementById('cmx')||{}).classList&&document.getElementById('cmx').classList.contains('on')?setTimeout(go,1500):go()},900)}}catch(e){console.error(e)}return r}}

// Hős képernyő: Felszerelés szakasz
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function section(){const u=U(),S2=G();let h=`<div class="hrsec gearsec"><h3>${u[0]}</h3><div class="gsl">`;
 SLOTS.forEach((sl,i)=>{const g=S2.eq[sl]&&byId(S2.eq[sl]);h+=g?`<div class="gsc" style="--rc:${RAR[g.r].col}"><div class="gi">${icon(g,48)}</div><b>${nm(g.id)}</b><small>+${Math.round(RAR[g.r].b*100)}% ${u[15][i]}</small></div>`:`<div class="gsc"><div class="gi" style="opacity:.35;font-size:30px">${EMO[sl]}</div><b>${u[1+i]}</b><small>${u[5]}</small></div>`});
 h+='</div><div class="ginv">';
 for(const g of GEAR){const own=S2.own[g.id],eq=S2.eq[g.slot]===g.id;h+=`<button class="gin${own?'':' lk'}${eq?' eq':''}" style="--rc:${RAR[g.r].col}" ${own?`data-geq="${g.id}"`:'disabled'} title="${nm(g.id)} · ${U()[4][g.r]}">${icon(g,36)}</button>`}
 h+='</div>';
 if(window.ADS&&ADS.avail()){const done=S2.day===today();h+=`<div class="gday">${done?`<button class="adbtn" disabled><span>${u[12]}<small>${u[13]}</small></span></button>`:ADS.btn('cb:gday',u[12],(JSON.parse(u[14]).silver))}</div>`}
 return h+'</div>'}
window.ADS&&(ADS._cb.gday=()=>{const S2=G();if(S2.day===today())return;S2.day=today();try{persist()}catch(e){}openChest('silver',()=>{try{renderHeroScr()}catch(e){}})});
if(typeof renderHeroScr==='function'){const _r=renderHeroScr;renderHeroScr=function(){const r=_r.apply(this,arguments);try{const root=document.querySelector('#hero');const sec=root&&root.querySelector('.hrsec');if(sec){const old=root.querySelector('.gearsec');old&&old.remove();
 const w=document.createElement('div');w.innerHTML=section();const sk=root.querySelector('.sksec');(sk||sec).after(w.firstChild)}}catch(e){console.error(e)}return r}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-geq]');if(!b)return;const g=byId(b.dataset.geq);if(!g||!G().own[g.id])return;G().eq[g.slot]=g.id;try{persist();sfx('click')}catch(x){}try{renderHeroScr()}catch(x){}});
window.GEARX={GEAR,RAR,CHEST,grant,bonus,openChest};
})();
