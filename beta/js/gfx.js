// Várvédők – grafikai fokozatok: automatikus / magas / közepes / alacsony.
// Készülékenként tároljuk (nem a mentésben), mert a mentés másik telefonra is átmehet.
(function(){
const KEY='vv-gfx',CAPS=[1.5,2,3],WEEK=7*864e5;
let D={m:'auto'};try{D=Object.assign(D,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
// az automatikus mód közepesen indul (12-21: a magas fokozat gyengébb telefonon akadt), nagyon gyenge készüléken alacsonyan
const hint=()=>navigator.deviceMemory&&navigator.deviceMemory<=4?0:1;
// az automatikusan levett fokozat egy hétig él, utána újra próbálkozunk
let al=D.al>=0&&D.al<=1&&Date.now()-(D.at||0)<WEEK?D.al:hint();
const M={low:0,mid:1,high:2};
const G=window.GFX={
 mode:()=>D.m in M?D.m:'auto',
 lv:()=>D.m in M?M[D.m]:al,
 // alacsony fokozaton, ha még így is lassú, a vászon felbontása egy lépéssel lejjebb megy (Mali-G52: a kép ideje a képpontok számával arányos)
 dpr:()=>G.lv()===0&&D.c&&Date.now()-(D.ct||0)<WEEK?1.2:CAPS[G.lv()],
 set(m){D.m=m;delete D.c;if(m==='auto'){al=hint();delete D.al}store();win=[];bad=0;skip=1500;apply()},
 T:{hu:['Grafika','Auto','Magas','Közepes','Alacsony','Ha akadozik a játék, válaszd az Alacsonyt.'],en:['Graphics','Auto','High','Medium','Low','If the game stutters, choose Low.'],de:['Grafik','Auto','Hoch','Mittel','Niedrig','Wenn das Spiel ruckelt, wähle Niedrig.'],es:['Gráficos','Auto','Alto','Medio','Bajo','Si el juego va a tirones, elige Bajo.'],fr:['Graphismes','Auto','Élevé','Moyen','Bas','Si le jeu saccade, choisis Bas.'],it:['Grafica','Auto','Alta','Media','Bassa','Se il gioco va a scatti, scegli Bassa.'],pt:['Gráficos','Auto','Alto','Médio','Baixo','Se o jogo travar, escolha Baixo.'],nl:['Beeldkwaliteit','Auto','Hoog','Middel','Laag','Hapert het spel? Kies Laag.'],pl:['Grafika','Auto','Wysoka','Średnia','Niska','Jeśli gra się zacina, wybierz Niską.'],tr:['Grafik','Oto','Yüksek','Orta','Düşük','Oyun takılıyorsa Düşük seç.'],ru:['Графика','Авто','Высокая','Средняя','Низкая','Если игра тормозит, выбери «Низкая».'],ja:['画質','自動','高','中','低','動作が重いときは「低」を選んでください。'],ko:['그래픽','자동','높음','중간','낮음','게임이 끊기면 낮음을 선택하세요.'],zh:['画质','自动','高','中','低','如果游戏卡顿，请选择“低”。']},
 tick};
// ---- verziószám és rejtett mérő: a Beállításokban a „Grafika” címre 5-ször koppintva jelenik meg ----
G.ver='12-22g';let mon=null,taps=0,tapT=0;const MS={u:0,d:0,h:0,n:0,w:0,s:0};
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
const g0=()=>document.documentElement.classList.toggle('g0',G.lv()===0);g0();
function apply(){g0();try{if(typeof fit==='function'&&typeof LV!=='undefined'&&LV&&screen==='game')fit()}catch(e){}}
// ---- mérés: csak futó csatában; két egymást követő lassú ablak után lépünk vissza egy fokozatot ----
let last=0,win=[],sum=0,bad=0,skip=1500,base=0,mw=[];
const med=a=>{const s=[...a].sort((x,y)=>x-y);return s[s.length>>1]};
function tick(now){const d=now-last;last=now;const low=G.lv()===0;if((D.m in M&&!low)||(low&&G.dpr()<1.5)||d<=0||d>400||document.hidden)return;
 if(screen!=='game'){win=[];sum=0;skip=1500;mw.push(d);if(mw.length>=60){const m=med(mw);mw=[];if(!base||m<base)base=m}return} // a képernyő saját üteme (pl. 30 kép/mp energiatakarékos módban)
 if(!S||!S.running||S.paused||S.over)return;
 if(skip>0){skip-=d;return}
 win.push(d);sum+=d;if(sum<2500)return;
 const avg=sum/win.length,steady30=!base&&win.filter(x=>x>30&&x<37).length>win.length*.85,lim=Math.max(24,base*1.45);
 win=[];sum=0;bad=avg>lim&&!steady30?bad+1:0;
 if(bad>=2){bad=0;skip=1500;if(low){D.c=1;D.ct=Date.now()}else{al--;D.al=al;D.at=Date.now()}store();apply();g0()}}
})();
// Fehér (találat) és kék (fagyás) változat: csak az első használatkor készül el, és pályaváltáskor felszabadul
const TINTED=new Set();
// egyszínű másolat fele méretben (_k): felvillanásnál nem látszik, a memóriának viszont negyede; a drawImage lent átszámolja a forráshelyet
function tintCopy(im,col){const v=document.createElement('canvas'),w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=h>90?.5:1;v.width=Math.max(1,Math.round(w*k));v.height=Math.max(1,Math.round(h*k));const x=v.getContext('2d');x.drawImage(im,0,0,v.width,v.height);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,v.width,v.height);v._k=[v.width/w,v.height/h,w,h];return v}
function TINT(im){const c={};const mk=col=>{TINTED.add(c);return tintCopy(im,col)};
 Object.defineProperty(im,'white',{configurable:true,get:()=>c.w||(c.w=mk('#fff'))});Object.defineProperty(im,'ice',{configurable:true,get:()=>c.i||(c.i=mk('#8fdcff'))})}
// ---- képernyőméretű másolatok ----
// 12-22, Honor (Mali-G52, 4 GB), CrazyGames app: a nagy képsorok minden képkockában újra kicsomagolódtak és feltöltődtek (6 fps); kicsi, kész másolatokból 38+.
// A csatavászonra minden <img> egyszer lemásolódik akkorára, amekkorában látszik, és onnantól csak a másolat rajzolódik.
const SMALL=window.SMALL={off:0,m:new Map(),px:0,
 clear(){for(const r of this.m.values())if(r.c.close)r.c.close();else r.c.width=r.c.height=0;this.m.clear();this.px=0},
 make(im,k){const w=im.naturalWidth,h=im.naturalHeight,n=im.n>1?im.n:1;k=Math.min(1,k);let cw=Math.min(w,Math.ceil(w*k/n)*n),ch=Math.min(h,Math.ceil(h*k));const o=this.m.get(im);if(o){this.px-=o.c.width*o.c.height;if(o.c.close)o.c.close();else o.c.width=o.c.height=0;this.m.delete(im)}
  if(this.px+cw*ch>14e6)this.clear();let c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d');x.imageSmoothingQuality='high';D0.call(x,im,0,0,cw,ch);
  const r={c,k,fx:cw/w,fy:ch/h};this.m.set(im,r);this.px+=cw*ch;return r},
 // előre, a pálya betöltésekor: becsült mérettel (ha csatában nagyobb kell, egyszer újrakészül)
 warm(im){if(this.off||!im.naturalWidth||this.m.has(im))return;this.make(im,im._mk||Math.max(.3,.5*T*DPR/60))}};
const D0=CanvasRenderingContext2D.prototype.drawImage;
CanvasRenderingContext2D.prototype.drawImage=function(im,a,b,c,d,e,f,g,h){const n=arguments.length,t=im._k;
 if(t){if(n===9)return D0.call(this,im,a*t[0],b*t[1],c*t[0],d*t[1],e,f,g,h);if(n===3)return D0.call(this,im,a,b,t[2],t[3]);return D0.call(this,im,a,b,c,d)}
 if(this!==cx||SMALL.off||!(im instanceof HTMLImageElement)||!im.naturalWidth)return D0.apply(this,arguments);
 const w=im.naturalWidth,H=im.naturalHeight,q=n===9?Math.max(g/c,h/d):n===5?Math.max(c/w,d/H):1,need=q*DPR*(typeof ZM!=='undefined'?ZM.z:1);let r=SMALL.m.get(im);
 if(!r||(r.k<1&&need>r.k*1.2)){const M=this.getTransform(),k=Math.max(need,q*Math.max(Math.hypot(M.a,M.b),Math.hypot(M.c,M.d)));im._mk=Math.min(1,Math.max(im._mk||0,r?k*1.5:k*1.08));r=SMALL.make(im,im._mk)}
 if(n===9)return D0.call(this,r.c,a*r.fx,b*r.fy,c*r.fx,d*r.fy,e,f,g,h);if(n===3)return D0.call(this,r.c,a,b,w,H);return D0.call(this,r.c,a,b,c,d)};
function tintFree(){for(const c of TINTED)for(const k in c){c[k].width=c[k].height=0;delete c[k]}TINTED.clear();SMALL.clear()}
