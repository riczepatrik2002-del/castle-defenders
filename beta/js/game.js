// Várvédők – játékmotor, kezelőfelület, vezérlés
let lang=I18N[SAVE.lang]?SAVE.lang:detectLang();
let L=langPack(lang);
const ICO={pause:'<svg viewBox="0 0 20 20"><rect x="4" y="3" width="4.2" height="14" rx="1" fill="currentColor"/><rect x="11.8" y="3" width="4.2" height="14" rx="1" fill="currentColor"/></svg>',play:'<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>'};
const txt=(sel,t)=>{$(sel).textContent=t};
function setPauseBtn(){const b=$('#pause');b.innerHTML=S&&S.paused?ICO.play:ICO.pause;b.setAttribute('aria-label',S&&S.paused?L.resume:L.pause);b.title=b.getAttribute('aria-label');updateCurtain();const hr=$('#hudR');if(hr)hr.classList.toggle('up',!!(S&&S.paused&&S.userPause&&!S.over))}
// Nehéz fokozaton a szünet alatt függöny takarja a pályát, hogy ne lehessen tervezgetni
let taunt=0;
function updateCurtain(){const c=$('#curtain');if(!c)return;const on=!!(S&&S.paused&&S.userPause&&!S.over&&diff()==='hard');
 if(on&&c.hidden){taunt=Math.floor(Math.random()*L.taunts.length);txt('#cur-k',L.curK);txt('#cur-t',L.pause);txt('#cur-p',L.taunts[taunt]);txt('#cur-go',L.resume)}
 c.hidden=!on}
function setUserPause(p){if(!S)return;S.paused=p;S.userPause=p;setPauseBtn();renderPanel()}
function applyLang(){L=langPack(lang);document.documentElement.lang=LANG_TAG[lang]||lang;document.title=L.title;txt('#ttl',L.lvn(CUR+1,L.lv[LV.id]));txt('#m-title',L.title);
 $('#cg').title=L.gold;$('#cl').title=L.lives;$('#cw').title=L.waveL;$('#cv').setAttribute('aria-label',L.board);txt('#again',L.retry);$('#map-lex').setAttribute('aria-label',L.lex);$('#map-lex').title=L.lex;document.querySelectorAll('.xbtn').forEach(b=>b.setAttribute('aria-label',L.close));txt('#ovmap',L.map);txt('#ovnext',L.nextL);$('#spd').setAttribute('aria-label',L.speed);
 $('#rst').setAttribute('aria-label',L.rst);$('#rst').title=L.rst;$('#mnu').setAttribute('aria-label',L.menu);$('#hset').setAttribute('aria-label',L.set);$('#hset').title=L.set;$('#mnu').title=L.menu;
 setPauseBtn();renderMenu();renderSettings();if(screen==='map')renderMap();if(screen==='lex')renderLex();if(screen==='skills')renderSkills();if(screen==='shop')renderShop();if(S)renderSpells();if(S){if(S.over)showEnd();renderPanel()}}
function setLang(l){lang=l;SAVE.lang=l;persist();applyLang()}

// Megerősítő ablak: ask(cím, szöveg, igen-gomb, igen esetén, mégse esetén)
let cfYes=null,cfNo=null;
function ask(t,p,yes,onYes,onNo){txt('#cft',t);txt('#cfp',p);txt('#cfyes',yes);txt('#cfno',L.no);cfYes=onYes;cfNo=onNo||null;$('#cf').hidden=false;$('#cfno').focus()}
$('#cfno').addEventListener('click',()=>{$('#cf').hidden=true;if(cfNo)cfNo()});
$('#cfyes').addEventListener('click',()=>{$('#cf').hidden=true;if(cfYes)cfYes()});

function buzz(ms){if(!SAVE.settings.vib||!navigator.vibrate)return;try{navigator.vibrate(ms)}catch(e){}}

let S;
function reset(){$('#mer').hidden=true;S={gold:M.gold(),lives:M.lives(),maxLives:M.lives(),cd:{meteor:0,freeze:0,boost:0},ch:{meteor:M.charges(),freeze:M.charges(),boost:M.charges()},boostT:0,parts:[],aim:null,hero:null,wave:0,running:false,towers:[],enemies:[],shots:[],fx:[],q:[],qt:0,sel:null,speed:SAVE.settings.speed,paused:false,over:false};$('#ov').hidden=true;$('#spd').textContent=S.speed+'×';if(spellOn('hero'))spawnHero();renderSpells();setPauseBtn();renderPanel()}

// Képernyők: főmenü, beállítások, játék
let screen='menu',menuPaused=false,CUR=0;
const inGame=()=>S&&!S.over&&(S.wave>0||S.towers.length>0);
function show(id){screen=id||'game';document.documentElement.classList.toggle('menus',screen!=='game');if(id)$('#ov').hidden=true;setTimeout(musicUpdate,0);for(const s of ['menu','settings','map','lex','skills','shop','hero','vil','wld','mkt'])$('#'+s).hidden=id!==s}
function openMenu(){if(screen==='game'&&S){menuPaused=S.paused;S.paused=true;setPauseBtn()}renderMenu();show('menu');$('#m-play').focus()}
function startGame(i){CUR=i;if(typeof ZM!=='undefined'){ZM.z=1;ZM.x=ZM.y=0;BGQ=1}loadLevel(i);mus.name=null;fit();reset();txt('#ttl',L.lvn(i+1,L.lv[LV.id]));show(null);storyStart(i);introTowers();introPowers();tutStart()}
// Történet: pályánként egyszer, Elara szavaival (régió első pályáján a régió bevezetője is; az 1. pálya előtt a fejezet bevezetője)
const STICON='<svg viewBox="0 0 24 24"><path d="M5 3h11a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H5z" fill="#fff3c4"/><path d="M5 3v14h12a2 2 0 0 1 2 2H7a2 2 0 0 1-2-2" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M8 7h7M8 10h7M8 13h5" stroke="#7a2a8a" stroke-width="1.6" stroke-linecap="round"/></svg>';
function storyStart(i){const lv=LEVELS[i],key='st-'+lv.id;if(!lv||SAVE.seen[key])return;const T=storyL();if(!T.lv[i])return;SAVE.seen[key]=1;persist();
 if(i===0)showCard({icon:STICON,col:'#7a2a8a',kicker:T.ch,title:T.chT,text:T.intro});
 const first=i===0||LEVELS[i-1].world!==lv.world,R=T.reg[lv.world];
 showCard({icon:STICON,col:'#7a2a8a',kicker:R?R[0]:'',title:L.lvn(i+1,L.lv[lv.id]),text:(first&&R?R[1]+'\n\n':'')+'„'+T.lv[i]+'”'})}
function renderMenu(){const g=inGame(),ts=totalStars();
 $('#m-cont').hidden=!g;$('#m-rst').hidden=!g;txt('#m-rst',L.rst);txt('#m-cont',L.cont);txt('#m-play',g?L.map:L.play);$('#m-play').className=g?'ms ms1':'mb mb1 fit';txt('#m-set',L.set);txt('#m-lex',L.lex);txt('#m-tag',L.tag);
 $('#m-best').innerHTML=`<span>${STAR.replace('F','#ffd54a')} ${ts}/${LEVELS.length*3}</span><span>${GEMICON} ${SAVE.gems}</span>`;requestAnimationFrame(fitMenu)}
// a menü feliratait összenyomjuk, ha egy nyelven nem férnek ki
function fitMenu(){const rg=document.createRange();for(const el of document.querySelectorAll('#menu .fit,#menu .ms')){if(el.hidden)continue;el.style.fontSize='';const cs=getComputedStyle(el),avail=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);let f=parseFloat(cs.fontSize),n=0;rg.selectNodeContents(el);while(rg.getBoundingClientRect().width>avail&&f>6&&n++<40){f*=.94;el.style.fontSize=f+'px'}}}
addEventListener('resize',()=>{if(screen==='menu')fitMenu()});
$('#m-cont').addEventListener('click',()=>{show(null);S.paused=menuPaused;setPauseBtn()});
$('#m-rst').addEventListener('click',()=>{show(null);S.paused=menuPaused;setPauseBtn();$('#rst').click()});
// Gyors kezdés: legelső indításkor a Play rögtön az 1. pályát indítja (Normál)
$('#m-play').addEventListener('click',()=>{if(!inGame()&&!Object.values(SAVE.levels).some(l=>l&&(l.cleared||l.best||l.stars||l.rank))&&!SAVE.seen.qs){SAVE.seen.qs=1;SAVE.settings.diff='normal';persist();startGame(0)}else openMap()});
$('#hset').addEventListener('click',e=>{e.stopPropagation();sfx('click');window.setFrom='game';renderSettings();show('settings');$('#s-back').focus()});
$('#m-set').addEventListener('click',()=>{window.setFrom='';renderSettings();show('settings');$('#s-back').focus()});
$('#mnu').addEventListener('click',openMenu);

