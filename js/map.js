// Várvédők – pályaépítés
// A pálya felépítése a LEVELS leírásból: utak, tiltott mezők, díszek.
let LV,COLS,ROWS,MAXW,PATHS,FLY,B,TUFTS,ROADPTS,SPOTS;
// Az út íves: a rácspontokból (W) sima görbét készítünk – a kanyarok nagy ívek, a hosszú egyenesek enyhén kanyarognak.
// A rács (építési helyek, tiltott mezők) továbbra is W-ből számolódik, csak az ellenségek mozgása és a rajz íves.
function smoothPts(W,wob){const Q=W.map(([x,y])=>({x:x+.5,y:y+.5}));if(Q.length<3&&!wob)return Q;const out=[Q[0]];
 const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
 for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],L=Math.hypot(b.x-a.x,b.y-a.y)||1;
  // a szakasz eleje/vége az ívek miatt rövidül
  const rA=i>1?Math.min(.95,L/2,Math.hypot(a.x-Q[i-2].x,a.y-Q[i-2].y)/2):0,rB=i<Q.length-1?Math.min(.95,L/2,Math.hypot(Q[i+1].x-b.x,Q[i+1].y-b.y)/2):0;
  const s0=rA/L,s1=1-rB/L,nx=-(b.y-a.y)/L,ny=(b.x-a.x)/L;
  // egyenes rész enyhe hullámzással (csak hosszabb szakaszon)
  const n=Math.max(1,Math.round((s1-s0)*L/.25)),amp=wob&&L>2.5?Math.min(.12,(L-2.5)*.05):0,ph=(a.x*1.7+a.y*2.3)%6.28;
  for(let k=1;k<=n;k++){const t=s0+(s1-s0)*k/n,p=lerp(a,b,t),w=amp*Math.sin(Math.PI*k/n)*Math.sin(ph+t*L*1.3);out.push({x:p.x+nx*w,y:p.y+ny*w})}
  // kanyar: másodfokú Bézier-ív a sarok körül
  if(rB>0){const c=Q[i+1],L2=Math.hypot(c.x-b.x,c.y-b.y)||1,p0=lerp(a,b,s1),p2=lerp(b,c,rB/L2);
   for(let k=1;k<=8;k++){const t=k/8,u=1-t;out.push({x:u*u*p0.x+2*u*t*b.x+t*t*p2.x,y:u*u*p0.y+2*u*t*b.y+t*t*p2.y})}}}
 return out}
// lágyítás: az utat egyenletesen újramintázzuk, és ívhossz szerint Gauss-szűrővel simítjuk – így a rövid lépcsők és a derékszögű kanyarok is íves S-kanyarok lesznek
function soften(P,sig){const C=[0];for(let i=1;i<P.length;i++)C.push(C[i-1]+Math.hypot(P[i].x-P[i-1].x,P[i].y-P[i-1].y));const Ltot=C[C.length-1],R=[];
 for(let d=0,j=0;d<Ltot;d+=.1){while(j<P.length-2&&C[j+1]<d)j++;const l=C[j+1]-C[j]||1,t=(d-C[j])/l;R.push({x:P[j].x+(P[j+1].x-P[j].x)*t,y:P[j].y+(P[j+1].y-P[j].y)*t})}
 R.push(P[P.length-1]);const n=R.length,h=Math.ceil(sig*3/.1),wt=[];for(let k=-h;k<=h;k++)wt.push(Math.exp(-((k*.1)**2)/(2*sig*sig)));
 const out=R.map((_,i)=>{let sx=0,sy=0,sw=0;for(let k=-h;k<=h;k++){const j=Math.max(0,Math.min(n-1,i+k)),w=wt[k+h];sx+=R[j].x*w;sy+=R[j].y*w;sw+=w}return{x:sx/sw,y:sy/sw}});
 // a két vég (barlang, vár) a helyén marad
 const f=i=>Math.min(1,Math.min(i,n-1-i)/(h*1.2));return out.map((p,i)=>({x:R[i].x+(p.x-R[i].x)*f(i),y:R[i].y+(p.y-R[i].y)*f(i)})).filter((_,i)=>i%2===0||i===n-1)}
function buildPath(W,straight){const P=straight?W.map(([x,y])=>({x:x+.5,y:y+.5})):soften(smoothPts(W,true),.62),SEG=[];let TOTAL=0;
 for(let k=0;k<P.length-1;k++){const a=P[k],b=P[k+1],l=Math.hypot(b.x-a.x,b.y-a.y);if(l<1e-6)continue;SEG.push({a,b,l,s:TOTAL});TOTAL+=l}
 return{W,P,SEG,TOTAL}}
// Repülők útja: enyhe ív a bejárattól a várig, a pálya közepe felé hajolva
function arc(a,b){const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
 let nx=-dy/len,ny=dx/len;const cx=COLS/2-.5;if((mx+nx-cx)**2>(mx-nx-cx)**2){nx=-nx;ny=-ny}
 const k=Math.min(2.5,len*.2),qx=mx+nx*k,qy=my+ny*k,pts=[];
 for(let i=0;i<=10;i++){const t=i/10,u=1-t;pts.push([u*u*a[0]+2*u*t*qx+t*t*b[0],u*u*a[1]+2*u*t*qy+t*t*b[1]])}return pts}
