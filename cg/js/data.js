// Várvédők – tornyok, ellenségek, hullámok
//
// TORNYOK
//  unlock: ettől a pályától (0 = 1. pálya) érhető el · cost: építési ár · up: fejlesztési árak (1→2, 2→3) · br: az ág (4. szint) ára
//  dt: sebzés típusa ('phys' fizikai, 'magic' varázs) · air/ground: eléri-e a repülő/földi ellenséget
//  lv: 1–3. szint · b: a választható ágak (A, B) a 3. szint után; b[2] = Árnyék-ág (Malgor ajándéka, a 76. pályától, 3× ár – js/shadow.js)
//  Szintadatok: d sebzés · r hatótáv (mező) · f lövés/mp · sp robbanás sugara · sl lassítás (0–1) · sd lassítás ideje (mp)
//    burn égetés sebzés/mp (3 mp) · multi ennyi célpontra lő egyszerre · ch láncvillám ugrásai · stun kábítás (mp)
//    Barakk: n katonák száma · hp katona életereje · d katona ütése · arm katona páncélja (0–1)
const TD={
 archer:{unlock:0,cost:50,col:'#3f8f4a',dt:'phys',air:1,ground:1,up:[45,80],br:210,
  lv:[{d:8,r:2.6,f:1.7},{d:14,r:2.9,f:1.9},{d:24,r:3.2,f:2.2}],
  b:[{d:70,r:4.2,f:.8},{d:16,r:3.2,f:2.4,multi:3},{d:48,r:4,f:2.4,multi:2}]},
 cannon:{unlock:1,cost:90,col:'#5d6470',dt:'phys',air:0,ground:1,up:[80,130],br:250,
  lv:[{d:20,r:2.2,f:.55,sp:.9},{d:36,r:2.4,f:.6,sp:1.05},{d:60,r:2.6,f:.65,sp:1.2}],
  b:[{d:130,r:2.8,f:.5,sp:1.45},{d:42,r:2.6,f:1.4,sp:1},{d:150,r:2.9,f:.85,sp:1.45}]},
 mage:{unlock:2,cost:75,col:'#7b4fc4',dt:'magic',air:1,ground:1,up:[60,100],br:225,
  lv:[{d:7,r:2.4,f:1.1,sl:.45},{d:12,r:2.6,f:1.3,sl:.55},{d:20,r:2.9,f:1.5,sl:.65}],
  b:[{d:26,r:3,f:1.6,sl:.8,sd:2.6},{d:38,r:3,f:1.3,burn:24},{d:58,r:3.2,f:1.5,burn:40}]},
 lightning:{unlock:5,cost:110,col:'#3a8fd6',dt:'magic',air:1,ground:1,up:[90,140],br:240,
  lv:[{d:12,r:2.4,f:.8,ch:3},{d:21,r:2.6,f:.9,ch:4},{d:33,r:2.8,f:1,ch:5}],
  b:[{d:38,r:3,f:1,ch:6},{d:110,r:3,f:.85,ch:1,stun:.5},{d:100,r:3.2,f:.9,ch:3,stun:.35}]},
 barracks:{unlock:3,cost:70,col:'#b8322a',dt:'phys',air:0,ground:1,up:[60,100],br:210,
  lv:[{r:2.2,n:2,hp:60,d:6},{r:2.4,n:3,hp:95,d:9},{r:2.6,n:3,hp:135,d:13}],
  b:[{r:2.6,n:3,hp:230,d:18,arm:.35},{r:2.6,n:4,hp:125,d:25},{r:2.8,n:4,hp:260,d:32,arm:.3}]},
 ballista:{unlock:4,cost:100,col:'#8b6b3e',dt:'phys',air:1,ground:0,up:[80,130],br:240,
  lv:[{d:60,r:3.5,f:.7},{d:100,r:3.8,f:.8},{d:160,r:4.2,f:.9}],
  b:[{d:440,r:4.6,f:.6},{d:90,r:4.2,f:1.2,ground:1},{d:520,r:4.8,f:.9,ground:1}]}
};
// Lövedékek sebessége (mező/mp)
const SHOT_SPEED={archer:12,cannon:6,mage:8,ballista:14};