const canVibrate=typeof navigator.vibrate==='function';
function renderSettings(){const st=SAVE.settings;{const t=GFX.T[lang]||GFX.T.en;txt('#s-gfx-l',t[0]);txt('#s-ver','v'+GFX.ver);txt('#s-gfx-n',t[5]);document.querySelectorAll('#s-gfx button').forEach((b,i)=>{b.textContent=t[i+1];b.setAttribute('aria-pressed',String(b.dataset.v===GFX.mode()))})}
 txt('#s-title',L.set);txt('#s-sfx-l',L.sfx);txt('#s-mus-l',L.music);txt('#s-soon',audioState()==='running'?L.sndOn:L.sndOff);txt('#s-vib-l',L.vib);txt('#s-vibno',L.vibNo);txt('#s-spd-l',L.spdDef);txt('#s-auto-l',L.autoL);txt('#s-autoT-l',L.autoTL);$('#s-auto').setAttribute('aria-checked',String(!!st.auto));$('#s-auto').setAttribute('aria-label',L.autoL);$('#s-autoT-row').hidden=!st.auto;
 document.querySelectorAll('#s-autoT button').forEach(b=>{b.textContent=b.dataset.v+' '+L.secs;b.setAttribute('aria-pressed',String(+b.dataset.v===st.autoT))});txt('#s-lang-l',L.langL);txt('#s-wipe',L.wipe);txt('#s-sv-l',L.svL);txt('#s-cloud',L['cloud_'+cloudState]);txt('#s-exp',L.exp);txt('#s-imp',L.imp);txt('#s-back',L.back);
 $('#s-sfx').value=st.sfx;txt('#s-sfx-o',st.sfx+'%');$('#s-mus').value=st.music;txt('#s-mus-o',st.music+'%');
 const v=$('#s-vib');v.setAttribute('aria-checked',String(st.vib&&canVibrate));v.disabled=!canVibrate;v.setAttribute('aria-label',L.vib);$('#s-vibno').hidden=canVibrate;
 document.querySelectorAll('#s-spd button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===st.speed)));
 $('#s-lang').innerHTML=LANGS.map(([c,n])=>`<button data-v="${c}" lang="${LANG_TAG[c]||c}" aria-pressed="${c===lang}">${FLAG(c)}<span>${n}</span></button>`).join('')}
$('#s-sfx').addEventListener('input',e=>{SAVE.settings.sfx=+e.target.value;txt('#s-sfx-o',e.target.value+'%');applyVolumes();persist()});
$('#s-sfx').addEventListener('change',()=>sfx('coin'));
$('#s-mus').addEventListener('input',e=>{SAVE.settings.music=+e.target.value;txt('#s-mus-o',e.target.value+'%');applyVolumes();musicUpdate();persist()});
$('#s-vib').addEventListener('click',()=>{SAVE.settings.vib=!SAVE.settings.vib;persist();renderSettings();buzz(40)});
$('#s-auto').addEventListener('click',()=>{SAVE.settings.auto=!SAVE.settings.auto;persist();renderSettings()});
$('#s-autoT').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SAVE.settings.autoT=+b.dataset.v;persist();renderSettings()});
$('#s-spd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;SAVE.settings.speed=+b.dataset.v;persist();renderSettings()});
$('#s-gfx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;GFX.set(b.dataset.v);renderSettings()});
$('#s-lang').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setLang(b.dataset.v)});
$('#s-wipe').addEventListener('click',()=>ask(L.wipeT,L.wipeP,L.wipeY,()=>{wipeSave();renderSettings();renderMenu()}));
$('#s-back').addEventListener('click',()=>{if(window.setFrom==='game'){window.setFrom='';show(null);setPauseBtn();return}if(window.setFrom==='vil'){window.setFrom='';return openVillage()}renderMenu();show('menu')});
// Mentési kód kimásolása és betöltése
let ioMode='';
function openIO(mode){ioMode=mode;const x=$('#io-x');txt('#io-m','');txt('#io-no',L.close);
 if(mode==='exp'){txt('#io-t',L.expT);txt('#io-p',L.expP);x.value=exportCode();x.readOnly=true;txt('#io-go',L.copy)}
 else{txt('#io-t',L.impT);txt('#io-p',L.impP);x.value='';x.readOnly=false;txt('#io-go',L.load)}
 $('#io').hidden=false;if(mode==='imp')x.focus();else x.select()}
$('#s-exp').addEventListener('click',()=>openIO('exp'));
$('#s-imp').addEventListener('click',()=>openIO('imp'));
$('#io-no').addEventListener('click',()=>{$('#io').hidden=true});
$('#io-go').addEventListener('click',async()=>{const x=$('#io-x');
 if(ioMode==='exp'){x.select();try{await navigator.clipboard.writeText(x.value);txt('#io-m',L.copied)}catch(e){txt('#io-m',L.copyHand)}return}
 const d=importCode(x.value);if(!d){txt('#io-m',L.bad);return}
 SAVE=d;persist();if(I18N[SAVE.lang])lang=SAVE.lang;applyLang();renderSettings();renderMenu();txt('#io-m',L.loaded);setTimeout(()=>{$('#io').hidden=true},900)});
// Ha a felhőből több haladás jött, frissítjük a képernyőt
function cloudRestored(){if(I18N[SAVE.lang])lang=SAVE.lang;applyLang();renderMenu();if(screen==='map')renderMap();if(screen==='settings')renderSettings()}

// ---------- Harc ----------
// Eltalálható-e az ellenség ettől a toronytól (repülő/földi, föld alatt, láthatatlan)
function canHit(t,e){const d=TD[t.k],L=stat(t),E=ED[e.k];
 if(e.under>0||e.cv||e.spore>0)return false;if(E.stealth&&!e.seen)return false;
 return E.fly?!!(L.air??d.air):!!(L.ground??d.ground)}
function hit(e,amount,type){if(e.gone||e.under>0||e.cv)return;const E=ED[e.k];if(type!=='dot')e.rc=E.boss?.06:.14;e.hf=.12;sfx('hit');
 const a=type==='phys'&&E.armor?amount*(1-E.armor):amount;e.hp-=a;if(type!=='dot')e.dn=(e.dn||0)+a;if(e.hp<=0)kill(e)}
function kill(e){e.gone=true;const d=ED[e.k];let rw=M.loot(d.rw);if(SK('u3')&&Math.random()<.15){rw*=2;S.fx.push({x:e.x,y:e.y-.55,txt:'×2',col:'#fff27a',t:0,life:.9})}
 if(d.boss&&SK('u8'))for(const k of['meteor','freeze','boost'])addCharge(k);deathFx(e);if(d.boss)bossDeath(e);sfx('pop');sfx('coin');S.gold+=rw;S.fx.push({x:e.x,y:e.y-.2,txt:'+'+rw,col:'#ffd65a',t:0,life:.9});
 if(d.split)for(const off of[-.3,.3])spawn(d.splitK||'mini',e.r,Math.max(0,e.d+off),e.sc);
 // a lovas után a vaddisznó fut tovább; a szánból fagygoblinok szállnak le
 if(d.drop){const n=d.dropN||1;for(let i=0;i<n;i++){spawn(d.drop,e.r,Math.max(0,e.d+.25+(i-(n-1)/2)*.3),e.sc);const o=S.enemies.at(-1);o.vx=e.vx;o.vy=e.vy;o.land=.45;o.hide=.18;if(d.dropHp)o.hp=o.max=Math.round(o.hp*d.dropHp)}puff(e.x,e.y,'#d8c8a8',8,1.2,.07,.5)}}
// a főboss mindig a leghosszabb úton jön; a sárkányok (repülő bossok) az úton, csak a denevér vág át a pályán
function longPath(){let b=0;PATHS.forEach((p,i)=>{if(p.TOTAL>PATHS[b].TOTAL)b=i});return b}
function spawn(k,route,dist,sc){if(typeof wantE==='function')wantE(k);const E=ED[k],hp=Math.round(E.hp*sc),p=posAt(route,dist);
 S.enemies.push({k,r:route,sc,hp,max:hp,d:dist,x:p.x,y:p.y,vx:0,vy:1,slow:0,sf:0,burn:0,bd:0,stun:0,ht:2.5,bt:E.burrow?3:0,under:0,seen:false,block:null,at:0});
 if(E.boss){S.bossIn=2;puff(p.x,p.y+.2,'#c8b898',16,2.4,.14,.9,-.3);S.fx.push({ring:1,col:'#ff8a6a',x:p.x,y:p.y+.2,r:1.2,t:0,life:.5});shake(.5,.4);sfx('drum');setTimeout(()=>sfx('drum'),260)}
 if(BOOK_TYPES.includes(k)&&!SAVE.seen[k]){SAVE.seen[k]=1;persist();openBook(k)}}
// Célzás: első (legközelebb a várhoz), legerősebb, leggyengébb, legközelebbi
const MODES=['first','strong','weak','close'];
const left=e=>e.r.TOTAL-e.d;
function pick(t,list,X,Y){const m=t.mode||'first',key=m==='strong'?e=>-e.hp:m==='weak'?e=>e.hp:m==='close'?e=>Math.hypot(e.x-X,e.y-Y):left;
 return list.reduce((a,b)=>key(b)<key(a)?b:a)}
// Barakk: katonák a legközelebbi útponton állnak, és feltartják az ellenséget
function setupBarracks(t){const L=stat(t),X=t.x+.5,Y=t.y+.5;let best=null,bd=range(t);
 for(const p of ROADPTS){const d=Math.hypot(p.x-X,p.y-Y);if(d<bd){bd=d;best=p}}
 t.rally=best?{x:best.x,y:best.y}:null;t.sold=t.sold||[];
 const HP=Math.round(L.hp*M.solHp());while(t.sold.length<L.n)t.sold.push({x:X,y:Y,hp:HP,max:HP,dead:false,resp:0,cd:0,tg:null});
 for(const s of t.sold){s.max=HP;s.rt=8*M.solResp();if(!s.dead)s.hp=HP}}
function hurtSoldier(s,a,arm){s.hp-=a*(1-(arm||0));if(s.hp<=0){s.dead=true;
  // u6 Hősi halál: az elesett katona robbanással sebzi a körülötte állókat
  if(!s.hero&&SK('u6')&&S){for(const e of S.enemies)if(!e.gone&&!ED[e.k].fly&&Math.hypot(e.x-s.x,e.y-s.y)<1)hit(e,30+S.wave*4,'phys');S.fx.push({ring:1,col:'#ffd65a',x:s.x,y:s.y,r:1,t:0,life:.4});puff(s.x,s.y,'#ffd65a',8,1.4,.07,.5)}s.resp=s.hero?M.heroResp():(s.rt||8);s.tg=null}}
function updateBarracks(t,dt){const L=stat(t);if(!t.rally)return;
 t.sold.forEach((s,i)=>{if(s.sw>0)s.sw-=dt;if(s.hf>0)s.hf-=dt;
  if(s.dead){s.resp-=dt;if(s.resp<=0){s.dead=false;s.hp=s.max;s.x=t.x+.5;s.y=t.y+.5}return}
  const home={x:t.rally.x+Math.cos(i*2.1)*.28,y:t.rally.y+Math.sin(i*2.1)*.28};
  if(s.tg&&(s.tg.gone||s.tg.under>0||s.tg.cv||Math.hypot(s.tg.x-t.rally.x,s.tg.y-t.rally.y)>1.4))s.tg=null;
  if(!s.tg){let best=null,bd=1e9;for(const e of S.enemies){const E=ED[e.k];if(e.gone||E.fly||e.under>0||e.cv||(E.stealth&&!e.seen))continue;const dd=Math.hypot(e.x-t.rally.x,e.y-t.rally.y);if(dd>1.2)continue;
   // először a még fel nem tartott ellenségeket választja
   const taken=e.block&&!e.block.dead&&e.block.tg===e&&e.block!==s,score=dd+(taken?5:0);if(score<bd){bd=score;best=e}}s.tg=best}
  const goal=s.tg||home,dx=goal.x-s.x,dy=goal.y-s.y,dist=Math.hypot(dx,dy);
  if(s.tg&&dist<.34){if(!s.tg.block||s.tg.block.dead||s.tg.block.tg!==s.tg)s.tg.block=s;s.arm=L.arm;s.cd-=dt;if(s.cd<=0){s.cd=1;s.sw=.28;meleeFx(s,s.tg);const tg0=s.tg;hit(tg0,L.d*M.dmg(t),'phys');if(t.ru)runeHit(t,tg0,L.d*M.dmg(t))}}
  else if(dist>.02){const st=Math.min(dist,2.3*dt);s.x+=dx/dist*st;s.y+=dy/dist*st}})}