function loadLevel(i){
 LV=LEVELS[i];if(typeof wantLevel==='function')wantLevel(LV);COLS=LV.cols;ROWS=LV.rows;MAXW=LV.waves.length;
 // Mellékút: ha a főút egy töréspontjánál ér véget, onnan a főúton folytatódik a várig.
 const raw=(LV.paths||[LV.path]).map((W,k,all)=>{if(k===0)return W;const e=W.at(-1).join(),j=all[0].findIndex(p=>p.join()===e);return j>=0?W.concat(all[0].slice(j+1)):W});
 PATHS=raw.map(W=>buildPath(W));
 // Repülők útja: a bejárattól egyenesen a vár közepéig
 const cc=[LV.castle.x+Math.floor(LV.castle.w/2),LV.castle.y];
 FLY=PATHS.map(pa=>buildPath(arc(pa.W[0],cc),true));
 // a barlangból előbújás: eddig a távolságig az ellenség a barlangban van (nem látszik, nem lőhető)
 for(const r of[...PATHS,...FLY]){const s0=r.P[0],side=s0.x<0||s0.x>COLS;let d=0;for(;d<r.TOTAL;d+=.05){const p=posAt(r,d);if(side?(p.x>.55&&p.x<COLS-.55):p.y>.75)break}r.caveD=(s0.x<0||s0.x>COLS||s0.y<0)?d:0}
 // Út menti pontok a barakk gyülekezőhelyéhez
 ROADPTS=[];for(const pa of PATHS)for(let d=0;d<pa.TOTAL;d+=.2){const p=posAt(pa,d);if(p.x>0&&p.y>0&&p.x<COLS&&p.y<ROWS)ROADPTS.push(p)}
 B=Array.from({length:ROWS},()=>Array(COLS).fill(0));
 for(const{W}of PATHS)for(let k=0;k<W.length-1;k++){let[x,y]=W[k];const[x2,y2]=W[k+1],sx=Math.sign(x2-x),sy=Math.sign(y2-y);for(;;){if(y>=0&&y<ROWS&&x>=0&&x<COLS)B[y][x]='p';if(x==x2&&y==y2)break;x+=sx;y+=sy}}
 for(const pa of PATHS)for(let d=0;d<pa.TOTAL;d+=.08){const p=posAt(pa,d);for(const[ox,oy]of[[0,0],[.32,0],[-.32,0],[0,.32],[0,-.32]]){const x=Math.floor(p.x+ox),y=Math.floor(p.y+oy);if(y>=0&&y<ROWS&&x>=0&&x<COLS&&!B[y][x]){const cxp=x+.5,cyp=y+.5;if(Math.hypot(p.x-cxp,p.y-cyp)<.62)B[y][x]='p'}}}
 const c=LV.castle;for(let x=c.x;x<c.x+c.w;x++)B[c.y][x]='c';
 LV.trees.forEach(([x,y])=>{if(!B[y][x])B[y][x]='t'});LV.rocks.forEach(([x,y])=>{if(!B[y][x])B[y][x]='r'});
 // Építési helyek: az út mellett, egymástól legalább egy mező távolságra, a legjobb lefedettségűek előre
 // a pályára tett gombok helye: varázslatok bal alul, vezérlők mindig jobb alul (barlang sosincs lent) – ide nem kerül építési hely
 {const circ=PATHS.map(pa=>{const p=pa.P[0],q=pa.P[1]||p,l=Math.hypot(q.x-p.x,q.y-p.y)||1;return{x:Math.max(.75,Math.min(COLS-.75,Math.max(0,Math.min(COLS,p.x))+(q.x-p.x)/l*.9)),y:Math.max(.75,Math.min(ROWS-.75,Math.max(0,Math.min(ROWS,p.y))+(q.y-p.y)/l*.9))}});
  const hh=4,c=[0,ROWS-hh,(ROWS-hh)/2];LV.hudY=ROWS-hh}
 const hudCell=(x,y)=>(x===0&&y>=ROWS-5.5)||(x===COLS-1&&y+1>LV.hudY&&y<LV.hudY+4);
 SPOTS=[];{const ENT=PATHS.filter(r=>r.caveD>0).map(r=>posAt(r,r.caveD)),cand=[];for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){if(B[y][x]||hudCell(x,y))continue;if(ENT.some(e=>Math.hypot(x+.5-e.x,y+.5-e.y)<1.75))continue;{const C=LV.castle;if(y>=C.y-2&&y<=C.y&&x>=C.x&&x<C.x+C.w)continue}let n=0,near=9;for(const p of ROADPTS){const d=Math.hypot(p.x-x-.5,p.y-y-.5);if(d<=2.6)n++;if(d<near)near=d}if(near<=1.8&&n>=6)cand.push({x,y,n})}
  cand.sort((a,b)=>b.n-a.n||a.y-b.y||a.x-b.x);const max=LV.spots||Math.round(11+MAXW*.4);
  for(const c of cand){if(SPOTS.length>=max)break;if(SPOTS.every(o=>Math.abs(o.x-c.x)+Math.abs(o.y-c.y)>=2))SPOTS.push({x:c.x,y:c.y})}}
 let seed=11+i*7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 TUFTS=[];for(let k=0;k<90;k++){const x=rnd()*COLS,y=rnd()*ROWS;if(!B[y|0][x|0]&&!SPOTS.some(o=>Math.hypot(o.x+.5-x,o.y+.55-y)<.55))TUFTS.push({x,y,f:rnd()<.22,c:rnd()<.5?'#f6e27e':'#f4efe4'})}
}
// Pozíció egy úton (route), d távolságra a kezdettől
function posAt(route,d){const{SEG,P}=route;for(const s of SEG)if(d<=s.s+s.l){const t=(d-s.s)/s.l;return{x:s.a.x+(s.b.x-s.a.x)*t,y:s.a.y+(s.b.y-s.a.y)*t}}return{...P[P.length-1]}}

const spotAt=(x,y)=>SPOTS.some(o=>o.x===x&&o.y===y);
