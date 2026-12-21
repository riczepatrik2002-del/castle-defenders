// Várvédők – III. fejezet: a bossok csarnoka (88. pálya, id: void-8)
// A korábbi hat fejezetboss árnyékváltozata jön sorban (3., 6., 9., 12., 15., 17. hullám): Entpásztor, Skorpiókirálynő,
// Malgor Jégsárkánya, Ősi Hidra, Kristálypók-királynő, Lávasárkány. Ugyanazok a szörnyek (a képességeik is), de e.shade=1:
// lilára színezve, lila aurával, „ÁRNYÉK-FŐBOSS” felirattal, és az életerejük a 88. pályához igazítva (egyenként kevesebb, mint Szirkáé).
// Első győzelemkor kártya + trófea (achieve.js: 'hall', SAVE.stat.hall).
(function(){
const ID='void-8',HALL=()=>typeof LV!=='undefined'&&LV&&LV.id===ID;
// boss → életerő-szorzó (célérték: 3000 → 7200 alap-életerő, a pálya szorzója előtt)
const SH={entlord:3000/1450,scorpqueen:3800/1900,frostwyrm:4600/3600,hydra:5400/2300,spiderqueen:6200/8000,lavadragon:7200/8000};
{const L=LEVELS.find(l=>l.id===ID);if(L){const at=[2,5,8,11,14,16],ks=Object.keys(SH);
 L.waves=L.waves.map(w=>Array.isArray(w)?w.map(g=>[...g]):parseWave(w));
 at.forEach((wi,i)=>{if(L.waves[wi])L.waves[wi].push([ks[i],1,0,0])})}}
const TX={hu:['ÁRNYÉK-FŐBOSS','Bossok csarnoka','Az árnyékok csarnoka legyőzve!','Mind a hat régi főellenség árnyéka elbukott. Új trófea vár a Trófeateremben.'],
 en:['SHADOW BOSS','Hall of Bosses','The Hall of Shadows is conquered!','The shadows of all six old bosses have fallen. A new trophy awaits in the Trophy Hall.'],
 de:['SCHATTEN-BOSS','Halle der Bosse','Die Halle der Schatten ist bezwungen!','Die Schatten aller sechs alten Bosse sind gefallen. In der Trophäenhalle wartet eine neue Trophäe.'],
 es:['JEFE SOMBRA','Sala de los jefes','¡La Sala de las sombras ha caído!','Han caído las sombras de los seis antiguos jefes. Un nuevo trofeo te espera en la Sala de trofeos.'],
 fr:['BOSS D’OMBRE','Salle des boss','La Salle des ombres est vaincue !','Les ombres des six anciens boss sont tombées. Un nouveau trophée t’attend dans la Salle des trophées.'],
 it:['BOSS OMBRA','Sala dei boss','La Sala delle ombre è conquistata!','Le ombre dei sei vecchi boss sono cadute. Un nuovo trofeo ti aspetta nella Sala dei trofei.'],
 pt:['CHEFE SOMBRIO','Salão dos chefes','O Salão das sombras foi vencido!','As sombras dos seis antigos chefes caíram. Um novo troféu espera por você no Salão de troféus.'],
 nl:['SCHADUWBAAS','Hal der bazen','De Hal der schaduwen is veroverd!','De schaduwen van alle zes oude bazen zijn gevallen. In de Trofeeënhal wacht een nieuwe trofee.'],
 pl:['BOSS CIENIA','Sala bossów','Sala cieni pokonana!','Cienie wszystkich sześciu dawnych bossów upadły. W Sali trofeów czeka nowe trofeum.'],
 tr:['GÖLGE BOSS','Bosslar Salonu','Gölgeler Salonu fethedildi!','Altı eski bossun gölgeleri düştü. Kupa Salonu’nda yeni bir kupa seni bekliyor.'],
 ru:['ТЕНЕВОЙ БОСС','Зал боссов','Зал теней покорён!','Тени всех шести старых боссов пали. В Зале трофеев тебя ждёт новый трофей.'],
 ja:['影のボス','ボスの間','影の間を制覇！','かつての6体のボスの影はすべて倒れた。トロフィーの間で新しいトロフィーが待っている。'],
 ko:['그림자 보스','보스의 전당','그림자의 전당 정복!','옛 보스 여섯의 그림자가 모두 쓰러졌다. 트로피 전당에서 새 트로피가 기다린다.'],
 zh:['暗影首领','首领大厅','暗影大厅已被征服！','六位昔日首领的暗影全部倒下。奖杯大厅里有新的奖杯在等你。']};
const tx=()=>TX[lang]||TX.en;
const _sp=spawn;spawn=function(k){const r=_sp.apply(this,arguments);
 if(HALL()&&SH[k]&&S){const e=S.enemies[S.enemies.length-1];if(e&&e.k===k&&!e.shade){e.shade=1;e.hp=e.max=Math.round(e.max*SH[k]);
  const b=[...document.querySelectorAll('.lordban')].pop();if(b){const s=b.querySelector('small');if(s)s.textContent=tx()[0]}
  for(let i=0;i<26;i++)puff(e.x,e.y-.3,i%2?'#8a3ad0':'#1a0828',1,2.4,.09,.8,-.4);S.fx.push({ring:1,col:'#b060ff',x:e.x,y:e.y,r:1.5,t:0,life:.6})}}
 return r};
// árnyék-kinézet: lila aura + lilára színezett test (ahol a böngésző tud canvas-szűrőt)
// árnyékaura: assets/fx/shadeaura.webp (8 kocka × 272, átlátszó webp, ismétlődik); ha nem töltött be, egyszerű lila fény
const AU=new Image();AU.src='assets/fx/shadeaura.webp?b=1797873569';
const _de=drawEnemy;drawEnemy=function(e,g){if(!e||!e.shade||(g&&g!==cx))return _de.apply(this,arguments);const c=cx,X=e.x*T,Y=e.y*T,R=T*1.1,now=performance.now();
 if(AU.complete&&AU.naturalWidth){const cw=AU.naturalWidth/8,ch=AU.naturalHeight,w=T*3*Math.max(.8,Math.min(1.3,(ED[e.k].sz||.7)/.7)),h=w*ch/cw,k=Math.floor(now/110+e.x*7)%8;c.drawImage(AU,k*cw,0,cw,ch,X-w/2,Y-h*.667,w,h)}
 else{const gr=c.createRadialGradient(X,Y-T*.3,0,X,Y-T*.3,R);gr.addColorStop(0,'rgba(150,60,230,.5)');gr.addColorStop(1,'rgba(150,60,230,0)');c.fillStyle=gr;c.beginPath();c.arc(X,Y-T*.3,R,0,7);c.fill();}
 c.save();try{c.filter='grayscale(.4) brightness(.78) sepia(1) hue-rotate(225deg) saturate(2.1)'}catch(x){}const r=_de.apply(this,arguments);c.restore();
 if(Math.random()<.12)puff(e.x+(Math.random()-.5)*.6,e.y-.4,Math.random()<.5?'#b060ff':'#2a0a40',1,.6,.06,.8,-.7);return r};
// első győzelem: kártya + trófea
const _en=end;end=function(win){const was=S&&S.over;const r=_en.apply(this,arguments);
 try{if(win&&!was&&HALL()){SAVE.stat=SAVE.stat||{};const first=!SAVE.stat.hall;SAVE.stat.hall=1;persist();
  if(first){const t=tx();setTimeout(()=>showCard({icon:'<span style="font-size:56px;line-height:1">🏆</span>',col:'#7a3fc0',kicker:t[1],title:t[2],text:t[3]}),600)}}}catch(x){}
 return r};
})();