// Láncvillám: a célponttól a legközelebbi még el nem talált ellenségekre ugrik
function chain(t,L,first){const hitList=[first],pts=[{x:t.x+.5,y:t.y-.25},{x:first.x,y:first.y}];let cur=first,dmg=L.d*M.dmg(t);
 const stn=e=>{if(L.stun)e.stun=Math.max(e.stun,L.stun);else if(Math.random()<M.stun())e.stun=Math.max(e.stun,.5)};const gr=e=>ED[e.k].ground_rod;hit(first,gr(first)?dmg*.25:dmg,'magic');if(t.ru)runeHit(t,first,dmg);if(gr(first))sparkFx(first.x,first.y-.3,'#7fd8ff');else stn(first);
 for(let i=1;i<(gr(first)?1:(L.ch||1)+M.chain());i++){let nx=null,nd=1.7;for(const e of S.enemies){if(e.gone||hitList.includes(e)||e.under>0||e.cv||(ED[e.k].stealth&&!e.seen))continue;const d=Math.hypot(e.x-cur.x,e.y-cur.y);if(d<nd){nd=d;nx=e}}
  if(!nx)break;dmg*=.6;hitList.push(nx);pts.push({x:nx.x,y:nx.y});if(gr(nx)){hit(nx,dmg*.25,'magic');sparkFx(nx.x,nx.y-.3,'#7fd8ff');break}hit(nx,dmg,'magic');stn(nx);cur=nx}
 const zig=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];for(let k=0;k<4;k++){const f=k/4;zig.push({x:a.x+(b.x-a.x)*f+(k?(Math.random()-.5)*.25:0),y:a.y+(b.y-a.y)*f+(k?(Math.random()-.5)*.25:0)})}}
 zig.push(pts.at(-1));S.fx.push({bolt:zig,col:L.stun?'#fff27a':'#9fe0ff',t:0,life:.18})}

function update(dt){if(S.bossIn>0)S.bossIn-=dt;for(const t of S.towers)if(t.brT>0){const a=Math.ceil(t.brT);t.brT-=dt;if(S.sel&&S.sel.t===t&&Math.ceil(Math.max(0,t.brT))!==a)renderPanel()}

 updatePowers(dt);
 if(S.q.length){S.qt-=dt;if(S.qt<=0){const it=S.q.shift();spawn(it.k,ED[it.k].fly&&!ED[it.k].boss?FLY[it.p]:PATHS[ED[it.k].lord?longPath():it.p],0,hpScale(it.k,S.wave));S.qt=it.t}}
 for(const e of S.enemies){if(e.gone)continue;const E=ED[e.k];e.cv=e.d<(e.r.caveD||0);
  if(e.slow>0)e.slow-=dt;if(e.stun>0)e.stun-=dt;if(e.frz>0)e.frz-=dt;if(e.hf>0)e.hf-=dt;
  if(e.burn>0){e.burn-=dt;hit(e,e.bd*dt,'dot');if(e.gone)continue}
  if(e.dn>0){e.dt=(e.dt||0)-dt;if(e.dt<=0){e.dt=.35;if(SAVE.settings.dmgNum!==false&&e.dn>=1)S.fx.push({dmgn:1,x:e.x+(Math.random()-.5)*.3,y:e.y-.35-(ED[e.k].fly?.3:0),txt:String(Math.round(e.dn)),col:e.dn>=150?'#ffb347':'#ffffff',t:0,life:.6});e.dn=0}}
  if(E.boss)bossTick(e,E,dt);
  if(E.heal){e.ht-=dt;if(e.ht<=0){const R=E.heal>1?2.1:1.6;e.ht=E.heal>1?2.5:3;for(const o of S.enemies)if(!o.gone&&o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<R){o.hp=Math.min(o.max,o.hp+o.max*(E.heal>1?.2:.15));if(E.heal>1)puff(o.x,o.y-.2,'#9dff7a',2,.6,.04,.5,-.8)}S.fx.push({ring:1,col:'#7dff9a',x:e.x,y:e.y,r:R,t:0,life:.5})}}
  if(E.summon&&!(e.stun>0)&&!(e.frz>0)){e.smt=(e.smt??2.5)-dt;if(e.smt<=0){e.smt=4;for(const off of[-.35,.35])spawn(E.summonK||'imp',e.r,Math.max(0,e.d+off),e.sc*.9);S.fx.push({ring:1,col:'#b77dff',x:e.x,y:e.y,r:.9,t:0,life:.5});puff(e.x,e.y,'#b77dff',10,1.2,.06,.5)}}
  if(E.burrow){if(e.under>0)e.under-=dt;else{e.bt-=dt;if(e.bt<=0){e.under=1.6;e.bt=4.5}}}
  if(E.stealth)e.seen=S.towers.some(t=>(t.k==='mage'||t.k==='lightning')&&Math.hypot(e.x-t.x-.5,e.y-t.y-.5)<=range(t));
  if(E.rage&&!e.rg&&e.hp<e.max*.5){e.rg=1;S.fx.push({x:e.x,y:e.y-.7,txt:'!!',col:'#ff6a5a',t:0,life:1,big:1});puff(e.x,e.y,'#ff8a7a',10,1.4,.07,.5)}
  if(E.icebolt&&!(e.stun>0)&&!(e.frz>0)){e.ict=(e.ict??2)-dt;if(e.ict<=0){e.ict=5;let best=null,bd=2.6;for(const t of S.towers){const d=Math.hypot(t.x+.5-e.x,t.y+.5-e.y);if(d<bd&&!(t.icy>0)){bd=d;best=t}}
   if(best){best.icy=3;S.fx.push({bolt:[{x:e.x,y:e.y-.4},{x:best.x+.5,y:best.y+.2}],col:'#bfe9ff',t:0,life:.25});puff(best.x+.5,best.y+.3,'#dff6ff',10,1.2,.06,.6);sfx('freeze')}}}
  const b=e.block,blocked=b&&!b.dead&&b.tg===e&&!E.lord&&!E.noblock;if(!blocked)e.block=null;
  if(e.sw>0)e.sw-=dt;if(blocked){e.at-=dt;if(e.at<=0){e.at=1;e.sw=.3;b.hf=.15;const tw=S.towers.find(t=>t.sold&&t.sold.includes(b));hurtSoldier(b,(E.atk||4)*(E.boss?2.2:1),tw?stat(tw).arm*(E.boss?.5:1):0);
   // jeti: földre csap, a körülötte álló összes katonát (és a hőst) eltalálja
   if(E.smash){for(const t of S.towers)if(t.sold)for(const o of t.sold)if(o!==b&&!o.dead&&Math.hypot(o.x-e.x,o.y-e.y)<.9)hurtSoldier(o,E.atk*.7,stat(t).arm);
    const H=S.hero;if(H&&H!==b&&!H.dead&&Math.hypot(H.x-e.x,H.y-e.y)<.9)hurtSoldier(H,E.atk*.7,0);S.fx.push({ring:1,col:'#dff6ff',x:e.x,y:e.y,r:.9,t:0,life:.35});shake(.12,.08)}}}
  else if(e.stun<=0&&!(e.frz>0))e.d+=E.sp*(e.spm||1)*(e.slow>0?1-e.sf:1)*(e.rg?1.6:1)*dt;
  if(e.d>=e.r.TOTAL){e.gone=true;S.lives=Math.max(0,S.lives-(S.shieldT>0?0:E.dmg));if(S.shieldT>0)S.fx.push({ring:1,col:'#ffd65a',x:LV.castle.x+LV.castle.w/2,y:LV.castle.y-.2,r:1.2,t:0,life:.4});if(SK('u5')&&!S.lastStand&&S.lives>0&&S.lives<=5){S.lastStand=1;S.lives+=6;S.fx.push({x:LV.castle.x+LV.castle.w/2,y:LV.castle.y-1,txt:'+6 ♥',col:'#7dff9a',t:0,life:1.6,big:1});for(const o of S.enemies)if(!o.gone&&!ED[o.k].boss)o.stun=Math.max(o.stun||0,1.5)}buzz(30);sfx('hurt');shake(.25,.12);puff(LV.castle.x+LV.castle.w/2,LV.castle.y,'#e0503c',8,1.5,.08,.5);S.fx.push({x:LV.castle.x+LV.castle.w/2,y:LV.castle.y-.4,txt:'-'+E.dmg,col:'#ff7a66',t:0,life:1,big:1});continue}
  const p=posAt(e.r,e.d),dx=p.x-e.x,dy=p.y-e.y,l=Math.hypot(dx,dy);if(l>1e-4){e.vx+=(dx/l-e.vx)*.25;e.vy+=(dy/l-e.vy)*.25}e.x=p.x;e.y=p.y}
 for(const t of S.towers){const L=stat(t),X=t.x+.5,Y=t.y+.5;
  if(t.k==='barracks'){updateBarracks(t,dt);continue}
  t.chilled=S.enemies.some(e=>!e.gone&&ED[e.k].chill&&Math.hypot(e.x-X,e.y-Y)<2.2)?1:0;
  if(t.frz>0){t.frz-=dt;continue}if(t.scorch>0)t.scorch-=dt;if(t.icy>0)t.icy-=dt;
  t.cd-=dt*(t.chilled?.5:1)*(t.scorch>0?.5:1)*(t.icy>0?.6:1);
  const R=range(t),list=S.enemies.filter(e=>!e.gone&&canHit(t,e)&&Math.hypot(e.x-X,e.y-Y)<=R);
  if(!list.length)continue;
  const tg=pick(t,list,X,Y);
  t.a=Math.atan2(tg.y-Y,tg.x-X);
  if(t.kick>0)t.kick-=dt;if(t.cd>0)continue;t.cd=1/(L.f*M.rate(t));t.kick=.15;sfx(t.k);
  if(t.k==='lightning'){chain(t,L,tg);continue}
  const targets=L.multi?[tg,...list.filter(e=>e!==tg).sort((a,b)=>left(a)-left(b))].slice(0,L.multi):[tg];
  let mm=1;if(t.k==='archer'&&MAST('archer')){t.n5=(t.n5||0)+1;if(t.n5%5===0)mm=3}
  const oy={archer:-.62,cannon:-.12,mage:-.78,ballista:-.15}[t.k]||0;for(const e of targets){const sy=Y+oy;S.shots.push({k:t.k,tw:t,x:X,y:sy,sx:X,sy,d0:Math.hypot(e.x-X,e.y-sy)||1,e,tx:e.x,ty:e.y,v:SHOT_SPEED[t.k],home:t.k!=='cannon',L,dm:mm*M.dmg(t)*(t.k==='ballista'&&ED[e.k].boss?M.pierce():1),crit:t.k==='cannon'&&Math.random()<M.crit(),dt:TD[t.k].dt,a:0,br:t.l===3?t.br:-1});
   // u1 Kettős lövés: az íjász 20% eséllyel még egy nyilat lő
   if(t.k==='archer'&&SK('u1')&&Math.random()<.2){const o=S.shots.at(-1);S.shots.push({...o,x:o.x+.12,sx:o.sx+.12,y:o.y-.05})}}}
 for(const o of S.shots){if(o.home&&!o.e.gone){o.tx=o.e.x;o.ty=o.e.y-(ED[o.e.k].fly?.32:0)}const dx=o.tx-o.x,dy=o.ty-o.y,l=Math.hypot(dx,dy),st=o.v*dt;o.a=Math.atan2(dy,dx);
  if(l<=st){o.done=true;
   if(o.k==='cannon'){const R=o.L.sp*M.splash(),dm=o.L.d*o.dm*(o.crit?2:1);for(const e of S.enemies)if(!ED[e.k].fly&&Math.hypot(e.x-o.tx,e.y-o.ty)<=R){hit(e,dm,'phys');if(o.tw&&o.tw.ru)runeHit(o.tw,e,dm);if(MAST('cannon')&&!e.gone){e.sf=Math.max(e.slow>0?e.sf:0,.3);e.slow=Math.max(e.slow||0,2)}if(SK('u2')&&!e.gone){e.burn=Math.max(e.burn||0,2.5);e.bd=Math.max(e.bd||0,o.L.d*.18)}}S.fx.push({ring:1,x:o.tx,y:o.ty,r:R,t:0,life:.35,col:o.crit?'#ff5a2a':undefined});blastFx(o.tx,o.ty,R);if(o.crit){S.fx.push({x:o.tx,y:o.ty-.3,txt:L.critL,col:'#ff8a5a',t:0,life:.8,big:1});shake(.15,.08);sfx('crit')}sfx('boom')}
   else if(!o.e.gone){const e=o.e;
    if(o.k==='mage'){const fx=M.effect();const ml=MAST('mage')?1.5:1;if(o.L.burn){e.burn=3*ml;e.bd=o.L.burn*fx}else{const sl=Math.min(.85,o.L.sl*fx);e.sf=e.slow>0?Math.max(e.sf,sl):sl;e.slow=(o.L.sd||1.6)*ml}}
    hit(e,o.L.d*o.dm,o.dt);if(o.tw&&o.tw.ru)runeHit(o.tw,e,o.L.d*o.dm);const iy=e.y-(ED[e.k].fly?.32:0);if(o.k==='mage'){const c=o.L.burn?'#ff8a2a':o.L.sd?'#9fe8ff':'#c9a6ff';puff(e.x,iy,c,8,1.8,.06,.3);S.fx.push({ring:1,col:c,x:e.x,y:iy,r:.45,t:0,life:.25})}else{sparkFx(e.x,iy,o.k==='ballista'?'#ffe2a0':'#fff2c4');if(o.k==='ballista'){S.fx.push({ring:1,col:'#ffe2a0',x:e.x,y:iy,r:.35,t:0,life:.18})}}sfx(o.k==='mage'?'zap':o.k==='ballista'?'thunk':'thud')}}
  else{o.x+=dx/l*st;o.y+=dy/l*st}}
 S.shots=S.shots.filter(o=>!o.done);S.enemies=S.enemies.filter(e=>!e.gone);
 for(const f of S.fx)f.t+=dt;S.fx=S.fx.filter(f=>f.t<f.life);updateParts(dt);if(S.shk>0){S.shk-=dt;if(S.shk<=0)S.shkP=0}if(S.storm>0)S.storm-=dt;
 if(S.lives<=0)return end(false);
 if(!S.running&&S.autoT>0&&!S.over){S.autoT-=dt;if(S.autoT<=0){S.autoT=0;startWave()}}
 if(S.running&&!S.q.length&&!S.enemies.length){S.running=false;if(SAVE.settings.auto&&S.wave<MAXW)S.autoT=SAVE.settings.autoT;const bonus=15+S.wave*2+(SK('u4')?Math.min(25,Math.floor(S.gold*.04)):0);S.gold+=bonus;S.fx.push({x:COLS/2,y:ROWS/2,txt:L.done(bonus),col:'#ffd65a',t:0,life:1.8,big:1});merWaveDone();if(S.wave>=MAXW)return end(true);if(!S.sel)renderPanel()}}

