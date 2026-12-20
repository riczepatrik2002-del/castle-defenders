// Teljes játékosút: normál kampány → nehéz kampány → drágakőgyűjtés, amíg minden ki nincs maxolva
window.JOURNEY=function(skill,opts){opts=opts||{};BOT.skill=skill;wipeSave();const log=[];let time=0,plays=0;
 const SK_ORDER=['r0','e1','t1','t2','u3','e4','u1','t3','u6','r0','r0','t1','t2','t4','s1','a1','e1','e2','t1','t2','s3','e4','a2','e3','s1','e1','e4','s5','t3','t4','e2','s3','a1','a2','s1','s3','a3','e3','s5','u7','ux'];
 const PRI=['t1','t2','r0','e1','t7','t5','t6','e5','e6','t3','t4','a2','a1','s1','s3','e4','a4','a3','s6','s8','e2','e7','a5','a6','s7','e3','s5'];
 const cst=(id)=>{const s=SKILLS.find(x=>x.id===id);return typeof costAt==='function'?costAt(s,SK(id)):s.cost};
 const ok=id=>{const s=SKILLS.find(x=>x.id===id);return s&&SK(id)<s.max&&(typeof nodeState!=='function'||['avail','own'].includes(nodeState(id)))};
 const spend=()=>{for(const id of SK_ORDER){if(ok(id)&&freeStars()>=cst(id))SAVE.skills[id]=SK(id)+1}
  for(let g=0;g<400;g++){let b=null;for(const id of PRI)if(ok(id)&&freeStars()>=cst(id)&&(!b||cst(id)<cst(b)))b=id;if(!b)break;SAVE.skills[b]=SK(b)+1}
  for(;;){const fc=FORGE_CAP(LEVELS.filter(l=>levelSave(l.id).cleared).length);let best=null,bc=1e9;for(const it of SHOP){if(SH(it.id)>=it.max||(it.grp==='tow'&&SH(it.id)>=fc))continue;const c=shopPrice(it);if(c<bc){bc=c;best=it}}if(!best||SAVE.gems<bc)break;SAVE.gems-=bc;SAVE.shop[best.id]=SH(best.id)+1}};
 const shopDone=()=>SHOP.every(it=>SH(it.id)>=it.max);
 const run=(i,d)=>{const r=BOT.play(i,d);time+=r.time+20;plays++;spend();return r};
 for(const d of['normal','hard']){for(let i=0;i<LEVELS.length;i++){let tries=0,r;do{r=run(i,d);tries++}while(!r.win&&tries<8);
   log.push(`${d[0]}${i+1}:${r.win?'W'+r.stars:'L'}${tries>1?'x'+tries:''}`)}
  log.push(`| ${d} end: ${Math.round(time/60)}min stars ${totalStars()} lvl ${typeof cmdLevel==='function'?cmdLevel().l:'-'} spent ${spentStars()} rank ${heroRank()} gems ${SAVE.gems} shop ${SHOP.reduce((a,it)=>a+SH(it.id),0)}/${SHOP.reduce((a,it)=>a+it.max,0)} |`)}
 // drágakőgyűjtés: a legjobb drágakő/idő arányú nehéz pálya ismétlése
 let farm=0;while(!shopDone()&&farm<200){let bi=0,br=0;for(let i=0;i<LEVELS.length;i++){const est=(GEMS.base(i)+3*GEMS.star)*2*GEMS.repeat/((LEVELS[i].waves.length*45)+20);if(est>br){br=est;bi=i}}
  const r=run(bi,'hard');if(r.win)farm++;else farm+=.2}
 log.push(`| farm plays ${Math.round(farm)} | TOTAL ${plays} plays, ${Math.round(time/60)} min at 1x, ${Math.round(time/120)} min at 2x, ${(time/3600).toFixed(1)} h`);
 return log.join(' ')};
