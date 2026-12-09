// Várvédők – a II. fejezet pályajelenségeinek magyarázó kártyája (köd, sötétség, kitörés): az első találkozáskor, egyszer (12-09)
(function(){
const BI={
hu:{k:'Új jelenség!',fog:['Mocsári köd','Ezen a pályán minden 3. hullámra köd ereszkedik. Amíg tart, a tornyok kevésbé messzire látnak (−18% hatótáv). Az ágyúra és a villámtoronyra a köd nem hat – ezek most különösen hasznosak!'],
 dark:['Sötét barlang','A barlangban sötét van, csak a világító kristályok adnak fényt. A fényükön kívül a tornyok rövidebbre látnak (−20% hatótáv). Építs a kristályok közelébe!'],
 erupt:['Kitörés','A tűzhegy időnként lávakövet lövell ki, ami 3 másodpercre kikapcsol egy tornyot. Ne egyetlen toronyra építsd a védelmet – oszd el az erődet!']},
en:{k:'New hazard!',fog:['Swamp fog','On this level fog rolls in every 3rd wave. While it lasts, towers see less far (−18% range). Cannons and lightning towers are not affected – they shine here!'],
 dark:['Dark cave','The cave is dark – only the glowing crystals give light. Outside their glow towers see less far (−20% range). Build near the crystals!'],
 erupt:['Eruption','Now and then the volcano hurls a lava rock that knocks out a tower for 3 seconds. Don’t rely on a single tower – spread out your defence!']},
de:{k:'Neue Gefahr!',fog:['Sumpfnebel','In diesem Level zieht jede 3. Welle Nebel auf. Solange er anhält, sehen Türme weniger weit (−18 % Reichweite). Kanonen und Blitztürme stört er nicht – sie sind hier besonders nützlich!'],
 dark:['Dunkle Höhle','In der Höhle ist es dunkel, nur die leuchtenden Kristalle spenden Licht. Außerhalb ihres Scheins sehen Türme weniger weit (−20 % Reichweite). Baue in der Nähe der Kristalle!'],
 erupt:['Ausbruch','Ab und zu schleudert der Vulkan einen Lavabrocken, der einen Turm für 3 Sekunden ausschaltet. Verlass dich nicht auf einen einzigen Turm – verteile deine Verteidigung!']},
es:{k:'¡Nuevo peligro!',fog:['Niebla del pantano','En este nivel la niebla llega cada 3 oleadas. Mientras dura, las torres ven menos lejos (−18 % de alcance). No afecta a cañones ni torres de rayos: ¡aquí brillan!'],
 dark:['Cueva oscura','La cueva está oscura y solo los cristales brillantes dan luz. Fuera de su brillo, las torres ven menos lejos (−20 % de alcance). ¡Construye cerca de los cristales!'],
 erupt:['Erupción','De vez en cuando el volcán lanza una roca de lava que desactiva una torre durante 3 segundos. No dependas de una sola torre: ¡reparte tu defensa!']},
fr:{k:'Nouveau danger !',fog:['Brouillard des marais','Sur ce niveau, le brouillard tombe toutes les 3 vagues. Pendant ce temps, les tours voient moins loin (−18 % de portée). Les canons et les tours de foudre ne sont pas gênés : ils brillent ici !'],
 dark:['Grotte obscure','La grotte est sombre, seuls les cristaux lumineux éclairent. Hors de leur lueur, les tours voient moins loin (−20 % de portée). Construis près des cristaux !'],
 erupt:['Éruption','De temps en temps, le volcan crache une roche de lave qui met une tour hors service pendant 3 secondes. Ne compte pas sur une seule tour : répartis ta défense !']},
it:{k:'Nuovo pericolo!',fog:['Nebbia della palude','In questo livello la nebbia arriva ogni 3 ondate. Finché dura, le torri vedono meno lontano (−18% di gittata). Cannoni e torri fulmine non ne risentono: qui sono preziosi!'],
 dark:['Grotta buia','La grotta è buia, solo i cristalli luminosi fanno luce. Fuori dal loro bagliore le torri vedono meno lontano (−20% di gittata). Costruisci vicino ai cristalli!'],
 erupt:['Eruzione','Ogni tanto il vulcano scaglia una roccia di lava che blocca una torre per 3 secondi. Non contare su una sola torre: distribuisci la difesa!']},
pt:{k:'Novo perigo!',fog:['Névoa do pântano','Nesta fase a névoa chega a cada 3 ondas. Enquanto dura, as torres enxergam menos (−18% de alcance). Canhões e torres de raio não são afetados – aqui eles brilham!'],
 dark:['Caverna escura','A caverna é escura, só os cristais brilhantes iluminam. Fora do brilho deles, as torres enxergam menos (−20% de alcance). Construa perto dos cristais!'],
 erupt:['Erupção','De vez em quando o vulcão lança uma rocha de lava que desliga uma torre por 3 segundos. Não dependa de uma só torre – espalhe sua defesa!']},
nl:{k:'Nieuw gevaar!',fog:['Moerasmist','In dit level komt er elke 3e golf mist opzetten. Zolang die duurt, kijken torens minder ver (−18% bereik). Kanonnen en bliksemtorens hebben er geen last van – die zijn hier extra handig!'],
 dark:['Donkere grot','De grot is donker, alleen de gloeiende kristallen geven licht. Buiten hun gloed kijken torens minder ver (−20% bereik). Bouw dicht bij de kristallen!'],
 erupt:['Uitbarsting','Af en toe slingert de vulkaan een lavasteen die een toren 3 seconden uitschakelt. Vertrouw niet op één toren – spreid je verdediging!']},
pl:{k:'Nowe zagrożenie!',fog:['Bagienna mgła','Na tym poziomie co 3. fala nadciąga mgła. Dopóki trwa, wieże widzą bliżej (−18% zasięgu). Armaty i wieże błyskawic się jej nie boją – tu są szczególnie przydatne!'],
 dark:['Ciemna jaskinia','W jaskini jest ciemno, światło dają tylko świecące kryształy. Poza ich blaskiem wieże widzą bliżej (−20% zasięgu). Buduj blisko kryształów!'],
 erupt:['Erupcja','Co jakiś czas wulkan wyrzuca kamień lawy, który wyłącza wieżę na 3 sekundy. Nie polegaj na jednej wieży – rozłóż obronę!']},
tr:{k:'Yeni tehlike!',fog:['Bataklık sisi','Bu bölümde her 3. dalgada sis çöker. Sürdüğü sürece kuleler daha kısa görür (−%18 menzil). Toplar ve yıldırım kuleleri etkilenmez – burada çok işe yararlar!'],
 dark:['Karanlık mağara','Mağara karanlık, yalnızca parlayan kristaller ışık verir. Işıklarının dışında kuleler daha kısa görür (−%20 menzil). Kristallerin yakınına inşa et!'],
 erupt:['Patlama','Yanardağ zaman zaman bir kuleyi 3 saniyeliğine devre dışı bırakan bir lav taşı fırlatır. Tek bir kuleye güvenme – savunmanı yay!']},
ru:{k:'Новая опасность!',fog:['Болотный туман','На этом уровне каждую 3-ю волну опускается туман. Пока он держится, башни видят ближе (−18% дальности). Пушки и башни молний он не мешает — здесь они особенно полезны!'],
 dark:['Тёмная пещера','В пещере темно, свет дают только светящиеся кристаллы. Вне их света башни видят ближе (−20% дальности). Строй рядом с кристаллами!'],
 erupt:['Извержение','Время от времени вулкан выбрасывает лавовый камень, который выключает башню на 3 секунды. Не полагайся на одну башню — распредели оборону!']},
ja:{k:'新たな危険！',fog:['沼の霧','このステージでは3ウェーブごとに霧が出ます。霧の間はタワーの射程が18％短くなります。大砲と雷のタワーには影響しないので、ここで大活躍！'],
 dark:['暗い洞窟','洞窟は暗く、光るのは水晶だけ。水晶の光の外ではタワーの射程が20％短くなります。水晶の近くに建てよう！'],
 erupt:['噴火','火山がときどき溶岩の岩を飛ばし、タワーを3秒間止めてしまいます。1つのタワーに頼らず、防御を分散させよう！']},
ko:{k:'새로운 위험!',fog:['늪 안개','이 스테이지에서는 3웨이브마다 안개가 깔립니다. 안개가 있는 동안 타워 사거리가 18% 줄어듭니다. 대포와 번개 타워는 영향을 받지 않으니 여기서 특히 유용합니다!'],
 dark:['어두운 동굴','동굴은 어둡고 빛나는 수정만 빛을 냅니다. 수정의 빛 밖에서는 타워 사거리가 20% 줄어듭니다. 수정 근처에 지으세요!'],
 erupt:['분화','화산이 가끔 용암 바위를 날려 타워 하나를 3초 동안 멈추게 합니다. 타워 하나에만 의존하지 말고 방어를 분산하세요!']},
zh:{k:'新的危险！',fog:['沼泽迷雾','本关每3波会起雾。起雾期间，塔的射程缩短18%。大炮和闪电塔不受影响——在这里特别有用！'],
 dark:['黑暗洞穴','洞穴里一片漆黑，只有发光的水晶带来光亮。在水晶光芒之外，塔的射程缩短20%。靠近水晶建造吧！'],
 erupt:['喷发','火山不时喷出熔岩石，使一座塔停止工作3秒。不要只依赖一座塔——把防御分散开！']}};
const B=()=>BI[typeof lang!=='undefined'&&BI[lang]?lang:'en'];
const ICO={fog:'<span style="font-size:58px;line-height:1">🌫️</span>',dark:'<span style="display:block;width:70%;height:70%;background:url(assets/fx/lamp.webp) 0 0/600% 100% no-repeat"></span>',erupt:'<span style="font-size:58px;line-height:1">🌋</span>'};
const COL={fog:'#5f8a6a',dark:'#3a6aa0',erupt:'#c0502a'};
function which(){if(typeof LV==='undefined'||!LV)return null;if(LV.world==='swamp'&&CUR>=35&&CUR<40)return'fog';if(LV.world==='crystal')return'dark';if(LV.world==='volcano')return'erupt';return null}
const _sg=startGame;startGame=function(){const r=_sg.apply(this,arguments);try{const k=which();if(k&&!SAVE.seen['fx-'+k]){SAVE.seen['fx-'+k]=1;persist();const t=B()[k];
 showCard({icon:ICO[k],col:COL[k],kicker:B().k,title:t[0],text:t[1]})}}catch(e){}return r};
})();
