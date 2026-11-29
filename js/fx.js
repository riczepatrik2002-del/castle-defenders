// Várvédők – részecskék (por, szikra, robbanás), időjárás és lobogó zászló
const MAX_PARTS=260;
function puff(x,y,col,n,spd,size,life,grav){if(!S||S.parts.length>MAX_PARTS)return;
 for(let i=0;i<n;i++){const a=Math.random()*6.283,v=spd*(.4+Math.random()*.6);
  S.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,life:life*(.7+Math.random()*.6),r:size*(.6+Math.random()*.8),col,grav:grav||0})}}
function updateParts(dt){for(const p of S.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.9;p.vy=p.vy*.9+p.grav*dt}S.parts=S.parts.filter(p=>p.t<p.life)}
function drawParts(){for(const p of S.parts){const a=1-p.t/p.life;cx.globalAlpha=a;cx.fillStyle=p.col;circ(cx,p.x*T,p.y*T,p.r*T*(.6+.4*a))}cx.globalAlpha=1}
// Halálkor: por és a szörny színe; robbanás: tűz és füst
function deathFx(e){corpseFx(e);const d=ED[e.k];puff(e.x,e.y,d.col,7,1.6,.09,.45);puff(e.x,e.y,'#e8dcc0',5,1,.12,.6,-.4)}
function blastFx(x,y,r){puff(x,y,'#ffb347',10,2.4*r,.1,.35);puff(x,y,'#ff6a2a',6,1.6*r,.12,.3);puff(x,y,'#5a524a',6,.9,.16,.8,-.5)}
function sparkFx(x,y,col){puff(x,y,col,4,1.4,.05,.25)}

// Időjárás: hóesés, homokfúvás, falevelek (a képernyő tetején, nem befolyásolja a játékot)
function drawWeather(now){const W=LV.world,w=COLS*T,h=ROWS*T,t=now/1000,g=cx;
 if(W==='snow'){g.fillStyle='#ffffffd0';for(let i=0;i<42;i++){const sx=((i*97.3+t*(10+i%5*4)+Math.sin(t*.8+i)*12)%w+w)%w,sy=((i*53.7+t*(26+i%7*6))%h+h)%h;circ(g,sx,sy,1+(i%3)*.8)}}
 else if(W==='desert'){g.strokeStyle='#fff3d45c';g.lineWidth=1.5;g.lineCap='round';for(let i=0;i<14;i++){const sx=((i*131+t*(110+i*9))%(w+120))-60,sy=(i*67.7)%h+Math.sin(t*2+i)*6;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(sx+18,sy-3,sx+34+i%4*8,sy+2);g.stroke()}}
 else{for(let i=0;i<9;i++){const sx=((i*113+t*(12+i%4*4)+Math.sin(t*1.3+i)*22)%w+w)%w,sy=((i*71+t*(18+i%3*6))%h+h)%h;g.save();g.translate(sx,sy);g.rotate(t*2+i);g.fillStyle=i%2?'#d9a93acc':'#7fb043cc';ell(g,0,0,T*.07,T*.035);g.restore()}}}
// A vár zászlaja lobog
function drawFlag(now){{const c=SCN['castle_'+LV.world];if(c&&c.ok)return}const C=LV.castle,ox=(C.x+1.5)*T,top=(C.y+.1-.75)*T,len=T*.48,hgt=T*.26,t=now/220,g=cx,pts=[];
 for(let i=0;i<=8;i++){const f=i/8,wv=Math.sin(t+f*5)*T*.045*f;pts.push([ox+len*f,top+hgt*.5*f*.35+wv])}
 g.fillStyle='#e0503c';g.beginPath();g.moveTo(ox,top);pts.forEach(([x,y])=>g.lineTo(x,y));
 for(let i=8;i>=0;i--){const f=i/8,wv=Math.sin(t+f*5)*T*.045*f;g.lineTo(ox+len*f,top+hgt-hgt*.5*f*.35+wv)}g.closePath();g.fill();
 g.fillStyle='#ffd65a';circ(g,ox+len*.42,top+hgt*.5+Math.sin(t+2.1)*T*.02,T*.045)}

// Közelharc: suhintás íve és szikrák a találat helyén
function meleeFx(a,e){const ang=Math.atan2(e.y-a.y,e.x-a.x);S.fx.push({slash:1,x:(a.x+e.x)/2,y:(a.y+e.y)/2-.12,a:ang,t:0,life:.22});sparkFx(e.x,e.y-.15,'#ffffff');if(typeof sfx==='function')sfx('clash')}
// Halál: a szörny képe eldől és elhalványul
function corpseFx(e){if(typeof ESPR==='undefined'||!ESPR[e.k]||!ESPR[e.k].ok)return;S.fx.push({corpse:e.k,x:e.x,y:e.y,fl:e.vx>.2?-1:1,t:0,life:.55})}