// ---------- Ellenségkönyv ----------
// Bemutatókártya (új ellenség vagy új torony); egyszerre egy látszik, a többi sorban vár
const cardQueue=[];let bookClose=null;
function fitBkTitle(){const h=$('#bk-t'),card=h.closest('.card');if(!card)return;const fit=()=>{h.style.fontSize='';h.style.whiteSpace='nowrap';
 const cs=getComputedStyle(card),avail=card.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-2;let f=parseFloat(getComputedStyle(h).fontSize),n=0;
 while(h.offsetWidth>avail&&f>15&&n++<40){f-=1;h.style.fontSize=f+'px'}if(h.offsetWidth>avail)h.style.whiteSpace='normal'};fit();requestAnimationFrame(fit)}
// a szörnylexikon csempéin a nevek: ha egy szó nem fér ki, kisebb betű
function fitLexNames(){document.querySelectorAll('#lexgrid .lexi b').forEach(b=>{b.style.fontSize='';let f=parseFloat(getComputedStyle(b).fontSize),n=0;while(b.scrollWidth>b.clientWidth+1&&f>10&&n++<20){f-=.5;b.style.fontSize=f+'px'}})}
function showCard(c){if(!$('#bk').hidden){cardQueue.push(c);return}
 const was=S?S.paused:false;if(S){S.paused=true;setPauseBtn()}
 txt('#bk-k',c.kicker);txt('#bk-t',c.title);fitBkTitle();txt('#bk-p',c.text);txt('#bk-ok',L.ok);
 fillMore(c.enemy&&!c.unknown?c.enemy:null);
 const cv2=$('#bk-cv'),ic=$('#bk-ic');cv2.hidden=!c.enemy;ic.hidden=!!c.enemy;window._bkE=null;
 if(c.enemy){const k=c.enemy,dpr=Math.min(3,window.devicePixelRatio||1),U=64;cv2.width=120*dpr;cv2.height=110*dpr;const gg=cv2.getContext('2d');gg.setTransform(dpr,0,0,dpr,0,0);gg.clearRect(0,0,120,110);
  drawEnemyIcon(gg,k,c.unknown);window._bkE={k,u:c.unknown,gg};if(typeof wantE==='function')wantE(k)}
 else{ic.style.setProperty('--c',c.col||TD[c.tower].col);ic.innerHTML=c.icon||TICON[c.tower]}
 $('#bk').hidden=false;$('#bk-ok').focus();bookClose=()=>{if(S){S.paused=was;setPauseBtn()}}}
function openBook(k){showCard({enemy:k,kicker:L.newE,title:L.en[k],text:L.ed[k]})}
// Erősség, gyengeség, ajánlott tornyok a kártya alján
function fillMore(k){if(k&&typeof COUNTER!=='undefined'&&!COUNTER[k])k=null;$('#bk-more').hidden=!k;if(!k)return;
 txt('#bk-sl',L.strongL);txt('#bk-s',L.es[k]);txt('#bk-wl',L.weakL);txt('#bk-w',L.ew[k]);txt('#bk-rl',L.recL);
 $('#bk-rec').innerHTML=COUNTER[k].map((t,i)=>`<span><i style="--c:${TD[t].col}">${TICON[t]}</i>${L.tw[t][0]}${COUNTER_BR[k]?`<small class="recbr">${L.bn[t][COUNTER_BR[k][i]]}</small>`:''}</span>`).join('')}
// Szörny kirajzolása 120×110-es vászonra; ismeretlennél csak sötét sziluett
// a nagy (boss) szörnyek képe kicsinyítve, hogy teljesen beférjen a körbe
let _iconCv=null;
function drawEnemyIcon(gg,k,unknown){const U=64;gg.save();gg.clearRect(0,0,120,110);
 const en=(x,y)=>({k,x,y,vx:0,vy:1,hp:1,max:1,slow:0,burn:0,stun:0,under:0,seen:true,d:0});let done=false;
 try{const c=_iconCv||(_iconCv=document.createElement('canvas'));c.width=360;c.height=330;const x=c.getContext('2d');
  drawEnemy(en(180/U,(ED[k].fly?192:182)/U),x,U,0);const d=x.getImageData(0,0,360,330).data;let x0=360,y0=330,x1=-1,y1=-1;
  for(let y=0;y<330;y+=2)for(let i=0;i<360;i+=2)if(d[(y*360+i)*4+3]>40){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1>0){const w=x1-x0+2,h=y1-y0+2,f=Math.min(1,104/w,98/h);if(f<1){gg.drawImage(c,x0,y0,w,h,60-w*f/2,57-h*f/2,w*f,h*f);done=true}}}catch(e){}
 if(!done)drawEnemy(en(60/U,(ED[k].fly?72:62)/U),gg,U,0);
 if(unknown){gg.globalCompositeOperation='source-in';gg.fillStyle='#1d1a14';gg.fillRect(0,0,120,110)}gg.restore()}
// Szörnylexikon: csak a már látott szörnyek részletei nyílnak meg
let lexFrom='menu';
function openLex(from){lexFrom=from;renderLex();show('lex')}
function renderLex(){if(typeof wantE==='function')for(const k of BOOK_TYPES)if(SAVE.seen[k])wantE(k);const seen=BOOK_TYPES.filter(k=>SAVE.seen[k]).length;
 txt('#lex-title',L.lex);txt('#lex-count',L.found(seen,BOOK_TYPES.length));$('#lex-back').setAttribute('aria-label',L.back);
 $('#lexgrid').innerHTML=BOOK_TYPES.map(k=>{const ok=!!SAVE.seen[k];return `<button class="lexi${ok?'':' unk'}" data-k="${k}"><canvas width="120" height="110"></canvas><b>${ok?L.en[k]:L.unk}</b></button>`}).join('');
 const dpr=Math.min(3,window.devicePixelRatio||1);
 document.querySelectorAll('#lexgrid .lexi').forEach(b=>{const c=b.querySelector('canvas');c.width=120*dpr;c.height=110*dpr;const gg=c.getContext('2d');gg.setTransform(dpr,0,0,dpr,0,0);drawEnemyIcon(gg,b.dataset.k,!SAVE.seen[b.dataset.k])});fitLexNames();requestAnimationFrame(fitLexNames)}
