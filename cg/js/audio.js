// Várvédők – hangeffektek és zene. Nincs hangfájl: mindent a böngésző hangmotorja (WebAudio) állít elő.
// A hang csak az első koppintás után indulhat (a telefonok így engedik).
let AC=null,SFXG=null,MUSG=null,NOISE=null;
function audioInit(){if(AC)return;try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;AC=new A();
 const master=AC.createGain();master.connect(AC.destination);SFXG=AC.createGain();MUSG=AC.createGain();SFXG.connect(master);MUSG.connect(master);
 NOISE=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 applyVolumes()}catch(e){AC=null}}
function applyVolumes(){if(!AC)return;SFXG.gain.value=(SAVE.settings.sfx/100)**1.5*.9;MUSG.gain.value=(SAVE.settings.music/100)**1.5*.7}
// iPhone: a hangot csak egy valódi koppintás (felengedés vagy kattintás) indíthatja el, a lenyomás nem elég.
// Ezért több eseményre is figyelünk, és az első alkalommal egy néma hangot is lejátszunk a hangmotor feloldásához.
// A 'playback' hangmenet miatt a némító kapcsoló sem némítja el a játékot (mint egy videónál).
let audioUnlocked=false;
function unlockAudio(){try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch(e){}
 audioInit();if(!AC)return;
 if(AC.state!=='running')AC.resume().then(()=>{musicUpdate();if(typeof renderSettings==='function'&&screen==='settings')renderSettings()}).catch(()=>{});
 if(!audioUnlocked){try{const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0);audioUnlocked=true}catch(e){}}
 if(!navigator.audioSession)silentLoop();
 musicUpdate()}
for(const ev of['touchend','pointerup','click','keydown'])document.addEventListener(ev,unlockAudio,{capture:true});
// Régebbi iOS-en a némító kapcsoló a hangmotort is némítja; egy néma, ismétlődő hangelem ezt feloldja.
let silentEl=null;
function silentLoop(){if(silentEl)return;try{const n=2205,buf=new ArrayBuffer(44+n*2),v=new DataView(buf),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,22050,true);v.setUint32(28,44100,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 silentEl=new Audio(URL.createObjectURL(new Blob([buf],{type:'audio/wav'})));silentEl.loop=true;silentEl.setAttribute('playsinline','');const p=silentEl.play();if(p&&p.catch)p.catch(()=>{silentEl=null})}catch(e){silentEl=null}}
const audioState=()=>!AC?'none':AC.state;
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden){AC.suspend();if(silentEl)silentEl.pause()}else{AC.resume().catch(()=>{});if(silentEl)silentEl.play().catch(()=>{})}});

function tone(f,dur,o={}){const{type='square',vol=.2,slide=0,at=0,attack=.005,dest=SFXG}=o,t=AC.currentTime+Math.max(0,at),os=AC.createOscillator(),g=AC.createGain();
 os.type=type;os.frequency.setValueAtTime(f,t);if(slide)os.frequency.exponentialRampToValueAtTime(Math.max(20,f*slide),t+dur);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
 os.connect(g);g.connect(dest);os.start(t);os.stop(t+dur+.03)}
function noise(dur,o={}){const{vol=.3,freq=2000,q=1,type='lowpass',at=0,slide=0,dest=SFXG}=o,t=AC.currentTime+Math.max(0,at),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
 s.buffer=NOISE;f.type=type;f.frequency.setValueAtTime(freq,t);if(slide)f.frequency.exponentialRampToValueAtTime(Math.max(40,freq*slide),t+dur);f.Q.value=q;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f);f.connect(g);g.connect(dest);s.start(t,Math.random()*.4);s.stop(t+dur+.03)}

