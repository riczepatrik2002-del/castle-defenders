// Várvédők – skill tree, varázslatok, hős, nehézség
// ---------- Skill tree ----------
const SK=id=>SAVE.skills[id]||0;
const SH=id=>SAVE.shop[id]||0;
const spentStars=()=>SKILLS.reduce((a,s)=>a+SK(s.id)*s.cost,0);
const freeStars=()=>totalStars()-spentStars();
const diff=()=>DIFF[SAVE.settings.diff]?SAVE.settings.diff:'normal';
// Szorzók, amiket a játék a skillek és a varázslatok alapján használ
const FL=(k,i)=>SH(`f_${k}_${i}`);
const M={
 dmg:t=>(TD[t.k].dt==='phys'?1+.06*SK('t1'):1+.06*SK('t2'))*(t.k==='barracks'?(1+.1*FL('barracks',1))*(1+.05*SK('a2')):1+.08*FL(t.k,0)),
 rng:t=>(1+.06*SK('t3'))*(t&&FORGE[t.k][1].st==='rng'?1+.06*FL(t.k,1):1),
 rate:t=>(1+.05*SK('t4'))*(t&&t.k==='archer'?1+.06*FL('archer',2):1)*(S&&S.boostT>0?1.5:1),
 splash:()=>1+.1*FL('cannon',1),
 crit:()=>.05*FL('cannon',2),
 effect:()=>1+.1*FL('mage',2),
 chain:()=>FL('lightning',1),
 stun:()=>.07*FL('lightning',2),
 solHp:()=>(1+.1*FL('barracks',0))*(1+.05*SK('a1')),
 solResp:()=>(1-.1*FL('barracks',2))*(1-.05*SK('a3')),
 pierce:()=>1+.12*FL('ballista',2),
 price:n=>Math.round(n*(1-.05*SK('e2'))),
 sell:()=>.7+.1*SK('e3'),
 gold:()=>Math.round((LV.gold+15*SK('e1'))*DIFF[diff()].gold),
 lives:()=>LV.lives+2*SK('e4'),
 meteor:()=>1+.05*SK('s1'),
 freeze:()=>3,
 cd:()=>1-.05*SK('s3'),
 charges:()=>1+SK('s5'),
 hero:()=>1,
 heroHp:()=>1+.15*SH('h_armor'),heroDmg:()=>1+.15*SH('h_sword'),heroSpd:()=>1+.15*SH('h_boots'),heroResp:()=>12-2*SH('h_boots'),
 loot:n=>n
};
const range=t=>stat(t).r*M.rng(t)*(S&&S.storm>0?.7:1);

function renderSkills(){
 txt('#sk-title',L.skills);txt('#sk-pts',L.ptsL(freeStars()));txt('#sk-reset',L.resetSk);$('#sk-back').setAttribute('aria-label',L.back);
 $('#skgrid').innerHTML=['tow','eco','army','abl'].map(br=>`<section class="skbr"><h3>${L.skBr[br]}</h3>${SKILLS.filter(s=>s.br===br).map(s=>{const r=SK(s.id),full=r>=s.max,can=!full&&freeStars()>=s.cost;
  return `<div class="skrow"><div class="skt"><b>${L.sk[s.id][0]}</b><span>${L.sk[s.id][1]}</span><i class="pips">${Array.from({length:s.max},(_,i)=>`<u class="${i<r?'on':''}"></u>`).join('')}</i></div>
  <button class="${can?'primary':''}" data-sk="${s.id}" ${can?'':'disabled'}>${full?L.maxed:`+ ${s.cost}★`}</button></div>`}).join('')}</section>`).join('');
 $('#sk-reset').disabled=spentStars()===0}
let skFrom='map';
function openSkills(from){skFrom=from;renderSkills();show('skills')}
$('#skgrid').addEventListener('click',e=>{const b=e.target.closest('[data-sk]');if(!b||b.disabled)return;const s=SKILLS.find(x=>x.id===b.dataset.sk);
 if(SK(s.id)<s.max&&freeStars()>=s.cost){SAVE.skills[s.id]=SK(s.id)+1;persist();renderSkills()}});
$('#sk-reset').addEventListener('click',()=>{SAVE.skills={};persist();renderSkills()});
$('#sk-back').addEventListener('click',()=>{if(skFrom==='menu'){renderMenu();show('menu')}else openMap()});

