// Várvédők – a Falu (a menük épületekként) és a Vándorkereskedő (csatán belüli ajánlatok)
(function(){
const VT={
hu:{title:'Falu',role:{council:'Képességpontok (✦)',forge:'Tornyok fejlesztése',tavern:'A hősöd',market:'Vándorkereskedő',library:'Szörnykönyv',watch:'Beállítások'},desc:{council:'A csatákban dicsőséget gyűjtesz, és ha elég összegyűlt, szintet lépsz. Minden szintlépés képességpontot (✦) ad. Itt költheted el őket: erősebb tornyok, több arany, keményebb katonák és jobb varázslatok. A pontokat bármikor újraoszthatod.',forge:'A pályákon drágaköveket gyűjtesz. Itt minden tornyot külön fejleszthetsz: sebzés, lőtáv és tüzelési sebesség. Ha egy torony minden sávja megtelt, különleges Mesterséget kap.',tavern:'Itt lakik a hősöd. Csatában veled harcol, és közben tapasztalatot gyűjt. Itt látod a rangját és az erejét, és drágakőért felszerelést vehetsz neki.',library:'Minden szörny, akivel már találkoztál: mennyi élete van, milyen gyors, és mi ellene a legjobb fegyver.',watch:'Hang, zene, rezgés, nyelv, alapsebesség és az automatikus hullámindítás.'},welT:'Üdv a faludban!',welX:'Ez a várad és a falud. Minden épület egy-egy fontos helyet rejt: koppints rá, és megnyílik. Ahogy egyre több pályát nyersz meg, újabb épületek épülnek fel, a régiek pedig szépülnek.\n\nA felkiáltójel (!) azt jelzi, hogy új épület nyílt meg. A piros szám azt, hogy van elkölthető képességpontod.',what:'Mire való?',open:'Megnyitás',b:{council:'Haditanács',forge:'Kovácsműhely',tavern:'Laktanya',market:'Piac',library:'Könyvtár',watch:'Őrtorony'},
 lock:n=>`${n}. pálya után`,up:n=>`Az épület fejlődött: ${n}!`,
 mkK:'Piac',mkT:'Vándorkereskedő',mkX:'A piac megnyílt! Mostantól csata közben, minden 3. hullám után megállhat a vándorkereskedő szekere az út mellett. Koppints rá: arannyal vásárolhatsz tőle, de csak a következő hullám végéig marad.\n\nHa a piac tovább fejlődik, olcsóbbak lesznek az ajánlatai, és eggyel többet hoz.',mkLock:'A piac a 8. pálya után nyílik meg. Akkor érkezik a vándorkereskedő is.',
 mer:'Vándorkereskedő',merSub:'Csak most, csak neked! A következő hullám után továbbállok.',later:'Később',arr:'Megérkezett a kereskedő!',free:'Ingyen',bought:'Megvetted',left:'A kereskedő továbbállt.',
 o:{sharp:['Élezőkő','Minden torony +25% sebzés 2 hullámig.'],haste:['Gyorsító főzet','Minden torony +25% tüzelési sebesség 2 hullámig.'],mana:['Mana-tekercs','Minden varázslat +1 töltést kap.'],heal:['Gyógyital','+3 élet.'],blood:['Vérszerződés',g=>`−3 élet, cserébe +${g} arany.`],chest:['Rejtélyes láda','Lehet benne sok arany, élet és varázslat… vagy semmi.'],loot:['Aranyláz','2 hullámig minden ölés másfélszer annyi aranyat ad.']},
 res:{gold:g=>`+${g} arany!`,lives:'+2 élet és varázslat!',none:'Üres láda… 😅'}},
en:{title:'Village',role:{council:'Skill points (✦)',forge:'Upgrade towers',tavern:'Your hero',market:'Travelling merchant',library:'Monster book',watch:'Settings'},desc:{council:'Battles earn you glory, and enough glory makes you level up. Every level up gives skill points (✦). Spend them here: stronger towers, more gold, tougher soldiers and better spells. You can reset and redistribute them any time.',forge:'You collect gems in battle. Here you upgrade each tower separately: damage, range and fire rate. When all of a tower\'s tracks are full, it gains a special Mastery.',tavern:'Your hero lives here. He fights by your side and gains experience. See his rank and power, and buy him gear with gems.',library:'Every monster you have met: its health, its speed and the best weapon against it.',watch:'Sound, music, vibration, language, default speed and automatic wave start.'},welT:'Welcome to your village!',welX:'This is your castle and your village. Each building holds an important place – tap it to open it. As you win more levels, new buildings are built and the old ones grow grander.\n\nAn exclamation mark (!) means a new building has opened. A red number means you have skill points to spend.',what:'What is it for?',open:'Open',b:{council:'War Council',forge:'Forge',tavern:'Barracks',market:'Market',library:'Library',watch:'Watchtower'},
 lock:n=>`After level ${n}`,up:n=>`Building upgraded: ${n}!`,
 mkK:'Market',mkT:'Travelling Merchant',mkX:'The market is open! From now on, after every 3rd wave the travelling merchant may stop his wagon by the road. Tap it to buy with gold – but he only stays until the end of the next wave.\n\nAs the market grows, his offers get cheaper and he brings one more.',mkLock:'The market opens after level 8. That is when the travelling merchant arrives.',
 mer:'Travelling Merchant',merSub:'Only now, only for you! I leave after the next wave.',later:'Later',arr:'The merchant has arrived!',free:'Free',bought:'Bought',left:'The merchant moved on.',
 o:{sharp:['Whetstone','All towers +25% damage for 2 waves.'],haste:['Haste Potion','All towers +25% fire rate for 2 waves.'],mana:['Mana Scroll','Every spell gets +1 charge.'],heal:['Healing Potion','+3 lives.'],blood:['Blood Pact',g=>`−3 lives in exchange for +${g} gold.`],chest:['Mystery Chest','Could hold lots of gold, lives and spells… or nothing.'],loot:['Gold Rush','For 2 waves every kill gives 1.5× gold.']},
 res:{gold:g=>`+${g} gold!`,lives:'+2 lives and spells!',none:'Empty chest… 😅'}},
de:{title:'Dorf',role:{council:'Fähigkeitspunkte (✦)',forge:'Türme verbessern',tavern:'Dein Held',market:'Wanderhändler',library:'Monsterbuch',watch:'Einstellungen'},desc:{council:'Im Kampf sammelst du Ruhm, und mit genug Ruhm steigst du auf. Jeder Aufstieg bringt Fähigkeitspunkte (✦). Hier gibst du sie aus: stärkere Türme, mehr Gold, zähere Soldaten und bessere Zauber. Du kannst sie jederzeit neu verteilen.',forge:'Im Kampf sammelst du Edelsteine. Hier verbesserst du jeden Turm einzeln: Schaden, Reichweite und Feuerrate. Sind alle Leisten eines Turms voll, erhält er eine besondere Meisterschaft.',tavern:'Hier wohnt dein Held. Er kämpft an deiner Seite und sammelt Erfahrung. Hier siehst du Rang und Stärke und kaufst ihm Ausrüstung mit Edelsteinen.',library:'Jedes Monster, dem du begegnet bist: Leben, Tempo und die beste Waffe dagegen.',watch:'Ton, Musik, Vibration, Sprache, Standardtempo und automatischer Wellenstart.'},welT:'Willkommen in deinem Dorf!',welX:'Das ist deine Burg und dein Dorf. Jedes Gebäude ist ein wichtiger Ort – tippe darauf, um ihn zu öffnen. Je mehr Level du gewinnst, desto mehr Gebäude entstehen, und die alten werden prächtiger.\n\nEin Ausrufezeichen (!) zeigt ein neues Gebäude. Eine rote Zahl zeigt, dass du Fähigkeitspunkte ausgeben kannst.',what:'Wofür ist das?',open:'Öffnen',b:{council:'Kriegsrat',forge:'Schmiede',tavern:'Kaserne',market:'Markt',library:'Bibliothek',watch:'Wachturm'},
 lock:n=>`Nach Level ${n}`,up:n=>`Gebäude ausgebaut: ${n}!`,
 mkK:'Markt',mkT:'Wanderhändler',mkX:'Der Markt ist offen! Ab jetzt kann nach jeder 3. Welle der Wanderhändler seinen Wagen am Weg abstellen. Tippe darauf, um mit Gold zu kaufen – er bleibt aber nur bis zum Ende der nächsten Welle.\n\nWächst der Markt, werden seine Angebote günstiger und er bringt eines mehr.',mkLock:'Der Markt öffnet nach Level 8. Dann kommt auch der Wanderhändler.',
 mer:'Wanderhändler',merSub:'Nur jetzt, nur für dich! Nach der nächsten Welle ziehe ich weiter.',later:'Später',arr:'Der Händler ist da!',free:'Gratis',bought:'Gekauft',left:'Der Händler ist weitergezogen.',
 o:{sharp:['Wetzstein','Alle Türme +25% Schaden für 2 Wellen.'],haste:['Eiltrank','Alle Türme +25% Feuerrate für 2 Wellen.'],mana:['Manarolle','Jeder Zauber erhält +1 Ladung.'],heal:['Heiltrank','+3 Leben.'],blood:['Blutpakt',g=>`−3 Leben, dafür +${g} Gold.`],chest:['Geheimnisvolle Truhe','Viel Gold, Leben und Zauber… oder nichts.'],loot:['Goldrausch','2 Wellen lang gibt jeder Kill 1,5× Gold.']},
 res:{gold:g=>`+${g} Gold!`,lives:'+2 Leben und Zauber!',none:'Leere Truhe… 😅'}}};
v11merge(VT,'VT');const V=()=>VT[lang]||VT.en;
window.MARKET_AT=8;

/* ---------- Falu ---------- */
// telkek a háttérképen (1024×1536): x közép, y talppont (%), szélesség (%)
// a háttér 12-09 óta hosszabb (941×2613): a régi telkek függőleges helye arányosan átszámolva; a 7. telek a kocsmáé (napi küldetések)
const PLOT=[[25.3,22.65,30],[73.9,22.65,30],[21.6,34.55,30],[78.9,34.55,30],[22.8,48.89,31],[76.5,48.89,31],[25,74.2,31],[75,74.6,31],[25.3,86,31],[75,88.2,31]]; // a 9. telek a Gyakorlótéré
const BLD=['council','forge','tavern','market','library','watch','pub','hall','train','camp'];
const spentStars=()=>Object.entries(SAVE.skills||{}).reduce((a,[k,n])=>a+n*((SKD(k)||{}).cost||1),0);
window.VIL_VT=VT;window.renderVillage=()=>renderVillage();
function stage(k){const m=CUR_MAX();if(k==='camp')return m<(window.EXP_AT||10)||!window.EXP_N?0:EXP_N()>=2?2:1;if(k==='train')return m<(window.TRAIN_AT||4)?0:((SAVE.stat&&SAVE.stat.train)||0)>=20?2:1;if(k==='pub')return m<(window.DQ_AT||2)?0:((SAVE.stat&&SAVE.stat.quests)||0)>=20?2:1;if(k==='hall')return m<(window.ACH_AT||3)?0:Object.values(SAVE.achC||{}).reduce((a,b)=>a+(+b||0),0)>=15?2:1;
 switch(k){
  case'council':return!menuOpen('sk')?0:spentStars()>=25?2:1;
  case'forge':return!menuOpen('sh')?0:Object.values(SAVE.shop||{}).reduce((a,b)=>a+b,0)>=15?2:1;
  case'tavern':return!menuOpen('hr')?0:heroRank()>=4?2:1;
  case'market':return m<MARKET_AT?0:m>=20?2:1;
  case'library':{const s=BOOK_TYPES.filter(t=>SAVE.seen[t]).length;return s<1?0:s>=BOOK_TYPES.length*.7?2:1}
  case'watch':return m<1?0:m>=15?2:1}}

// épületszintek: mit kell tenni a következő szintért (a stage() feltételeivel egyezik)
const VLV={"hu": ["Szint", "Következő szint", "Teljesen kiépítve!", {"council": "Költs el összesen {n} ✦ képességpontot", "forge": "Végezz el {n} fejlesztést a Kovácsműhelyben", "tavern": "Érd el a(z) {n}. hősszintet", "market": "Teljesítsd a(z) {n}. pályát", "library": "Fedezz fel {n} szörnyet", "watch": "Teljesítsd a(z) {n}. pályát", "pub": "Teljesíts {n} napi küldetést", "hall": "Vegyél át {n} trófeafokozatot"}], "en": ["Level", "Next level", "Fully upgraded!", {"council": "Spend {n} ✦ skill points in total", "forge": "Buy {n} upgrades in the Forge", "tavern": "Reach hero level {n}", "market": "Complete level {n}", "library": "Discover {n} monsters", "watch": "Complete level {n}", "pub": "Complete {n} daily quests", "hall": "Claim {n} trophy tiers"}], "de": ["Stufe", "Nächste Stufe", "Voll ausgebaut!", {"council": "Gib insgesamt {n} ✦ Fähigkeitspunkte aus", "forge": "Kaufe {n} Verbesserungen in der Schmiede", "tavern": "Erreiche Heldenstufe {n}", "market": "Schließe Level {n} ab", "library": "Entdecke {n} Monster", "watch": "Schließe Level {n} ab", "pub": "Erfülle {n} tägliche Aufträge", "hall": "Hole {n} Trophäenstufen ab"}], "es": ["Nivel", "Siguiente nivel", "¡Totalmente mejorado!", {"council": "Gasta {n} puntos ✦ en total", "forge": "Compra {n} mejoras en la Forja", "tavern": "Alcanza el nivel de héroe {n}", "market": "Completa el nivel {n}", "library": "Descubre {n} monstruos", "watch": "Completa el nivel {n}", "pub": "Completa {n} misiones diarias", "hall": "Recoge {n} grados de trofeos"}], "fr": ["Niveau", "Niveau suivant", "Entièrement amélioré !", {"council": "Dépense {n} points ✦ au total", "forge": "Achète {n} améliorations à la Forge", "tavern": "Atteins le niveau de héros {n}", "market": "Termine le niveau {n}", "library": "Découvre {n} monstres", "watch": "Termine le niveau {n}", "pub": "Accomplis {n} quêtes du jour", "hall": "Récupère {n} paliers de trophées"}], "it": ["Livello", "Livello successivo", "Completamente potenziato!", {"council": "Spendi in totale {n} punti ✦", "forge": "Acquista {n} potenziamenti alla Forgia", "tavern": "Raggiungi il livello eroe {n}", "market": "Completa il livello {n}", "library": "Scopri {n} mostri", "watch": "Completa il livello {n}", "pub": "Completa {n} missioni giornaliere", "hall": "Riscuoti {n} gradi di trofei"}], "pt": ["Nível", "Próximo nível", "Totalmente melhorado!", {"council": "Gaste {n} pontos ✦ no total", "forge": "Compre {n} melhorias na Forja", "tavern": "Alcance o nível de herói {n}", "market": "Conclua a fase {n}", "library": "Descubra {n} monstros", "watch": "Conclua a fase {n}", "pub": "Complete {n} missões diárias", "hall": "Colete {n} graus de troféus"}], "nl": ["Niveau", "Volgend niveau", "Volledig uitgebouwd!", {"council": "Geef in totaal {n} ✦ vaardigheidspunten uit", "forge": "Koop {n} verbeteringen in de Smidse", "tavern": "Bereik heldniveau {n}", "market": "Voltooi level {n}", "library": "Ontdek {n} monsters", "watch": "Voltooi level {n}", "pub": "Voltooi {n} dagelijkse opdrachten", "hall": "Haal {n} trofeeniveaus op"}], "pl": ["Poziom", "Następny poziom", "W pełni rozbudowany!", {"council": "Wydaj łącznie {n} punktów ✦", "forge": "Kup {n} ulepszeń w Kuźni", "tavern": "Osiągnij {n}. poziom bohatera", "market": "Ukończ poziom {n}", "library": "Odkryj {n} potworów", "watch": "Ukończ poziom {n}", "pub": "Wykonaj {n} zadań dziennych", "hall": "Odbierz {n} stopni trofeów"}], "tr": ["Seviye", "Sonraki seviye", "Tamamen geliştirildi!", {"council": "Toplam {n} ✦ yetenek puanı harca", "forge": "Demirhanede {n} geliştirme satın al", "tavern": "{n}. kahraman seviyesine ulaş", "market": "{n}. bölümü tamamla", "library": "{n} canavar keşfet", "watch": "{n}. bölümü tamamla", "pub": "{n} günlük görev tamamla", "hall": "{n} kupa kademesi al"}], "ru": ["Уровень", "Следующий уровень", "Полностью улучшено!", {"council": "Потрать всего {n} очков ✦", "forge": "Купи {n} улучшений в Кузнице", "tavern": "Достигни {n}-го уровня героя", "market": "Пройди {n}-й уровень", "library": "Открой {n} монстров", "watch": "Пройди {n}-й уровень", "pub": "Выполни {n} ежедневных заданий", "hall": "Получи {n} ступеней трофеев"}], "ja": ["レベル", "次のレベル", "最大まで強化済み！", {"council": "スキルポイント✦を合計{n}使う", "forge": "鍛冶場で強化を{n}回購入する", "tavern": "英雄レベル{n}に到達する", "market": "ステージ{n}をクリアする", "library": "モンスターを{n}体発見する", "watch": "ステージ{n}をクリアする", "pub": "デイリークエストを{n}回達成する", "hall": "トロフィー段階を{n}個受け取る"}], "ko": ["레벨", "다음 레벨", "최대로 강화됨!", {"council": "스킬 포인트 ✦를 총 {n}개 사용", "forge": "대장간에서 강화 {n}회 구매", "tavern": "영웅 레벨 {n} 달성", "market": "{n}레벨 클리어", "library": "몬스터 {n}종 발견", "watch": "{n}레벨 클리어", "pub": "일일 퀘스트 {n}개 완료", "hall": "트로피 단계 {n}개 받기"}], "zh": ["等级", "下一级", "已完全升级！", {"council": "累计花费{n}点技能点✦", "forge": "在铁匠铺购买{n}次强化", "tavern": "英雄达到{n}级", "market": "通关第{n}关", "library": "发现{n}种怪物", "watch": "通关第{n}关", "pub": "完成{n}个每日任务", "hall": "领取{n}个奖杯等级"}]};
const VL=()=>VLV[lang]||VLV.en;
const achSum=()=>Object.values(SAVE.achC||{}).reduce((a,b)=>a+(+b||0),0);
function nextReq(k,s){const m=CUR_MAX();if(s>=2)return null;
 if(s===0){if(k==='library')return{k,n:1,cur:BOOK_TYPES.filter(t=>SAVE.seen[t]).length};if(k==='watch')return{k,n:1,cur:m};return null}
 switch(k){case'council':return{k,n:25,cur:spentStars()};case'forge':return{k,n:15,cur:Object.values(SAVE.shop||{}).reduce((a,b)=>a+b,0)};
  case'tavern':return{k,n:9,cur:heroLv()+1};case'market':return{k,n:20,cur:m};case'library':{const n=Math.ceil(BOOK_TYPES.length*.7);return{k,n,cur:BOOK_TYPES.filter(t=>SAVE.seen[t]).length}}
  case'watch':return{k,n:15,cur:m};case'pub':return{k,n:20,cur:(SAVE.stat&&SAVE.stat.quests)||0};case'hall':return{k,n:15,cur:achSum()};case'camp':return{k,n:2,cur:window.EXP_N?EXP_N():0};case'train':return{k,n:20,cur:(SAVE.stat&&SAVE.stat.train)||0}}return null}
const pips=s=>'◆'.repeat(s+1)+'◇'.repeat(2-s);
const lockAt=k=>({council:MENU_AT.sk,forge:MENU_AT.sh,tavern:MENU_AT.hr,market:MARKET_AT,pub:window.DQ_AT||2,hall:window.ACH_AT||3,train:window.TRAIN_AT||4,camp:window.EXP_AT||10}[k]);
const isLocked=k=>lockAt(k)!==undefined&&stage(k)===0;
let vilFrom='map';
const isNew=k=>!isLocked(k)&&!SAVE.seen['vb-'+k]&&k!=='watch'&&k!=='library';
window.vilHasNew=()=>BLD.some(isNew);
function renderVillage(){const T=V();SAVE.vil=SAVE.vil||{};let grew=null;
 txt('#vil-title',T.title);$('#vil-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;$('#vil-back').setAttribute('aria-label',L.back);
 const fs=freeStars();
 $('#vilin').innerHTML=`<img class="vbg" src="assets/village/bg.jpg?b=1797975305" alt="">`+BLD.map((k,i)=>{const[x,y,w]=PLOT[i],s=stage(k),lk=isLocked(k),old=SAVE.vil[k];
  const g=old!==undefined&&s>old;if(g)grew=k;
  const dqn=k==='pub'&&!lk&&window.DQ?(DQ.claimable()||(DQ.isNewDay&&DQ.isNewDay()?'!':0)):k==='hall'&&!lk&&window.ACH?ACH.claimable():0;const nw=isNew(k),badge=nw?'<i class="vbd vnew">!</i>':k==='council'&&!lk&&fs>0?`<i class="vbd">${fs}</i>`:dqn?`<i class="vbd">${dqn}</i>`:'';
  return `<button class="vb${lk?' lk':''}${g?' grow':''}${nw?' nw':''}" data-k="${k}" style="left:${x}%;top:${y}%;width:${k==='watch'?w*.62:w}%"><img src="assets/village/${k}${s}.webp?b=1797975305" alt="">${badge}<span class="vbn">${lk?'':`<i class="vlv">${pips(s)}${(q=>q?`<u style="width:${Math.min(100,q.cur/q.n*100)}%"></u>`:'')(nextReq(k,s))}</i>`}${lk?'🔒 ':''}${T.b[k]}<small>${lk?T.lock(lockAt(k)):T.role[k]}</small></span></button>`}).join('');
 for(const k of BLD)SAVE.vil[k]=stage(k);persist();
 requestAnimationFrame(()=>{const R=$('#vil .mapscroll').getBoundingClientRect();document.querySelectorAll('#vilin .vbn').forEach(n=>{n.style.marginLeft='0';const r=n.getBoundingClientRect();let d=0;if(r.right>R.right-4)d=R.right-4-r.right;if(r.left<R.left+4)d=R.left+4-r.left;n.style.marginLeft=d+'px'})});
 if(grew){sfx('rank');setTimeout(()=>mtoast('✨ '+T.up(T.b[grew])),350)}}
window.openVillage=function(from){if(from)vilFrom=from;renderVillage();show('vil');const sc=$('#vil .mapscroll');sc.scrollTop=0;
 if(!SAVE.seen.vilIntro){SAVE.seen.vilIntro=1;persist();const T=V();setTimeout(()=>showCard({icon:'<img src="assets/village/council2.webp?b=1797975305" alt="" style="width:86%;height:86%;object-fit:contain">',col:'#3f6fb0',kicker:T.title,title:T.welT,text:T.welX}),400)}};
function bldCard(k,then){const T=V(),lk=isLocked(k);const wasOpen=!$('#bk').hidden;
 showCard({icon:`<img src="assets/village/${k}${Math.max(1,stage(k))}.webp?b=1797975305" alt="" style="width:88%;height:88%;object-fit:contain">`,col:lk?'#6b6b6b':'#3f6fb0',kicker:lk?'🔒 '+T.lock(lockAt(k)):T.what,title:T.b[k],text:T.desc[k]});
 if(!lk&&$('#bk-t').textContent===T.b[k]){const s=stage(k),q=nextReq(k,s),Lv=VL(),d=document.createElement('div');d.className='vprog';
  d.innerHTML=`<div class="vpl"><b>${Lv[0]} ${s+1}/3</b><span>${pips(s)}</span></div>`+(q?`<div class="vpn">${Lv[1]}: ${(k==='train'?TRAIN_REQ():k==='camp'?EXP_REQ():Lv[3][k]).replace('{n}',q.n)}</div><div class="vpb"><i style="width:${Math.min(100,q.cur/q.n*100)}%"></i><em>${Math.min(q.cur,q.n)} / ${q.n}</em></div>`:`<div class="vpn vpmax">✨ ${Lv[2]}</div>`);
  $('#bk-p').appendChild(d)}
 if(then&&!wasOpen){const prev=bookClose;bookClose=()=>{prev&&prev();then()}}}
function marketCard(){const T=V();showCard({icon:'<img src="assets/village/merchant.jpg?b=1797975305" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">',col:'#c98f1c',kicker:T.mkK,title:T.mkT,text:stage('market')?T.mkX:T.mkLock})}
$('#vilin').addEventListener('click',e=>{const b=e.target.closest('.vb');if(!b)return;const k=b.dataset.k;sfx('click');
 if(e.target.closest('.vlv')&&!isLocked(k))return bldCard(k);
 if(k==='market'){if(isLocked(k))return marketCard();if(!SAVE.seen['vb-market']){SAVE.seen['vb-market']=1;persist();renderVillage();marketCard();const pv=bookClose;bookClose=()=>{pv&&pv();openMarket('vil')};return}return openMarket('vil')}
 if(isLocked(k))return bldCard(k);
 const go=()=>openBld(k);
 if(isNew(k)){SAVE.seen['vb-'+k]=1;persist();renderVillage();return bldCard(k,go)}
 go()});
function openBld(k){if(k==='council')openSkills('vil');else if(k==='forge')openShop('vil');else if(k==='tavern')openHero('vil');
 else if(k==='pub'&&window.DQ)DQ.open();
 else if(k==='hall'&&window.ACH)ACH.open();
 else if(k==='train')startTrain();
 else if(k==='camp')EXP.open();
 else if(k==='library')openLex('vil');else if(k==='watch'){window.setFrom='vil';renderSettings();show('settings')}}
$('#vil-back').addEventListener('click',()=>{if(vilFrom==='menu'){renderMenu();show('menu')}else openMap()});
$('#map-vil').addEventListener('click',()=>openVillage('map'));
window.vilLabel=()=>{txt('#mb-vil',V().title);txt('#mb-vils',[V().b.council,V().b.forge,V().b.tavern].join(' · '));const fs=menuOpen('sk')?freeStars():0;$('#map-vil').dataset.n=vilHasNew()?'!':fs>0?fs:(window.DQ&&DQ.claimable()||window.ACH&&ACH.claimable()?'!':'')};

/* ---------- Vándorkereskedő ---------- */
const OFF={rune:{c:100,ok:()=>S.towers.length>0,rune:'any'},sharp:{c:70},haste:{c:70},mana:{c:60,ok:()=>Object.keys(SPELLS).some(k=>SPELLS[k].unlock<=CUR)},heal:{c:80,ok:()=>S.lives<S.maxLives},blood:{c:0,ok:()=>S.lives>5},chest:{c:50},loot:{c:50}};
const RD={hu:(e,n,ts)=>`Tedd egy toronyra: ${e}. 2 db ugyanarra (${ts}) = LEGENDÁS torony!`,en:(e,n,ts)=>`Socket it in a tower: ${e}. 2 on the same tower (${ts}) = LEGENDARY tower!`,de:(e,n,ts)=>`In einen Turm einsetzen: ${e}. 2 im selben Turm (${ts}) = LEGENDÄRER Turm!`};for(const lg in V11.RD)RD[lg]=V11.RD[lg];
function runeOffer(el){const U=RUNE_U();return[U[0],U[1]];const R=RUNE_R(),ts=Object.keys(RUNE_LEG).filter(k=>RUNE_LEG[k]===el).map(k=>L.tw[k][0]).join(lang==='hu'?' vagy ':lang==='de'?' oder ':lang==='en'?' or ':' / ');return[R.n[el],(RD[lang]||RD.en)(R.e[el],R.n[el],ts)]}
const bloodGold=()=>120+12*S.wave;
const price=k=>{const b=OFF[k].c;if(!b)return 0;return Math.round(b*(1+CUR*.03)*(stage('market')>=2?.85:1)/5)*5};
// módosítók a meglévő szorzókra
{const d=M.dmg,r=M.rate;M.dmg=t=>d(t)*(S&&S.mb&&S.mb.dmg>=S.wave?1.25:1);M.rate=t=>r(t)*(S&&S.mb&&S.mb.rate>=S.wave?1.25:1)}
window.merLoot=()=>S&&S.mb&&S.mb.loot>=S.wave?1.5:1;
{const l=M.loot;M.loot=n=>Math.round(l(n)*merLoot())}
function wagonSpot(){let best=null,bs=1e9;const cx=COLS/2,cy=ROWS/2;
 for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++){if(B[y][x]||spotAt(x,y)||(y>=(LV.hudY||ROWS)-1&&x>=COLS-2))continue;if([x-1,x+1].some(q=>spotAt(q,y)||B[y][q]==='p'||B[y][q]==='c')||spotAt(x,y-1)||B[y-1][x]==='p')continue;
  if(PATHS.some(p=>Math.hypot(p.P[0].x-x-.5,p.P[0].y-y-.5)<2.5))continue;
  let nd=9;for(const p of ROADPTS)nd=Math.min(nd,Math.hypot(p.x-x-.5,p.y-y-.5));if(nd<.8)continue;
  const s=Math.abs(nd-1.1)*3+Math.hypot(x+.5-cx,y+.5-cy)*.25;if(s<bs){bs=s;best={x:x+.5,y:y+.5}}}
 return best||{x:1.2,y:1.2}}
function merLeave(){if(!S||!S.mer)return;S.mer=null;$('#mer').hidden=true;S.fx.push({x:COLS/2,y:ROWS/2+1,txt:V().left,col:'#ffe7a0',t:0,life:1.6});merSync()}
// biztonsági háló: ha a játékos korán hívja a következő hullámot (nincs „tiszta” hullámvég), a kereskedő akkor is továbbáll
setInterval(()=>{if(S&&S.mer&&!S.over&&S.wave>S.mer.w+1&&$('#mer').hidden)merLeave();const b=$('#merw');if(b&&!b.hidden&&!(S&&S.mer))b.hidden=true},400);
window.merWaveDone=function(){if(!S||S.over)return;
 if(S.mer&&S.wave>S.mer.w)merLeave();
 if(CUR_MAX()<MARKET_AT||CUR<MARKET_AT||S.wave%3||S.wave>=MAXW)return;
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const okk=k=>!OFF[k].ok||OFF[k].ok(),runes=shuf(Object.keys(OFF).filter(k=>OFF[k].rune&&okk(k))),rest=shuf(Object.keys(OFF).filter(k=>!OFF[k].rune&&okk(k)));
 const n=stage('market')>=2?4:3,nr=Math.min(runes.length,1);
 S.mer={w:S.wave,...wagonSpot(),offers:shuf(runes.slice(0,nr).concat(rest.slice(0,n-nr))),got:{}};
 S.fx.push({x:COLS/2,y:ROWS/2-.6,txt:'🛒 '+V().arr,col:'#ffd65a',t:0,life:2.2,big:1});sfx('coin');merSync()};
window.merSync=function(){const b=$('#merw');if(!b)return;const m=S&&!S.over&&S.mer;b.hidden=!m||screen!=='game';if(!m)return;
 const r=cvR(),w=wrap.getBoundingClientRect(),sz=1.7*T*ZM.z;b.style.width=sz+'px';
 b.style.left=(r.left-w.left+ZM.x+m.x*T*ZM.z)+'px';b.style.top=(r.top-w.top+ZM.y+m.y*T*ZM.z)+'px'};
let merWas=false;
function renderMer(){const T=V(),m=S.mer;
 $('#mer-t').textContent=T.mer;$('#mer-s').textContent=T.merSub;$('#mer-x').textContent=T.later;
 $('#mer-l').innerHTML=m.offers.map(k=>{const p=price(k),o=OFF[k].rune?runeOffer(OFF[k].rune):T.o[k],got=m.got[k],ok=!got&&S.gold>=p&&(!OFF[k].ok||OFF[k].ok());const d=typeof o[1]==='function'?o[1](bloodGold()):o[1];
  return `<button class="mo${got?' got':''}" data-k="${k}" ${ok?'':'disabled'}><i class="moi">${({sharp:'⚔️',haste:'🏹',mana:'✨',heal:'❤️',blood:'🩸',chest:'🎁',loot:'💰'})[k]||runeImg(OFF[k].rune)}</i><span><b>${o[0]}</b><small>${d}</small></span><em>${got?T.bought:p?`<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#ffd65a" stroke="#a8781a" stroke-width="2"/></svg>${p}`:T.free}</em></button>`}).join('')}
function openMer(){if(!S||!S.mer||S.over)return;merWas=S.paused;S.paused=true;setPauseBtn();renderMer();$('#mer').hidden=false;sfx('click')}
function closeMer(){$('#mer').hidden=true;if(S){S.paused=merWas;setPauseBtn()}}
$('#merw').addEventListener('click',e=>{e.stopPropagation();openMer()});
$('#mer-x').addEventListener('click',closeMer);
$('#mer').addEventListener('click',e=>{if(e.target.id==='mer')return closeMer();const b=e.target.closest('.mo');if(!b||b.disabled)return;
 const k=b.dataset.k,m=S.mer,p=price(k),T=V();if(m.got[k]||S.gold<p)return;S.gold-=p;m.got[k]=1;S.mb=S.mb||{};let msg=null;
 if(k==='sharp')S.mb.dmg=S.wave+2;else if(k==='haste')S.mb.rate=S.wave+2;else if(k==='loot')S.mb.loot=S.wave+2;
 else if(k==='mana'){for(const s of['meteor','freeze','boost'])addCharge(s,1)}
 else if(k==='heal')S.lives=Math.min(S.maxLives,S.lives+3);
 else if(OFF[k].rune)runeGain(OFF[k].rune);
 else if(k==='blood'){S.lives-=3;const g=bloodGold();S.gold+=g;msg=T.res.gold(g)}
 else if(k==='chest'){const r=Math.random();if(r<.55){const g=130+CUR*4;S.gold+=g;msg=T.res.gold(g)}else if(r<.8){S.lives=Math.min(S.maxLives+2,S.lives+2);for(const s of['meteor','freeze','boost'])addCharge(s,1);msg=T.res.lives}else msg=T.res.none}
 sfx(k==='blood'?'hit':'coin');buzz(20);if(msg)mtoast(msg);renderMer();refresh&&refresh();
 if(m.offers.every(o=>m.got[o]))setTimeout(()=>{closeMer();if(S&&S.mer===m){S.mer=null;S.fx.push({x:m.x,y:m.y-.6,txt:T.left,col:'#ffe7a0',t:0,life:1.6});merSync()}},700)});
})();
