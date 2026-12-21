// Várvédők – Világtérkép: a fejezetek áttekintése; egy fejezetre koppintva nyílik a fejezet pályatérképe
(function(){
const WT={hu:{title:'Világtérkép',ch:['I. fejezet','II. fejezet','III. fejezet'],name:['A Rúnák Ura','A Szétszórt Rúnák','Az Árnyék Birodalma'],land:['Erdővidék · Sivatag · Fagyos Észak','Mocsárvidék · Tűzhegyek · Kristálybarlangok','Árnyékföld · Lebegő szigetek · ???'],soon:'Hamarosan',lockI:'Az előző fejezet után nyílik',play:'Belépés'},
 en:{title:'World Map',ch:['Chapter I','Chapter II','Chapter III'],name:['The Rune Lord','The Scattered Runes','Realm of Shadow'],land:['Forestlands · Desert · Frozen North','Swamplands · Fire Mountains · Crystal Caves','Shadowland · Floating Isles · ???'],soon:'Coming soon',lockI:'Unlocks after the previous chapter',play:'Enter'},
 de:{title:'Weltkarte',ch:['Kapitel I','Kapitel II','Kapitel III'],name:['Der Runenfürst','Die verstreuten Runen','Reich der Schatten'],land:['Waldlande · Wüste · Eisiger Norden','Sumpfland · Feuerberge · Kristallhöhlen','Schattenland · Schwebende Inseln · ???'],soon:'Demnächst',lockI:'Öffnet nach dem vorigen Kapitel',play:'Betreten'},
 es:{title:'Mapa del mundo',ch:['Capítulo I','Capítulo II','Capítulo III'],name:['El Señor de las Runas','Las Runas Dispersas','Reino de las Sombras'],land:['Bosques · Desierto · Norte Helado','Pantanos · Montañas de Fuego · Cuevas de Cristal','Tierra Sombría · Islas Flotantes · ???'],soon:'Próximamente',lockI:'Se abre tras el capítulo anterior',play:'Entrar'},
 fr:{title:'Carte du monde',ch:['Chapitre I','Chapitre II','Chapitre III'],name:['Le Seigneur des Runes','Les Runes Dispersées','Royaume des Ombres'],land:['Terres Boisées · Désert · Grand Nord','Marais · Monts de Feu · Grottes de Cristal','Terre d’Ombre · Îles Flottantes · ???'],soon:'Bientôt',lockI:'S’ouvre après le chapitre précédent',play:'Entrer'},
 it:{title:'Mappa del mondo',ch:['Capitolo I','Capitolo II','Capitolo III'],name:['Il Signore delle Rune','Le Rune Disperse','Regno dell’Ombra'],land:['Boschi · Deserto · Nord Gelato','Paludi · Monti di Fuoco · Grotte di Cristallo','Terra d’Ombra · Isole Volanti · ???'],soon:'In arrivo',lockI:'Si apre dopo il capitolo precedente',play:'Entra'},
 pt:{title:'Mapa do mundo',ch:['Capítulo I','Capítulo II','Capítulo III'],name:['O Senhor das Runas','As Runas Espalhadas','Reino das Sombras'],land:['Florestas · Deserto · Norte Gelado','Pântanos · Montanhas de Fogo · Cavernas de Cristal','Terra Sombria · Ilhas Flutuantes · ???'],soon:'Em breve',lockI:'Abre após o capítulo anterior',play:'Entrar'},
 nl:{title:'Wereldkaart',ch:['Hoofdstuk I','Hoofdstuk II','Hoofdstuk III'],name:['De Runenheer','De Verstrooide Runen','Rijk der Schaduwen'],land:['Woudlanden · Woestijn · IJzig Noorden','Moerasland · Vuurbergen · Kristalgrotten','Schaduwland · Zwevende Eilanden · ???'],soon:'Binnenkort',lockI:'Opent na het vorige hoofdstuk',play:'Betreden'},
 pl:{title:'Mapa świata',ch:['Rozdział I','Rozdział II','Rozdział III'],name:['Władca Run','Rozproszone Runy','Królestwo Cienia'],land:['Krainy Leśne · Pustynia · Mroźna Północ','Mokradła · Ogniste Góry · Kryształowe Jaskinie','Kraina Cienia · Latające Wyspy · ???'],soon:'Wkrótce',lockI:'Otwiera się po poprzednim rozdziale',play:'Wejdź'},
 tr:{title:'Dünya haritası',ch:['I. Bölüm','II. Bölüm','III. Bölüm'],name:['Rünlerin Efendisi','Dağılmış Rünler','Gölge Diyarı'],land:['Orman · Çöl · Donmuş Kuzey','Bataklık · Ateş Dağları · Kristal Mağaralar','Gölge Ülkesi · Uçan Adalar · ???'],soon:'Yakında',lockI:'Önceki bölümden sonra açılır',play:'Gir'},
 ru:{title:'Карта мира',ch:['Глава I','Глава II','Глава III'],name:['Повелитель Рун','Рассеянные руны','Царство Тени'],land:['Леса · Пустыня · Ледяной Север','Болота · Огненные горы · Хрустальные пещеры','Земли Тени · Парящие острова · ???'],soon:'Скоро',lockI:'Откроется после предыдущей главы',play:'Войти'},
 ja:{title:'世界地図',ch:['第1章','第2章','第3章'],name:['ルーンの王','散らばったルーン','影の王国'],land:['森の国・砂漠・凍てつく北','沼地・炎の山・水晶の洞窟','影の地・浮遊島・???'],soon:'近日公開',lockI:'前の章をクリアすると解放',play:'入る'},
 ko:{title:'세계 지도',ch:['제1장','제2장','제3장'],name:['룬의 군주','흩어진 룬','그림자 왕국'],land:['숲의 땅 · 사막 · 얼어붙은 북부','늪지 · 불의 산 · 수정 동굴','그림자 땅 · 떠다니는 섬 · ???'],soon:'출시 예정',lockI:'이전 장을 마치면 열림',play:'입장'},
 zh:{title:'世界地图',ch:['第一章','第二章','第三章'],name:['符文之主','散落的符文','暗影王国'],land:['森林之地 · 沙漠 · 冰封北境','沼泽 · 火焰山脉 · 水晶洞窟','暗影之地 · 浮空群岛 · ???'],soon:'即将推出',lockI:'完成上一章后解锁',play:'进入'}};
const W=()=>WT[lang]||WT.en;
// a fejezetek helye a világtérkép képén (%): x, y; a kép assets/ui/world.jpg (ha van), különben festett tartalék
const CH=[{x:35,y:68,open:()=>true,levels:30,from:0},{x:63,y:39,open:()=>!!(window.CH2_ON&&LEVELS[29]&&levelSave(LEVELS[29].id).cleared),levels:30,from:30},{x:31,y:18,open:()=>!!(window.CH3_ON&&LEVELS[59]&&LEVELS[60]&&levelSave(LEVELS[59].id).cleared),levels:30,from:60}];
const IMG=new Image();let hasImg=false;IMG.onload=()=>{hasImg=true;if(screen==='wld')render()};IMG.src='assets/ui/world.jpg?b=1797887486';
function prog(ch){let s=0,c=0;const C=CH[ch||0];for(const l of LEVELS.slice(C.from||0,(C.from||0)+(C.levels||30))){if(l.id==='endless')continue;const v=SAVE.levels&&SAVE.levels[l.id];if(v){s+=v.stars||0;if(v.cleared)c++}}return{s,c}}
function render(){const T=W();txt('#wld-title',T.title);$('#wld-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;
 $('#wldin').classList.toggle('noimg',!hasImg);
 $('#wldin').innerHTML=(hasImg?`<img class="wbg" src="assets/ui/world.jpg?b=1797887486" alt="">`:`<div class="wbg fake"></div>`)+CH.map((c,i)=>{const o=c.open(),p=prog(i);
  const sub=o?`<span class="wpr">★ ${p.s}/${c.levels*3} · ${p.c}/${c.levels}</span>`:`<span class="wpr">🔒 ${(i===1&&window.CH2_ON||i===2&&window.CH3_ON)?T.lockI:T.soon}</span>`;
  return `<button class="wch${o?'':' lk'}" data-i="${i}" style="left:${c.x}%;top:${c.y}%"><span class="wmed">${['I','II','III'][i]}</span><span class="wcard"><small>${T.ch[i]}</small><b>${T.name[i]}</b><em>${T.land[i]}</em>${sub}</span></button>`}).join('')}
window.openWorld=function(){render();show('wld');persist()};
$('#wldin').addEventListener('click',e=>{const b=e.target.closest('.wch');if(!b)return;sfx('click');const i=+b.dataset.i;
 if(!CH[i].open())return mtoast('🔒 '+W().name[i]+': '+((i===1&&window.CH2_ON||i===2&&window.CH3_ON)?W().lockI:W().soon));window.MAP_CH=i;openMap()});
$('#wld-back').addEventListener('click',()=>{renderMenu();show('menu')});
// a fejezet térképéről vissza a világtérképre
const mb=$('#map-back'),nb=mb.cloneNode(true);mb.replaceWith(nb);nb.addEventListener('click',()=>{sfx('click');openWorld()});
// a Játék gomb a világtérképre visz (gyors kezdés változatlan)
const pb=$('#m-play'),np=pb.cloneNode(true);pb.replaceWith(np);np.addEventListener('click',()=>{if(!inGame()&&!Object.values(SAVE.levels).some(l=>l&&(l.cleared||l.best||l.stars||l.rank))&&!SAVE.seen.qs){SAVE.seen.qs=1;SAVE.settings.diff='normal';persist();startGame(0)}else openWorld()});
})();
