// Várvédők – pályaválasztó térkép, csillagok, pályakártya
const CROWNICON='<svg viewBox="0 0 24 18"><path d="M2 16h20l1-11-6 5-5-9-5 9-6-5z" fill="#ffd54a" stroke="#5a3b12" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="11" r="2" fill="#e0303c"/></svg>';
const STAR='<svg class="st" viewBox="0 0 20 20"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.9L10 14.7l-5.2 2.9 1.2-5.9-4.4-4 5.9-.7z" fill="F" stroke="#5a3b12" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const starsHTML=n=>[0,1,2].map(i=>STAR.replace('F',i<n?'#ffd54a':'#0000004d')).join('');
const LOCK='<svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="#3d4042"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="#3d4042" stroke-width="2.2"/></svg>';

function levelUnlocked(i){return i<LEVELS.length&&(i===0||levelSave(LEVELS[i-1].id).cleared||levelSave(LEVELS[i].id).cleared)}
function totalStars(){return LEVELS.reduce((a,l)=>a+(levelSave(l.id).stars||0),0)}
function currentNode(){for(let i=0;i<LEVELS.length;i++)if(levelUnlocked(i)&&!levelSave(LEVELS[i].id).cleared)return i;return -1}
function starsFor(lives,max){return lives>=Math.ceil(max*.9)?3:lives>=Math.ceil(max*.5)?2:1}

window.MAP_CH=0;const MOFF=()=>(window.MAP_CH||0)*30;const MN=()=>(window.CH_NODES&&CH_NODES[MAP_CH])||(MAP_CH&&window.CH2_NODES?CH2_NODES:MAP_NODES),MH=()=>(window.CH_H&&CH_H[MAP_CH])||(MAP_CH&&window.CH2_H?CH2_H:MAP_H);
function mapSVG(){return `<img class="mapimg${MAP_CH?' ch'+MAP_CH:''}" src="${(window.CH_MAPIMG&&CH_MAPIMG[MAP_CH])||'assets/ui/worldmap.jpg?b=1797436242'}" alt="">`}

function renderMap(){
 const cur=currentNode();
 const html=MN().map((n,j)=>{const i=j+MOFF();
  const lv=LEVELS[i]&&LEVELS[i].id!=='endless'?LEVELS[i]:null,ok=lv&&levelUnlocked(i),st=lv?levelSave(lv.id).stars||0:0;
  const rk=lv?levelSave(lv.id).rank||0:0,md=ok&&lv?['md-p','md-b','md-s','md-g'][rk]:'';
  const cls='node'+(ok?'':' locked')+(lv?'':' soon')+(i===cur?' cur':'')+(md?' md '+md:'');
  const label=lv?L.lvn(i+1,L.lv[lv.id]):L.csoon;
  return `<button class="${cls}" data-i="${i}" style="left:${n.x/MAP_W*100}%;top:${n.y/MH()*100}%" aria-label="${label.replace(/"/g,'&quot;')}"${rk?` title="${L.diffs[['','easy','normal','hard'][rk]]}"`:''}>${ok?i+1:LOCK}${i===cur&&lv?`<i class="narrow"></i>`:``}</button>`+
   (lv&&ok&&(st||rk)?`<div class="nst" style="left:${n.x/MAP_W*100}%;top:${n.y/MH()*100}%;${rk?'margin-top:32px':''}">${starsHTML(st)}</div>`:'');

 }).join('');
 $('#mapin').innerHTML=mapSVG()+html;
 txt('#map-title',L.map);$('#map-back').setAttribute('aria-label',L.back);
 $('#map-sk').setAttribute('aria-label',L.skills);$('#map-sk').title=L.skills;const fs=freeStars();$('#map-sk').dataset.n=fs>0?fs:'';setTimeout(menuLocks,0);menuLocks();
 {const gc=LEVELS.filter(l=>(levelSave(l.id).rank||0)>=3).length;$('#map-crowns').innerHTML=CROWNICON+`<span>${gc}/${LEVELS.length}</span>`;$('#map-crowns').title=L.crowns}
 $('#map-stars').innerHTML=STAR.replace('F','#ffd54a')+`<span>${totalStars()}/${LEVELS.length*3}</span>`;$('#map-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;
 vilLabel();txt('#mb-sk',L.skills);txt('#mb-sh',L.shop);txt('#mb-lex',L.lex);txt('#mb-hr',L.hro.title);
}
function openMap(){
 renderMap();show('map');
 const c=currentNode(),i=Math.max(0,Math.min(29,(c<0?29+MOFF():c)-MOFF())),sc=$('#mapscroll');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const m=$('#mapin');sc.scrollTop=MN()[i].y/MH()*m.clientHeight-sc.clientHeight/2;sc.scrollLeft=MN()[i].x/MAP_W*m.clientWidth-sc.clientWidth/2}));
}

