window.NORMAL=function(skill,hp,ramp){if(!window.LG){window.LG=[];const s0=spawn;spawn=function(k){const r=s0.apply(this,arguments);if(ED[k].lord)LG.push(S.enemies.at(-1));return r}}BOT.skill=skill;wipeSave();
 const PRI=['t1','t2','r0','e1','t7','t5','t6','e5','e6','t3','t4','a2','a1','s1','s3','e4','a4','a3','s6','s8','e2','e7','a5','a6','s7','e3','s5'];
 const cst=(id)=>{const s=SKILLS.find(x=>x.id===id);return typeof costAt==='function'?costAt(s,SK(id)):s.cost};
 const ok=id=>{const s=SKILLS.find(x=>x.id===id);return s&&SK(id)<s.max&&(typeof nodeState!=='function'||['avail','own'].includes(nodeState(id)))};
 const spend=()=>{for(let g=0;g<400;g++){let b=null;for(const id of PRI)if(ok(id)&&freeStars()>=cst(id)&&(!b||cst(id)<cst(b)))b=id;if(!b)break;SAVE.skills[b]=SK(b)+1}
  for(;;){const fc=FORGE_CAP(LEVELS.filter(l=>levelSave(l.id).cleared).length);let best=null,bc=1e9;for(const it of SHOP){if(SH(it.id)>=it.max||(it.grp==='tow'&&SH(it.id)>=fc))continue;const c=shopPrice(it);if(c<bc){bc=c;best=it}}if(!best||SAVE.gems<bc)break;SAVE.gems-=bc;SAVE.shop[best.id]=SH(best.id)+1}};
 const out=[];for(let i=0;i<LEVELS.length;i++){let r,t=0;do{if(hp)DIFF.normal.hp=hp+(ramp||0)*i;r=BOT.play(i,'normal');t++;spend()}while(!r.win&&t<6);
  const lg=window.LG&&LG[0];out.push(`${i+1}:${r.win?r.lives+'/'+r.max:'L'+r.wave}${t>1?'x'+t:''}${lg?'[lord '+Math.round(100*lg.d/lg.r.TOTAL)+'%]':''}`);if(window.LG)LG.length=0;if(!r.win){const s=levelSave(LEVELS[i].id);s.cleared=1;s.stars=1}}
 return out.join(' ')};
