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
for(const k of BI){const im=new Image();im.onload=()=>{im.ok=1;if(typeof LV!=='undefined'&&LV&&LV.ch2&&cv.width)bg=drawBg()};im.src=`assets/ground/${k}.jpg?b=1796813213`;SCN[k]=im}
// saját díszek, vár és barlang biomonként
const DEC={swamp:{t:['swamp_tree','swamp_tree','swamp_reed','swamp_mush'],r:['swamp_pond','swamp_mush'],x:['swamp_reed','swamp_mush','swamp_pond']},
 crystal:{t:['crystal_cluster','crystal_stalag','crystal_shroom'],r:['crystal_cart','crystal_stalag'],x:['crystal_shroom','crystal_cluster','crystal_stalag']},
 volcano:{t:['volcano_tree','volcano_spikes','volcano_tree'],r:['volcano_rock','volcano_pool'],x:['volcano_spikes','volcano_rock','volcano_pool']}};
const redraw=()=>{if(typeof LV!=='undefined'&&LV&&LV.ch2&&cv.width)bg=drawBg()};
for(const w of BI){DECOR[w]=DEC[w];for(const n of new Set([...DEC[w].t,...DEC[w].r,...DEC[w].x])){const im=new Image();im.onload=()=>{im.ok=1;redraw()};im.src=`assets/decor/${n}.png?b=1796813213`;DSPR[n]=im}
 for(const t of['castle','cave']){const im=new Image();im.onload=()=>{im.ok=1;redraw()};im.src=`assets/scene/${t}_${w}.png?b=1796813213`;SCN[t+'_'+w]=im}
 const s={swamp:'forest',crystal:'snow',volcano:'desert'}[w];if(typeof MTRK!=='undefined'&&MTRK[s]!==undefined&&MTRK[w]===undefined)MTRK[w]=MTRK[s]}
THEMES.swamp={...THEMES.forest,flowers:['#f6e27e','#c9a2e8'],g1:'#3f5a2c',g2:'#465f31',tuft:'#2f4a22',road:'#8a7650',lite:'#a8936a'};
THEMES.crystal={...THEMES.snow,g1:'#3a4a5c',g2:'#425466',tuft:'#2f3c4c',road:'#8a8278',lite:'#a89e90',flowers:['#7fe8ff','#c9b8ff']};
THEMES.volcano={...THEMES.desert,g1:'#3a2c28',g2:'#42322c',tuft:'#2e221e',road:'#8a7058',lite:'#a88a6c',flowers:['#ff8a3a','#ffcf5a']};
// pályatérkép: a II. fejezet saját térképe (worldmap2.jpg); az állomások az út mentén, vidékenként egyenletesen (12-09)
window.CH_MAPIMG=['assets/ui/worldmap.jpg?b=1796813213','assets/ui/worldmap2.jpg?b=1796813213'];
window.CH2_H=3048;window.CH2_NODES=[{"x":468,"y":2966},{"x":408,"y":2833},{"x":440,"y":2700},{"x":395,"y":2583},{"x":473,"y":2487},{"x":618,"y":2449},{"x":720,"y":2371},{"x":592,"y":2307},{"x":444,"y":2288},{"x":307,"y":2239},{"x":269,"y":2125},{"x":439,"y":2112},{"x":597,"y":2067},{"x":589,"y":1953},{"x":425,"y":1914},{"x":275,"y":1840},{"x":333,"y":1747},{"x":497,"y":1711},{"x":450,"y":1597},{"x":436,"y":1460},{"x":536,"y":1348},{"x":359,"y":1142},{"x":673,"y":1054},{"x":558,"y":922},{"x":261,"y":801},{"x":513,"y":748},{"x":685,"y":626},{"x":368,"y":547},{"x":353,"y":435},{"x":752,"y":247}];
// a térkép mindig annak a fejezetnek a pályáit mutatja, amelyikben utoljára játszottál
const _sg=startGame;startGame=function(i){if(LEVELS[i]&&LEVELS[i].id!=='endless')window.MAP_CH=i>=30?1:0;return _sg.apply(this,arguments)};
// a nyelvi csomag frissítése (a pályanevek miatt)
try{if(typeof _packs!=='undefined')for(const k in _packs)delete _packs[k];applyLang()}catch(e){}
})();