const SFX={
 clash:()=>{noise(.06,{vol:.12,freq:4200,type:'bandpass',q:4,slide:.7});tone(1650,.07,{type:'triangle',vol:.05,slide:.8})},
 archer:()=>noise(.07,{vol:.14,freq:3200,type:'bandpass',q:2,slide:.5}),
 cannon:()=>{noise(.25,{vol:.32,freq:900,slide:.3});tone(110,.2,{type:'sine',vol:.25,slide:.5})},
 boom:()=>{noise(.45,{vol:.38,freq:700,slide:.2});tone(70,.35,{type:'sine',vol:.3,slide:.5})},
 mage:()=>tone(880,.18,{type:'sine',vol:.12,slide:1.6}),
 lightning:()=>{noise(.18,{vol:.24,freq:5000,type:'highpass',q:.7});tone(1400,.1,{type:'sawtooth',vol:.05,slide:.3})},
 ballista:()=>{tone(180,.12,{type:'triangle',vol:.25,slide:.6});noise(.08,{vol:.15,freq:1500})},
 hit:()=>noise(.04,{vol:.07,freq:1800,type:'bandpass',q:3}),
 thud:()=>{noise(.05,{vol:.12,freq:700,type:'bandpass',q:2});tone(140+Math.random()*40,.06,{type:'sine',vol:.1,slide:.6})},
 thunk:()=>{noise(.08,{vol:.2,freq:500,type:'bandpass',q:2});tone(95,.12,{type:'sine',vol:.18,slide:.5})},
 zap:()=>{tone(1200+Math.random()*300,.09,{type:'sine',vol:.06,slide:1.8});noise(.06,{vol:.05,freq:6000,type:'highpass'})},
 crit:()=>{tone(1900,.18,{type:'triangle',vol:.1,slide:.92});tone(2850,.12,{type:'sine',vol:.06,at:.02});noise(.12,{vol:.25,freq:1100,slide:.4})},
 bossdie:()=>{noise(1.1,{vol:.4,freq:900,slide:.12});tone(90,1,{type:'sawtooth',vol:.14,slide:.35});[392,494,587,784].forEach((f,i)=>tone(f,.5,{type:'triangle',vol:.1,at:.55+i*.13}));tone(784,.9,{type:'triangle',vol:.08,at:1.1})},
 rank:()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,{type:'triangle',vol:.1,at:i*.09}));tone(1047,.8,{type:'sine',vol:.08,at:.5});noise(.6,{vol:.06,freq:7000,type:'highpass',at:.45})},
 drum:()=>{tone(70,.25,{type:'sine',vol:.35,slide:.6});noise(.15,{vol:.15,freq:300})},
 pop:()=>tone(440+Math.random()*180,.12,{type:'triangle',vol:.12,slide:.4}),
 coin:()=>{tone(1320,.07,{vol:.04});tone(1760,.11,{vol:.04,at:.06})},
 build:()=>{noise(.07,{vol:.25,freq:600,type:'bandpass',q:4});noise(.07,{vol:.2,freq:480,type:'bandpass',q:4,at:.09})},
 up:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.15,{type:'triangle',vol:.12,at:i*.06})),
 sell:()=>[784,523].forEach((f,i)=>tone(f,.12,{type:'triangle',vol:.1,at:i*.07})),
 hurt:()=>{tone(160,.3,{type:'sawtooth',vol:.16,slide:.5});noise(.2,{vol:.2,freq:400})},
 horn:()=>{tone(220,.5,{type:'sawtooth',vol:.07,attack:.05});tone(330,.5,{type:'sawtooth',vol:.05,attack:.05,at:.05})},
 boss:()=>{[0,.18,.36,.9].forEach(a=>{tone(65,.3,{type:'sine',vol:.4,slide:.6,at:a});noise(.18,{vol:.18,freq:280,at:a})});[110,104,98].forEach((f,i)=>tone(f,.7,{type:'sawtooth',vol:.12,at:.4+i*.35,attack:.05}));tone(55,1.4,{type:'sawtooth',vol:.08,at:.4,attack:.2})},
 win:()=>{[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.25,{vol:.07,at:i*.12}));[0,.36,.6].forEach(a=>tone(80,.2,{type:'sine',vol:.3,slide:.6,at:a}));[523,659,784].forEach(f=>tone(f,1,{type:'triangle',vol:.07,at:.75,attack:.02}))},
 lose:()=>{[392,349,311,262].forEach((f,i)=>tone(f,.4,{type:'triangle',vol:.12,at:i*.22}));tone(65,1.2,{type:'sine',vol:.3,slide:.5,at:.9});noise(.8,{vol:.12,freq:400,slide:.3,at:.9})},
 click:()=>{noise(.035,{vol:.12,freq:1400,type:'bandpass',q:3});tone(620,.05,{type:'triangle',vol:.05,slide:.7})},
 meteor:()=>noise(.7,{vol:.22,freq:3000,slide:.1}),
 freeze:()=>[1568,2093,2637].forEach((f,i)=>tone(f,.4,{type:'sine',vol:.06,at:i*.05})),
 boost:()=>{tone(294,.7,{type:'sawtooth',vol:.07,attack:.08});tone(440,.7,{type:'sawtooth',vol:.05,attack:.08,at:.15})},
 lvup:()=>[659,784,988,1319].forEach((f,i)=>tone(f,.18,{vol:.06,at:i*.07})),
 swing:()=>noise(.15,{vol:.12,freq:1200,type:'bandpass',slide:2})
};
// Ugyanaz a hang ennél sűrűbben nem szólhat (2× sebességnél sem lesz hangzavar)
const SFX_GAP={thud:.05,thunk:.08,zap:.06,crit:.1,drum:.1,clash:.12,archer:.07,mage:.07,hit:.06,pop:.06,coin:.09,cannon:.1,lightning:.09,ballista:.09,boom:.09,build:.05};
const sfxLast={};
// Felvett hangeffektek (assets/sfx): ha betöltött, ezt játsszuk (enyhe hangmagasság-szórással), különben a generált hang szól
const SMP={},SMPV={archer:.55,cannon:.7,boom:.8,mage:.55,lightning:.55,ballista:.65,horn:.9,win:.85,lose:.85,boost:.8,freeze:.7,meteor:.8,swing:.45,clash:.45,click:.3},SMPN=Object.keys(SMPV);
function smpLoad(){if(!AC||smpLoad.done)return;smpLoad.done=1;for(const n of SMPN)fetch(`assets/sfx/${n}.mp3`).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>{const p=AC.decodeAudioData(b,ok,no);if(p&&p.catch)p.catch(()=>{})})).then(buf=>SMP[n]=buf).catch(()=>{})}
function smpPlay(n){const src=AC.createBufferSource(),g=AC.createGain();src.buffer=SMP[n];if(!/horn|win|lose|boost/.test(n))src.playbackRate.value=.94+Math.random()*.12;g.gain.value=SMPV[n];src.connect(g);g.connect(SFXG);src.start()}
function sfx(n){if(!AC||AC.state!=='running'||!(SAVE.settings.sfx>0))return;smpLoad();const t=AC.currentTime;if(sfxLast[n]&&t-sfxLast[n]<(SFX_GAP[n]||.03))return;sfxLast[n]=t;try{if(SMP[n])smpPlay(n);else SFX[n]()}catch(e){}}

