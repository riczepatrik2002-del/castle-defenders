// Várvédők – grafikai fokozatok: automatikus / magas / közepes / alacsony.
// Készülékenként tároljuk (nem a mentésben), mert a mentés másik telefonra is átmehet.
(function(){
const KEY='vv-gfx',CAPS=[1.5,2,3],WEEK=7*864e5;
let D={m:'auto'};try{D=Object.assign(D,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
// az automatikus mód közepesen indul (12-21: a magas fokozat gyengébb telefonon akadt), nagyon gyenge készüléken alacsonyan
const hint=()=>navigator.deviceMemory&&navigator.deviceMemory<=2?0:1;
// az automatikusan levett fokozat egy hétig él, utána újra próbálkozunk
let al=D.al>=0&&D.al<=1&&Date.now()-(D.at||0)<WEEK?D.al:hint();
const M={low:0,mid:1,high:2};
const G=window.GFX={
 mode:()=>D.m in M?D.m:'auto',
 lv:()=>D.m in M?M[D.m]:al,
 dpr:()=>CAPS[G.lv()],
 set(m){D.m=m;if(m==='auto'){al=hint();delete D.al}store();win=[];bad=0;skip=1500;apply()},
 T:{hu:['Grafika','Auto','Magas','Közepes','Alacsony','Ha akadozik a játék, válaszd az Alacsonyt.'],en:['Graphics','Auto','High','Medium','Low','If the game stutters, choose Low.'],de:['Grafik','Auto','Hoch','Mittel','Niedrig','Wenn das Spiel ruckelt, wähle Niedrig.'],es:['Gráficos','Auto','Alto','Medio','Bajo','Si el juego va a tirones, elige Bajo.'],fr:['Graphismes','Auto','Élevé','Moyen','Bas','Si le jeu saccade, choisis Bas.'],it:['Grafica','Auto','Alta','Media','Bassa','Se il gioco va a scatti, scegli Bassa.'],pt:['Gráficos','Auto','Alto','Médio','Baixo','Se o jogo travar, escolha Baixo.'],nl:['Beeldkwaliteit','Auto','Hoog','Middel','Laag','Hapert het spel? Kies Laag.'],pl:['Grafika','Auto','Wysoka','Średnia','Niska','Jeśli gra się zacina, wybierz Niską.'],tr:['Grafik','Oto','Yüksek','Orta','Düşük','Oyun takılıyorsa Düşük seç.'],ru:['Графика','Авто','Высокая','Средняя','Низкая','Если игра тормозит, выбери «Низкая».'],ja:['画質','自動','高','中','低','動作が重いときは「低」を選んでください。'],ko:['그래픽','자동','높음','중간','낮음','게임이 끊기면 낮음을 선택하세요.'],zh:['画质','自动','高','中','低','如果游戏卡顿，请选择“低”。']},
 tick};
function apply(){try{if(typeof fit==='function'&&typeof LV!=='undefined'&&LV&&screen==='game')fit()}catch(e){}}
// ---- mérés: csak futó csatában; két egymást követő lassú ablak után lépünk vissza egy fokozatot ----
let last=0,win=[],sum=0,bad=0,skip=1500,base=0,mw=[];
const med=a=>{const s=[...a].sort((x,y)=>x-y);return s[s.length>>1]};
function tick(now){const d=now-last;last=now;if(D.m in M||d<=0||d>400||document.hidden)return;
 if(screen!=='game'){win=[];sum=0;skip=1500;mw.push(d);if(mw.length>=60){const m=med(mw);mw=[];if(!base||m<base)base=m}return} // a képernyő saját üteme (pl. 30 kép/mp energiatakarékos módban)
 if(!S||!S.running||S.paused||S.over||al===0)return;
 if(skip>0){skip-=d;return}
 win.push(d);sum+=d;if(sum<2500)return;
 const avg=sum/win.length,steady30=!base&&win.filter(x=>x>30&&x<37).length>win.length*.85,lim=Math.max(24,base*1.45);
 win=[];sum=0;bad=avg>lim&&!steady30?bad+1:0;
 if(bad>=2){bad=0;skip=1500;al--;D.al=al;D.at=Date.now();store();apply()}}
})();
// Fehér (találat) és kék (fagyás) változat: csak az első használatkor készül el, és pályaváltáskor felszabadul
const TINTED=new Set();
function TINT(im){const c={};const mk=col=>{const v=document.createElement('canvas');v.width=im.width;v.height=im.height;const x=v.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,v.width,v.height);TINTED.add(c);return v};
 Object.defineProperty(im,'white',{configurable:true,get:()=>c.w||(c.w=mk('#fff'))});Object.defineProperty(im,'ice',{configurable:true,get:()=>c.i||(c.i=mk('#8fdcff'))})}
function tintFree(){for(const c of TINTED)for(const k in c){c[k].width=c[k].height=0;delete c[k]}TINTED.clear()}
