// Várvédők – Végtelen mód: „A Rúnák Ostroma” (a 10. pálya után nyílik)
// Végtelen hullámok, minden 10. főellenség, minden 5. után választás 3 jutalom közül (halmozódnak), rekord.
(function(){
const ET={hu:{name:'Rúnák Ostroma',sub:'Végtelen mód',lock:'A 10. pálya után nyílik',best:n=>`Rekord: ${n}. hullám`,noBest:'Még nincs rekord',
  introK:'Végtelen mód',introT:'A Rúnák Ostroma',introX:'A hullámok sosem érnek véget, és egyre erősebbek. Minden 10. hullámban főellenség jön.\n\nMinden 5. hullám után 3 jutalomból választhatsz – ezek a menet végéig összeadódnak.\n\nMeddig bírod?',
  pickT:'Válassz jutalmat!',pickS:n=>`${n}. hullám túlélve`,rec:'ÚJ REKORD!',over:n=>`${n} hullámot éltél túl.`,bestL:n=>`Eddigi rekord: ${n}`,gems:n=>`Ostromjutalom: +${n}`,
  b:{gold:['Hadikincs','+150 arany most.'],lives:['Erődítés','+5 élet.'],dmg:['Élesített fegyverek','Minden torony +12% sebzés (a menet végéig).'],rate:['Gyors kezek','Minden torony +10% tüzelési sebesség (a menet végéig).'],mana:['Mana-forrás','Mindhárom varázslat +1 töltés.'],regen:['Kőművesek','Minden túlélt hullám után +1 élet.'],income:['Adószedők','Minden hullám után +20 arany.'],rfire:['Tűzrúna','A zsákba kerül – tedd egy toronyra.'],rfrost:['Fagyrúna','A zsákba kerül – tedd egy toronyra.'],rstorm:['Viharrúna','A zsákba kerül – tedd egy toronyra.']}},
 en:{name:'Siege of Runes',sub:'Endless mode',lock:'Unlocks after level 10',best:n=>`Best: wave ${n}`,noBest:'No record yet',
  introK:'Endless mode',introT:'Siege of Runes',introX:'The waves never end, and they keep getting stronger. Every 10th wave brings a boss.\n\nAfter every 5th wave you choose 1 of 3 rewards – they stack until the run ends.\n\nHow long can you last?',
  pickT:'Choose a reward!',pickS:n=>`Wave ${n} survived`,rec:'NEW RECORD!',over:n=>`You survived ${n} waves.`,bestL:n=>`Previous best: ${n}`,gems:n=>`Siege reward: +${n}`,
  b:{gold:['War Chest','+150 gold now.'],lives:['Fortify','+5 lives.'],dmg:['Sharpened Arms','All towers +12% damage (for this run).'],rate:['Quick Hands','All towers +10% fire rate (for this run).'],mana:['Mana Spring','All three spells +1 charge.'],regen:['Masons','+1 life after every wave survived.'],income:['Tax Collectors','+20 gold after every wave.'],rfire:['Fire Rune','Goes to your bag – socket it in a tower.'],rfrost:['Frost Rune','Goes to your bag – socket it in a tower.'],rstorm:['Storm Rune','Goes to your bag – socket it in a tower.']}},
 de:{name:'Runenbelagerung',sub:'Endlosmodus',lock:'Öffnet nach Level 10',best:n=>`Rekord: Welle ${n}`,noBest:'Noch kein Rekord',
  introK:'Endlosmodus',introT:'Runenbelagerung',introX:'Die Wellen enden nie und werden immer stärker. Jede 10. Welle bringt einen Boss.\n\nNach jeder 5. Welle wählst du 1 von 3 Belohnungen – sie addieren sich bis zum Ende des Laufs.\n\nWie lange hältst du durch?',
  pickT:'Wähle eine Belohnung!',pickS:n=>`Welle ${n} überstanden`,rec:'NEUER REKORD!',over:n=>`Du hast ${n} Wellen überstanden.`,bestL:n=>`Bisheriger Rekord: ${n}`,gems:n=>`Belagerungsbeute: +${n}`,
  b:{gold:['Kriegskasse','+150 Gold sofort.'],lives:['Befestigung','+5 Leben.'],dmg:['Geschärfte Waffen','Alle Türme +12% Schaden (für diesen Lauf).'],rate:['Flinke Hände','Alle Türme +10% Feuerrate (für diesen Lauf).'],mana:['Manaquelle','Alle drei Zauber +1 Ladung.'],regen:['Maurer','+1 Leben nach jeder überstandenen Welle.'],income:['Steuereintreiber','+20 Gold nach jeder Welle.'],rfire:['Feuerrune','Kommt in deinen Beutel – setze sie in einen Turm.'],rfrost:['Frostrune','Kommt in deinen Beutel – setze sie in einen Turm.'],rstorm:['Sturmrune','Kommt in deinen Beutel – setze sie in einen Turm.']}}};
v11merge(ET,'ET');const E=()=>ET[lang]||ET.en;
window.ENDLESS_AT=10;
const isE=()=>typeof LV!=='undefined'&&LV&&LV.id==='endless';window.isEndless=isE;
// a pálya: a 10. pálya (Goblinvezér) elrendezése, 2 úttal
const EL=JSON.parse(JSON.stringify(LEVELS[9]));EL.id='endless';EL.gold=260;EL.lives=20;EL.hp=1;EL.waves=[];
// hullámgenerátor
const POOL=[[1,['goblin','wolf','bat','ork']],[6,['knight','shaman','thief','rider','slime']],[11,['troll','priest','golem','necro','frostgob','icebear']],[21,['yeti','icemage','sled','imp']]];
const BOSSES=['gobchief','treant','dragon','worm','warboar','colossus','icedrake'];
function genWave(w){let seed=w*9301+49297+(window.DCH&&DCH.on?DCH.day()*7919:0);const rnd=()=>(seed=(seed*233280+12345)%2147483647)/2147483647;
 const pool=[];for(const[from,ks]of POOL)if(w>=from)pool.push(...ks.filter(k=>ED[k]));
 const np=(EL.paths||[EL.path]).length,total=Math.round(6+w*.9),ng=Math.min(4,2+Math.floor(w/8)),g=[];
 for(let i=0;i<ng;i++){const k=pool[Math.floor(rnd()*pool.length)];let n=Math.max(1,Math.round(total/ng*(ED[k].hp>200?.35:ED[k].fly?.7:1)));g.push([k,n,undefined,i%np])}
 if(w%10===0){const b=BOSSES[(w/10-1)%BOSSES.length];g.push([b,1+Math.floor(w/70),undefined,0])}
 return g}
const ensure=n=>{for(let w=EL.waves.length+1;w<=n;w++)EL.waves.push(genWave(w))};ensure(60);
// belépés / kilépés
let popOK=true;
window.startEndless=function(daily){window.DCH&&(DCH.on=!!daily);EL.waves=[];ensure(60);if(LEVELS.at(-1)!==EL)LEVELS.push(EL);startGame(LEVELS.length-1);MAXW=9999;txt('#ttl',window.DCH&&DCH.on?DCH.title():E().name);window.DCH&&DCH.on&&DCH.apply();if(daily)return;
 if(!SAVE.seen.endIntro){SAVE.seen.endIntro=1;persist();showCard({icon:'<span style="font-size:52px;line-height:1">♾️</span>',col:'#7a3fb0',kicker:E().introK,title:E().introT,text:E().introX})}};
const leave=()=>{if(LEVELS.at(-1)===EL)LEVELS.pop()};
const _sg=startGame;startGame=function(i){if(LEVELS[i]!==EL){leave();window.DCH&&(DCH.on=false)}return _sg.apply(this,arguments)};
const _sh=show;show=function(id){if(id)leave();return _sh.apply(this,arguments)};
const _rs=reset;reset=function(){for(const id of['ovch','ovchp'])if($('#'+id))$('#'+id).style.display='';const r=_rs.apply(this,arguments);if(isE()){MAXW=9999;S.eb={};txt('#ttl',window.DCH&&DCH.on?DCH.title():E().name);window.DCH&&DCH.on&&DCH.apply()}return r};
const _sw=startWave;startWave=function(){if(isE())ensure(S.wave+3);return _sw.apply(this,arguments)};
// tartós menet-bónuszok
// arany: minél későbbi a hullám, annál kevesebbet ér egy ölés – így a tornyok fokozatosan, nem egyből maxolódnak
{const lo=M.loot;M.loot=r=>isE()&&S?Math.max(1,Math.round(lo(r)/(1+.06*Math.max(0,S.wave-1)))):lo(r)}
{const d=M.dmg,r=M.rate;M.dmg=t=>d(t)*(isE()&&S&&S.eb?1+.12*(S.eb.dmg||0):1);M.rate=t=>r(t)*(isE()&&S&&S.eb?1+.1*(S.eb.rate||0):1)}
// hullám vége: bónuszok és választás
const _mw=merWaveDone;merWaveDone=function(){const r=_mw.apply(this,arguments);if(!isE()||!S||S.over)return r;const eb=S.eb||(S.eb={});
 if(eb.regen){S.lives+=eb.regen}if(eb.income){S.gold+=20*eb.income;S.fx.push({x:COLS/2,y:ROWS/2+1,txt:'+'+20*eb.income,col:'#ffd65a',t:0,life:1.2})}
 if(S.wave%5===0)setTimeout(()=>pick(),600);return r};
const BICON={gold:'💰',lives:'🛡️',dmg:'⚔️',rate:'🏹',mana:'✨',regen:'🧱',income:'🪙'};
function pick(){if(!S||S.over||!isE())return;const keys=['gold','lives','dmg','rate','mana','regen','income','rune'];
 for(let i=keys.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[keys[i],keys[j]]=[keys[j],keys[i]]}const ch=keys.slice(0,3),T=E();
 const was=S.paused;S.paused=true;setPauseBtn();
 $('#rch-t').textContent=T.pickT;$('#rch-s').textContent=T.pickS(S.wave);
 $('#rch-l').innerHTML=ch.map(k=>{const b=k==='rune'?[RUNE_U()[0],RUNE_U()[1]]:T.b[k],ic=k==='rune'?runeImg():BICON[k];return `<button class="mo" data-b="${k}"><i class="moi">${ic}</i><span><b>${b[0]}</b><small>${b[1]}</small></span></button>`}).join('');
 $('#rch').hidden=false;sfx('rank');
 $('#rch-l').onclick=e=>{const bt=e.target.closest('.mo');if(!bt)return;const k=bt.dataset.b,eb=S.eb;
  if(k==='gold')S.gold+=150;else if(k==='lives'){S.lives+=5;S.maxLives=Math.max(S.maxLives,S.lives)}else if(k==='mana'){for(const s of['meteor','freeze','boost'])S.ch[s]=Math.min(M.charges()+3,S.ch[s]+1)}
  else if(k==='rune')runeGain();else eb[k]=(eb[k]||0)+1;
  sfx('coin');buzz(20);$('#rch').hidden=true;S.paused=was;setPauseBtn();renderSpells();renderPanel()}}
// a menet vége: rekord és jutalom
const _end=end;end=function(win){if(!isE()||S.over)return _end(win);const w=Math.max(0,S.wave-1),prev=SAVE.endBest||0;
 _end(false);const daily=window.DCH&&DCH.on;let gems=Math.round(w*1.5+Math.max(0,w-10)*1.5);let rec=w>prev,dx=null;if(daily){dx=DCH.finish(w);gems+=dx.bonus;rec=dx.rec}else if(rec)SAVE.endBest=w;SAVE.gems+=gems;persist();
 const T=E();$('#ovt').textContent=rec?T.rec:T.name;$('#ov').className=rec?'win':'lose';$('#ovp').innerHTML=daily?dx.html:`<b class="endrec${rec?' up':''}">${T.over(w)}</b>${prev&&!rec?`<br>${T.bestL(prev)}`:''}`;if(daily)$('#ovt').textContent=dx.title;
 for(const id of['ovch','ovchp'])if($('#'+id)){$('#'+id).hidden=true;$('#'+id).style.display='none'}
 const gb=$('#ovg > b'),R0=(S.gemR&&S.gemR.n)||0;if(gb&&gb.nextElementSibling&&gb.nextElementSibling.tagName==='SPAN'){gb.innerHTML=`${GEMICON} +${gems+R0}`;gb.nextElementSibling.textContent=T.gems(gems+R0)}else $('#ovg').insertAdjacentHTML('afterbegin',`<b>${GEMICON} +${gems}</b><span>${T.gems(gems)}</span>`);
 $('#ovs').innerHTML='';if(rec)for(let i=0;i<40;i++)puff(COLS*Math.random(),ROWS*.4*Math.random(),['#ffd65a','#b48aff','#7fd8ff'][i%3],1,2.4,.07,1.4,1)};
// gomb a térképen
function mapBtn(){let b=$('#map-end');if(!b){b=document.createElement('button');b.id='map-end';$('#map-vil').insertAdjacentElement('afterend',b);
  b.addEventListener('click',()=>{sfx('click');if(CUR_MAX()<ENDLESS_AT)return mtoast('🔒 '+E().lock);startEndless()})}
 const ok=CUR_MAX()>=ENDLESS_AT,T=E();b.className=ok?'':'lk';b.innerHTML=`<span class="eic">${ok?'♾️':'🔒'}</span><span class="etx"><b>${T.name}</b><small>${ok?(SAVE.endBest?T.best(SAVE.endBest):T.noBest):T.lock}</small></span>`}
const _om2=openMap;openMap=function(){const r=_om2.apply(this,arguments);try{mapBtn()}catch(e){}return r};
})();