// ELLENSÉGEK
//  hp életerő · sp sebesség (mező/mp) · rw jutalom · sz méret · dmg ennyi életet visz el · atk ütés a katonákra (mp-enként)
//  fly repül (egyenesen a várra) · armor fizikai sebzés csökkentése · heal gyógyítja a társait · split kettéválik
//  stealth láthatatlan (csak varázs- vagy villámtorony közelében célozható) · burrow időnként a föld alá bújik
//  chill a közeli tornyok lassabban lőnek · boss főellenség
const ED={
 goblin:{hp:28,sp:1.15,rw:5,sz:.25,col:'#74b23f',dk:'#3e6a1d',dmg:1,atk:4},
 wolf:{hp:18,sp:2.1,rw:4,sz:.23,col:'#9a9ca6',dk:'#55575f',dmg:1,atk:3},
 ork:{hp:85,sp:.75,rw:11,sz:.32,col:'#56783a',dk:'#2c4119',dmg:2,atk:10},
 troll:{hp:520,sp:.55,rw:70,sz:.42,col:'#8a7d9c',dk:'#4a405a',dmg:5,atk:30},
 bat:{hp:22,sp:1.6,rw:6,sz:.2,col:'#6a5a80',dk:'#3a2f4a',dmg:1,atk:0,fly:1},
 knight:{hp:120,sp:.65,rw:14,sz:.3,col:'#a9b1ba',dk:'#5e6770',dmg:2,atk:12,armor:.5},
 shaman:{hp:70,sp:.8,rw:12,sz:.27,col:'#c9823f',dk:'#7a4418',dmg:1,atk:5,heal:1},
 slime:{hp:90,sp:.7,rw:8,sz:.3,col:'#5fd07f',dk:'#2f8a4c',dmg:1,atk:6,split:1},
 mini:{hp:30,sp:1,rw:2,sz:.18,col:'#7fe39a',dk:'#2f8a4c',dmg:1,atk:3},
 thief:{hp:45,sp:1.5,rw:10,sz:.24,col:'#3f4257',dk:'#1f2030',dmg:2,atk:6,stealth:1},
 dragon:{abT:6,hp:1350,sp:.45,rw:150,sz:.5,col:'#c4462f',dk:'#6e1f14',dmg:8,atk:0,fly:1,boss:1},
 worm:{abT:11,hp:2100,sp:.5,rw:180,sz:.48,col:'#b58552',dk:'#6b4520',dmg:8,atk:40,boss:1},
 priest:{hp:110,sp:.75,rw:16,sz:.27,col:'#4caf50',dk:'#1f5a24',dmg:1,atk:5,heal:2},
 necro:{hp:160,sp:.6,rw:22,sz:.29,col:'#7e3ff2',dk:'#3a1a6e',dmg:2,atk:8,summon:1,armor:.15},
 imp:{hp:26,sp:1.15,rw:2,sz:.2,col:'#e8dcc0',dk:'#6b5a3a',dmg:1,atk:3},
 treant:{abT:7,hp:1700,sp:.38,rw:200,sz:.52,col:'#6b4a2a',dk:'#2f5a24',dmg:8,atk:40,armor:.1,boss:1},
 golem:{hp:380,sp:.5,rw:40,sz:.38,col:'#8a8f96',dk:'#3f7d99',dmg:4,atk:22,ground_rod:1},
 colossus:{abT:7,hp:3400,sp:.4,rw:220,sz:.52,col:'#9fd0e6',dk:'#3f7d99',dmg:10,atk:50,armor:.3,chill:1,boss:1},
 // 2026-12: új szörnyek. drop: halálakor ez marad utána (a vaddisznós goblinból a páncélos vaddisznó; a szánból 3 fagygoblin)
 // rage: fél élet alatt gyorsabb · smash: a körülötte álló összes katonát üti · icebolt: tornyokat lassít · freeze2: két tornyot fagyaszt (a tűzmágust nem)
 rider:{hp:110,sp:1.15,rw:9,sz:.3,col:'#8a6a3a',dk:'#4a3420',dmg:1,atk:7,armor:.3,drop:'goblin'}, // a vaddisznó hal meg, a goblin leugrik és gyalog megy tovább
 boar:{hp:85,sp:1.3,rw:7,sz:.31,col:'#6b4a2a',dk:'#3a2614',dmg:1,atk:7,armor:.4},
 frostgob:{hp:40,sp:1.1,rw:5,sz:.25,col:'#7cb342',dk:'#2f5f8a',dmg:1,atk:5},
 sled:{hp:200,sp:1.5,rw:12,sz:.34,col:'#8a6a3a',dk:'#dfe9f2',dmg:3,atk:8,drop:'frostgob',dropN:3},
 icebear:{hp:560,sp:.55,rw:50,sz:.4,col:'#e8f4ff',dk:'#6fb7e8',dmg:4,atk:26,armor:.2,rage:1},
 yeti:{hp:640,sp:.5,rw:55,sz:.42,col:'#eef6ff',dk:'#7fa9d6',dmg:5,atk:22,smash:1},
 icemage:{hp:95,sp:.7,rw:18,sz:.28,col:'#4f8fd6',dk:'#1d3f7a',dmg:2,atk:6,icebolt:1},
 icedrake:{abT:6,hp:1750,sp:.45,rw:180,sz:.5,col:'#9fd4ff',dk:'#2f6fa8',dmg:8,atk:0,fly:1,boss:1,freeze2:1}
};
// Ezekről első találkozáskor bemutatókártya jön, és ezek kerülnek a szörnylexikonba (a kis nyálka a nyálkához tartozik)
// Figyelmeztetés a főellenség érkezése előtt
const BOSS_WARN=['dragon','worm','treant','colossus','icedrake'];
const BOOK_TYPES=['goblin','wolf','ork','troll','bat','knight','shaman','slime','thief','priest','necro','golem','dragon','worm','treant','colossus','rider','frostgob','sled','icebear','yeti','icemage','icedrake'];
// Ajánlott tornyok szörnyenként
const COUNTER={goblin:['archer','cannon'],wolf:['mage','barracks','archer'],ork:['cannon','barracks','mage'],troll:['mage','barracks','cannon'],
 bat:['ballista','archer','lightning'],knight:['mage','lightning'],shaman:['archer','lightning'],slime:['cannon','lightning'],
 thief:['mage','lightning'],dragon:['ballista','archer','mage'],worm:['barracks','archer','cannon'],colossus:['mage','lightning'],priest:['archer','lightning'],necro:['cannon','mage','lightning'],golem:['cannon','barracks','archer'],treant:['mage','cannon','barracks'],
 rider:['mage','barracks','archer'],frostgob:['archer','cannon'],sled:['cannon','archer','mage'],icebear:['mage','barracks','cannon'],yeti:['archer','cannon','mage'],icemage:['archer','lightning'],icedrake:['ballista','archer','mage']};