$('#lexgrid').addEventListener('click',e=>{const b=e.target.closest('.lexi');if(!b)return;const k=b.dataset.k,ok=!!SAVE.seen[k];
 showCard(ok?{enemy:k,kicker:L.lex,title:L.en[k],text:L.ed[k]}:{enemy:k,unknown:true,kicker:L.lex,title:L.unk,text:L.unkT})});
$('#lex-back').addEventListener('click',()=>{if(lexFrom==='vil')openVillage();else if(lexFrom==='map')openMap();else{renderMenu();show('menu')}});
$('#m-lex').addEventListener('click',()=>openLex('menu'));
$('#map-lex').addEventListener('click',()=>openLex('map'));
// Bezáró X gombok (győzelem/vereség ablak)
document.addEventListener('click',e=>{const b=e.target.closest('[data-close]');if(b)$('#'+b.dataset.close).hidden=true});
function introTowers(){for(const[k,d]of Object.entries(TD))if(d.unlock===CUR&&CUR>0&&!SAVE.seen['tower-'+k]){SAVE.seen['tower-'+k]=1;persist();showCard({tower:k,kicker:L.newT,title:L.tw[k][0],text:L.tdl[k]})}}

$('#bk-ok').addEventListener('click',()=>{$('#bk').hidden=true;if(bookClose)bookClose();bookClose=null;if(cardQueue.length)showCard(cardQueue.shift())});

function end(win){if(S.over)return;S.over=true;S.win=win;S.running=false;S.sel=null;const ls=levelSave(LV.id),w=win?MAXW:S.wave;if(w>ls.best)ls.best=w;if(win){ls.cleared=true;S.stars=Math.min(starsFor(S.lives,S.maxLives),S.usedChance?2:3);ls.stars=Math.max(ls.stars||0,S.stars)}S.xpR=awardXp(win);S.gemR=awardGems(win);persist();sfx(win?'win':'lose');if(!win)buzz([60,40,60]);
 showEnd();$('#ov').hidden=false;renderPanel()}
function awardXp(win){const dk=diff(),ls=levelSave(LV.id),rep=win&&(ls.xpd||{})[dk],r0=heroRank(),n=heroXpFor(CUR,win,dk,rep);SAVE.heroXp=(SAVE.heroXp||0)+n;if(win){ls.xpd=ls.xpd||{};ls.xpd[dk]=1}const r=heroRank();if(r>r0)loadU('hr'+r);return{n,up:r>r0?r:-1}}
function xpEndHTML(){const X=S.xpR;if(!X||!X.n)return'';const x=SAVE.heroXp,r=heroRank(),lv=heroLv(),a=HLV[lv],b=HLV[lv+1],p=b?(x-a)/(b-a):1;return `<div class="ovxp${X.up>=0?' up':''}">${X.up>=0?`<img src="assets/units/hr${X.up}.png?b=1797975305" alt="">`:''}<div><b>+${X.n} XP</b>${X.up>=0?`<span>${L.newRank} ${L.ranks[X.up]}</span>`:`<span>${L.ranks[r]} · ${lvTxt(lv+1,HLV.length)}</span>`}<i class="xpbar"><u style="width:${Math.round(p*100)}%"></u></i></div></div>`}
function showEnd(){if(S.win&&CUR===29&&!SAVE.seen['st-end']){SAVE.seen['st-end']=1;persist();const T=storyL();setTimeout(()=>showCard({icon:STICON,col:'#d9a52b',kicker:T.endK,title:T.endT,text:T.end}),600)}$('#ov').className=S.win?'win':'lose';if(S.win)for(let i=0;i<60;i++)puff(COLS*Math.random(),ROWS*.3*Math.random(),['#ffd65a','#e0503c','#7dc6ff','#9dff7a'][i%4],1,2,.06,1.6,1.2);$('#ovt').textContent=S.win?L.win:L.lose;const R=S.gemR||{n:0};$('#ovg').innerHTML=(R.n?`<b>${GEMICON} +${R.n}</b><span>${R.lose?L.consol:L.gemsWhy(R.base,R.st,R.m,R.rep)}</span>`:'')+(S.win&&S.crownB?`<span class="ovcr">👑 ${L.crownB(S.crownB+' '+GEMICON+' · +60 XP')}</span>`:'')+xpEndHTML();if(S.xpR&&S.xpR.up>=0&&!S.xpR.shown){S.xpR.shown=1;setTimeout(()=>sfx('rank'),700)}$('#ovs').innerHTML=S.win?starsHTML(S.stars):'';$('#ovnext').hidden=!(S.win&&LEVELS[CUR+1]);$('#ovch').innerHTML=chanceHTML();$('#ovchp').textContent=S.win||S.usedChance?'':L.chanceT;$('#ovp').textContent=S.win?L.winT(MAXW,S.lives):L.loseT(S.wave,levelSave(LV.id).best)}

function preview(w){const c={};makeWave(w).forEach(i=>c[i.k]=(c[i.k]||0)+1);return Object.entries(c).map(([k,n])=>`${L.en[k]} ×${n}`).join(', ')}
// választható ágak (a shadow.js bővíti az Árnyék-ággal) és az áruk
function brList(t){return[0,1]}
function brCost(k,b){return TD[k].br}
function statLine(t){const k=t.k,V=stat(t),d=TD[k],p=[];
 const D=Math.round(V.d*M.dmg(t)),bo=S.boostT>0?1.5:1;if(k==='barracks')p.push(`${V.n} ${L.soldiers}`,`${Math.round(V.hp*M.solHp())} HP`,`${L.dmg} ${D}`);else p.push(`${L.dmg} ${D}`);
 p.push(`${L.rng} ${range(t).toFixed(1)}`);if(V.f)p.push(`${(V.f*M.rate(t)/bo).toFixed(1)} ${L.rate}`);
 if(V.sl)p.push(`${L.slow} ${Math.round(Math.min(.85,V.sl*M.effect())*100)}%`);if(V.burn)p.push(`${L.burnL} ${Math.round(V.burn*M.effect())}/mp`.replace('/mp',L.ps));{const ch=(V.ch||(k==='lightning'?1:0))+(k==='lightning'?M.chain():0);if(ch>1)p.push(`${L.chainL} ×${ch}`)}if(V.stun)p.push(L.stunL);
 if(V.sp)p.push(L.splash);if(V.multi)p.push(`×${V.multi}`);if(V.arm)p.push(L.armorL);
 if(!(V.ground??d.ground))p.push(L.airOnly);else if(!(V.air??d.air))p.push(L.groundOnly);
 return p.join(' · ')}
const sellBtn=(t,sell)=>S.undo&&S.undo.t===t?`<button data-act="undo">${L.undoL} +${S.undo.cost}</button>`:S.sellArm===t?`<button class="danger armed" data-act="sell">${L.sellSure(sell)}</button>`:`<button data-act="sell">${L.sell} +${sell}</button>`;
function renderPanel(){const s=S.sel;let h='';
 if(S.aim)h=`<div class="aimrow"><p class="hint">${L.aim[S.aim]}</p><button data-act="noaim">${L.no}</button></div>`;
 else if(s&&s.t){const t=s.t,d=TD[t.k],sell=Math.floor(t.spent*M.sell()),name=L.tw[t.k][0],lvl=t.l<3?L.lvl(t.l+1):L.bn[t.k][t.br];
  const mode=t.k==='barracks'?'':`<button class="mode" data-act="mode">${L.tgL}: ${L.tm[t.mode||'first']}</button>`;
  let acts;
  const cap=TOWER_CAP(CUR);
  if(t.l>=cap&&t.l<3){const at=TOWER_CAP_AT[t.l-1];acts=`<p class="phint">🔒 ${L.capAt(at+1)}</p><div class="acts"><button disabled>${L.max}</button>${sellBtn(t,sell)}<button data-act="x">${L.close}</button></div>`}
  else if(t.l<2){const up=M.price(d.up[t.l]);acts=`<div class="acts"><button class="primary" data-act="up" data-cost="${up}">${L.up} · ${up}</button>${sellBtn(t,sell)}<button data-act="x">${L.close}</button></div>`}
  else if(t.l===2)acts=`<p class="phint">⇄ ${L.brHint}</p><div class="brs">${brList(t).map(b=>{const bl='ABS'[b],bc=M.price(brCost(t.k,b));return `<button class="br${b===2?' brS':''}" data-act="br" data-b="${b}" data-cost="${bc}">${SPRITES[t.k]?`<img class="tspr" src="assets/towers/${t.k}_${bl}.webp?b=1797975305" alt="" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='assets/towers/${t.k}_A.webp?b=1797975305';this.style.filter='grayscale(.6) brightness(.55) sepia(1) hue-rotate(225deg) saturate(2.4)'}">`:''}<b>${L.bn[t.k][b]}</b><span>${L.bd[t.k][b]}</span><em><svg class="coin" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="#e9b63b" stroke="#8a5f10" stroke-width="1.5"/><circle cx="10" cy="10" r="5" fill="none" stroke="#b07f15" stroke-width="1.3"/></svg>${bc}</em></button>`}).join('')}</div><div class="acts two2">${sellBtn(t,sell)}<button data-act="x">${L.close}</button></div>`;
  else if(t.brT>0&&t.br<2)acts=`<p class="phint">⏳ ${L.brTry(Math.ceil(t.brT))}</p><div class="acts"><button class="primary" data-act="swap">⇄ ${L.bn[t.k][1-t.br]}</button>${sellBtn(t,sell)}<button data-act="x">${L.close}</button></div>`;
  else acts=`<div class="acts"><button disabled>${L.max}</button>${sellBtn(t,sell)}<button data-act="x">${L.close}</button></div>`;
  h=`<div class="tinfo"><b>${name}</b><span class="lv">${lvl}</span>${mode}<div class="sub">${statLine(t)}</div></div>${acts}`}
 else if(s)h=`<div class="picks">${Object.entries(TD).filter(([k,d])=>CUR>=d.unlock).map(([k,d])=>`<button class="pick" data-act="b" data-k="${k}" data-cost="${M.price(d.cost)}"><span class="pimg">${towerImg(k)}</span><b>${L.tw[k][0]}</b><small>${L.tw[k][1]}</small><em><svg class="coin" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="#e9b63b" stroke="#8a5f10" stroke-width="1.5"/><circle cx="10" cy="10" r="5" fill="none" stroke="#b07f15" stroke-width="1.3"/></svg>${M.price(d.cost)}</em></button>`).join('')}</div>`;
 else if(S.over)h=chanceHTML()+`<div class="acts"><button data-act="omap">${L.map}</button><button data-act="oretry">${L.retry}</button>${S.win&&LEVELS[CUR+1]?`<button class="primary" data-act="onext">${L.nextL}</button>`:''}</div>`;
 else if(S.running)h='';
 else h='';
 if(S.paused&&!S.over&&!S.aim&&!(S.userPause&&diff()==='hard'&&!s))h=(s?`<p class="phint">${L.pausedHint}</p>`:'')+(s?h:`<p class="hint">${L.pausedHint}</p>`);
 const c=$('#ctx');c.innerHTML=h;c.className=s&&!S.aim?'pop':'bar';c.hidden=!h||(!!TUT&&!s);placePop();last=''}