let lvcIndex=-1;
function openLevelCard(i){
 const lv=LEVELS[i];lvcIndex=-1;
 if(!lv||!levelUnlocked(i)){
  txt('#lvc-t',lv?L.lvn(i+1,L.lv[lv.id]):L.csoon);$('#lvc-s').innerHTML='';txt('#lvc-i',lv?L.locked:'');txt('#lvc-r','');
  $('#lvc-go').hidden=true;
 }else{
  lvcIndex=i;
  txt('#lvc-t',L.lvn(i+1,L.lv[lv.id]));$('#lvc-s').innerHTML=starsHTML(levelSave(lv.id).stars||0);
  txt('#lvc-i',L.info(lv.waves.length,lv.gold));
  txt('#lvc-r',L.rule(lv.lives-Math.ceil(lv.lives*.9),lv.lives-Math.ceil(lv.lives*.5)));
  $('#lvc-go').hidden=false;txt('#lvc-go',L.go);renderDiff();
 }
 $('#lvc-d').hidden=lvcIndex<0;txt('#lvc-no',L.back);$('#lvc').hidden=false;$(lvcIndex<0?'#lvc-no':'#lvc-go').focus();
}
$('#mapin').addEventListener('click',e=>{const b=e.target.closest('.node');if(b)openLevelCard(+b.dataset.i)});
$('#lvc-no').addEventListener('click',()=>{$('#lvc').hidden=true});
$('#lvc-go').addEventListener('click',()=>{const i=lvcIndex;$('#lvc').hidden=true;if(i<0)return;
 if(inGame())ask(L.cfT,L.cfP,L.yes,()=>startGame(i));else startGame(i)});
const hardOpen=i=>{const lv=LEVELS[i];return !!lv&&(levelSave(lv.id).rank||0)>=2};
function renderDiff(){const ho=hardOpen(lvcIndex);if(!ho&&diff()==='hard'){SAVE.settings.diff='normal';persist()}txt('#lvc-dl',L.diffL);$('#lvc-dseg').innerHTML=['easy','normal','hard'].map(k=>`<button data-d="${k}" aria-pressed="${diff()===k}" ${k==='hard'&&!ho?'disabled':''}>${k==='hard'&&!ho?'🔒 ':''}${L.diffs[k]}</button>`).join('');$('#lvc-hl').hidden=ho;txt('#lvc-hl',L.hardLock);$('#lvc-rw').innerHTML=GEMICON+' '+L.rewardL(String(DIFF[diff()].rw).replace('.',L.dec))}
$('#lvc-dseg').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b||b.disabled)return;SAVE.settings.diff=b.dataset.d;persist();renderDiff()});
// Menük zárolása: Fejlesztések a 2., Kovácsműhely az 5. teljesített pálya után; a Hős addig, amíg el nem érhető a pályán
const MENU_AT={sk:2,sh:5,hr:HERO.unlock};
const menuOpen=k=>CUR_MAX()>=MENU_AT[k];
function menuLocks(){for(const k of['sk','sh','hr']){const b=$('#map-'+k);if(!b)continue;const on=menuOpen(k);b.classList.toggle('mlock',!on);b.dataset.lk=on?'':'🔒';if(!on)b.dataset.n=''}}
function mtoast(t){let d=$('#mtoast');if(!d){d=document.createElement('div');d.id='mtoast';document.body.appendChild(d)}d.textContent=t;d.classList.remove('on');void d.offsetWidth;d.classList.add('on')}
function menuTry(k,fn){if(menuOpen(k))return fn();const nm={sk:L.skills,sh:L.shop,hr:L.hro.title}[k];mtoast(`🔒 ${nm}: ${L.capAt(MENU_AT[k]+1)}`)}
$('#map-sk').addEventListener('click',()=>menuTry('sk',()=>openSkills('map')));
$('#map-sh').addEventListener('click',()=>menuTry('sh',()=>openShop('map')));
$('#map-hr').addEventListener('click',()=>menuTry('hr',()=>openHero('map')));
$('#map-back').addEventListener('click',()=>{renderMenu();show('menu')});

