// Várvédők – billentyűzet laptopon: Szóköz = hullám, P = szünet, 1/2/3 = sebesség, Esc = vissza / bezár
(function(){
const vis=id=>{const e=document.getElementById(id);return e&&!e.hidden};
const click=id=>{const e=document.getElementById(id);if(e&&!e.disabled)e.click()};
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;
 const k=e.key;
 if(k==='Escape'){
  for(const id of['mer','bk','cf','io','lvc'])if(vis(id)){const x=document.querySelector('#'+id+' [data-close],#'+id+' .xbtn,#'+id+'-no,#'+id+'-ok');if(x)x.click();else document.getElementById(id).hidden=true;e.preventDefault();return}
  if(typeof S!=='undefined'&&S&&S.sel&&screen==='game'){S.sel=null;renderPanel();e.preventDefault();return}
  const backs={map:'map-back',skills:'sk-back',shop:'sh-back',hero:'hr-back',lex:'lex-back',settings:'s-back',vil:'vil-back',wld:'wld-back',mkt:'mkt-back'};
  if(backs[screen]){click(backs[screen]);e.preventDefault()}else if(screen==='game'&&!vis('ov'))click('mnu');return}
 if(screen!=='game'||typeof S==='undefined'||!S||S.over)return;
 if(['mer','bk','cf','io','curtain','ov'].some(vis))return;
 if(k===' '||k==='Enter'){e.preventDefault();if(S.paused||S.wave>=MAXW||(S.running&&!canEarly()))return;if(typeof WV!=='undefined'){WV.peek=0;typeof hidePeek==='function'&&hidePeek()}const g=$('#go');g.disabled=false;g.click()}
 else if(k==='p'||k==='P'){click('pause');e.preventDefault()}
 else if(k==='1'||k==='2'||k==='3'){S.speed=+k;const b=$('#spd');if(b)b.textContent=S.speed+'×'}
});
})();
