// Új játékos: a betöltés után egyből az 1. pálya indul (menük nélkül) – ugyanaz a gyors kezdés, mint a Játék gombnál.
// Csak akkor, ha még nincs semmilyen előrehaladás, és a gyors kezdés még nem futott le.
(function(){
 function fresh(){try{return !SAVE.seen.qs&&!Object.values(SAVE.levels||{}).some(l=>l&&(l.cleared||l.best||l.stars||l.rank))}catch(e){return false}}
 function go(){if(!fresh()||typeof screen==='undefined'||screen!=='menu')return;const b=document.getElementById('m-play');if(b)b.click()}
 if(document.readyState==='complete')setTimeout(go,60);else addEventListener('load',()=>setTimeout(go,60));
})();
