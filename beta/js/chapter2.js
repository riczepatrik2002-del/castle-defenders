// Várvédők – II. fejezet (IDEIGLENES): A Szétszórt Rúnák – Mocsárvidék, Kristálybarlangok, Tűzhegyek (31–60. pálya).
// A végleges képek, szörnyek és pályák elkészültéig az I. fejezet pályaelrendezéseit és szörnyeit használja, erősebb hullámokkal.
(function(){
window.CH2_ON=true;
const BI=['swamp','crystal','volcano'];
// biomnevek a világtérkép szövegéből (Mocsárvidék · Tűzhegyek · Kristálybarlangok) – sorrend: mocsár, kristály, tűz
const BN={hu:['Mocsárvidék','Kristálybarlangok','Tűzhegyek'],en:['Swamplands','Crystal Caves','Fire Mountains'],de:['Sumpfland','Kristallhöhlen','Feuerberge'],es:['Pantanos','Cuevas de Cristal','Montañas de Fuego'],
 fr:['Marais','Grottes de Cristal','Monts de Feu'],it:['Paludi','Grotte di Cristallo','Monti di Fuoco'],pt:['Pântanos','Cavernas de Cristal','Montanhas de Fogo'],nl:['Moerasland','Kristalgrotten','Vuurbergen'],
 pl:['Mokradła','Kryształowe Jaskinie','Ogniste Góry'],tr:['Bataklık','Kristal Mağaralar','Ateş Dağları'],ru:['Болота','Хрустальные пещеры','Огненные горы'],ja:['沼地','水晶の洞窟','炎の山'],ko:['늪지','수정 동굴','불의 산'],zh:['沼泽','水晶洞窟','火焰山脉']};
// pályák: az I. fejezet megfelelő pályájának elrendezése, új azonosítóval és világgal, erősebb szörnyekkel
const base=LEVELS.slice(0,30);
base.forEach((src,i)=>{const b=Math.floor(i/10),n=i%10+1,lv=JSON.parse(JSON.stringify(src)),wsrc=base[20+(i%10)],cnt=Math.min(wsrc.waves.length,12+Math.floor(i/5));
 lv.id=`${BI[b]}-${n}`;lv.world=BI[b];lv.waves=JSON.parse(JSON.stringify(wsrc.waves.slice(0,cnt)));if(n===10)lv.waves[lv.waves.length-1]=JSON.parse(JSON.stringify(wsrc.waves.at(-1)));
 lv.hp=+((wsrc.hp||1.5)*(1.2+b*.15)).toFixed(2);lv.gold=Math.round(Math.max(src.gold||200,wsrc.gold||200)*1.1);lv.ch2=1;
 LEVELS.push(lv)});
// nevek minden nyelven: „Mocsárvidék 3” stb.
for(const lg in I18N){const o=I18N[lg],t=BN[lg]||BN.en;if(!o)continue;o.lv=o.lv||{};BI.forEach((w,b)=>{for(let n=1;n<=10;n++)o.lv[`${w}-${n}`]=`${t[b]} ${n}`})}
// megjelenés: ideiglenes talaj (átszínezett), a díszek, a vár és a barlang az I. fejezet megfelelő biomjáéi
GROUND.swamp=['swamp'];GROUND.crystal=['crystal'];GROUND.volcano=['volcano'];
for(const k of BI){const im=new Image();im.onload=()=>{im.ok=1;if(typeof LV!=='undefined'&&LV&&LV.ch2&&cv.width)bg=drawBg()};im.src=`assets/ground/${k}.jpg?b=1796745980`;SCN[k]=im}
// saját díszek, vár és barlang biomonként
const DEC={swamp:{t:['swamp_tree','swamp_tree','swamp_reed','swamp_mush'],r:['swamp_pond','swamp_mush'],x:['swamp_reed','swamp_mush','swamp_pond']},
 crystal:{t:['crystal_cluster','crystal_stalag','crystal_shroom'],r:['crystal_cart','crystal_stalag'],x:['crystal_shroom','crystal_cluster','crystal_stalag']},
 volcano:{t:['volcano_tree','volcano_spikes','volcano_tree'],r:['volcano_rock','volcano_pool'],x:['volcano_spikes','volcano_rock','volcano_pool']}};
const redraw=()=>{if(typeof LV!=='undefined'&&LV&&LV.ch2&&cv.width)bg=drawBg()};
for(const w of BI){DECOR[w]=DEC[w];for(const n of new Set([...DEC[w].t,...DEC[w].r,...DEC[w].x])){const im=new Image();im.onload=()=>{im.ok=1;redraw()};im.src=`assets/decor/${n}.png?b=1796745980`;DSPR[n]=im}
 for(const t of['castle','cave']){const im=new Image();im.onload=()=>{im.ok=1;redraw()};im.src=`assets/scene/${t}_${w}.png?b=1796745980`;SCN[t+'_'+w]=im}
 const s={swamp:'forest',crystal:'snow',volcano:'desert'}[w];if(typeof MTRK!=='undefined'&&MTRK[s]!==undefined&&MTRK[w]===undefined)MTRK[w]=MTRK[s]}
THEMES.swamp={...THEMES.forest,flowers:['#f6e27e','#c9a2e8'],g1:'#3f5a2c',g2:'#465f31',tuft:'#2f4a22',road:'#8a7650',lite:'#a8936a'};
THEMES.crystal={...THEMES.snow,g1:'#3a4a5c',g2:'#425466',tuft:'#2f3c4c',road:'#8a8278',lite:'#a89e90',flowers:['#7fe8ff','#c9b8ff']};
THEMES.volcano={...THEMES.desert,g1:'#3a2c28',g2:'#42322c',tuft:'#2e221e',road:'#8a7058',lite:'#a88a6c',flowers:['#ff8a3a','#ffcf5a']};
// pályatérkép: ideiglenesen az I. fejezet térképe, átszínezve
window.CH_MAPIMG=['assets/ui/worldmap.jpg?b=1796745980','assets/ui/worldmap2.jpg?b=1796745980'];
window.CH2_H=3048;window.CH2_NODES=[{x: 461, y: 2986}, {x: 428, y: 2859}, {x: 458, y: 2731}, {x: 404, y: 2611}, {x: 485, y: 2537}, {x: 600, y: 2473}, {x: 716, y: 2407}, {x: 599, y: 2354}, {x: 470, y: 2328}, {x: 345, y: 2292}, {x: 299, y: 2200}, {x: 452, y: 2117}, {x: 603, y: 2031}, {x: 606, y: 1956}, {x: 442, y: 1897}, {x: 296, y: 1809}, {x: 338, y: 1738}, {x: 490, y: 1665}, {x: 551, y: 1523}, {x: 454, y: 1380}, {x: 476, y: 1148}, {x: 673, y: 1027}, {x: 579, y: 948}, {x: 359, y: 876}, {x: 362, y: 773}, {x: 547, y: 692}, {x: 339, y: 587}, {x: 389, y: 462}, {x: 603, y: 373}, {x: 747, y: 197}];
// a térkép mindig annak a fejezetnek a pályáit mutatja, amelyikben utoljára játszottál
const _sg=startGame;startGame=function(i){if(LEVELS[i]&&LEVELS[i].id!=='endless')window.MAP_CH=i>=30?1:0;return _sg.apply(this,arguments)};
// a nyelvi csomag frissítése (a pályanevek miatt)
try{if(typeof _packs!=='undefined')for(const k in _packs)delete _packs[k];applyLang()}catch(e){}
})();
