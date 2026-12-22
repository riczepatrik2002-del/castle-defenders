// Rejtett teljesítményteszt: állandó csatában sorban kikapcsol egy-egy rajzolási részt, és mindegyiknél megméri a képkockaszámot.
// Indítás: ?teszt a cím végén, vagy a mérőn (Beállítások → „Grafika” 5×) a TESZT gomb. A mentéshez nem nyúl; a végén újratölt.
(function(){
const SEC=/[?&]gyors/.test(location.search)?.6:3.5;let on=false;
window.PTEST=async function(){if(on)return;on=true;persist=function(){};
 const wait=ms=>new Promise(r=>setTimeout(r,ms)),out=[],pan=document.createElement('pre');pan.id='ptest';
 pan.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:999;margin:0;padding:8px 10px;background:#000d;color:#9f9;font:700 13px/1.4 monospace;white-space:pre-wrap';document.body.appendChild(pan);
 const m0=document.getElementById('gfxmon');if(m0)m0.hidden=true;
 for(const k in ED)SAVE.seen[k]=1;for(const t in TD)SAVE.seen['tower-'+t]=1;for(const k of['spell-meteor','spell-freeze','spell-boost','hero','tut','qs'])SAVE.seen[k]=1;for(let q=1;q<=25;q++)SAVE.seen['cx'+q]=1;SAVE.tut=99;SAVE.settings={...SAVE.settings,sound:false,music:false};
 for(let i=0;i<6;i++)levelSave(LEVELS[i].id).cleared=true;
 const mode=GFX.mode();GFX.set('low');startGame(3);await wait(1200);
 const keep=setInterval(()=>{document.querySelectorAll('#bk').forEach(x=>x.hidden=true);if(!S)return;S.paused=S.userPause=false;S.lives=S.maxLives=999;S.over=false;S.running=true;S.autoT=0;
  if(S.enemies.length+S.q.length<14)S.q.push({k:['goblin','ork','wolf','goblin'][S.enemies.length%4],p:S.enemies.length%2,t:.3});
  for(const e of S.enemies){e.hp=e.max=1e7;if(e.d>e.r.TOTAL*.8)e.d=e.r.TOTAL*.12}},150);
 const av=['archer','mage','cannon','mage','archer','barracks'];SPOTS.slice(0,14).forEach((s,i)=>{const t={k:av[i%6],x:s.x,y:s.y,l:1,br:0,cd:0,a:0,spent:50,mode:'first'};if(t.k==='barracks')setupBarracks(t);S.towers.push(t)});S.wave=6;
 const P=CanvasRenderingContext2D.prototype,nop=()=>{},kill=(...n)=>{for(const k of n)cx[k]=nop;return()=>{for(const k of n)delete cx[k]}};
 const D0=P.drawImage,small=new Map();
 const swap=(attr)=>{const o=cv,n=document.createElement('canvas');n.id='cv';n.className=o.className;n.style.cssText=o.style.cssText;o.replaceWith(n);cv=n;cx=n.getContext('2d',attr);fit();return()=>{n.replaceWith(o);cv=o;cx=o.getContext('2d');fit()}};
 const V=[
 ['1 alap',()=>nop],
 ['2 nincs rajz',()=>{const d=draw;draw=nop;return()=>{draw=d}}],
 ['3 nincs kep',()=>kill('drawImage')],
 ['4 csak hatter',()=>{cx.drawImage=function(im){if(im===bg)return D0.apply(this,arguments)};const r=kill('fill','stroke','fillRect','fillText','strokeText');return()=>{r();delete cx.drawImage}}],
 ['5 nincs alakzat',()=>kill('fill','stroke','fillRect','strokeRect')],
 ['6 nincs szoveg',()=>kill('fillText','strokeText')],
 ['7 nincs masolat',()=>{cx.drawImage=function(im){if(im===bg||!im.getContext)return D0.apply(this,arguments)};return()=>{delete cx.drawImage}}],
 ['8 kis kepek',()=>{cx.drawImage=function(im,...a){if(im===bg)return D0.call(this,im,...a);const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height;let c=small.get(im);if(!c){c=document.createElement('canvas');c.width=Math.max(1,w>>1);c.height=Math.max(1,h>>1);c.getContext('2d').drawImage(im,0,0,c.width,c.height);small.set(im,c)}
   if(a.length===8){const fx=c.width/w,fy=c.height/h;return D0.call(this,c,a[0]*fx,a[1]*fy,a[2]*fx,a[3]*fy,a[4],a[5],a[6],a[7])}if(a.length===2)return D0.call(this,c,a[0],a[1],w,h);return D0.call(this,c,...a)};return()=>{delete cx.drawImage}}],
 ['9 gyors szures',()=>{const s=P.save;cx.imageSmoothingEnabled=false;return()=>{cx.imageSmoothingEnabled=true}}],
 ['10 nincs felulet',()=>{const L=[...document.querySelectorAll('#wrap>*,header')].filter(x=>x!==cv).map(x=>[x,x.style.display]);L.forEach(([x])=>x.style.setProperty('display','none','important'));return()=>L.forEach(([x,d])=>{x.style.removeProperty('display');x.style.display=d})}],
 ['11 CPU vaszon',()=>swap({willReadFrequently:true})],
 ['12 atlatszatlan',()=>swap({alpha:false})],
 ['13 direkt vaszon',()=>swap({desynchronized:true})],
 ['14 alap ujra',()=>nop]];
 const show=(cur)=>{pan.textContent='TESZT v'+GFX.ver+'  '+(cur||'')+'\n'+out.join('\n')};
 const meas=async s=>{let n=0,mx=0,js=0;const t0=performance.now();let l=t0;const u=update,d=draw;let T1=t0;return await new Promise(r=>{const f=t=>{const k=performance.now();n++;mx=Math.max(mx,k-l);l=k;if(k-t0>=s*1000){r([Math.round(1000*n/(k-t0)),Math.round(mx)])}else requestAnimationFrame(f)};requestAnimationFrame(f)})};
 await wait(SEC*1500);
 for(const [n,fn] of V){show('fut: '+n);let un=nop,r;try{un=fn()||nop;await wait(900);r=await meas(SEC)}catch(e){r=['hiba',String(e).slice(0,40)]}try{un()}catch(e){}out.push(n.padEnd(17)+String(r[0]).padStart(3)+' fps  max '+r[1]);show('')}
 clearInterval(keep);S.over=true;S.running=false;GFX.set(mode);
 let gpu='?';try{const g=document.createElement('canvas').getContext('webgl'),x=g.getExtension('WEBGL_debug_renderer_info');gpu=g.getParameter(x?x.UNMASKED_RENDERER_WEBGL:g.RENDERER)}catch(e){}
 const cr=(navigator.userAgent.match(/Chrome\/\d+/)||['?'])[0],wv=/; wv\)/.test(navigator.userAgent)?' APP':'';
 show('KÉSZ – készíts képernyőképet!');pan.textContent+=`\n${gpu}  ${cr}${wv}  ram ${navigator.deviceMemory||'?'}\nvaszon ${cv.width}x${cv.height}  T${T}`;window.PRES=out;
 const b=document.createElement('button');b.textContent='Vissza a játékhoz';b.style.cssText='display:block;margin:8px auto 0;width:auto;padding:10px 18px';b.onclick=()=>location.href=location.pathname;pan.appendChild(b)};
if(/[?&]teszt/.test(location.search)){const go=()=>setTimeout(PTEST,2500);document.readyState==='complete'?go():addEventListener('load',go)}
})();