// ---------- Varázslatok ----------
// Töltési idő: alapérték, csökkenti a skill és a kovácsműhely varázskönyve
const cdOf=k=>SPELLS[k].cd*M.cd();
// Töltetek: egy varázslat annyiszor használható, ahány töltete van; a töltetek egyenként töltődnek vissza
const canCast=k=>S.ch&&S.ch[k]>0;
function useCharge(k){S.ch[k]--;if(S.cd[k]<=0)S.cd[k]=cdOf(k)}
const spellOn=k=>k==='hero'?CUR>=HERO.unlock:CUR>=SPELLS[k].unlock;
function renderSpells(){const list=['meteor','freeze','boost','hero'].filter(spellOn);
 $('#spells').innerHTML=list.map(k=>`<button class="sp" data-sp="${k}" style="--c:${k==='hero'?HERO.col:SPELLS[k].col}" aria-label="${L.spn[k]}" title="${L.spn[k]}"><img class="spi${k==='hero'?' spih':''}" src="${k==='hero'?`assets/units/${heroImgName()}.png`:`assets/ui/sp_${k}.png`}" alt=""><u class="cdn"></u>${k==='hero'?'<em id="hero-lv">1</em>':''}</button>`).join('');
 $('#spells').hidden=!list.length;spellKey='';fit()}
let spellKey='';
function updateSpellBar(){if(!S)return;let k='';
 for(const b of document.querySelectorAll('#spells .sp')){const s=b.dataset.sp;let p=0;
  if(s==='hero'){const h=S.hero;p=h&&h.dead?h.resp/M.heroResp():0;b.classList.toggle('dead',!!(h&&h.dead))}
  else p=S.ch[s]>0?0:S.cd[s]/cdOf(s);
  p=Math.max(0,Math.min(1,p||0));b.style.setProperty('--p',p.toFixed(3));{const left=s==='hero'?(S.hero&&S.hero.dead?S.hero.resp:0):(S.ch[s]>0?0:S.cd[s]),u=b.querySelector('.cdn'),tx=left>0?String(Math.ceil(left)):'';if(u&&u.textContent!==tx){u.textContent=tx;if(!tx&&b.dataset.was){b.classList.remove('ready');void b.offsetWidth;b.classList.add('ready')}b.dataset.was=tx}}b.classList.toggle('on',S.aim===s);b.disabled=S.over||S.paused||(s!=='hero'&&!canCast(s))||(s==='hero'&&S.hero&&S.hero.dead);k+=p;if(s!=='hero'&&M.charges()>1){let em=b.querySelector('em.chg');if(!em){em=document.createElement('em');em.className='chg';b.appendChild(em)}if(em.textContent!=String(S.ch[s]))em.textContent=S.ch[s]}}
 if(S.hero){const e=$('#hero-lv');if(e&&e.textContent!=String(S.hero.lvl))e.textContent=S.hero.lvl}}
$('#spells').addEventListener('click',e=>{const b=e.target.closest('.sp');if(!b||b.disabled||!S||S.over)return;const k=b.dataset.sp;
 if(k==='boost'){if(!canCast('boost'))return;sfx('boost');S.boostT=6;useCharge('boost');S.fx.push({ring:1,col:'#ffd65a',x:COLS/2,y:ROWS/2,r:Math.max(COLS,ROWS)*.6,t:0,life:.6});return}
 S.aim=S.aim===k?null:k;S.sel=null;renderPanel()});
// Célzott varázslat vagy hős-mozgatás egy koppintásra
function castAt(x,y){const k=S.aim;S.aim=null;
 if(k==='meteor'){if(!canCast(k))return renderPanel();sfx('meteor');useCharge(k);S.fx.push({meteor:1,x,y,t:0,life:.7,dmg:(80+S.wave*18)*M.meteor()})}
 if(k==='freeze'){if(!canCast(k))return renderPanel();sfx('freeze');puff(x,y,'#dff6ff',14,2.2,.07,.6);useCharge(k);const dur=M.freeze();for(const e of S.enemies)if(!e.gone&&e.under<=0&&Math.hypot(e.x-x,e.y-y)<=1.8)e.frz=dur;S.fx.push({ring:1,col:'#bfefff',x,y,r:1.8,t:0,life:.6})}
 if(k==='hero'&&S.hero&&!S.hero.dead){S.hero.tx=x;S.hero.ty=y;S.hero.tg=null;S.fx.push({ring:1,col:'#e9b6ff',x,y,r:.35,t:0,life:.4})}
 renderPanel()}
function updatePowers(dt){
 if(!S.ch){const n=M.charges();S.ch={meteor:n,freeze:n,boost:n}}
 for(const k in S.cd)if(S.cd[k]>0){S.cd[k]-=dt;if(S.cd[k]<=0){S.cd[k]=0;S.ch[k]=Math.min(M.charges(),S.ch[k]+1);if(S.ch[k]<M.charges())S.cd[k]=cdOf(k)}}
 if(S.boostT>0)S.boostT-=dt;
 for(const f of S.fx)if(f.meteor&&!f.hit&&f.t>=f.life*.85){f.hit=1;for(const e of S.enemies)if(!e.gone&&Math.hypot(e.x-f.x,e.y-f.y)<=1.3)hit(e,f.dmg,'spell');S.fx.push({ring:1,col:'#ff8a2a',x:f.x,y:f.y,r:1.3,t:0,life:.45});shake(.45,.25);blastFx(f.x,f.y,1.3);puff(f.x,f.y,'#5a2f1e',8,2,.1,.6);sfx('boom')}
 if(S.hero)updateHero(dt)}

