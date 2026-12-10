// Várvédők – sivatagi szörnyek az I. fejezet sivatagi pályáin (11–20.) (12-10)
// Sakál: a sivatagban a farkasok kb. fele sakál (gyorsabb, kicsit gyengébb). A többi sivatagi változat később ide kerül.
(function(){
const MK=['jackal'];
Object.assign(ED,{jackal:{hp:16,sp:2.4,rw:4,sz:.25,col:'#d9a04a',dk:'#6a4520',dmg:1,atk:3}});
const WK={jackal:[160,118,114]};
function ld(src,walk,k){const im=new Image();im.onload=()=>{const mk=c=>{const v=document.createElement('canvas');v.width=im.width;v.height=im.height;const x=v.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.width,v.height);return v};im.white=mk('#fff');im.ice=mk('#8fdcff');
  if(walk)im.n=Math.max(1,Math.round(im.width/EWALK[k][0]));else{im.hf=.9;try{const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.drawImage(im,0,0,48,48);const d=g.getImageData(0,0,48,48).data;let top=48,l=48,r=0;for(let i=0;i<48*48;i++)if(d[i*4+3]>60){const y=Math.floor(i/48),x=i%48;if(y<top)top=y;if(x<l)l=x;if(x>r)r=x}im.hf=(48-top)/48;im.wf=(r-l+1)/48}catch(e){}}im.ok=1};lazyE(im,src,k);return im}
for(const k in WK){EWALK[k]=WK[k];ESPR[k]=ld(`assets/enemies/${k}.webp?b=1796927892`,0,k);EWI[k]=ld(`assets/enemies/${k}_w.webp?b=1796927892`,1,k);if(!BOOK_TYPES.includes(k)){const i=BOOK_TYPES.indexOf('wolf');BOOK_TYPES.splice(i>=0?i+1:BOOK_TYPES.length,0,k)}}
if(typeof EBOX!=='undefined'&&EBOX.wolf)EBOX.jackal=EBOX.wolf;
// hullámok: a sivatagi pályákon a farkas-csapatok felváltva farkas- vagy sakálfalkák (nem vegyesen); útvonaluk nem változik
for(const lv of LEVELS){if(lv.world!=='desert'||lv.ch2)continue;let wi=0;
 lv.waves=lv.waves.map(w=>parseWave(w).map(g=>{const a=g.slice();if(a[0]==='wolf'){if(wi++%2===1)a[0]='jackal'}return a}))}
// szövegek: név, leírás, erősség, gyengeség
const T={
hu:['Sakál','A sivatag gyors, sovány ragadozója. Falkában vadászik a farkasokkal együtt.','Nagyon gyors, könnyen átszalad a védelmen.','Kevés életerő: a nyilak és a katonák gyorsan leszedik.'],
en:['Jackal','A fast, lean desert predator. It hunts in packs alongside the wolves.','Very fast, it easily slips past your defence.','Low health: arrows and soldiers take it down quickly.'],
de:['Schakal','Ein schneller, schlanker Wüstenjäger. Er jagt im Rudel zusammen mit den Wölfen.','Sehr schnell, schlüpft leicht an der Verteidigung vorbei.','Wenig Leben: Pfeile und Soldaten erledigen ihn schnell.'],
es:['Chacal','Un depredador del desierto, rápido y delgado. Caza en manada junto a los lobos.','Muy rápido, se cuela fácilmente entre tus defensas.','Poca vida: las flechas y los soldados lo abaten rápido.'],
fr:['Chacal','Un prédateur du désert, rapide et maigre. Il chasse en meute avec les loups.','Très rapide, il se faufile facilement à travers ta défense.','Peu de vie : les flèches et les soldats l’abattent vite.'],
it:['Sciacallo','Un predatore del deserto, rapido e snello. Caccia in branco insieme ai lupi.','Velocissimo, sguscia facilmente oltre le difese.','Poca vita: frecce e soldati lo abbattono in fretta.'],
pt:['Chacal','Um predador do deserto, rápido e magro. Caça em matilha junto com os lobos.','Muito rápido, passa facilmente pela sua defesa.','Pouca vida: flechas e soldados o derrubam rápido.'],
nl:['Jakhals','Een snelle, magere woestijnjager. Hij jaagt in roedels samen met de wolven.','Erg snel, glipt makkelijk langs je verdediging.','Weinig levens: pijlen en soldaten schakelen hem snel uit.'],
pl:['Szakal','Szybki, chudy drapieżnik pustyni. Poluje w stadzie razem z wilkami.','Bardzo szybki, łatwo prześlizguje się przez obronę.','Mało życia: strzały i żołnierze szybko go pokonują.'],
tr:['Çakal','Hızlı ve zayıf bir çöl avcısı. Kurtlarla birlikte sürü halinde avlanır.','Çok hızlıdır, savunmanın arasından kolayca sıyrılır.','Canı az: oklar ve askerler onu çabucak indirir.'],
ru:['Шакал','Быстрый, поджарый хищник пустыни. Охотится стаей вместе с волками.','Очень быстрый, легко проскальзывает мимо обороны.','Мало здоровья: стрелы и солдаты быстро его побеждают.'],
ja:['ジャッカル','すばやく細身の砂漠の捕食者。オオカミと一緒に群れで狩りをする。','とても速く、防御の間をすり抜けやすい。','体力が少ない：矢と兵士ですぐに倒せる。'],
ko:['자칼','빠르고 날렵한 사막의 포식자. 늑대들과 함께 무리 지어 사냥한다.','매우 빨라서 방어선을 쉽게 빠져나간다.','체력이 낮다: 화살과 병사로 빠르게 처치할 수 있다.'],
zh:['豺狼','敏捷瘦削的沙漠掠食者，与狼群一起成群狩猎。','速度极快，很容易溜过你的防线。','生命值低：弓箭和士兵能迅速将其击倒。']};
for(const lg in I18N){const o=I18N[lg],t=T[lg]||T.en;if(!o)continue;o.en=o.en||{};o.ed=o.ed||{};o.es=o.es||{};o.ew=o.ew||{};MK.forEach(k=>{o.en[k]=t[0];o.ed[k]=t[1];o.es[k]=t[2];o.ew[k]=t[3]})}
// a tolvajból sivatagi bandita lett (a sivatagban mutatkozik be, és később is így néz ki); képesség marad: láthatatlan
if(typeof EWALK!=='undefined')EWALK.thief=[147,138,134];
const BT={hu:['Sivatagi bandita','Kendővel eltakart arcú sivatagi tolvaj. A homokviharban láthatatlanná válik, és észrevétlenül oson a vár felé.'],
en:['Desert Bandit','A desert thief with a scarf over his face. He vanishes in the sandstorm and sneaks unseen towards the castle.'],
de:['Wüstenbandit','Ein Wüstendieb mit verhülltem Gesicht. Im Sandsturm wird er unsichtbar und schleicht ungesehen zur Burg.'],
es:['Bandido del desierto','Un ladrón del desierto con el rostro cubierto. Se vuelve invisible en la tormenta de arena y se cuela hacia el castillo.'],
fr:['Bandit du désert','Un voleur du désert au visage voilé. Il disparaît dans la tempête de sable et se faufile vers le château.'],
it:['Bandito del deserto','Un ladro del deserto con il volto coperto. Diventa invisibile nella tempesta di sabbia e si avvicina al castello di nascosto.'],
pt:['Bandido do deserto','Um ladrão do deserto com o rosto coberto. Fica invisível na tempestade de areia e se esgueira até o castelo.'],
nl:['Woestijnbandiet','Een woestijndief met een doek voor zijn gezicht. Hij verdwijnt in de zandstorm en sluipt ongezien naar het kasteel.'],
pl:['Pustynny bandyta','Pustynny złodziej z zasłoniętą twarzą. Znika w burzy piaskowej i niezauważony skrada się do zamku.'],
tr:['Çöl haydudu','Yüzünü atkıyla örten bir çöl hırsızı. Kum fırtınasında görünmez olur ve fark edilmeden kaleye sızar.'],
ru:['Пустынный бандит','Пустынный вор с закрытым лицом. В песчаной буре он исчезает и незаметно крадётся к замку.'],
ja:['砂漠の盗賊','顔を布で隠した砂漠の盗賊。砂嵐の中で姿を消し、気づかれずに城へ忍び寄る。'],
ko:['사막 도적','얼굴을 천으로 가린 사막의 도둑. 모래폭풍 속에서 모습을 감추고 몰래 성으로 다가간다.'],
zh:['沙漠强盗','蒙着面的沙漠盗贼。在沙暴中隐身，悄无声息地潜向城堡。']};
for(const lg in I18N){const o=I18N[lg],t=BT[lg]||BT.en;if(!o)continue;o.en=o.en||{};o.ed=o.ed||{};o.en.thief=t[0];o.ed.thief=t[1]}
// múmiapap: a sivatagi pályákon a nekromanta helyett jön (a havas pályákon marad az eredeti nekromanta); szolgákat idéz
ED.mummypriest=Object.assign({},ED.necro,{col:'#c9a64a',dk:'#5a4520'});
EWALK.mummypriest=[118,151,147];ESPR.mummypriest=ld('assets/enemies/mummypriest.webp?b=1796927892',0,'mummypriest');EWI.mummypriest=ld('assets/enemies/mummypriest_w.webp?b=1796927892',1,'mummypriest');
if(!BOOK_TYPES.includes('mummypriest')){const i=BOOK_TYPES.indexOf('necro');BOOK_TYPES.splice(i>=0?i+1:BOOK_TYPES.length,0,'mummypriest')}
if(typeof EBOX!=='undefined'&&EBOX.necro)EBOX.mummypriest=EBOX.necro;
if(typeof COUNTER!=='undefined'&&COUNTER.necro)COUNTER.mummypriest=COUNTER.necro;
for(const lv of LEVELS){if(lv.world!=='desert'||lv.ch2)continue;lv.waves=lv.waves.map(w=>parseWave(w).map(g=>{const a=g.slice();if(a[0]==='necro')a[0]='mummypriest';return a}))}
// múmia: a múmiapap ezt idézi (a nekromanta csontváza helyett); ereje megegyezik a csontvázéval
ED.mummy=Object.assign({},ED.imp,{col:'#d8bf86',dk:'#6a5428'});ED.mummypriest.summonK='mummy';
EWALK.mummy=[147,148,144];ESPR.mummy=ld('assets/enemies/mummy.webp?b=1796927892',0,'mummy');EWI.mummy=ld('assets/enemies/mummy_w.webp?b=1796927892',1,'mummy');
if(!BOOK_TYPES.includes('mummy')){const i=BOOK_TYPES.indexOf('mummypriest');BOOK_TYPES.splice(i>=0?i+1:BOOK_TYPES.length,0,'mummy')}
if(typeof EBOX!=='undefined'&&EBOX.imp)EBOX.mummy=EBOX.imp;
if(typeof COUNTER!=='undefined')COUNTER.mummy=['archer','barracks','cannon'];
const MU={hu:['Múmia','A múmiapap által feltámasztott, bebugyolált szolga. Lassan csoszog előre, kinyújtott karokkal.','Folyamatosan jönnek, amíg a múmiapap él.','Gyenge: egy-két találat leszedi. Előbb a múmiapapot győzd le!'],
en:['Mummy','A bandaged servant raised by the mummy priest. It shuffles forward with its arms stretched out.','They keep coming as long as the mummy priest lives.','Weak: one or two hits take it down. Defeat the mummy priest first!'],
de:['Mumie','Ein bandagierter Diener, vom Mumienpriester erweckt. Er schlurft mit ausgestreckten Armen voran.','Sie kommen immer wieder, solange der Mumienpriester lebt.','Schwach: ein, zwei Treffer genügen. Besiege zuerst den Mumienpriester!'],
es:['Momia','Un sirviente vendado alzado por el sacerdote momia. Avanza arrastrando los pies con los brazos extendidos.','Siguen llegando mientras viva el sacerdote momia.','Débil: uno o dos golpes la derriban. ¡Derrota primero al sacerdote momia!'],
fr:['Momie','Un serviteur bandé relevé par le prêtre momie. Il avance en traînant les pieds, bras tendus.','Elles continuent d’arriver tant que le prêtre momie est en vie.','Faible : un ou deux coups suffisent. Vaincs d’abord le prêtre momie !'],
it:['Mummia','Un servitore bendato risvegliato dal sacerdote mummia. Avanza strascicando i piedi con le braccia tese.','Continuano ad arrivare finché il sacerdote mummia è vivo.','Debole: uno o due colpi la abbattono. Sconfiggi prima il sacerdote mummia!'],
pt:['Múmia','Um servo enfaixado reerguido pelo sacerdote múmia. Avança arrastando os pés, de braços estendidos.','Continuam vindo enquanto o sacerdote múmia viver.','Fraca: um ou dois golpes a derrubam. Derrote primeiro o sacerdote múmia!'],
nl:['Mummie','Een ingezwachtelde dienaar, opgewekt door de mummiepriester. Hij schuifelt met uitgestrekte armen vooruit.','Ze blijven komen zolang de mummiepriester leeft.','Zwak: een of twee treffers zijn genoeg. Versla eerst de mummiepriester!'],
pl:['Mumia','Owinięty bandażami sługa wskrzeszony przez kapłana mumię. Powłóczy nogami z wyciągniętymi rękami.','Pojawiają się, dopóki żyje kapłan mumia.','Słaba: jedno lub dwa trafienia ją powalą. Najpierw pokonaj kapłana mumię!'],
tr:['Mumya','Mumya rahibin dirilttiği, sargılara sarılı bir hizmetkâr. Kollarını uzatarak ayaklarını sürüye sürüye ilerler.','Mumya rahip yaşadıkça gelmeye devam ederler.','Zayıf: bir iki vuruş yeter. Önce mumya rahibi yen!'],
ru:['Мумия','Перебинтованный слуга, поднятый жрецом-мумией. Шаркает вперёд, вытянув руки.','Они приходят снова и снова, пока жив жрец-мумия.','Слабая: хватает одного-двух ударов. Сначала победи жреца-мумию!'],
ja:['ミイラ','ミイラの神官がよみがえらせた包帯だらけの手下。腕を前に伸ばしてよろよろ歩く。','ミイラの神官が生きている限り次々と現れる。','弱い：1〜2発で倒せる。先にミイラの神官を倒そう！'],
ko:['미라','미라 사제가 되살린 붕대 감긴 하수인. 팔을 앞으로 뻗은 채 비틀비틀 다가온다.','미라 사제가 살아 있는 한 계속 나온다.','약하다: 한두 방이면 쓰러진다. 미라 사제를 먼저 처치하자!'],
zh:['木乃伊','被木乃伊祭司复活的缠满绷带的仆从。伸着双臂拖着脚步前进。','只要木乃伊祭司还活着，它们就会源源不断地出现。','很弱：一两下就能击倒。先打败木乃伊祭司！']};
{const E2={hu:'Minél tovább él, annál több múmia jön.',en:'The longer it lives, the more mummies come.',de:'Je länger er lebt, desto mehr Mumien kommen.',es:'Cuanto más vive, más momias llegan.',fr:'Plus il vit longtemps, plus les momies arrivent.',it:'Più a lungo vive, più mummie arrivano.',pt:'Quanto mais tempo vive, mais múmias chegam.',nl:'Hoe langer hij leeft, hoe meer mummies er komen.',pl:'Im dłużej żyje, tym więcej mumii przybywa.',tr:'Ne kadar uzun yaşarsa o kadar çok mumya gelir.',ru:'Чем дольше он живёт, тем больше мумий приходит.',ja:'長く生きるほどミイラが増える。',ko:'오래 살아 있을수록 미라가 더 많이 나온다.',zh:'它活得越久，出现的木乃伊就越多。'};
 for(const lg in I18N){const o=I18N[lg];if(o){o.es=o.es||{};o.es.mummypriest=E2[lg]||E2.en}}}
for(const lg in I18N){const o=I18N[lg],t=MU[lg]||MU.en;if(!o)continue;o.en=o.en||{};o.ed=o.ed||{};o.es=o.es||{};o.ew=o.ew||{};o.en.mummy=t[0];o.ed.mummy=t[1];o.es.mummy=t[2];o.ew.mummy=t[3]}

const MT={hu:['Múmiapap','Ősi pap, akit a sivatag homokja évszázadokig őrzött. Szkarabeuszos botjával pár másodpercenként két múmiát idéz maga mellé.'],
en:['Mummy Priest','An ancient priest preserved for centuries by the desert sand. Every few seconds his scarab staff summons two mummies at his side.'],
de:['Mumienpriester','Ein uralter Priester, jahrhundertelang vom Wüstensand bewahrt. Alle paar Sekunden ruft sein Skarabäusstab zwei Mumien an seine Seite.'],
es:['Sacerdote momia','Un antiguo sacerdote conservado durante siglos por la arena del desierto. Cada pocos segundos su bastón de escarabajo invoca dos momias a su lado.'],
fr:['Prêtre momie','Un prêtre antique conservé pendant des siècles par le sable du désert. Toutes les quelques secondes, son bâton au scarabée invoque deux momies à ses côtés.'],
it:['Sacerdote mummia','Un antico sacerdote conservato per secoli dalla sabbia del deserto. Ogni pochi secondi il suo bastone con lo scarabeo evoca due mummie al suo fianco.'],
pt:['Sacerdote múmia','Um antigo sacerdote preservado por séculos pela areia do deserto. A cada poucos segundos seu cajado de escaravelho invoca duas múmias ao seu lado.'],
nl:['Mummiepriester','Een oeroude priester, eeuwenlang bewaard door het woestijnzand. Om de paar seconden roept zijn scarabeestaf twee mummies aan zijn zijde op.'],
pl:['Kapłan mumia','Starożytny kapłan zachowany przez wieki w piasku pustyni. Co kilka sekund jego laska ze skarabeuszem przyzywa u jego boku dwie mumie.'],
tr:['Mumya rahip','Çöl kumunun yüzyıllarca koruduğu kadim bir rahip. Bok böceği asası birkaç saniyede bir yanına iki mumya çağırır.'],
ru:['Жрец-мумия','Древний жрец, веками хранимый песками пустыни. Каждые несколько секунд его посох со скарабеем призывает рядом двух мумий.'],
ja:['ミイラの神官','砂漠の砂に何百年も守られてきた古代の神官。数秒ごとにスカラベの杖でミイラを2体呼び出す。'],
ko:['미라 사제','수 세기 동안 사막의 모래에 보존된 고대 사제. 몇 초마다 스카라베 지팡이로 미라 둘을 곁에 불러낸다.'],
zh:['木乃伊祭司','被沙漠之沙保存了数百年的古代祭司。他的圣甲虫法杖每隔几秒就在身旁召唤两具木乃伊。']};
for(const lg in I18N){const o=I18N[lg],t=MT[lg]||MT.en;if(!o)continue;o.en=o.en||{};o.ed=o.ed||{};o.en.mummypriest=t[0];o.ed.mummypriest=t[1];o.es=o.es||{};o.ew=o.ew||{};if(o.es.necro)o.es.mummypriest=o.es.necro;if(o.ew.necro)o.ew.mummypriest=o.ew.necro}
// a nyálkából skarabeusz lett (a kis nyálkából kis skarabeusz), a sámánból homoki sámán; képességük marad
if(typeof EWALK!=='undefined'){EWALK.slime=[130,93,89];EWALK.mini=[154,110,106];EWALK.shaman=[133,150,146]}
const ST={hu:[['Skarabeusz','Páncélos óriásbogár arany és kék pajzzsal. Ha legyőzöd, két kisebb bogárra esik szét.'],['Kis skarabeusz','A nagy skarabeuszból kiszabaduló kis bogár. Gyors, de gyenge.'],['Homoki sámán','Tollas turbánt viselő goblin sámán. Homokvarázslattal időnként meggyógyítja a közelében lévő társait. Őt érdemes elsőként leszedni.']],
en:[['Scarab','A giant armored beetle with a gold and blue shell. When defeated, it splits into two smaller beetles.'],['Small Scarab','A little beetle that breaks free from the big scarab. Fast but weak.'],['Desert Shaman','A goblin shaman in a feathered turban. Now and then his sand magic heals nearby allies. Take him down first.']],
de:[['Skarabäus','Ein riesiger gepanzerter Käfer mit gold-blauem Panzer. Besiegt zerfällt er in zwei kleinere Käfer.'],['Kleiner Skarabäus','Ein kleiner Käfer, der aus dem großen Skarabäus schlüpft. Schnell, aber schwach.'],['Wüstenschamane','Ein Goblinschamane mit Federturban. Ab und zu heilt seine Sandmagie Verbündete in der Nähe. Schalte ihn zuerst aus.']],
es:[['Escarabajo','Un escarabajo gigante acorazado de caparazón dorado y azul. Al derrotarlo se divide en dos escarabajos más pequeños.'],['Escarabajo pequeño','Un escarabajo pequeño que se libera del grande. Rápido pero débil.'],['Chamán del desierto','Un chamán goblin con turbante de plumas. De vez en cuando su magia de arena cura a los aliados cercanos. Elimínalo primero.']],
fr:[['Scarabée','Un scarabée géant cuirassé à la carapace or et bleu. Vaincu, il se divise en deux scarabées plus petits.'],['Petit scarabée','Un petit scarabée qui s’échappe du grand. Rapide mais faible.'],['Chaman du désert','Un chaman gobelin au turban à plumes. De temps en temps, sa magie de sable soigne ses alliés proches. Élimine-le en premier.']],
it:[['Scarabeo','Un gigantesco scarabeo corazzato dal guscio oro e blu. Sconfitto, si divide in due scarabei più piccoli.'],['Scarabeo piccolo','Un piccolo scarabeo che si libera da quello grande. Veloce ma debole.'],['Sciamano del deserto','Uno sciamano goblin con un turbante piumato. Ogni tanto la sua magia della sabbia cura gli alleati vicini. Eliminalo per primo.']],
pt:[['Escaravelho','Um besouro gigante blindado com carapaça dourada e azul. Ao ser derrotado, divide-se em dois besouros menores.'],['Escaravelho pequeno','Um besourinho que se solta do escaravelho grande. Rápido, mas fraco.'],['Xamã do deserto','Um xamã goblin com turbante de penas. De vez em quando sua magia de areia cura os aliados próximos. Derrube-o primeiro.']],
nl:[['Scarabee','Een reusachtige gepantserde kever met een goud-blauw schild. Verslagen valt hij uiteen in twee kleinere kevers.'],['Kleine scarabee','Een kleine kever die uit de grote scarabee loskomt. Snel maar zwak.'],['Woestijnsjamaan','Een goblinsjamaan met een verentulband. Af en toe geneest zijn zandmagie bondgenoten in de buurt. Schakel hem als eerste uit.']],
pl:[['Skarabeusz','Olbrzymi opancerzony żuk o złoto-niebieskim pancerzu. Pokonany rozpada się na dwa mniejsze żuki.'],['Mały skarabeusz','Mały żuk, który wydostaje się z dużego skarabeusza. Szybki, ale słaby.'],['Pustynny szaman','Goblin szaman w turbanie z piórami. Co jakiś czas jego piaskowa magia leczy pobliskich sojuszników. Pokonaj go najpierw.']],
tr:[['Bok böceği','Altın-mavi kabuklu, zırhlı dev bir böcek. Yenilince iki küçük böceğe bölünür.'],['Küçük bok böceği','Büyük böcekten kurtulan küçük bir böcek. Hızlı ama zayıf.'],['Çöl şamanı','Tüylü sarıklı bir goblin şaman. Kum büyüsüyle zaman zaman yakındaki müttefiklerini iyileştirir. Önce onu indir.']],
ru:[['Скарабей','Огромный бронированный жук с золото-синим панцирем. После поражения распадается на двух жуков поменьше.'],['Маленький скарабей','Маленький жук, вырвавшийся из большого скарабея. Быстрый, но слабый.'],['Пустынный шаман','Гоблин-шаман в тюрбане с перьями. Время от времени его песчаная магия лечит союзников рядом. Убей его первым.']],
ja:[['スカラベ','金と青の甲羅を持つ巨大な装甲甲虫。倒すと小さな甲虫2匹に分かれる。'],['小さなスカラベ','大きなスカラベから飛び出す小さな甲虫。速いが弱い。'],['砂漠のシャーマン','羽根つきターバンのゴブリンシャーマン。砂の魔法でときどき近くの仲間を回復する。最初に倒そう。']],
ko:[['스카라베','금색과 파란색 껍질을 가진 거대한 장갑 딱정벌레. 쓰러뜨리면 작은 딱정벌레 둘로 나뉜다.'],['작은 스카라베','큰 스카라베에서 빠져나온 작은 딱정벌레. 빠르지만 약하다.'],['사막 주술사','깃털 터번을 쓴 고블린 주술사. 모래 마법으로 가끔 주변 동료를 치유한다. 먼저 처치하자.']],
zh:[['圣甲虫','金蓝甲壳的巨型装甲甲虫。被击败后会分裂成两只小甲虫。'],['小圣甲虫','从大圣甲虫身上挣脱出来的小甲虫。速度快但很弱。'],['沙漠萨满','戴着羽毛头巾的哥布林萨满。他的沙之魔法会不时治疗附近的同伴。先干掉他。']]};
for(const lg in I18N){const o=I18N[lg],t=ST[lg]||ST.en;if(!o)continue;o.en=o.en||{};o.ed=o.ed||{};['slime','mini','shaman'].forEach((k,i)=>{o.en[k]=t[i][0];o.ed[k]=t[i][1]})}
if(typeof COUNTER!=='undefined')COUNTER.jackal=['archer','barracks','lightning'];

// ---- sivatagi változatok: csak a sivatagi pályákon cserélik le az eredetit (erő és képesség ugyanaz)
function variant(base,key,walk,col,txt){ED[key]=Object.assign({},ED[base],col?{col:col[0],dk:col[1]}:{});EWALK[key]=walk;
 ESPR[key]=ld(`assets/enemies/${key}.webp?b=1796927892`,0,key);EWI[key]=ld(`assets/enemies/${key}_w.webp?b=1796927892`,1,key);
 if(!BOOK_TYPES.includes(key)){const i=BOOK_TYPES.indexOf(base);BOOK_TYPES.splice(i>=0?i+1:BOOK_TYPES.length,0,key)}
 if(typeof EBOX!=='undefined'&&EBOX[base])EBOX[key]=EBOX[base];if(typeof COUNTER!=='undefined'&&COUNTER[base])COUNTER[key]=COUNTER[base];
 for(const lv of LEVELS){if(lv.world!=='desert'||lv.ch2)continue;lv.waves=lv.waves.map(w=>parseWave(w).map(g=>{const a=g.slice();if(a[0]===base)a[0]=key;return a}))}
 for(const lg in I18N){const o=I18N[lg],t=txt[lg]||txt.en;if(!o)continue;o.en=o.en||{};o.ed=o.ed||{};o.es=o.es||{};o.ew=o.ew||{};o.en[key]=t[0];o.ed[key]=t[1];if(o.es[base])o.es[key]=o.es[base];if(o.ew[base])o.ew[key]=o.ew[base]}}
variant('goblin','sandgob',[133,135,131],['#9ab83a','#6a4a20'],{
 hu:['Homoki goblin','Turbános sivatagi goblin görbe tőrrel. Nagy csapatokban rohan át a dűnéken.'],
 en:['Desert Goblin','A turbaned desert goblin with a curved dagger. It rushes across the dunes in big packs.'],
 de:['Wüstengoblin','Ein Wüstengoblin mit Turban und Krummdolch. Er stürmt in großen Horden über die Dünen.'],
 es:['Goblin del desierto','Un goblin del desierto con turbante y daga curva. Cruza las dunas en grandes grupos.'],
 fr:['Gobelin du désert','Un gobelin du désert à turban et dague courbe. Il traverse les dunes en grandes bandes.'],
 it:['Goblin del deserto','Un goblin del deserto con turbante e pugnale ricurvo. Attraversa le dune in grandi branchi.'],
 pt:['Goblin do deserto','Um goblin do deserto de turbante e adaga curva. Atravessa as dunas em grandes bandos.'],
 nl:['Woestijngoblin','Een woestijngoblin met tulband en kromme dolk. Hij rent in grote groepen over de duinen.'],
 pl:['Pustynny goblin','Pustynny goblin w turbanie z zakrzywionym sztyletem. Pędzi przez wydmy w dużych gromadach.'],
 tr:['Çöl goblini','Sarıklı, kıvrık hançerli bir çöl goblini. Kum tepelerini büyük sürüler halinde aşar.'],
 ru:['Пустынный гоблин','Пустынный гоблин в тюрбане с кривым кинжалом. Мчится по дюнам большими толпами.'],
 ja:['砂漠のゴブリン','ターバンを巻き、曲がった短剣を持つ砂漠のゴブリン。大群で砂丘を駆け抜ける。'],
 ko:['사막 고블린','터번을 두르고 굽은 단검을 든 사막 고블린. 큰 무리를 지어 모래언덕을 달린다.'],
 zh:['沙漠哥布林','头戴头巾、手持弯刀的沙漠哥布林。成群结队地冲过沙丘。']});
variant('ork','nomadork',[137,153,149],['#6a8a3a','#5a3a1a'],{
 hu:['Nomád ork','Fejkendős sivatagi ork széles szablyával és bőrpáncéllal. Lassú, de nagyon szívós.'],
 en:['Nomad Orc','A desert orc with a head wrap, a wide scimitar and leather armor. Slow but very tough.'],
 de:['Nomadenork','Ein Wüstenork mit Kopftuch, breitem Krummsäbel und Lederrüstung. Langsam, aber sehr zäh.'],
 es:['Orco nómada','Un orco del desierto con pañuelo, cimitarra ancha y armadura de cuero. Lento pero muy resistente.'],
 fr:['Orc nomade','Un orc du désert au foulard, armé d’un large cimeterre et vêtu de cuir. Lent mais très résistant.'],
 it:['Orco nomade','Un orco del deserto con fascia sul capo, ampia scimitarra e armatura di cuoio. Lento ma molto resistente.'],
 pt:['Orc nômade','Um orc do deserto com lenço na cabeça, cimitarra larga e armadura de couro. Lento, mas muito resistente.'],
 nl:['Nomadenork','Een woestijnork met hoofddoek, brede kromzwaard en leren harnas. Traag maar erg taai.'],
 pl:['Ork koczownik','Pustynny ork w chuście, z szerokim bułatem i w skórzanej zbroi. Powolny, ale bardzo wytrzymały.'],
 tr:['Göçebe ork','Başı sarılı, geniş palalı ve deri zırhlı bir çöl orku. Yavaş ama çok dayanıklı.'],
 ru:['Орк-кочевник','Пустынный орк в головном платке, с широким ятаганом и в кожаной броне. Медленный, но очень живучий.'],
 ja:['遊牧のオーク','頭巾を巻き、幅広の曲刀と革鎧を身につけた砂漠のオーク。遅いがとてもタフ。'],
 ko:['유목민 오크','머리 두건을 두르고 넓은 언월도와 가죽 갑옷을 갖춘 사막 오크. 느리지만 매우 질기다.'],
 zh:['游牧兽人','头裹头巾、手持宽弯刀、身穿皮甲的沙漠兽人。行动缓慢但非常耐打。']});
variant('bat','vulture',[106,109,105],['#6a4a2a','#3a2410'],{
 hu:['Keselyű','A sivatag fölött köröző dögevő madár. Átrepül a falak és a katonák fölött.'],
 en:['Vulture','A scavenger bird circling above the desert. It flies over walls and soldiers.'],
 de:['Geier','Ein Aasvogel, der über der Wüste kreist. Er fliegt über Mauern und Soldaten hinweg.'],
 es:['Buitre','Un ave carroñera que vuela en círculos sobre el desierto. Pasa volando sobre muros y soldados.'],
 fr:['Vautour','Un charognard qui tournoie au-dessus du désert. Il survole murs et soldats.'],
 it:['Avvoltoio','Un uccello spazzino che volteggia sopra il deserto. Sorvola mura e soldati.'],
 pt:['Abutre','Uma ave carniceira que circula sobre o deserto. Voa por cima de muros e soldados.'],
 nl:['Gier','Een aaseter die boven de woestijn rondcirkelt. Hij vliegt over muren en soldaten heen.'],
 pl:['Sęp','Padlinożerny ptak krążący nad pustynią. Przelatuje nad murami i żołnierzami.'],
 tr:['Akbaba','Çölün üzerinde daireler çizen leşçil bir kuş. Duvarların ve askerlerin üzerinden uçar.'],
 ru:['Стервятник','Падальщик, кружащий над пустыней. Пролетает над стенами и солдатами.'],
 ja:['ハゲワシ','砂漠の上を旋回する腐肉食の鳥。壁や兵士の上を飛び越えていく。'],
 ko:['독수리','사막 위를 맴도는 청소부 새. 성벽과 병사 위를 날아 넘는다.'],
 zh:['秃鹫','在沙漠上空盘旋的食腐鸟，会从城墙和士兵头顶飞过。']});
ED.vulture.sz=.27;
variant('troll','sandtroll',[135,142,138],['#c9a05a','#6a4a20'],{
 hu:['Homoktroll','Homokkőbőrű óriás troll, buzogánya egy ledöntött oszlop. Lassú, de rengeteget bír.'],
 en:['Sand Troll','A giant troll with sandstone skin, wielding a toppled pillar as a club. Slow, but it can take a huge beating.'],
 de:['Sandtroll','Ein riesiger Troll mit Sandsteinhaut, der eine umgestürzte Säule als Keule schwingt. Langsam, aber enorm zäh.'],
 es:['Trol de arena','Un trol gigante de piel de arenisca que usa una columna derribada como maza. Lento, pero aguanta muchísimo.'],
 fr:['Troll des sables','Un troll géant à la peau de grès, armé d’une colonne renversée en guise de massue. Lent, mais il encaisse énormément.'],
 it:['Troll delle sabbie','Un troll gigante dalla pelle d’arenaria che usa una colonna abbattuta come mazza. Lento, ma resistentissimo.'],
 pt:['Troll da areia','Um troll gigante de pele de arenito que usa uma coluna derrubada como clava. Lento, mas aguenta muito.'],
 nl:['Zandtrol','Een reusachtige trol met zandsteenhuid die een omgevallen zuil als knots gebruikt. Traag, maar enorm taai.'],
 pl:['Piaskowy troll','Olbrzymi troll o skórze z piaskowca, który jako maczugi używa przewróconej kolumny. Powolny, ale bardzo wytrzymały.'],
 tr:['Kum trolü','Kumtaşı derili, devrilmiş bir sütunu sopa gibi kullanan dev bir trol. Yavaş ama çok dayanıklı.'],
 ru:['Песчаный тролль','Огромный тролль с кожей из песчаника, вместо дубины у него поваленная колонна. Медленный, но очень живучий.'],
 ja:['砂のトロール','砂岩の肌を持ち、倒れた柱を棍棒にする巨大なトロール。遅いがとてもしぶとい。'],
 ko:['모래 트롤','사암 피부를 지닌 거대한 트롤로, 쓰러진 기둥을 몽둥이로 쓴다. 느리지만 엄청나게 버틴다.'],
 zh:['沙岩巨魔','砂岩皮肤的巨型巨魔，挥舞着一根倒塌的石柱当作大棒。行动缓慢，但极其耐打。']});
variant('knight','guardian',[128,148,144],['#c9a24a','#6a4a1a'],{
 hu:['Sivatagi testőr','Aranyozott pikkelypáncélos elitharcos napos pajzzsal és görbe karddal. Páncélja jól véd a nyilak ellen.'],
 en:['Desert Guardian','An elite warrior in gilded scale armor with a sun shield and a curved sword. His armor guards well against arrows.'],
 de:['Wüstenwächter','Ein Elitekrieger in vergoldeter Schuppenrüstung mit Sonnenschild und Krummschwert. Seine Rüstung schützt gut vor Pfeilen.'],
 es:['Guardián del desierto','Un guerrero de élite con armadura de escamas dorada, escudo solar y espada curva. Su armadura lo protege bien de las flechas.'],
 fr:['Gardien du désert','Un guerrier d’élite en armure d’écailles dorée, avec un bouclier solaire et une épée courbe. Son armure le protège bien des flèches.'],
 it:['Guardiano del deserto','Un guerriero d’élite in armatura a scaglie dorata, con scudo solare e spada ricurva. L’armatura lo protegge bene dalle frecce.'],
 pt:['Guardião do deserto','Um guerreiro de elite com armadura de escamas dourada, escudo solar e espada curva. Sua armadura o protege bem das flechas.'],
 nl:['Woestijnwachter','Een elitestrijder in vergulde schubbenwapenrusting met zonneschild en kromzwaard. Zijn harnas beschermt goed tegen pijlen.'],
 pl:['Pustynny strażnik','Elitarny wojownik w złoconej zbroi łuskowej, ze słonecznym tarczą i zakrzywionym mieczem. Zbroja dobrze chroni go przed strzałami.'],
 tr:['Çöl muhafızı','Yaldızlı pullu zırhlı, güneş kalkanlı ve kıvrık kılıçlı seçkin bir savaşçı. Zırhı onu oklara karşı iyi korur.'],
 ru:['Пустынный страж','Элитный воин в позолоченной чешуйчатой броне, с солнечным щитом и кривым мечом. Броня хорошо защищает его от стрел.'],
 ja:['砂漠の守護兵','金色の鱗鎧に太陽の盾と曲刀を持つ精鋭戦士。鎧が矢をよく防ぐ。'],
 ko:['사막 수호병','금빛 비늘 갑옷에 태양 방패와 곡도를 든 정예 전사. 갑옷이 화살을 잘 막아 낸다.'],
 zh:['沙漠守卫','身穿镀金鳞甲、手持太阳盾和弯刀的精锐战士。他的盔甲能很好地抵挡箭矢。']});
})();