// ---------- Zene: egyszerű, ismétlődő dallam világonként ----------
const MUSIC={
 menu:{bpm:84,root:57,scale:[0,2,3,5,7,8,10],prog:[0,5,3,4],wave:'triangle',drums:false},
 forest:{bpm:112,root:55,scale:[0,2,4,5,7,9,11],prog:[0,4,5,3],wave:'square',drums:true},
 desert:{bpm:104,root:52,scale:[0,1,4,5,7,8,10],prog:[0,1,0,6],wave:'sawtooth',drums:true},
 snow:{bpm:96,root:59,scale:[0,2,3,5,7,8,10],prog:[0,3,5,4],wave:'triangle',drums:true}
};
const mus={name:null,step:0,next:0,timer:0};
const hash=n=>((n*2654435761)>>>0)%9973;
const mf=m=>440*2**((m-69)/12);
function mtone(m,dur,o){tone(mf(m),dur,{...o,dest:MUSG})}
// Felvett zene (assets/music): vidékenként más, főellenség alatt harci zene; lágy átúsztatás. Ha egy fájl nem tölt be, a régi generált dallam szól.
const MTRK={},MLOAD={},MALIAS={};let mcur=null;
function mload(n){if(MLOAD[n]||!AC)return;MLOAD[n]=fetch(`assets/music/${n}.mp3`).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>{const p=AC.decodeAudioData(b,ok,no);if(p&&p.catch)p.catch(()=>{})})).then(buf=>{MTRK[n]=buf;musicUpdate()}).catch(()=>{MTRK[n]=null})}
function mwant(){if(typeof screen==='undefined'||!(SAVE.settings.music>0))return null;if(screen!=='game'||typeof LV==='undefined'||!LV)return'menu';
 if(LV.id==='void-10')return'finale'; // 90. pálya: kórusos finálézene végig, a főellenség alatt is
 return(typeof S!=='undefined'&&S&&!S.over&&S.enemies&&S.enemies.some(e=>!e.gone&&ED[e.k].boss))?'boss':(MALIAS[LV.world]||LV.world)}
