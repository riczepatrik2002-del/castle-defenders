// Várvédők – Piac: Kincstár (csata előtti készletek drágakőért) és Bolt (valódi pénzes csomagok – a fizetés később)
(function(){
const MT={hu:{title:'Piac',t1:'Kincstár',t2:'Bolt',own:n=>`Készleten: ${n}`,buy:'Vásárlás',auto:'A készletből a következő csatában automatikusan 1-1 darab felhasználódik.',used:'Felhasználva:',soon:'Hamarosan',shopX:'A valódi pénzes vásárlás hamarosan érkezik. Semmi nem lesz benne, ami nélkül ne lehetne végigjátszani a játékot.',no:'Kevés drágakő',
  i:{gold:['Kezdő kincs','+100 arany a csata elején.'],lives:['Erődítés','+5 élet a csata elején.'],mana:['Mana-tekercs','Minden varázslat +1 töltéssel indul.'],rfire:['Tűzrúna','A csatát egy tűzrúnával a zsákodban kezded.'],rfrost:['Fagyrúna','A csatát egy fagyrúnával a zsákodban kezded.'],rstorm:['Viharrúna','A csatát egy viharrúnával a zsákodban kezded.']},
  p:{p1:['Drágakőzsák','500 drágakő'],p2:['Drágakőláda','1200 drágakő + 10% ajándék'],p3:['Királyi kincstár','3000 drágakő + 20% ajándék'],sup:['Támogatói csomag','1000 drágakő, arany zászló a várra és köszönet a készítőktől ❤️']}},
 en:{title:'Market',t1:'Treasury',t2:'Shop',own:n=>`In stock: ${n}`,buy:'Buy',auto:'One of each item in stock is used automatically in your next battle.',used:'Used:',soon:'Coming soon',shopX:'Real-money purchases are coming soon. Nothing here will ever be needed to finish the game.',no:'Not enough gems',
  i:{gold:['Starting Treasure','+100 gold at the start of battle.'],lives:['Fortify','+5 lives at the start of battle.'],mana:['Mana Scroll','Every spell starts with +1 charge.'],rfire:['Fire Rune','Start the battle with a fire rune in your bag.'],rfrost:['Frost Rune','Start the battle with a frost rune in your bag.'],rstorm:['Storm Rune','Start the battle with a storm rune in your bag.']},
  p:{p1:['Bag of Gems','500 gems'],p2:['Chest of Gems','1200 gems + 10% bonus'],p3:['Royal Treasury','3000 gems + 20% bonus'],sup:['Supporter Pack','1000 gems, a golden castle banner and thanks from the makers ❤️']}},
 de:{title:'Markt',t1:'Schatzkammer',t2:'Laden',own:n=>`Vorrat: ${n}`,buy:'Kaufen',auto:'Von jedem Vorrat wird in der nächsten Schlacht automatisch 1 Stück verbraucht.',used:'Verbraucht:',soon:'Demnächst',shopX:'Käufe mit echtem Geld kommen bald. Nichts davon wird je nötig sein, um das Spiel durchzuspielen.',no:'Zu wenige Edelsteine',
  i:{gold:['Startschatz','+100 Gold zu Schlachtbeginn.'],lives:['Befestigung','+5 Leben zu Schlachtbeginn.'],mana:['Manarolle','Jeder Zauber startet mit +1 Ladung.'],rfire:['Feuerrune','Du beginnst mit einer Feuerrune im Beutel.'],rfrost:['Frostrune','Du beginnst mit einer Frostrune im Beutel.'],rstorm:['Sturmrune','Du beginnst mit einer Sturmrune im Beutel.']},
  p:{p1:['Edelsteinbeutel','500 Edelsteine'],p2:['Edelsteintruhe','1200 Edelsteine + 10% Bonus'],p3:['Königliche Schatzkammer','3000 Edelsteine + 20% Bonus'],sup:['Unterstützerpaket','1000 Edelsteine, ein goldenes Burgbanner und Dank der Macher ❤️']}}};
v11merge(MT,'MT');const T=()=>MT[lang]||MT.en;
const ITEMS={gold:{c:15,ic:'💰'},lives:{c:15,ic:'🛡️'},mana:{c:20,ic:'✨'},rfire:{c:25,rune:'fire'},rfrost:{c:25,rune:'frost'},rstorm:{c:25,rune:'storm'}};
const PACKS={p1:{pr:'1,99 €',ic:'💎'},p2:{pr:'3,99 €',ic:'🧰'},p3:{pr:'8,99 €',ic:'👑'},sup:{pr:'4,99 €',ic:'❤️'}};
let tab='t1';
const inv=()=>SAVE.inv||(SAVE.inv={});
function render(){const t=T();txt('#mkt-title',t.title);$('#mkt-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`;
 $('#mkttabs').innerHTML=['t1','t2'].map(k=>`<button data-t="${k}" class="${tab===k?'on':''}">${t[k]}</button>`).join('');
 if(tab==='t1')$('#mktl').innerHTML=`<p class="mktx">${t.auto}</p>`+Object.keys(ITEMS).map(k=>{const it=ITEMS[k],n=inv()[k]||0,ic=it.rune?runeImg(it.rune):it.ic;
   return `<div class="mo mki"><i class="moi">${ic}</i><span><b>${t.i[k][0]}</b><small>${t.i[k][1]}</small><small class="own">${t.own(n)}</small></span><button class="mkb" data-k="${k}" ${SAVE.gems<it.c?'disabled':''}>${GEMICON}${it.c}</button></div>`}).join('');
 else $('#mktl').innerHTML=`<p class="mktx">${t.shopX}</p>`+Object.keys(PACKS).map(k=>`<div class="mo mki pk"><i class="moi">${PACKS[k].ic}</i><span><b>${t.p[k][0]}</b><small>${t.p[k][1]}</small></span><button class="mkb" disabled>${PACKS[k].pr}<small>${t.soon}</small></button></div>`).join('')}
let mktFrom='vil';
window.openMarket=function(from){mktFrom=from||'vil';render();show('mkt')};
$('#mkttabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;tab=b.dataset.t;sfx('click');render()});
$('#mktl').addEventListener('click',e=>{const b=e.target.closest('.mkb');if(!b||b.disabled)return;const k=b.dataset.k,it=ITEMS[k];if(!it)return;
 if(SAVE.gems<it.c)return mtoast(T().no);SAVE.gems-=it.c;inv()[k]=(inv()[k]||0)+1;persist();sfx('coin');buzz(15);render()});
$('#mkt-back').addEventListener('click',()=>{if(mktFrom==='vil')openVillage();else openMap()});
// a készlet felhasználása a csata elején
const _sg=startGame;startGame=function(){const r=_sg.apply(this,arguments);const I=inv(),u=[];
 for(const k in ITEMS){if(!(I[k]>0))continue;I[k]--;u.push(T().i[k][0]);
  if(k==='gold')S.gold+=100;else if(k==='lives'){S.lives+=5;S.maxLives+=5}else if(k==='mana'){for(const s of['meteor','freeze','boost'])S.ch[s]=(S.ch[s]||0)+1}else{S.runes=S.runes||{};const el=ITEMS[k].rune;S.runes[el]=(S.runes[el]||0)+1}}
 if(u.length){persist();setTimeout(()=>mtoast('🎒 '+T().used+' '+u.join(', ')),900);renderSpells&&renderSpells()}return r};
})();
