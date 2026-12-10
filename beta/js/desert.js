// Várvédők – sivatagi szörnyek az I. fejezet sivatagi pályáin (11–20.) (12-10)
// Sakál: a sivatagban a farkasok kb. fele sakál (gyorsabb, kicsit gyengébb). A többi sivatagi változat később ide kerül.
(function(){
const MK=['jackal'];
Object.assign(ED,{jackal:{hp:16,sp:2.4,rw:4,sz:.25,col:'#d9a04a',dk:'#6a4520',dmg:1,atk:3}});
const WK={jackal:[160,118,114]};
function ld(src,walk,k){const im=new Image();im.onload=()=>{const mk=c=>{const v=document.createElement('canvas');v.width=im.width;v.height=im.height;const x=v.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.width,v.height);return v};im.white=mk('#fff');im.ice=mk('#8fdcff');
  if(walk)im.n=Math.max(1,Math.round(im.width/EWALK[k][0]));else{im.hf=.9;try{const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.drawImage(im,0,0,48,48);const d=g.getImageData(0,0,48,48).data;let top=48,l=48,r=0;for(let i=0;i<48*48;i++)if(d[i*4+3]>60){const y=Math.floor(i/48),x=i%48;if(y<top)top=y;if(x<l)l=x;if(x>r)r=x}im.hf=(48-top)/48;im.wf=(r-l+1)/48}catch(e){}}im.ok=1};lazyE(im,src,k);return im}
for(const k in WK){EWALK[k]=WK[k];ESPR[k]=ld(`assets/enemies/${k}.webp?b=1796879447`,0,k);EWI[k]=ld(`assets/enemies/${k}_w.webp?b=1796879447`,1,k);if(!BOOK_TYPES.includes(k)){const i=BOOK_TYPES.indexOf('wolf');BOOK_TYPES.splice(i>=0?i+1:BOOK_TYPES.length,0,k)}}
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
if(typeof COUNTER!=='undefined')COUNTER.jackal=['archer','barracks','lightning'];
})();
