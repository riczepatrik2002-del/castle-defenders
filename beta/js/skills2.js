// Várvédők – bővített Haditanács: magasabb szintkorlátok és 12 új képesség (ágonként 3)
(function(){
// 1) a meglévő képességek több szinten fejleszthetők
const MAX={t1:10,t2:10,t3:6,t4:6,e1:10,e2:4,e3:3,e4:8,a1:10,a2:10,a3:8,s1:10,s3:8,r0:10};
for(const s of SKILLS)if(MAX[s.id])s.max=MAX[s.id];
// 2) új képességek – ágonként 3, a régi csúcs fölé
const NEW=[['t5','tow',5,3,'spy'],['t6','tow',5,3,'arrow'],['t7','tow',5,3,'burst'],
 ['e5','eco',5,3,'coins'],['e6','eco',5,3,'trade'],['e7','eco',5,3,'hammer'],
 ['a4','army',5,3,'wall'],['a5','army',5,3,'sword'],['a6','army',5,3,'heart'],
 ['s6','abl',5,3,'snow'],['s7','abl',4,3,'clock'],['s8','abl',5,3,'plus']];
for(const[id,br,max,cost,ic]of NEW){SKILLS.push({id,br,max,cost});TREE[br].push(id);SKICON[id]=ic}
// 3) szövegek (HU/EN/DE, a többi nyelv angolul)
const TX={hu:{t5:['Páncéltörő','−8% ellenséges páncél szintenként'],t6:['Légvédelem','+8% sebzés repülők ellen szintenként'],t7:['Kritikus csapás','3% esély dupla sebzésre szintenként'],
  e5:['Hadizsákmány','+4% arany ölésenként szintenként'],e6:['Hullámjutalom','+4 arany minden túlélt hullám után szintenként'],e7:['Drágakővadász','+6% drágakő a pályák végén szintenként'],
  a4:['Vaspajzs','−6% sebzés a katonáknak szintenként'],a5:['Hősi erő','+6% hős-sebzés szintenként'],a6:['Hősi szív','+8% hős-életerő szintenként'],
  s6:['Mélyfagy','+0,4 mp fagyasztás szintenként'],s7:['Harci kürt','+1 mp harci kürt szintenként'],s8:['Varázsarany','+6 arany minden varázslatért szintenként']},
 en:{t5:['Armor Breaker','−8% enemy armor per level'],t6:['Anti-Air','+8% damage vs flyers per level'],t7:['Critical Strike','3% chance of double damage per level'],
  e5:['War Spoils','+4% kill gold per level'],e6:['Wave Bounty','+4 gold after every wave survived per level'],e7:['Gem Hunter','+6% gems at the end of levels per level'],
  a4:['Iron Shield','−6% damage to soldiers per level'],a5:['Heroic Might','+6% hero damage per level'],a6:['Heroic Heart','+8% hero health per level'],
  s6:['Deep Freeze','+0.4 s freeze per level'],s7:['War Horn','+1 s war horn per level'],s8:['Spell Gold','+6 gold for every spell cast per level']},
 de:{t5:['Panzerbrecher','−8% Gegnerrüstung pro Stufe'],t6:['Luftabwehr','+8% Schaden gegen Flieger pro Stufe'],t7:['Kritischer Schlag','3% Chance auf doppelten Schaden pro Stufe'],
  e5:['Kriegsbeute','+4% Gold pro Kill pro Stufe'],e6:['Wellenprämie','+4 Gold nach jeder überstandenen Welle pro Stufe'],e7:['Edelsteinjäger','+6% Edelsteine am Levelende pro Stufe'],
  a4:['Eisenschild','−6% Schaden an Soldaten pro Stufe'],a5:['Heldenkraft','+6% Heldenschaden pro Stufe'],a6:['Heldenherz','+8% Heldenleben pro Stufe'],
  s6:['Tiefkühlung','+0,4 s Einfrieren pro Stufe'],s7:['Kriegshorn','+1 s Kriegshorn pro Stufe'],s8:['Zaubergold','+6 Gold pro Zauber pro Stufe']}};
v11merge(TX,'TX');for(const lg in I18N){const o=I18N[lg];if(o&&o.sk)Object.assign(o.sk,TX[lg]||TX.en)}
if(typeof L!=='undefined'&&L&&L.sk)Object.assign(L.sk,TX[lang]||TX.en);
const _rs=renderSkills;renderSkills=function(){if(L&&L.sk&&!L.sk.t5)Object.assign(L.sk,TX[lang]||TX.en);return _rs.apply(this,arguments)};
// 4) hatások
{const fz=M.freeze,hd=M.heroDmg,hh=M.heroHp,lt=M.loot;
 M.freeze=()=>fz()+.4*SK('s6');M.heroDmg=()=>hd()*(1+.06*SK('a5'));M.heroHp=()=>hh()*(1+.08*SK('a6'));M.loot=n=>Math.round(lt(n)*(1+.04*SK('e5')))}
const _hit=hit;hit=function(e,amount,type){if(type!=='dot'&&!e.gone){const E=ED[e.k];
  if(E.fly&&SK('t6'))amount*=1+.08*SK('t6');
  if(type==='phys'&&E.armor&&SK('t5'))amount*=(1-E.armor*(1-.08*SK('t5')))/(1-E.armor);
  if(SK('t7')&&Math.random()<.03*SK('t7')){amount*=2;S.fx.push({x:e.x,y:e.y-.7,txt:'!!',col:'#ff9a3a',t:0,life:.6})}}
 return _hit(e,amount,type)};
const _hs=hurtSoldier;hurtSoldier=function(s,a,arm){return _hs(s,a*(1-.06*SK('a4')),arm)};
const _uc=useCharge;useCharge=function(k){_uc(k);const g=6*SK('s8');if(g&&S){S.gold+=g;S.fx.push({x:COLS/2,y:ROWS-1.5,txt:'+'+g,col:'#ffd65a',t:0,life:.9})}};
const _mw=merWaveDone;merWaveDone=function(){const g=4*SK('e6');if(g&&S&&!S.over&&S.wave<MAXW){S.gold+=g;S.fx.push({x:COLS/2,y:ROWS/2+.6,txt:'+'+g,col:'#ffd65a',t:0,life:1.2})}return _mw.apply(this,arguments)};
const _ag=awardGems;awardGems=function(win){const r=_ag(win);const k=SK('e7');if(k&&r&&r.n){const x=Math.round(r.n*.06*k);SAVE.gems+=x;r.n+=x}return r};
})();
