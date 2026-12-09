// Várvédők – telefonos app (Capacitor) kiegészítések. Böngészőben semmit nem csinál.
(function(){
const C=window.Capacitor;
if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
document.documentElement.classList.add('native');
// Felhőmentés csak a Claude-os változatban van; az appban a helyi mentés és a mentési kód marad.
const st=document.createElement('style');st.textContent='html.native #s-cloud{display:none}';document.head.appendChild(st);
// A telefon felső sávját (óra, akku) elrejtjük, hogy ne lógjon bele a játék fejlécébe.
const SB=C.Plugins&&C.Plugins.StatusBar;if(SB){try{SB.setOverlaysWebView&&SB.setOverlaysWebView({overlay:false})}catch(e){}try{SB.hide()}catch(e){}document.addEventListener('visibilitychange',()=>{if(!document.hidden)try{SB.hide()}catch(e){}})}
const App=C.Plugins&&C.Plugins.App;
if(!App)return;
const vis=id=>{const e=document.getElementById(id);return e&&!e.hidden};
const click=id=>{const e=document.getElementById(id);if(e)e.click()};
// Android vissza gomb: előbb a felugró ablakokat zárja, aztán egy képernyőt lép vissza, a főmenüből kilép.
App.addListener('backButton',()=>{
 for(const id of ['bk','cf','io','lvc','mer'])if(vis(id)){const x=document.querySelector('#'+id+' [data-close],#'+id+' .xbtn');if(x)x.click();else document.getElementById(id).hidden=true;return}
 if(vis('ctx')&&typeof S!=='undefined'&&S&&S.sel){S.sel=null;if(typeof renderPanel==='function')renderPanel();return}
 const backs={map:'map-back',skills:'sk-back',shop:'sh-back',hero:'hr-back',lex:'lex-back',settings:'s-back',vil:'vil-back',wld:'wld-back',mkt:'mkt-back'};
 if(typeof screen!=='undefined'){
  if(backs[screen]){click(backs[screen]);return}
  if(screen==='game'){if(vis('ov'))return;if(typeof openMenu==='function')openMenu();return}
 }
 App.exitApp();
});
// Ha a játékos kilép az appból (pl. hívás jön), a pálya megáll.
App.addListener('pause',()=>{if(typeof S!=='undefined'&&S&&typeof screen!=='undefined'&&screen==='game'&&!S.over&&!S.paused){const p=document.getElementById('pause');if(p)p.click()}});
})();
