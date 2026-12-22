// Várvédők – részecskék (por, szikra, robbanás), időjárás és lobogó zászló
const MAX_PARTS=260;
function puff(x,y,col,n,spd,size,life,grav){if(!S||S.parts.length>MAX_PARTS)return;
 for(let i=0;i<n;i++){const a=Math.random()*6.283,v=spd*(.4+Math.random()*.6);
  S.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,life:life*(.7+Math.random()*.6),r:size*(.6+Math.random()*.8),col,grav:grav||0})}}
function updateParts(dt){for(const p of S.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.9;p.vy=p.vy*.9+p.grav*dt}S.parts=S.parts.filter(p=>p.t<p.life)}
function drawParts(){for(const p of S.parts){const a=1-p.t/p.life;cx.globalAlpha=a;cx.fillStyle=p.col;circ(cx,p.x*T,p.y*T,p.r*T*(.6+.4*a))}cx.globalAlpha=1}
// Halálkor: por és a szörny színe; robbanás: tűz és füst
const DEATH_KIND={slime:'goo',mini:'goo',bat:'wing',dragon:'wing',troll:'heavy',colossus:'heavy',treant:'leaf',worm:'heavy',necro:'soul',priest:'soul',shaman:'soul',imp:'ember',icedrake:'wing',icebear:'heavy',yeti:'heavy',icemage:'soul'};
function deathFx(e){corpseFx(e);const d=ED[e.k],k=DEATH_KIND[e.k];puff(e.x,e.y,d.col,7,1.6,.09,.45);
 if(k==='goo'){puff(e.x,e.y,'#7fd65a',10,2.4,.07,.55,4);puff(e.x,e.y+.1,'#4f9a34',5,.8,.12,.9)}
 else if(k==='wing'){puff(e.x,e.y,'#3a2a3a',8,1.8,.05,.9,1.5);puff(e.x,e.y,'#e8dcc0',4,1,.1,.6,-.3)}
 else if(k==='heavy'){puff(e.x,e.y+.15,'#b8a888',14,2.2,.13,.8,-.2);S.fx.push({ring:1,col:'#d8c8a0',x:e.x,y:e.y+.15,r:.7,t:0,life:.35})}
 else if(k==='leaf'){puff(e.x,e.y,'#6fbf3a',12,2,.07,1.1,1.2);puff(e.x,e.y,'#c98f1c',6,1.6,.06,1,1.2)}
 else if(k==='soul'){puff(e.x,e.y-.2,'#c9a8ff',6,.5,.08,1,-2.2);puff(e.x,e.y,'#e8dcc0',4,1,.1,.6,-.4)}
 else if(k==='ember'){puff(e.x,e.y,'#ff8a3a',9,2,.05,.6,-1.5);puff(e.x,e.y,'#555',5,.8,.1,.8,-.8)}
 else puff(e.x,e.y,'#e8dcc0',5,1,.12,.6,-.4);
 if(!ED[e.k].boss&&!ED[e.k].fly)puff(e.x,e.y-.15,'#fffbe6',2,.25,.05,.9,-1.6)}
function blastFx(x,y,r){puff(x,y,'#ffb347',10,2.4*r,.1,.35);puff(x,y,'#ff6a2a',6,1.6*r,.12,.3);puff(x,y,'#5a524a',6,.9,.16,.8,-.5)}
function sparkFx(x,y,col){puff(x,y,col,4,1.4,.05,.25)}

// Időjárás: hóesés, homokfúvás, falevelek (a képernyő tetején, nem befolyásolja a játékot)
function drawWeather(now){if(GFX.lv()<1)return;const W=LV.world,w=COLS*T,h=ROWS*T,t=now/1000,g=cx;
 if(W==='snow'){g.fillStyle='#ffffffd0';for(let i=0;i<42;i++){const sx=((i*97.3+t*(10+i%5*4)+Math.sin(t*.8+i)*12)%w+w)%w,sy=((i*53.7+t*(26+i%7*6))%h+h)%h;circ(g,sx,sy,1+(i%3)*.8)}}
 else if(W==='desert'){g.strokeStyle='#fff3d45c';g.lineWidth=1.5;g.lineCap='round';for(let i=0;i<14;i++){const sx=((i*131+t*(110+i*9))%(w+120))-60,sy=(i*67.7)%h+Math.sin(t*2+i)*6;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(sx+18,sy-3,sx+34+i%4*8,sy+2);g.stroke()}}
 else{for(let i=0;i<9;i++){const sx=((i*113+t*(12+i%4*4)+Math.sin(t*1.3+i)*22)%w+w)%w,sy=((i*71+t*(18+i%3*6))%h+h)%h;g.save();g.translate(sx,sy);g.rotate(t*2+i);g.fillStyle=i%2?'#d9a93acc':'#7fb043cc';ell(g,0,0,T*.07,T*.035);g.restore()}}}
// A vár zászlaja lobog
function drawFlag(now){if(LV.base)return;{const c=SCN['castle_'+LV.world];if(c&&c.ok)return}const C=LV.castle,ox=(C.x+1.5)*T,top=(C.y+.1-.75)*T,len=T*.48,hgt=T*.26,t=now/220,g=cx,pts=[];
 for(let i=0;i<=8;i++){const f=i/8,wv=Math.sin(t+f*5)*T*.045*f;pts.push([ox+len*f,top+hgt*.5*f*.35+wv])}
 g.fillStyle='#e0503c';g.beginPath();g.moveTo(ox,top);pts.forEach(([x,y])=>g.lineTo(x,y));
 for(let i=8;i>=0;i--){const f=i/8,wv=Math.sin(t+f*5)*T*.045*f;g.lineTo(ox+len*f,top+hgt-hgt*.5*f*.35+wv)}g.closePath();g.fill();
 g.fillStyle='#ffd65a';circ(g,ox+len*.42,top+hgt*.5+Math.sin(t+2.1)*T*.02,T*.045)}

// Közelharc: suhintás íve és szikrák a találat helyén
function meleeFx(a,e){const ang=Math.atan2(e.y-a.y,e.x-a.x);S.fx.push({slash:1,x:(a.x+e.x)/2,y:(a.y+e.y)/2-.12,a:ang,t:0,life:.22});sparkFx(e.x,e.y-.15,'#ffffff');if(typeof sfx==='function')sfx('clash')}
// Halál: a szörny képe eldől és elhalványul
function corpseFx(e){if(typeof ESPR==='undefined'||!ESPR[e.k]||!ESPR[e.k].ok)return;if(window.ANIM2&&ANIM2.has(e.k))return; /* rajzolt halálsor van: a régi eldőlő állókép nem kell */S.fx.push({corpse:e.k,x:e.x,y:e.y,fl:e.vx>.2?-1:1,t:0,life:.55})}

// Közelharci póz: felhúzás (hátradől) -> gyors csapás előre -> lassú visszaállás. off: előrelendülés (mezőben), rot: dőlés, sq: összenyomás
function atkPose(cd,sw,swMax,engaged){
 if(sw>0){const p=1-sw/swMax;if(p<.3){const k=p/.3,e=1-(1-k)*(1-k);return{off:-.07+.25*e,rot:-.3+.8*e,sq:.92}}const k=(p-.3)/.7,e=k*k*(3-2*k);return{off:.18*(1-e),rot:.5*(1-e),sq:.92+.08*e}}
 if(engaged&&cd<.25){const w=1-Math.max(0,cd)/.25;return{off:-.07*w,rot:-.3*w,sq:1+.03*w}}
 return{off:0,rot:0,sq:1}}
