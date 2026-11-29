// Várvédők – felhőmentés a Claude-fiókhoz kötve (db képesség, a játékos saját, privát tárhelye).
// Betöltéskor a helyi és a felhőben lévő mentés közül a több haladást tartalmazó marad meg,
// utána minden mentés pár másodperces késleltetéssel a felhőbe is kikerül.
let cloudRef=null,cloudBusy=false,cloudDirty=false,cloudTimer=0,cloudState='wait',cloudForce=false;
function cloudQueue(){cloudDirty=true;if(!cloudRef)return;clearTimeout(cloudTimer);cloudTimer=setTimeout(cloudFlush,2500)}
async function cloudFlush(){if(!cloudRef||cloudBusy||!cloudDirty)return;cloudBusy=true;cloudDirty=false;
 try{await cloudRef.set({save:clone(SAVE),score:progressScore(SAVE),at:Date.now()});setCloud('on')}
 catch(e){if(e&&e.code==='unavailable'){cloudDirty=true;setTimeout(cloudFlush,4000+Math.random()*2000)}else setCloud('off')}
 cloudBusy=false;if(cloudDirty)cloudQueue()}
function setCloud(s){cloudState=s;if(typeof renderSettings==='function'&&typeof screen!=='undefined'&&screen==='settings')renderSettings()}
(async()=>{
 const giveUp=setTimeout(()=>{if(!cloudRef)setCloud('off')},12000);
 try{
  if(!window.claude||typeof window.claude.use!=='function'){setCloud('off');return}
  const [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
  if(!db||!user){setCloud('off');return}
  const id=await user.id();if(!id){setCloud('off');return}
  const ref=db.doc('data/users/'+id+'/save');
  const snap=await ref.get();
  const remote=snap.exists?normalizeSave(clone((snap.data()||{}).save||null)):null;
  cloudRef=ref;clearTimeout(giveUp);
  if(remote&&progressScore(remote)>progressScore(SAVE)){
   // a felhőben több haladás van: azt töltjük be
   SAVE=remote;try{localStorage.setItem(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}
   if(typeof cloudRestored==='function')cloudRestored()}
  if(!remote||progressScore(SAVE)>progressScore(remote))cloudQueue();
  setCloud('on');
 }catch(e){clearTimeout(giveUp);setCloud('off')}
})();
