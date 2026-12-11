// Kezdők (még egy pályát sem nyertek meg): a menüben csak a Játék és a Beállítások látszik, a Játék egyből az 1. pályát indítja (normál nehézségen),
// a térkép és a szörnykönyv csak az első győzelem után nyílik meg.
(function(){
 function beginner(){try{return !Object.values(SAVE.levels||{}).some(l=>l&&l.cleared)}catch(e){return false}}
 const ing=()=>typeof inGame==='function'&&inGame();
 const LK={hu:'Az 1. pálya megnyerése után nyílik meg',en:'Unlocks after you win level 1',de:'Wird nach dem Sieg in Level 1 freigeschaltet',es:'Se desbloquea al ganar el nivel 1',fr:'Se débloque après avoir gagné le niveau 1',it:'Si sblocca dopo aver vinto il livello 1',pt:'Desbloqueia ao vencer a fase 1',nl:'Wordt ontgrendeld na het winnen van level 1',pl:'Odblokuje się po wygraniu poziomu 1',tr:'1. bölümü kazanınca açılır',ru:'Откроется после победы на 1-м уровне',ja:'レベル1をクリアすると解放されます',ko:'1레벨을 이기면 열립니다',zh:'赢得第1关后解锁'};
 const lkT=()=>LK[typeof lang!=='undefined'&&LK[lang]?lang:'en'];
 function trim(){const b=beginner();const lx=document.getElementById('m-lex');
  if(lx){lx.classList.toggle('qlk',b);if(b&&!lx.textContent.startsWith('🔒'))lx.textContent='🔒 '+lx.textContent.replace(/^🔒\s*/,'');if(!b&&lx.textContent.startsWith('🔒'))lx.textContent=lx.textContent.replace(/^🔒\s*/,'')}
  const p=document.getElementById('m-play');if(p)p.style.display=b&&ing()?'none':''}
 // a Játék gomb kezdőknél: 1. pálya (a többi kezelő előtt fut, ablak-szinten)
 const st=document.createElement('style');st.textContent='#m-lex.qlk{filter:grayscale(.85) brightness(.8)}';document.head.appendChild(st);
 window.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#m-lex')&&beginner()){e.stopImmediatePropagation();e.preventDefault();try{sfx('click')}catch(x){}typeof mtoast==='function'&&mtoast('🔒 '+lkT());return}const b=e.target.closest&&e.target.closest('#m-play');if(!b||!beginner())return;
  e.stopImmediatePropagation();e.preventDefault();try{sfx('click')}catch(x){}
  if(ing()){const c=document.getElementById('m-cont');if(c)c.click();return}
  // amíg nem nyert pályát, minden indításkor újra látja a bevezetőt: képregény, történetkártya, tutorial
  try{delete SAVE.seen.tut;delete SAVE.seen.cx1;delete SAVE.seen['st-'+LEVELS[0].id]}catch(x){}
  try{SAVE.seen.qs=1;SAVE.settings=SAVE.settings||{};if(!SAVE.settings.diff||SAVE.settings.diff==='hard')SAVE.settings.diff='normal';persist()}catch(x){}
  startGame(0)},true);
 if(typeof show==='function'){const _sh=show;show=function(id){const r=_sh.apply(this,arguments);if(id==='menu')try{trim()}catch(e){}return r}}
 if(typeof renderMenu==='function'){const _rm=renderMenu;renderMenu=function(){const r=_rm.apply(this,arguments);try{trim()}catch(e){}return r}}
 if(document.readyState==='complete')trim();else addEventListener('load',()=>setTimeout(trim,0));
})();
