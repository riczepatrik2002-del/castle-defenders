// Robotjátékos a kiegyensúlyozáshoz (nem része a játéknak).
// "Átlagos" játékos: ésszerű helyekre épít, fejleszt, néha varázsol, de nem optimalizál tökéletesen.
window.BOT={
 skill:1,
 realRandom:Math.random,
 rng(seed){let x=seed*9301+49297;return()=>{x=(x*16807)%2147483647;return(x&0xffffff)/0x1000000}}, // 1 = átlagos; <1 rosszabb (több hibás döntés), >1 ügyesebb
 order(){const fly=LV.waves.some(w=>/[bd]\d/.test(typeof w==='string'?w:JSON.stringify(w))||/bat|dragon/.test(JSON.stringify(w)));
  const has=k=>CUR>=TD[k].unlock;
  const o=['archer','archer','cannon'];if(has('mage'))o.push('mage');o.push('archer');if(has('barracks'))o.push('barracks');
  if(fly&&has('ballista'))o.push('ballista');o.push('cannon');if(has('lightning'))o.push('lightning');if(has('mage'))o.push('mage');if(fly&&has('ballista'))o.push('ballista');
  return o},
 cover(k,x,y){const r=TD[k].lv[0].r*M.rng({k,x,y});let n=0;for(const p of ROADPTS)if(Math.hypot(p.x-x-.5,p.y-y-.5)<=r)n++;return n},
 bestTile(k){let best=null,bs=0;for(const{x,y}of SPOTS){if(S.towers.some(t=>t.x==x&&t.y==y))continue;
   const c=this.cover(k,x,y);if(c<1)continue;const s=c*(this.skill>=1?1:.3+Math.random()*1.4);if(s>bs){bs=s;best=[x,y]}}return best},
 build(k){const c=M.price(TD[k].cost);if(S.gold<c)return false;const p=this.bestTile(k);if(!p)return false;
  S.gold-=c;const t={k,x:p[0],y:p[1],l:0,br:0,cd:0,a:0,spent:c,mode:'first'};if(k==='barracks')setupBarracks(t);S.towers.push(t);return true},
 upgrade(){let best=null,bc=1e9;for(const t of S.towers){if(t.l>=Math.min(3,TOWER_CAP(CUR)))continue;const d=TD[t.k],c=M.price(t.l<2?d.up[t.l]:d.br);if(c<bc){bc=c;best=t}}
  if(!best||S.gold<bc)return false;S.gold-=bc;best.spent+=bc;
  if(best.l<2)best.l++;else{best.l=3;best.br={archer:1,cannon:0,mage:0,lightning:0,barracks:0,ballista:LV.waves.join().match(/d1/)?0:1}[best.k]}
  if(best.k==='barracks')setupBarracks(best);return true},
 cluster(r){let best=null,bn=0;for(const e of S.enemies){if(e.gone)continue;let n=0;for(const o of S.enemies)if(!o.gone&&Math.hypot(o.x-e.x,o.y-e.y)<=r)n++;if(n>bn){bn=n;best=e}}return[best,bn]},
 act(){const o=this.order();this.i=this.i||0;
  // kevésbé ügyes játékos: néha más tornyot választ, és tartalékol a pénzzel
  if(this.skill<1&&Math.random()<.4)this.i+=1+Math.floor(Math.random()*3);
  if(this.skill<1&&Math.random()<.5)return;
  // építés vagy fejlesztés: kezdetben főleg építés, később inkább fejlesztés
  for(let k=0;k<3;k++){const want=4+Math.floor(S.wave*.6);
   if(S.towers.length<want){const nk=o[this.i%o.length];if(this.build(nk)){this.i++;continue}}
   if(this.skill<1&&S.gold<160)break;if(!this.upgrade())break}
  // varázslatok (átlagos játékos: csak ha sok ellenség van együtt)
  if(spellOn('meteor')&&canCast('meteor')){const[e,n]=this.cluster(1.3);if(e&&n>=(this.skill<1?8:5)){S.aim='meteor';castAt(e.x,e.y)}}
  if(this.skill<1)return;
  if(spellOn('freeze')&&canCast('freeze')){const[e,n]=this.cluster(1.8);if(e&&n>=6){S.aim='freeze';castAt(e.x,e.y)}}
  if(spellOn('boost')&&canCast('boost')&&(S.enemies.length>=12||S.enemies.some(e=>ED[e.k].boss))){S.boostT=6;useCharge('boost')}},
 // Valós játékos-előrehaladás a pálya előtt: az előző pályák csillagai (skillfa), drágakövei (kovács) és hős-XP-je
 progress(i,st=2){for(let j=0;j<i;j++){const ls=levelSave(LEVELS[j].id);ls.cleared=true;ls.stars=st;ls.best=99;
   SAVE.gems+=Math.round(GEMS.base(j)+st*GEMS.star);SAVE.heroXp=(SAVE.heroXp||0)+heroXpFor(j,true,'normal',false);
   const nw=(LEVELS[j].waves||[]).length||12;SAVE.glory=(SAVE.glory||0)+Math.round(4*nw+(30+3*j)*(1+.25*st))}SAVE.glv2=1;
  // skillfa: körbe az ágakon, mindig a legolcsóbb elérhető csomópont
  for(let g=0;g<200;g++){let best=null,bc=1e9;for(const s of SKILLS){const st2=nodeState(s.id);if(st2!=='avail'&&st2!=='own')continue;
     if(PAIR_OF[s.id]&&s.id>PAIR_OF[s.id]&&SK(PAIR_OF[s.id])===0&&nodeState(PAIR_OF[s.id])!=='excl')continue;const c=costAt(s,SK(s.id))+SK(s.id)*.01;if(c<bc){bc=c;best=s}}
   if(!best||freeStars()<Math.floor(bc))break;SAVE.skills[best.id]=SK(best.id)+1}
  // kovács: legolcsóbb fejlesztés a használt tornyokra és a hősre
  const use=new Set(Object.keys(TD).filter(k=>TD[k].unlock<=i&&k!=='light'));
  for(let g=0;g<400;g++){let best=null,bc=1e9;for(const it of SHOP){if(it.tw&&!use.has(it.tw))continue;if(!it.tw&&it.grp!=='hero')continue;const lv=SH(it.id);if(lv>=it.max)continue;const c=it.cost[lv];if(c<bc){bc=c;best=it}}
   if(!best||SAVE.gems<bc)break;SAVE.gems-=bc;SAVE.shop[best.id]=SH(best.id)+1}},
 // Egy pálya lejátszása gyorsítva; visszaadja az eredményt és a játékidőt (mp, 1× sebességen)
 play(i,dname){SAVE.settings.diff=dname;SAVE.settings.auto=true;SAVE.settings.autoT=15;
  for(const k of Object.keys(TD))SAVE.seen['tower-'+k]=1;for(const k of BOOK_TYPES)SAVE.seen[k]=1;for(const k of['spell-meteor','spell-freeze','spell-boost','hero'])SAVE.seen[k]=1;
  startGame(i);S.paused=true;this.i=0;const dt=1/30;let t=0,ta=0;
  this.act();startWave();
  const every=this.skill<1?1.5:.5;Math.random=this.rng(i*7+(dname.length));
  while(!S.over&&t<4000){update(dt);t+=dt;ta+=dt;if(ta>=every){ta=0;this.act()}}
  Math.random=this.realRandom;
  return{win:!!S.win,lives:S.lives,max:S.maxLives,stars:S.win?S.stars:0,wave:S.wave,waves:MAXW,time:Math.round(t),gems:(S.gemR||{}).n||0}}
};
