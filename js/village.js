// Várvédők – a Falu (a menük épületekként) és a Vándorkereskedő (csatán belüli ajánlatok)
(function(){
const VT={
hu:{title:'Falu',b:{council:'Haditanács',forge:'Kovácsműhely',tavern:'Laktanya',market:'Piac',library:'Könyvtár',watch:'Őrtorony'},
 lock:n=>`${n}. pálya után`,up:n=>`Az épület fejlődött: ${n}!`,
 mkK:'Piac',mkT:'Vándorkereskedő',mkX:'A piac megnyílt! Mostantól csata közben, minden 3. hullám után megállhat a vándorkereskedő szekere az út mellett. Koppints rá: arannyal vásárolhatsz tőle, de csak a következő hullám végéig marad.\n\nHa a piac tovább fejlődik, olcsóbbak lesznek az ajánlatai, és eggyel többet hoz.',mkLock:'A piac a 8. pálya után nyílik meg. Akkor érkezik a vándorkereskedő is.',
 mer:'Vándorkereskedő',merSub:'Csak most, csak neked! A következő hullám után továbbállok.',later:'Később',arr:'Megérkezett a kereskedő!',free:'Ingyen',bought:'Megvetted',left:'A kereskedő továbbállt.',
 o:{sharp:['Élezőkő','Minden torony +25% sebzés 2 hullámig.'],haste:['Gyorsító főzet','Minden torony +25% tüzelési sebesség 2 hullámig.'],mana:['Mana-tekercs','Minden varázslat +1 töltést kap.'],heal:['Gyógyital','+3 élet.'],blood:['Vérszerződés',g=>`−3 élet, cserébe +${g} arany.`],chest:['Rejtélyes láda','Lehet benne sok arany, élet és varázslat… vagy semmi.'],loot:['Aranyláz','2 hullámig minden ölés másfélszer annyi aranyat ad.']},
 res:{gold:g=>`+${g} arany!`,lives:'+2 élet és varázslat!',none:'Üres láda… 😅'}},
en:{title:'Village',b:{council:'War Council',forge:'Forge',tavern:'Barracks',market:'Market',library:'Library',watch:'Watchtower'},
 lock:n=>`After level ${n}`,up:n=>`Building upgraded: ${n}!`,
 mkK:'Market',mkT:'Travelling Merchant',mkX:'The market is open! From now on, after every 3rd wave the travelling merchant may stop his wagon by the road. Tap it to buy with gold – but he only stays until the end of the next wave.\n\nAs the market grows, his offers get cheaper and he brings one more.',mkLock:'The market opens after level 8. That is when the travelling merchant arrives.',
 mer:'Travelling Merchant',merSub:'Only now, only for you! I leave after the next wave.',later:'Later',arr:'The merchant has arrived!',free:'Free',bought:'Bought',left:'The merchant moved on.',
 o:{sharp:['Whetstone','All towers +25% damage for 2 waves.'],haste:['Haste Potion','All towers +25% fire rate for 2 waves.'],mana:['Mana Scroll','Every spell gets +1 charge.'],heal:['Healing Potion','+3 lives.'],blood:['Blood Pact',g=>`−3 lives in exchange for +${g} gold.`],chest:['Mystery Chest','Could hold lots of gold, lives and spells… or nothing.'],loot:['Gold Rush','For 2 waves every kill gives 1.5× gold.']},
 res:{gold:g=>`+${g} gold!`,lives:'+2 lives and spells!',none:'Empty chest… 😅'}},
de:{title:'Dorf',b:{council:'Kriegsrat',forge:'Schmiede',tavern:'Kaserne',market:'Markt',library:'Bibliothek',watch:'Wachturm'},
 lock:n=>`Nach Level ${n}`,up:n=>`Gebäude ausgebaut: ${n}!`,
 mkK:'Markt',mkT:'Wanderhändler',mkX:'Der Markt ist offen! Ab jetzt kann nach jeder 3. Welle der Wanderhändler seinen Wagen am Weg abstellen. Tippe darauf, um mit Gold zu kaufen – er bleibt aber nur bis zum Ende der nächsten Welle.\n\nWächst der Markt, werden seine Angebote günstiger und er bringt eines mehr.',mkLock:'Der Markt öffnet nach Level 8. Dann kommt auch der Wanderhändler.',
 mer:'Wanderhändler',merSub:'Nur jetzt, nur für dich! Nach der nächsten Welle ziehe ich weiter.',later:'Später',arr:'Der Händler ist da!',free:'Gratis',bought:'Gekauft',left:'Der Händler ist weitergezogen.',
 o:{sharp:['Wetzstein','Alle Türme +25% Schaden für 2 Wellen.'],haste:['Eiltrank','Alle Türme +25% Feuerrate für 2 Wellen.'],mana:['Manarolle','Jeder Zauber erhält +1 Ladung.'],heal:['Heiltrank','+3 Leben.'],blood:['Blutpakt',g=>`−3 Leben, dafür +${g} Gold.`],chest:['Geheimnisvolle Truhe','Viel Gold, Leben und Zauber… oder nichts.'],loot:['Goldrausch','2 Wellen lang gibt jeder Kill 1,5× Gold.']},
 res:{gold:g=>`+${g} Gold!`,lives:'+2 Leben und Zauber!',none:'Leere Truhe… 😅'}}};
const V=()=>VT[lang]||VT.en;
window.MARKET_AT=8;

/* ---------- Falu ---------- */
// telkek a háttérképen (1024×1536): x közép, y talppont (%), szélesség (%)
const PLOT=[[28.3,44.4,23],[70.8,44.4,23],[20.2,62.2,23],[79.3,62.2,23],[25.9,81.2,24],[73.4,81.2,24]];
const BLD=['council','forge','tavern','market','library','watch'];
const spentStars=()=>Object.entries(SAVE.skills||{}).reduce((a,[k,n])=>a+n*((SKD(k)||{}).cost||1),0);
function stage(k){const m=CUR_MAX();
 switch(k){
  case'council':return!menuOpen('sk')?0:spentStars()>=25?2:1;
  case'forge':return!menuOpen('sh')?0:Object.values(SAVE.shop||{}).reduce((a,b)=>a+b,0)>=15?2:1;
  case'tavern':return!menuOpen('hr')?0:heroRank()>=4?2:1;
  case'market':return m<MARKET_AT?0:m>=20?2:1;
  case'library':{const s=BOOK_TYPES.filter(t=>SAVE.seen[t]).length;return s<1?0:s>=BOOK_TYPES.length*.7?2:1}
  case'watch':return m<1?0:m>=15?2:1}}
const lockAt=k=>({council:MENU_AT.sk,forge:MENU_AT.sh,tavern:MENU_AT.hr,market:MARKET_AT}[k]);
const isLocked=k=>lockAt(k)!==undefined&&stage(k)===0;
let vilFrom='map';
function renderVillage(){const T=V();SAVE.vil=SAVE.vil||{};let grew=null;
 txt('#vil-title',T.title);$('#vil-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;$('#vil-back').setAttribute('aria-label',L.back);
 const fs=freeStars();
 $('#vilin').innerHTML=`<img class="vbg" src="assets/village/bg.jpg" alt="">`+BLD.map((k,i)=>{const[x,y,w]=PLOT[i],s=stage(k),lk=isLocked(k),old=SAVE.vil[k];
  const g=old!==undefined&&s>old;if(g)grew=k;
  const badge=k==='council'&&!lk&&fs>0?`<i class="vbd">${fs}</i>`:'';
  return `<button class="vb${lk?' lk':''}${g?' grow':''}" data-k="${k}" style="left:${x}%;top:${y}%;width:${k==='watch'?w*.62:w}%"><img src="assets/village/${k}${s}.webp" alt="">${badge}<span class="vbn">${lk?'🔒 ':''}${T.b[k]}${lk?`<small>${T.lock(lockAt(k))}</small>`:''}</span></button>`}).join('');
 for(const k of BLD)SAVE.vil[k]=stage(k);persist();
 if(grew){sfx('rank');setTimeout(()=>mtoast('✨ '+T.up(T.b[grew])),350)}}
window.openVillage=function(from){if(from)vilFrom=from;renderVillage();show('vil');const sc=$('#vil .mapscroll');sc.scrollTop=0;
 if(stage('market')>0&&!SAVE.seen.market){SAVE.seen.market=1;persist();setTimeout(()=>marketCard(),500)}};
function marketCard(){const T=V();showCard({icon:'<img src="assets/village/merchant.jpg" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">',col:'#c98f1c',kicker:T.mkK,title:T.mkT,text:stage('market')?T.mkX:T.mkLock})}
$('#vilin').addEventListener('click',e=>{const b=e.target.closest('.vb');if(!b)return;const k=b.dataset.k;sfx('click');
 if(k==='market')return marketCard();
 if(isLocked(k)){const T=V();return mtoast(`🔒 ${T.b[k]}: ${T.lock(lockAt(k))}`)}
 if(k==='council')openSkills('vil');else if(k==='forge')openShop('vil');else if(k==='tavern')openHero('vil');
 else if(k==='library')openLex('vil');else if(k==='watch'){window.setFrom='vil';renderSettings();show('settings')}});
$('#vil-back').addEventListener('click',()=>{if(vilFrom==='menu'){renderMenu();show('menu')}else openMap()});
$('#map-vil').addEventListener('click',()=>openVillage('map'));
window.vilLabel=()=>{txt('#mb-vil',V().title);const fs=menuOpen('sk')?freeStars():0;$('#map-vil').dataset.n=fs>0?fs:''};

/* ---------- Vándorkereskedő ---------- */
const OFF={sharp:{c:70},haste:{c:70},mana:{c:60,ok:()=>Object.keys(SPELLS).some(k=>SPELLS[k].unlock<=CUR)},heal:{c:80,ok:()=>S.lives<S.maxLives},blood:{c:0,ok:()=>S.lives>5},chest:{c:50},loot:{c:50}};
const bloodGold=()=>120+12*S.wave;
const price=k=>{const b=OFF[k].c;if(!b)return 0;return Math.round(b*(1+CUR*.03)*(stage('market')>=2?.85:1)/5)*5};
// módosítók a meglévő szorzókra
{const d=M.dmg,r=M.rate;M.dmg=t=>d(t)*(S&&S.mb&&S.mb.dmg>=S.wave?1.25:1);M.rate=t=>r(t)*(S&&S.mb&&S.mb.rate>=S.wave?1.25:1)}
window.merLoot=()=>S&&S.mb&&S.mb.loot>=S.wave?1.5:1;
{const l=M.loot;M.loot=n=>Math.round(l(n)*merLoot())}
function wagonSpot(){let best=null,bs=1e9;const cx=COLS/2,cy=ROWS/2;
 for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++){if(B[y][x]||spotAt(x,y)||(y>=(LV.hudY||ROWS)-1&&x>=COLS-2))continue;if([x-1,x+1].some(q=>spotAt(q,y)||B[y][q]==='p'||B[y][q]==='c')||spotAt(x,y-1)||B[y-1][x]==='p')continue;
  if(PATHS.some(p=>Math.hypot(p.P[0].x-x-.5,p.P[0].y-y-.5)<2.5))continue;
  let nd=9;for(const p of ROADPTS)nd=Math.min(nd,Math.hypot(p.x-x-.5,p.y-y-.5));if(nd<.8)continue;
  const s=Math.abs(nd-1.1)*3+Math.hypot(x+.5-cx,y+.5-cy)*.25;if(s<bs){bs=s;best={x:x+.5,y:y+.5}}}
 return best||{x:1.2,y:1.2}}
window.merWaveDone=function(){if(!S||S.over)return;
 if(S.mer&&S.wave>S.mer.w){S.mer=null;S.fx.push({x:COLS/2,y:ROWS/2+1,txt:V().left,col:'#ffe7a0',t:0,life:1.6})}
 if(CUR_MAX()<MARKET_AT||S.wave%3||S.wave>=MAXW)return;
 const pool=Object.keys(OFF).filter(k=>!OFF[k].ok||OFF[k].ok());for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}
 S.mer={w:S.wave,...wagonSpot(),offers:pool.slice(0,stage('market')>=2?4:3),got:{}};
 S.fx.push({x:COLS/2,y:ROWS/2-.6,txt:'🛒 '+V().arr,col:'#ffd65a',t:0,life:2.2,big:1});sfx('coin');merSync()};
window.merSync=function(){const b=$('#merw');if(!b)return;const m=S&&!S.over&&S.mer;b.hidden=!m||screen!=='game';if(!m)return;
 const r=cvR(),w=wrap.getBoundingClientRect(),sz=1.7*T*ZM.z;b.style.width=sz+'px';
 b.style.left=(r.left-w.left+ZM.x+m.x*T*ZM.z)+'px';b.style.top=(r.top-w.top+ZM.y+m.y*T*ZM.z)+'px'};
let merWas=false;
function renderMer(){const T=V(),m=S.mer;
 $('#mer-t').textContent=T.mer;$('#mer-s').textContent=T.merSub;$('#mer-x').textContent=T.later;
 $('#mer-l').innerHTML=m.offers.map(k=>{const p=price(k),o=T.o[k],got=m.got[k],ok=!got&&S.gold>=p&&(!OFF[k].ok||OFF[k].ok());const d=typeof o[1]==='function'?o[1](bloodGold()):o[1];
  return `<button class="mo${got?' got':''}" data-k="${k}" ${ok?'':'disabled'}><i class="moi">${{sharp:'⚔️',haste:'🏹',mana:'✨',heal:'❤️',blood:'🩸',chest:'🎁',loot:'💰'}[k]}</i><span><b>${o[0]}</b><small>${d}</small></span><em>${got?T.bought:p?`<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#ffd65a" stroke="#a8781a" stroke-width="2"/></svg>${p}`:T.free}</em></button>`}).join('')}
function openMer(){if(!S||!S.mer||S.over)return;merWas=S.paused;S.paused=true;setPauseBtn();renderMer();$('#mer').hidden=false;sfx('click')}
function closeMer(){$('#mer').hidden=true;if(S){S.paused=merWas;setPauseBtn()}}
$('#merw').addEventListener('click',e=>{e.stopPropagation();openMer()});
$('#mer-x').addEventListener('click',closeMer);
$('#mer').addEventListener('click',e=>{if(e.target.id==='mer')return closeMer();const b=e.target.closest('.mo');if(!b||b.disabled)return;
 const k=b.dataset.k,m=S.mer,p=price(k),T=V();if(m.got[k]||S.gold<p)return;S.gold-=p;m.got[k]=1;S.mb=S.mb||{};let msg=null;
 if(k==='sharp')S.mb.dmg=S.wave+2;else if(k==='haste')S.mb.rate=S.wave+2;else if(k==='loot')S.mb.loot=S.wave+2;
 else if(k==='mana'){for(const s of['meteor','freeze','boost'])S.ch[s]=Math.min(M.charges(),S.ch[s]+1)}
 else if(k==='heal')S.lives=Math.min(S.maxLives,S.lives+3);
 else if(k==='blood'){S.lives-=3;const g=bloodGold();S.gold+=g;msg=T.res.gold(g)}
 else if(k==='chest'){const r=Math.random();if(r<.55){const g=130+CUR*4;S.gold+=g;msg=T.res.gold(g)}else if(r<.8){S.lives=Math.min(S.maxLives+2,S.lives+2);for(const s of['meteor','freeze','boost'])S.ch[s]=Math.min(M.charges(),S.ch[s]+1);msg=T.res.lives}else msg=T.res.none}
 sfx(k==='blood'?'hit':'coin');buzz(20);if(msg)mtoast(msg);renderMer();refresh&&refresh()});
})();
