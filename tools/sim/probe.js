window.PROBE=function(skill,targets){BOT.skill=skill;wipeSave();
 const SK_ORDER=['r0','e1','t1','t2','u3','e4','u1','t3','u6','r0','r0','t1','t2','t4','s1','a1','e1','e2','t1','t2','s3','e4','a2','e3','s1','e1','e4','s5','t3','t4','e2','s3','a1','a2','s1','s3','a3','e3','s5','u7','ux'];
 const spend=()=>{for(const id of SK_ORDER){const s=SKILLS.find(x=>x.id===id);if(SK(id)<s.max&&freeStars()>=s.cost)SAVE.skills[id]=SK(id)+1}
  for(;;){const fc=FORGE_CAP(LEVELS.filter(l=>levelSave(l.id).cleared).length);let best=null,bc=1e9;for(const it of SHOP){if(SH(it.id)>=it.max||(it.grp==='tow'&&SH(it.id)>=fc))continue;const c=shopPrice(it);if(c<bc){bc=c;best=it}}if(!best||SAVE.gems<bc)break;SAVE.gems-=bc;SAVE.shop[best.id]=SH(best.id)+1}};
 const out=[];const mx=Math.max(...targets);
 for(let i=0;i<=mx;i++){let r,t=0;do{r=BOT.play(i,'normal');t++;spend()}while(!r.win&&t<8);
  if(targets.includes(i))out.push(`${i+1}:${r.win?'W'+r.stars:'L w'+r.wave+'/'+r.waves}x${t}`);
  if(!r.win){const s=levelSave(LEVELS[i].id);s.cleared=1;s.stars=1}}
 return out.join(' ')};