// ---------- Hős ----------
function spawnHero(){const c=LV.castle,m=M.hero();S.hero={x:c.x+c.w/2,y:c.y-.4,tx:c.x+c.w/2,ty:c.y-.9,hp:HERO.hp*m*M.heroHp(),max:HERO.hp*m*M.heroHp(),lvl:1,xp:0,cd:0,ab:6,dead:false,resp:0,tg:null,arm:0,hero:true}}
const heroMul=h=>(1+.2*(h.lvl-1))*M.hero();
function heroXP(h,amount){if(h.lvl>=5)return;h.xp+=amount;if(h.xp>=HERO.xp[h.lvl-1]){h.lvl++;h.max=HERO.hp*heroMul(h)*M.heroHp();h.hp=h.max;sfx('lvup');S.fx.push({x:h.x,y:h.y-.5,txt:L.lvup,col:'#e9b6ff',t:0,life:1.4,big:1})}}
function heroHit(h,e,amount){const before=e.gone;hit(e,amount,'phys');if(!before&&e.gone)heroXP(h,ED[e.k].rw)}
function updateHero(dt){if(S.hero.sw>0)S.hero.sw-=dt;if(S.hero.hf>0)S.hero.hf-=dt;const h=S.hero;
 if(h.dead){h.resp-=dt;if(h.resp<=0){const c=LV.castle;h.dead=false;h.hp=h.max;h.x=c.x+c.w/2;h.y=c.y-.4;h.tg=null}return}
 const near=(e,r)=>!e.gone&&!ED[e.k].fly&&e.under<=0&&!(ED[e.k].stealth&&!e.seen)&&Math.hypot(e.x-h.x,e.y-h.y)<=r;
 if(h.tg&&(!near(h.tg,1.1)||Math.hypot(h.tg.x-h.tx,h.tg.y-h.ty)>1.6))h.tg=null;
 if(!h.tg){let best=null,bd=1.1;for(const e of S.enemies){if(!near(e,1.1))continue;const d=Math.hypot(e.x-h.x,e.y-h.y);if(d<bd){bd=d;best=e}}h.tg=best}
 const goal=h.tg||{x:h.tx,y:h.ty},dx=goal.x-h.x,dy=goal.y-h.y,dist=Math.hypot(dx,dy);
 if(h.tg&&dist<.4){if(!h.tg.block||h.tg.block.dead||h.tg.block.tg!==h.tg)h.tg.block=h;h.cd-=dt;if(h.cd<=0){h.cd=1;h.sw=.3;meleeFx(h,h.tg);heroHit(h,h.tg,HERO.d*heroMul(h)*M.heroDmg()*(1+.1*SK('t1')))}}
 else if(dist>.03){const st=Math.min(dist,HERO.spd*M.heroSpd()*dt);h.x+=dx/dist*st;h.y+=dy/dist*st}
 if(!h.tg&&h.hp<h.max)h.hp=Math.min(h.max,h.hp+6*dt);
 h.ab-=dt;if(h.ab<=0){const list=S.enemies.filter(e=>near(e,1.2));if(list.length){h.ab=10;h.spin=.4;sfx('swing');for(const e of list)heroHit(h,e,40*heroMul(h)*M.heroDmg());S.fx.push({ring:1,col:'#e9b6ff',x:h.x,y:h.y,r:1.2,t:0,life:.4})}else h.ab=.5}
 if(h.spin>0)h.spin-=dt}
