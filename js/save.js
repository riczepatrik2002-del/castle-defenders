// Várvédők – mentés: beállítások és haladás.
// 1) a böngésző tárhelyén (azonnal), 2) biztonsági másolat, 3) felhőben, a Claude-fiókhoz kötve (cloud.js),
// 4) mentési kód, amit kézzel ki lehet másolni és máshol betölteni.
const SAVE_KEY='vv-save';
const SAVE_DEFAULT={v:1,lang:'',settings:{sfx:80,music:60,vib:true,speed:1,diff:'normal',auto:true,autoT:15},levels:{},seen:{},skills:{},gems:0,shop:{},heroXp:0};
const clone=o=>JSON.parse(JSON.stringify(o));

// Hiányzó mezők pótlása (régebbi vagy kívülről jött mentésnél)
function normalizeSave(d){
 if(!d||typeof d!=='object'||d.v!==1)return null;
 d.settings={...SAVE_DEFAULT.settings,...(d.settings&&typeof d.settings==='object'?d.settings:{})};
 for(const k of['levels','seen','skills','shop'])if(!d[k]||typeof d[k]!=='object')d[k]={};
 d.gems=Math.max(0,+d.gems||0);
 // régi kovácsműhely átváltása: torony-mesterség → a torony 1. tulajdonsága; kincstár és varázskönyvek ára vissza
 if(!d.forge2){const sh=d.shop,old={treasury:[50,90,150],sp_meteor:[40,80,120],sp_freeze:[40,80,120],sp_boost:[40,80,120]};
  for(const k of['archer','cannon','mage','lightning','barracks','ballista']){const n=sh['m_'+k]||0;delete sh['m_'+k];if(n&&k!=='barracks')sh[`f_${k}_0`]=Math.max(sh[`f_${k}_0`]||0,n);else if(n)d.gems+=[25,45,90].slice(0,n).reduce((a,b)=>a+b,0)}
  for(const id in old){const n=sh[id]||0;d.gems+=old[id].slice(0,n).reduce((a,b)=>a+b,0);delete sh[id]}
  for(const id of['s2','s4'])delete d.skills[id];d.forge2=1}if(typeof d.lang!=='string')d.lang='';
 // hős-XP bevezetése: a már teljesített pályákért járó XP jóváírása
 if(typeof d.heroXp!=='number'){let x=0;LEVELS.forEach((l,i)=>{const ls=d.levels[l.id];if(ls&&ls.cleared){x+=heroXpFor(i,true,'normal',false);ls.xpd={normal:1}}});d.heroXp=x}
 return d}
function loadSave(){
 let d=null;
 try{d=normalizeSave(JSON.parse(localStorage.getItem(SAVE_KEY)||'null'))}catch(e){}
 // sérült mentés esetén a biztonsági másolatból állunk vissza
 if(!d){try{d=normalizeSave(JSON.parse(localStorage.getItem(SAVE_KEY+'-bak')||'null'))}catch(e){}}
 if(!d){
  d=clone(SAVE_DEFAULT);
  // korábbi verzió adatainak átvétele
  try{
   const l=localStorage.getItem('vv-lang');if(l)d.lang=l;
   const b=+localStorage.getItem('vv-best')||0;if(b)d.levels['forest-1']={best:b,cleared:b>=15,stars:0};
  }catch(e){}
 }
 return d;
}
let SAVE=loadSave();

// Mennyi haladás van egy mentésben – ebből dől el, melyik mentés az „értékesebb”
function progressScore(d){if(!d)return -1;let s=0;
 for(const l of Object.values(d.levels||{}))s+=(l.cleared?1000:0)+(l.stars||0)*100+(l.rank||0)*10+(l.best||0);
 for(const n of Object.values(d.shop||{}))s+=n*50;for(const n of Object.values(d.skills||{}))s+=n*20;
 return s+(d.gems||0)}

let lastBak=0;
function persist(){try{const j=JSON.stringify(SAVE);localStorage.setItem(SAVE_KEY,j);
 // biztonsági másolat legfeljebb percenként
 const now=Date.now();if(now-lastBak>60000){localStorage.setItem(SAVE_KEY+'-bak',j);lastBak=now}}catch(e){}
 if(typeof cloudQueue==='function')cloudQueue()}
function levelSave(id){return SAVE.levels[id]||(SAVE.levels[id]={best:0,cleared:false,stars:0,rank:0})}
function wipeSave(){const lang=SAVE.lang;SAVE=clone(SAVE_DEFAULT);SAVE.lang=lang;cloudForce=true;persist()}

// Mentési kód: "VV1:" + base64(JSON)
function exportCode(){return 'VV1:'+btoa(unescape(encodeURIComponent(JSON.stringify(SAVE))))}
function importCode(code){try{code=String(code).trim();if(!code.startsWith('VV1:'))return null;
 return normalizeSave(JSON.parse(decodeURIComponent(escape(atob(code.slice(4).replace(/\s+/g,'')))))) }catch(e){return null}}
