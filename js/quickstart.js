// Gyors kezdés: aki még egyetlen pályát sem teljesített, annak a betöltés után egyből az 1. pálya indul (menük, térkép, nehézségválasztás nélkül).
// Akkor is, ha korábban már belekezdett, de nem nyerte meg – így a visszatérő kezdők sem akadnak el a menüben.
(function(){
 function beginner(){try{return !Object.values(SAVE.levels||{}).some(l=>l&&l.cleared)}catch(e){return false}}
 function go(){if(!beginner()||typeof screen==='undefined'||screen!=='menu'||typeof startGame!=='function')return;
  try{SAVE.seen.qs=1;SAVE.settings=SAVE.settings||{};if(!SAVE.settings.diff||SAVE.settings.diff==='hard')SAVE.settings.diff='normal';persist()}catch(e){}
  startGame(0)}
 if(document.readyState==='complete')setTimeout(go,60);else addEventListener('load',()=>setTimeout(go,60));
})();
