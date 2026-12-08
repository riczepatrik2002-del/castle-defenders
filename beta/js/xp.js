// Várvédők – Hadvezér-szint: a csaták dicsőséget adnak, szintlépéskor képességpont jár (a Haditanácsban ezt költöd, nem a csillagot)
(function(){
const CT={hu:{lv:n=>`Hadvezér ${n}. szint`,g:'dicsőség',up:n=>`Szintlépés! ${n}. szint`,pt:n=>`+${n} képességpont`,ptsL:n=>`${n} ✦ szabad`,no:'Kevés ✦',
  k:'Hadvezér-szint',x:'A csatákban dicsőséget gyűjtesz: minden legyőzött szörny, minden túlélt hullám és főleg a megnyert pálya ad belőle – több csillagért és nehéz fokozaton többet. A visszajátszott pályák is adnak dicsőséget.\n\nMinden szintlépés képességpontot (✦) ad – minél magasabb a szint, annál többet (az elején és a 10. szinttől 2, a 20.-tól 3…). A legmagasabb szint a 100. A pontokat a Haditanácsban költheted el.\n\nA csillagok a pálya értékelését mutatják, és több dicsőséget hoznak.'},
 en:{lv:n=>`Commander level ${n}`,g:'glory',up:n=>`Level up! Level ${n}`,pt:n=>`+${n} skill point${n>1?'s':''}`,ptsL:n=>`${n} ✦ free`,no:'Need ✦',
  k:'Commander level',x:'You earn glory in battle: every monster slain, every wave survived and above all every level won – more for more stars and on hard. Replayed levels give glory too.\n\nEvery level up gives skill points (✦) – the higher the level, the more (2 at the start and from level 10, 3 from level 20…). The maximum level is 100. Spend them in the War Council.\n\nStars rate your performance on a level and bring more glory.'},
 de:{lv:n=>`Feldherr Stufe ${n}`,g:'Ruhm',up:n=>`Stufe aufgestiegen! Stufe ${n}`,pt:n=>`+${n} Fähigkeitspunkt${n>1?'e':''}`,ptsL:n=>`${n} ✦ frei`,no:'Zu wenig ✦',
  k:'Feldherrenstufe',x:'Im Kampf sammelst du Ruhm: jedes besiegte Monster, jede überstandene Welle und vor allem jedes gewonnene Level – mehr für mehr Sterne und auf Schwer. Auch wiederholte Level bringen Ruhm.\n\nJeder Aufstieg bringt Fähigkeitspunkte (✦) – je höher die Stufe, desto mehr (am Anfang und ab Stufe 10 zwei, ab 20 drei…). Die Höchststufe ist 100. Gib sie im Kriegsrat aus.\n\nSterne bewerten deine Leistung und bringen mehr Ruhm.'}};
v11merge(CT,'CT');const C=()=>CT[lang]||CT.en;
// a többi nyelvben a pont jele ✦ lesz a ★ helyett
for(const lg in I18N){const o=I18N[lg];if(!o)continue;const c=CT[lg];
 if(c){o.ptsL=c.ptsL;o.noStars=c.no}else{const p=o.ptsL;if(typeof p==='function')o.ptsL=n=>String(p(n)).replace(/★/g,'✦');if(typeof o.noStars==='string')o.noStars=o.noStars.replace(/★/g,'✦')}}
if(typeof L!=='undefined'&&L){const c=CT[lang];if(c){L.ptsL=c.ptsL;L.noStars=c.no}}
const MAXL=100,need=l=>40+l*6;// l → l+1
const cum=l=>{let s=0;for(let i=1;i<l;i++)s+=need(i);return s};
window.cmdLevel=()=>{let g=SAVE.glory||0,l=1;while(l<MAXL&&g>=need(l)){g-=need(l);l++}return l>=MAXL?{l,g:1,n:1,max:1}:{l,g,n:need(l)}};
// szintlépésenként 1 + szint/10 pont: a 100. szintre kijön a teljes fa
const ptsAt=l=>{let p=0;for(let i=2;i<=l;i++)p+=i<10?2:1+Math.floor(i/10);return p};
window.cmdPoints=()=>ptsAt(cmdLevel().l);
// régi mentés: a csillagokból ugyanannyi pont (legalább)
if(SAVE.glory===undefined||!SAVE.glv2){const st=totalStars();let l=1;while(ptsAt(l)<st)l++;SAVE.glory=Math.max(SAVE.glory&&SAVE.glv2?SAVE.glory:0,cum(l));SAVE.glv2=1;persist()}
// csata közbeni dicsőség
const _k=kill;kill=function(e){const was=e.gone;_k(e);if(!was&&S)S.glo=(S.glo||0)+(ED[e.k].boss?10:.25)};
const _end=end;end=function(win){if(S.over)return _end(win);const ls=levelSave(LV.id),rep=!!ls.cleared,l0=cmdLevel().l;_end(win);
 const waves=win?MAXW:Math.max(0,S.wave-1);let n=(S.glo||0)+waves*2;
 if(win){let b=(30+CUR*3)*(1+.25*(S.stars||1))*(diff()==='hard'?1.5:1);if(rep)b*=.6;n+=b}
 if(window.isEndless&&isEndless())n*=.25;n=Math.round(n);SAVE.glory=(SAVE.glory||0)+n;const l1=cmdLevel().l;S.cmdR={n,l0,l1,p:ptsAt(l1)-ptsAt(l0)};persist();if(!$('#ov').hidden)addEnd()};
function bar(){const c=cmdLevel();return `<div class="cxbar"><i style="width:${Math.round(100*c.g/c.n)}%"></i></div><small>${c.max?'MAX':c.g+'/'+c.n}</small>`}
function addEnd(){const R=S.cmdR;if(!R||!R.n||$('#ovg .ovcmd'))return;const c=C(),up=R.l1>R.l0;
 $('#ovg').insertAdjacentHTML('beforeend',`<div class="ovcmd${up?' up':''}"><span class="cxlv">${R.l1}</span><div><b>+${R.n} ${c.g}</b><span>${up?c.up(R.l1)+' · '+c.pt(R.p):c.lv(R.l1)}</span>${bar()}</div></div>`);
 if(up&&!R.shown){R.shown=1;setTimeout(()=>{sfx('rank');buzz(30)},900)}}
const _se=showEnd;showEnd=function(){_se.apply(this,arguments);addEnd()};
// sáv a térképen és a Haditanácsban
function strip(id,after){let el=$('#'+id);if(!el){el=document.createElement('button');el.id=id;el.className='cmdstrip';$(after).insertAdjacentElement('afterend',el);el.addEventListener('click',()=>{sfx('click');showCard({icon:'<span class="cxlv big">'+cmdLevel().l+'</span>',col:'#3f6fb0',kicker:C().k,title:C().lv(cmdLevel().l),text:C().x})})}
 const cl=cmdLevel();el.innerHTML=`<span class="cxlv">${cl.l}</span><span class="cxt">${C().lv(cl.l)}</span>${bar()}`}
const _om=openMap;openMap=function(){const r=_om.apply(this,arguments);try{strip('cmdmap','#map .mapbar')}catch(e){}return r};
const fixL=()=>{const c=CT[lang];if(c){L.ptsL=c.ptsL;L.noStars=c.no}else{if(typeof L.ptsL==='function'&&!L.ptsL._x){const p=L.ptsL;L.ptsL=n=>String(p(n)).replace(/★/g,'✦');L.ptsL._x=1}if(typeof L.noStars==='string')L.noStars=L.noStars.replace(/★/g,'✦')}};
const _rs=renderSkills;renderSkills=function(){fixL();_rs.apply(this,arguments);try{strip('cmdsk','#skills .mapbar')}catch(e){}};
})();
