// Jutalmazott reklámok – CSAK a játékos választására, jutalomért. Pálya közben soha nincs reklám.
// Hol: dupla gyémánt a pálya végén, ingyenes második esély vereségnél (+ később: napi ingyen láda).
// Forrás: CrazyGames SDK (window.CG_AD, a cg.js adja; Basic Launch alatt kikapcsolva: CG_ADS_ON=false).
// A bétában teszt-reklám fut (2,5 mp-es álképernyő), hogy a felület kipróbálható legyen. GitHub/Android: nincs reklám, a gombok nem látszanak.
(function(){
const TEST=/\/beta\//.test(location.pathname)||/[?&]adtest\b/.test(location.search);
const TX={hu:['Dupla jutalom','Második esély ingyen','Reklám megtekintésével','Most nincs elérhető reklám, próbáld később.','Teszt-reklám','A jutalom megvan!'],
en:['Double reward','Free second chance','Watch an ad','No ad available right now, try again later.','Test ad','Reward received!'],
de:['Doppelte Belohnung','Gratis zweite Chance','Werbung ansehen','Gerade keine Werbung verfügbar, versuch es später.','Testwerbung','Belohnung erhalten!'],
es:['Recompensa doble','Segunda oportunidad gratis','Mira un anuncio','No hay anuncios ahora, inténtalo más tarde.','Anuncio de prueba','¡Recompensa obtenida!'],
fr:['Récompense doublée','Seconde chance gratuite','Regarde une pub','Aucune pub disponible, réessaie plus tard.','Pub de test','Récompense obtenue !'],
it:['Ricompensa doppia','Seconda possibilità gratis','Guarda una pubblicità','Nessuna pubblicità disponibile, riprova più tardi.','Pubblicità di prova','Ricompensa ottenuta!'],
pt:['Recompensa dobrada','Segunda chance grátis','Assista a um anúncio','Nenhum anúncio disponível agora, tente mais tarde.','Anúncio de teste','Recompensa recebida!'],
nl:['Dubbele beloning','Gratis tweede kans','Bekijk een advertentie','Nu geen advertentie beschikbaar, probeer het later.','Testadvertentie','Beloning ontvangen!'],
pl:['Podwójna nagroda','Darmowa druga szansa','Obejrzyj reklamę','Brak dostępnej reklamy, spróbuj później.','Reklama testowa','Nagroda odebrana!'],
tr:['Çift ödül','Ücretsiz ikinci şans','Reklam izle','Şu an reklam yok, sonra tekrar dene.','Test reklamı','Ödül alındı!'],
ru:['Двойная награда','Бесплатный второй шанс','Посмотри рекламу','Сейчас реклама недоступна, попробуй позже.','Тестовая реклама','Награда получена!'],
ja:['報酬2倍','無料でもう一度チャンス','広告を見る','今は広告がありません。あとで試してください。','テスト広告','報酬を受け取りました！'],
ko:['보상 2배','무료 두 번째 기회','광고 보기','지금은 광고가 없습니다. 나중에 다시 시도하세요.','테스트 광고','보상을 받았습니다!'],
zh:['双倍奖励','免费第二次机会','观看广告','暂时没有广告，请稍后再试。','测试广告','已获得奖励！']};
const T=()=>TX[typeof lang!=='undefined'&&TX[lang]?lang:'en'];
const avail=()=>TEST||!!(window.CG_ADS_ON&&window.CG_AD);
let busy=false;
function mute(on){try{if(typeof AC!=='undefined'&&AC){on?AC.suspend():AC.resume().catch(()=>{})}}catch(e){}}
function fake(done){const d=document.createElement('div');d.id='adtest';d.innerHTML=`<div><b>▶ ${T()[4]}</b><span>3</span></div>`;document.body.appendChild(d);
 let n=3;const sp=d.querySelector('span');const iv=setInterval(()=>{n--;sp.textContent=n;if(n<=0){clearInterval(iv);d.remove();done(true)}},800)}
function show(onReward){if(busy||!avail())return;busy=true;mute(true);
 const fin=ok=>{busy=false;mute(false);if(ok){try{onReward()}catch(e){console.error(e)}try{sfx('coin')}catch(e){}}else{typeof mtoast==='function'?mtoast(T()[3]):0}};
 if(window.CG_ADS_ON&&window.CG_AD)window.CG_AD(fin);else fake(fin)}
const css=document.createElement('style');css.textContent=`#adtest{position:fixed;inset:0;z-index:300;display:grid;place-items:center;background:#000e;color:#fff;font:700 18px system-ui}
#adtest div{display:flex;flex-direction:column;align-items:center;gap:14px}#adtest span{font-size:46px;color:#ffd65a}
.adbtn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:8px;padding:10px 12px;border-radius:12px;background:linear-gradient(#3fae4a,#23762c);border:2px solid #f2d27a;color:#fff;font-weight:800;box-shadow:0 3px 0 #14451a}
.adbtn img{width:30px;height:30px;flex:0 0 30px}.adbtn .adi{font-size:22px;line-height:1}.adbtn small{display:block;font-weight:600;font-size:11.5px;opacity:.9}
.adbtn[disabled]{filter:grayscale(1);opacity:.6}`;document.head.appendChild(css);
let ICON='<span class="adi">▶</span>';{const t=new Image();t.onload=()=>{ICON='<img src="assets/ui/ic_ad.webp?b=1797071718" alt="">'};t.src='assets/ui/ic_ad.webp?b=1797071718'}
const btn=(act,label,sub)=>`<button class="adbtn" data-ad="${act}">${ICON}<span>${label}<small>${sub}</small></span></button>`;

// 1) dupla gyémánt a pálya végén (győzelem és vereség után is, ha járt gyémánt), pályánként egyszer
function endBtns(){const g=document.getElementById('ovg');if(!g||typeof S==='undefined'||!S||!S.over)return;const old=document.getElementById('ovad');if(old)old.remove();
 if(!avail())return;const R=S.gemR||{n:0};if(!R.n||S.adDbl)return;
 const d=document.createElement('div');d.id='ovad';d.innerHTML=btn('dbl',`${T()[0]}: +${R.n} ${typeof GEMICON!=='undefined'?GEMICON:'💎'}`,T()[2]);g.after(d)}
// 2) ingyenes második esély vereségnél
if(typeof chanceHTML==='function'){const _ch=chanceHTML;chanceHTML=function(){const h=_ch.apply(this,arguments);if(!h||!avail())return h;return btn('chance',T()[1],T()[2])+h}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ad]');if(!b||b.disabled)return;e.preventDefault();try{sfx('click')}catch(x){}
 const a=b.dataset.ad;
 if(a==='dbl')show(()=>{const R=S.gemR||{n:0};if(S.adDbl||!R.n)return;S.adDbl=1;SAVE.gems+=R.n;try{persist()}catch(x){}b.closest('#ovad').remove();
  const g=document.getElementById('ovg');if(g){const s=document.createElement('b');s.className='addone';s.innerHTML=`✓ ${T()[5]} +${R.n} ${typeof GEMICON!=='undefined'?GEMICON:'💎'}`;g.appendChild(s)}try{typeof renderTop==='function'&&renderTop()}catch(x){}});
 else if(a==='chance')show(()=>{if(!S.over||S.win||S.usedChance)return;const g=SAVE.gems,c=typeof chanceCost==='function'?chanceCost():0;SAVE.gems+=c;useChance();if(SAVE.gems!==g)SAVE.gems=g;try{persist()}catch(x){}});
 else if(a.startsWith('cb:')){const f=window.ADS._cb[a.slice(3)];f&&show(f)}},true);
if(typeof end==='function'){const _en=end;end=function(){const r=_en.apply(this,arguments);try{endBtns()}catch(e){}return r}}
window.ADS={avail,show,btn,_cb:{}};
})();
