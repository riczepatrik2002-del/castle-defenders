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
v11merge(TT,'TT');const X=()=>TT[lang]||TT.en;
const ORDER=['archer','cannon','mage','barracks','ballista','lightning'];
const img=k=>`<img src="assets/towers/${k}_2.webp?b=1797538885" alt="" style="width:92%;height:92%;object-fit:contain;margin-top:-6%">`;
function towerText(k,full){const x=X(),d=TD[k],[desc,good,weak]=x.t[k];
 const tg=[(d.air&&d.ground)?'🎯 '+x.air:d.air?'🦅 '+x.airOnly:'🛡️ '+x.ground,(d.dt==='magic'?'✨ ':'⚔️ ')+(d.dt==='magic'?x.magic:x.phys)].join('\n');
 let s=`${desc}\n\n${tg}\n💪 ${x.good}: ${good}\n⚠️ ${x.weak}: ${weak}`;
 if(full&&L.bn&&L.bn[k])s+=`\n\n${x.lv4}:\n• ${L.bn[k][0]} – ${(L.bd&&L.bd[k]||[])[0]||''}\n• ${L.bn[k][1]} – ${(L.bd&&L.bd[k]||[])[1]||''}`+(L.bn[k][2]&&SAVE.seen['tower-shadow']?`\n• ${L.bn[k][2]} – ${(L.bd&&L.bd[k]||[])[2]||''}`:'');
 return s}
window.towerCard=function(k,full,kicker){showCard({icon:img(k),col:TD[k].col,kicker:kicker||X().newT,title:L.tw[k][0],text:towerText(k,full)})};
// új torony megnyílásakor ez a kártya jön (a régi egymondatos helyett)
introTowers=function(){for(const k of ORDER){const d=TD[k];if(d.unlock===CUR&&CUR>0&&!SAVE.seen['tower-'+k]){SAVE.seen['tower-'+k]=1;persist();towerCard(k)}}};
// Íjász és Ágyú: a tutorial végén (vagy átugrásakor) mutatkoznak be
const TE={hu:['Kiképzés','Kiképzés teljesítve!','Mostantól te irányítasz! Építs, fejlessz, és ne engedd a szörnyeket a várhoz.\n\nHa elakadsz: a Könyvtárban minden tornyot és szörnyet megtalálsz.'],
 en:['Training','Training complete!','From now on you are in command! Build, upgrade, and keep the monsters away from the castle.\n\nStuck? The Library has every tower and monster.'],
 de:['Ausbildung','Ausbildung abgeschlossen!','Ab jetzt hast du das Kommando! Baue, verbessere und halte die Monster von der Burg fern.\n\nNicht weiter? In der Bibliothek findest du alle Türme und Monster.'],
 es:['Entrenamiento','¡Entrenamiento completado!','¡Desde ahora tú mandas! Construye, mejora y mantén a los monstruos lejos del castillo.\n\n¿Atascado? En la Biblioteca están todas las torres y monstruos.'],
 fr:['Entraînement','Entraînement terminé !','Désormais, c\'est toi qui commandes ! Construis, améliore et tiens les monstres loin du château.\n\nBloqué ? La Bibliothèque contient toutes les tours et tous les monstres.'],
 it:['Addestramento','Addestramento completato!','D\'ora in poi comandi tu! Costruisci, potenzia e tieni i mostri lontani dal castello.\n\nBloccato? In Biblioteca trovi tutte le torri e i mostri.'],
 pt:['Treinamento','Treinamento concluído!','A partir de agora você comanda! Construa, melhore e mantenha os monstros longe do castelo.\n\nTravou? Na Biblioteca estão todas as torres e monstros.'],
 nl:['Training','Training voltooid!','Vanaf nu heb jij het bevel! Bouw, verbeter en houd de monsters weg van het kasteel.\n\nVast? In de Bibliotheek vind je alle torens en monsters.'],
 pl:['Szkolenie','Szkolenie ukończone!','Od teraz ty dowodzisz! Buduj, ulepszaj i nie dopuść potworów do zamku.\n\nUtknąłeś? W Bibliotece znajdziesz wszystkie wieże i potwory.'],
 tr:['Eğitim','Eğitim tamamlandı!','Artık komuta sende! İnşa et, geliştir ve canavarları kaleden uzak tut.\n\nTakıldın mı? Kütüphanede tüm kuleler ve canavarlar var.'],
 ru:['Обучение','Обучение пройдено!','Теперь командуешь ты! Строй, улучшай и не подпускай монстров к замку.\n\nЗастрял? В Библиотеке есть все башни и монстры.'],
 ja:['訓練','訓練完了！','ここからはあなたが指揮官！建てて、強化して、モンスターを城に近づけるな。\n\n困ったら図書館で塔とモンスターを確認しよう。'],
 ko:['훈련','훈련 완료!','이제 당신이 지휘합니다! 짓고, 강화하고, 몬스터가 성에 닿지 못하게 하세요.\n\n막히면 도서관에서 모든 탑과 몬스터를 볼 수 있어요.'],
 zh:['训练','训练完成！','从现在起由你指挥！建造、升级，别让怪物靠近城堡。\n\n卡关了？图书馆里有所有塔和怪物的资料。']};
