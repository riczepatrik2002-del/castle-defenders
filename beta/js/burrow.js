// Kobold bányász beásása: ásós animáció (be és ki, visszafelé) + mozgó föld alatti kupac. e.under 1.6-ról fogy 0-ig.
(function(){
const ld=s=>{const i=new Image();i.onload=()=>{i.ok=1};i.src=s;return i};
const DIG=ld('assets/enemies/kdig_w.webp?b=1797072440'),MND=ld('assets/enemies/kmound_w.webp?b=1797072440');
const DF=[161,140,136],MF=[145,60,56],T=1.6,IN=.5,OUT=.4;
window.BURROW_DRAW=function(g,e,X,Y0,r){if(!DIG.ok||!MND.ok)return false;const u=e.under,el=T-u;g.save();
 if(e.dir<0||(e.vx!==undefined&&e.vx<0)){g.translate(X,0);g.scale(-1,1);g.translate(-X,0)}
 if(el<IN||u<OUT){const f=el<IN?Math.min(5,Math.floor(el/IN*6)):Math.min(5,Math.floor(u/OUT*6));
  const h=r*2.6,w=h*DF[0]/DF[1];g.drawImage(DIG,f*DF[0],0,DF[0],DF[1],X-w/2,Y0+r*.55-h*(DF[2]/DF[1]),w,h)}
 else{const f=Math.floor(performance.now()/110)%6,w=r*2.5,h=w*MF[1]/MF[0];g.drawImage(MND,f*MF[0],0,MF[0],MF[1],X-w/2,Y0+r*.55-h*(MF[2]/MF[1]),w,h)}
 g.restore();return true};
})();
