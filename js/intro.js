// Várvédők – látványosabb kezdés: nyitó kamera, mini főellenségek, hős-cameo, ingyen meteor, élő pálya, tűzijáték
(function(){
const IT={hu:{come:'Jönnek a szörnyek!',chief:'Goblinvezér',boar:'Harci vadkan',cameo:'A hős segít!',metK:'Varázslat',metT:'Meteor – ajándékba!',metX:'Ezen a csatán egyszer ingyen ledobhatod. Koppints a meteor gombra bal oldalt, aztán a legsűrűbb szörnycsapatra!',now:'Most dobd rá a meteort! ☄️'},
 en:{come:'Here they come!',chief:'Goblin Chief',boar:'War Boar',cameo:'The hero joins in!',metK:'Spell',metT:'Meteor – a gift!',metX:'You can drop it once for free in this battle. Tap the meteor button on the left, then the thickest pack of monsters!',now:'Drop the meteor now! ☄️'},
 de:{come:'Sie kommen!',chief:'Goblinhäuptling',boar:'Kriegseber',cameo:'Der Held hilft mit!',metK:'Zauber',metT:'Meteor – geschenkt!',metX:'In dieser Schlacht kannst du ihn einmal gratis werfen. Tippe links auf den Meteor-Knopf und dann auf die dichteste Monstergruppe!',now:'Wirf jetzt den Meteor! ☄️'},
 es:{come:'¡Ahí vienen!',chief:'Jefe goblin',boar:'Jabalí de guerra',cameo:'¡El héroe ayuda!',metK:'Hechizo',metT:'¡Meteoro de regalo!',metX:'En esta batalla puedes lanzarlo una vez gratis. Toca el botón del meteoro a la izquierda y luego el grupo de monstruos más denso.',now:'¡Lanza el meteoro ahora! ☄️'},
 fr:{come:'Les voilà !',chief:'Chef gobelin',boar:'Sanglier de guerre',cameo:'Le héros s\'en mêle !',metK:'Sort',metT:'Météore offert !',metX:'Dans cette bataille, tu peux le lancer une fois gratuitement. Touche le bouton météore à gauche, puis le groupe de monstres le plus dense !',now:'Lance le météore maintenant ! ☄️'},
 it:{come:'Eccoli!',chief:'Capo goblin',boar:'Cinghiale da guerra',cameo:'L\'eroe interviene!',metK:'Incantesimo',metT:'Meteora in regalo!',metX:'In questa battaglia puoi lanciarla una volta gratis. Tocca il pulsante della meteora a sinistra, poi il gruppo di mostri più fitto!',now:'Lancia ora la meteora! ☄️'},
 pt:{come:'Lá vêm eles!',chief:'Chefe goblin',boar:'Javali de guerra',cameo:'O herói ajuda!',metK:'Magia',metT:'Meteoro de presente!',metX:'Nesta batalha você pode lançá-lo uma vez de graça. Toque no botão do meteoro à esquerda e depois no grupo de monstros mais denso!',now:'Lance o meteoro agora! ☄️'},
 nl:{come:'Daar komen ze!',chief:'Goblinleider',boar:'Strijdzwijn',cameo:'De held helpt mee!',metK:'Spreuk',metT:'Meteoor cadeau!',metX:'In dit gevecht mag je hem één keer gratis gooien. Tik links op de meteoorknop en dan op de dichtste groep monsters!',now:'Gooi nu de meteoor! ☄️'},
 pl:{come:'Nadchodzą!',chief:'Wódz goblinów',boar:'Dzik bojowy',cameo:'Bohater pomaga!',metK:'Czar',metT:'Meteor w prezencie!',metX:'W tej bitwie możesz go raz rzucić za darmo. Dotknij przycisku meteoru po lewej, a potem najgęstszej grupy potworów!',now:'Rzuć teraz meteor! ☄️'},
 tr:{come:'Geliyorlar!',chief:'Goblin Reisi',boar:'Savaş Domuzu',cameo:'Kahraman yardıma geldi!',metK:'Büyü',metT:'Hediye meteor!',metX:'Bu savaşta bir kez bedava atabilirsin. Soldaki meteor düğmesine, sonra en kalabalık canavar grubuna dokun!',now:'Meteoru şimdi at! ☄️'},
 ru:{come:'Они идут!',chief:'Вождь гоблинов',boar:'Боевой кабан',cameo:'Герой спешит на помощь!',metK:'Заклинание',metT:'Метеор в подарок!',metX:'В этой битве его можно бросить один раз бесплатно. Нажми кнопку метеора слева, а затем на самую плотную группу монстров!',now:'Бросай метеор! ☄️'},
 ja:{come:'敵が来るぞ！',chief:'ゴブリンの族長',boar:'戦猪',cameo:'英雄が加勢！',metK:'魔法',metT:'メテオをプレゼント！',metX:'この戦いでは1回だけ無料で使える。左のメテオボタンを押してから、一番密集したモンスターの群れをタップしよう！',now:'今メテオを落とそう！☄️'},
 ko:{come:'놈들이 온다!',chief:'고블린 족장',boar:'전투 멧돼지',cameo:'영웅이 돕습니다!',metK:'마법',metT:'메테오 선물!',metX:'이번 전투에서 한 번 무료로 쓸 수 있어요. 왼쪽 메테오 버튼을 누르고 가장 몰려 있는 몬스터 무리를 누르세요!',now:'지금 메테오를 떨어뜨리세요! ☄️'},
 zh:{come:'他们来了！',chief:'哥布林首领',boar:'战猪',cameo:'英雄前来相助！',metK:'法术',metT:'赠送一颗陨石！',metX:'本场战斗可免费施放一次。点击左侧的陨石按钮，再点击最密集的怪物群！',now:'现在投下陨石！☄️'}};
const X=()=>IT[lang]||IT.en;

/* ---- mini főellenségek: a meglévő goblin és vaddisznós lovas nagyobb, főellenség-változata ---- */
ED.gobchief={...ED.goblin,hp:300,sp:.7,rw:45,sz:.38,dmg:4,atk:16,boss:1};
ED.warboar={...ED.rider,hp:560,sp:.8,rw:70,sz:.42,dmg:4,atk:18,armor:.25,boss:1,drop:'goblin',dropN:1,dropHp:4};
for(const[k,s]of[['gobchief','goblin'],['warboar','rider']]){if(typeof ESPR!=='undefined')ESPR[k]=ESPR[s];if(typeof EWI!=='undefined')EWI[k]=EWI[s];if(typeof EWALK!=='undefined')EWALK[k]=EWALK[s];if(typeof EBOX!=='undefined'&&EBOX[s])EBOX[k]=EBOX[s]}
for(const lg in I18N){const o=I18N[lg],t=IT[lg]||IT.en;if(o&&o.en){if(Array.isArray(o.en.goblin)){o.en.gobchief=[t.chief,...o.en.goblin.slice(1)];o.en.warboar=[t.boar,...(o.en.rider||o.en.goblin).slice(1)]}else{o.en.gobchief=t.chief;o.en.warboar=t.boar}}}
if(typeof L!=='undefined'&&L&&L.en&&!L.en.gobchief){const t=X();L.en.gobchief=Array.isArray(L.en.goblin)?[t.chief,...L.en.goblin.slice(1)]:t.chief;L.en.warboar=Array.isArray(L.en.goblin)?[t.boar,...(L.en.rider||L.en.goblin).slice(1)]:t.boar}
// 1. pálya utolsó hulláma: troll helyett goblinvezér; 3. pálya vége: harci vadkan
{const w1=LEVELS[0].waves.at(-1);for(const g of w1)if(g[0]==='troll')g[0]='gobchief';
 const w3=LEVELS[2].waves.at(-1);if(Array.isArray(w3))w3.push(['warboar',1])}

/* ---- nyitó kamera (pályánként egyszer) ---- */
function banner(t){const b=document.createElement('div');b.className='bigban';b.textContent=t;document.body.appendChild(b);setTimeout(()=>b.remove(),2600)}
function camIntro(){const id=LV.id;if(SAVE.seen['cam-'+id]||!S||S.over)return;SAVE.seen['cam-'+id]=1;persist();
 const r=PATHS[0],p0=posAt(r,(r.caveD||0)+.8),c=LV.castle,p1={x:c.x+c.w/2,y:c.y};const t0=performance.now(),D=2600;
 banner(X().come);sfx('horn');
 const step=()=>{if(screen!=='game'||!S||S.over){resetZoom();return}const k=Math.min(1,(performance.now()-t0)/D),e=k<.35?0:((k-.35)/.65),ee=e*e*(3-2*e);
  const w=cv.offsetWidth,h=cv.offsetHeight-OY,z=1.75-.75*ee,fx=p0.x+(p1.x-p0.x)*ee*.5+(COLS/2-(p0.x+(p1.x-p0.x)*.5))*ee,fy=p0.y+(ROWS/2-p0.y)*ee;
  ZM.z=z;ZM.x=w/2-fx*(w/COLS)*z;ZM.y=h/2-fy*(h/ROWS)*z;applyZoom();if(k<1)requestAnimationFrame(step);else resetZoom()};
 requestAnimationFrame(step)}
const waitCam=()=>{let n=0;const iv=setInterval(()=>{n++;if(screen!=='game'||n>60){clearInterval(iv);return}if($('#bk').hidden&&!S.running){clearInterval(iv);camIntro()}},250)};
const _sg=startGame;startGame=function(i){_sg.apply(this,arguments);if(i<=5)waitCam()};

/* ---- ingyen meteor az 1. pályán ---- */
window.freeMeteor=()=>CUR===0&&S&&S.freeMet===1;
const _sw=startWave;startWave=function(){_sw.apply(this,arguments);if(!S||S.over||CUR!==0)return;
 if(S.wave===3&&!S.freeMet){S.freeMet=1;S.ch.meteor=1;S.cd.meteor=0;renderSpells();showCard({icon:SPICON.meteor,col:SPELLS.meteor.col,kicker:X().metK,title:X().metT,text:X().metX})}
 if(S.wave===3&&!S.cameoDone){S.cameoDone=1;S.cameoT=9}};
/* ---- hős-cameo az 1. pályán ---- */
function cameo(){if(!S||S.over||CUR!==0||S.hero)return;spawnHero();S.cameo=16;const h=S.hero;h.max*=3;h.hp=h.max;
 const r=PATHS[0],m=posAt(r,(r.TOTAL||12)*.62);h.tx=m.x;h.ty=m.y;banner(X().cameo);sfx('horn');renderSpells()}
{const hm=M.hero;M.hero=()=>hm()*(S&&S.cameo>0?3:1)}
const _up=update;update=function(dt){const r=_up(dt);if(!S)return r;
 if(CUR===0&&S.freeMet===1&&S.ch.meteor<=0){S.freeMet=2;S.cd.meteor=0;renderSpells()}
 if(S.cameoT>0){S.cameoT-=dt;if(S.cameoT<=0)cameo()}
 if(S.cameo>0){S.cameo-=dt;if(S.cameo<=0&&S.hero){puff(S.hero.x,S.hero.y,'#e9b6ff',18,2,.08,.6,-.4);S.hero=null;renderSpells()}}
 // meteor-tipp: ha az ingyen meteor még nincs eldobva és sok szörny van egy rakáson
 if(S.freeMet===1&&S.ch.meteor>0&&!S.metHint&&S.running){for(const e of S.enemies){if(e.gone||e.cv)continue;let n=0;for(const o of S.enemies)if(!o.gone&&Math.hypot(o.x-e.x,o.y-e.y)<1.3)n++;if(n>=6){S.metHint=1;mtoast(X().now);const b=document.querySelector('[data-sp=meteor]');if(b){b.classList.add('tut-hl');setTimeout(()=>b.classList.remove('tut-hl'),5000)}break}}}
 // élő pálya: madarak rebbennek fel a fákról
 if(LV.trees){S.tf=S.tf||{};for(const e of S.enemies){if(e.gone||e.cv||ED[e.k].fly)continue;for(const t of LV.trees){const k=t[0]+'_'+t[1];if(S.tf[k])continue;if(Math.hypot(t[0]+.5-e.x,t[1]+.5-e.y)<1.4){S.tf[k]=1;S.birds=S.birds||[];for(let i=0;i<3;i++)S.birds.push({x:t[0]+.5+(Math.random()-.5)*.4,y:t[1]+.2,vx:(Math.random()<.5?-1:1)*(1.2+Math.random()),vy:-1.6-Math.random(),t:0,ph:Math.random()*6})}}}}
 if(S.birds){for(const b of S.birds){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt}S.birds=S.birds.filter(b=>b.t<2.5)}
 return r};
// spellOn: a meteor az 1. pályán is látszik, ha megkaptad
const _rsp=renderSpells;renderSpells=function(){if(freeMeteor()&&SPELLS.meteor.unlock>0){const u=SPELLS.meteor.unlock;SPELLS.meteor.unlock=0;try{_rsp.apply(this,arguments)}finally{SPELLS.meteor.unlock=u}}else _rsp.apply(this,arguments)};

/* ---- élő pálya: pillangók, madarak, izzó barlang ---- */
const BF=[];for(let i=0;i<5;i++)BF.push({x:Math.random(),y:Math.random(),p:Math.random()*6,c:['#fff3a0','#ffd0f0','#cfe8ff','#ffffff','#ffb870'][i]});
const _dr=draw;draw=function(now){_dr(now);if(screen!=='game'||!S)return;const g=cx,z=ZM.z;g.save();g.setTransform(DPR*z,0,0,DPR*z,DPR*ZM.x,DPR*(ZM.y+OY));
 // barlang izzása, amíg szörny bújik elő
 for(const r of PATHS){if(!r.caveD)continue;if(!S.enemies.some(e=>e.r===r&&e.cv&&!e.gone))continue;const p=posAt(r,r.caveD),a=.35+.25*Math.sin(now/120),gr=g.createRadialGradient(p.x*T,p.y*T,0,p.x*T,p.y*T,T*1.1);gr.addColorStop(0,`rgba(255,120,40,${a})`);gr.addColorStop(1,'rgba(255,80,20,0)');g.fillStyle=gr;g.beginPath();g.arc(p.x*T,p.y*T,T*1.1,0,7);g.fill()}
 // pillangók
 if(LV.world!=='snow'&&!LV.cursed)for(const b of BF){const t=now/1000+b.p,x=(b.x*COLS+Math.sin(t*.37)*1.6+COLS)%COLS,y=(b.y*ROWS+Math.cos(t*.29)*1.3+ROWS)%ROWS,f=Math.abs(Math.sin(t*14))*T*.06+T*.015;g.fillStyle=b.c;g.globalAlpha=.85;g.beginPath();g.ellipse(x*T-f*.7,y*T,f,T*.035,0,0,7);g.ellipse(x*T+f*.7,y*T,f,T*.035,0,0,7);g.fill();g.globalAlpha=1}
 // madarak
 if(S.birds)for(const b of S.birds){const w=Math.sin(b.t*22+b.ph)*T*.06,x=b.x*T,y=b.y*T;g.strokeStyle='rgba(40,30,25,'+Math.max(0,1-b.t/2.5)+')';g.lineWidth=Math.max(1.2,T*.025);g.beginPath();g.moveTo(x-T*.1,y-w);g.lineTo(x,y);g.lineTo(x+T*.1,y-w);g.stroke()}
 g.restore()};

/* ---- győzelem: tűzijáték és egyenként beugró csillagok ---- */
const _se=showEnd;showEnd=function(){_se.apply(this,arguments);if(!S||!S.win)return;const c=LV.castle,cx0=c.x+c.w/2,cy0=Math.max(1,c.y-2.5);
 for(let i=0;i<6;i++)setTimeout(()=>{if(!S||!S.over)return;const x=cx0+(Math.random()-.5)*4,y=cy0-Math.random()*3,col=['#ffd65a','#ff6a6a','#7fd8ff','#b48aff','#9dff7a'][i%5];puff(x,y,col,26,3.2,.07,1,.6);puff(x,y,'#fff3c4',8,1.6,.05,.6,.3);sfx(i%2?'boom':'pop')},250+i*320);
 const st=document.querySelectorAll('#ovs svg');st.forEach((s,i)=>{s.classList.remove('spop');void s.offsetWidth;s.style.animationDelay=(.35+i*.35)+'s';s.classList.add('spop');if(i<S.stars)setTimeout(()=>sfx('coin'),350+i*350)})};
})();
