// Várvédők – skill tree, varázslatok, hős, nehézség
// ---------- Skill tree ----------
const SK=id=>SAVE.skills[id]||0;
const SH=id=>SAVE.shop[id]||0;
// a magasabb szint fokozatosan drágább: minden harmadik szint után nő az ár
const costAt=(s,lv)=>s.cost+Math.floor(lv/3)*Math.max(1,Math.round(s.cost/2));
const spentStars=()=>SKILLS.reduce((a,s)=>{let c=0;for(let i=0;i<SK(s.id);i++)c+=costAt(s,i);return a+c},0);
const freeStars=()=>Math.max(0,(typeof cmdPoints==='function'?cmdPoints():totalStars())-spentStars());
const diff=()=>DIFF[SAVE.settings.diff]?SAVE.settings.diff:'normal';
// Szorzók, amiket a játék a skillek és a varázslatok alapján használ
const FL=(k,i)=>SH(`f_${k}_${i}`);
// Mesterség: ha egy torony mindhárom kovács-sávja 5/5
const MAST=k=>FORGE[k]&&[0,1,2].every(i=>FL(k,i)>=5);
const M={
dmg:t=>(1+.03*SK('r0'))*(SK('ux')?1.1:1)*(TD[t.k].dt==='phys'?1+.06*SK('t1'):1+.06*SK('t2'))*(t.k==='barracks'?(1+.1*FL('barracks',1))*(1+.05*SK('a2')):1+.08*FL(t.k,0)),
 rng:t=>(SK('ux')?1.05:1)*(1+.06*SK('t3'))*(t&&(FORGE[t.k]||[{},{},{}])[1].st==='rng'?1+.06*FL(t.k,1):1),
 rate:t=>(SK('ux')?1.05:1)*(t&&heroAuraOn(t)?1+.15*M.heroRing():1)*(1+.05*SK('t4'))*(t&&t.k==='archer'?1+.06*FL('archer',2):1)*(S&&S.boostT>0?1.5:1),
 splash:()=>1+.1*FL('cannon',1),
 crit:()=>.05*FL('cannon',2),
 effect:()=>1+.1*FL('mage',2),
 chain:()=>FL('lightning',1)+(MAST('lightning')?1:0),
 stun:()=>.07*FL('lightning',2),
 solHp:()=>(MAST('barracks')?1.25:1)*(1+.1*FL('barracks',0))*(1+.05*SK('a1')),
 solResp:()=>(1-.1*FL('barracks',2))*(1-.05*SK('a3')),
 pierce:()=>(1+.12*FL('ballista',2))*(MAST('ballista')?1.5:1),
 price:n=>Math.round(n*(1-.05*SK('e2'))),
 sell:()=>.7+.1*SK('e3'),
 gold:()=>Math.round((LV.gold+15*SK('e1'))*DIFF[diff()].gold),
 lives:()=>LV.lives+2*SK('e4'),
 meteor:()=>1+.05*SK('s1'),
 freeze:()=>3,
 cd:()=>1-.05*SK('s3'),
 charges:()=>1+SK('s5'),
 hero:()=>1,
 heroHp:()=>1+.15*SH('h_armor'),heroDmg:()=>1+.15*SH('h_sword'),heroSpd:()=>1+.15*SH('h_boots'),heroResp:()=>12-2*SH('h_boots'),heroRing:()=>1+.15*SH('h_ring'),heroRk:()=>1+.02*heroLv(),
 loot:n=>n
};
const range=t=>stat(t).r*M.rng(t)*(S&&S.storm>0?.7:1);

