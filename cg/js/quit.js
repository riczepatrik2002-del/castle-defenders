// Várvédők – Újrakezdés gomb a szünet/gyorsítás sávban, és megerősítés, ha csata közben kilépsz a térképre (utána nem folytatható).
(function(){
const QT={hu:['Kilépsz a csatából?','Ha most kilépsz a térképre, ez a csata elvész, és nem tudod folytatni.','Igen, kilépek'],
 en:['Leave the battle?','If you go to the map now, this battle is lost and cannot be continued.','Yes, leave'],
 de:['Schlacht verlassen?','Wenn du jetzt zur Karte gehst, ist diese Schlacht verloren und kann nicht fortgesetzt werden.','Ja, verlassen'],
 es:['¿Salir de la batalla?','Si vas al mapa ahora, perderás esta batalla y no podrás continuarla.','Sí, salir'],
 fr:['Quitter la bataille ?','Si tu vas à la carte maintenant, cette bataille est perdue et ne pourra pas être reprise.','Oui, quitter'],
 it:['Lasciare la battaglia?','Se ora vai alla mappa, questa battaglia andrà persa e non potrai continuarla.','Sì, esci'],
 pt:['Sair da batalha?','Se você for ao mapa agora, esta batalha será perdida e não poderá ser continuada.','Sim, sair'],
 nl:['De strijd verlaten?','Als je nu naar de kaart gaat, is deze strijd verloren en kun je niet verder spelen.','Ja, verlaten'],
 pl:['Opuścić bitwę?','Jeśli teraz przejdziesz do mapy, ta bitwa przepadnie i nie będzie można jej kontynuować.','Tak, wyjdź'],
 tr:['Savaştan çıkılsın mı?','Şimdi haritaya gidersen bu savaş kaybedilir ve devam ettirilemez.','Evet, çık'],
 ru:['Покинуть битву?','Если сейчас выйти на карту, эта битва будет потеряна и продолжить её не получится.','Да, выйти'],
 ja:['バトルを抜けますか？','今マップに戻ると、このバトルは失われ、続きから遊べません。','はい、抜ける'],
 ko:['전투에서 나갈까요?','지금 지도로 나가면 이 전투는 사라지며 이어서 할 수 없습니다.','네, 나가기'],
 zh:['离开战斗？','现在返回地图，本场战斗将作废，无法继续。','是，离开']};
const Q=()=>QT[lang]||QT.en;
// 1) Újrakezdés gomb a jobb oldali sávban (szünet · gyorsítás · újrakezdés · menü)
const hb=document.createElement('button');hb.id='hrst';
hb.innerHTML='<svg viewBox="0 0 20 20"><path d="M15.5 10a5.5 5.5 0 1 1-1.8-4.1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M14.6 2.6v3.9h-3.9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$('#hudR').insertBefore(hb,$('#mnu'));
hb.addEventListener('click',e=>{e.stopPropagation();sfx('click');$('#rst').click()});
const lbl=()=>{hb.setAttribute('aria-label',L.rst);hb.title=L.rst};lbl();
const _rm=renderMenu;renderMenu=function(){lbl();return _rm.apply(this,arguments)};
// 2) Kilépés a térképre csata közben: figyelmeztetés, utána a csata lezárul (nincs „Folytatás”)
function abandon(){if(!S)return;S.over=true;S.running=false;S.q=[];S.sel=null;$('#mer')&&($('#mer').hidden=true);renderMenu()}
const _sh=show;show=function(id){const r=_sh.apply(this,arguments);if(id==='menu')try{renderMenu()}catch(e){}return r};
document.addEventListener('click',e=>{const b=e.target.closest('#m-play');if(!b||!inGame())return;e.stopImmediatePropagation();e.preventDefault();
 const q=Q();ask(q[0],q[1],q[2],()=>{abandon();openMap()})},true);
})();
