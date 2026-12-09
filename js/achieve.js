// Várvédők – Achievementek a Trófeateremben (12-09)
// 21 achievement, a legtöbb 3 fokozatú (bronz · ezüst · arany), fokozatonként drágakő. Visszamenőleg is jár, ami a mentésből kiolvasható
// (pályák, csillagok, koronák, Végtelen rekord, szörnykönyv, hadvezér-szint, hős rangja); a többit innentől számolja (SAVE.stat).
(function(){
window.ACH_AT=3; // a 3. pálya után nyílik
const REW=[5,10,25],ONE=15;
const st=()=>(SAVE.stat=SAVE.stat||{kill:0,boss:0,lords:[],build:0,max:0,leg:[],flaw:0,hard:0,few:0,quests:0,spell:0,gold:0,streak:0});
const cleared=(a,b)=>LEVELS.slice(a,b).filter(l=>levelSave(l.id).cleared).length;
const stars=()=>LEVELS.reduce((s,l)=>s+(levelSave(l.id).stars||0),0);
const crowns=()=>LEVELS.filter(l=>(levelSave(l.id).rank||0)>=3).length;
const lex=()=>typeof BOOK_TYPES!=='undefined'?BOOK_TYPES.filter(t=>SAVE.seen[t]).length:0;
// [azonosító, érték, fokozatok]
const A=[
 ['ch1',()=>cleared(0,30),[10,20,30]],['ch2',()=>cleared(30,60),[10,20,30]],['stars',stars,[60,120,180]],['crowns',crowns,[5,20,60]],
 ['kill',()=>st().kill,[1000,10000,50000]],['boss',()=>st().boss,[10,50,200]],['lords',()=>st().lords.length,[1,3,6]],
 ['build',()=>st().build,[100,500,2000]],['max',()=>st().max,[10,50,200]],['leg',()=>st().leg.length,[1,3,6]],
 ['flaw',()=>st().flaw,[1,10,30]],['hard',()=>st().hard,[1,10,30]],['few',()=>st().few,[1]],['endl',()=>SAVE.endBest||0,[10,20,30]],
 ['lex',lex,[20,35,()=>typeof BOOK_TYPES!=='undefined'?BOOK_TYPES.length:48]],['cmd',()=>typeof cmdLevel==='function'?cmdLevel().l:1,[10,25,50]],
 ['hero',()=>typeof heroRank==='function'?heroRank():0,[3,6,9]],['streak',()=>Math.max(st().streak,(SAVE.daily&&SAVE.daily.st)||0),[3,7,14]],
 ['quests',()=>st().quests,[10,50,150]],['spell',()=>st().spell,[50,250,1000]],['gold',()=>st().gold,[10000,100000,500000]]];
const tv=v=>typeof v==='function'?v():v;
const TX={
hu:{b:'Trófeaterem',role:'Achievementek',desc:'Itt látod a hőstetteidet. Minden achievementnek bronz, ezüst és arany fokozata van, és mindegyik drágakövet ér. Amit már korábban teljesítettél, azt is megkapod!',title:'Trófeaterem',sub:(a,b)=>`${a} / ${b} trófea`,claim:'Átvétel',got:'Megszerezve',new:'Új trófea!',
 n:{ch1:['Az erdő hőse',n=>`Nyerj meg ${n} pályát az I. fejezetben`],ch2:['A szilánkok nyomában',n=>`Nyerj meg ${n} pályát a II. fejezetben`],stars:['Csillaggyűjtő',n=>`Gyűjts ${n} csillagot`],crowns:['Koronás fő',n=>`Szerezz ${n} koronát`],
 kill:['Szörnyvadász',n=>`Győzz le ${n} szörnyet`],boss:['Óriásölő',n=>`Győzz le ${n} főellenséget`],lords:['Zsarnokok veszte',n=>`Győzz le ${n} különböző fejezet-főbosst`],build:['Építőmester',n=>`Építs ${n} tornyot`],
 max:['Csúcsra járatva',n=>`Fejlessz ${n} tornyot a legmagasabb szintre`],leg:['Legendák kovácsa',n=>`Készíts ${n} különböző legendás tornyot`],flaw:['Érintetlen vár',n=>`Nyerj ${n} pályát élet vesztése nélkül`],hard:['Edzett harcos',n=>`Nyerj ${n} pályát nehéz fokozaton`],
 few:['Kevés több',()=>'Nyerj egy pályát legfeljebb 3 toronnyal'],endl:['Rendíthetetlen',n=>`Érd el a ${n}. hullámot a Rúnák Ostromában`],lex:['Szörnytudós',n=>`Találkozz ${n} különböző szörnnyel`],cmd:['Hadvezér',n=>`Érd el a ${n}. hadvezér-szintet`],
 hero:['A hős útja',n=>`Érje el a hősöd a ${n}. rangot`],streak:['Hűséges vándor',n=>`Teljesítsd a napi küldetéseket ${n} napig egymás után`],quests:['Kocsmai legenda',n=>`Teljesíts ${n} napi küldetést`],spell:['Varázsló',n=>`Használj ${n} varázslatot`],gold:['Kincstárnok',n=>`Szerezz ${n} aranyat szörnyekből`]}},
en:{b:'Trophy Hall',role:'Achievements',desc:'Your great deeds are kept here. Every achievement has bronze, silver and gold tiers, and each one is worth gems. Things you have already done count too!',title:'Trophy Hall',sub:(a,b)=>`${a} / ${b} trophies`,claim:'Claim',got:'Earned',new:'New trophy!',
 n:{ch1:['Hero of the Forest',n=>`Win ${n} levels in Chapter I`],ch2:['On the Shards’ Trail',n=>`Win ${n} levels in Chapter II`],stars:['Star Collector',n=>`Collect ${n} stars`],crowns:['Crowned Head',n=>`Earn ${n} crowns`],
 kill:['Monster Hunter',n=>`Defeat ${n} monsters`],boss:['Giant Slayer',n=>`Defeat ${n} bosses`],lords:['Bane of Tyrants',n=>`Defeat ${n} different chapter bosses`],build:['Master Builder',n=>`Build ${n} towers`],
 max:['Maxed Out',n=>`Upgrade ${n} towers to the top level`],leg:['Forger of Legends',n=>`Create ${n} different legendary towers`],flaw:['Untouched Castle',n=>`Win ${n} levels without losing a life`],hard:['Hardened Warrior',n=>`Win ${n} levels on Hard`],
 few:['Less Is More',()=>'Win a level with at most 3 towers'],endl:['Unbreakable',n=>`Reach wave ${n} in Siege of Runes`],lex:['Monster Scholar',n=>`Meet ${n} different monsters`],cmd:['Commander',n=>`Reach commander level ${n}`],
 hero:['The Hero’s Path',n=>`Get your hero to rank ${n}`],streak:['Loyal Wanderer',n=>`Complete daily quests ${n} days in a row`],quests:['Tavern Legend',n=>`Complete ${n} daily quests`],spell:['Spellcaster',n=>`Cast ${n} spells`],gold:['Treasurer',n=>`Earn ${n} gold from monsters`]}},
de:{b:'Trophäenhalle',role:'Erfolge',desc:'Hier werden deine Heldentaten aufbewahrt. Jeder Erfolg hat Bronze-, Silber- und Goldstufen, und jede bringt Edelsteine. Was du schon geschafft hast, zählt auch!',title:'Trophäenhalle',sub:(a,b)=>`${a} / ${b} Trophäen`,claim:'Abholen',got:'Erreicht',new:'Neue Trophäe!',
 n:{ch1:['Held des Waldes',n=>`Gewinne ${n} Level in Kapitel I`],ch2:['Auf der Spur der Splitter',n=>`Gewinne ${n} Level in Kapitel II`],stars:['Sternensammler',n=>`Sammle ${n} Sterne`],crowns:['Gekröntes Haupt',n=>`Verdiene ${n} Kronen`],
 kill:['Monsterjäger',n=>`Besiege ${n} Monster`],boss:['Riesentöter',n=>`Besiege ${n} Bosse`],lords:['Fluch der Tyrannen',n=>`Besiege ${n} verschiedene Kapitelbosse`],build:['Baumeister',n=>`Baue ${n} Türme`],
 max:['Voll ausgebaut',n=>`Bringe ${n} Türme auf die höchste Stufe`],leg:['Schmied der Legenden',n=>`Erschaffe ${n} verschiedene legendäre Türme`],flaw:['Unberührte Burg',n=>`Gewinne ${n} Level ohne Lebensverlust`],hard:['Abgehärteter Krieger',n=>`Gewinne ${n} Level auf Schwer`],
 few:['Weniger ist mehr',()=>'Gewinne ein Level mit höchstens 3 Türmen'],endl:['Unerschütterlich',n=>`Erreiche Welle ${n} in der Runenbelagerung`],lex:['Monstergelehrter',n=>`Triff ${n} verschiedene Monster`],cmd:['Feldherr',n=>`Erreiche Feldherrenstufe ${n}`],
 hero:['Der Weg des Helden',n=>`Bring deinen Helden auf Rang ${n}`],streak:['Treuer Wanderer',n=>`Erfülle ${n} Tage in Folge die Tagesaufträge`],quests:['Tavernenlegende',n=>`Erfülle ${n} Tagesaufträge`],spell:['Zauberkundiger',n=>`Wirke ${n} Zauber`],gold:['Schatzmeister',n=>`Verdiene ${n} Gold durch Monster`]}}};
// a többi nyelv: épületnév, felület és címek lefordítva, a leírásokban angol tartalék helyett rövid saját változat
const SHORT={
es:['Sala de Trofeos','Logros','Aquí se guardan tus hazañas. Cada logro tiene niveles de bronce, plata y oro, y cada uno vale gemas. ¡Lo que ya hiciste también cuenta!','trofeos','Recoger','Conseguido','¡Nuevo trofeo!'],
fr:['Salle des trophées','Succès','Tes exploits sont gardés ici. Chaque succès a des niveaux bronze, argent et or, et chacun rapporte des gemmes. Ce que tu as déjà fait compte aussi !','trophées','Récupérer','Obtenu','Nouveau trophée !'],
it:['Sala dei Trofei','Obiettivi','Qui sono custodite le tue imprese. Ogni obiettivo ha livelli bronzo, argento e oro, e ognuno vale gemme. Anche ciò che hai già fatto conta!','trofei','Riscuoti','Ottenuto','Nuovo trofeo!'],
pt:['Salão de Troféus','Conquistas','Aqui ficam seus grandes feitos. Cada conquista tem níveis bronze, prata e ouro, e cada um vale gemas. O que você já fez também conta!','troféus','Coletar','Conquistado','Novo troféu!'],
nl:['Trofeeënhal','Prestaties','Hier worden je heldendaden bewaard. Elke prestatie heeft brons, zilver en goud, en elk niveau levert edelstenen op. Wat je al gedaan hebt, telt ook mee!','trofeeën','Ophalen','Behaald','Nieuwe trofee!'],
pl:['Sala Trofeów','Osiągnięcia','Tu przechowywane są twoje czyny. Każde osiągnięcie ma poziom brązowy, srebrny i złoty, a każdy daje klejnoty. To, co już zrobiłeś, też się liczy!','trofeów','Odbierz','Zdobyte','Nowe trofeum!'],
tr:['Kupa Salonu','Başarımlar','Kahramanlıkların burada saklanır. Her başarımın bronz, gümüş ve altın seviyesi var ve her biri mücevher kazandırır. Daha önce yaptıkların da sayılır!','kupa','Al','Kazanıldı','Yeni kupa!'],
ru:['Зал трофеев','Достижения','Здесь хранятся твои подвиги. У каждого достижения есть бронза, серебро и золото, и каждая ступень даёт самоцветы. Уже сделанное тоже засчитывается!','трофеев','Забрать','Получено','Новый трофей!'],
ja:['トロフィーの間','実績','あなたの偉業はここに飾られます。各実績には銅・銀・金の段階があり、それぞれ宝石がもらえます。すでに達成したものも数えられます！','トロフィー','受け取る','獲得済み','新しいトロフィー！'],
ko:['트로피 전당','업적','당신의 위업이 이곳에 보관됩니다. 모든 업적에는 동·은·금 단계가 있고, 단계마다 보석을 줍니다. 이미 이룬 것도 인정됩니다!','트로피','받기','획득','새 트로피!'],
zh:['奖杯大厅','成就','这里珍藏着你的丰功伟绩。每个成就都有铜、银、金三个等级，每级都能获得宝石。你已经完成的也算数！','奖杯','领取','已获得','新奖杯！']};
for(const l in SHORT){const s=SHORT[l];TX[l]=Object.assign({},TX.en,{b:s[0],role:s[1],desc:s[2],title:s[0],sub:(a,b)=>`${a} / ${b} ${s[3]}`,claim:s[4],got:s[5],new:s[6]})}
const T=()=>TX[typeof lang!=='undefined'&&TX[lang]?lang:'en'];
if(window.VIL_VT)for(const l in VIL_VT){const d=TX[l]||TX.en;VIL_VT[l].b.hall=d.b;VIL_VT[l].role.hall=d.role;VIL_VT[l].desc.hall=d.desc}
// ---- állapot
const reached=a=>{const v=a[1](),t=a[2];let n=0;for(const x of t)if(v>=tv(x))n++;return n};
const C=()=>(SAVE.achC=SAVE.achC||{}); // átvett fokozatok
const N=()=>(SAVE.achN=SAVE.achN||{}); // már jelzett fokozatok
const unlocked=()=>typeof CUR_MAX==='function'&&CUR_MAX()>=ACH_AT;
function claimable(){if(!unlocked())return 0;let n=0;for(const a of A)n+=Math.max(0,reached(a)-(C()[a[0]]||0));return n}
const total=()=>A.reduce((s,a)=>s+a[2].length,0),earned=()=>A.reduce((s,a)=>s+reached(a),0);
// új fokozat jelzése (csata közben is); az első futáskor a régiek csendben (visszamenőleg) jelölődnek
function check(silent){if(!unlocked())return;const n=N();let got=null;for(const a of A){const r=reached(a);if(r>(n[a[0]]||0)){n[a[0]]=r;if(!silent)got=a}}
 if(got){try{typeof mtoast==='function'&&mtoast('🏆 '+T().new+' '+T().n[got[0]][0])}catch(e){}try{sfx('rank')}catch(e){}try{persist()}catch(e){}}}
// ---- számlálók
const _kill=kill;kill=function(e){const g0=S.gold,was=e.gone;const r=_kill.apply(this,arguments);if(!was){const s=st(),d=ED[e.k]||{};s.kill++;if(d.boss||d.lord)s.boss++;if(d.lord&&!s.lords.includes(e.k))s.lords.push(e.k);if(S.gold>g0)s.gold+=S.gold-g0}return r};
if(typeof castAt==='function'){const _c=castAt;castAt=function(){const k=S.aim;const r=_c.apply(this,arguments);if(k&&k!=='hero')st().spell++;return r}}
let tk=0;
const _up=update;update=function(dt){const r=_up.apply(this,arguments);if(S&&S.towers){const s=st();S._amx=Math.max(S._amx||0,S.towers.length);
 for(const t of S.towers){if(!t._ab){t._ab=1;s.build++}if((t.l||0)>=3&&!t._am){t._am=1;s.max++}if(t.leg&&!t._al){t._al=1;if(!s.leg.includes(t.k))s.leg.push(t.k)}}
 tk+=dt||0;if(tk>1){tk=0;check()}}return r};
const _end=end;end=function(win){const over=S&&S.over;const r=_end.apply(this,arguments);try{if(!over&&win&&!(LV&&LV.id==='endless')){const s=st();if(S.lives>=S.maxLives)s.flaw++;if(diff()==='hard')s.hard++;if((S._amx||0)<=3)s.few++}
 check();persist()}catch(e){}return r};
// a napi küldetések átvétele és a sorozat
window.ACH_Q=onlyStreak=>{if(!onlyStreak)st().quests++;st().streak=Math.max(st().streak,(SAVE.daily&&SAVE.daily.st)||0);check()};
// ---- ablak (a napi küldetésekével azonos keret)
const box=document.createElement('div');box.id='ach';box.hidden=true;box.innerHTML='<div class="card achc"><button class="dqx" aria-label="x">✕</button><h2 id="ach-t"></h2><p class="dqs" id="ach-s"></p><div id="achl"></div></div>';document.body.appendChild(box);
const css=document.createElement('style');css.textContent=`#ach{position:fixed;z-index:38;inset:0;display:grid;place-items:center;background:#000a;padding:16px}#ach[hidden]{display:none}
#ach .achc{width:min(420px,100%);height:min(94dvh,700px);display:flex;flex-direction:column;position:relative;text-align:left;padding:9% 7.8% 8% 7.5%;background:url(assets/ui/dqframe.webp) 0 0/100% 100% no-repeat;border:0;box-shadow:none;border-radius:0;filter:drop-shadow(0 10px 18px #000b)}
#ach .achc::before,#ach .achc::after{content:none}#ach h2{margin:2px 40px 4px;text-align:center;font-size:clamp(15px,4.6vw,21px);letter-spacing:0}#ach .dqs{margin:0 0 8px;text-align:center;font-size:13px;opacity:.85}
#ach .dqx{position:absolute;right:7%;top:3.2%;width:34px;height:34px;min-height:0;padding:0;border-radius:50%;font:800 16px system-ui}
#achl{overflow:auto;flex:1;padding:4px 2px 4px 0;-webkit-mask-image:linear-gradient(transparent,#000 14px,#000 calc(100% - 14px),transparent);mask-image:linear-gradient(transparent,#000 14px,#000 calc(100% - 14px),transparent)}
.ach{display:grid;grid-template-columns:auto 1fr auto;gap:2px 10px;align-items:center;padding:9px 10px;margin:0 0 8px;border-radius:12px;background:linear-gradient(#fff8e2aa,#f1dfb2aa);border:2px dashed #b9924f;box-shadow:inset 0 0 0 3px #f6e9c8,0 2px 4px #6a4a1a33}
.ach.ok{border-color:#6aa04a}.ach.fin{opacity:.75}
.ach .md{font-size:30px;line-height:1;width:36px;text-align:center}.ach .md.n{filter:grayscale(1);opacity:.45}
.ach b{display:block;font:800 14.5px/1.15 system-ui;color:#3a2610}.ach .ds{font:600 12.5px/1.2 system-ui;color:#5a4228;margin:2px 0 5px}
.ach .bar{height:8px;border-radius:4px;background:#0000001f;box-shadow:inset 0 1px 2px #0003;overflow:hidden}.ach .bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(#f5b73a,#d98a16)}.ach.ok .bar i{background:linear-gradient(#6cbf4a,#3f8f2c)}
.ach .nn{font:700 11.5px system-ui;opacity:.75;margin-top:2px}.ach .rw{display:grid;gap:4px;justify-items:center}.ach .gm{font:800 14px system-ui;color:#2a6fa0;white-space:nowrap}
.ach button{min-height:0;padding:6px 11px;font-size:13px;border-radius:10px}`;document.head.appendChild(css);
const MED=['🥉','🥈','🥇'];
const fmt=n=>n>=10000?(n/1000)+'k':String(n);
function render(){if(box.hidden)return;const L2=T();txt('#ach-t',L2.title);$('#ach-s').textContent='🏆 '+L2.sub(earned(),total());
 const rows=A.map(a=>{const id=a[0],t=a[2],r=reached(a),c=C()[id]||0,v=a[1](),one=t.length===1;const nxt=Math.min(c,t.length-1),goal=tv(t[nxt]);
  const can=r>c,fin=c>=t.length,rw=one?ONE:REW[t.length===3?nxt:2],md=fin?(one?'🏅':MED[t.length-1]):c>0?(one?'🏅':MED[c-1]):(one?'🏅':MED[0]);
  return{o:can?0:fin?2:1,h:`<div class="ach${can?' ok':''}${fin?' fin':''}"><span class="md${c||can?'':' n'}">${can&&!one?MED[c]:md}</span><div><b>${L2.n[id][0]}</b><div class="ds">${L2.n[id][1](fmt(goal))}</div>${fin?'':`<div class="bar"><i style="width:${Math.round(100*Math.min(1,v/goal))}%"></i></div><div class="nn">${fmt(Math.min(v,goal))} / ${fmt(goal)}${one?'':' · '+c+'/3'}</div>`}</div><div class="rw">${fin?`<span class="nn">✔ ${L2.got}</span>`:`<span class="gm">+${rw} 💎</span>`}${can?`<button class="primary" data-id="${id}">${L2.claim}</button>`:''}</div></div>`}});
 rows.sort((x,y)=>x.o-y.o);$('#achl').innerHTML=rows.map(x=>x.h).join('')}
function claim(id){const a=A.find(x=>x[0]===id);if(!a)return;const c=C()[id]||0;if(reached(a)<=c)return;const rw=a[2].length===1?ONE:REW[c];C()[id]=c+1;SAVE.gems=(SAVE.gems||0)+rw;try{sfx('coin')}catch(e){}persist();render();
 if($('#vil-gems'))$('#vil-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`}
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.dqx')){box.hidden=true;try{sfx('click')}catch(x){}try{window.renderVillage&&renderVillage()}catch(x){}return}const b=e.target.closest('button[data-id]');if(b)claim(b.dataset.id)});
window.ACH={claimable,open(){check(true);box.hidden=false;render()},check,_list:A};
// első betöltés: a már elért fokozatok csendben jelölődnek (átvehetők maradnak)
try{if(!SAVE.achN)check(true)}catch(e){}
})();