// Menüikonok (fejlesztések és kovácsműhely sorai) – a látványterv szerinti bal oldali ikoncsempékhez
const MI=(p)=>`<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const MICON={
 arrow:MI('<path d="M4 20L18 6" stroke="#e8e1d3" stroke-width="2.2"/><path d="M14 4h6v6z" fill="#cfd6dc" stroke="#7b848c" stroke-width="1.2"/><path d="M4 20l1-4M4 20l4-1M6 18l1-4M6 18l4-1" stroke="#e0503c" stroke-width="1.6"/>'),
 magic:MI('<path d="M5 19L17 7" stroke="#b77dff" stroke-width="3"/><path d="M15 3l1.2 2.8L19 7l-2.8 1.2L15 11l-1.2-2.8L11 7l2.8-1.2z" fill="#f2d4ff" stroke="#b77dff" stroke-width="1.2"/><circle cx="6" cy="6" r="1.2" fill="#f2d4ff"/><circle cx="19" cy="15" r="1" fill="#f2d4ff"/>'),
 spy:MI('<path d="M3 17l12-8" stroke="#c98f1c" stroke-width="5"/><path d="M3 17l12-8" stroke="#ffd65a" stroke-width="2"/><circle cx="18" cy="7" r="3.2" fill="#9fe0ff" stroke="#c98f1c" stroke-width="1.8"/>'),
 gears:MI('<circle cx="9" cy="10" r="4.5" stroke="#ffd65a" stroke-width="2.4" stroke-dasharray="2.2 1.3"/><circle cx="9" cy="10" r="1.6" fill="#ffd65a"/><circle cx="17" cy="16" r="3.4" stroke="#e9b63b" stroke-width="2.2" stroke-dasharray="1.8 1.2"/><circle cx="17" cy="16" r="1.2" fill="#e9b63b"/>'),
 coins:MI('<path d="M7 9c0-3 2-4 5-4s5 1 5 4c2 2 3 5 1 9H6c-2-4-1-7 1-9z" fill="#c98f4a" stroke="#6b4520" stroke-width="1.4"/><path d="M9 6l3 2 3-2" stroke="#6b4520" stroke-width="1.4"/><circle cx="12" cy="13.5" r="2.4" fill="#ffd65a" stroke="#c98f1c"/>'),
 hammer:MI('<path d="M13 9L5 19" stroke="#a0662c" stroke-width="3"/><path d="M10 4l6 0 4 4-3 3-3-3-3 0z" fill="#9aa3ab" stroke="#4a5058" stroke-width="1.3"/>'),
 trade:MI('<circle cx="9" cy="14" r="4.5" fill="#ffd65a" stroke="#c98f1c" stroke-width="1.6"/><circle cx="15" cy="9" r="4.5" fill="#ffe58a" stroke="#c98f1c" stroke-width="1.6"/><path d="M15 7v4M13.5 9h3" stroke="#a06b10" stroke-width="1.4"/>'),
 wall:MI('<path d="M4 9h16v11H4zM4 9V6h3v3M10.5 9V6h3v3M17 9V6h3v3" fill="#a9a194" stroke="#5e574c" stroke-width="1.4"/><path d="M4 14h16M9 9v5M15 9v5M12 14v6" stroke="#5e574c" stroke-width="1.2"/>'),
 heart:MI('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="#e0503c" stroke="#7a1f14" stroke-width="1.4"/><path d="M8.5 9.5a2 2 0 0 1 2-2" stroke="#ffb3a6" stroke-width="1.4"/>'),
 sword:MI('<path d="M18 3l3 0 0 3-10 10-3-3z" fill="#dfe4e8" stroke="#7b848c" stroke-width="1.2"/><path d="M6 13l5 5M4 19l3-3" stroke="#c98f1c" stroke-width="2.4"/>'),
 hourglass:MI('<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9" stroke="#ffd65a" stroke-width="1.8"/><path d="M9 19c1-2 2-3 3-3s2 1 3 3z" fill="#e9b63b"/>'),
 meteor:MI('<path d="M3 3l8 8M7 2l6 6M2 7l6 6" stroke="#ffb347" stroke-width="1.8"/><circle cx="15" cy="15" r="5.5" fill="#d9532b" stroke="#7a2410" stroke-width="1.3"/><circle cx="13.5" cy="13.5" r="1.4" fill="#ffb347"/>'),
 clock:MI('<circle cx="12" cy="13" r="7.5" fill="#2a3a5a" stroke="#9fe0ff" stroke-width="1.8"/><path d="M12 9v4l3 2" stroke="#fff" stroke-width="1.8"/><path d="M9 3h6" stroke="#9fe0ff" stroke-width="2"/>'),
 plus:MI('<circle cx="12" cy="12" r="8" fill="#5a2a8a" stroke="#ffd65a" stroke-width="1.8"/><path d="M12 8v8M8 12h8" stroke="#fff3c4" stroke-width="2.4"/>'),
 target:MI('<circle cx="12" cy="12" r="8.5" fill="#fff3c4" stroke="#c0392b" stroke-width="2.2"/><circle cx="12" cy="12" r="5" stroke="#c0392b" stroke-width="2.2"/><circle cx="12" cy="12" r="1.8" fill="#c0392b"/>'),
 rate:MI('<path d="M4 20L15 9M8 20L19 9" stroke="#e8e1d3" stroke-width="1.8"/><path d="M12 6h5v5zM16 6h5v5" fill="#ffd65a" stroke="#c98f1c" stroke-width="1"/>'),
 burst:MI('<path d="M12 2l2 6 6-2-3 5 5 3-6 1 1 6-5-4-5 4 1-6-6-1 5-3-3-5 6 2z" fill="#ff8a2a" stroke="#c0392b" stroke-width="1.2"/><circle cx="12" cy="12" r="2.6" fill="#ffe58a"/>'),
 crit:MI('<path d="M12 3c-4.5 0-7 2.8-7 6.5 0 2.4 1.2 4 3 4.8V18h8v-3.7c1.8-.8 3-2.4 3-4.8C19 5.8 16.5 3 12 3z" fill="#e8e1d3" stroke="#5e574c" stroke-width="1.3"/><circle cx="9.3" cy="10" r="1.8" fill="#c0392b"/><circle cx="14.7" cy="10" r="1.8" fill="#c0392b"/><path d="M10 18v2M14 18v2M12 18v2" stroke="#5e574c" stroke-width="1.3"/>'),
 snow:MI('<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" stroke="#9fe0ff" stroke-width="2"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5" stroke="#dff6ff" stroke-width="1.6"/>'),
 chain:MI('<path d="M13 2L6 13h5l-2 9 8-12h-5z" fill="#ffe58a" stroke="#c98f1c" stroke-width="1.3"/>'),
 stun:MI('<path d="M12 3l2.3 5.4 5.7.5-4.3 3.8 1.3 5.6L12 15.4l-5 2.9 1.3-5.6L4 8.9l5.7-.5z" fill="#fff27a" stroke="#c98f1c" stroke-width="1.3"/>'),
 pierce:MI('<path d="M3 12h15" stroke="#e8e1d3" stroke-width="2.2"/><path d="M16 8l5 4-5 4z" fill="#cfd6dc" stroke="#7b848c" stroke-width="1.2"/><circle cx="9" cy="12" r="3" stroke="#e0503c" stroke-width="1.8"/>')};
const SKICON={u1:'rate',u2:'burst',u3:'trade',u4:'coins',u5:'heart',u6:'stun',u7:'snow',u8:'plus',t1:'arrow',t2:'magic',t3:'spy',t4:'gears',e1:'coins',e2:'hammer',e3:'trade',e4:'wall',a1:'heart',a2:'sword',a3:'hourglass',s1:'meteor',s3:'clock',s5:'plus'};
const STICONK={dmg:'sword',mdmg:'magic',rng:'target',rate:'rate',splash:'burst',crit:'crit',slow:'snow',chain:'chain',stun:'stun',shp:'heart',sdmg:'sword',spawn:'hourglass',pierce:'pierce'};
const miTile=k=>`<i class="mit">${MICON[k]||''}</i>`;
// ===== Hadi Tanács – görgethető képességfa (felhasználói látványterv alapján) =====
const SKD=id=>SKILLS.find(s=>s.id===id);
const PAIR_OF={};for(const br of TREE_BR)for(const n of TREE[br])if(Array.isArray(n)){PAIR_OF[n[0]]=n[1];PAIR_OF[n[1]]=n[0]}
// előfeltétel: az ágban előtte lévő elem (pár esetén bármelyik); az ág első eleme a gyökér; a végső képesség minden ág csúcsát kéri
function treeReq(id){if(id==='r0')return[];if(id==='ux')return TREE_BR.map(br=>TREE[br].at(-1));
 for(const br of TREE_BR){const L0=TREE[br];for(let i=0;i<L0.length;i++){const n=L0[i];if(n===id||(Array.isArray(n)&&n.includes(id)))return i?[L0[i-1]]:['r0']}}return[]}
const reqOk=r=>Array.isArray(r)?r.some(x=>SK(x)>0):SK(r)>0;
function nodeState(id){const s=SKD(id),lv=SK(id);if(lv>=s.max)return'max';if(PAIR_OF[id]&&SK(PAIR_OF[id])>0)return'excl';
 if(!treeReq(id).every(reqOk))return'lock';return lv>0?'own':'avail'}
const nodeName=id=>(L.sk[id]||[id])[0],nodeDesc=id=>{const d=(L.sk[id]||['',''])[1];return SKD(id).uq?d.replace(/^[^:]{3,14}: /,'').replace(/^./,c=>c.toUpperCase()):d};
let TPOS={},treePick=null;
function renderSkills(){
 txt('#sk-title',L.treeT);txt('#sk-pts',L.ptsL(freeStars()));txt('#sk-reset',L.resetSk);$('#sk-back').setAttribute('aria-label',L.back);
 const W=Math.min(680,$('#skills .mapscroll').clientWidth||390),RH=190,top=240,rows=Math.max(...TREE_BR.map(b=>TREE[b].length)),H=top+rows*RH+300;TPOS={};
 const colX=b=>(TREE_BR.indexOf(b)*25+12.5)/100*W,rowY=i=>top+(rows-1-i)*RH;
 TPOS.ux={x:W/2,y:110,k:'ult'};TPOS.r0={x:W/2,y:H-95,k:'root'};
 for(const br of TREE_BR)TREE[br].forEach((n,i)=>{const y=rowY(i);if(Array.isArray(n)){const dx=W*.076,cx0=colX(br)+({tow:.035,abl:-.035}[br]||0)*W,yy=y+(TREE_BR.indexOf(br)%2?RH*.42:0);TPOS[n[0]]={x:cx0-dx,y:yy,k:'pair',p:br};TPOS[n[1]]={x:cx0+dx,y:yy,k:'pair',p:br}}else TPOS[n]={x:colX(br),y,k:'one'}});
 const ids=Object.keys(TPOS),lines=[];
 const link=(a,b)=>{const A=TPOS[a],B=TPOS[b],on=SK(a)>0&&SK(b)>0,av=SK(b)>0||nodeState(a)!=='lock';const my=(A.y+B.y)/2;lines.push(`<path d="M${A.x} ${A.y}C${A.x} ${my},${B.x} ${my},${B.x} ${B.y}" class="${on?'on':av?'av':''}"/>`)};
 for(const id of ids){for(const r of treeReq(id))for(const x of(Array.isArray(r)?r:[r]))link(id,x)}
 const bany=H-205;
 $('#skgrid').innerHTML=`<div id="sktree" style="height:${H}px"><svg width="${W}" height="${H}">${lines.join('')}</svg>
  ${TREE_BR.map(br=>`<div class="tbr" style="left:${colX(br)}px;top:${bany}px"><img src="${{tow:'assets/towers/archer_3.webp?b=1797971264',eco:'assets/ui/sp_boost.png?b=1797971264',army:'assets/towers/barracks_3.webp?b=1797971264',abl:'assets/ui/sp_meteor.png?b=1797971264'}[br]}" alt=""><b>${L.skBr[br]}</b></div>`).join('')}
  ${TREE_BR.map(br=>TREE[br].filter(Array.isArray).map(p=>`<i class="vagy" style="left:${(TPOS[p[0]].x+TPOS[p[1]].x)/2}px;top:${TPOS[p[0]].y-6}px">${L.orL}</i>`).join('')).join('')}
  ${ids.map(id=>{const P=TPOS[id],s=SKD(id),st=nodeState(id),lv=SK(id);return `<button class="tn tn-${P.k}${s.uq?' uq':''}${s.ult?' ult':''} st-${st}" data-sk="${id}" style="left:${P.x}px;top:${P.y}px">
   <i class="tic">${id==='ux'?'<img src="assets/emblem.svg" alt="">':id==='r0'?'<img src="assets/towers/archer_1.webp?b=1797971264" alt="">':MICON[SKICON[id]]||''}${st==='lock'||st==='excl'?'<u class="pad">🔒</u>':''}</i>
   <b>${nodeName(id)}</b><small>${lv}/${s.max}</small></button>`}).join('')}</div>`;
 $('#sk-reset').disabled=spentStars()===0;
 // minitérkép
 const mm=$('#skmini');if(mm){mm.innerHTML=`<i></i>`+ids.map(id=>`<u class="${SK(id)>0?'on':''}" style="left:${TPOS[id].x/W*100}%;top:${TPOS[id].y/H*100}%"></u>`).join('');syncMini()}}
function syncMini(){const sc=$('#skills .mapscroll'),t=$('#sktree'),i=$('#skmini i');if(!sc||!t||!i)return;const H=t.offsetHeight;i.style.top=Math.max(0,(sc.scrollTop-t.offsetTop)/H*100)+'%';i.style.height=Math.min(100,sc.clientHeight/H*100)+'%'}
function nodeVal(id,lv){const m=nodeDesc(id).match(/([+\-−]?)(\d+(?:[.,]\d+)?)\s*(%|mp|s\b)?/);if(!m)return null;const n=parseFloat(m[2].replace(',','.'))*lv;return (lv?(m[1]||'+'):'')+(Math.round(n*10)/10)+(m[3]||'')}
function openNode(id,flash){treePick=id;const s=SKD(id),st=nodeState(id),lv=SK(id),pop=$('#skpop'),can=(st==='avail'||st==='own')&&freeStars()>=costAt(s,SK(id));
 const tag=s.ult?L.ultTag:s.uq?L.uqTag:L.upTag,req=treeReq(id).map(r=>Array.isArray(r)?r:[r]).flat();
 let val='';if(s.uq||s.ult)val=`<p class="pv"><span>${L.nowL}: <b>${lv?L.activeL:L.noneL}</b></span>→<span>${L.afterL}: <b class="g">${L.activeL}</b></span></p>`;
 else{const a=nodeVal(id,lv),b=nodeVal(id,Math.min(s.max,lv+1));if(a!==null)val=`<p class="pv"><span>${L.nowL}: <b>${a}</b></span>→<span>${lv>=s.max?'':L.afterL+': '}<b class="g">${lv>=s.max?L.maxed:b}</b></span></p>`}
 const rq=req.length?`<p class="prq ${req.some(r=>SK(r)>0)||id==='ux'&&req.every(r=>reqOk(r))?'ok':''}">${L.reqL}: ${id==='ux'?TREE_BR.map(b=>L.skBr[b]).join(', '):req.map(nodeName).join(` ${L.orL.toLowerCase()} `)} ${req.some(r=>SK(r)>0)&&(id!=='ux'||req.every(r=>reqOk(r)))?'✔':'✘'}</p>`:'';
 const ex=PAIR_OF[id]?`<p class="pex">⚠ ${st==='excl'?L.exTaken(nodeName(PAIR_OF[id])):L.exWarn(nodeName(PAIR_OF[id]))}</p>`:'';
 pop.innerHTML=`<div class="pcard${flash?' flash':''}${s.uq?' uq':''}"><button class="px" aria-label="${L.back}">✕</button><i class="pic">${id==='ux'?'<img src="assets/emblem.svg" alt="">':id==='r0'?'<img src="assets/towers/archer_1.webp?b=1797971264" alt="">':MICON[SKICON[id]]||''}</i>
  <h4>${nodeName(id)}</h4><em class="ptag">${tag}</em>${flash?`<strong class="pfl">${L.unlockedL}</strong>`:''}<p class="pd">${nodeDesc(id)}</p>${flash&&(s.uq||s.ult)?'':val}${flash?'':rq+ex}
  <i class="pips">${Array.from({length:s.max},(_,i)=>`<u class="${i<lv?'on':''}"></u>`).join('')}</i>
  ${flash||st==='max'?`<button class="pok primary">${L.okL}</button>`:`<div class="pbuy"><span class="pcost">${costAt(s,SK(s.id))} ✦</span><button class="plearn ${can?'primary':''}" ${can?'':'disabled'}>${st==='lock'?'🔒 '+L.lockedL:st==='excl'?'🔒':freeStars()<costAt(s,SK(s.id))?L.noStars:L.learnL}</button></div><button class="pno">${L.cancelL}</button>`}</div>`;
 pop.hidden=false}
$('#skgrid').addEventListener('click',e=>{const b=e.target.closest('[data-sk]');if(b)openNode(b.dataset.sk)});
$('#skpop').addEventListener('click',e=>{if(e.target.id==='skpop'||e.target.closest('.px,.pno,.pok')){$('#skpop').hidden=true;return}
 if(e.target.closest('.plearn')){const id=treePick,s=SKD(id),st=nodeState(id);if((st==='avail'||st==='own')&&freeStars()>=costAt(s,SK(id))){SAVE.skills[id]=SK(id)+1;persist();sfx('build');renderSkills();openNode(id,true)}}});
let skFrom='map';
function openSkills(from){skFrom=from;$('#skpop').hidden=true;show('skills');renderSkills();const sc=$('#skills .mapscroll');requestAnimationFrame(()=>{sc.scrollTop=sc.scrollHeight;syncMini()})}
$('#skills .mapscroll').addEventListener('scroll',syncMini,{passive:true});
$('#skmini').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect(),t=$('#sktree'),sc=$('#skills .mapscroll');sc.scrollTo({top:t.offsetTop+(e.clientY-r.top)/r.height*t.offsetHeight-sc.clientHeight/2,behavior:'smooth'})});
$('#sk-reset').addEventListener('click',()=>{SAVE.skills={};persist();renderSkills()});
$('#sk-back').addEventListener('click',()=>{if(skFrom==='menu'){renderMenu();show('menu')}else if(skFrom==='vil')openVillage();else openMap()});

// ---------- Varázslatok ----------
// Töltési idő: alapérték, csökkenti a skill és a kovácsműhely varázskönyve
const cdOf=k=>SPELLS[k].cd*M.cd();
// Töltetek: egy varázslat annyiszor használható, ahány töltete van; a töltetek egyenként töltődnek vissza
const canCast=k=>S.ch&&S.ch[k]>0;
// +1 töltés; ha a játékosnak a korlát fölött van (vásárolt), az nem csökkenhet. over: vásárolt töltés eggyel túllépheti a korlátot
function addCharge(k,over){S.ch[k]=Math.max(S.ch[k]||0,Math.min(M.charges()+(over||0),(S.ch[k]||0)+1))}
window.spellUsed=()=>{};// a napi küldetés és a trófeák bővítik
function useCharge(k){spellUsed();S.ch[k]--;if(S.cd[k]<=0)S.cd[k]=cdOf(k)}
const spellOn=k=>k==='hero'?CUR>=HERO.unlock:CUR>=SPELLS[k].unlock;
function renderSpells(){const list=['meteor','freeze','boost','shard','shield','hero','malgor'].filter(k=>(k!=='shard'&&k!=='shield'&&k!=='malgor'||SPELLS[k])&&(k!=='malgor'||(window.MALGOR_ON&&MALGOR_ON()))&&spellOn(k));
 $('#spells').innerHTML=list.map(k=>`<button class="sp" data-sp="${k}" style="--c:${k==='hero'?HERO.col:SPELLS[k].col}" aria-label="${L.spn[k]}" title="${L.spn[k]}"><img class="spi${k==='hero'||k==='malgor'?' spih':''}" src="${k==='hero'?`assets/units/${heroImgName()}.png`:k==='malgor'?'assets/units/malgor.png?b=1797971264':`assets/ui/sp_${k}.png?b=1797971264`}" alt=""><u class="cdn"></u>${k==='hero'?'<em id="hero-lv">1</em>':''}</button>`).join('');
 $('#spells').hidden=!list.length;spellKey='';fit()}
let spellKey='';
function updateSpellBar(){if(!S)return;let k='';
 for(const b of document.querySelectorAll('#spells .sp')){const s=b.dataset.sp;let p=0;
  if(s==='hero'){const h=S.hero;p=h&&h.dead?h.resp/M.heroResp():0;b.classList.toggle('dead',!!(h&&h.dead))}
  else p=S.ch[s]>0?0:S.cd[s]/cdOf(s);
  p=Math.max(0,Math.min(1,p||0));b.style.setProperty('--p',p.toFixed(3));{const left=s==='hero'?(S.hero&&S.hero.dead?S.hero.resp:0):(S.ch[s]>0?0:S.cd[s]),u=b.querySelector('.cdn'),tx=left>0?String(Math.ceil(left)):'';if(u&&u.textContent!==tx){u.textContent=tx;if(!tx&&b.dataset.was){b.classList.remove('ready');void b.offsetWidth;b.classList.add('ready')}b.dataset.was=tx}}b.classList.toggle('on',S.aim===s);b.disabled=S.over||S.paused||(s!=='hero'&&!canCast(s))||(s==='hero'&&S.hero&&S.hero.dead);k+=p;if(s!=='hero'&&s!=='malgor'&&(M.charges()>1||S.ch[s]>1||b.querySelector('em.chg'))){let em=b.querySelector('em.chg');if(!em){em=document.createElement('em');em.className='chg';b.appendChild(em)}if(em.textContent!=String(S.ch[s]))em.textContent=S.ch[s]}}
 if(S.hero){const e=$('#hero-lv');if(e&&e.textContent!=String(S.hero.lvl))e.textContent=S.hero.lvl}}
$('#spells').addEventListener('click',e=>{const b=e.target.closest('.sp');if(!b||b.disabled||!S||S.over)return;const k=b.dataset.sp;
 if(k==='boost'){if(!canCast('boost'))return;sfx('boost');S.boostT=6+SK('s7');useCharge('boost');S.fx.push({ring:1,col:'#ffd65a',x:COLS/2,y:ROWS/2,r:Math.max(COLS,ROWS)*.6,t:0,life:.6});return}
 S.aim=S.aim===k?null:k;S.sel=null;renderPanel()});
// Célzott varázslat vagy hős-mozgatás egy koppintásra
function castAt(x,y){const k=S.aim;S.aim=null;
 if(k==='meteor'){if(!canCast(k))return renderPanel();sfx('meteor');useCharge(k);S.fx.push({meteor:1,x,y,t:0,life:.7,dmg:(80+S.wave*18)*M.meteor()})}
 if(k==='freeze'){if(!canCast(k))return renderPanel();sfx('freeze');puff(x,y,'#dff6ff',14,2.2,.07,.6);useCharge(k);const dur=M.freeze();for(const e of S.enemies)if(!e.gone&&e.under<=0&&Math.hypot(e.x-x,e.y-y)<=1.8)e.frz=dur;S.fx.push({ring:1,col:'#bfefff',x,y,r:1.8,t:0,life:.6})}
 if(k==='hero'&&S.hero&&!S.hero.dead){S.hero.tx=x;S.hero.ty=y;S.hero.tg=null;S.fx.push({ring:1,col:'#e9b6ff',x,y,r:.35,t:0,life:.4})}
 renderPanel()}
function updatePowers(dt){
 if(!S.ch){const n=M.charges();S.ch={meteor:n,freeze:n,boost:n}}
 for(const k in S.cd)if(S.cd[k]>0){S.cd[k]-=dt;if(S.cd[k]<=0){S.cd[k]=0;addCharge(k);if(S.ch[k]<M.charges())S.cd[k]=cdOf(k)}}
 if(S.boostT>0)S.boostT-=dt;
 for(const f of S.fx)if(f.meteor&&!f.hit&&f.t>=f.life*.85){f.hit=1;for(const e of S.enemies)if(!e.gone&&Math.hypot(e.x-f.x,e.y-f.y)<=1.3){hit(e,f.dmg,'spell');if(SK('u7')&&!e.gone){e.sf=Math.max(e.slow>0?e.sf:0,.45);e.slow=3}}S.fx.push({ring:1,col:'#ff8a2a',x:f.x,y:f.y,r:1.3,t:0,life:.45});shake(.45,.25);blastFx(f.x,f.y,1.3);puff(f.x,f.y,'#5a2f1e',8,2,.1,.6);sfx('boom')}
 if(S.hero)updateHero(dt)}

// ---------- Hős ----------
function spawnHero(){const c=LV.castle,m=M.hero();const hp=HERO.hp*m*M.heroRk()*M.heroHp();S.hero={hits:0,x:c.x+c.w/2,y:c.y-.4,tx:c.x+c.w/2,ty:c.y-.9,hp,max:hp,lvl:1,xp:0,cd:0,ab:6,dead:false,resp:0,tg:null,arm:0,hero:true}}
const heroMul=h=>(1+.2*(h.lvl-1))*M.hero()*M.heroRk();
const AURA_R=2.2,heroAuraOn=t=>{const h=S&&S.hero;return !!(h&&!h.dead&&heroRank()>=HAB.aura&&Math.hypot(t.x+.5-h.x,t.y+.5-h.y)<=AURA_R)};
function heroXP(h,amount){if(h.lvl>=5)return;h.xp+=amount;if(h.xp>=HERO.xp[h.lvl-1]){h.lvl++;h.max=HERO.hp*heroMul(h)*M.heroHp();h.hp=h.max;sfx('lvup');S.fx.push({x:h.x,y:h.y-.5,txt:L.lvup,col:'#e9b6ff',t:0,life:1.4,big:1})}}
function heroHit(h,e,amount){const before=e.gone;hit(e,amount,'phys');if(!before&&e.gone)heroXP(h,ED[e.k].rw)}
function updateHero(dt){if(S.hero.sw>0)S.hero.sw-=dt;if(S.hero.hf>0)S.hero.hf-=dt;const h=S.hero;
 if(h.dead){h.resp-=dt;if(h.resp<=0){const c=LV.castle;h.dead=false;h.hp=h.max;h.x=c.x+c.w/2;h.y=c.y-.4;if(LV.heroAt)[h.x,h.y]=LV.heroAt;h.tg=null}return}
 const near=(e,r)=>!e.gone&&!ED[e.k].fly&&e.under<=0&&!(ED[e.k].stealth&&!e.seen)&&Math.hypot(e.x-h.x,e.y-h.y)<=r;
 if(h.tg&&(!near(h.tg,1.1)||Math.hypot(h.tg.x-h.tx,h.tg.y-h.ty)>1.6))h.tg=null;
 if(!h.tg){let best=null,bd=1.1;for(const e of S.enemies){if(!near(e,1.1))continue;const d=Math.hypot(e.x-h.x,e.y-h.y);if(d<bd){bd=d;best=e}}h.tg=best}
 const goal=rvGoal(h,h.tg||{x:h.tx,y:h.ty}),dx=goal.x-h.x,dy=goal.y-h.y,dist=Math.hypot(dx,dy);
 if(h.tg&&dist<.4){if(!h.tg.block||h.tg.block.dead||h.tg.block.tg!==h.tg)h.tg.block=h;h.cd-=dt;if(h.cd<=0){h.cd=1/(M.heroRate?M.heroRate():1);h.sw=.3;meleeFx(h,h.tg);let dm=HERO.d*heroMul(h)*M.heroDmg()*(1+.1*SK('t1'));if(heroRank()>=HAB.strike&&++h.hits%5===0){dm*=3*M.heroRing();S.fx.push({x:h.tg.x,y:h.tg.y-.55,txt:'⚔',col:'#ffe58a',t:0,life:.8,big:1});S.fx.push({ring:1,col:'#ffe58a',x:h.tg.x,y:h.tg.y,r:.5,t:0,life:.3});shake(.15,.08);sfx('crit')}heroHit(h,h.tg,dm)}}
 else if(dist>.03){const st=Math.min(dist,HERO.spd*M.heroSpd()*dt);h.x+=dx/dist*st;h.y+=dy/dist*st}
 if(!h.tg&&h.hp<h.max)h.hp=Math.min(h.max,h.hp+6*dt);
 h.ab-=dt;if(h.ab<=0){const st=heroRank()>=HAB.storm,rr=st?1.8:1.2,list=S.enemies.filter(e=>near(e,rr));if(list.length){h.ab=(st?8:10)*(window.GEAR_AB?GEAR_AB():1);h.spin=st?.7:.4;h.storm=st;sfx('swing');for(const e of list)heroHit(h,e,(st?75*M.heroRing():40)*heroMul(h)*M.heroDmg());S.fx.push({ring:1,col:st?'#ffe58a':'#e9b6ff',x:h.x,y:h.y,r:rr,t:0,life:st?.6:.4});if(st)S.fx.push({ring:1,col:'#fff3c4',x:h.x,y:h.y,r:rr*.6,t:0,life:.45})}else h.ab=.5}
 if(h.spin>0)h.spin-=dt}
// Animált hős mozdulatsorból (sprite sheet): 0-5 séta, 6 harci állás, 7 felhúzás, 8 döfés, 9 visszaállás
const HSHEETS={hr0:{src:'assets/units/hs0-a6.webp?b=1797971264',fw:271,fh:176,fig:171,a6:1,b:'hr0b'},hr0b:{src:'assets/units/hs0-b6.webp?b=1797971264',fw:271,fh:176,fig:171},hr1:{src:'assets/units/hs1-a6.webp?b=1797971264',fw:271,fh:176,fig:158,a6:1,b:'hr1b'},hr1b:{src:'assets/units/hs1-b6.webp?b=1797971264',fw:271,fh:176,fig:158},hr2:{src:'assets/units/hs2-a6.webp?b=1797971264',fw:271,fh:176,fig:166,a6:1,b:'hr2b'},hr2b:{src:'assets/units/hs2-b6.webp?b=1797971264',fw:271,fh:176,fig:166},hr3:{src:'assets/units/hs3-a6.webp?b=1797971264',fw:271,fh:176,fig:169,a6:1,b:'hr3b'},hr3b:{src:'assets/units/hs3-b6.webp?b=1797971264',fw:271,fh:176,fig:169},hr4:{src:'assets/units/hs4-a6.webp?b=1797971264',fw:271,fh:176,fig:168,a6:1,b:'hr4b'},hr4b:{src:'assets/units/hs4-b6.webp?b=1797971264',fw:271,fh:176,fig:168},hr5:{src:'assets/units/hs5-a6.webp?b=1797971264',fw:271,fh:176,fig:156,a6:1,b:'hr5b'},hr5b:{src:'assets/units/hs5-b6.webp?b=1797971264',fw:271,fh:176,fig:156},hr6:{src:'assets/units/hs6-a6.webp?b=1797971264',fw:271,fh:176,fig:163,a6:1,b:'hr6b'},hr6b:{src:'assets/units/hs6-b6.webp?b=1797971264',fw:271,fh:176,fig:163},hr7:{src:'assets/units/hs7-a6.webp?b=1797971264',fw:271,fh:176,fig:164,a6:1,b:'hr7b'},hr7b:{src:'assets/units/hs7-b6.webp?b=1797971264',fw:271,fh:176,fig:164},hr8:{src:'assets/units/hs8-a6.webp?b=1797971264',fw:271,fh:176,fig:169,a6:1,b:'hr8b'},hr8b:{src:'assets/units/hs8-b6.webp?b=1797971264',fw:271,fh:176,fig:169},hr9:{src:'assets/units/hs9-a6.webp?b=1797971264',fw:271,fh:176,fig:164,a6:1,b:'hr9b'},hr9b:{src:'assets/units/hs9-b6.webp?b=1797971264',fw:271,fh:176,fig:164}}; /* hős 12 kockás A lap (0–5 jár, 6 áll, 7 felhúz, 8 lendít, 9 találat, 10–11 vissza) + 6 kockás B lap; A/B támadásonként váltakozik */
const HSIMG={};
HSHEETS.s_soldier={src:'assets/units/ss_soldier.png?b=1797971264',fw:228,fh:175,fig:152};HSHEETS.s_knight={src:'assets/units/ss_knight.png?b=1797971264',fw:254,fh:176,fig:148};HSHEETS.s_berserker={src:'assets/units/ss_berserker.png?b=1797971264',fw:200,fh:173,fig:140};
function hsReady(k){const D=HSHEETS[k];if(!D)return false;let im=HSIMG[D.src];if(!im){im=HSIMG[D.src]=new Image();im.onload=()=>{im.ok=1;const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);im.white=c};im.src=D.src}return !!im.ok}
function heroA6(h,HD,mv,eng,now){/* csak megjelenítés: a találat (h.sw=.3) pillanatát a játéklogika adja */
 if(h.sw>0)h._swOn=1;else if(h._swOn){h._swOn=0;h._ab=!h._ab}
 const useB=h._ab&&HD.b&&hsReady(HD.b),k=useB?HD.b:heroImgName();let f;
 if(h.sw>0){const p=1-h.sw/.3;f=p<.34?3:p<.67?4:5}else if(eng&&h.cd<.12)f=2;else if(eng&&h.cd<.25)f=1;else if(eng)f=0;else f=-1;
 if(f<0)return{k:heroImgName(),f:mv?Math.floor(now/100)%6:6};
 return{k,f:useB?f:6+f}}
function hsFrame(h,mv,eng,now){if(h.sw>0)return (1-h.sw/.3)<.45?8:9;if(eng&&h.cd<.25)return 7;if(eng)return 6;if(mv)return 1+Math.floor(now/120)%4;return 0}
function drawHS(g,k,X,Y,box,flip,f,hf){const D=HSHEETS[k],im=HSIMG[D.src],s=box/D.fig,w=D.fw*s,hh=D.fh*s;g.save();g.translate(X,Y);g.scale(flip,1);g.drawImage(im,f*D.fw,0,D.fw,D.fh,-w/2,-hh,w,hh);if(hf>0&&im.white){g.globalAlpha=Math.min(1,hf*6)*.7;g.drawImage(im.white,f*D.fw,0,D.fw,D.fh,-w/2,-hh,w,hh);g.globalAlpha=1}g.restore()}
function drawHero(now){const h=S.hero;if(!h||h.dead)return;const X=h.x*T,Y=h.y*T,r=T*.2,g=cx;
 {const hk=heroImgName();loadU(hk);USPR.cur=USPR[hk];USPR.curW=USPR.white[hk]}
 if(USPR.cur&&USPR.cur.ok){const dx=h.x-(h._lx??h.x),dy=h.y-(h._ly??h.y);h._lx=h.x;h._ly=h.y;if(Math.abs(dx)>.002)h._f=dx<0?-1:1;const im=USPR.cur,box=T*1.1,mv=Math.hypot(dx,dy)>.001?Math.abs(Math.sin(now/110))*T*.04:0;g.fillStyle='#0005';ell(g,X,Y+r*.95,r*1.2,r*.38);
  if(heroRank()>=HAB.aura&&!(window.TFX&&TFX.ok('aura'))){g.save();const ap=.5+.15*Math.sin(now/400);g.beginPath();g.ellipse(X,Y+r*.9,AURA_R*T,AURA_R*T*.62,0,0,7);g.globalAlpha=ap*.25;g.fillStyle='#ffd65a';g.fill();g.globalAlpha=ap;g.strokeStyle='#ffe58a';g.lineWidth=Math.max(2,T*.06);g.setLineDash([T*.22,T*.14]);g.lineDashOffset=-now/50;g.stroke();g.restore()}
  if(h.spin>0){g.strokeStyle=h.storm?'#fff3c4':'#ffe58acc';g.lineWidth=T*(h.storm?.08:.05);g.beginPath();g.arc(X,Y-r*.6,T*(h.storm?.8:.45),now/50,now/50+4.5);g.stroke();if(h.storm){g.beginPath();g.arc(X,Y-r*.6,T*.55,-now/45,-now/45+3.5);g.stroke()}}
  const eng=!!(h.tg&&!h.tg.gone&&Math.hypot(h.tg.x-h.x,h.tg.y-h.y)<.6);if(hsReady(heroImgName())){const fl=h.tg&&!h.tg.gone&&eng?(h.tg.x<h.x?-1:1):(h._f||1);{const hk=heroImgName(),HD=HSHEETS[hk];if(HD.a6){const r6=heroA6(h,HD,Math.hypot(dx,dy)>.001,eng,now);drawHS(g,r6.k,X,Y+r*1.05,box,fl,r6.f,h.hf)}else drawHS(g,hk,X,Y+r*1.05,box,fl,hsFrame(h,Math.hypot(dx,dy)>.001,eng,now),h.hf)}}else{const P=atkPose(h.cd||0,h.sw||0,.3,eng),tx=h.tg&&!h.tg.gone?h.tg.x-h.x:0,ty=h.tg&&!h.tg.gone?h.tg.y-h.y:0,tl=Math.hypot(tx,ty)||1;g.save();g.translate(X+tx/tl*P.off*T*.9,Y+r*1.05-mv+ty/tl*P.off*T*.9);if(h._f<0)g.scale(-1,1);g.rotate(P.rot);g.scale(2-P.sq,P.sq);g.drawImage(im,-box/2,-box,box,box);if(h.hf>0&&USPR.curW){g.globalAlpha=Math.min(1,h.hf*6)*.7;g.drawImage(USPR.curW,-box/2,-box,box,box);g.globalAlpha=1}g.restore();}
  g.font=`900 ${Math.round(T*.22)}px Nunito,sans-serif`;g.textAlign='center';g.fillStyle='#ffd65a';g.strokeStyle='#000a';g.lineWidth=3;g.strokeText(h.lvl,X+T*.3,Y+r*1.3);g.fillText(h.lvl,X+T*.3,Y+r*1.3);
  const w=T*.5,hh=Math.max(3,T*.07),hy=Y+r*1.05-box*(HSHEETS[heroImgName()]?1.04:.95);g.fillStyle='#000a';g.fillRect(X-w/2,hy,w,hh);g.fillStyle='#d98cff';g.fillRect(X-w/2,hy,w*h.hp/h.max,hh);return}
 g.fillStyle='#0004';ell(g,X,Y+r*.95,r,r*.32);
 g.fillStyle='#8a1f2a';g.beginPath();g.moveTo(X-r*.9,Y-r*.2);g.lineTo(X+r*.9,Y-r*.2);g.lineTo(X+r*1.1,Y+r*1.05);g.lineTo(X-r*1.1,Y+r*1.05);g.fill();
 g.fillStyle='#4a1758';circ(g,X,Y,r);g.fillStyle='#a35bbf';circ(g,X-r*.1,Y-r*.1,r*.82);
 g.fillStyle='#ffd65a';g.beginPath();g.arc(X,Y-r*.2,r*.8,Math.PI,0);g.fill();g.fillRect(X-r*.1,Y-r*1.25,r*.2,r*.4);
 g.fillStyle='#1b1b1b';circ(g,X-r*.3,Y-r*.05,r*.1);circ(g,X+r*.3,Y-r*.05,r*.1);
 const a=h.spin>0?now/40:-.9;g.save();g.translate(X+r*.9,Y);g.rotate(a);g.strokeStyle='#f2f2f2';g.lineWidth=Math.max(2,T*.045);g.beginPath();g.moveTo(0,0);g.lineTo(0,-r*1.9);g.stroke();g.strokeStyle='#ffd65a';g.beginPath();g.moveTo(-r*.35,-r*.3);g.lineTo(r*.35,-r*.3);g.stroke();g.restore();
 g.font=`900 ${Math.round(T*.22)}px Nunito,sans-serif`;g.textAlign='center';g.fillStyle='#ffd65a';g.strokeStyle='#000a';g.lineWidth=3;g.strokeText(h.lvl,X,Y+r*2.1);g.fillText(h.lvl,X,Y+r*2.1);
 const w=T*.5,hh=Math.max(3,T*.07);g.fillStyle='#000a';g.fillRect(X-w/2,Y-r*2.2,w,hh);g.fillStyle='#d98cff';g.fillRect(X-w/2,Y-r*2.2,w*h.hp/h.max,hh)}
function drawMeteor(f){const p=Math.min(1,f.t/(f.life*.85)),sx=f.x+3*(1-p),sy=f.y-5*(1-p),X=sx*T,Y=sy*T,g=cx;
 if(p<1){g.strokeStyle='#ffb347aa';g.lineWidth=T*.18;g.lineCap='round';g.beginPath();g.moveTo(X+T*.9,Y-T*1.5);g.lineTo(X,Y);g.stroke();
  g.fillStyle='#5a2f1e';circ(g,X,Y,T*.26);g.fillStyle='#ff8a2a';circ(g,X-T*.06,Y-T*.06,T*.14);
  g.strokeStyle='#ffffff88';g.lineWidth=2;g.beginPath();g.arc(f.x*T,f.y*T,T*1.3,0,7);g.stroke()}}

// ---------- Bemutatókártyák varázslatokhoz és hőshöz ----------
function introPowers(){
 for(const k of Object.keys(SPELLS))if(SPELLS[k].unlock===CUR&&!SAVE.seen['spell-'+k]){SAVE.seen['spell-'+k]=1;persist();showCard({icon:SPICON[k],col:SPELLS[k].col,kicker:L.newSp,title:L.spn[k],text:L.spd[k]})}
 if(HERO.unlock===CUR&&!SAVE.seen['hero']){SAVE.seen['hero']=1;persist();showCard({icon:SPICON.hero,col:HERO.col,kicker:L.newH,title:L.spn.hero,text:L.spd.hero})}}

// ---------- Drágakő és kovácsműhely ----------
// Győzelem/vereség jutalma; visszaadja a részleteket a kijelzéshez
function awardGems(win){const D=DIFF[diff()],ls=levelSave(LV.id);
 if(!win){const n=GEMS.consol(S.wave);SAVE.gems+=n;return{n,lose:true}}
 const base=GEMS.base(CUR),st=S.stars*GEMS.star,rep=(ls.rank||0)>=D.rank,n=Math.round((base+st)*D.rw*(rep?GEMS.repeat:1));
 SAVE.gems+=n;S.crownB=0;if(D.rank===3&&(ls.rank||0)<3){S.crownB=20;SAVE.gems+=20;SAVE.heroXp=(SAVE.heroXp||0)+60}ls.rank=Math.max(ls.rank||0,D.rank);return{n,base,st,m:D.rw,rep}}
const shopPrice=it=>it.cost[SH(it.id)];
function shopName(it){return it.grp==='tow'?L.fst[it.st][0]:L.shopI[it.id][0]}
function shopDesc(it){return it.grp==='tow'?L.fst[it.st][1](it.st==='chain'?it.v:Math.round(it.v*100)):L.shopI[it.id][1]}
let shopFrom='map';
function openShop(from){shopFrom=from;renderShop();show('shop');
 // első megnyitáskor rövid magyarázat (Reddit-tesztelő javaslata)
 if(!SAVE.seen.forgeX){SAVE.seen.forgeX=1;persist();showCard({icon:'<svg viewBox="0 0 24 24"><path d="M4 10h11l3-3h2v4l-3 2v2H8l-4-3z" fill="#cfd6dc" stroke="#fff" stroke-width="1.2"/><path d="M8 15v4h8v-4" fill="#8a939b" stroke="#fff" stroke-width="1.2"/></svg>',col:'#c98f1c',kicker:L.fgK,title:L.fgT,text:L.fgX})}}
// ===== Kovácsműhely – tornyonkénti műhely (felhasználói látványterv alapján) =====
let fgTab='archer';
function renderShop(){
 txt('#sh-title',L.shop);$('#sh-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;$('#sh-back').setAttribute('aria-label',L.back);
 const done=LEVELS.filter(l=>levelSave(l.id).cleared).length,fc=FORGE_CAP(done),nextAt=FORGE_CAP_AT.find(n=>n>done),k=fgTab,ms=MAST(k),M0=L.mast[k];
 const val=(it,lv)=>it.st==='chain'?`+${lv*it.v}`:`+${Math.round(lv*it.v*100)}%`;
 const track=it=>{const r=SH(it.id),full=r>=it.max,lock=!full&&r>=fc,c=full?0:shopPrice(it),can=!full&&!lock&&SAVE.gems>=c;
  return `<div class="fgtr">${miTile(STICONK[it.st])}<div class="fgt"><b>${shopName(it)}</b><span>${val(it,r)}${full?'':` <em>→</em> <strong>${val(it,r+1)}</strong>`}</span></div>
  <i class="fgem">${Array.from({length:it.max},(_,i)=>`<u class="${i<r?'on':i<fc?'':'cap'}"></u>`).join('')}</i>
  <button class="${can?'primary':''}" data-sh="${it.id}" ${can?'':'disabled'}>${full?L.maxed:lock?'🔒 '+L.capAt(nextAt+1):c+' '+GEMICON}</button></div>`};
 $('#shgrid').innerHTML=`<div class="fgtabs">${Object.keys(FORGE).filter(t=>t!=='light'||CUR_MAX()>=TD.light.unlock).map(t=>`<button class="fgtab${t===k?' on':''}${MAST(t)?' ms':''}" data-tab="${t}"><img src="assets/towers/${t}_3.webp?b=1797971264" alt=""><b>${L.tw[t][0]}</b></button>`).join('')}</div>
  <div class="fgstage"><img class="fgtw" src="assets/towers/${k}_3.webp?b=1797971264" alt=""><i class="fgsp"></i></div>
  <div class="fgtracks">${SHOP.filter(i=>i.tw===k).map(track).join('')}</div>
  <div class="fgmast${ms?' on':''}"><i class="fgml">${ms?'★':'🔒'}</i><div><h4>${L.mastT}${ms?` <em>${L.mastOn}</em>`:''}</h4><p>${ms?'':`${L.mastReq} → `}<b>${M0[0]}:</b> ${M0[1]}</p></div><img src="assets/towers/${k}_3.webp?b=1797971264" alt=""></div>`}
$('#shgrid').addEventListener('click',e=>{const tb=e.target.closest('[data-tab]');if(tb){fgTab=tb.dataset.tab;renderShop();return}
 const b=e.target.closest('[data-sh]');if(!b||b.disabled)return;const it=SHOP.find(x=>x.id===b.dataset.sh),c=shopPrice(it);
 if(SH(it.id)<it.max&&SAVE.gems>=c&&!(it.grp==='tow'&&SH(it.id)>=FORGE_CAP(LEVELS.filter(l=>levelSave(l.id).cleared).length))){const wasM=MAST(it.tw);SAVE.gems-=c;SAVE.shop[it.id]=SH(it.id)+1;persist();sfx('clash');renderShop();
  const st=$('.fgstage');if(st){st.classList.remove('hit');void st.offsetWidth;st.classList.add('hit')}
  if(!wasM&&MAST(it.tw))showCard({icon:'<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="#ffd65a" stroke="#fff" stroke-width="1.3"/></svg>',col:'#7a2a8a',kicker:L.mastT,title:L.mast[it.tw][0],text:L.mast[it.tw][1]})}});
// ===== Hős menü =====
const GICON={h_sword:'<path d="M15.5 2.5l2 2-8 8-2-2z" fill="currentColor"/><path d="M5 11l4 4M3 17l3-3M4.5 12.5l3 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 h_armor:'<path d="M10 2.5l6 2.2v4.6c0 4-2.6 6.9-6 8.2-3.4-1.3-6-4.2-6-8.2V4.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 5.5v9M6.8 9h6.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
 h_boots:'<path d="M6 2.5h5v8.5l5 2.5c1 .5 1.5 1.3 1.5 2.5V17H4.5L6 11z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M2 8h3M1.5 11h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 h_ring:'<circle cx="10" cy="12.5" r="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7.5 4.5L10 2l2.5 2.5L10 7z" fill="currentColor"/>',
 spin:'<path d="M10 3a7 7 0 1 1-6.6 4.7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M3 3.5l.4 4.2 4-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
 strike:'<path d="M11 1.5L5 11h4l-1 7.5 7-10.5h-4.5z" fill="currentColor"/>',
 aura:'<circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M10 5l1.5 3.2 3.5.4-2.6 2.3.8 3.4L10 12.5l-3.2 1.8.8-3.4L5 8.6l3.5-.4z" fill="currentColor"/>',
 storm:'<path d="M10 10l7-6M10 10l-7-6M10 10l7 6M10 10l-7 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="10" r="2.5" fill="currentColor"/>'};
const gsvg=k=>`<svg viewBox="0 0 20 20">${GICON[k]}</svg>`;
let heroFrom='map';
function openHero(from){heroFrom=from;renderHeroScr();show('hero');$('#hero .mapscroll').scrollTop=0;requestAnimationFrame(centerRank)}
function centerRank(){const rr=$('#hrwrap .hrranks'),cr=rr&&rr.querySelector('.cur');if(cr)rr.scrollLeft=cr.offsetLeft-rr.offsetLeft-rr.clientWidth/2+cr.offsetWidth/2}
function heroStats(){const m=M.hero()*M.heroRk();return{hp:Math.round(HERO.hp*m*M.heroHp()),d:Math.round(HERO.d*m*M.heroDmg()*(1+.1*SK('t1'))),spd:Math.round(M.heroSpd()*100),resp:M.heroResp()}}
const CUR_MAX=()=>{let n=0;LEVELS.forEach((l,i)=>{if(levelSave(l.id).cleared)n=i+1});return n};
function renderHeroScr(){const H=L.hro,x=SAVE.heroXp||0,r=heroRank(),lv=heroLv(),a=HLV[lv],b=HLV[lv+1],p=b?(x-a)/(b-a):1,st=heroStats(),nx=r<9;
 txt('#hr-title',L.hro.title);$('#hr-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;$('#hr-back').setAttribute('aria-label',L.back);
 const gv=(id,lv)=>!lv?'0':id==='h_boots'?`+${lv*15}% · −${lv*2}s`:`+${lv*15}%`;
 const gear=SHOP.filter(i=>i.grp==='hero').map(it=>{const lv=SH(it.id),full=lv>=it.max,c=full?0:shopPrice(it),can=!full&&SAVE.gems>=c;
  return `<div class="fgtr hg"><i class="mit">${gsvg(it.id)}</i><div class="fgt"><b>${L.shopI[it.id][0]}</b><span>${gv(it.id,lv)}${full?'':` <em>→</em> <strong>${gv(it.id,lv+1)}</strong>`}</span><small>${L.shopI[it.id][1]}</small></div>
  <i class="fgem">${Array.from({length:it.max},(_,i)=>`<u class="${i<lv?'on':''}"></u>`).join('')}</i>
  <button class="${can?'primary':''}" data-hg="${it.id}" ${can?'':'disabled'}>${full?L.maxed:c+' '+GEMICON}</button></div>`}).join('');
 const AB=[['spin',0],['strike',HAB.strike],['aura',HAB.aura],['storm',HAB.storm]];
 const ab=`<div class="hrabs">${AB.map(([k,at])=>{const on=r>=at;return `<button class="tn tn-one hab ${on?'st-max':'st-lock'}" data-hab="${k}"><i class="tic">${gsvg(k)}${on?'':'<u class="pad">🔒</u>'}</i><b>${H.ab[k][0]}</b><small>${on?L.activeL||'✔':L.ranks[at]}</small></button>`}).join('')}</div>`;
 $('#hrwrap').innerHTML=`<div class="hrstage"><img src="assets/units/hr-menu-${r}.webp?b=1797971264" alt="" onerror="this.onerror=null;this.src='assets/units/hr${r}.png?b=1797971264'">${nx?`<div class="hrnext"><img src="assets/units/hr${r+1}.png" alt=""><small>${H.next}<br>${L.ranks[r+1]}</small></div>`:''}</div>
 <div class="hrname"><b>${L.ranks[r]}</b><small>${lvTxt(lv+1,HLV.length)}</small></div>
 <div class="hrxp"><div class="row"><span>XP</span><span>${b?`${x} / ${b}`:`${x} · ${L.maxed}`}</span></div><i class="xpbar"><u style="width:${Math.round(p*100)}%"></u></i></div>
 <div class="hrranks">${L.ranks.slice(0,10).map((_,i)=>`<figure class="${i===r?'cur':i<r?'past':''}"><img src="assets/units/hr${i}.png?b=1797971264" alt="" loading="lazy"><figcaption>${L.ranks[i]}</figcaption></figure>`).join('')}</div>
 ${CUR_MAX()<HERO.unlock?`<p class="hrlock">${H.locked(HERO.unlock+1)}</p>`:''}
 <section class="hrsec"><h3>${H.stats}</h3><div class="hrstats"><div><b>${st.hp}</b><span>${H.hp}</span></div><div><b>${st.d}</b><span>${L.dmg}</span></div><div><b>${st.spd}%</b><span>${H.spd}</span></div><div><b>${st.resp}s</b><span>${H.resp}</span></div></div></section>
 <section class="hrsec"><h3>${H.gear}</h3><div class="fgtracks">${gear}</div></section>
 <section class="hrsec"><h3>${H.abs}</h3>${ab}</section>
 <p class="hrtip">${H.tip}</p>`;
 centerRank()}
$('#hrwrap').addEventListener('click',e=>{const hb=e.target.closest('[data-hab]');if(hb){const k=hb.dataset.hab,at={spin:0,strike:HAB.strike,aura:HAB.aura,storm:HAB.storm}[k],on=heroRank()>=at,H=L.hro;
  $('#hrpop').innerHTML=`<div class="pcard uq"><button class="px" aria-label="${L.back}">✕</button><i class="pic">${gsvg(k)}</i><h4>${H.ab[k][0]}</h4><em class="ptag">${L.hro.abs}</em><p class="pd">${H.ab[k][1]}</p>
   <p class="prq ${on?'ok':''}">${on?(L.activeL||'✔')+' ✔':'🔒 '+H.from(L.ranks[at])}</p><button class="pok primary">${L.okL||'OK'}</button></div>`;$('#hrpop').hidden=false;return}
 const b=e.target.closest('[data-hg]');if(!b||b.disabled)return;const it=SHOP.find(x=>x.id===b.dataset.hg),c=shopPrice(it);
 if(SH(it.id)<it.max&&SAVE.gems>=c){SAVE.gems-=c;SAVE.shop[it.id]=SH(it.id)+1;persist();sfx('build');const sc=$('#hero .mapscroll'),y=sc.scrollTop;renderHeroScr();sc.scrollTop=y}});
$('#hrpop').addEventListener('click',e=>{if(e.target.id==='hrpop'||e.target.closest('.px,.pok'))$('#hrpop').hidden=true});
$('#hr-back').addEventListener('click',()=>{$('#hrpop').hidden=true;if(heroFrom==='menu'){renderMenu();show('menu')}else if(heroFrom==='vil')openVillage();else openMap()});
$('#sh-back').addEventListener('click',()=>{if(shopFrom==='menu'){renderMenu();show('menu')}else if(shopFrom==='vil')openVillage();else openMap()});
