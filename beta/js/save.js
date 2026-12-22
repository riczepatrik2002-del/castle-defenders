// Várvédők – mentés: beállítások és haladás.
// 1) a böngésző tárhelyén (azonnal), 2) biztonsági másolat, 3) felhőben, a Claude-fiókhoz kötve (cloud.js),
// 4) mentési kód, amit kézzel ki lehet másolni és máshol betölteni.
const SAVE_KEY=(function(){try{var q=location.search;if(/[?&]uj=reset\b/.test(q)){localStorage.removeItem('vv-save-new');localStorage.removeItem('vv-save-new-bak');history.replaceState(null,'',location.pathname+'?uj')}if(/[?&]uj\b/.test(q))sessionStorage.setItem('vv-new','1');return sessionStorage.getItem('vv-new')?'vv-save-new':'vv-save-beta'}catch(e){return 'vv-save-beta'}})();try{if(SAVE_KEY==='vv-save-beta'&&!localStorage.getItem(SAVE_KEY)&&localStorage.getItem('vv-save'))localStorage.setItem(SAVE_KEY,localStorage.getItem('vv-save'))}catch(e){}try{const q=location.search,K='vv-save-beta-orig';if(/[?&]unlock\b/.test(q)){if(!localStorage.getItem(K))localStorage.setItem(K,localStorage.getItem(SAVE_KEY)||'null');const m=q.match(/[?&]unlock=(\d+)/);window.__BETA_UNLOCK=m?+m[1]:99}else if(/[?&]restore\b/.test(q)&&localStorage.getItem(K)!==null){const o=localStorage.getItem(K);if(o&&o!=='null')localStorage.setItem(SAVE_KEY,o);else localStorage.removeItem(SAVE_KEY);localStorage.removeItem(SAVE_KEY+'-bak');localStorage.removeItem(K)}}catch(e){}addEventListener('load',()=>{if(!window.__BETA_UNLOCK)return;try{const N=window.__BETA_UNLOCK;if(N<99){for(const [i,l] of LEVELS.entries())if(i>=N*30&&l.id!=='endless'&&SAVE.levels)delete SAVE.levels[l.id];if(N<3){delete SAVE.malgor;for(let c=13;c<=25;c++)delete SAVE.seen['cx'+c];delete SAVE.seen['tower-shadow'];delete SAVE.seen['tower-light']}}for(const [i,l] of LEVELS.entries()){if(l.id==='endless'||i>=N*30)continue;const s=levelSave(l.id);s.cleared=true;s.stars=3;s.rank=3;s.best=Math.max(s.best||0,(l.waves&&l.waves.length)||0)}SAVE.seen.qs=1;if(N>=3){if(typeof BOOK_TYPES!=='undefined')for(const k of BOOK_TYPES)SAVE.seen[k]=1;for(let c=1;c<=25;c++)SAVE.seen['cx'+c]=1;if(!SAVE.malgor)SAVE.malgor='yes'}persist();history.replaceState(null,'',location.pathname);typeof renderMenu==='function'&&renderMenu();typeof mtoast==='function'&&mtoast(N<99?'BETA: az első '+N+' fejezet feloldva (nehéz) ✅':'BETA: minden pálya és képregény feloldva (nehéz) ✅')}catch(e){console.error(e)}})
const SAVE_DEFAULT={v:1,lang:'',settings:{sfx:80,music:60,vib:true,speed:1,diff:'normal',auto:true,autoT:15},levels:{},seen:{},skills:{},gems:0,shop:{},heroXp:0,glory:0,econ2:1,econ3:1,econ4:1,forge2:1,hero20:1,glv2:1}; // a jelölők nélkül az új mentést régi mentésként váltaná át a következő indulás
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
 if(typeof d.heroXp!=='number'){let x=0;LEVELS.forEach((l,i)=>{const ls=d.levels[l.id];if(ls&&ls.cleared){x+=heroXpFor(i,true,'normal',false);ls.xpd={normal:1}}});d.heroXp=x;d.econ2=1}
 // 2026-12 gazdaság-átállás (30 pálya): a hős rangja megmarad az új XP-táblán; ha a drágább képességfán
 // több csillag van elköltve, mint amennyi van, a képességfa visszaáll (a csillagok újra elkölthetők)
 if(!d.econ2){const OLD=[0,80,200,380,620,920,1280,1700,2200,2800],x=d.heroXp||0;let r=0;for(let i=0;i<OLD.length;i++)if(x>=OLD[i])r=i;
  const f=OLD[r+1]?(x-OLD[r])/(OLD[r+1]-OLD[r]):0;d.heroXp=Math.round(HXP[r]+(HXP[r+1]?f*(HXP[r+1]-HXP[r]):0));
  const tot=Object.values(d.levels).reduce((a,l)=>a+((l&&l.stars)||0),0),sp=SKILLS.reduce((a,s)=>a+Math.min(d.skills[s.id]||0,s.max)*s.cost,0);
  if(sp>tot)d.skills={};d.econ2=1}
 if(!d.hero20){const x=d.heroXp||0;let r=0;for(let i=0;i<HXP.length;i++)if(x>=HXP[i])r=i;d.heroXp=Math.max(x,HLV[2*r]);d.hero20=1}
 if(!d.econ4){const X=[['u1','u2'],['u3','u4'],['u6','u5'],['u7','u8']];for(const [a,b] of X)if(d.skills[a]&&d.skills[b])d.skills[b]=0;
  const tot=Object.values(d.levels).reduce((a,l)=>a+((l&&l.stars)||0),0),sp=SKILLS.reduce((a,s)=>a+Math.min(d.skills[s.id]||0,s.max)*s.cost,0);
  if(sp>0&&!d.skills.r0&&sp<tot)d.skills.r0=1;d.econ4=1}
 if(!d.econ3){const tot=Object.values(d.levels).reduce((a,l)=>a+((l&&l.stars)||0),0);let sp=0;for(const s of SKILLS){if((d.skills[s.id]||0)>s.max)d.skills[s.id]=s.max;sp+=(d.skills[s.id]||0)*s.cost}if(sp>tot)d.skills={};d.econ3=1}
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