function drawHero(now){const h=S.hero;if(!h||h.dead)return;const X=h.x*T,Y=h.y*T,r=T*.2,g=cx;
 {const hk=heroImgName();USPR.cur=USPR[hk]&&USPR[hk].ok?USPR[hk]:USPR.hero;USPR.curW=USPR.white[hk]||USPR.white.hero}
 if(USPR.cur&&USPR.cur.ok){const dx=h.x-(h._lx??h.x),dy=h.y-(h._ly??h.y);h._lx=h.x;h._ly=h.y;if(Math.abs(dx)>.002)h._f=dx<0?-1:1;const im=USPR.cur,box=T*.95,mv=Math.hypot(dx,dy)>.001?Math.abs(Math.sin(now/110))*T*.04:0;g.fillStyle='#0005';ell(g,X,Y+r*.95,r*1.2,r*.38);
  if(h.spin>0){g.strokeStyle='#ffe58acc';g.lineWidth=T*.05;g.beginPath();g.arc(X,Y-r*.6,T*.45,now/60,now/60+4);g.stroke()}
  const ls=h.sw>0?Math.sin((1-h.sw/.3)*Math.PI):0,tx=h.tg&&!h.tg.gone?h.tg.x-h.x:0,ty=h.tg&&!h.tg.gone?h.tg.y-h.y:0,tl=Math.hypot(tx,ty)||1;g.save();g.translate(X+tx/tl*ls*T*.16,Y+r*1.05-mv+ty/tl*ls*T*.16);if(h._f<0)g.scale(-1,1);g.rotate(ls*.4);g.drawImage(im,-box/2,-box,box,box);if(h.hf>0&&USPR.curW){g.globalAlpha=Math.min(1,h.hf*6)*.7;g.drawImage(USPR.curW,-box/2,-box,box,box);g.globalAlpha=1}g.restore();
  g.font=`900 ${Math.round(T*.22)}px Nunito,sans-serif`;g.textAlign='center';g.fillStyle='#ffd65a';g.strokeStyle='#000a';g.lineWidth=3;g.strokeText(h.lvl,X+T*.3,Y+r*1.3);g.fillText(h.lvl,X+T*.3,Y+r*1.3);
  const w=T*.5,hh=Math.max(3,T*.07),hy=Y+r*1.05-box*.95;g.fillStyle='#000a';g.fillRect(X-w/2,hy,w,hh);g.fillStyle='#d98cff';g.fillRect(X-w/2,hy,w*h.hp/h.max,hh);return}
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
 SAVE.gems+=n;ls.rank=Math.max(ls.rank||0,D.rank);return{n,base,st,m:D.rw,rep}}
const shopPrice=it=>it.cost[SH(it.id)];
function shopName(it){return it.grp==='tow'?L.fst[it.st][0]:L.shopI[it.id][0]}
function shopDesc(it){return it.grp==='tow'?L.fst[it.st][1](it.st==='chain'?it.v:Math.round(it.v*100)):L.shopI[it.id][1]}
let shopFrom='map';
function openShop(from){shopFrom=from;renderShop();show('shop')}
function renderShop(){
 txt('#sh-title',L.shop);$('#sh-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;$('#sh-back').setAttribute('aria-label',L.back);
 const done=LEVELS.filter(l=>levelSave(l.id).cleared).length,fc=FORGE_CAP(done),nextAt=FORGE_CAP_AT.find(n=>n>done);
 const row=it=>{const r=SH(it.id),full=r>=it.max,lock=!full&&it.grp==='tow'&&r>=fc,c=full?0:shopPrice(it),can=!full&&!lock&&SAVE.gems>=c;
  return `<div class="skrow"><div class="skt"><b>${shopName(it)}</b><span>${shopDesc(it)}</span><i class="pips">${Array.from({length:it.max},(_,i)=>`<u class="${i<r?'on':''}"></u>`).join('')}</i></div>
  <button class="${can?'primary':''}" data-sh="${it.id}" ${can?'':'disabled'}>${full?L.maxed:lock?'🔒 '+L.capAt(nextAt+1):c+' '+GEMICON}</button></div>`};
 $('#shgrid').innerHTML=Object.keys(FORGE).map(k=>`<section class="skbr fgt"><h3><img class="fgimg" src="assets/towers/${k}_3.png" alt="">${L.tw[k][0]}</h3>${SHOP.filter(i=>i.tw===k).map(row).join('')}</section>`).join('')
  +`<section class="skbr"><h3>${L.shopG.hero}</h3><div class="rankrow">${[0,1,2,3,4].map(i=>`<figure class="${i===heroRank()?'cur':i<heroRank()?'past':''}"><img src="assets/units/hero_${i}.png" alt=""><figcaption>${L.ranks[i]}</figcaption></figure>`).join('')}</div>${SHOP.filter(i=>i.grp==='hero').map(row).join('')}</section>`}
$('#shgrid').addEventListener('click',e=>{const b=e.target.closest('[data-sh]');if(!b||b.disabled)return;const rk0=heroRank();const it=SHOP.find(x=>x.id===b.dataset.sh),c=shopPrice(it);
 if(SH(it.id)<it.max&&SAVE.gems>=c&&!(it.grp==='tow'&&SH(it.id)>=FORGE_CAP(LEVELS.filter(l=>levelSave(l.id).cleared).length))){SAVE.gems-=c;SAVE.shop[it.id]=SH(it.id)+1;persist();renderShop();if(heroRank()>rk0){const r=heroRank();sfx('lvup');showCard({icon:`<img class="rankimg" src="assets/units/hero_${r}.png" alt="">`,col:HERO.col,kicker:L.newRank,title:L.ranks[r],text:L.rankD})}}});
$('#sh-back').addEventListener('click',()=>{if(shopFrom==='menu'){renderMenu();show('menu')}else openMap()});