// A választó buborék a kijelölt hely mellé kerül: jobb oldali helynél balra, bal oldalinál jobbra nyílik;
// ha oldalt nincs hely, akkor alul lévő helynél fölfelé, fent lévőnél lefelé. Egy kis nyíl mutat a helyre.
function placePop(){const c=$('#ctx'),s=S&&S.sel;c.style.left=c.style.top=c.style.bottom=c.style.width='';
 // a hullám-előnézet sávja a barlangoktól távolabbi oldalra kerül, hogy ne takarja a kijáratot
 // a hullám-előnézet a pálya alatti sávba kerül, így soha nem takar el semmit a pályán
 if(!c.hidden&&c.classList.contains('bar')){const r=cvR(),w=wrap.getBoundingClientRect();
  c.style.top=(r.top-w.top+8)+'px';c.style.bottom='';c.style.left='50%';c.style.right='';c.style.transform='translateX(-50%)';c.style.maxWidth=Math.min(r.width-120,w.width-16)+'px';return}
 c.style.right='';c.style.maxWidth='';c.style.transform='';c.classList.remove('side','wide');if(c.hidden||!c.classList.contains('pop')||!s)return;
 const x=s.t?s.t.x:s.x,y=s.t?s.t.y:s.y,r=cvR(),w=wrap.getBoundingClientRect(),W=w.width,H=w.height,
  Z=ZM.z,sx=r.left-w.left+ZM.x+(x+.5)*T*Z,sy=r.top-w.top+ZM.y+(y+.55)*T*Z,gap=T*.62*Z,MG=6,tip=$('#ctx .tip')||c.appendChild(Object.assign(document.createElement('i'),{className:'tip'}));
 const put=(X0,Tp,side)=>{c.style.left=X0+'px';c.style.top=Tp+'px';tip.dataset.side=side;
  if(side=='l'||side=='r')tip.style.cssText=`top:${Math.max(14,Math.min(c.offsetHeight-14,sy-Tp))}px`;else tip.style.cssText=`left:${Math.max(16,Math.min(c.offsetWidth-16,sx-X0))}px`};
 if(!s.t){c.classList.add('side');const pw=c.offsetWidth,ph=c.offsetHeight,ty=Math.max(MG,Math.min(H-ph-MG,sy-ph/2));
  const order=sx>W/2?['l','r']:['r','l'];for(const d of order){const X0=d=='l'?sx-gap-pw:sx+gap;if(X0>=MG&&X0+pw<=W-MG)return put(X0,ty,d)}
  c.classList.remove('side')}
 c.classList.add('wide');c.style.width=Math.min(W-2*MG,s.t?330:360)+'px';const pw=c.offsetWidth,ph=c.offsetHeight,X0=Math.max(MG,Math.min(W-pw-MG,sx-pw/2));
 const up=sy-gap-ph,down=sy+gap*.9;if(y>=ROWS/2&&up>=MG||down+ph>H-MG)put(X0,Math.max(MG,up),'b');else put(X0,down,'t')}
let last='';
function refresh(){updWaves();const k=[S.gold,S.lives,S.wave,S.running,S.over,canEarly(),Math.ceil(S.autoT||0),S.paused].join();if(k==last)return;last=k;
 {const gEl=$('#gold'),old=+gEl.textContent;if(S.gold>old&&old>0){const c=$('#cg');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}}
 $('#gold').textContent=S.gold;$('#lives').textContent=S.lives;$('#wave').textContent=MAXW>999?`${S.wave} ♾️`:`${S.wave}/${MAXW}`;
 const go=$('#go'),early=canEarly();go.disabled=(S.running&&!early)||S.over||(!S.running&&S.wave>=MAXW);go.classList.toggle('pulse',early);go.innerHTML=early?ICO.play+L.wv(S.wave+1)+` <small>${S.autoT>0?Math.ceil(S.autoT)+L.secs+' · ':''}+${earlyBonus()}</small>`:S.running?L.wv(S.wave)+'…':ICO.play+L.wv(Math.min(MAXW,S.wave+1));go.title=early?L.earlyT:'';go.setAttribute('aria-label',S.running?L.wv(S.wave):L.start(Math.min(MAXW,S.wave+1)));
 document.querySelectorAll('[data-cost]').forEach(b=>b.disabled=S.gold<+b.dataset.cost||S.over||S.paused);
 document.querySelectorAll('#ctx [data-act=sell],#ctx [data-act=mode]').forEach(b=>b.disabled=S.paused);if(S.paused)go.disabled=true;$('#ctx').classList.toggle('locked',!!S.paused)}

function boardTap(ev){if(S.over)return;if(S.aim){if(S.paused)return;const rr=cvR();return castAt((ev.clientX-rr.left-ZM.x)/(T*ZM.z),(ev.clientY-rr.top-ZM.y)/(T*ZM.z))}const r=cvR(),x=Math.floor((ev.clientX-r.left-ZM.x)/(T*ZM.z)),fy=(ev.clientY-r.top-ZM.y)/(T*ZM.z);let y=Math.floor(fy);if(x<0||y<0||x>=COLS||y>=ROWS)return;
 // egy hely/torony alatti mező felső harmadára koppintás is a helyet választja (kis ujjhiba-tűrés)
 if(!spotAt(x,y)&&y>0&&fy-y<.33&&spotAt(x,y-1))y--;
 const t=S.towers.find(t=>t.x==x&&t.y==y)||(!spotAt(x,y)&&S.towers.find(t=>t.x==x&&t.y==y+1));
 if(t)S.sel=S.sel&&S.sel.t==t?null:{t};else if(spotAt(x,y)){S.sel=S.sel&&!S.sel.t&&S.sel.x==x&&S.sel.y==y?null:{x,y};if(S.sel){S.fx.push({ring:1,col:'#ffd65a',x:x+.5,y:y+.58,r:.6,t:0,life:.3});puff(x+.5,y+.55,'#ffe7a0',6,1,.04,.35,-.5)}}else S.sel=null;renderPanel()}
$('#ctx').addEventListener('click',ev=>{const b=ev.target.closest('button[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,s=S.sel;
 if(S.paused&&['b','up','br','sell','mode','swap'].includes(a))return;
 if(a!=='sell')S.sellArm=null;
 if(a=='noaim'){S.aim=null;return renderPanel()}
 if(a=='b'&&s&&!s.t){const d=TD[b.dataset.k],c=M.price(d.cost);if(S.gold<c)return;S.gold-=c;const t={k:b.dataset.k,x:s.x,y:s.y,l:0,br:0,cd:0,a:-Math.PI/2,spent:c,mode:'first'};if(t.k==='barracks')setupBarracks(t);S.towers.push(t);S.sel=null;S.fx.push({ring:1,col:'#ffd65a',x:t.x+.5,y:t.y+.58,r:.55,t:0,life:.35});setUndo(t,'build',c);sfx('build');puff(t.x+.5,t.y+.6,'#c9b48a',8,1.2,.08,.45)}
 if(a=='up'&&s&&s.t){if(s.t.l>=TOWER_CAP(CUR))return;const c=M.price(TD[s.t.k].up[s.t.l]);if(S.gold<c)return;S.gold-=c;s.t.spent+=c;s.t.l++;if(s.t.k==='barracks')setupBarracks(s.t);setUndo(s.t,'up',c);sfx('up');puff(s.t.x+.5,s.t.y+.3,'#ffd65a',10,1.6,.06,.5)}
 if(a=='br'&&s&&s.t&&s.t.l===2&&TOWER_CAP(CUR)>=3){if(!brList(s.t).includes(+b.dataset.b))return;const c=M.price(brCost(s.t.k,+b.dataset.b));if(S.gold<c)return;S.gold-=c;s.t.spent+=c;s.t.l=3;s.t.br=+b.dataset.b;s.t.brT=25;if(s.t.k==='barracks')setupBarracks(s.t);setUndo(s.t,'up',c);sfx('lvup');puff(s.t.x+.5,s.t.y+.3,'#ffd65a',16,2,.07,.6)}
 if(a=='swap'&&s&&s.t&&s.t.l===3&&s.t.brT>0&&s.t.br<2){const t=s.t;t.br=1-t.br;if(t.k==='barracks')setupBarracks(t);sfx('up');puff(t.x+.5,t.y+.3,'#ffd65a',10,1.5,.06,.5);renderPanel();return}
if(a=='mode'&&s&&s.t){s.t.mode=MODES[(MODES.indexOf(s.t.mode||'first')+1)%MODES.length]}
 if(a=='sell'&&s&&s.t){
  // drága toronynál két koppintás kell az eladáshoz
  if(s.t.spent>SELL_CONFIRM&&S.sellArm!==s.t){S.sellArm=s.t;S.sellArmT=3;return renderPanel()}
  S.sellArm=null;if(S.undo&&S.undo.t===s.t)S.undo=null;sfx('sell');puff(s.t.x+.5,s.t.y+.5,'#c9b48a',10,1.4,.09,.5);S.gold+=Math.floor(s.t.spent*M.sell());S.towers=S.towers.filter(t=>t!=s.t);S.sel=null}
 if(a=='undo'){doUndo();if(S.towers.includes(s&&s.t))return renderPanel();S.sel=null;return renderPanel()}
 if(a=='chance')return useChance();
 if(a=='omap')return openMap();if(a=='oretry')return reset();if(a=='onext')return startGame(CUR+1);
 if(a=='x')S.sel=null;renderPanel()});
// ---------- Visszavonás: építés/fejlesztés után néhány másodpercig teljes árú visszavonás ----------
const UNDO_TIME=8,SELL_CONFIRM=150;
function setUndo(t,kind,cost){S.undo={t,kind,cost,time:UNDO_TIME,l:kind==='up'?(t.l===3?2:t.l-1):0}}
function doUndo(){const u=S.undo;if(!u||S.over)return;S.undo=null;const t=u.t;
 if(u.kind==='build'){S.towers=S.towers.filter(x=>x!==t);if(S.sel&&S.sel.t===t)S.sel=null}
 else{t.l=u.l;t.br=0;t.brT=0;t.spent-=u.cost;if(t.k==='barracks'){t.sold.length=Math.min(t.sold.length,stat(t).n);setupBarracks(t)}}
 S.gold+=u.cost;S.fx.push({x:t.x+.5,y:t.y,txt:'+'+u.cost,col:'#ffd65a',t:0,life:.9});renderPanel()}
function updateUndo(dt){const b=$('#undo');if(S.sellArm){S.sellArmT-=dt;if(S.sellArmT<=0){S.sellArm=null;renderPanel()}}
 if(S.undo){S.undo.time-=dt;if(S.undo.time<=0){S.undo=null;if(S.sel&&S.sel.t)renderPanel()}}
 const on=false;b.hidden=!on;if(on){const n=Math.ceil(S.undo.time),k=n+'|'+lang;if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=`<svg viewBox="0 0 20 20"><path d="M7 4L3 8l4 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.5 8H12a5 5 0 0 1 0 10H8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>${L.undoL} <small>${n}</small>`}}}
