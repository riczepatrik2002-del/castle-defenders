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
// ---- verziószám és rejtett mérő: a Beállításokban a „Grafika” címre 5-ször koppintva jelenik meg ----
G.ver='12-22e';let mon=null,taps=0,tapT=0;const MS={u:0,d:0,h:0,n:0,w:0,s:0};
document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('#s-gfx-h')))return;const n=performance.now();taps=n-tapT<900?taps+1:1;tapT=n;if(taps>=5){taps=0;meter()}});
function meter(){if(mon){mon.hidden=!mon.hidden;return}
 mon=document.createElement('pre');mon.id='gfxmon';mon.style.cssText='position:fixed;left:4px;top:92px;z-index:400;margin:0;padding:6px 8px;background:#000c;color:#9f9;font:700 12px/1.35 monospace;pointer-events:none;border-radius:6px;white-space:pre-wrap;max-width:62vw';document.body.appendChild(mon);const tb=document.createElement('button');tb.textContent='TESZT';tb.style.cssText='position:fixed;left:4px;top:58px;z-index:401;width:auto;min-height:0;padding:7px 14px;font-size:13px';tb.onclick=()=>{tb.remove();window.PTEST&&PTEST()};document.body.appendChild(tb);
 const wrap=(f,k)=>function(){const t=performance.now();try{return f.apply(this,arguments)}finally{MS[k]+=performance.now()-t}};
 update=wrap(update,'u');draw=wrap(draw,'d');refresh=wrap(refresh,'h');
 let gpu='?';try{const g=document.createElement('canvas').getContext('webgl'),x=g.getExtension('WEBGL_debug_renderer_info');gpu=g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER);const l=g.getExtension('WEBGL_lose_context');l&&l.loseContext()}catch(e){}
 const ua=(navigator.userAgent.match(/\(([^)]*)\)/)||[])[1]||'',cr=(navigator.userAgent.match(/Chrome\/(\d+)|Version\/([\d.]+)/)||[])[0]||'';
 let l=performance.now(),t0=l;const f=t=>{const d=t-l;l=t;MS.n++;MS.s+=d;if(d>MS.w)MS.w=d;
  if(t-t0>=2000){const n=MS.n,r=x=>(x/n).toFixed(1);mon.textContent=`v${G.ver}  ${Math.round(1000*n/MS.s)} fps  max ${Math.round(MS.w)} ms\nlogic ${r(MS.u)}  draw ${r(MS.d)}  hud ${r(MS.h)} ms\n${G.mode()}/${G.lv()}  x${DPR}  ${cv.width}x${cv.height}  scr ${Math.round(1000/(base||16.7))}Hz\nlevel ${typeof CUR!=='undefined'?CUR+1:'-'}  speed ${S?S.speed:'-'}  mobs ${S?S.enemies.length:0}  fx ${S?S.fx.length+S.parts.length:0}\n${gpu}\n${ua} ${cr}\ncores ${navigator.hardwareConcurrency||'?'}  ram ${navigator.deviceMemory||'?'}`;for(const k in MS)MS[k]=0;t0=t}
  requestAnimationFrame(f)};requestAnimationFrame(f)}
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
