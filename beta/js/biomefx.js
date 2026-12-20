// Várvédők – II. fejezet pályamechanikái (12-09)
// Mocsári köd (36–40. pálya): minden 3. hullámban leszáll a köd, a tornyok hatótávja 18%-kal kisebb (az ágyút és a villámot nem zavarja).
// Sötétség (41–50. pálya): az út mellett 3–4 világító kristály áll; a fényükön (2 mező) belül teljes a hatótáv, azon kívül 20%-kal kisebb.
// Képek: assets/fx/fog.webp (sodródó ködtextúra), assets/fx/lamp.webp (6 kockás világító kristály); ha nem töltött be, egyszerű kódrajz.
(function(){
const FOG_FROM=35,FOG_MUL=.82,DARK_MUL=.8,LR=2.0;
// a sötétség miatt a kristálybarlang szörnyei 10%-kal gyengébbek (szimulátor, 12-09)
for(const lv of LEVELS)if(lv.world==='crystal'&&!lv._dk){lv._dk=1;lv.hp=+(lv.hp*(lv.id==='crystal-6'?.6:.9)).toFixed(2)}
const TX={hu:['Mocsári köd!','Sötétség – építs a kristályok fényébe!'],en:['Swamp fog!','Darkness – build in the crystals’ light!'],de:['Sumpfnebel!','Dunkelheit – baue im Licht der Kristalle!'],
 es:['¡Niebla del pantano!','Oscuridad: ¡construye a la luz de los cristales!'],fr:['Brouillard des marais !','Obscurité : construis à la lumière des cristaux !'],it:['Nebbia della palude!','Buio: costruisci alla luce dei cristalli!'],
 pt:['Névoa do pântano!','Escuridão: construa na luz dos cristais!'],nl:['Moerasmist!','Duisternis – bouw in het licht van de kristallen!'],pl:['Bagienna mgła!','Ciemność – buduj w blasku kryształów!'],
 tr:['Bataklık sisi!','Karanlık – kristallerin ışığında inşa et!'],ru:['Болотный туман!','Тьма — строй в свете кристаллов!'],ja:['沼の霧！','暗闇――水晶の光の中に建てよう！'],ko:['늪 안개!','어둠 – 수정의 빛 안에 지으세요!'],zh:['沼泽迷雾！','黑暗——在水晶的光芒中建塔！']};
const X=()=>TX[lang]||TX.en;
const IM={};for(const n of['lamp','fog']){const im=new Image();im.onload=()=>{im.ok=1};im.src=`assets/fx/${n}.webp?b=1797799303`;IM[n]=im}
let fogPat=null;
const fogLevel=()=>typeof LV!=='undefined'&&LV&&LV.world==='swamp'&&CUR>=FOG_FROM&&CUR<40;
const darkLevel=()=>typeof LV!=='undefined'&&LV&&LV.world==='crystal';
let lamps=[],lampLV=null,darkCv=null,darkKey='',lastWave=-1,hinted=null;
const hudCell=(x,y)=>(x===0&&y>=ROWS-5.5)||(x===COLS-1&&y+1>LV.hudY&&y<LV.hudY+4);
// világító kristályok: a fő út mentén egyenletesen, az úthoz legközelebbi szabad mezőn (nem út, nem építőhely, nem dísz)
// a kristály nem kerülhet építőhelyre, és lehetőleg közvetlenül egy építőhely fölé vagy alá sem (különben rálóg a toronyra);
// ha így kevesebb kristály jutna, a lazább szabály (csak fölé nem) dönt
function placeLamps(){lamps=[];lampLV=LV;if(!darkLevel()||typeof PATHS==='undefined'||!PATHS[0])return;const pa=PATHS[0],n=(LV.paths&&LV.paths.length>1)?4:3;
 const run=below=>{const L=[];for(let i=0;i<n;i++){const p=posAt(pa,pa.TOTAL*(i+.6)/(n+.2));let best=null,bd=9;
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(B[y][x]||hudCell(x,y)||SPOTS.some(s=>s.x===x&&(s.y===y||s.y===y+1||(below&&s.y===y-1))))continue;const d=Math.hypot(x+.5-p.x,y+.5-p.y);if(d>.6&&d<bd){bd=d;best={x:x+.5,y:y+.5}}}
  if(best&&!L.some(l=>Math.hypot(l.x-best.x,l.y-best.y)<2.2))L.push(best)}return L};
 const a=run(true),b=a.length<n?run(false):a;lamps=b.length>a.length?b:a;
 darkKey=''}
const lit=t=>lamps.some(l=>Math.hypot(t.x+.5-l.x,t.y+.5-l.y)<=LR);
// hatótáv: a köd és a sötétség szorzója (a BOT csak {k}-t ad át – annál nincs pozíció, ott nem számít)
const _rng=M.rng;M.rng=t=>{let m=_rng(t);if(t&&t.x!==undefined&&typeof S!=='undefined'&&S){
 if(darkLevel()&&!lit(t))m*=DARK_MUL;if(S.fog&&t.k!=='cannon'&&t.k!=='lightning')m*=FOG_MUL}return m};
const _u=update;update=function(dt){_u(dt);if(!S)return;if(lampLV!==LV)placeLamps();
 if(S.wave!==lastWave){lastWave=S.wave;const f=fogLevel()&&S.wave>0&&S.wave%3===0;
  if(f&&!S.fog)S.fx.push({x:COLS/2,y:ROWS*.3,txt:X()[0],col:'#d8e8c8',t:0,life:1.8,big:1});S.fog=f?1:0;
  if(darkLevel()&&S.wave===1&&hinted!==LV){hinted=LV;S.fx.push({x:COLS/2,y:ROWS*.3,txt:X()[1],col:'#9ff0ff',t:0,life:2.4,big:1,wrap:1})}}
 S.fogA=(S.fogA||0)+((S.fog?1:0)-(S.fogA||0))*Math.min(1,dt*1.5)};
// rajz: a sötétség egy előre elkészített rétegből (a kristályok fénye kivágva), a köd sodródó foltokból
function buildDark(){const W=COLS*T,H=ROWS*T,key=W+'x'+H+':'+lamps.map(l=>l.x+','+l.y).join(';');if(darkCv&&darkKey===key)return;darkKey=key;
 darkCv=document.createElement('canvas');darkCv.width=Math.max(1,Math.round(W));darkCv.height=Math.max(1,Math.round(H));const g=darkCv.getContext('2d');
 g.fillStyle='rgba(6,10,26,.52)';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';
 for(const l of lamps){const r=LR*T,gr=g.createRadialGradient(l.x*T,l.y*T,r*.25,l.x*T,l.y*T,r);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.8,'rgba(0,0,0,.85)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(l.x*T,l.y*T,r,0,7);g.fill()}}
function drawLamp(g,l,now){const X0=l.x*T,Y0=l.y*T,p=.75+.25*Math.sin(now/420+l.x);
 if(IM.lamp.ok){const gr=g.createRadialGradient(X0,Y0,0,X0,Y0,T*1.1);gr.addColorStop(0,`rgba(140,255,245,${.4*p})`);gr.addColorStop(1,'rgba(140,255,245,0)');g.fillStyle=gr;g.beginPath();g.arc(X0,Y0,T*1.1,0,7);g.fill();
  const fw=IM.lamp.width/6,fh=IM.lamp.height,w=T*.95,h=w*fh/fw,f=Math.floor(now/140+l.x*3)%6;g.drawImage(IM.lamp,f*fw,0,fw,fh,X0-w/2,Y0+T*.38-h,w,h);return}
 const gr=g.createRadialGradient(X0,Y0,0,X0,Y0,T*.9);gr.addColorStop(0,`rgba(140,255,245,${.55*p})`);gr.addColorStop(1,'rgba(140,255,245,0)');g.fillStyle=gr;g.beginPath();g.arc(X0,Y0,T*.9,0,7);g.fill();
 g.fillStyle='#3a4652';g.beginPath();g.ellipse(X0,Y0+T*.22,T*.26,T*.1,0,0,7);g.fill();
 for(const[dx,h,w]of[[-.13,.42,.1],[0,.6,.13],[.14,.38,.09]]){g.fillStyle=`rgba(120,250,240,${.85+.15*p})`;g.strokeStyle='#1d5a63';g.lineWidth=Math.max(1,T*.025);
  g.beginPath();g.moveTo(X0+dx*T-w*T,Y0+T*.2);g.lineTo(X0+dx*T,Y0+T*.2-h*T);g.lineTo(X0+dx*T+w*T,Y0+T*.2);g.closePath();g.fill();g.stroke()}}
function drawFog(g,now){const a=S.fogA||0;if(a<.02)return;const W=COLS*T,H=ROWS*T;
 if(IM.fog.ok){if(!fogPat)fogPat=g.createPattern(IM.fog,'repeat');const sc=T*5/IM.fog.width;g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
  for(const[sp,al,k]of[[90,.55,1],[140,.35,1.6]]){const ox=(now/sp)%(IM.fog.width*sc*k),oy=Math.sin(now/5000*k)*T*.5;g.save();g.translate(ox-IM.fog.width*sc*k,oy-T);g.scale(sc*k,sc*k);g.globalAlpha=al*a;g.fillStyle=fogPat;
   g.fillRect(0,0,(W+IM.fog.width*sc*k*2)/(sc*k),(H+T*3)/(sc*k));g.restore()}g.restore();return}
 g.save();
 for(let i=0;i<9;i++){const sp=12+i*3,x=((i*173+now/sp)%(W+T*6))-T*3,y=((i*97)%Math.max(1,H-T*2))+T+Math.sin(now/2600+i)*T*.6,r=T*(2.2+i%3*.7);
  const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(205,220,200,${.42*a})`);gr.addColorStop(1,'rgba(205,220,200,0)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r*1.4,r,0,0,7);g.fill()}
 g.fillStyle=`rgba(190,205,185,${.16*a})`;g.fillRect(0,0,W,H);g.restore()}
window.BFX={draw(now){if(typeof S==='undefined'||!S||typeof LV==='undefined'||!LV)return;const g=cx;
 if(darkLevel()){if(lampLV!==LV)placeLamps();buildDark();if(darkCv)g.drawImage(darkCv,0,0,COLS*T,ROWS*T);for(const l of lamps)drawLamp(g,l,now)}
 if(fogLevel())drawFog(g,now)},lamps:()=>lamps,lit};
})();