const _te=tutEnd;tutEnd=function(){const was=TUT?TUT.step:-1;_te();if(was<0||CUR!==0||!S||S.over)return;
 if(was===6){const t=TE[lang]||TE.en;showCard({icon:'<span style="font-size:54px;line-height:1">🎓</span>',col:'#3f8f4a',kicker:t[0],title:t[1],text:t[2]});sfx('win')}
 for(const k of ORDER)if(TD[k].unlock===0&&!SAVE.seen['tower-'+k]){SAVE.seen['tower-'+k]=1;persist();towerCard(k)}};
// az építőmenüben az ezen a pályán megnyílt torony „ÚJ” jelzést kap
const NEWW={hu:'ÚJ',en:'NEW',de:'NEU',es:'NUEVO',fr:'NOUVEAU',it:'NUOVO',pt:'NOVO',nl:'NIEUW',pl:'NOWA',tr:'YENİ',ru:'НОВАЯ',ja:'NEW',ko:'NEW',zh:'新'};
const _rp=renderPanel;renderPanel=function(){_rp.apply(this,arguments);document.querySelectorAll('#ctx .pick[data-k]').forEach(b=>{const d=TD[b.dataset.k],n=d&&d.unlock===CUR&&CUR>0;b.classList.toggle('nwt',!!n);if(n)b.dataset.nw=NEWW[lang]||'NEW'})};
// Könyvtár: Szörnyek / Tornyok fül
let tab='mon';
const _rl=renderLex;renderLex=function(){_rl();const x=X();
 $('#lextabs').innerHTML=`<button data-t="mon" class="${tab==='mon'?'on':''}">${x.mon}</button><button data-t="tow" class="${tab==='tow'?'on':''}">${x.tow}</button>`;
 if(tab!=='tow')return;txt('#lex-title',x.tow);const mx=CUR_MAX(),open=ORDER.filter(k=>TD[k].unlock<=mx).length;
 txt('#lex-count',`${open}/${ORDER.length}`);
 $('#lexgrid').innerHTML=ORDER.map(k=>{const ok=TD[k].unlock<=mx;return `<button class="lexi lexT${ok?'':' unk'}" data-tw="${k}"><span class="ltimg"><img src="assets/towers/${k}_2.webp?b=1797538885" alt=""></span><b>${ok?L.tw[k][0]:'🔒 '+x.lock(TD[k].unlock+1)}</b></button>`}).join('')};
$('#lextabs').addEventListener('click',e=>{const b=e.target.closest('button[data-t]');if(!b)return;tab=b.dataset.t;sfx('click');renderLex()});
$('#lexgrid').addEventListener('click',e=>{const b=e.target.closest('.lexT');if(!b)return;e.stopImmediatePropagation();const k=b.dataset.tw;
 if(TD[k].unlock>CUR_MAX())return mtoast('🔒 '+X().lock(TD[k].unlock+1));towerCard(k,true,X().tow)},true);
})();