// Ajánlott toronyirány (0/1) a COUNTER-lista tornyaihoz, ugyanabban a sorrendben
const COUNTER_BR={goblin:[1,1],wolf:[0,0,1],ork:[0,0,1],troll:[1,1,0],bat:[1,1,0],knight:[1,1],shaman:[0,1],slime:[0,0],thief:[0,0],dragon:[0,0,0],worm:[0,0,0],colossus:[1,1],priest:[0,1],necro:[0,1,0],golem:[0,0,0],treant:[1,0,1],rider:[0,0,1],frostgob:[1,1],sled:[0,1,0],icebear:[1,1,0],yeti:[0,0,1],icemage:[0,1],icedrake:[0,0,1]};

// HULLÁMOK
// Ellenségek alap időköze (mp) ugyanazon csoporton belül, és szünet két csoport között.
const GAP={goblin:.85,wolf:.5,ork:1,troll:1.8,bat:.6,knight:1.1,shaman:1.2,slime:1,thief:.7,dragon:2,worm:2,colossus:2,priest:1.2,necro:1.6,imp:.4,treant:2,rider:.9,boar:.8,frostgob:.8,sled:1.4,icebear:1.6,yeti:1.7,icemage:1.3,icedrake:2},GROUP_PAUSE=1.2;
// Egy hullám csoportok listája. Két írásmód:
//   tömb:    [['goblin',6], ['wolf',4,0.4], ['ork',3,0,1]]   (3. = időköz, 4. = út sorszáma)
//   szöveg:  'g6 w4 o3@1 t1'
//     g goblin · w farkas · o ork · t troll · b denevér · k lovag · s sámán · l nyálka · x tolvaj
//     d sárkány · u homoki féreg · c jégkolosszus · p pap · n nekromanta · e treant · r rúnagólem
//     h vaddisznós goblin · j fagygoblin · z farkasszán · f jegesmedve · y jeti · m jégmágus · i jégsárkány · @1 = 2. út
// Ha nincs megadva út, a csoportok felváltva jönnek a pálya útjain.
const ABBR={g:'goblin',w:'wolf',o:'ork',t:'troll',b:'bat',k:'knight',s:'shaman',l:'slime',x:'thief',d:'dragon',u:'worm',c:'colossus',p:'priest',n:'necro',e:'treant',r:'golem',h:'rider',j:'frostgob',z:'sled',f:'icebear',y:'yeti',m:'icemage',i:'icedrake'};
function parseWave(src){if(Array.isArray(src))return src;
 return src.trim().split(/\s+/).map(tok=>{const m=tok.match(/^([a-z])(\d+)(?:@(\d+))?$/);return[ABBR[m[1]],+m[2],0,m[3]===undefined?undefined:+m[3]]})}
