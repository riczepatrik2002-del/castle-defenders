// Várvédők – pályaválasztó térkép, csillagok, pályakártya
const STAR='<svg class="st" viewBox="0 0 20 20"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.9L10 14.7l-5.2 2.9 1.2-5.9-4.4-4 5.9-.7z" fill="F" stroke="#5a3b12" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const starsHTML=n=>[0,1,2].map(i=>STAR.replace('F',i<n?'#ffd54a':'#0000004d')).join('');
const LOCK='<svg viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="#3d4042"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="#3d4042" stroke-width="2.2"/></svg>';

function levelUnlocked(i){return i<LEVELS.length&&(i===0||levelSave(LEVELS[i-1].id).cleared||levelSave(LEVELS[i].id).cleared)}
function totalStars(){return LEVELS.reduce((a,l)=>a+(levelSave(l.id).stars||0),0)}
function currentNode(){for(let i=0;i<LEVELS.length;i++)if(levelUnlocked(i)&&!levelSave(LEVELS[i].id).cleared)return i;return -1}
function starsFor(lives,max){return lives>=Math.ceil(max*.9)?3:lives>=Math.ceil(max*.5)?2:1}

function mapSVG(){return `<img class="mapimg" src="assets/ui/worldmap.jpg" alt="">`}

function renderMap(){
 const cur=currentNode();
 const html=MAP_NODES.map((n,i)=>{
  const lv=LEVELS[i],ok=levelUnlocked(i),st=lv?levelSave(lv.id).stars||0:0;
  const cls='node'+(ok?'':' locked')+(lv?'':' soon')+(i===cur?' cur':'');
  const label=lv?L.lvn(i+1,L.lv[lv.id]):L.csoon;
  return `<button class="${cls}" data-i="${i}" style="left:${n.x/MAP_W*100}%;top:${n.y/MAP_H*100}%" aria-label="${label.replace(/"/g,'&quot;')}">${ok?i+1:LOCK}</button>`+
   (lv&&ok?`<div class="nst" style="left:${n.x/MAP_W*100}%;top:${(n.y+36)/MAP_H*100}%">${starsHTML(st)}</div>`:'')+
   (lv&&levelSave(lv.id).rank?`<div class="crown" style="left:${(n.x+32)/MAP_W*100}%;top:${(n.y-30)/MAP_H*100}%;--cc:${CROWN[levelSave(lv.id).rank]}" title="${L.diffs[['','easy','normal','hard'][levelSave(lv.id).rank]]}"></div>`:'');
 }).join('');
 $('#mapin').innerHTML=mapSVG()+html;
 txt('#map-title',L.map);$('#map-back').setAttribute('aria-label',L.back);
 $('#map-sk').setAttribute('aria-label',L.skills);$('#map-sk').title=L.skills;const fs=freeStars();$('#map-sk').dataset.n=fs>0?fs:'';
 $('#map-stars').innerHTML=STAR.replace('F','#ffd54a')+`<span>${totalStars()}/${LEVELS.length*3}</span>`;$('#map-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;
 txt('#mb-sk',L.skills);txt('#mb-sh',L.shop);txt('#mb-lex',L.lex);
}
function openMap(){
 renderMap();show('map');
 const i=Math.max(0,currentNode()<0?LEVELS.length-1:currentNode()),sc=$('#mapscroll');
 requestAnimationFrame(()=>{const m=$('#mapin');sc.scrollTop=MAP_NODES[i].y/MAP_H*m.clientHeight-sc.clientHeight/2;sc.scrollLeft=MAP_NODES[i].x/MAP_W*m.clientWidth-sc.clientWidth/2});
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
function renderDiff(){txt('#lvc-dl',L.diffL);$('#lvc-dseg').innerHTML=['easy','normal','hard'].map(k=>`<button data-d="${k}" aria-pressed="${diff()===k}">${L.diffs[k]}</button>`).join('');$('#lvc-rw').innerHTML=GEMICON+' '+L.rewardL(String(DIFF[diff()].rw).replace('.',L.dec))}
$('#lvc-dseg').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;SAVE.settings.diff=b.dataset.d;persist();renderDiff()});
$('#map-sk').addEventListener('click',()=>openSkills('map'));
$('#map-sh').addEventListener('click',()=>openShop('map'));
$('#map-back').addEventListener('click',()=>{renderMenu();show('menu')});

// Térkép nagyítása két ujjal (és Ctrl+görgővel gépen): a csippentés közepe alatti pont marad a helyén
(function(){const sc=$('#mapscroll'),m=$('#mapin');let g=null,MZ=1.75;
 const minW=()=>sc.clientWidth,maxW=()=>sc.clientWidth*3.2;
 function setW(w,fx,fy){const ow=m.clientWidth,oh=m.clientHeight,px=(sc.scrollLeft+fx)/ow,py=(sc.scrollTop+fy)/oh;w=Math.max(minW(),Math.min(maxW(),w));
  m.style.width=w+'px';MZ=w/sc.clientWidth;sc.scrollLeft=px*m.clientWidth-fx;sc.scrollTop=py*m.clientHeight-fy}
 const mid=t=>{const r=sc.getBoundingClientRect();return[(t[0].clientX+t[1].clientX)/2-r.left,(t[0].clientY+t[1].clientY)/2-r.top]},dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)||1;
 sc.addEventListener('touchstart',e=>{if(e.touches.length===2){g={d:dist(e.touches),w:m.clientWidth}}},{passive:true});
 sc.addEventListener('touchmove',e=>{if(g&&e.touches.length===2){e.preventDefault();const[fx,fy]=mid(e.touches);setW(g.w*dist(e.touches)/g.d,fx,fy)}},{passive:false});
 sc.addEventListener('touchend',e=>{if(e.touches.length<2)g=null});
 sc.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();const r=sc.getBoundingClientRect();setW(m.clientWidth*(e.deltaY<0?1.1:1/1.1),e.clientX-r.left,e.clientY-r.top)},{passive:false});
 addEventListener('resize',()=>{if(!sc.clientWidth)return;m.style.width=sc.clientWidth*MZ+'px'});
 // első megnyitáskor a mentett nagyítás
 new ResizeObserver(()=>{if(sc.clientWidth&&!m.style.width)m.style.width=sc.clientWidth*MZ+'px'}).observe(sc);
})();
