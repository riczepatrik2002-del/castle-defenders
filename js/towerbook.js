// Várvédők – toronybemutató kártyák (festett kép, címkék, erősség/gyengeség) és Tornyok fül a Könyvtárban
(function(){
const TT={
hu:{mon:'Szörnyek',tow:'Tornyok',newT:'Új torony',lock:n=>`${n}. pálya után`,air:'Légi és földi célpont',ground:'Csak földi célpont',airOnly:'Csak légi célpont',phys:'Fizikai sebzés',magic:'Mágikus sebzés',good:'Jó',weak:'Gyenge',lv4:'4. szinten választható ág',
 t:{archer:['Olcsó és gyors: sok kis nyilat lő egyetlen célpontra. Mindenre tud lőni, ezért jó alap minden pályán.','gyors szörnyek, denevérek','páncélos lovagok'],
  cannon:['Lassan lő, de a golyó szétrobban, és a közelben álló szörnyeket is eltalálja.','sűrű tömeg, goblinhad','repülők (nem éri el őket)'],
  mage:['Mágikus golyót lő, ami lelassítja a célpontot. Átüti a páncélt, és a láthatatlan tolvajokat is felfedi.','páncélos lovagok, tolvajok','nagy tömeg'],
  barracks:['Katonákat küld az útra, akik megállítják és ütik a szörnyeket. A katonák elesnek, de idővel újak jönnek.','a szörnyek feltartása a tornyok előtt','repülők (átrepülnek felettük)'],
  ballista:['Csak repülőket lő, de azokat nagyon erősen.','denevérek, sárkányok','földi szörnyek (nem lő rájuk)'],
  lightning:['Láncvillámot lő, ami szörnyről szörnyre ugrik. A tolvajokat is felfedi.','tömeg, páncélosok','egyetlen nagyon erős szörny']}},
en:{mon:'Monsters',tow:'Towers',newT:'New tower',lock:n=>`After level ${n}`,air:'Hits air and ground',ground:'Ground targets only',airOnly:'Air targets only',phys:'Physical damage',magic:'Magic damage',good:'Good vs',weak:'Weak vs',lv4:'Branch choice at level 4',
 t:{archer:['Cheap and fast: fires lots of small arrows at a single target. It can hit anything, so it is a solid base on every level.','fast monsters, bats','armored knights'],
  cannon:['Fires slowly, but the shell explodes and also hits monsters standing nearby.','dense crowds, goblin hordes','flyers (cannot reach them)'],
  mage:['Fires a magic orb that slows its target. It pierces armor and reveals invisible thieves.','armored knights, thieves','large crowds'],
  barracks:['Sends soldiers onto the road to block and hit monsters. Soldiers fall, but new ones arrive over time.','holding monsters in front of your towers','flyers (they fly over)'],
  ballista:['Shoots only flyers, but hits them very hard.','bats, dragons','ground monsters (ignores them)'],
  lightning:['Fires chain lightning that jumps from monster to monster. It also reveals thieves.','crowds, armored foes','a single very strong monster']}},
de:{mon:'Monster',tow:'Türme',newT:'Neuer Turm',lock:n=>`Nach Level ${n}`,air:'Trifft Luft und Boden',ground:'Nur Bodenziele',airOnly:'Nur Luftziele',phys:'Physischer Schaden',magic:'Magischer Schaden',good:'Gut gegen',weak:'Schwach gegen',lv4:'Zweigwahl auf Stufe 4',
 t:{archer:['Billig und schnell: schießt viele kleine Pfeile auf ein einzelnes Ziel. Trifft alles – eine solide Basis auf jedem Level.','schnelle Monster, Fledermäuse','gepanzerte Ritter'],
  cannon:['Schießt langsam, aber die Kugel explodiert und trifft auch Monster in der Nähe.','dichte Horden, Goblinscharen','Flieger (erreicht sie nicht)'],
  mage:['Schießt eine magische Kugel, die das Ziel verlangsamt. Durchdringt Rüstung und enthüllt unsichtbare Diebe.','gepanzerte Ritter, Diebe','große Horden'],
  barracks:['Schickt Soldaten auf den Weg, die Monster aufhalten und schlagen. Soldaten fallen, doch neue kommen nach.','Monster vor deinen Türmen aufhalten','Flieger (fliegen darüber)'],
  ballista:['Schießt nur auf Flieger, trifft sie aber sehr hart.','Fledermäuse, Drachen','Bodenmonster (ignoriert sie)'],
  lightning:['Schießt Kettenblitze, die von Monster zu Monster springen. Enthüllt auch Diebe.','Horden, Gepanzerte','ein einzelnes sehr starkes Monster']}}};
const X=()=>TT[lang]||TT.en;
const ORDER=['archer','cannon','mage','barracks','ballista','lightning'];
const img=k=>`<img src="assets/towers/${k}_2.png" alt="" style="width:92%;height:92%;object-fit:contain;margin-top:-6%">`;
function towerText(k,full){const x=X(),d=TD[k],[desc,good,weak]=x.t[k];
 const tg=[(d.air&&d.ground)?'🎯 '+x.air:d.air?'🦅 '+x.airOnly:'🛡️ '+x.ground,(d.dt==='magic'?'✨ ':'⚔️ ')+(d.dt==='magic'?x.magic:x.phys)].join('\n');
 let s=`${desc}\n\n${tg}\n💪 ${x.good}: ${good}\n⚠️ ${x.weak}: ${weak}`;
 if(full&&L.bn&&L.bn[k])s+=`\n\n${x.lv4}:\n• ${L.bn[k][0]} – ${(L.bd&&L.bd[k]||[])[0]||''}\n• ${L.bn[k][1]} – ${(L.bd&&L.bd[k]||[])[1]||''}`;
 return s}
window.towerCard=function(k,full,kicker){showCard({icon:img(k),col:TD[k].col,kicker:kicker||X().newT,title:L.tw[k][0],text:towerText(k,full)})};
// új torony megnyílásakor ez a kártya jön (a régi egymondatos helyett)
introTowers=function(){for(const k of ORDER){const d=TD[k];if(d.unlock===CUR&&CUR>0&&!SAVE.seen['tower-'+k]){SAVE.seen['tower-'+k]=1;persist();towerCard(k)}}};
// Íjász és Ágyú: a tutorial végén (vagy átugrásakor) mutatkoznak be
const _te=tutEnd;tutEnd=function(){const was=!!TUT;_te();if(!was||CUR!==0||!S||S.over)return;
 for(const k of['archer','cannon'])if(!SAVE.seen['tower-'+k]){SAVE.seen['tower-'+k]=1;persist();towerCard(k)}};
// Könyvtár: Szörnyek / Tornyok fül
let tab='mon';
const _rl=renderLex;renderLex=function(){_rl();const x=X();
 $('#lextabs').innerHTML=`<button data-t="mon" class="${tab==='mon'?'on':''}">${x.mon}</button><button data-t="tow" class="${tab==='tow'?'on':''}">${x.tow}</button>`;
 if(tab!=='tow')return;txt('#lex-title',x.tow);const mx=CUR_MAX(),open=ORDER.filter(k=>TD[k].unlock<=mx).length;
 txt('#lex-count',`${open}/${ORDER.length}`);
 $('#lexgrid').innerHTML=ORDER.map(k=>{const ok=TD[k].unlock<=mx;return `<button class="lexi lexT${ok?'':' unk'}" data-tw="${k}"><span class="ltimg"><img src="assets/towers/${k}_2.png" alt=""></span><b>${ok?L.tw[k][0]:'🔒 '+x.lock(TD[k].unlock+1)}</b></button>`}).join('')};
$('#lextabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;tab=b.dataset.t;sfx('click');renderLex()});
$('#lexgrid').addEventListener('click',e=>{const b=e.target.closest('.lexT');if(!b)return;e.stopImmediatePropagation();const k=b.dataset.tw;
 if(TD[k].unlock>CUR_MAX())return mtoast('🔒 '+X().lock(TD[k].unlock+1));towerCard(k,true,X().tow)},true);
})();
