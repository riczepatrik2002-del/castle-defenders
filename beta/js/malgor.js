// Várvédők – III. fejezet: Malgor, a második (irányítható) hős
// A 76–89. pályán (CUR 75–88), ha a játékos megbízott benne (SAVE.malgor==='yes'). A 90. pályán a finálé saját Malgor-jelenete fut helyette.
// Irányítás: a varázslatsáv Malgor-gombja (a hős után), majd koppintás a pályára → odasétál.
// Távolsági varázsló: 2,6 mező hatótáv, 1,1 mp-enként vörös rúnavillám (földi és repülő célpontra is), sebzése a hős szintjével nő.
// 10 mp-enként rúnarobbanás a legsűrűbb csoportra (1,3 mező, 6× sebzés + 0,8 mp kábítás). Hátulról varázsol, ezért nem lehet megölni.
(function(){
window.MALGOR_ON=()=>typeof CUR!=='undefined'&&typeof LV!=='undefined'&&LV&&LV.ch3&&CUR>=75&&CUR<=88&&SAVE.malgor==='yes'&&!(window.isEndless&&isEndless());
SPELLS.malgor={unlock:-1,cd:1,col:'#c0302a'}; // unlock:-1 → nincs „Új varázslat” kártya (saját bemutatója van); a megjelenést a MALGOR_ON dönti el
const R=2.6,RATE=1.1,AB=10,SPD=1.6;
const TX={hu:['Malgor','Malgor csatlakozik!','Malgor mostantól melletted harcol. Koppints a portréjára a varázslatok között, majd a pályára, és odasétál. Vörös rúnavillámokkal lő, és időnként rúnarobbanást idéz a szörnyek közé.','Rúnarobbanás!'],
 en:['Malgor','Malgor joins you!','Malgor now fights at your side. Tap his portrait among the spells, then the map, and he walks there. He shoots red rune bolts and now and then calls a rune blast among the monsters.','Rune blast!'],
 de:['Malgor','Malgor schließt sich dir an!','Malgor kämpft jetzt an deiner Seite. Tippe auf sein Porträt bei den Zaubern und dann auf die Karte – er geht dorthin. Er schießt rote Runenblitze und ruft ab und zu eine Runenexplosion zwischen die Monster.','Runenexplosion!'],
 es:['Malgor','¡Malgor se une a ti!','Malgor lucha ahora a tu lado. Toca su retrato entre los hechizos y luego el mapa, y caminará hasta allí. Lanza rayos rúnicos rojos y de vez en cuando invoca una explosión rúnica entre los monstruos.','¡Explosión rúnica!'],
 fr:['Malgor','Malgor te rejoint !','Malgor combat désormais à tes côtés. Touche son portrait parmi les sorts, puis la carte : il s’y rend. Il lance des éclairs runiques rouges et provoque parfois une explosion runique parmi les monstres.','Explosion runique !'],
 it:['Malgor','Malgor si unisce a te!','Malgor ora combatte al tuo fianco. Tocca il suo ritratto tra gli incantesimi e poi la mappa, e lui ci andrà. Scaglia fulmini runici rossi e ogni tanto evoca un’esplosione runica tra i mostri.','Esplosione runica!'],
 pt:['Malgor','Malgor se junta a você!','Malgor agora luta ao seu lado. Toque no retrato dele entre os feitiços e depois no mapa, e ele vai até lá. Ele dispara raios rúnicos vermelhos e de vez em quando invoca uma explosão rúnica entre os monstros.','Explosão rúnica!'],
 nl:['Malgor','Malgor sluit zich aan!','Malgor vecht nu aan je zijde. Tik op zijn portret bij de spreuken en dan op de kaart, en hij loopt erheen. Hij schiet rode runenbliksems en roept af en toe een runenexplosie op tussen de monsters.','Runenexplosie!'],
 pl:['Malgor','Malgor dołącza!','Malgor walczy teraz u twego boku. Dotknij jego portretu wśród czarów, a potem mapy, a pójdzie tam. Strzela czerwonymi piorunami run i co jakiś czas wywołuje wybuch run wśród potworów.','Wybuch run!'],
 tr:['Malgor','Malgor sana katılıyor!','Malgor artık senin yanında savaşıyor. Büyüler arasındaki portresine, sonra haritaya dokun; oraya yürür. Kızıl rün şimşekleri atar ve arada bir canavarların arasına rün patlaması çağırır.','Rün patlaması!'],
 ru:['Малгор','Малгор присоединяется!','Теперь Малгор сражается рядом с тобой. Нажми его портрет среди заклинаний, затем на карту — он пойдёт туда. Он мечет красные рунные молнии и время от времени вызывает рунный взрыв среди монстров.','Рунный взрыв!'],
 ja:['マルゴル','マルゴルが仲間に！','マルゴルが共に戦う。呪文の並びにある彼の肖像をタップし、マップをタップするとそこへ歩く。赤いルーンの雷を放ち、ときどきモンスターの中にルーン爆発を呼び起こす。','ルーン爆発！'],
 ko:['말고르','말고르가 합류했다!','이제 말고르가 당신 곁에서 싸운다. 주문 사이의 초상화를 누른 뒤 맵을 누르면 그곳으로 걸어간다. 붉은 룬 번개를 쏘고, 가끔 몬스터들 사이에 룬 폭발을 일으킨다.','룬 폭발!'],
 zh:['马尔戈','马尔戈加入了！','马尔戈现在与你并肩作战。点击法术栏中他的头像，再点击地图，他就会走过去。他发射红色符文闪电，不时在怪物之间召唤符文爆炸。','符文爆炸！']};
const tx=()=>TX[lang]||TX.en;
for(const lg in I18N){const o=I18N[lg],t=TX[lg]||TX.en;if(!o)continue;o.spn=o.spn||{};o.spd=o.spd||{};o.spn.malgor=t[0];o.spd.malgor=t[2]}
const MB=new Image();MB.src='assets/fx/malgorbolt.webp?b=1797541518';const RB=new Image();RB.src='assets/fx/runeblast.webp?b=1797541518';const ok=i=>i.complete&&i.naturalWidth>0;
const dmg=()=>HERO.d*(typeof heroMul==='function'?heroMul(S.hero||{lvl:1}):1)*(M.heroDmg?M.heroDmg():1)*2.2;
const _sg=startGame;startGame=function(i){const r=_sg.apply(this,arguments);
 if(S){S.mg=null;S.ch=S.ch||{};S.cd=S.cd||{};S.ch.malgor=1;S.cd.malgor=0;
  if(MALGOR_ON()){const c=LV.castle,x=c.x+c.w+.3,y=c.y-.3;S.mg={x,y,tx:x,ty:y-.4,cd:1,ab:AB*.6,cast:0,_f:-1,tg:null};hsReady('malgor');
   if(!SAVE.seen['hero-malgor']){SAVE.seen['hero-malgor']=1;persist();const t=tx();setTimeout(()=>showCard({icon:'<img src="assets/units/malgor.png?b=1797541518" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">',col:'#c0302a',kicker:t[0],title:t[1],text:t[2]}),500)}}}
 renderSpells();return r};
const _ca=castAt;castAt=function(x,y){if(S.aim!=='malgor')return _ca.apply(this,arguments);S.aim=null;const m=S.mg;
 if(m){m.tx=x;m.ty=y;S.fx.push({ring:1,col:'#ff6a4a',x,y,r:.35,t:0,life:.4})}renderPanel()};
const can=e=>!e.gone&&!(e.under>0)&&!(ED[e.k].stealth&&!e.seen);
const _u=update;update=function(dt){_u(dt);const m=S&&S.mg;if(!m||S.over)return;
 m.cast=Math.max(0,m.cast-dt);
 const dx=m.tx-m.x,dy=m.ty-m.y,d=Math.hypot(dx,dy);if(d>.03){const st=Math.min(d,SPD*dt);m.x+=dx/d*st;m.y+=dy/d*st;if(Math.abs(dx)>.01)m._f=dx<0?-1:1;m.mv=1}else m.mv=0;
 if(!S.running&&!S.enemies.length)return;
 m.cd-=dt;if(m.cd<=0){let best=null,bd=R;for(const e of S.enemies){if(!can(e))continue;const q=Math.hypot(e.x-m.x,e.y-m.y);if(q<=bd&&(!best||e.d>best.d)){best=e}}
  if(best){m.cd=RATE;m.cast=.45;m._f=best.x<m.x?-1:1;hit(best,dmg(),'magic');sfx('lightning');
   if(ok(MB))S.fx.push({mgbolt:1,txt:'',x0:m.x,y0:m.y-.9,x1:best.x,y1:best.y-.3,t:0,life:.35});else S.fx.push({bolt:[{x:m.x,y:m.y-.9},{x:best.x,y:best.y-.3}],col:'#ff4a3a',t:0,life:.3})}else m.cd=.2}
 m.ab-=dt;if(m.ab<=0){let best=null,bn=0;for(const e of S.enemies){if(!can(e)||Math.hypot(e.x-m.x,e.y-m.y)>R+.6)continue;const n=S.enemies.filter(o=>can(o)&&Math.hypot(o.x-e.x,o.y-e.y)<=1.3).length;if(n>bn){bn=n;best=e}}
  if(best){m.ab=AB;m.cast=.7;const X=best.x,Y=best.y;for(const e of S.enemies)if(can(e)&&Math.hypot(e.x-X,e.y-Y)<=1.3){hit(e,dmg()*6,'magic');if(!e.gone)e.stun=Math.max(e.stun||0,.8)}
   if(ok(RB))S.fx.push({mgrune:1,txt:'',x:X,y:Y,t:0,life:.85});else S.fx.push({ring:1,col:'#ff3a2a',x:X,y:Y,r:1.3,t:0,life:.5});for(let i=0;i<(ok(RB)?8:18);i++)puff(X,Y,i%2?'#ff3a2a':'#2a0008',1,2.2,.08,.6,-.3);S.fx.push({x:X,y:Y-.7,txt:tx()[3],col:'#ff9a7a',t:0,life:1.2});shake(.3,.2);sfx('boom')}
  else m.ab=.5}};
// rajz: Malgor alakja (a tornyok és szörnyek fölött), a villámok és a kijelölés
const _dw=drawWeather;drawWeather=function(now){_dw.apply(this,arguments);const m=S&&S.mg;if(!m)return;const g=cx;
 for(const f of S.fx)if(f.mgbolt&&ok(MB)){const k=Math.min(5,Math.floor(f.t/f.life*6)),cw=MB.naturalWidth/6,ch=MB.naturalHeight,X0=f.x0*T,Y0=f.y0*T,dx=f.x1*T-X0,dy=f.y1*T-Y0,L=Math.hypot(dx,dy),sx=L/(cw*.86),sy=Math.min(sx,T*.8/ch*1.6);
  g.save();g.translate(X0,Y0);g.rotate(Math.atan2(dy,dx));g.drawImage(MB,k*cw,0,cw,ch,-cw*.07*sx,-ch*.51*sy,cw*sx,ch*sy);g.restore()}
 for(const f of S.fx)if(f.mgrune&&ok(RB)){const k=Math.min(7,Math.floor(f.t/f.life*8)),cw=RB.naturalWidth/8,ch=RB.naturalHeight,w=T*3.4,h=w*ch/cw;g.drawImage(RB,k*cw,0,cw,ch,f.x*T-w/2,f.y*T-h*.72,w,h)}
 const X=m.x*T,Y=m.y*T;g.fillStyle='#0005';ell(g,X,Y+T*.02,T*.24,T*.08);
 if(S.aim==='malgor'){g.save();g.strokeStyle='#ff8a6a';g.lineWidth=2.5;g.setLineDash([5,4]);g.lineDashOffset=-now/40;g.beginPath();g.ellipse(X,Y,T*.45,T*.28,0,0,7);g.stroke();g.restore()}
 if(hsReady('malgor')){const fr=m.cast>0?(m.cast>.5?8:m.cast>.25?9:7):m.mv?1+Math.floor(now/140)%4:(Math.floor(now/700)%2?0:5);drawHS(g,'malgor',X,Y,T*1.05,m._f||1,fr,0)}
 else{g.fillStyle='#5a0a14';g.beginPath();g.arc(X,Y-T*.35,T*.2,0,7);g.fill()}};
try{if(typeof _packs!=='undefined')for(const k in _packs)delete _packs[k];applyLang()}catch(e){}
})();
