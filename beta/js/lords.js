// Várvédők – FŐBOSSOK a biomzáró pályák (10., 20., 30.) legvégén.
// Egyszer jönnek, az utolsó hullám végén: nagyobbak, erősebbek, saját képességgel és kísérőkkel.
(function(){
const LT={hu:{k:'FŐBOSS',entlord:'Az Entpásztor',scorpqueen:'A Skorpiókirálynő',frostwyrm:'Malgor Jégsárkánya',come:n=>`${n} közeleg!`},
 en:{k:'FINAL BOSS',entlord:'The Ent Shepherd',scorpqueen:'The Scorpion Queen',frostwyrm:"Malgor's Frost Wyrm",come:n=>`${n} approaches!`},
 de:{k:'ENDBOSS',entlord:'Der Ent-Hirte',scorpqueen:'Die Skorpionkönigin',frostwyrm:'Malgors Frostwyrm',come:n=>`${n} naht!`},
 es:{k:'JEFE FINAL',entlord:'El Pastor de Ents',scorpqueen:'La Reina Escorpión',frostwyrm:'El Dragón de Hielo de Malgor',come:n=>`¡${n} se acerca!`},
 fr:{k:'BOSS FINAL',entlord:'Le Berger des Ents',scorpqueen:'La Reine Scorpion',frostwyrm:'Le Dragon de givre de Malgor',come:n=>`${n} approche !`},
 it:{k:'BOSS FINALE',entlord:'Il Pastore degli Ent',scorpqueen:'La Regina Scorpione',frostwyrm:'Il Drago di Ghiaccio di Malgor',come:n=>`${n} si avvicina!`},
 pt:{k:'CHEFE FINAL',entlord:'O Pastor dos Ents',scorpqueen:'A Rainha Escorpião',frostwyrm:'O Dragão de Gelo de Malgor',come:n=>`${n} se aproxima!`},
 nl:{k:'EINDBAAS',entlord:'De Entherder',scorpqueen:'De Schorpioenkoningin',frostwyrm:'Malgors IJsdraak',come:n=>`${n} nadert!`},
 pl:{k:'BOSS KOŃCOWY',entlord:'Pasterz Entów',scorpqueen:'Królowa Skorpionów',frostwyrm:'Lodowy Smok Malgora',come:n=>`${n} nadciąga!`},
 tr:{k:'SON BOSS',entlord:'Ent Çobanı',scorpqueen:'Akrep Kraliçe',frostwyrm:"Malgor'un Buz Ejderhası",come:n=>`${n} geliyor!`},
 ru:{k:'ФИНАЛЬНЫЙ БОСС',entlord:'Пастырь энтов',scorpqueen:'Королева скорпионов',frostwyrm:'Ледяной змей Малгора',come:n=>`${n} приближается!`},
 ja:{k:'ラスボス',entlord:'エントの羊飼い',scorpqueen:'サソリの女王',frostwyrm:'マルゴルの氷竜',come:n=>`${n}が来る！`},
 ko:{k:'최종 보스',entlord:'엔트 목자',scorpqueen:'전갈 여왕',frostwyrm:'말고르의 얼음 용',come:n=>`${n}이(가) 다가옵니다!`},
 zh:{k:'最终首领',entlord:'树人牧者',scorpqueen:'蝎后',frostwyrm:'马尔戈的冰霜巨龙',come:n=>`${n}来了！`}};
const X=()=>LT[lang]||LT.en;
const LORDS={entlord:'treant',scorpqueen:'worm',frostwyrm:'icedrake'};
ED.entlord={...ED.treant,hp:2900,sp:.3,rw:450,sz:.74,dmg:20,armor:.15,abT:6,lord:1,base:'treant',minion:'wolf'};
ED.scorpqueen={...ED.worm,hp:2600,sp:.34,rw:500,sz:.7,dmg:20,armor:.15,abT:9,lord:1,base:'worm',minion:'ork',col:'#8a3a22',dk:'#4a1a0e'};
ED.frostwyrm={...ED.icedrake,hp:3600,sp:.34,rw:550,sz:.72,dmg:20,abT:4.5,lord:1,base:'icedrake',minion:'bat',col:'#5a5ab8',dk:'#2a2a6a'};
for(const T of[typeof COUNTER!=='undefined'?COUNTER:null,typeof COUNTER_BR!=='undefined'?COUNTER_BR:null,GAP])if(T)for(const k in LORDS)if(T[LORDS[k]]!==undefined&&T[k]===undefined)T[k]=T[LORDS[k]];
function ld(src,walk,k){const im=new Image();im.onload=()=>{const mk=c=>{const v=document.createElement('canvas');v.width=im.width;v.height=im.height;const x=v.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,v.width,v.height);return v};im.white=mk('#fff');im.ice=mk('#8fdcff');
  if(walk)im.n=Math.max(1,Math.round(im.width/EWALK[k][0]));else{im.hf=.9;try{const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.drawImage(im,0,0,48,48);const d=g.getImageData(0,0,48,48).data;let top=48;for(let i=0;i<48*48;i++)if(d[i*4+3]>60){top=Math.floor(i/48);break}im.hf=(48-top)/48;let l=48,r=0;for(let i=0;i<48*48;i++)if(d[i*4+3]>60){const x=i%48;if(x<l)l=x;if(x>r)r=x}im.wf=(r-l+1)/48}catch(e){}}im.ok=1};im.src=src;return im}
for(const k in LORDS){const s=LORDS[k];EWALK[k]=EWALK[s];ESPR[k]=ld(`assets/enemies/${k}.png?b=1796722063`,0,k);EWI[k]=ld(`assets/enemies/${k}_w.png?b=1796722063`,1,k);if(typeof EBOX!=='undefined'&&EBOX[s])EBOX[k]=EBOX[s];BOSS_WARN.push(k)}
// nevek és figyelmeztetés minden nyelven
for(const lg in I18N){const o=I18N[lg],t=LT[lg]||LT.en;if(!o)continue;o.en=o.en||{};o.bossW=o.bossW||{};
 for(const k in LORDS){o.en[k]=Array.isArray(o.en[LORDS[k]])?[t[k],...o.en[LORDS[k]].slice(1)]:t[k];o.bossW[k]=`${t.k}: ${t.come(t[k])}`}}
// a biomzáró pályák: a fő-faj korábbi megjelenései helyett más erős ellenség; a főboss az utolsó hullám legvégén, egyedül
const P=w=>parseWave(w).map(g=>g.slice());
function setLord(id,lord,fix){const lv=LEVELS.find(l=>l.id===id);if(!lv)return;fix(lv.waves);const last=P(lv.waves.at(-1)).filter(g=>g[0]!==LORDS[lord]);last.push([lord,1,0]);lv.waves[lv.waves.length-1]=last}
setLord('forest-10','entlord',w=>{w[w.length-1]=P(w.at(-1)).filter(g=>g[0]!=='treant')});
setLord('desert-10','scorpqueen',w=>{w[14]='t3 k4 o8';w[w.length-1]=P(w.at(-1)).filter(g=>g[0]!=='colossus')});
setLord('snow-10','frostwyrm',w=>{w[9]='y2 f2 w8';w[w.length-1]=P(w.at(-1)).filter(g=>g[0]!=='colossus')});
// A sivatagi „homoki féreg” mostantól ÓRIÁSSKORPIÓ (ugyanaz a mechanika: beássa magát a homokba)
const SC={hu:['Óriásskorpió','Óriásskorpió érkezik! Üsd, amíg a felszínen van!','Megtaláltuk az óriásskorpió fészkét. Vigyázz, ha remeg a homok!'],
 en:['Giant Scorpion','A giant scorpion is coming! Strike while it is above ground!','We have found the giant scorpion’s nest. Beware when the sand trembles!'],
 de:['Riesenskorpion','Ein Riesenskorpion kommt! Greif an, solange er oben ist!','Wir haben das Nest des Riesenskorpions gefunden. Vorsicht, wenn der Sand bebt!'],
 es:['Escorpión gigante','¡Se acerca un escorpión gigante! ¡Ataca mientras está en la superficie!','Hemos encontrado el nido del escorpión gigante. ¡Cuidado cuando tiemble la arena!'],
 fr:['Scorpion géant','Un scorpion géant arrive ! Frappe quand il est en surface !','Nous avons trouvé le nid du scorpion géant. Méfie-toi quand le sable tremble !'],
 it:['Scorpione gigante','Arriva uno scorpione gigante! Colpiscilo quando è in superficie!','Abbiamo trovato il nido dello scorpione gigante. Attento quando la sabbia trema!'],
 pt:['Escorpião gigante','Um escorpião gigante está chegando! Ataque enquanto ele está na superfície!','Encontramos o ninho do escorpião gigante. Cuidado quando a areia tremer!'],
 nl:['Reuzenschorpioen','Er komt een reuzenschorpioen! Sla toe als hij boven is!','We hebben het nest van de reuzenschorpioen gevonden. Pas op als het zand trilt!'],
 pl:['Olbrzymi skorpion','Nadchodzi olbrzymi skorpion! Atakuj, gdy jest na powierzchni!','Znaleźliśmy gniazdo olbrzymiego skorpiona. Uważaj, gdy piasek drży!'],
 tr:['Dev akrep','Bir dev akrep geliyor! Yüzeydeyken vur!','Dev akrebin yuvasını bulduk. Kum titrediğinde dikkat et!'],
 ru:['Гигантский скорпион','Ползёт гигантский скорпион! Бей, пока он на поверхности!','Мы нашли гнездо гигантского скорпиона. Берегись, когда дрожит песок!'],
 ja:['巨大サソリ','巨大サソリ出現！ 地上にいる間に攻撃だ！','巨大サソリの巣を見つけた。砂が揺れたら気をつけろ！'],
 ko:['거대 전갈','거대 전갈이 온다! 지상에 있을 때 공격하라!','거대 전갈의 둥지를 찾았다. 모래가 흔들리면 조심하라!'],
 zh:['巨型蝎子','巨型蝎子来袭！趁它在地面时攻击！','我们找到了巨型蝎子的巢穴。沙子震动时要小心！']};
for(const lg in I18N){const o=I18N[lg],t=SC[lg];if(!o||!t)continue;if(o.en){if(Array.isArray(o.en.worm))o.en.worm=[t[0],...o.en.worm.slice(1)];else o.en.worm=t[0]}if(o.bossW)o.bossW.worm=t[1]}
const SQ={hu:'A skorpiókirálynő előbújt a homok alól. Ha átjut, a sivatag elveszett.',en:'The Scorpion Queen has crawled out of the sand. If she gets through, the desert is lost.',de:'Die Skorpionkönigin ist aus dem Sand gekrochen. Kommt sie durch, ist die Wüste verloren.',es:'La Reina Escorpión ha salido de la arena. Si pasa, el desierto está perdido.',fr:'La Reine Scorpion a surgi du sable. Si elle passe, le désert est perdu.',it:'La Regina Scorpione è uscita dalla sabbia. Se passa, il deserto è perduto.',pt:'A Rainha Escorpião saiu da areia. Se ela passar, o deserto está perdido.',nl:'De Schorpioenkoningin is uit het zand gekropen. Komt ze erdoor, dan is de woestijn verloren.',pl:'Królowa Skorpionów wypełzła spod piasku. Jeśli się przedrze, pustynia przepadnie.',tr:'Akrep Kraliçe kumun altından çıktı. Geçerse çöl kaybedilir.',ru:'Королева скорпионов выползла из песка. Если она прорвётся, пустыня потеряна.',ja:'サソリの女王が砂の中から現れた。突破されれば砂漠は失われる。',ko:'전갈 여왕이 모래 속에서 기어 나왔다. 그녀가 통과하면 사막을 잃는다.',zh:'蝎后从沙中爬了出来。若让她通过，沙漠就失守了。'};
if(typeof STORY!=='undefined')for(const lg in STORY){const t=SC[lg],L2=STORY[lg].lv;if(!L2)continue;if(t&&L2[15]!==undefined)L2[15]=t[2];if(SQ[lg]&&L2[19]!==undefined)L2[19]=SQ[lg]}
// megjelenés: nagy felirat, dob, rázkódás
let lordE=null;
const _sp=spawn;spawn=function(k){const r=_sp.apply(this,arguments);const E=ED[k];
 if(E&&E.lord&&S){const e=S.enemies[S.enemies.length-1];if(e&&e.k===k){lordE=e;const b=document.createElement('div');b.className='bigban lordban';b.innerHTML=`<small>${X().k}</small>${X()[k]}`;document.body.appendChild(b);setTimeout(()=>b.remove(),3200);shake(.8,.5);sfx('boss');buzz(60)}}
 return r};
// képesség: az alapfaj képessége, gyakrabban + kísérők idézése
const _bt=bossTick;bossTick=function(e,E,dt){if(!E.lord)return _bt(e,E,dt);
 const before=e.ab;const k=e.k;e.k=E.ab||E.base;try{_bt(e,E,dt)}finally{e.k=k}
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
