// Fekvő telefonon a pálya csak egy keskeny csík: érintőképernyős, alacsony, fekvő nézetben kérjük az elforgatást
(function(){
const TX={hu:'Fordítsd álló helyzetbe a telefonodat!',en:'Please turn your phone to portrait!',de:'Bitte dreh dein Handy ins Hochformat!',es:'¡Gira tu teléfono en vertical!',fr:'Tourne ton téléphone en mode portrait !',it:'Ruota il telefono in verticale!',pt:'Gire o celular para a vertical!',nl:'Draai je telefoon rechtop!',pl:'Obróć telefon pionowo!',tr:'Lütfen telefonunu dik tut!',ru:'Поверни телефон вертикально!',ja:'スマホを縦向きにしてください！',ko:'휴대폰을 세로로 돌려 주세요!',zh:'请把手机竖过来！'};
const d=document.createElement('div');d.id='rot';d.innerHTML='<div class="rti">📱</div><p id="rot-t"></p>';document.body.appendChild(d);
const st=document.createElement('style');st.textContent=`#rot{position:fixed;inset:0;z-index:200;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(circle at 50% 40%,#3a2a18,#120c06);color:#f5e6c4;text-align:center;padding:20px}
#rot.on{display:flex}#rot .rti{font-size:64px;animation:rtz 1.8s ease-in-out infinite}#rot p{margin:0;font:800 clamp(18px,4.5vh,26px)/1.3 system-ui}
@keyframes rtz{0%,25%{transform:rotate(-90deg)}60%,100%{transform:rotate(0)}}`;document.head.appendChild(st);
const touch=()=>('ontouchstart' in window)||navigator.maxTouchPoints>0;
function chk(){const on=touch()&&innerWidth>innerHeight&&innerHeight<520;d.classList.toggle('on',on);
 if(on){try{document.getElementById('rot-t').textContent=TX[typeof lang!=='undefined'&&TX[lang]?lang:'en']}catch(e){}
  try{if(typeof S!=='undefined'&&S&&screen==='game'&&!S.over&&!S.paused){S.paused=true;if(typeof setPauseBtn==='function')setPauseBtn()}}catch(e){}}}
addEventListener('resize',chk);addEventListener('orientationchange',()=>setTimeout(chk,200));chk();
})();