function musicUpdate(){if(!mus.timer)mus.timer=setInterval(musicTick,250);if(!AC||AC.state!=='running')return;const want=mwant();
 if(want&&MTRK[want]===undefined){mload(want);if(want!=='menu')mload('menu')}
 const key=want&&MTRK[want]?want:null;if((mcur&&mcur.n)===key&&key){mus.name=null;return}
 if(mcur&&mcur.n!==key){const o=mcur,t=AC.currentTime;o.g.gain.cancelScheduledValues(t);o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+1.2);setTimeout(()=>{try{o.src.stop()}catch(e){}},1400);mcur=null}
 if(key){const src=AC.createBufferSource(),g=AC.createGain();src.buffer=MTRK[key];src.loop=true;g.gain.value=0;src.connect(g);g.connect(MUSG);src.start();g.gain.linearRampToValueAtTime(1,AC.currentTime+1.5);mcur={n:key,src,g};mus.name=null}
 else mus.name=want&&MTRK[want]===null?(want==='boss'?(LV&&LV.world):want):null}
function musicTick(){musicUpdate();if(!AC||AC.state!=='running'||!mus.name||!MUSIC[mus.name])return;const th=MUSIC[mus.name],spb=60/th.bpm/2;
 if(mus.next<AC.currentTime-.2)mus.next=AC.currentTime+.05;
 while(mus.next<AC.currentTime+.35){musicStep(th,mus.step,mus.next-AC.currentTime,spb);mus.step++;mus.next+=spb}}
function musicStep(th,s,at,spb){const bar=Math.floor(s/8)%th.prog.length,beat=s%8,deg=th.prog[bar];
 const note=(d,oct)=>th.root+12*oct+th.scale[((d%7)+7)%7]+12*Math.floor(d/7);
 if(beat%4===0)mtone(note(deg,-1),spb*3.6,{type:'triangle',vol:.16,at,attack:.01});
 mtone(note(deg+[0,2,4,2,0,4,2,4][beat],0),spb*.9,{type:th.wave,vol:.035,at});
 if(beat%2===0&&hash(s*7+bar)%5<3)mtone(note(deg+[0,2,4,5,7][hash(s*13+3)%5],1),spb*1.8,{type:'square',vol:.03,at,attack:.01});
 if(th.drums){if(beat===0||beat===4){tone(120,.18,{type:'sine',vol:.25,slide:.35,at,dest:MUSG})}
  if(beat===2||beat===6)noise(.12,{vol:.12,freq:1800,type:'bandpass',q:.8,at,dest:MUSG});
  noise(.03,{vol:.04,freq:7000,type:'highpass',at,dest:MUSG})}}
