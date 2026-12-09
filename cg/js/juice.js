// Várvédők – harci visszajelzések: ölési sorozatok, repülő érmék, hullám-felirat
(function(){
const JT={hu:{s:['Tripla!','Mészárlás!','Megállíthatatlan!','Legendás!'],w:n=>`${n}. hullám`},
 en:{s:['Triple!','Massacre!','Unstoppable!','Legendary!'],w:n=>`Wave ${n}`},
 de:{s:['Dreifach!','Gemetzel!','Unaufhaltsam!','Legendär!'],w:n=>`Welle ${n}`}};
v11merge(JT,'JT');const J=()=>JT[lang]||JT.en;
const STREAK=[[3,3,'#ffe58a'],[5,6,'#ffb347'],[8,10,'#ff7a4a'],[12,15,'#ff5ad6']];
// ölési sorozat: 1,6 mp-en belüli ölések
const _kill=kill;
kill=function(e){const was=e.gone;_kill(e);if(was||!S)return;
 const now=S.time||0;S.stk=S.stk&&now-S.stk.t<1.6?{n:S.stk.n+1,t:now}:{n:1,t:now};
 const i=STREAK.findIndex(s=>s[0]===S.stk.n);
 if(i>=0){const[,g,col]=STREAK[i];S.gold+=g;S.fx=S.fx.filter(f=>!f.stk);S.fx.push({stk:1,x:COLS/2,y:Math.max(1.4,ROWS*.28),txt:`${J().s[i]} +${g}`,col,t:0,life:1.5,big:1});
  sfx(i>=2?'rank':'coin');if(i>=2)shake(.12,.1);buzz(15)}
 flyCoin(e)};
// a játékidő számlálása a sorozathoz
const _upd=update;update=function(dt){if(S)S.time=(S.time||0)+dt;return _upd(dt)};
// repülő érme a zsákmányhoz
let live=0;
function flyCoin(e){if(live>=8||typeof cvR!=='function')return;const tg=$('#cg');if(!tg||!tg.offsetParent)return;
 const r=cvR(),t=tg.getBoundingClientRect(),x=r.left+ZM.x+e.x*T*ZM.z,y=r.top+ZM.y+e.y*T*ZM.z;
 const c=document.createElement('i');c.className='flycoin';c.style.left=x+'px';c.style.top=y+'px';document.body.appendChild(c);live++;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transform=`translate(${t.left+16-x}px,${t.top+t.height/2-y}px) scale(.7)`;c.style.opacity='.9'}));
 setTimeout(()=>{c.remove();live--;tg.classList.remove('bump');void tg.offsetWidth;tg.classList.add('bump')},620)}
// hullám-felirat indításkor
const _sw=startWave;startWave=function(){_sw.apply(this,arguments);if(S&&!S.over)S.fx.push({x:COLS/2,y:Math.max(1.2,ROWS*.2),txt:J().w(S.wave)+(MAXW>999?'':' / '+MAXW),col:'#fff3c4',t:0,life:1.3,big:1})};
})();
