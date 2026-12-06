// Várvédők – rúnák (a vándorkereskedőtől) és legendás tornyok
// Egy rúna: tűz = égetés, fagy = lassítás, vihar = átugró szikra. Két, a toronyhoz illő rúna: LEGENDÁS torony (csak az adott pályán).
(function(){
const RT={hu:{n:{fire:'Tűzrúna',frost:'Fagyrúna',storm:'Viharrúna'},e:{fire:'égetés',frost:'lassítás',storm:'szikra'},
  leg:{archer:'Sárkányíj',ballista:'Tűzszigony',cannon:'Jégmozsár',mage:'Hóvihar-torony',lightning:'Égi Kalapács',barracks:'Villámlovagok'},
  legT:'LEGENDÁS!',put:'Rúna ráhelyezése:',full:'Ezen a tornyon már 2 rúna van.',got:n=>`${n} a zsákodban! Koppints egy toronyra, és tedd rá.`,on:'Rúnák:',hint2:k=>`Még egy ilyen rúna, és ${k} lesz belőle!`},
 en:{n:{fire:'Fire Rune',frost:'Frost Rune',storm:'Storm Rune'},e:{fire:'burn',frost:'slow',storm:'spark'},
  leg:{archer:'Dragonbow',ballista:'Fire Harpoon',cannon:'Frost Mortar',mage:'Blizzard Spire',lightning:'Sky Hammer',barracks:'Thunder Knights'},
  legT:'LEGENDARY!',put:'Socket a rune:',full:'This tower already has 2 runes.',got:n=>`${n} in your bag! Tap a tower to socket it.`,on:'Runes:',hint2:k=>`One more of these and it becomes ${k}!`},
 de:{n:{fire:'Feuerrune',frost:'Frostrune',storm:'Sturmrune'},e:{fire:'Brand',frost:'Verlangsamung',storm:'Funke'},
  leg:{archer:'Drachenbogen',ballista:'Feuerharpune',cannon:'Frostmörser',mage:'Schneesturmspitze',lightning:'Himmelshammer',barracks:'Donnerritter'},
  legT:'LEGENDÄR!',put:'Rune einsetzen:',full:'Dieser Turm hat schon 2 Runen.',got:n=>`${n} im Beutel! Tippe auf einen Turm, um sie einzusetzen.`,on:'Runen:',hint2:k=>`Noch eine solche Rune und er wird zu ${k}!`}};
v11merge(RT,'RT');const R=()=>RT[lang]||RT.en;
window.RUNE_R=R;
const EL=['fire','frost','storm'],ICON={fire:'🔥',frost:'❄️',storm:'⚡'},COL={fire:'#ff7a2a',frost:'#7fd8ff',storm:'#b48aff'};
window.RUNE_ICON=ICON;
const RIMG={};for(const el of EL){const i=new Image();i.src=`assets/ui/rune_${el}.png?b=1796580938`;RIMG[el]=i}
window.runeImg=el=>`<img class="rimg" src="assets/ui/rune_${el}.png?b=1796580938" alt="">`;
HSHEETS.s_tknight={src:'assets/units/ss_tknight.png?b=1796580938',fw:254,fh:176,fig:148};
const LEG={archer:'fire',ballista:'fire',cannon:'frost',mage:'frost',lightning:'storm',barracks:'storm'};
window.RUNE_LEG=LEG;
// legendás képek: amelyik elkészült, ide kerül a neve (assets/towers/<k>_L.png)
const LEG_ART=['archer','ballista','mage','cannon','lightning','barracks'];const LIMG={};for(const k of LEG_ART){const i=new Image();i.onload=()=>measure(i);i.src=`assets/towers/${k}_L.png?b=1796580938`;LIMG[k]=i}
const cnt=(t,el)=>(t.ru||[]).filter(x=>x===el).length;
// rúna a zsákba (a kereskedő hívja)
const RRULE={"hu": ["Rúnák – a szabály", "Egy rúna bármelyik tornyot erősíti:\n🔥 Tűz = égetés · ❄️ Fagy = lassítás · ⚡ Vihar = szikra\n\nLEGENDÁS torony: ugyanarra a toronyra 2 db a hozzá illő rúnából:\n🔥🔥 Íjász → Sárkányíj\n🔥🔥 Ballista → Tűzszigony\n❄️❄️ Ágyú → Jégmozsár\n❄️❄️ Mágus → Hóvihar-torony\n⚡⚡ Villám → Égi Kalapács\n⚡⚡ Laktanya → Villámlovagok\n\nA rúnák csak az adott csatára szólnak.", "Ez a rúna erősít, de legendás csak ebből lesz:", "Rúna"], "en": ["Runes – the rule", "Any rune strengthens any tower:\n🔥 Fire = burn · ❄️ Frost = slow · ⚡ Storm = spark\n\nLEGENDARY tower: put 2 of its matching rune on the same tower:\n🔥🔥 Archer → Dragonbow\n🔥🔥 Ballista → Fire Harpoon\n❄️❄️ Cannon → Frost Mortar\n❄️❄️ Mage → Blizzard Spire\n⚡⚡ Lightning → Sky Hammer\n⚡⚡ Barracks → Thunder Knights\n\nRunes last for the current battle only.", "This rune helps, but it only turns legendary with:", "Rune"], "de": ["Runen – die Regel", "Jede Rune verstärkt jeden Turm:\n🔥 Feuer = Brand · ❄️ Frost = Verlangsamung · ⚡ Sturm = Funke\n\nLEGENDÄRER Turm: 2 passende Runen in denselben Turm:\n🔥🔥 Bogenschütze → Drachenbogen\n🔥🔥 Ballista → Feuerharpune\n❄️❄️ Kanone → Frostmörser\n❄️❄️ Magier → Schneesturmspitze\n⚡⚡ Blitz → Himmelshammer\n⚡⚡ Kaserne → Donnerritter\n\nRunen gelten nur für die aktuelle Schlacht.", "Diese Rune hilft, legendär wird er aber nur mit:", "Rune"]};const RR=()=>RRULE[lang]||RRULE.en;
window.runeRules=()=>showCard({icon:runeImg('fire').replace('rimg','rimg big'),col:'#7a3fb0',kicker:RR()[3],title:RR()[0],text:RR()[1]});
window.runeGain=function(el){let first=false;if(!SAVE.seen.runeRule){first=true;SAVE.seen.runeRule=1;persist();setTimeout(runeRules,500)}S.runes=S.runes||{};S.runes[el]=(S.runes[el]||0)+1;if(!first)setTimeout(()=>mtoast(ICON[el]+' '+R().got(R().n[el])),300);S.runePulse=6};
function socket(t,el){t.ru=t.ru||[];if(t.ru.length>=2)return mtoast(R().full);if(!S.runes||!S.runes[el])return;
 S.runes[el]--;t.ru.push(el);sfx('up');puff(t.x+.5,t.y+.2,COL[el],14,1.6,.07,.6,-1);S.fx.push({ring:1,col:COL[el],x:t.x+.5,y:t.y+.3,r:.8,t:0,life:.4});
 const was=t.leg;t.leg=cnt(t,LEG[t.k])>=2;
 if(t.leg&&!was){const x=t.x+.5,y=t.y+.1,c=COL[LEG[t.k]];for(let i=0;i<36;i++)puff(x,y,i%2?c:'#fff3c4',1,3,.08,.9,-.6);
  S.fx.push({ring:1,col:c,x,y,r:2,t:0,life:.6});S.fx.push({ring:1,col:'#fff3c4',x,y,r:3.2,t:0,life:.9});
  S.fx.push({x,y:y-1,txt:`${R().legT} ${R().leg[t.k]}`,col:'#ffe58a',t:0,life:2.4,big:1});S.flash=.3;S.slowmo=.6;shake(.3,.25);sfx('rank');buzz(40)}
 else if(!t.leg&&el!==LEG[t.k])setTimeout(()=>mtoast(ICON[el]+' '+RR()[2]+' '+ICON[LEG[t.k]]+ICON[LEG[t.k]]),250);
 else if(!t.leg&&el===LEG[t.k]&&cnt(t,el)===1)setTimeout(()=>mtoast(ICON[el]+' '+R().hint2(R().leg[t.k])),250);
 S.sel=null;renderPanel()}
// legendás erő: több sebzés, gyorsabb tüzelés, nagyobb lőtáv
{const d=M.dmg,r=M.rate,g=M.rng;M.dmg=t=>d(t)*(t&&t.leg?1.8:1);M.rate=t=>r(t)*(t&&t.leg?1.2:1);M.rng=t=>g(t)*(t&&t.leg?1.15:1)}
// találatkor a rúnák hatása (a lövedékek, a villám és a katonák hívják)
window.runeHit=function(t,e,dmg){if(!t||!t.ru||!t.ru.length)return;const L2=t.leg?1.6:1;
 const f=cnt(t,'fire'),fr=cnt(t,'frost'),st=cnt(t,'storm');
 if(f&&!e.gone){e.burn=Math.max(e.burn||0,2.5);e.bd=Math.max(e.bd||0,dmg*.22*f*L2)}
 if(fr){const sl=Math.min(.6,.22*fr*L2),slow=o=>{if(o.gone)return;o.sf=o.slow>0?Math.max(o.sf||0,sl):sl;o.slow=Math.max(o.slow||0,1.6)};slow(e);
  if(t.leg&&LEG[t.k]==='frost'){for(const o of S.enemies)if(o!==e&&!o.gone&&Math.hypot(o.x-e.x,o.y-e.y)<1)slow(o);puff(e.x,e.y,'#cfefff',6,1.6,.06,.4)}}
 if(st){let nx=null,nd=1.7;for(const o of S.enemies){if(o===e||o.gone||o.under>0||o.cv)continue;const dd=Math.hypot(o.x-e.x,o.y-e.y);if(dd<nd){nd=dd;nx=o}}
  if(nx){hit(nx,dmg*.3*st*L2,'magic');S.fx.push({ring:1,col:'#c9a8ff',x:nx.x,y:nx.y-.2,r:.3,t:0,life:.2});sparkFx(nx.x,nx.y-.2,'#d8c4ff')}
  // Égi Kalapács / Villámlovagok: minden 4. találat villámcsapás a legerősebb közeli szörnyre
  if(t.leg&&LEG[t.k]==='storm'){t.sh=(t.sh||0)+1;if(t.sh%4===0){let b=null;for(const o of S.enemies)if(!o.gone&&!o.cv&&Math.hypot(o.x-t.x-.5,o.y-t.y-.5)<4&&(!b||o.hp>b.hp))b=o;
   if(b){hit(b,dmg*2.5,'magic');S.fx.push({ring:1,col:'#e0d0ff',x:b.x,y:b.y,r:.9,t:0,life:.3});puff(b.x,b.y-.3,'#e8dcff',12,2.4,.06,.35);sfx('zap')}}}}
 // Sárkányíj / Tűzszigony: kis robbanás a találat helyén
 if(t.leg&&LEG[t.k]==='fire'){for(const o of S.enemies)if(o!==e&&!o.gone&&Math.hypot(o.x-e.x,o.y-e.y)<.75){hit(o,dmg*.4,'phys');o.burn=Math.max(o.burn||0,2);o.bd=Math.max(o.bd||0,dmg*.2)}puff(e.x,e.y-.2,'#ff8a3a',6,1.6,.07,.35)}};
// tornyon: aura + rúnakövek; legendás képe, ha már elkészült
const _dt=drawTower;drawTower=function(t,now){if(t.k==='barracks'&&t.sold)for(const so of t.sold)so.tk=!!t.leg;if(t.ru&&t.ru.length){const X=(t.x+.5)*T,Y=(t.y+.5)*T,g=cx,p=.5+.5*Math.sin(now/260+t.x);
  if(t.leg){const c=COL[LEG[t.k]];g.save();g.globalAlpha=.35+.25*p;g.fillStyle=c;g.beginPath();g.ellipse(X,Y+T*.3,T*(.62+.06*p),T*(.24+.03*p),0,0,7);g.fill();g.restore()}}
 if(t.leg&&LIMG[t.k]&&LIMG[t.k].complete&&LIMG[t.k].naturalWidth){const ks=['1','2','3','A','B'].map(x=>t.k+x),sv=ks.map(k=>SPR[k]);ks.forEach(k=>SPR[k]=LIMG[t.k]);_dt(t,now);ks.forEach((k,i)=>SPR[k]=sv[i])}
 else _dt(t,now);
 if(t.ru&&t.ru.length){const X=(t.x+.5)*T,Y=(t.y+.5)*T,g=cx;
  if(t.leg&&!(LIMG[t.k]&&LIMG[t.k].naturalWidth)){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.18+.1*Math.sin(now/200);g.fillStyle=COL[LEG[t.k]];g.beginPath();g.ellipse(X,Y-T*.2,T*.45,T*.7,0,0,7);g.fill();g.restore();
   if(Math.random()<.25)puff(t.x+.5+(Math.random()-.5)*.6,t.y-.1,COL[LEG[t.k]],1,.4,.04,.7,-1.2)}
  t.ru.forEach((el,i)=>{const gx=X+(i-(t.ru.length-1)/2)*T*.3,gy=Y+T*.42,ri=RIMG[el];if(ri.complete&&ri.naturalWidth){const z=T*.3;g.drawImage(ri,gx-z/2,gy-z/2,z,z);return}g.fillStyle='#1a120b';g.beginPath();g.arc(gx,gy,T*.13,0,7);g.fill();g.fillStyle=COL[el];g.beginPath();g.arc(gx,gy,T*.1,0,7);g.fill();g.fillStyle='#fff8';g.beginPath();g.arc(gx-T*.03,gy-T*.03,T*.035,0,7);g.fill()})}};
const _ds=drawSoldier;drawSoldier=function(s,arm,kind){if(s.tk&&hsReady('s_tknight')){_ds(s,arm,'tknight');if(Math.random()<.08)puff(s.x+(Math.random()-.5)*.3,s.y-.25,'#bfe8ff',1,.8,.035,.3,-.5)}else _ds(s,arm,kind)};
// toronymenü: rúnák ráhelyezése a zsákból
const _rp=renderPanel;renderPanel=function(){_rp.apply(this,arguments);const s=S&&S.sel;if(!s||!s.t||S.over)return;const t=s.t,c=$('#ctx');if(c.hidden)return;
 const inv=EL.filter(el=>S.runes&&S.runes[el]>0),has=t.ru&&t.ru.length;if(!inv.length&&!has)return;
 let h='<div class="runerow">';if(!t.leg&&LEG[t.k])h+=`<span class="rleg" onclick="runeRules()">★ ${runeImg(LEG[t.k])}${runeImg(LEG[t.k])} = ${R().leg[t.k]}</span>`;if(has)h+=`<span class="ron">${R().on} ${t.ru.map(e=>runeImg(e)).join('')}${t.leg?' ★':''}</span>`;
 if(inv.length&&(!t.ru||t.ru.length<2))h+=`<span class="rput">${R().put}</span>`+inv.map(el=>`<button class="rbtn${el===LEG[t.k]?' rmatch':''}" data-rune="${el}" style="--rc:${COL[el]}">${runeImg(el)}<small>${S.runes[el]}</small></button>`).join('');
 h+='</div>';c.insertAdjacentHTML('beforeend',h);placePop()};
$('#ctx').addEventListener('click',e=>{const b=e.target.closest('.rbtn');if(!b)return;e.stopPropagation();const s=S.sel;if(s&&s.t)socket(s.t,b.dataset.rune)},true);
})();
