// CrazyGames integráció: SDK init + gameplayStart/Stop állapotfigyeléssel
(function(){
 const st=document.createElement('style');st.textContent='#s-cloud{display:none}';document.head.appendChild(st);
 let sdk=null,playing=false,ready=false;
 function ok(){return sdk&&ready&&sdk.environment!=='disabled'}
 async function init(){try{let P=window;try{if(window.parent!==window&&window.parent.CrazyGames)P=window.parent}catch(e){}sdk=P.CrazyGames&&P.CrazyGames.SDK;if(!sdk)return;await sdk.init();ready=true;
  try{sdk.game.loadingStop()}catch(e){}}catch(e){sdk=null}}
 init();
 // Jutalmazott reklám (csak a játékos választására). A Basic Launch alatt TILOS reklám → CG_ADS_ON=false; Full Launchkor true-ra kell állítani.
 window.CG_ADS_ON=false;
 window.CG_AD=function(done){if(!ok()||!sdk.ad){done(false);return}let fin=false;const end=v=>{if(fin)return;fin=true;done(v)};
  try{sdk.ad.requestAd('rewarded',{adStarted:()=>{},adFinished:()=>end(true),adError:()=>end(false)})}catch(e){end(false)}};
 setInterval(()=>{if(!ok())return;
  // a pályán töltött idő (az építési szünet is) játéknak számít; a menü, a térkép és a pálya vége nem
  const now=typeof screen!=='undefined'&&screen==='game'&&typeof S!=='undefined'&&S&&!S.over&&!document.hidden;
  if(now!==playing){playing=now;try{now?sdk.game.gameplayStart():sdk.game.gameplayStop()}catch(e){}}},400);
})();