function makeWave(w){const q=[],groups=parseWave(LV.waves[w-1]||[]),np=PATHS.length;
 groups.forEach(([k,n,gap,p],gi)=>{const pa=p===undefined?gi%np:Math.min(p,np-1);
  for(let i=0;i<n;i++)q.push({k,t:gap||GAP[k]||.8,p:pa});
  if(q.length&&gi<groups.length-1)q[q.length-1].t+=GROUP_PAUSE});
 return spreadHealers(q)}
// a gyógyítók (sámán, pap) ne egy kupacban jöjjenek: egyenletesen szétszórva a többiek közé, azok útvonalán
function spreadHealers(q){const hl=q.filter(i=>ED[i.k].heal),rest=q.filter(i=>!ED[i.k].heal);if(!hl.length||rest.length<2)return q;
 const out=rest.slice();hl.forEach((h,i)=>{const at=Math.min(out.length,Math.round((i+1)*rest.length/(hl.length+1))+i),nb=out[Math.max(0,at-1)];
  out.splice(at,0,{k:h.k,t:Math.max(h.t,.6),p:nb?nb.p:h.p})});return out}
const hpMul=w=>1+.22*(w-1)+.012*(w-1)**2;
// A főellenségek életereje lassabban nő a hullámokkal
const SPOT_HP=.92; // építési helyek miatt kicsit gyengébb ellenségek
const hpScale=(k,w)=>(ED[k].boss?hpMul(w)**.6:hpMul(w))*(LV.hp||1)*SPOT_HP*(DIFF[SAVE.settings.diff||'normal']||DIFF.normal).hp;

// Toronyszimbólumok a toronyválasztóhoz és a bemutatókártyához
const TICON={
 archer:'<svg viewBox="0 0 24 24"><path d="M5 19L18 6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M13 5h6v6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 19l-1-4M5 19l4 1M8 16l-1-3.5M8 16l3.5 1" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>',
 cannon:'<svg viewBox="0 0 24 24"><rect x="6" y="7" width="14" height="6" rx="2" transform="rotate(-20 12 10)" fill="#fff"/><circle cx="8.5" cy="16" r="4" fill="none" stroke="#fff" stroke-width="2.2"/><circle cx="8.5" cy="16" r="1.2" fill="#fff"/></svg>',
 mage:'<svg viewBox="0 0 24 24"><path d="M5 20L15 10" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M17 3l1.2 2.8L21 7l-2.8 1.2L17 11l-1.2-2.8L13 7l2.8-1.2z" fill="#fff"/></svg>',
 lightning:'<svg viewBox="0 0 24 24"><path d="M13.5 2L5 13.5h6L9.5 22 19 9.5h-6.2z" fill="#fff"/></svg>',
 barracks:'<svg viewBox="0 0 24 24"><path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z" fill="#fff"/><path d="M12 6v12M8 10.5h8" stroke="#b8322a" stroke-width="2" stroke-linecap="round"/></svg>',
 ballista:'<svg viewBox="0 0 24 24"><path d="M4 8c4-4 12-4 16 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M12 5v15M8.5 16.5L12 20l3.5-3.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 8l8 4 8-4" fill="none" stroke="#fff" stroke-width="1.2"/></svg>'
};