$('#undo').addEventListener('click',doUndo);
$('#ovch').addEventListener('click',e=>{const b=e.target.closest('[data-act=chance]');if(b&&!b.disabled)useChance()});
// ---------- Második esély: vereség után, pályánként egyszer, drágakőért ----------
const chanceCost=()=>GEMS.base(CUR)*(diff()==='hard'?2:1);
function useChance(){const c=chanceCost();if(!S.over||S.win||S.usedChance||SAVE.gems<c)return;
 SAVE.gems-=c;persist();S.usedChance=true;S.over=false;S.lives=5;S.enemies=[];S.shots=[];S.q=[];S.running=false;S.wave=Math.max(0,S.wave-1);S.autoT=0;S.sel=null;
 if(S.hero&&S.hero.dead){S.hero.resp=0}
 $('#ov').hidden=true;S.paused=false;S.userPause=false;setPauseBtn();renderPanel()}
function chanceHTML(){if(S.win||S.usedChance)return'';const c=chanceCost(),ok=SAVE.gems>=c;
 return `<button class="primary wide chance" data-act="chance" ${ok?'':'disabled'}>${L.chanceL(c)} ${GEMICON}${ok?'':` <small>${L.chanceNeed(c-SAVE.gems)}</small>`}</button>`}
// Korai hívás: ha a hullám minden ellensége pályán van, vagy a két hullám közti visszaszámlálás alatt.
// A bónusz a megspórolt idővel arányos.
const autoLen=()=>SAVE.settings.autoT||15;
let canEarly=()=>S.wave>0&&S.wave<MAXW&&!S.over&&((S.running&&!S.q.length)||(!S.running&&S.autoT>0));
const earlyBonus=()=>Math.ceil((S.running?autoLen():S.autoT)*(1+S.wave*.1));
function startWave(){S.wave++;S.autoT=0;const q=makeWave(S.wave);S.q=S.q.concat(q);if(!S.running)S.qt=0;S.running=true;
 const boss=q.find(i=>BOSS_WARN.includes(i.k));sfx(boss?'boss':'horn');if(boss){shake(.6,.25);}if(boss)S.fx.push({x:COLS/2,y:ROWS/2-1,txt:L.bossW[boss.k]||'',col:'#ff8a6a',t:0,life:3.5,big:1,wrap:1});
 if(!S.sel&&!S.aim)renderPanel()}
$('#go').addEventListener('click',()=>{if(S.over||S.wave>=MAXW)return;
 if(S.running&&!canEarly())return;
 if(canEarly()){const b=earlyBonus();S.gold+=b;S.fx.push({x:COLS/2,y:1.2,txt:'+'+b,col:'#ffd65a',t:0,life:1.2,big:1})}
 startWave()});
$('#spd').addEventListener('click',e=>{S.speed=S.speed>=3?1:S.speed+1;e.currentTarget.textContent=S.speed+'×'});
$('#pause').addEventListener('click',()=>setUserPause(!S.paused));
$('#cur-go').addEventListener('click',()=>setUserPause(false));
// Ha az app a háttérbe kerül (hívás, alkalmazásváltás), a játék megáll
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&screen==='game'&&!S.over&&(S.wave>0||S.running)&&!S.paused)setUserPause(true)});
$('#again').addEventListener('click',()=>reset()); // a később bővített változatot hívja
$('#ovmap').addEventListener('click',()=>openMap());
$('#ovnext').addEventListener('click',()=>startGame(CUR+1));
$('#rst').addEventListener('click',()=>{if(S.over||(!S.wave&&!S.towers.length))return reset();const was=S.paused;S.paused=true;setPauseBtn();
 ask(L.cfT,L.cfP,L.yes,reset,()=>{S.paused=was;setPauseBtn()})});

// a fő ciklus: egy hiba sem állíthatja le a játékot – a hibát feljegyezzük (és a bétában kiírjuk)
function gameErr(where,e){try{const m=where+': '+(e&&e.message||e)+' @ '+((e&&e.stack||'').split('\n')[1]||'').trim().replace(/^.*\//,'');
 const k='vv-errs',a=JSON.parse(localStorage.getItem(k)||'[]');if(!a.includes(m)){a.push(m);localStorage.setItem(k,JSON.stringify(a.slice(-10)));if(window.BETA_ERR)BETA_ERR(m)}}catch(_){}}
window.gameErr=gameErr;
let prev=0;function loop(now){requestAnimationFrame(loop);GFX.tick(now);const dt=Math.min(.05,(now-prev)/1000||0);prev=now;
 try{if(screen==='game'&&!S.paused&&!S.over){let d=dt;if(S.slowmo>0){S.slowmo-=dt;d=dt*.35}for(let i=0;i<S.speed;i++)update(d)}if(S&&S.flash>0)S.flash-=dt}catch(e){gameErr('update',e)}
 if(screen==='game')try{draw(now)}catch(e){gameErr('draw',e)}
 try{refresh()}catch(e){gameErr('hud',e)}
 try{updateSpellBar();if(screen==='game')tutTick(dt);if(screen==='game')updateUndo(dt)}catch(e){gameErr('ui',e)}}
loadLevel(0);reset();applyLang();fit();show('menu');{const sp=$('#splash');if(sp){sp.classList.add('out');setTimeout(()=>sp.remove(),450)}}requestAnimationFrame(loop);

// Halk koppanás minden gombnyomásra
document.addEventListener('click',e=>{if(e.target.closest('button:not(:disabled)'))sfx('click')});

// ---------- Saját nagyítás a pályán (két ujjal), a kezelőfelület mérete nem változik ----------
// Egy ujjal húzva a nagyított pálya mozgatható; koppintás csak akkor számít, ha nem volt nagyítás vagy húzás.
const ZM={z:1,x:0,y:0};const ptrs=new Map();let gest=null,tapOk=false,tapEv=null;
function applyZoom(){const w=cv.offsetWidth,h=cv.offsetHeight-OY;ZM.z=Math.max(1,Math.min(2.6,ZM.z));
 ZM.x=Math.min(0,Math.max(w-w*ZM.z,ZM.x));ZM.y=Math.min(0,Math.max(h-h*ZM.z,ZM.y));
if(typeof placePop==='function')placePop()}
function resetZoom(){ZM.z=1;ZM.x=ZM.y=0;applyZoom();sharpen()}
// a nagyítás végén a hátteret a nagyításnak megfelelő felbontással rajzoljuk újra
function sharpen(){const q=Math.max(1,Math.min(ZM.z,(GFX.lv()?4:2.5)/DPR));if(Math.abs(q-BGQ)>.15){BGQ=q;bg=drawBg()}}
cv.style.touchAction='none';
cv.addEventListener('pointerdown',ev=>{ptrs.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});try{cv.setPointerCapture(ev.pointerId)}catch(e){}
 if(ptrs.size===1){tapOk=true;tapEv={clientX:ev.clientX,clientY:ev.clientY};gest={mode:'pan',sx:ev.clientX,sy:ev.clientY,ox:ZM.x,oy:ZM.y}}
 else if(ptrs.size===2){tapOk=false;const[a,b]=[...ptrs.values()],cl=cvR();
  ZM.pin=1;gest={mode:'pinch',d0:Math.hypot(a.x-b.x,a.y-b.y)||1,z0:ZM.z,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,ox:ZM.x,oy:ZM.y,bx:cl.left,by:cl.top};
  if(S.sel){S.sel=null;renderPanel()}}});
cv.addEventListener('pointermove',ev=>{if(!ptrs.has(ev.pointerId))return;ptrs.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});if(!gest)return;
 if(gest.mode==='pinch'&&ptrs.size>=2){const[a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y),z=Math.max(1,Math.min(2.6,gest.z0*d/gest.d0)),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
  // a csippentés közepe alatti pont maradjon a helyén
  const px=(gest.mx-gest.bx-gest.ox)/gest.z0,py=(gest.my-gest.by-gest.oy)/gest.z0;ZM.z=z;ZM.x=mx-gest.bx-px*z;ZM.y=my-gest.by-py*z;applyZoom()}
 else if(gest.mode==='pan'){const dx=ev.clientX-gest.sx,dy=ev.clientY-gest.sy;if(Math.hypot(dx,dy)>8)tapOk=false;if(!tapOk&&ZM.z>1.001){ZM.x=gest.ox+dx;ZM.y=gest.oy+dy;applyZoom()}}});
const ptrEnd=ev=>{if(!ptrs.has(ev.pointerId))return;ptrs.delete(ev.pointerId);
 if(ptrs.size===0){if(tapOk&&tapEv&&ev.type==='pointerup')boardTap(tapEv);const wasPinch=ZM.pin;ZM.pin=0;tapOk=false;gest=null;if(ZM.z<1.05)resetZoom();else if(wasPinch)sharpen()}
 else if(ptrs.size===1){const[p]=[...ptrs.values()];gest={mode:'pan',sx:p.x,sy:p.y,ox:ZM.x,oy:ZM.y}}};
cv.addEventListener('pointerup',ptrEnd);cv.addEventListener('pointercancel',ptrEnd);
// böngészős nagyítás tiltása, hogy a gombok és a választó mindig gyári méretűek maradjanak
for(const e of['gesturestart','gesturechange','gestureend'])document.addEventListener(e,ev=>ev.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});