// Térkép nagyítása két ujjal (és Ctrl+görgővel gépen).
// Csippentés közben csak CSS-transzformációval nagyítunk (sima, nem ugrál), a végén rögzítjük a méretet és a görgetést.
(function(){const sc=$('#mapscroll'),m=$('#mapin');let g=null,MZ=1.35;
 const minW=()=>sc.clientWidth,maxW=()=>sc.clientWidth*3.2;
 const rel=(x,y)=>{const r=sc.getBoundingClientRect();return[x-r.left,y-r.top]};
 const mid=t=>rel((t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2),dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)||1;
 function commit(w,px,py,fx,fy){m.style.transform='';m.style.width=w+'px';MZ=w/sc.clientWidth;const k=w/g0w;sc.scrollLeft=px*k-fx;sc.scrollTop=py*k-fy}
 let g0w=0;
 sc.addEventListener('touchstart',e=>{if(e.touches.length===2){const[fx,fy]=mid(e.touches);g0w=m.clientWidth;g={d:dist(e.touches),sx:sc.scrollLeft,sy:sc.scrollTop,px:sc.scrollLeft+fx,py:sc.scrollTop+fy,s:1,fx,fy};m.style.transformOrigin='0 0';m.style.willChange='transform'}},{passive:true});
 sc.addEventListener('touchmove',e=>{if(!g||e.touches.length!==2)return;e.preventDefault();const[fx,fy]=mid(e.touches);
  const s=Math.max(minW()/g0w,Math.min(maxW()/g0w,dist(e.touches)/g.d));g.s=s;g.fx=fx;g.fy=fy;
  // a tartalom P pontja (px,py) a csippentés közepe alá kerüljön
  const tx=fx+g.sx-g.px*s,ty=fy+g.sy-g.py*s;m.style.transform=`translate(${tx-g.sx+sc.scrollLeft}px,${ty-g.sy+sc.scrollTop}px) scale(${s})`},{passive:false});
 const end=e=>{if(g&&(!e.touches||e.touches.length<2)){const G=g;g=null;m.style.willChange='';commit(g0w*G.s,G.px,G.py,G.fx,G.fy)}};
 sc.addEventListener('touchend',end);sc.addEventListener('touchcancel',end);
 sc.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const[fx,fy]=rel(e.clientX,e.clientY);g0w=m.clientWidth;const w=Math.max(minW(),Math.min(maxW(),g0w*(e.deltaY<0?1.1:1/1.1)));commit(w,sc.scrollLeft+fx,sc.scrollTop+fy,fx,fy)},{passive:false});
 addEventListener('resize',()=>{if(sc.clientWidth)m.style.width=sc.clientWidth*MZ+'px'});
 new ResizeObserver(()=>{if(sc.clientWidth&&!m.style.width)m.style.width=sc.clientWidth*MZ+'px'}).observe(sc);
})();
