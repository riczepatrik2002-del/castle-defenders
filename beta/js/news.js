// Frissítési hírek: egyszeri kártya a visszatérő játékosoknak + ✉ üzenetek gomb a térképen (régebbi hírek visszanézése)
(function(){
// a legújabb elöl; új frissítésnél ide kerül egy új bejegyzés (új id-vel)
const NEWS=[
{id:'u3',ic:['📖','📜','🏆','🦂','❄️','⚔️','👑','🌫️']},
{id:'ch2',ic:['🗺️','🎵','🌿','⏸️']}];
const TX={
hu:{t:'Üzenetek',k:'Frissítés',ok:'Rendben',nw:'Új',role:'Üzenetek',
 u3:['Kocsma, trófeák és skinek',['Képregény: képes jelenetek minden vidék elején és végén – a világtérképen a 📖 gombbal visszanézhetők.','Napi küldetések: minden nap 3 új feladat drágakőért – a térképen vagy a falu Kocsmájában.','Trófeacsarnok: teljesítmények jutalommal.','Sivatagi szörnyek: sakálok, banditák, múmiák, szkarabeuszok és társaik.','Téli szörnyek a havas pályákon: fehér farkasok, jégbogarak, jégskorpiók, fagynekromanta és társaik.','A hős 20 szintig fejlődik, és minden második szinten új külsőt kap.','Hős skinek: 5 különleges kinézet koronákért.','Figyelmeztető kártyák a köd, a sötétség és a kitörés pályáin.']],
 ch2:['2. fejezet',['Új pályák és hullámok.','Új zenék.','Hosszabb mocsári térkép.','Csata közben kevesebb gomb: a többi a szünet gombbal jelenik meg.']]},
en:{t:'Messages',k:'Update',ok:'OK',nw:'New',role:'Messages',
 u3:['Tavern, trophies and skins',['Comic: illustrated scenes at the start and end of every region – replay them with the 📖 button on the world map.','Daily quests: 3 new tasks every day for gems – on the map or at the village Tavern.','Trophy Hall: achievements with rewards.','Desert monsters: jackals, bandits, mummies, scarabs and more.','Winter monsters on the snow levels: white wolves, ice beetles, ice scorpions, a frost necromancer and more.','Your hero now grows to level 20 and gets a new look every second level.','Hero skins: 5 special looks earned with crowns.','Warning cards on fog, darkness and eruption levels.']],
 ch2:['Chapter 2',['New levels and waves.','New music.','Longer swamp map.','Fewer buttons in battle: the rest appear when you pause.']]},
de:{t:'Nachrichten',k:'Update',ok:'OK',nw:'Neu',role:'Nachrichten',
 u3:['Taverne, Trophäen und Skins',['Comic: Bildszenen am Anfang und Ende jeder Region – mit der 📖-Taste auf der Weltkarte erneut ansehen.','Tägliche Aufträge: jeden Tag 3 neue Aufgaben für Edelsteine – auf der Karte oder in der Dorftaverne.','Trophäenhalle: Erfolge mit Belohnungen.','Wüstenmonster: Schakale, Banditen, Mumien, Skarabäen und mehr.','Wintermonster auf den Schneelevels: weiße Wölfe, Eiskäfer, Eisskorpione, ein Frostnekromant und mehr.','Dein Held steigt jetzt bis Stufe 20 auf und bekommt jede zweite Stufe ein neues Aussehen.','Helden-Skins: 5 besondere Looks für Kronen.','Warnkarten auf Nebel-, Dunkelheits- und Ausbruchslevels.']],
 ch2:['Kapitel 2',['Neue Level und Wellen.','Neue Musik.','Längere Sumpfkarte.','Weniger Knöpfe im Kampf: der Rest erscheint in der Pause.']]},
es:{t:'Mensajes',k:'Actualización',ok:'Vale',nw:'Nuevo',role:'Mensajes',
 u3:['Taberna, trofeos y aspectos',['Cómic: escenas ilustradas al inicio y al final de cada región; vuelve a verlas con el botón 📖 del mapa del mundo.','Misiones diarias: 3 tareas nuevas cada día a cambio de gemas – en el mapa o en la Taberna de la aldea.','Sala de trofeos: logros con recompensas.','Monstruos del desierto: chacales, bandidos, momias, escarabajos y más.','Monstruos de invierno en los niveles nevados: lobos blancos, escarabajos y escorpiones de hielo, un nigromante de escarcha y más.','Tu héroe ahora sube hasta el nivel 20 y cambia de aspecto cada dos niveles.','Aspectos de héroe: 5 apariencias especiales que se ganan con coronas.','Tarjetas de aviso en los niveles de niebla, oscuridad y erupción.']],
 ch2:['Capítulo 2',['Niveles y oleadas nuevos.','Música nueva.','Mapa del pantano más largo.','Menos botones en combate: el resto aparece al pausar.']]},
fr:{t:'Messages',k:'Mise à jour',ok:'OK',nw:'Nouveau',role:'Messages',
 u3:['Taverne, trophées et apparences',['BD : des scènes illustrées au début et à la fin de chaque région – à revoir avec le bouton 📖 de la carte du monde.','Quêtes du jour : 3 nouvelles tâches chaque jour contre des gemmes – sur la carte ou à la Taverne du village.','Salle des trophées : des succès avec récompenses.','Monstres du désert : chacals, bandits, momies, scarabées et autres.','Monstres d’hiver sur les niveaux enneigés : loups blancs, scarabées et scorpions de glace, un nécromancien du givre et d’autres.','Ton héros monte désormais jusqu’au niveau 20 et change d’allure tous les deux niveaux.','Apparences du héros : 5 looks spéciaux gagnés avec des couronnes.','Cartes d’alerte sur les niveaux de brouillard, d’obscurité et d’éruption.']],
 ch2:['Chapitre 2',['Nouveaux niveaux et vagues.','Nouvelles musiques.','Carte du marais plus longue.','Moins de boutons en combat : les autres apparaissent en pause.']]},
it:{t:'Messaggi',k:'Aggiornamento',ok:'OK',nw:'Nuovo',role:'Messaggi',
 u3:['Taverna, trofei e skin',['Fumetto: scene illustrate all’inizio e alla fine di ogni regione – rivedile con il pulsante 📖 sulla mappa del mondo.','Missioni giornaliere: 3 nuovi compiti ogni giorno in cambio di gemme – sulla mappa o nella Taverna del villaggio.','Sala dei trofei: obiettivi con ricompense.','Mostri del deserto: sciacalli, banditi, mummie, scarabei e altri.','Mostri invernali nei livelli innevati: lupi bianchi, scarabei e scorpioni di ghiaccio, un negromante del gelo e altri.','Il tuo eroe ora sale fino al livello 20 e cambia aspetto ogni due livelli.','Skin dell’eroe: 5 aspetti speciali da ottenere con le corone.','Carte di avviso nei livelli con nebbia, oscurità ed eruzione.']],
 ch2:['Capitolo 2',['Nuovi livelli e ondate.','Nuove musiche.','Mappa della palude più lunga.','Meno pulsanti in battaglia: gli altri compaiono in pausa.']]},
pt:{t:'Mensagens',k:'Atualização',ok:'OK',nw:'Novo',role:'Mensagens',
 u3:['Taverna, troféus e visuais',['Quadrinhos: cenas ilustradas no início e no fim de cada região – reveja com o botão 📖 no mapa-múndi.','Missões diárias: 3 tarefas novas todo dia em troca de gemas – no mapa ou na Taverna da vila.','Salão de troféus: conquistas com recompensas.','Monstros do deserto: chacais, bandidos, múmias, escaravelhos e mais.','Monstros de inverno nas fases de neve: lobos brancos, besouros e escorpiões de gelo, um necromante do gelo e mais.','Seu herói agora sobe até o nível 20 e muda de visual a cada dois níveis.','Visuais do herói: 5 aparências especiais ganhas com coroas.','Cartões de aviso nas fases de névoa, escuridão e erupção.']],
 ch2:['Capítulo 2',['Novas fases e ondas.','Novas músicas.','Mapa do pântano mais longo.','Menos botões na batalha: os outros aparecem na pausa.']]},
nl:{t:'Berichten',k:'Update',ok:'OK',nw:'Nieuw',role:'Berichten',
 u3:['Herberg, trofeeën en skins',['Strip: getekende scènes aan het begin en einde van elke regio – bekijk ze opnieuw met de 📖-knop op de wereldkaart.','Dagelijkse opdrachten: elke dag 3 nieuwe taken voor edelstenen – op de kaart of in de dorpsherberg.','Trofeeënhal: prestaties met beloningen.','Woestijnmonsters: jakhalzen, bandieten, mummies, scarabeeën en meer.','Wintermonsters op de sneeuwlevels: witte wolven, ijskevers, ijsschorpioenen, een vorstnecromancer en meer.','Je held groeit nu tot level 20 en krijgt elk tweede level een nieuw uiterlijk.','Heldenskins: 5 speciale looks die je met kronen verdient.','Waarschuwingskaarten op levels met mist, duisternis en uitbarstingen.']],
 ch2:['Hoofdstuk 2',['Nieuwe levels en golven.','Nieuwe muziek.','Langere moeraskaart.','Minder knoppen tijdens het gevecht: de rest verschijnt bij pauze.']]},
pl:{t:'Wiadomości',k:'Aktualizacja',ok:'OK',nw:'Nowe',role:'Wiadomości',
 u3:['Karczma, trofea i skórki',['Komiks: ilustrowane sceny na początku i końcu każdej krainy – obejrzysz je ponownie przyciskiem 📖 na mapie świata.','Zadania dzienne: codziennie 3 nowe zadania za klejnoty – na mapie lub w wiejskiej Karczmie.','Sala trofeów: osiągnięcia z nagrodami.','Potwory pustyni: szakale, bandyci, mumie, skarabeusze i inne.','Zimowe potwory na śnieżnych poziomach: białe wilki, lodowe żuki i skorpiony, mroźny nekromanta i inne.','Bohater rozwija się teraz do 20. poziomu i co drugi poziom zmienia wygląd.','Skórki bohatera: 5 wyjątkowych wyglądów za korony.','Karty ostrzeżeń na poziomach z mgłą, ciemnością i erupcją.']],
 ch2:['Rozdział 2',['Nowe poziomy i fale.','Nowa muzyka.','Dłuższa mapa bagien.','Mniej przycisków w walce: reszta pojawia się po pauzie.']]},
tr:{t:'Mesajlar',k:'Güncelleme',ok:'Tamam',nw:'Yeni',role:'Mesajlar',
 u3:['Meyhane, kupalar ve kostümler',['Çizgi roman: her bölgenin başında ve sonunda resimli sahneler – dünya haritasındaki 📖 düğmesiyle yeniden izle.','Günlük görevler: her gün mücevher karşılığı 3 yeni görev – haritada ya da köy Meyhanesi’nde.','Kupa Salonu: ödüllü başarımlar.','Çöl canavarları: çakallar, haydutlar, mumyalar, bok böcekleri ve daha fazlası.','Karlı bölümlerde kış canavarları: beyaz kurtlar, buz böcekleri, buz akrepleri, bir ayaz büyücüsü ve daha fazlası.','Kahramanın artık 20. seviyeye kadar gelişiyor ve her iki seviyede bir görünümü değişiyor.','Kahraman kostümleri: taçlarla kazanılan 5 özel görünüm.','Sis, karanlık ve patlama bölümlerinde uyarı kartları.']],
 ch2:['2. Bölüm',['Yeni bölümler ve dalgalar.','Yeni müzikler.','Daha uzun bataklık haritası.','Savaşta daha az düğme: diğerleri duraklatınca görünür.']]},
ru:{t:'Сообщения',k:'Обновление',ok:'ОК',nw:'Новое',role:'Сообщения',
 u3:['Таверна, трофеи и облики',['Комикс: иллюстрированные сцены в начале и в конце каждого края – пересмотреть можно кнопкой 📖 на карте мира.','Ежедневные задания: каждый день 3 новых задания за самоцветы – на карте или в деревенской Таверне.','Зал трофеев: достижения с наградами.','Монстры пустыни: шакалы, бандиты, мумии, скарабеи и другие.','Зимние монстры на снежных уровнях: белые волки, ледяные жуки и скорпионы, морозный некромант и другие.','Герой теперь растёт до 20-го уровня и меняет облик каждые два уровня.','Облики героя: 5 особых образов за короны.','Карточки-предупреждения на уровнях с туманом, тьмой и извержением.']],
 ch2:['Глава 2',['Новые уровни и волны.','Новая музыка.','Более длинная карта болота.','Меньше кнопок в бою: остальные появляются на паузе.']]},
ja:{t:'お知らせ',k:'アップデート',ok:'OK',nw:'NEW',role:'お知らせ',
 u3:['酒場・トロフィー・スキン',['コミック：各地方の始まりと終わりにイラストの場面を追加。ワールドマップの📖ボタンで見返せます。','デイリークエスト：毎日3つの新しい依頼で宝石をゲット。マップか村の酒場から。','トロフィーの間：報酬つきの実績。','砂漠のモンスター：ジャッカル、盗賊、ミイラ、スカラベなど。','雪のステージに冬のモンスター：白狼、アイスビートル、アイススコーピオン、フロストネクロマンサーなど。','英雄はレベル20まで成長し、2レベルごとに見た目が変わります。','英雄スキン：王冠で手に入る5つの特別な姿。','霧・暗闇・噴火のステージに注意カードを追加。']],
 ch2:['第2章',['新しいステージとウェーブ。','新しい音楽。','より長い沼地マップ。','戦闘中のボタンを整理：ほかのボタンは一時停止で表示。']]},
ko:{t:'메시지',k:'업데이트',ok:'확인',nw:'NEW',role:'메시지',
 u3:['선술집, 트로피, 스킨',['만화: 모든 지역의 시작과 끝에 그림 장면 추가 – 월드맵의 📖 버튼으로 다시 볼 수 있습니다.','일일 퀘스트: 매일 보석을 받는 새 임무 3개 – 지도나 마을 선술집에서.','트로피 홀: 보상이 있는 업적.','사막 몬스터: 자칼, 도적, 미라, 스카라베 등.','눈 스테이지에 겨울 몬스터: 하얀 늑대, 얼음 딱정벌레, 얼음 전갈, 서리 강령술사 등.','영웅이 이제 20레벨까지 성장하고 2레벨마다 모습이 바뀝니다.','영웅 스킨: 왕관으로 얻는 특별한 모습 5종.','안개, 어둠, 분화 스테이지에 경고 카드 추가.']],
 ch2:['2장',['새 스테이지와 웨이브.','새 음악.','더 길어진 늪 지도.','전투 중 버튼 정리: 나머지는 일시정지 시 표시.']]},
zh:{t:'消息',k:'更新',ok:'好的',nw:'新',role:'消息',
 u3:['酒馆、奖杯与皮肤',['漫画：每个区域的开始和结束都有插画场景——可在世界地图上点击📖按钮重温。','每日任务：每天3个新任务，奖励宝石——在地图上或村庄酒馆中。','奖杯大厅：带奖励的成就。','沙漠怪物：豺狼、强盗、木乃伊、圣甲虫等。','雪地关卡新增冬季怪物：白狼、冰甲虫、冰蝎、冰霜死灵法师等。','英雄现在可升到20级，每两级换一次外观。','英雄皮肤：用王冠解锁的5种特别外观。','雾、黑暗和喷发关卡新增提示卡。']],
 ch2:['第二章',['新关卡与新波次。','新音乐。','更长的沼泽地图。','战斗中按钮更少：其余按钮在暂停时出现。']]}};
const T=()=>TX[typeof lang!=='undefined'&&TX[lang]?lang:'en'];
const LAST=NEWS[0].id;
const seen=()=>SAVE.seen||(SAVE.seen={});
const unread=()=>seen().news!==LAST;
// visszatérő játékos = van már teljesített pályája; az új játékosnak nem mutatjuk a régi híreket
const veteran=()=>{try{return Object.values(SAVE.levels||{}).some(l=>l&&l.cleared)}catch(e){return false}};

const box=document.createElement('div');box.id='news';box.hidden=true;
box.innerHTML='<div class="nwc"><button class="nwx" aria-label="x">✕</button><p class="nwk" id="nw-k"></p><h2 id="nw-t"></h2><div class="nwl" id="nw-l"></div><button class="primary nwok" id="nw-ok"></button></div>';
document.body.appendChild(box);
const css=document.createElement('style');css.textContent=`#news{position:fixed;z-index:39;inset:0;display:grid;place-items:center;background:#000a;padding:14px}#news[hidden]{display:none}
#news .nwc{--cw:min(400px,calc(100vw - 28px));width:var(--cw);aspect-ratio:760/1038;max-height:94dvh;display:flex;flex-direction:column;position:relative;color:#3a2410;padding:calc(var(--cw)*.27) calc(var(--cw)*.13) calc(var(--cw)*.15) calc(var(--cw)*.13);background:url(assets/ui/updframe.webp) 50% 50%/100% 100% no-repeat;filter:drop-shadow(0 10px 18px #000b)}
@media (max-aspect-ratio:400/560){#news .nwc{aspect-ratio:auto;height:min(94dvh,560px)}}
#news .nwx{position:absolute;right:6%;top:16%;width:32px;height:32px;min-height:0;padding:0;border-radius:50%;font:800 15px system-ui}
#news .nwk{margin:0;text-align:center;font:800 12px/1.2 system-ui;letter-spacing:.12em;text-transform:uppercase;color:#9a2a1a}
#news h2{margin:2px 30px 8px;text-align:center;font-size:clamp(17px,5vw,23px);line-height:1.15;color:#3a2410;text-shadow:none}
#news .nwl{flex:1;overflow:auto;min-height:0;-webkit-mask:linear-gradient(#000 88%,#0000);mask:linear-gradient(#000 88%,#0000);padding-bottom:14px}
#news .nwe{margin:0 0 12px}#news .nwe h3{margin:4px 0 6px;font-size:15px;color:#7a3a10;display:flex;gap:6px;align-items:center}
#news .nwe h3 i{font:800 10px/1 system-ui;font-style:normal;background:#c0392b;color:#fff;border-radius:8px;padding:3px 6px}
#news .nwe ul{margin:0;padding:0;list-style:none}#news .nwe li{display:flex;gap:8px;margin:0 0 7px;font-size:14px;line-height:1.3}#news .nwe li b{flex:0 0 22px;text-align:center}
#news .nwok{align-self:center;margin-top:6px;min-width:130px}#news .nwl li b{filter:saturate(1.3)}
#map-msg{position:fixed;z-index:21;width:52px;height:52px;min-height:0;padding:0;border-radius:50%;display:none;background:none;border:0;box-shadow:0 5px 10px #000a}
#map-msg.on{display:block}#map-msg img{width:100%;height:100%;display:block;pointer-events:none}
#map-msg.un::after{content:'1';position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;border-radius:10px;background:#e0402c;border:2px solid #fff3c4;color:#fff;font:800 11px/16px system-ui;text-align:center}`;
document.head.appendChild(css);

function entry(n,isNew){const L2=T(),d=L2[n.id];if(!d)return'';
 return `<div class="nwe"><h3>${d[0]}${isNew?` <i>${L2.nw}</i>`:''}</h3><ul>${d[1].map((x,i)=>`<li><b>${n.ic[i]||'•'}</b><span>${x}</span></li>`).join('')}</ul></div>`}
let mode='card';
function open(m){mode=m;const L2=T();$('#nw-k').textContent=L2.k;
 if(m==='card'){const n=NEWS[0];$('#nw-t').textContent=L2[n.id][0];$('#nw-l').innerHTML=entry(n,false).replace(/<h3>.*?<\/h3>/,'')}
 else{$('#nw-t').textContent=L2.t;$('#nw-k').textContent='';$('#nw-l').innerHTML=NEWS.map((n,i)=>entry(n,i===0)).join('')}
 $('#nw-ok').textContent=L2.ok;$('#nw-l').scrollTop=0;box.hidden=false;
 seen().news=LAST;try{persist()}catch(e){}place()}
function close(){box.hidden=true;try{sfx('click')}catch(e){}place();try{dispatchEvent(new Event('resize'))}catch(e){}}
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.nwx')||e.target.closest('#nw-ok'))close()});

const mb=document.createElement('button');mb.id='map-msg';mb.innerHTML='<img src="assets/ui/ic_mail.webp?b=1797015278" alt="">';document.body.appendChild(mb);
mb.addEventListener('click',()=>{try{sfx('click')}catch(e){}open('list')});
function place(){const on=typeof screen!=='undefined'&&screen==='map'&&box.hidden!==null;mb.classList.toggle('on',on);if(!on)return;
 const sc=document.getElementById('mapscroll');if(!sc)return;const r=sc.getBoundingClientRect();let top=r.top;
 document.querySelectorAll('#map .cmdstrip,#map .mapbar').forEach(e=>{const q=e.getBoundingClientRect();if(q.height&&q.bottom>top&&q.top<r.top+80)top=q.bottom});
 const dq=document.getElementById('map-dq'),dqOn=dq&&dq.classList.contains('on');
 mb.style.left=(r.right-66)+'px';mb.style.top=(top+10+(dqOn?66:0))+'px';
 mb.classList.toggle('un',unread());const L2=T();mb.setAttribute('aria-label',L2.role);mb.title=L2.role}
function auto(){if(typeof screen==='undefined'||screen!=='map'||!unread()||!box.hidden)return;
 if(!veteran()){seen().news=LAST;try{persist()}catch(e){}place();return}
 open('card')}
if(typeof show==='function'){const _sh=show;show=function(){const r=_sh.apply(this,arguments);const f=()=>{try{place()}catch(e){}};f();setTimeout(f,80);setTimeout(f,420);setTimeout(()=>{try{auto()}catch(e){}},350);return r}}
addEventListener('resize',()=>{try{place()}catch(e){}});
window.NEWS={busy:()=>!box.hidden||(typeof screen!=='undefined'&&screen==='map'&&unread()&&veteran()),open,list:NEWS};
})();