// ---------- Pályára tett kezelőfelület ----------
// rejtett újrakezdés-gomb a meglévő logikához (a menüből hívjuk)
// vezérlők a pálya jobb felső sarkában, varázslatok a bal alsóban
function placeHud(){const r=cvR(),w=wrap.getBoundingClientRect(),L0=r.left-w.left,T0=r.top-w.top,hr=$('#hudR'),sp=$('#spells');
 sp.style.left=(L0+8)+'px';sp.style.top='';sp.style.bottom=(w.height-(T0+r.height)+8)+'px';placeWaves();
 // a vezérlők a jobb szélen a pályához számolt helyen (LV.hudY), ahol nincs hívókör és építési hely
 // alulról rögzítve: szünetben a plusz gombok felfelé nyílnak
 const x0=L0+r.width-52;
 hr.style.left=x0+'px';hr.style.top='';hr.style.bottom=(w.height-(T0+r.height)+8)+'px'}
// hívókörök minden barlangnál: a következő hullám fő szörnye, körülötte fogyó piros csík
const WV={peek:0,key:''};
function waveMain(w){const c={};makeWave(w).forEach(i=>c[i.k]=(c[i.k]||0)+ (ED[i.k].boss?50:ED[i.k].hp/40));return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]}
function waveOn(){return S&&!S.over&&S.wave<MAXW&&(!S.running||canEarly())}
function updWaves(){merSync();const box=$('#waves');if(!box||!S||!LV)return;const on=waveOn(),w=S.wave+1,key=LV.id+'|'+w+'|'+on;
 if(key!==WV.key){WV.key=key;WV.peek=0;box.innerHTML=on?PATHS.map((p,i)=>`<button class="wvc" data-i="${i}" aria-label="${L.wv(w)}"><svg class="ring" viewBox="0 0 56 56"><circle cx="28" cy="28" r="25" fill="none" stroke="#0008" stroke-width="5"/><circle class="rf" cx="28" cy="28" r="25" fill="none" stroke="#e0402c" stroke-width="5" stroke-linecap="round" stroke-dasharray="157.1" stroke-dashoffset="0"/></svg><span class="face"><img src="assets/enemies/${waveMain(w)}.webp" alt=""></span>${makeWave(w).some(i=>ED[i.k].boss)?'<i class="skull">!</i>':''}</button>`).join(''):'';placeHud()}
 tickWaves()}
function placeWaves(){merSync();const box=$('#waves');if(!box||!PATHS)return;const r=cvR(),w=wrap.getBoundingClientRect();
 box.querySelectorAll('.wvc').forEach(b=>{if(!PATHS[+b.dataset.i])return;const P=PATHS[+b.dataset.i].P;let p=P[0];const q=P[1]||p;
  // a körtől kissé beljebb az út mentén, hogy elérhető legyen
  let x=Math.max(.0,Math.min(COLS,p.x)),y=Math.max(0,Math.min(ROWS,p.y));const dx=q.x-p.x,dy=q.y-p.y,l=Math.hypot(dx,dy)||1;x+=dx/l*.9;y+=dy/l*.9;
  x=Math.max(.75,Math.min(COLS-.75,x));y=Math.max(.75,Math.min(ROWS-.75,y));
  b.style.left=(r.left-w.left+ZM.x+x*T*ZM.z)+'px';b.style.top=(r.top-w.top+ZM.y+y*T*ZM.z)+'px';
  // ne takarja a varázslatsávot vagy a jobb oldali gombokat: ilyenkor befelé csúszik
  for(const [id,side] of[['#spells',1],['#hudR',-1]]){const o=$(id);if(!o||o.hidden)continue;const a=b.getBoundingClientRect(),q=o.getBoundingClientRect();if(!q.width||a.right<=q.left||a.left>=q.right||a.bottom<=q.top||a.top>=q.bottom)continue;
   b.style.left=(side>0?q.right-w.left+30:q.left-w.left-30)+'px'}})}
function tickWaves(){const box=$('#waves');if(!box)return;const f=S.running?1:(S.autoT>0?S.autoT/autoLen():1),early=canEarly();
 box.querySelectorAll('.wvc').forEach(b=>{b.querySelector('.rf').style.strokeDashoffset=String(157.1*(1-f));b.classList.toggle('pulse',!S.running&&S.wave===0||early);b.classList.toggle('peek',WV.peek>0)})}
$('#waves').addEventListener('click',e=>{const b=e.target.closest('.wvc');if(!b||S.paused||S.over)return;
 if(WV.peek>0||S.wave===0&&TUT){WV.peek=0;hidePeek();$('#go').click();return}
 WV.peek=3;showPeek(b)});
function showPeek(b){const c=$('#ctx');if(S.sel){S.sel=null;renderPanel()}c.className='bar';c.innerHTML=`<p class="hint"><b>${L.wv(S.wave+1)}</b></p><p class="hint" style="opacity:.8;font-size:11px">${L.tapAgain||'Tap again to call the wave'}</p>`;c.hidden=false;
 const r=b.getBoundingClientRect(),w=wrap.getBoundingClientRect();c.style.transform='translateX(-50%)';c.style.maxWidth=(w.width-16)+'px';
 const cx2=Math.max(110,Math.min(w.width-110,r.left-w.left+r.width/2));c.style.left=cx2+'px';const below=r.top-w.top<w.height/2;c.style.top=below?(r.bottom-w.top+6)+'px':'';c.style.bottom=below?'':(w.bottom-r.top+6)+'px';tickWaves()}
function hidePeek(){const c=$('#ctx');if(c.className==='bar'&&!S.aim){c.hidden=true;c.style.bottom=''}}
setInterval(()=>{if(!S||screen!=='game')return;if(WV.peek>0&&!S.paused){WV.peek-=.25;if(WV.peek<=0){WV.peek=0;hidePeek();tickWaves()}}tickWaves();placeWaves()},250);

// ---------- Főellenségek képességei ----------
// Sárkány: tűzokádás – a közeli tornyok fél sebességgel lőnek pár mp-ig
// Homokféreg: homokvihar – minden torony hatótávja csökken pár mp-ig
// Jégkolosszus: a legközelebbi tornyot befagyasztja
// Treant (erdei főellenség): időnként gyógyítja magát
function shake(p,d){S.shk=Math.max(S.shk||0,d);S.shkP=Math.max(S.shkP||0,p)}
function bossTick(e,E,dt){e.ab=(e.ab??(E.abT||6)*.6)-dt;if(e.ab>0||e.under>0||e.frz>0)return;e.ab=E.abT||6;
 if(e.k==='dragon'){const hitT=S.towers.filter(t=>Math.hypot(t.x+.5-e.x,t.y+.5-e.y)<2.2);hitT.forEach(t=>{t.scorch=3.5});
  for(let i=0;i<14;i++)puff(e.x,e.y,Math.random()<.5?'#ff8a2a':'#ffd65a',1,2.2,.07,.5);S.fx.push({ring:1,col:'#ff6a2a',x:e.x,y:e.y,r:2.2,t:0,life:.5});sfx('boom');
  if(hitT.length)S.fx.push({x:e.x,y:e.y-.6,txt:L.bossA.dragon,col:'#ffb347',t:0,life:1.4})}
 else if(e.k==='worm'){S.storm=3.5;shake(.3,.6);S.fx.push({x:COLS/2,y:ROWS*.35,txt:L.bossA.worm,col:'#ffd08a',t:0,life:1.8,big:1});sfx('boom')}
 else if(e.k==='colossus'){let best=null,bd=9;for(const t of S.towers){const d=Math.hypot(t.x+.5-e.x,t.y+.5-e.y);if(d<bd&&!(t.frz>0)){bd=d;best=t}}
  if(best&&bd<3.5){best.frz=3.5;best.frzK='col';puff(best.x+.5,best.y+.3,'#dff6ff',14,1.6,.07,.6);S.fx.push({x:best.x+.5,y:best.y-.3,txt:L.bossA.colossus,col:'#9fe0ff',t:0,life:1.4});sfx('freeze')}}
 else if(e.k==='icedrake'){// jégsárkány: a két legközelebbi tornyot befagyasztja – a tűzmágust (mágus 2. ág) nem
  const fire=t=>t.k==='mage'&&t.l===3&&t.br===1;const ts=S.towers.filter(t=>!fire(t)&&!(t.frz>0)&&Math.hypot(t.x+.5-e.x,t.y+.5-e.y)<2.8).sort((a,b)=>Math.hypot(a.x+.5-e.x,a.y+.5-e.y)-Math.hypot(b.x+.5-e.x,b.y+.5-e.y)).slice(0,2);
  for(const t of ts){t.frz=3;t.frzK='drake';puff(t.x+.5,t.y+.3,'#dff6ff',14,1.6,.07,.6)}for(let i=0;i<14;i++)puff(e.x,e.y,Math.random()<.5?'#bfe9ff':'#ffffff',1,2.2,.07,.5);
  S.fx.push({ring:1,col:'#9fe0ff',x:e.x,y:e.y,r:2.8,t:0,life:.5});if(ts.length){S.fx.push({x:e.x,y:e.y-.6,txt:L.bossA.icedrake,col:'#9fe0ff',t:0,life:1.4});sfx('freeze')}}
 else if(e.k==='treant'){if(e.hp<e.max){e.hp=Math.min(e.max,e.hp+e.max*.08);S.fx.push({ring:1,col:'#7dff9a',x:e.x,y:e.y,r:1,t:0,life:.6});S.fx.push({x:e.x,y:e.y-.6,txt:L.bossA.treant,col:'#7dff9a',t:0,life:1.2});for(let i=0;i<10;i++)puff(e.x,e.y,'#9dff7a',1,1.2,.05,.6,-.6)}}}
function bossDeath(e){for(let i=0;i<40;i++)puff(e.x,e.y,['#ffd65a','#ff8a2a','#fff3c4'][i%3],1,3.2,.09,.9);S.fx.push({ring:1,col:'#ffd65a',x:e.x,y:e.y,r:2.6,t:0,life:.7});S.fx.push({ring:1,col:'#fff3c4',x:e.x,y:e.y,r:4,t:0,life:1});S.fx.push({x:e.x,y:e.y-.8,txt:L.bossDown,col:'#ffd65a',t:0,life:2,big:1});sfx('bossdie');S.slowmo=1.1;S.flash=.35}

// képek előtöltése a háttérben, hogy a térkép és a hős menü azonnal megjelenjen
setTimeout(()=>{for(const u of['assets/ui/worldmap.jpg?b=1797975305','assets/ui/hero_bg.jpg?b=1797975305','assets/ui/skills_bg.jpg?b=1797975305','assets/ui/forge_bg.jpg?b=1797975305','assets/ui/lex_bg.jpg?b=1797975305','assets/units/hr'+heroRank()+'.png','assets/units/hr'+Math.min(9,heroRank()+1)+'.png'])new Image().src=u},1200);
