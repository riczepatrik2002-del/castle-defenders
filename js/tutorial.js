// Várvédők – oktató rész az 1. pályán (csak első alkalommal, bármikor átugorható)
// Lépések: mező kiválasztása → íjásztorony → még egy torony → első hullám → arany gyűjtése → torony fejlesztése (↑) → dicséret
let TUT=null;
function tutBestTile(){let best=null,bs=0;const r=TD.archer.lv[0].r;
 for(const{x,y}of SPOTS){if(S.towers.some(t=>t.x===x&&t.y===y))continue;
  let n=0;for(const p of ROADPTS)if(Math.hypot(p.x-x-.5,p.y-y-.5)<=r)n++;if(n>bs){bs=n;best={x,y}}}return best}
function tutStart(){TUT=null;$('#tut').hidden=true;if(CUR!==0||SAVE.seen.tut)return;TUT={step:0,tile:tutBestTile(),t:0};tutRender()}
function tutEnd(){if(TUT){SAVE.seen.tut=1;persist()}TUT=null;$('#tut').hidden=true;document.querySelectorAll('.tut-hl').forEach(e=>e.classList.remove('tut-hl'))}
function tutRender(){if(!TUT)return;txt('#tut-k',L.tutK);txt('#tut-t',(L.tut[TUT.step]||I18N.en.tut[TUT.step])+(TUT.step===2||(TUT.step===3&&TUT.from1)?' '+L.tutUndo:''));txt('#tut-skip',L.skip);$('#tut').hidden=!!(S&&S.sel);tutPlace()}
// A doboz ne takarja a hullámgombot: ha a gomb a doboz alá esne, a doboz a pálya aljára kerül
function tutPlace(){const b=$('#tut'),w=$('.wvc');if(!b)return;b.classList.remove('low');if(!w||b.hidden)return;const r1=b.getBoundingClientRect(),r2=w.getBoundingClientRect();if(r2.width&&r2.top<r1.bottom+10&&r2.bottom>r1.top-10)b.classList.add('low')}
function tutGo(n){TUT.step=n;TUT.t=0;if(n===2)TUT.tile=tutBestTile();tutRender()}
function tutTick(dt){if(!TUT)return;if(screen!=='game'||S.over||CUR!==0){if(S&&S.over)tutEnd();return}
 const sel=S.sel,picking=sel&&!sel.t;
 // kiemelés a megfelelő gombon
 document.querySelectorAll('.tut-hl').forEach(e=>e.classList.remove('tut-hl'));
 const hl=q=>{const e=$(q);if(e)e.classList.add('tut-hl')};
 if((TUT.step===1||TUT.step===2)&&picking)hl('.pick[data-k=archer]');
 if(TUT.step===3){hl('.wvc');tutPlace()}
 if(TUT.step===5&&sel&&sel.t)hl('#ctx [data-act=up]');
 // ha a menü nyitva van (épp csinálod), a doboz eltűnik; amint bezárul vagy jön a következő lépés, visszajön
 {const b=$('#tut'),busy=!!sel;if(b&&b.hidden!==busy){b.hidden=busy;if(!busy)tutPlace()}}
 // ha mellékattintva bezártad a toronyválasztót, visszalépünk a mező kiválasztásához (újra látszik a kiemelés)
 if(TUT.step===1&&!picking&&S.towers.length===0){tutGo(0);return}
 // továbblépés
 if(TUT.step===0&&picking)tutGo(1);
 else if(TUT.step===1&&S.towers.length>=1){TUT.from1=S.gold<M.price(TD.archer.cost);tutGo(TUT.from1?3:2)}
 else if(TUT.step===2&&(S.towers.length>=2||S.gold<M.price(TD.archer.cost)))tutGo(3);
 else if(TUT.step===3&&S.wave>=1)tutGo(4);
 else if(TUT.step===4||TUT.step===5){if(S.towers.some(t=>t.l>0))tutGo(6);else if(TUT.step===4&&S.gold>=M.price(TD.archer.up[0]))tutGo(5)}
 else if(TUT.step===6){TUT.t+=dt;if(TUT.t>7)tutEnd()}}
// A javasolt mező lüktető kiemelése a pályán
function tutDraw(now){if(TUT&&TUT.step===5&&!(S.sel&&S.sel.t)&&S.towers[0]){const t=S.towers[0],p=.5+.5*Math.sin(now/180),g=cx;g.strokeStyle=`rgba(255,214,90,${.55+.45*p})`;g.lineWidth=3+p*2;g.beginPath();g.ellipse((t.x+.5)*T,(t.y+.58)*T,T*(.55+.06*p),T*(.4+.04*p),0,0,7);g.stroke();return}
 if(!TUT||!TUT.tile||!(TUT.step===0||TUT.step===2)||(S.sel&&!S.sel.t))return;const{x,y}=TUT.tile,p=.5+.5*Math.sin(now/180),g=cx;
 const X=(x+.5)*T,Y=(y+.58)*T;g.strokeStyle=`rgba(255,214,90,${.55+.45*p})`;g.lineWidth=3+p*2;g.beginPath();g.ellipse(X,Y,T*(.5+.06*p),T*(.36+.04*p),0,0,7);g.stroke()}
$('#tut-skip').addEventListener('click',tutEnd);
