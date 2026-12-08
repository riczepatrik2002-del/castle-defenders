// Várvédők – FŐBOSSOK a biomzáró pályák (10., 20., 30.) legvégén.
// Egyszer jönnek, az utolsó hullám végén: nagyobbak, erősebbek, saját képességgel és kísérőkkel.
(function(){
const LT={hu:{k:'FŐBOSS',warlord:'Gorrak, a Goblin Hadúr',titan:'Az Ősi Kolosszus',frostwyrm:'Malgor Jégsárkánya',come:n=>`${n} közeleg!`},
 en:{k:'FINAL BOSS',warlord:'Gorrak the Goblin Warlord',titan:'The Ancient Colossus',frostwyrm:"Malgor's Frost Wyrm",come:n=>`${n} approaches!`},
 de:{k:'ENDBOSS',warlord:'Gorrak, der Goblin-Kriegsherr',titan:'Der Uralte Koloss',frostwyrm:'Malgors Frostwyrm',come:n=>`${n} naht!`},
 es:{k:'JEFE FINAL',warlord:'Gorrak, Señor de la Guerra Goblin',titan:'El Coloso Ancestral',frostwyrm:'El Dragón de Hielo de Malgor',come:n=>`¡${n} se acerca!`},
 fr:{k:'BOSS FINAL',warlord:'Gorrak, Seigneur de guerre gobelin',titan:'Le Colosse Ancien',frostwyrm:'Le Dragon de givre de Malgor',come:n=>`${n} approche !`},
 it:{k:'BOSS FINALE',warlord:'Gorrak, Signore della Guerra Goblin',titan:'Il Colosso Antico',frostwyrm:'Il Drago di Ghiaccio di Malgor',come:n=>`${n} si avvicina!`},
 pt:{k:'CHEFE FINAL',warlord:'Gorrak, Senhor da Guerra Goblin',titan:'O Colosso Ancestral',frostwyrm:'O Dragão de Gelo de Malgor',come:n=>`${n} se aproxima!`},
 nl:{k:'EINDBAAS',warlord:'Gorrak, de Goblin-krijgsheer',titan:'De Oeroude Kolos',frostwyrm:'Malgors IJsdraak',come:n=>`${n} nadert!`},
 pl:{k:'BOSS KOŃCOWY',warlord:'Gorrak, Goblini Watażka',titan:'Pradawny Kolos',frostwyrm:'Lodowy Smok Malgora',come:n=>`${n} nadciąga!`},
 tr:{k:'SON BOSS',warlord:'Goblin Savaş Lordu Gorrak',titan:'Kadim Dev',frostwyrm:"Malgor'un Buz Ejderhası",come:n=>`${n} geliyor!`},
 ru:{k:'ФИНАЛЬНЫЙ БОСС',warlord:'Горрак, гоблинский военачальник',titan:'Древний Колосс',frostwyrm:'Ледяной змей Малгора',come:n=>`${n} приближается!`},
 ja:{k:'ラスボス',warlord:'ゴブリン大将ゴラック',titan:'古の巨像',frostwyrm:'マルゴルの氷竜',come:n=>`${n}が来る！`},
 ko:{k:'최종 보스',warlord:'고블린 군벌 고락',titan:'고대의 거상',frostwyrm:'말고르의 얼음 용',come:n=>`${n}이(가) 다가옵니다!`},
 zh:{k:'最终首领',warlord:'哥布林军阀戈拉克',titan:'远古巨像',frostwyrm:'马尔戈的冰霜巨龙',come:n=>`${n}来了！`}};
const X=()=>LT[lang]||LT.en;
const LORDS={warlord:'rider',titan:'colossus',frostwyrm:'icedrake'};
ED.warlord={...ED.rider,hp:4000,sp:.32,rw:450,sz:.62,dmg:20,atk:30,armor:.2,abT:5,boss:1,lord:1,base:'rider',minion:'wolf',drop:'boar',dropN:3};
ED.titan={...ED.colossus,hp:5500,sp:.3,rw:500,sz:.74,dmg:20,armor:.35,abT:6.5,lord:1,base:'colossus',minion:'ork'};
ED.frostwyrm={...ED.icedrake,hp:3600,sp:.34,rw:550,sz:.72,dmg:20,abT:4.5,lord:1,base:'icedrake',minion:'bat'};
for(const T of[typeof COUNTER!=='undefined'?COUNTER:null,typeof COUNTER_BR!=='undefined'?COUNTER_BR:null,GAP])if(T)for(const k in LORDS)if(T[LORDS[k]]!==undefined&&T[k]===undefined)T[k]=T[LORDS[k]];
for(const k in LORDS){const s=LORDS[k];if(typeof ESPR!=='undefined')ESPR[k]=ESPR[s];if(typeof EWI!=='undefined')EWI[k]=EWI[s];if(typeof EWALK!=='undefined')EWALK[k]=EWALK[s];if(typeof EBOX!=='undefined'&&EBOX[s])EBOX[k]=EBOX[s];BOSS_WARN.push(k)}
// nevek és figyelmeztetés minden nyelven
for(const lg in I18N){const o=I18N[lg],t=LT[lg]||LT.en;if(!o)continue;o.en=o.en||{};o.bossW=o.bossW||{};
 for(const k in LORDS){o.en[k]=Array.isArray(o.en[LORDS[k]])?[t[k],...o.en[LORDS[k]].slice(1)]:t[k];o.bossW[k]=`${t.k}: ${t.come(t[k])}`}}
// a biomzáró pályák: a fő-faj korábbi megjelenései helyett más erős ellenség; a főboss az utolsó hullám legvégén, egyedül
const P=w=>parseWave(w).map(g=>g.slice());
function setLord(id,lord,fix){const lv=LEVELS.find(l=>l.id===id);if(!lv)return;fix(lv.waves);const last=P(lv.waves.at(-1)).filter(g=>g[0]!==LORDS[lord]);last.push([lord,1,0]);lv.waves[lv.waves.length-1]=last}
setLord('forest-10','warlord',w=>{w[w.length-1]=P(w.at(-1)).filter(g=>g[0]!=='treant')});
setLord('desert-10','titan',w=>{w[14]='t3 k4 o8';w[w.length-1]=P(w.at(-1)).filter(g=>g[0]!=='worm')});
setLord('snow-10','frostwyrm',w=>{w[9]='y2 f2 w8';w[w.length-1]=P(w.at(-1)).filter(g=>g[0]!=='colossus')});
// megjelenés: nagy felirat, dob, rázkódás
let lordE=null;
const _sp=spawn;spawn=function(k){const r=_sp.apply(this,arguments);const E=ED[k];
 if(E&&E.lord&&S){const e=S.enemies[S.enemies.length-1];if(e&&e.k===k){lordE=e;const b=document.createElement('div');b.className='bigban lordban';b.innerHTML=`<small>${X().k}</small>${X()[k]}`;document.body.appendChild(b);setTimeout(()=>b.remove(),3200);shake(.8,.5);sfx('boss');buzz(60)}}
 return r};
// képesség: az alapfaj képessége, gyakrabban + kísérők idézése
const _bt=bossTick;bossTick=function(e,E,dt){if(!E.lord)return _bt(e,E,dt);
 const before=e.ab;const k=e.k;e.k=E.base;try{_bt(e,E,dt)}finally{e.k=k}
 if(e.ab>before&&!e.gone&&!(e.under>0)){const m=E.minion,n=S.wave>=MAXW?3:2;for(let i=0;i<n;i++){spawn(m,e.r,Math.max(0,e.d-.4-i*.35),hpScale(m,S.wave))}
  puff(e.x,e.y,'#ff6a4a',14,2.2,.08,.6);S.fx.push({ring:1,col:'#ff8a6a',x:e.x,y:e.y,r:1.8,t:0,life:.5})}};
// aura a főboss alatt
const _de=drawEnemy;drawEnemy=function(e,g,U,now){const E=ED[e.k];if(E&&E.lord&&!(e.under>0)&&(!g||g===cx)){const u=U||T,X0=e.x*u,Y0=e.y*u,r=E.sz*u,p=.5+.5*Math.sin((now||performance.now())/220);
  cx.save();cx.globalAlpha=.28+.2*p;cx.fillStyle='#ff3a2a';cx.beginPath();cx.ellipse(X0,Y0+r*.85,r*(1.25+.12*p),r*(.45+.05*p),0,0,7);cx.fill();cx.globalAlpha=.5;cx.strokeStyle='#ffd65a';cx.lineWidth=2;cx.stroke();cx.restore()}
 return _de.apply(this,arguments)};
// életerő-sáv a képernyő tetején
const bar=document.createElement('div');bar.id='lordbar';bar.hidden=true;bar.innerHTML='<b></b><i><u></u></i>';document.body.appendChild(bar);
setInterval(()=>{const e=lordE,on=!!(e&&S&&S.enemies.includes(e)&&!e.gone&&screen==='game'&&!S.over&&$('#bk').hidden);bar.hidden=!on;if(!on){if(e&&(e.gone||!S||S.over))lordE=null;return}
 bar.querySelector('b').textContent=X()[e.k];bar.querySelector('u').style.width=Math.max(0,100*e.hp/e.max)+'%'},120);
const st=document.createElement('style');st.textContent=`#lordbar{position:fixed;top:calc(env(safe-area-inset-top,0px) + 54px);left:50%;transform:translateX(-50%);width:min(78vw,420px);z-index:40;pointer-events:none;text-align:center;font:800 13px system-ui;color:#ffe58a;text-shadow:0 2px 3px #000}
#lordbar i{display:block;height:12px;margin-top:3px;border-radius:7px;background:#2a0d08;border:2px solid #c98f1c;overflow:hidden;box-shadow:0 0 10px #ff3a2a88}#lordbar u{display:block;height:100%;background:linear-gradient(#ff7a5a,#b3160c);transition:width .15s}
.lordban{color:#ffd65a}.lordban small{display:block;font-size:.45em;letter-spacing:.2em;color:#ff8a6a}`;document.head.appendChild(st);
})();