// SKILL TREE – csillagokért vásárolható tartós fejlesztések (összesen 89 csillag – a 30 pálya 90 csillagából; 8 egyedi képességgel)
//  br: ág (tow tornyok, eco gazdaság, spl varázslat és hős) · max: szintek száma · cost: csillag/szint
const SKILLS=[
 {id:'t1',br:'tow',max:3,cost:1},{id:'t2',br:'tow',max:3,cost:1},{id:'t3',br:'tow',max:3,cost:4},{id:'t4',br:'tow',max:3,cost:4},
 {id:'e1',br:'eco',max:3,cost:1},{id:'e2',br:'eco',max:2,cost:4},{id:'e3',br:'eco',max:2,cost:1},{id:'e4',br:'eco',max:3,cost:2},
 {id:'a1',br:'army',max:3,cost:1},{id:'a2',br:'army',max:3,cost:1},{id:'a3',br:'army',max:3,cost:1},
 {id:'s1',br:'abl',max:5,cost:1},{id:'s3',br:'abl',max:5,cost:1},{id:'s5',br:'abl',max:2,cost:4},
 // egyedi képességek (a Reddit-tesztelő javaslata: ne csak +%-os fejlesztések legyenek)
 {id:'u1',br:'tow',max:1,cost:2,uq:1},{id:'u2',br:'tow',max:1,cost:2,uq:1},{id:'u3',br:'eco',max:1,cost:1,uq:1},{id:'u4',br:'eco',max:1,cost:2,uq:1},{id:'u5',br:'army',max:1,cost:2,uq:1},{id:'u6',br:'army',max:1,cost:2,uq:1},{id:'u7',br:'abl',max:1,cost:2,uq:1},{id:'u8',br:'abl',max:1,cost:2,uq:1},
 // Hadi Tanács (képességfa): gyökér és végső képesség
 {id:'r0',br:'root',max:3,cost:1},{id:'ux',br:'ult',max:1,cost:5,ult:1}
];
// A fa felépítése alulról felfelé ágonként; [a,b] = VAGY-pár (csak az egyik választható)
const TREE={tow:['t1','t2','t3',['u1','u2'],'t4'],eco:['e1','e3','e2',['u3','u4'],'e4'],army:['a1','a2','a3',['u6','u5']],abl:['s1','s3','s5',['u7','u8']]};
const TREE_BR=['tow','eco','army','abl'];
// VARÁZSLATOK – unlock: ettől a pályától (0 = 1. pálya) · cd: töltési idő (mp)
const SPELLS={meteor:{unlock:1,cd:60,col:'#d9532b'},freeze:{unlock:3,cd:75,col:'#4aa8d8'},boost:{unlock:5,cd:90,col:'#d9a52b'}};
// HŐS – a 3. pályától
// Hős rangok: XP (pályák teljesítéséért), 10 rang, rangonként +6% élet és sebzés
const HXP=[0,120,300,560,900,1350,1900,2600,3500,4600],HAB={strike:2,aura:5,storm:8};
// 12-10: 20 hősszint (a felhasználó kérése: a kinézet lassabban változzon, minden második szinten); a 10 kinézet (rang) = floor(szint/2),
// a kampányban egyenletesen: kb. a 4., 8., 13., 19., 26., 33., 41., 49., 57. pályánál jön új kinézet (HXP csak a régi mentés-átállításhoz kell)
const HLV=[0,100,196,340,488,740,988,1380,1786,2380,2990,3740,4488,5520,6560,7790,9016,10500,12000,13500];
const heroLvOf=x=>{let l=0;for(let i=0;i<HLV.length;i++)if(x>=HLV[i])l=i;return l};
const LVT={hu:(a,b)=>`${a}. szint / ${b}`,en:(a,b)=>`Level ${a} / ${b}`,de:(a,b)=>`Stufe ${a} / ${b}`,es:(a,b)=>`Nivel ${a} / ${b}`,fr:(a,b)=>`Niveau ${a} / ${b}`,it:(a,b)=>`Livello ${a} / ${b}`,pt:(a,b)=>`Nível ${a} / ${b}`,nl:(a,b)=>`Niveau ${a} / ${b}`,pl:(a,b)=>`Poziom ${a} / ${b}`,tr:(a,b)=>`Seviye ${a} / ${b}`,ru:(a,b)=>`Уровень ${a} / ${b}`,ja:(a,b)=>`レベル ${a} / ${b}`,ko:(a,b)=>`레벨 ${a} / ${b}`,zh:(a,b)=>`等级 ${a} / ${b}`};
const lvTxt=(a,b)=>(LVT[typeof lang!=='undefined'&&LVT[lang]?lang:'en'])(a,b);
const heroXpFor=(i,win,dk,rep)=>Math.round((40+6*i)*(win?1:.15)*({easy:.7,normal:1,hard:1.5}[dk]||1)*(rep?.5:1));
const HERO={unlock:2,hp:190,d:15,spd:2.5,col:'#7a2a8a',xp:[60,160,300,500]};
// NEHÉZSÉG – ellenség életerő és kezdő arany szorzója
// rw: drágakő-jutalom szorzója · rank: a térképen jelzett korona szintje
const DIFF={easy:{hp:.75,gold:1.2,rw:.5,rank:1},normal:{hp:1.12,gold:1,rw:1,rank:2},hard:{hp:1.55,gold:.85,rw:2,rank:3}};
const SPICON={
 meteor:'<svg viewBox="0 0 24 24"><path d="M3 3l9 9M7 2l7 7M2 7l7 7" stroke="#ffd08a" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="16" r="5.5" fill="#fff"/><circle cx="14.5" cy="15" r="1.3" fill="#d9532b"/><circle cx="17.5" cy="18" r="1" fill="#d9532b"/></svg>',
 freeze:'<svg viewBox="0 0 24 24" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5" fill="none"/></svg>',
 boost:'<svg viewBox="0 0 24 24"><path d="M3 10l12-6v16L3 14z" fill="#fff"/><path d="M15 8c3 1 3 7 0 8M18 5.5c5 2 5 11 0 13" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><rect x="5" y="14" width="3.5" height="6" rx="1" fill="#fff"/></svg>',
 hero:'<svg viewBox="0 0 24 24"><path d="M5 11a7 7 0 0 1 14 0v3H5z" fill="#fff"/><path d="M12 4v10M8 14h8v5H8z" fill="#fff" stroke="#7a2a8a" stroke-width="1.5"/><path d="M12 1.5c2 1 3 2.5 3 4" fill="none" stroke="#ffd65a" stroke-width="2" stroke-linecap="round"/></svg>'
};

