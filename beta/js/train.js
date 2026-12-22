// Várvédők – Gyakorlótér (falu, bal alsó telek): tornyok és felszerelés szabad próbája.
// Korlátlan arany, élet és varázslat; a játékos küldi a már felfedezett szörnyeket. Semmi nem kerül a mentésbe: belépéskor pillanatkép készül, kilépéskor visszaáll.
(function(){
const TX={
hu:['Gyakorlótér','Próbáld ki a tornyaidat','Itt szabadon kipróbálhatod a tornyaidat és a hősöd felszerelését. Az arany, az élet és a varázslat korlátlan, és te döntöd el, melyik szörny jöjjön. Jutalom nem jár érte, de semmit sem veszíthetsz.','Próbálj ki {n} csapatot a Gyakorlótéren','Szörnyek','Felszerelés','Törlés','Újra','Kilépés','Gyenge','Közepes','Erős','Legyőzve','Átjutott','Legtovább jutott','Idő','Előző','Építs tornyokat, majd küldj rájuk szörnyeket!','Ez csak próba: kilépéskor a saját felszerelésed marad rajtad.'],
en:['Training Ground','Test your towers','Test your towers and your hero’s gear freely. Gold, lives and spells are unlimited, and you choose which monsters come. There is no reward, but you cannot lose anything either.','Test {n} groups at the Training Ground','Monsters','Gear','Clear','Again','Leave','Weak','Medium','Strong','Defeated','Got through','Got furthest','Time','Previous','Build towers, then send monsters at them!','This is only a test: you keep your own gear when you leave.'],
de:['Übungsplatz','Teste deine Türme','Teste hier frei deine Türme und die Ausrüstung deines Helden. Gold, Leben und Zauber sind unbegrenzt, und du wählst die Monster. Es gibt keine Belohnung, aber du kannst auch nichts verlieren.','Teste {n} Gruppen auf dem Übungsplatz','Monster','Ausrüstung','Leeren','Nochmal','Verlassen','Schwach','Mittel','Stark','Besiegt','Durchgekommen','Am weitesten','Zeit','Vorher','Baue Türme und schicke dann Monster los!','Nur ein Test: Beim Verlassen behältst du deine eigene Ausrüstung.'],
es:['Campo de prácticas','Prueba tus torres','Prueba libremente tus torres y el equipo de tu héroe. El oro, las vidas y los hechizos son ilimitados, y tú eliges los monstruos. No hay recompensa, pero tampoco puedes perder nada.','Prueba {n} grupos en el Campo de prácticas','Monstruos','Equipo','Vaciar','Otra vez','Salir','Débil','Medio','Fuerte','Derrotados','Pasaron','Llegó más lejos','Tiempo','Anterior','¡Construye torres y envía monstruos!','Es solo una prueba: al salir conservas tu propio equipo.'],
fr:['Terrain d’entraînement','Teste tes tours','Teste librement tes tours et l’équipement de ton héros. L’or, les vies et les sorts sont illimités, et tu choisis les monstres. Pas de récompense, mais rien à perdre non plus.','Teste {n} groupes au Terrain d’entraînement','Monstres','Équipement','Vider','Encore','Quitter','Faible','Moyen','Fort','Vaincus','Passés','Le plus loin','Temps','Précédent','Construis des tours, puis envoie des monstres !','Ce n’est qu’un essai : tu gardes ton équipement en partant.'],
it:['Campo d’addestramento','Prova le tue torri','Prova liberamente le torri e l’equipaggiamento dell’eroe. Oro, vite e magie sono illimitati, e scegli tu i mostri. Nessuna ricompensa, ma non puoi perdere nulla.','Prova {n} gruppi al Campo d’addestramento','Mostri','Equipaggiamento','Svuota','Ancora','Esci','Debole','Medio','Forte','Sconfitti','Passati','Arrivato più lontano','Tempo','Precedente','Costruisci torri, poi manda i mostri!','È solo una prova: uscendo mantieni il tuo equipaggiamento.'],
pt:['Campo de treino','Teste suas torres','Teste à vontade suas torres e o equipamento do herói. Ouro, vidas e feitiços são ilimitados, e você escolhe os monstros. Não há recompensa, mas também não há nada a perder.','Teste {n} grupos no Campo de treino','Monstros','Equipamento','Limpar','De novo','Sair','Fraco','Médio','Forte','Derrotados','Passaram','Foi mais longe','Tempo','Anterior','Construa torres e envie monstros!','É só um teste: ao sair você mantém seu próprio equipamento.'],
nl:['Oefenterrein','Test je torens','Test hier vrij je torens en de uitrusting van je held. Goud, levens en spreuken zijn onbeperkt en jij kiest de monsters. Er is geen beloning, maar je kunt ook niets verliezen.','Test {n} groepen op het Oefenterrein','Monsters','Uitrusting','Wissen','Opnieuw','Verlaten','Zwak','Gemiddeld','Sterk','Verslagen','Doorgekomen','Kwam het verst','Tijd','Vorige','Bouw torens en stuur er monsters op af!','Dit is maar een test: je houdt je eigen uitrusting als je weggaat.'],
pl:['Plac treningowy','Wypróbuj wieże','Swobodnie testuj wieże i ekwipunek bohatera. Złoto, życia i zaklęcia są nieograniczone, a potwory wybierasz ty. Nie ma nagrody, ale nic nie możesz stracić.','Przetestuj {n} grup na Placu treningowym','Potwory','Ekwipunek','Wyczyść','Jeszcze raz','Wyjdź','Słabe','Średnie','Silne','Pokonane','Przeszły','Najdalej','Czas','Poprzednio','Zbuduj wieże i wyślij na nie potwory!','To tylko próba: po wyjściu zachowasz własny ekwipunek.'],
tr:['Talim Alanı','Kulelerini dene','Kulelerini ve kahramanının ekipmanını özgürce dene. Altın, can ve büyüler sınırsız, canavarları sen seçersin. Ödül yok ama kaybedecek bir şey de yok.','Talim Alanında {n} grup dene','Canavarlar','Ekipman','Temizle','Tekrar','Çık','Zayıf','Orta','Güçlü','Yenilen','Geçen','En uzağa giden','Süre','Önceki','Kule kur, sonra canavar gönder!','Bu yalnızca deneme: çıkınca kendi ekipmanın kalır.'],
ru:['Полигон','Испытай башни','Свободно испытывай башни и снаряжение героя. Золото, жизни и заклинания не ограничены, а монстров выбираешь ты. Награды нет, но и потерять ничего нельзя.','Испытай {n} отрядов на Полигоне','Монстры','Снаряжение','Очистить','Ещё раз','Выйти','Слабые','Средние','Сильные','Побеждено','Прошли','Дальше всех','Время','Прошлый','Построй башни и отправь на них монстров!','Это лишь проба: при выходе останется твоё снаряжение.'],
ja:['訓練場','塔を試そう','塔とヒーローの装備を自由に試せます。ゴールド、ライフ、呪文は無制限で、出すモンスターも選べます。報酬はありませんが、失うものもありません。','訓練場で{n}組を試す','モンスター','装備','消去','もう一度','出る','弱い','普通','強い','撃破','突破','最長到達','時間','前回','塔を建ててモンスターを送ろう！','これはお試しです。出ると元の装備に戻ります。'],
ko:['훈련장','타워 시험하기','타워와 영웅 장비를 자유롭게 시험하세요. 골드, 생명, 주문은 무제한이며 몬스터도 직접 고릅니다. 보상은 없지만 잃을 것도 없습니다.','훈련장에서 {n}개 무리 시험하기','몬스터','장비','비우기','다시','나가기','약함','보통','강함','처치','통과','최대 전진','시간','이전','타워를 짓고 몬스터를 보내세요!','시험일 뿐입니다. 나가면 원래 장비로 돌아갑니다.'],
zh:['训练场','测试你的塔','在这里自由测试你的塔和英雄装备。金币、生命和法术无限，怪物由你挑选。没有奖励，但也不会有任何损失。','在训练场测试{n}组怪物','怪物','装备','清空','再来','离开','弱','中','强','击败','突破','最远','时间','上次','先建塔，再派出怪物！','这只是测试：离开后仍保留你原来的装备。']};
const X=()=>TX[typeof lang!=='undefined'&&TX[lang]?lang:'en'];
window.TRAIN_AT=4;window.TRAIN_REQ=()=>X()[3];
for(const l in VIL_VT){const t=TX[l]||TX.en,V=VIL_VT[l];V.b.train=t[0];V.role.train=t[1];V.desc.train=t[2]}
// a tábla: az Erdő 6. pálya útja, sok építőhellyel
const TR=JSON.parse(JSON.stringify(LEVELS[5]));TR.id='train';TR.waves=[];TR.spots=16;TR.gold=9999;
let on=false,snap=null,st=null,prev=null,lastSend=null,power=1,count=5,sheet='',cap=0;
window.isTrain=()=>on;
{const f=window.isEndless;window.isEndless=()=>on||!!(f&&f())}
// ---- mentés védelme
const _ps=persist;persist=function(){if(on)return;return _ps.apply(this,arguments)};
function restore(){const cur=SAVE;SAVE=JSON.parse(snap);SAVE.settings=cur.settings;SAVE.lang=cur.lang;snap=null}
window.startTrain=function(){if(on)return;sfx('click');snap=JSON.stringify(SAVE);cap=CUR_MAX();on=true;prev=st=lastSend=null;sheet='';
 for(const l of LEVELS)if(l.id==='train')return;LEVELS.push(TR);
 const hp=LEVELS[Math.max(0,Math.min(cap,90)-1)].hp||1;TR.hp=hp;startGame(LEVELS.length-1);document.body.classList.add('train');bar();placeHud()};
function stop(){if(!on)return;const n=runs;runs=0;on=false;document.body.classList.remove('train');const i=LEVELS.indexOf(TR);if(i>=0)LEVELS.splice(i,1);if(S){S.over=true;S.running=false;S.q=[];S.enemies=[]}CUR=Math.max(0,Math.min(cap,LEVELS.length)-1);
 restore();SAVE.stat=SAVE.stat||{};SAVE.stat.train=(SAVE.stat.train||0)+n;persist();const b=$('#trbar');if(b)b.hidden=true;const s=$('#trsh');if(s)s.hidden=true}
let runs=0;
const _sh=show;show=function(id){if(id)stop();return _sh.apply(this,arguments)};
const _sg=startGame;startGame=function(i){if(on&&LEVELS[i]!==TR)stop();return _sg.apply(this,arguments)};
// a feloldások a játékos haladása szerint (a kampány utolsó pályáinak különleges szabályai nélkül)
const _rs=reset;reset=function(){if(on)CUR=Math.min(cap,74);const r=_rs.apply(this,arguments);if(on){MAXW=9999;S.lives=S.maxLives=9999;S.gold=99999;st=null;bar()}return r};
const _en=end;end=function(){if(on)return;return _en.apply(this,arguments)};
const _mw=merWaveDone;merWaveDone=function(){if(on){S.fx.pop();return finish()}return _mw.apply(this,arguments)};
const _wo=waveOn;waveOn=function(){return on?false:_wo.apply(this,arguments)};
const _ce=canEarly;canEarly=function(){return on?false:_ce.apply(this,arguments)};
const _sw=startWave;startWave=function(){if(on){if(lastSend)send(...lastSend);return}return _sw.apply(this,arguments)};
const _sp=spawn;spawn=function(){const n=S.enemies.length,r=_sp.apply(this,arguments);if(on&&st)st.all+=S.enemies.length-n;return r};
const _k=kill;kill=function(e){const w=e.gone,r=_k.apply(this,arguments);if(on&&st&&!w)st.kill++;return r};
const _up=update;update=function(dt){const r=_up.apply(this,arguments);if(!on||!S)return r;S.lives=S.maxLives=9999;S.gold=99999;S.autoT=0;if(!S.running&&st&&st.done===1){st.done=2;S.fx=S.fx.filter(f=>!f.big)}
 for(const k in S.ch){if(S.cd&&S.cd[k]>1.5)S.cd[k]=1.5;if(!(S.ch[k]>0)&&!(S.cd&&S.cd[k]>0))S.ch[k]=1}
 if(st&&!st.done){st.t+=dt;for(const e of S.enemies){const p=Math.min(1,e.d/e.r.TOTAL);if(p>st.far)st.far=p}if((st.tk-=dt)<=0){st.tk=.25;res()}}return r};
const _rf=refresh;refresh=function(){const r=_rf.apply(this,arguments);if(on){$('#gold').textContent='∞';$('#lives').textContent='∞';$('#ttl').textContent=X()[0]}return r};
// ---- szörnyek küldése
const WV=[2,6,11];
function send(k,n,p){if(!S||S.over)return;if(S.paused){S.paused=S.userPause=false;setPauseBtn()}lastSend=[k,n,p];S.wave=WV[p];
 if(!S.running||!st||st.done){if(st&&st.done)prev=st;st={all:0,kill:0,far:0,t:0,tk:0,done:0};S.qt=0}
 const big=ED[k].boss||ED[k].lord;for(let i=0;i<n;i++)S.q.push({k,p:0,t:big?2:Math.max(.35,.55/(ED[k].sp||1))});
 S.running=true;runs++;if(typeof wantE==='function')wantE(k);sfx('wave');sheet='';draws();renderPanel();res()}
function finish(){if(st){st.done=1}res()}
// trófea- és küldetésjelzés itt nincs
const _mt=mtoast;mtoast=function(){if(on)return;return _mt.apply(this,arguments)};
// ---- kezelő
const icon=k=>`<img src="assets/enemies/${k}.webp?b=1797971264" alt="" loading="lazy">`;
const known=()=>BOOK_TYPES.filter(k=>ED[k]&&SAVE.seen[k]);
function bar(){let b=$('#trbar');if(!b){b=document.createElement('div');b.id='trbar';$('#wrap').appendChild(b);
  const s=document.createElement('div');s.id='trsh';s.hidden=true;$('#wrap').appendChild(s);
  b.addEventListener('click',e=>{const a=e.target.closest('[data-tr]');if(!a||a.disabled)return;const c=a.dataset.tr;sfx('click');
   if(c==='x')return openVillage('map');if(c==='clr'){sheet='';reset();draws();return}if(c==='re'){if(lastSend)send(...lastSend);return}
   sheet=sheet===c?'':c;S.sel=null;renderPanel();draws()});
  s.addEventListener('click',e=>{const q=e.target.closest('button');if(!q)return;const d=q.dataset;
   if(d.x){sheet='';draws()}else if(d.p){power=+d.p;draws()}else if(d.n){count=+d.n;draws()}else if(d.k)send(d.k,(ED[d.k].boss||ED[d.k].lord)?Math.min(count,2):count,power);
   else if(d.g){const g=GEARX.GEAR.find(z=>z.id===d.g);SAVE.gear.eq[g.slot]=SAVE.gear.eq[g.slot]===g.id?null:g.id;sfx('up');hero();draws()}})}
 const x=X();b.hidden=false;b.innerHTML=`<div class="trr"><button data-tr="mob" class="primary">${x[4]}</button>${spellOn('hero')?`<button data-tr="gear">${x[5]}</button>`:''}<button data-tr="re" class="ic" disabled aria-label="${x[7]}"><svg viewBox="0 0 24 24"><path d="M19 8a8 8 0 1 0 1.5 6M20 3v6h-6"/></svg></button><button data-tr="clr" class="ic" aria-label="${x[6]}"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button><button data-tr="x" class="ic" aria-label="${x[8]}"><svg viewBox="0 0 24 24"><path d="M10 4H5v16h5M14 8l5 4-5 4M19 12H9"/></svg></button></div><div id="trres"></div>`;res();draws()}
// a hős életereje az új felszereléshez igazodik
function hero(){const h=S.hero;if(!h)return;const f=h.hp/h.max;h.max=HERO.hp*heroMul(h)*M.heroHp();h.hp=Math.max(1,h.max*f)}
function line(s){const x=X();const g=Math.max(0,s.all-s.kill-(s.done?0:S.enemies.filter(e=>!e.gone).length));return `<td>${s.kill}/${s.all}</td><td class="${g?'bad':''}">${g}</td><td>${Math.round(s.far*100)}%</td><td>${s.t.toFixed(1)}</td>`}
function res(){const r=$('#trres');if(!r)return;const x=X();r.innerHTML=st?`<table><tr>${prev?'<th></th>':''}${[12,13,14,15].map(i=>`<th>${x[i]}</th>`).join('')}</tr><tr>${prev?'<th></th>':''}${line(st)}</tr>${prev?`<tr class="pv"><th>${x[16]}</th>${line(prev)}</tr>`:''}</table>`:`<p class="ht">${x[17]}</p>`;
 const a=document.querySelector('#trbar [data-tr=re]');if(a)a.disabled=!lastSend}
function draws(){const s=$('#trsh');if(!s)return;const x=X();s.hidden=!sheet||!on;document.querySelectorAll('#trbar [data-tr]').forEach(b=>b.classList.toggle('on',b.dataset.tr===sheet));if(s.hidden)return;
 const top=s.scrollTop,g=s.querySelector('.trg'),gt=g?g.scrollTop:0;
 if(sheet==='mob'){s.innerHTML=`<div class="trh"><b>${x[4]}</b><button data-x="1">✕</button></div><div class="trc">${[0,1,2].map(i=>`<button data-p="${i}" class="${power===i?'on':''}">${x[9+i]}</button>`).join('')}</div><div class="trc">${[1,5,10,20].map(n=>`<button data-n="${n}" class="${count===n?'on':''}">×${n}</button>`).join('')}</div><div class="trg">${known().map(k=>`<button data-k="${k}">${icon(k)}<small>${L.en[k]||k}</small></button>`).join('')}</div>`}
 else{const o=SAVE.gear||{own:{},eq:{}},ST=[M.heroDmg(),M.heroHp(),M.heroRate?M.heroRate():1,M.heroSpd()];
  s.innerHTML=`<div class="trh"><b>${x[5]}</b><button data-x="1">✕</button></div><p class="trn">${x[18]}</p><div class="trg gr">${['sword','armor','amulet'].map(sl=>GEARX.GEAR.filter(z=>z.slot===sl&&(o.own[z.id]||o.eq[sl]===z.id)).map(z=>`<button data-g="${z.id}" class="r${z.r}${o.eq[sl]===z.id?' on':''}"><img src="assets/gear/${z.id}.webp?b=1797971264" alt=""><span><b>${GEARX.nm(z.id)}</b><small>${GEARX.fx(z)}</small></span></button>`).join('')).join('')||'—'}</div>`}
 const g2=s.querySelector('.trg');if(g2)g2.scrollTop=gt}
{const _sl=setLang;setLang=function(){const r=_sl.apply(this,arguments);if(on)bar();return r}}
const css=document.createElement('style');css.textContent=`#trbar{position:absolute;left:0;right:0;top:0;z-index:6;pointer-events:none;padding:5px 6px;text-align:center}#trbar[hidden],#trsh[hidden]{display:none}
#trres table{border-collapse:collapse;background:#1a120be6;border:1px solid #c98f1c88;border-radius:9px;color:#fff3c4;font:800 14px/1.15 Nunito,sans-serif}#trres th{font:700 10.5px/1.1 Nunito,sans-serif;color:#ffd65a;padding:4px 8px 1px;max-width:92px}#trres td{padding:1px 8px 4px;text-align:center}#trres .bad{color:#ff9a86}#trbar .ic{padding:5px 8px;min-width:42px}#trbar .ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;display:block;margin:auto}#trbar .trr{display:flex;gap:4px;justify-content:center;flex-wrap:wrap}#trbar button{pointer-events:auto;min-height:38px;padding:5px 9px;font:800 12px/1.1 Nunito,sans-serif;border-radius:10px;width:auto}
#trbar button:not(.primary){background:linear-gradient(#4a3220,#2a1a0e);color:#ffe7a0;border:2px solid #c98f1c}#trbar button:disabled{opacity:.5}#trbar button.on{box-shadow:0 0 0 2px #ffe08a}
#trres{display:inline-block;margin-top:4px}#trres p{margin:0 0 3px;display:flex;gap:9px;justify-content:center;background:#1a120bdd;border:1px solid #c98f1c88;border-radius:9px;padding:4px 10px;color:#fff3c4;font:800 13px/1.2 Nunito,sans-serif}#trres .pv td{opacity:.75;font-size:12px}#trres .pv th{padding:1px 6px 4px}
#trsh{position:absolute;left:6px;right:6px;bottom:6px;z-index:8;max-width:460px;margin:auto;max-height:62%;display:flex;flex-direction:column;gap:7px;padding:10px;border-radius:16px;border:3px solid #c98f1c;background:linear-gradient(#2c4a36,#14261b);color:#fff3c4;box-shadow:0 8px 30px #000c}
#trsh button{width:auto;min-height:0}.trh{display:flex;justify-content:space-between;align-items:center;font:900 17px Cinzel,serif;color:#ffd65a}.trh button{padding:6px 12px;min-height:36px!important}.trn{margin:0;font-size:12px;opacity:.9}
.trc{display:flex;gap:6px}.trc button{flex:1;padding:8px 4px;min-height:38px!important;background:#1b120bcc;color:#ffe7a0;border:2px solid #7a5a24;border-radius:10px;font:800 13px Nunito,sans-serif}.trc button.on{background:linear-gradient(#ffe08a,#d99b1e);color:#3a2206;border-color:#fff0b0}
.trg{overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px;min-height:0;grid-auto-rows:max-content;-webkit-overflow-scrolling:touch}.trg button{display:grid;justify-items:center;gap:2px;padding:5px 2px;background:#f3e6c4;border:2px solid #a8823a;border-radius:11px;color:#3a2206;min-width:0}.trg button img{width:44px;height:44px;object-fit:contain}.trg small{font:700 10.5px/1.1 Nunito,sans-serif;overflow-wrap:anywhere}
.trg.gr{grid-template-columns:1fr}.trg.gr button{grid-template-columns:44px 1fr;align-items:center;justify-items:start;text-align:left;gap:9px;padding:5px 9px;background:#1b120bcc;color:#fff3c4;border-color:#6b5a3a}.trg.gr button.r1{border-color:#4f8fd8}.trg.gr button.r2{border-color:#a55be0}.trg.gr button.r3{border-color:#f0a030}.trg.gr button.on{background:#2f6a3c;box-shadow:0 0 0 2px #9dff9a}.trg.gr b{display:block;font-size:13.5px}.trg.gr small{font-size:11.5px}
body.train #cw,body.train #hset,body.train #waves,body.train #merw,body.train .ctrl{display:none!important}`;document.head.appendChild(css);
})();