// DRÁGAKŐ – pályán kívüli pénz. Jutalom győzelemkor: (alap + csillagok) × nehézség;
// ugyanazon vagy könnyebb nehézségen megismételt pálya csak 50%-ot ad. Vereségnél kis vigaszjutalom.
// FEJLŐDÉSI PLAFONOK – a pályán elérhető legmagasabb toronyszint (0-tól: 1 = 2. szint, 2 = 3. szint, 3 = ágak)
// és a kovácsműhely szintplafonja a teljesített pályák száma szerint
const TOWER_CAP=i=>i<2?1:i<7?2:3, TOWER_CAP_AT=[2,7];
const FORGE_CAP=c=>c<6?1:c<12?2:c<20?3:c<26?4:5, FORGE_CAP_AT=[6,12,20,26];
const GEMS={base:i=>15+Math.round(1.5*i),star:5,repeat:.5,consol:w=>Math.floor(w/3)};
// KOVÁCSMŰHELY – drágakőért vásárolható tartós fejlesztések (cost: szintenkénti ár)
// KOVÁCSMŰHELY – toronyonként 3 saját tulajdonság (f_<torony>_<0-2>), plusz a hős felszerelése
// st: a tulajdonság fajtája (szöveg és hatás) · v: hatás szintenként
const FORGE={
 archer:[{st:'dmg',v:.08},{st:'rng',v:.06},{st:'rate',v:.06}],
 cannon:[{st:'dmg',v:.08},{st:'splash',v:.10},{st:'crit',v:.05}],
 mage:[{st:'mdmg',v:.08},{st:'rng',v:.06},{st:'slow',v:.10}],
 lightning:[{st:'mdmg',v:.08},{st:'chain',v:1},{st:'stun',v:.07}],
 barracks:[{st:'shp',v:.10},{st:'sdmg',v:.10},{st:'spawn',v:.10}],
 ballista:[{st:'dmg',v:.08},{st:'rng',v:.06},{st:'pierce',v:.12}]};
const SHOP=[
 ...Object.keys(FORGE).flatMap(k=>FORGE[k].map((f,i)=>({id:`f_${k}_${i}`,grp:'tow',tw:k,st:f.st,v:f.v,max:5,cost:[30,60,110,180,260]}))),
 {id:'h_sword',grp:'hero',max:4,cost:[40,80,140,220]},{id:'h_armor',grp:'hero',max:4,cost:[40,80,140,220]},{id:'h_boots',grp:'hero',max:2,cost:[50,100]},{id:'h_ring',grp:'hero',max:3,cost:[50,100,170]}
];
const GEMICON='<svg class="gem" viewBox="0 0 20 20"><path d="M5 3h10l3.5 4.5L10 18 1.5 7.5z" fill="#4fd1e8" stroke="#1d5e6e" stroke-width="1.3" stroke-linejoin="round"/><path d="M1.5 7.5h17M7 3L6 7.5l4 10.5 4-10.5L13 3" fill="none" stroke="#1d5e6e" stroke-width="1" stroke-linejoin="round"/><path d="M6 4.2l-2.4 3.1" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></svg>';
const CROWN=['','#cd8a4f','#c9d1d9','#ffd54a'];
