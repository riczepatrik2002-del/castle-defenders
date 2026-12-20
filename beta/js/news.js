// Frissítési hírek: egyszeri kártya a visszatérő játékosoknak + ✉ üzenetek gomb a térképen (régebbi hírek visszanézése)
(function(){
// a legújabb elöl; új frissítésnél ide kerül egy új bejegyzés (új id-vel)
const NEWS=[
{id:'ch3',d:'2026-12-18',ic:['🌑','👻','🗼','✨','📖','🎵']},
{id:'u4',d:'2026-12-15',ic:['🧰','⚔️','📅','⛏️']},
{id:'u3',d:'2026-12-11',ic:['📖','📜','🏆','🦂','❄️','⚔️','👑','🌫️']},
{id:'ch2',d:'2026-12-09',ic:['🗺️','🎵','🌿','⏸️']}];
const TX={
hu:{t:'Üzenetek',k:'Frissítés',ok:'Rendben',nw:'Új',role:'Üzenetek',
 ch3:["III. fejezet: Árnyék Birodalma", ["30 új pálya (61–90.) három új vidéken: Kísértettemető, Elátkozott Tükörváros és az Üresség lebegő szigetei.", "25 új szörny és négy új főellenség – egyikük a háttérből lép a csatatérre.", "Új torony: a Fénytorony felfedi a láthatatlan árnylényeket.", "Két új varázslat a Rúnaszív szilánkjaiból, és napfogyatkozás, amely megerősíti az árnyakat.", "Képregényes történet egy fontos döntéssel – és nem csak egy befejezéssel.", "Új zenék minden vidéken és a fináléban."]],
 u4:["Ládák, tárgyak és napi kihívás", ["Ládák a pálya végén: fa, ezüst és arany láda, az esélyek kiírva.", "12 hős-tárgy: kard, páncél és amulett négy ritkaságban – a Hős képernyőn cserélhetők.", "Napi kihívás a végtelen módban: mindenkinek ugyanaz a csavar, rekord és mérföldkő-jutalom.", "A kobold bányász új, festett beásós animációt kapott."]],
 u3:['Kocsma, trófeák és skinek',['Képregény: képes jelenetek minden vidék elején és végén – a térképen a 📖 gombbal visszanézhetők.','Napi küldetések: minden nap 3 új feladat drágakőért – a térképen vagy a falu Kocsmájában.','Trófeacsarnok: teljesítmények jutalommal.','Sivatagi szörnyek: sakálok, banditák, múmiák, szkarabeuszok és társaik.','Téli szörnyek a havas pályákon: fehér farkasok, jégbogarak, jégskorpiók, fagynekromanta és társaik.','A hős 20 szintig fejlődik, és minden második szinten új külsőt kap.','Hős skinek: 5 különleges kinézet koronákért.','Figyelmeztető kártyák a köd, a sötétség és a kitörés pályáin.']],
 ch2:['2. fejezet',['Új pályák és hullámok.','Új zenék.','Hosszabb mocsári térkép.','Csata közben kevesebb gomb: a többi a szünet gombbal jelenik meg.']]},
en:{t:'Messages',k:'Update',ok:'OK',nw:'New',role:'Messages',
 ch3:["Chapter III: Realm of Shadows", ["30 new levels (61–90) in three new regions: Haunted Graveyard, Cursed Mirror City and the floating islands of the Void.", "25 new monsters and four new bosses – one of them steps onto the battlefield from the background.", "New tower: the Light Tower reveals invisible shadow creatures.", "Two new spells from the Runeheart shards, and an eclipse that empowers the shadows.", "A comic story with an important choice – and more than one ending.", "New music for every region and the finale."]],
 u4:["Chests, items and a daily challenge", ["Chests after levels: wooden, silver and golden, with the odds shown.", "12 hero items: sword, armor and amulet in four rarities – swap them on the Hero screen.", "Daily challenge in endless mode: the same twist for everyone, a daily record and milestone rewards.", "The kobold miner got a new painted digging animation."]],
 u3:['Tavern, trophies and skins',['Comic: illustrated scenes at the start and end of every region – replay them with the 📖 button on the map.','Daily quests: 3 new tasks every day for gems – on the map or at the village Tavern.','Trophy Hall: achievements with rewards.','Desert monsters: jackals, bandits, mummies, scarabs and more.','Winter monsters on the snow levels: white wolves, ice beetles, ice scorpions, a frost necromancer and more.','Your hero now grows to level 20 and gets a new look every second level.','Hero skins: 5 special looks earned with crowns.','Warning cards on fog, darkness and eruption levels.']],
 ch2:['Chapter 2',['New levels and waves.','New music.','Longer swamp map.','Fewer buttons in battle: the rest appear when you pause.']]},
de:{t:'Nachrichten',k:'Update',ok:'OK',nw:'Neu',role:'Nachrichten',
 ch3:["Kapitel III: Reich der Schatten", ["30 neue Level (61–90) in drei neuen Regionen: Spukfriedhof, Verfluchte Spiegelstadt und die schwebenden Inseln der Leere.", "25 neue Monster und vier neue Bosse – einer betritt das Schlachtfeld aus dem Hintergrund.", "Neuer Turm: Der Lichtturm enthüllt unsichtbare Schattenwesen.", "Zwei neue Zauber aus den Splittern des Runenherzens und eine Sonnenfinsternis, die die Schatten stärkt.", "Eine Comic-Geschichte mit einer wichtigen Entscheidung – und mehr als einem Ende.", "Neue Musik für jede Region und das Finale."]],
 u4:["Truhen, Gegenstände und tägliche Herausforderung", ["Truhen nach Levels: Holz-, Silber- und Goldtruhe, mit angezeigten Chancen.", "12 Heldengegenstände: Schwert, Rüstung und Amulett in vier Seltenheiten – tauschbar im Helden-Bildschirm.", "Tägliche Herausforderung im Endlosmodus: dieselbe Wendung für alle, Tagesrekord und Meilenstein-Belohnungen.", "Der Koboldbergmann hat eine neue gemalte Grab-Animation."]],
 u3:['Taverne, Trophäen und Skins',['Comic: Bildszenen am Anfang und Ende jeder Region – mit der 📖-Taste auf der Karte erneut ansehen.','Tägliche Aufträge: jeden Tag 3 neue Aufgaben für Edelsteine – auf der Karte oder in der Dorftaverne.','Trophäenhalle: Erfolge mit Belohnungen.','Wüstenmonster: Schakale, Banditen, Mumien, Skarabäen und mehr.','Wintermonster auf den Schneelevels: weiße Wölfe, Eiskäfer, Eisskorpione, ein Frostnekromant und mehr.','Dein Held steigt jetzt bis Stufe 20 auf und bekommt jede zweite Stufe ein neues Aussehen.','Helden-Skins: 5 besondere Looks für Kronen.','Warnkarten auf Nebel-, Dunkelheits- und Ausbruchslevels.']],
 ch2:['Kapitel 2',['Neue Level und Wellen.','Neue Musik.','Längere Sumpfkarte.','Weniger Knöpfe im Kampf: der Rest erscheint in der Pause.']]},
es:{t:'Mensajes',k:'Actualización',ok:'Vale',nw:'Nuevo',role:'Mensajes',
 ch3:["Capítulo III: Reino de las Sombras", ["30 niveles nuevos (61–90) en tres regiones: Cementerio Embrujado, Ciudad Espejo Maldita y las islas flotantes del Vacío.", "25 monstruos nuevos y cuatro jefes nuevos: uno de ellos baja al campo de batalla desde el fondo.", "Nueva torre: la Torre de Luz revela a las criaturas de sombra invisibles.", "Dos hechizos nuevos de los fragmentos del Corazón Rúnico y un eclipse que fortalece a las sombras.", "Una historia en cómic con una decisión importante, y más de un final.", "Música nueva para cada región y para el final."]],
 u4:["Cofres, objetos y desafío diario", ["Cofres al final de los niveles: de madera, plata y oro, con las probabilidades visibles.", "12 objetos de héroe: espada, armadura y amuleto en cuatro rarezas; cámbialos en la pantalla del héroe.", "Desafío diario en modo infinito: el mismo giro para todos, récord diario y premios por hitos.", "El minero kobold tiene una nueva animación pintada de excavar."]],
 u3:['Taberna, trofeos y aspectos',['Cómic: escenas ilustradas al inicio y al final de cada región; vuelve a verlas con el botón 📖 del mapa.','Misiones diarias: 3 tareas nuevas cada día a cambio de gemas – en el mapa o en la Taberna de la aldea.','Sala de trofeos: logros con recompensas.','Monstruos del desierto: chacales, bandidos, momias, escarabajos y más.','Monstruos de invierno en los niveles nevados: lobos blancos, escarabajos y escorpiones de hielo, un nigromante de escarcha y más.','Tu héroe ahora sube hasta el nivel 20 y cambia de aspecto cada dos niveles.','Aspectos de héroe: 5 apariencias especiales que se ganan con coronas.','Tarjetas de aviso en los niveles de niebla, oscuridad y erupción.']],
 ch2:['Capítulo 2',['Niveles y oleadas nuevos.','Música nueva.','Mapa del pantano más largo.','Menos botones en combate: el resto aparece al pausar.']]},
fr:{t:'Messages',k:'Mise à jour',ok:'OK',nw:'Nouveau',role:'Messages',
 ch3:["Chapitre III : Royaume des Ombres", ["30 nouveaux niveaux (61–90) dans trois régions : Cimetière hanté, Cité-Miroir maudite et les îles flottantes du Néant.", "25 nouveaux monstres et quatre nouveaux boss – l’un d’eux descend sur le champ de bataille depuis l’arrière-plan.", "Nouvelle tour : la Tour de Lumière révèle les créatures d’ombre invisibles.", "Deux nouveaux sorts issus des éclats du Cœur runique, et une éclipse qui renforce les ombres.", "Une histoire en BD avec un choix important – et plus d’une fin.", "Nouvelles musiques pour chaque région et pour le final."]],
 u4:["Coffres, objets et défi du jour", ["Coffres en fin de niveau : bois, argent et or, avec les chances affichées.", "12 objets de héros : épée, armure et amulette en quatre raretés – à changer sur l’écran du héros.", "Défi du jour en mode infini : la même variante pour tous, record du jour et récompenses de palier.", "Le mineur kobold a une nouvelle animation peinte pour creuser."]],
 u3:['Taverne, trophées et apparences',['BD : des scènes illustrées au début et à la fin de chaque région – à revoir avec le bouton 📖 de la carte.','Quêtes du jour : 3 nouvelles tâches chaque jour contre des gemmes – sur la carte ou à la Taverne du village.','Salle des trophées : des succès avec récompenses.','Monstres du désert : chacals, bandits, momies, scarabées et autres.','Monstres d’hiver sur les niveaux enneigés : loups blancs, scarabées et scorpions de glace, un nécromancien du givre et d’autres.','Ton héros monte désormais jusqu’au niveau 20 et change d’allure tous les deux niveaux.','Apparences du héros : 5 looks spéciaux gagnés avec des couronnes.','Cartes d’alerte sur les niveaux de brouillard, d’obscurité et d’éruption.']],
 ch2:['Chapitre 2',['Nouveaux niveaux et vagues.','Nouvelles musiques.','Carte du marais plus longue.','Moins de boutons en combat : les autres apparaissent en pause.']]},
it:{t:'Messaggi',k:'Aggiornamento',ok:'OK',nw:'Nuovo',role:'Messaggi',
 ch3:["Capitolo III: Regno delle Ombre", ["30 nuovi livelli (61–90) in tre nuove regioni: Cimitero Infestato, Città Specchio Maledetta e le isole fluttuanti del Vuoto.", "25 nuovi mostri e quattro nuovi boss: uno di loro scende sul campo di battaglia dallo sfondo.", "Nuova torre: la Torre della Luce rivela le creature d’ombra invisibili.", "Due nuovi incantesimi dai frammenti del Cuore Runico e un’eclissi che rafforza le ombre.", "Una storia a fumetti con una scelta importante, e più di un finale.", "Nuove musiche per ogni regione e per il finale."]],
 u4:["Forzieri, oggetti e sfida giornaliera", ["Forzieri a fine livello: di legno, d’argento e d’oro, con le probabilità indicate.", "12 oggetti dell’eroe: spada, armatura e amuleto in quattro rarità – cambiali nella schermata dell’eroe.", "Sfida giornaliera in modalità infinita: la stessa variante per tutti, record del giorno e premi traguardo.", "Il minatore coboldo ha una nuova animazione dipinta di scavo."]],
 u3:['Taverna, trofei e skin',['Fumetto: scene illustrate all’inizio e alla fine di ogni regione – rivedile con il pulsante 📖 sulla mappa.','Missioni giornaliere: 3 nuovi compiti ogni giorno in cambio di gemme – sulla mappa o nella Taverna del villaggio.','Sala dei trofei: obiettivi con ricompense.','Mostri del deserto: sciacalli, banditi, mummie, scarabei e altri.','Mostri invernali nei livelli innevati: lupi bianchi, scarabei e scorpioni di ghiaccio, un negromante del gelo e altri.','Il tuo eroe ora sale fino al livello 20 e cambia aspetto ogni due livelli.','Skin dell’eroe: 5 aspetti speciali da ottenere con le corone.','Carte di avviso nei livelli con nebbia, oscurità ed eruzione.']],
 ch2:['Capitolo 2',['Nuovi livelli e ondate.','Nuove musiche.','Mappa della palude più lunga.','Meno pulsanti in battaglia: gli altri compaiono in pausa.']]},
pt:{t:'Mensagens',k:'Atualização',ok:'OK',nw:'Novo',role:'Mensagens',
 ch3:["Capítulo III: Reino das Sombras", ["30 novos níveis (61–90) em três novas regiões: Cemitério Assombrado, Cidade-Espelho Amaldiçoada e as ilhas flutuantes do Vazio.", "25 novos monstros e quatro novos chefes – um deles entra no campo de batalha vindo do fundo.", "Nova torre: a Torre de Luz revela criaturas das sombras invisíveis.", "Dois novos feitiços dos fragmentos do Coração Rúnico e um eclipse que fortalece as sombras.", "Uma história em quadrinhos com uma escolha importante – e mais de um final.", "Novas músicas para cada região e para o final."]],
 u4:["Baús, itens e desafio diário", ["Baús no fim das fases: de madeira, prata e ouro, com as chances mostradas.", "12 itens do herói: espada, armadura e amuleto em quatro raridades – troque na tela do herói.", "Desafio diário no modo infinito: a mesma variação para todos, recorde do dia e prêmios de marco.", "O minerador kobold ganhou uma nova animação pintada de escavar."]],
 u3:['Taverna, troféus e visuais',['Quadrinhos: cenas ilustradas no início e no fim de cada região – reveja com o botão 📖 no mapa.','Missões diárias: 3 tarefas novas todo dia em troca de gemas – no mapa ou na Taverna da vila.','Salão de troféus: conquistas com recompensas.','Monstros do deserto: chacais, bandidos, múmias, escaravelhos e mais.','Monstros de inverno nas fases de neve: lobos brancos, besouros e escorpiões de gelo, um necromante do gelo e mais.','Seu herói agora sobe até o nível 20 e muda de visual a cada dois níveis.','Visuais do herói: 5 aparências especiais ganhas com coroas.','Cartões de aviso nas fases de névoa, escuridão e erupção.']],
 ch2:['Capítulo 2',['Novas fases e ondas.','Novas músicas.','Mapa do pântano mais longo.','Menos botões na batalha: os outros aparecem na pausa.']]},
nl:{t:'Berichten',k:'Update',ok:'OK',nw:'Nieuw',role:'Berichten',
 ch3:["Hoofdstuk III: Rijk der Schaduwen", ["30 nieuwe levels (61–90) in drie nieuwe gebieden: Spookkerkhof, Vervloekte Spiegelstad en de zwevende eilanden van de Leegte.", "25 nieuwe monsters en vier nieuwe bazen – één stapt vanuit de achtergrond het slagveld op.", "Nieuwe toren: de Lichttoren onthult onzichtbare schaduwwezens.", "Twee nieuwe spreuken uit de scherven van het Runenhart, en een eclips die de schaduwen versterkt.", "Een stripverhaal met een belangrijke keuze – en meer dan één einde.", "Nieuwe muziek voor elk gebied en de finale."]],
 u4:["Kisten, voorwerpen en dagelijkse uitdaging", ["Kisten na levels: hout, zilver en goud, met de kansen zichtbaar.", "12 heldenvoorwerpen: zwaard, harnas en amulet in vier zeldzaamheden – wissel ze op het heldenscherm.", "Dagelijkse uitdaging in de eindeloze modus: dezelfde twist voor iedereen, dagrecord en mijlpaalbeloningen.", "De koboldmijnwerker heeft een nieuwe geschilderde graafanimatie."]],
 u3:['Herberg, trofeeën en skins',['Strip: getekende scènes aan het begin en einde van elke regio – bekijk ze opnieuw met de 📖-knop op de kaart.','Dagelijkse opdrachten: elke dag 3 nieuwe taken voor edelstenen – op de kaart of in de dorpsherberg.','Trofeeënhal: prestaties met beloningen.','Woestijnmonsters: jakhalzen, bandieten, mummies, scarabeeën en meer.','Wintermonsters op de sneeuwlevels: witte wolven, ijskevers, ijsschorpioenen, een vorstnecromancer en meer.','Je held groeit nu tot level 20 en krijgt elk tweede level een nieuw uiterlijk.','Heldenskins: 5 speciale looks die je met kronen verdient.','Waarschuwingskaarten op levels met mist, duisternis en uitbarstingen.']],
 ch2:['Hoofdstuk 2',['Nieuwe levels en golven.','Nieuwe muziek.','Langere moeraskaart.','Minder knoppen tijdens het gevecht: de rest verschijnt bij pauze.']]},
pl:{t:'Wiadomości',k:'Aktualizacja',ok:'OK',nw:'Nowe',role:'Wiadomości',
 ch3:["Rozdział III: Królestwo Cieni", ["30 nowych poziomów (61–90) w trzech krainach: Nawiedzony Cmentarz, Przeklęte Miasto Luster i latające wyspy Pustki.", "25 nowych potworów i czterech nowych bossów – jeden z nich wkracza na pole bitwy z tła.", "Nowa wieża: Wieża Światła odsłania niewidzialne istoty cienia.", "Dwa nowe czary z odłamków Runicznego Serca i zaćmienie, które wzmacnia cienie.", "Komiksowa opowieść z ważnym wyborem – i więcej niż jednym zakończeniem.", "Nowa muzyka w każdej krainie i w finale."]],
 u4:["Skrzynie, przedmioty i wyzwanie dnia", ["Skrzynie po poziomach: drewniana, srebrna i złota, z widocznymi szansami.", "12 przedmiotów bohatera: miecz, zbroja i amulet w czterech rzadkościach – zmieniasz je na ekranie bohatera.", "Wyzwanie dnia w trybie nieskończonym: ten sam haczyk dla wszystkich, rekord dnia i nagrody za kamienie milowe.", "Kobold górnik ma nową malowaną animację kopania."]],
 u3:['Karczma, trofea i skórki',['Komiks: ilustrowane sceny na początku i końcu każdej krainy – obejrzysz je ponownie przyciskiem 📖 na mapie.','Zadania dzienne: codziennie 3 nowe zadania za klejnoty – na mapie lub w wiejskiej Karczmie.','Sala trofeów: osiągnięcia z nagrodami.','Potwory pustyni: szakale, bandyci, mumie, skarabeusze i inne.','Zimowe potwory na śnieżnych poziomach: białe wilki, lodowe żuki i skorpiony, mroźny nekromanta i inne.','Bohater rozwija się teraz do 20. poziomu i co drugi poziom zmienia wygląd.','Skórki bohatera: 5 wyjątkowych wyglądów za korony.','Karty ostrzeżeń na poziomach z mgłą, ciemnością i erupcją.']],
 ch2:['Rozdział 2',['Nowe poziomy i fale.','Nowa muzyka.','Dłuższa mapa bagien.','Mniej przycisków w walce: reszta pojawia się po pauzie.']]},
tr:{t:'Mesajlar',k:'Güncelleme',ok:'Tamam',nw:'Yeni',role:'Mesajlar',
 ch3:["Bölüm III: Gölgeler Diyarı", ["Üç yeni bölgede 30 yeni seviye (61–90): Lanetli Mezarlık, Lanetli Ayna Şehri ve Boşluğun yüzen adaları.", "25 yeni canavar ve dört yeni boss – biri arka plandan savaş alanına iner.", "Yeni kule: Işık Kulesi görünmez gölge yaratıklarını açığa çıkarır.", "Rün Kalbi parçalarından iki yeni büyü ve gölgeleri güçlendiren bir tutulma.", "Önemli bir seçim içeren çizgi roman hikâyesi – ve birden fazla son.", "Her bölge ve final için yeni müzikler."]],
 u4:["Sandıklar, eşyalar ve günlük meydan okuma", ["Bölüm sonunda sandıklar: ahşap, gümüş ve altın; şanslar gösteriliyor.", "12 kahraman eşyası: kılıç, zırh ve muska, dört nadirlikte – Kahraman ekranında değiştir.", "Sonsuz modda günlük meydan okuma: herkese aynı fark, günlük rekor ve kilometre taşı ödülleri.", "Kobold madenci yeni, boyalı bir kazma animasyonu aldı."]],
 u3:['Meyhane, kupalar ve kostümler',['Çizgi roman: her bölgenin başında ve sonunda resimli sahneler – haritadaki 📖 düğmesiyle yeniden izle.','Günlük görevler: her gün mücevher karşılığı 3 yeni görev – haritada ya da köy Meyhanesi’nde.','Kupa Salonu: ödüllü başarımlar.','Çöl canavarları: çakallar, haydutlar, mumyalar, bok böcekleri ve daha fazlası.','Karlı bölümlerde kış canavarları: beyaz kurtlar, buz böcekleri, buz akrepleri, bir ayaz büyücüsü ve daha fazlası.','Kahramanın artık 20. seviyeye kadar gelişiyor ve her iki seviyede bir görünümü değişiyor.','Kahraman kostümleri: taçlarla kazanılan 5 özel görünüm.','Sis, karanlık ve patlama bölümlerinde uyarı kartları.']],
 ch2:['2. Bölüm',['Yeni bölümler ve dalgalar.','Yeni müzikler.','Daha uzun bataklık haritası.','Savaşta daha az düğme: diğerleri duraklatınca görünür.']]},
ru:{t:'Сообщения',k:'Обновление',ok:'ОК',nw:'Новое',role:'Сообщения',
 ch3:["Глава III: Царство Теней", ["30 новых уровней (61–90) в трёх новых краях: Призрачное кладбище, Проклятый Зеркальный город и парящие острова Пустоты.", "25 новых монстров и четыре новых босса – один из них выходит на поле боя с заднего плана.", "Новая башня: Башня Света раскрывает невидимых теневых существ.", "Два новых заклинания из осколков Рунического сердца и затмение, усиливающее тени.", "История в комиксах с важным выбором – и не одной концовкой.", "Новая музыка для каждого края и финала."]],
 u4:["Сундуки, предметы и испытание дня", ["Сундуки после уровней: деревянный, серебряный и золотой, шансы показаны.", "12 предметов героя: меч, доспех и амулет четырёх редкостей – меняй их на экране героя.", "Испытание дня в бесконечном режиме: одна особенность для всех, рекорд дня и награды за рубежи.", "Кобольд-шахтёр получил новую рисованную анимацию копания."]],
 u3:['Таверна, трофеи и облики',['Комикс: иллюстрированные сцены в начале и в конце каждого края – пересмотреть можно кнопкой 📖 на карте.','Ежедневные задания: каждый день 3 новых задания за самоцветы – на карте или в деревенской Таверне.','Зал трофеев: достижения с наградами.','Монстры пустыни: шакалы, бандиты, мумии, скарабеи и другие.','Зимние монстры на снежных уровнях: белые волки, ледяные жуки и скорпионы, морозный некромант и другие.','Герой теперь растёт до 20-го уровня и меняет облик каждые два уровня.','Облики героя: 5 особых образов за короны.','Карточки-предупреждения на уровнях с туманом, тьмой и извержением.']],
 ch2:['Глава 2',['Новые уровни и волны.','Новая музыка.','Более длинная карта болота.','Меньше кнопок в бою: остальные появляются на паузе.']]},
ja:{t:'お知らせ',k:'アップデート',ok:'OK',nw:'NEW',role:'お知らせ',
 ch3:["第3章：影の王国", ["3つの新地域に30の新ステージ（61〜90）：幽霊墓地、呪われた鏡の都、虚無の浮遊島。", "25体の新モンスターと4体の新ボス。そのうち1体は背景から戦場へ降り立つ。", "新しい塔：光の塔が見えない影の生き物を暴く。", "ルーンハートの欠片から2つの新呪文、そして影を強める日食。", "重要な選択のある漫画ストーリー――そしてエンディングは1つではない。", "各地域とフィナーレに新しい音楽。"]],
 u4:["宝箱・アイテム・デイリーチャレンジ", ["ステージ後に宝箱：木・銀・金、確率を表示。", "英雄アイテム12種：剣・鎧・お守り、4つのレア度。英雄画面で付け替え可能。", "エンドレスモードのデイリーチャレンジ：全員同じルール、今日の記録と目標報酬。", "コボルト鉱夫に新しい手描きの穴掘りアニメーション。"]],
 u3:['酒場・トロフィー・スキン',['コミック：各地方の始まりと終わりにイラストの場面を追加。マップの📖ボタンで見返せます。','デイリークエスト：毎日3つの新しい依頼で宝石をゲット。マップか村の酒場から。','トロフィーの間：報酬つきの実績。','砂漠のモンスター：ジャッカル、盗賊、ミイラ、スカラベなど。','雪のステージに冬のモンスター：白狼、アイスビートル、アイススコーピオン、フロストネクロマンサーなど。','英雄はレベル20まで成長し、2レベルごとに見た目が変わります。','英雄スキン：王冠で手に入る5つの特別な姿。','霧・暗闇・噴火のステージに注意カードを追加。']],
 ch2:['第2章',['新しいステージとウェーブ。','新しい音楽。','より長い沼地マップ。','戦闘中のボタンを整理：ほかのボタンは一時停止で表示。']]},
ko:{t:'메시지',k:'업데이트',ok:'확인',nw:'NEW',role:'메시지',
 ch3:["3장: 그림자 왕국", ["새로운 3개 지역의 30개 새 레벨(61–90): 유령 묘지, 저주받은 거울 도시, 공허의 떠다니는 섬.", "25종의 새 몬스터와 4종의 새 보스 – 그중 하나는 배경에서 전장으로 내려온다.", "새 탑: 빛의 탑이 보이지 않는 그림자 생물을 드러낸다.", "룬하트 조각에서 얻는 새 주문 2개, 그리고 그림자를 강하게 만드는 일식.", "중요한 선택이 있는 만화 스토리 – 그리고 엔딩은 하나가 아니다.", "모든 지역과 피날레에 새로운 음악."]],
 u4:["상자, 아이템, 일일 도전", ["스테이지 후 상자: 나무, 은, 황금 상자 – 확률 표시.", "영웅 아이템 12종: 검, 갑옷, 부적 4가지 희귀도 – 영웅 화면에서 교체.", "무한 모드 일일 도전: 모두 같은 규칙, 오늘의 기록과 목표 보상.", "코볼트 광부에 새로운 그림 굴착 애니메이션."]],
 u3:['선술집, 트로피, 스킨',['만화: 모든 지역의 시작과 끝에 그림 장면 추가 – 지도의 📖 버튼으로 다시 볼 수 있습니다.','일일 퀘스트: 매일 보석을 받는 새 임무 3개 – 지도나 마을 선술집에서.','트로피 홀: 보상이 있는 업적.','사막 몬스터: 자칼, 도적, 미라, 스카라베 등.','눈 스테이지에 겨울 몬스터: 하얀 늑대, 얼음 딱정벌레, 얼음 전갈, 서리 강령술사 등.','영웅이 이제 20레벨까지 성장하고 2레벨마다 모습이 바뀝니다.','영웅 스킨: 왕관으로 얻는 특별한 모습 5종.','안개, 어둠, 분화 스테이지에 경고 카드 추가.']],
 ch2:['2장',['새 스테이지와 웨이브.','새 음악.','더 길어진 늪 지도.','전투 중 버튼 정리: 나머지는 일시정지 시 표시.']]},
zh:{t:'消息',k:'更新',ok:'好的',nw:'新',role:'消息',
 ch3:["第三章：暗影王国", ["三个新区域的30个新关卡（61–90）：幽灵墓地、被诅咒的镜之城和虚空浮岛。", "25种新怪物和4个新首领——其中一个会从背景走上战场。", "新塔：光明塔能揭示隐形的暗影生物。", "来自符文之心碎片的两个新法术，以及会强化暗影的日食。", "带有重要抉择的漫画故事——结局不止一个。", "每个区域和终章都有新音乐。"]],
 u4:["宝箱、物品和每日挑战", ["关卡结束后获得宝箱：木、银、金宝箱，并显示概率。", "12件英雄物品：剑、护甲和护符，四种稀有度——在英雄界面更换。", "无尽模式每日挑战：所有人同样的规则，每日纪录和里程碑奖励。", "狗头人矿工有了新的手绘挖掘动画。"]],
 u3:['酒馆、奖杯与皮肤',['漫画：每个区域的开始和结束都有插画场景——可在地图上点击📖按钮重温。','每日任务：每天3个新任务，奖励宝石——在地图上或村庄酒馆中。','奖杯大厅：带奖励的成就。','沙漠怪物：豺狼、强盗、木乃伊、圣甲虫等。','雪地关卡新增冬季怪物：白狼、冰甲虫、冰蝎、冰霜死灵法师等。','英雄现在可升到20级，每两级换一次外观。','英雄皮肤：用王冠解锁的5种特别外观。','雾、黑暗和喷发关卡新增提示卡。']],
 ch2:['第二章',['新关卡与新波次。','新音乐。','更长的沼泽地图。','战斗中按钮更少：其余按钮在暂停时出现。']]}};
// postafiók-szövegek
const UX={hu:['Vissza','Törlés','Biztosan törlöd ezt az üzenetet?','Törlés','Mégse','Nincs üzeneted.','Mind olvasott','olvasatlan'],
en:['Back','Delete','Delete this message?','Delete','Cancel','You have no messages.','Mark all read','unread'],
de:['Zurück','Löschen','Diese Nachricht wirklich löschen?','Löschen','Abbrechen','Du hast keine Nachrichten.','Alle gelesen','ungelesen'],
es:['Volver','Borrar','¿Seguro que quieres borrar este mensaje?','Borrar','Cancelar','No tienes mensajes.','Marcar todo leído','sin leer'],
fr:['Retour','Supprimer','Supprimer ce message ?','Supprimer','Annuler','Tu n’as aucun message.','Tout marquer lu','non lu'],
it:['Indietro','Elimina','Vuoi davvero eliminare questo messaggio?','Elimina','Annulla','Non hai messaggi.','Segna tutti letti','non letto'],
pt:['Voltar','Excluir','Excluir esta mensagem?','Excluir','Cancelar','Você não tem mensagens.','Marcar tudo lido','não lida'],
nl:['Terug','Verwijderen','Dit bericht echt verwijderen?','Verwijderen','Annuleren','Je hebt geen berichten.','Alles gelezen','ongelezen'],
pl:['Wstecz','Usuń','Na pewno usunąć tę wiadomość?','Usuń','Anuluj','Nie masz wiadomości.','Oznacz wszystkie','nieprzeczytane'],
tr:['Geri','Sil','Bu mesaj silinsin mi?','Sil','Vazgeç','Hiç mesajın yok.','Tümünü okundu say','okunmamış'],
ru:['Назад','Удалить','Удалить это сообщение?','Удалить','Отмена','У тебя нет сообщений.','Прочитать все','непрочитанные'],
ja:['戻る','削除','このメッセージを削除しますか？','削除','キャンセル','メッセージはありません。','すべて既読','未読'],
ko:['뒤로','삭제','이 메시지를 삭제할까요?','삭제','취소','메시지가 없습니다.','모두 읽음','읽지 않음'],
zh:['返回','删除','确定删除这条消息吗？','删除','取消','你没有消息。','全部已读','未读']};
const LG=()=>typeof lang!=='undefined'&&TX[lang]?lang:'en';
const T=()=>TX[LG()];const X=()=>UX[LG()]||UX.en;
const seen=()=>SAVE.seen||(SAVE.seen={});
const st=()=>{const s=seen();if(!s.nwR){s.nwR={};if(s.news){const i=NEWS.findIndex(n=>n.id===s.news);NEWS.forEach((n,j)=>{if(i>=0&&j>=i)s.nwR[n.id]=1})}}s.nwD=s.nwD||{};return s};
const live=()=>NEWS.filter(n=>!st().nwD[n.id]);
const isRead=n=>!!st().nwR[n.id];
const unreadN=()=>live().filter(n=>!isRead(n)).length;
const markRead=id=>{st().nwR[id]=1;seen().news=NEWS[0].id;try{persist()}catch(e){}};
// visszatérő játékos = van már teljesített pályája; az új játékos a régi híreket olvasottnak kapja
const veteran=()=>{try{return Object.values(SAVE.levels||{}).some(l=>l&&l.cleared)}catch(e){return false}};
const fmtD=d=>{try{return new Date(d+'T12:00:00').toLocaleDateString(LG(),{year:'numeric',month:'short',day:'numeric'})}catch(e){return d}};

const box=document.createElement('div');box.id='news';box.hidden=true;
box.innerHTML='<div class="nwc"><button class="nwx" aria-label="x">✕</button><p class="nwk" id="nw-k"></p><h2 id="nw-t"></h2><div class="nwl" id="nw-l"></div><div class="nwbar" id="nw-bar"></div></div><div class="nwq" id="nw-q" hidden><div class="nwqc"><p id="nw-qt"></p><div class="nwqb"><button id="nw-qn"></button><button class="primary" id="nw-qy"></button></div></div></div>';
document.body.appendChild(box);
const css=document.createElement('style');css.textContent=`#news{position:fixed;z-index:39;inset:0;display:grid;place-items:center;background:#000a;padding:14px}#news[hidden]{display:none}
#news .nwc{--cw:min(400px,calc(100vw - 28px));width:var(--cw);aspect-ratio:760/1038;max-height:94dvh;display:flex;flex-direction:column;position:relative;color:#3a2410;padding:calc(var(--cw)*.27) calc(var(--cw)*.13) calc(var(--cw)*.15) calc(var(--cw)*.13);background:url(assets/ui/updframe.webp) 50% 50%/100% 100% no-repeat;filter:drop-shadow(0 10px 18px #000b)}
@media (max-aspect-ratio:400/560){#news .nwc{aspect-ratio:auto;height:min(94dvh,560px)}}
#news .nwx{position:absolute;right:6%;top:16%;width:32px;height:32px;min-height:0;padding:0;border-radius:50%;font:800 15px system-ui}
#news .nwk{margin:0;text-align:center;font:800 12px/1.2 system-ui;letter-spacing:.12em;text-transform:uppercase;color:#9a2a1a;min-height:14px}
#news h2{margin:2px 30px 8px;text-align:center;font-size:clamp(17px,5vw,23px);line-height:1.15;color:#3a2410;text-shadow:none}
#news .nwl{flex:1;overflow:auto;min-height:0;-webkit-mask:linear-gradient(#000 88%,#0000);mask:linear-gradient(#000 88%,#0000);padding-bottom:14px}
#news .nwe ul{margin:0;padding:0;list-style:none}#news .nwe li{display:flex;gap:8px;margin:0 0 7px;font-size:14px;line-height:1.3}#news .nwe li b{flex:0 0 22px;text-align:center;filter:saturate(1.3)}
#news .nwr{display:flex;align-items:center;gap:10px;width:100%;min-height:0;margin:0 0 7px;padding:9px 10px;text-align:left;background:#fff6dccc;border:1.5px solid #c9a66b;border-radius:10px;color:#3a2410;box-shadow:none;font:inherit}
#news .nwr.un{background:#fff2c2;border-color:#d9a52b}#news .nwr .ri{flex:0 0 40px;height:40px}#news .nwr .ri img{width:40px;height:40px;display:block;filter:drop-shadow(0 2px 3px #0006)}#news .nwr:not(.un) .ri img{filter:drop-shadow(0 2px 3px #0006) saturate(.75)}
#news .nwr .rt{flex:1;min-width:0}#news .nwr .rt b{display:block;font-size:14.5px;line-height:1.2}#news .nwr.un .rt b{color:#7a2a10}#news .nwr .rt small{font:600 11.5px system-ui;color:#8a6a40}
#news .nwr .rd{width:11px;height:11px;border-radius:50%;background:#e0402c;box-shadow:0 0 0 2px #fff3c4;flex:0 0 11px}#news .nwr:not(.un) .rd{visibility:hidden}
#news .nwmt{margin:-4px 0 10px;text-align:center;font:600 12px system-ui;color:#8a6a40}
#news .nwempty{text-align:center;margin-top:30px;color:#8a6a40;font-weight:700}
#news .nwbar{display:flex;gap:8px;justify-content:center;margin-top:6px;flex-wrap:wrap}#news .nwbar button{min-height:0;padding:8px 14px;font-size:14px}
#news .nwbar .del{background:#7a2418;color:#fff;border-color:#4a140c}
#news .nwq{position:absolute;inset:0;display:grid;place-items:center;background:#0008}#news .nwq[hidden]{display:none}
#news .nwqc{width:min(300px,86vw);background:#2a1c10;border:3px solid #d9a52b;border-radius:14px;padding:16px;color:#f6e9c8;text-align:center}
#news .nwqc p{margin:0 0 14px;font-weight:700;font-size:16px}#news .nwqb{display:flex;gap:10px;justify-content:center}#news .nwqb button{min-height:0;padding:8px 16px}
#news #nw-qy{background:#a8321f;border-color:#6a1a0e;color:#fff}
#map-msg{position:fixed;z-index:21;width:52px;height:52px;min-height:0;padding:0;border-radius:50%;display:none;background:none;border:0;box-shadow:0 5px 10px #000a}
#map-msg.on{display:block}#map-msg img{width:100%;height:100%;display:block;pointer-events:none}
#map-msg .bd{position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;padding:0 4px;box-sizing:border-box;border-radius:10px;background:#e0402c;border:2px solid #fff3c4;color:#fff;font:800 11px/16px system-ui;text-align:center;display:none}#map-msg.un .bd{display:block}`;
document.head.appendChild(css);

let OPENOK=false;{const t=new Image();t.onload=()=>{OPENOK=true};t.src='assets/ui/ic_mail_open.webp?b=1797759945'}
const $n=id=>document.getElementById(id);
let view='list',curId=null;
function body(n){const d=T()[n.id];return `<div class="nwe"><ul>${d[1].map((x,i)=>`<li><b>${n.ic[i]||'•'}</b><span>${x}</span></li>`).join('')}</ul></div>`}
function renderList(){view='list';curId=null;const L2=T(),U=X(),ls=live();
 $n('nw-k').textContent='';$n('nw-t').textContent=L2.t;
 const un=unreadN();let h=un?`<p class="nwmt">${un} ${U[7]}</p>`:'';
 if(!ls.length)h+=`<p class="nwempty">${U[5]}</p>`;
 for(const n of ls){const d=L2[n.id];if(!d)continue;h+=`<button class="nwr${isRead(n)?'':' un'}" data-id="${n.id}"><span class="ri"><img src="assets/ui/${isRead(n)&&OPENOK?'ic_mail_open':'ic_mail'}.webp" alt=""></span><span class="rt"><b>${d[0]}</b><small>${L2.k} · ${fmtD(n.d)}</small></span><span class="rd"></span></button>`}
 $n('nw-l').innerHTML=h;$n('nw-l').scrollTop=0;
 $n('nw-bar').innerHTML=(un?`<button id="nw-all">${U[6]}</button>`:'')+`<button class="primary" id="nw-ok">${L2.ok}</button>`}
function renderOne(id){const n=NEWS.find(x=>x.id===id);if(!n)return renderList();view='one';curId=id;const L2=T(),U=X();
 $n('nw-k').textContent=L2.k+' · '+fmtD(n.d);$n('nw-t').textContent=L2[id][0];$n('nw-l').innerHTML=body(n);$n('nw-l').scrollTop=0;
 $n('nw-bar').innerHTML=`<button id="nw-back">‹ ${U[0]}</button><button class="del" id="nw-del">🗑 ${U[1]}</button>`;
 markRead(id);place()}
function open(m,id){box.hidden=false;if(m==='card'||id)renderOne(id||NEWS[0].id);else renderList();place()}
function close(){box.hidden=true;$n('nw-q').hidden=true;try{sfx('click')}catch(e){}place();try{dispatchEvent(new Event('resize'))}catch(e){}}
function ask(){const U=X();$n('nw-qt').textContent=U[2];$n('nw-qy').textContent=U[3];$n('nw-qn').textContent=U[4];$n('nw-q').hidden=false}
box.addEventListener('click',e=>{const t=e.target;try{if(t.closest('button'))sfx('click')}catch(x){}
 if(t.closest('#nw-q')){if(t.closest('#nw-qy')){st().nwD[curId]=1;st().nwR[curId]=1;try{persist()}catch(x){}$n('nw-q').hidden=true;renderList();place()}
  else if(t.closest('#nw-qn')||t===$n('nw-q'))$n('nw-q').hidden=true;return}
 if(t===box||t.closest('.nwx')||t.closest('#nw-ok'))return close();
 const r=t.closest('.nwr');if(r)return renderOne(r.dataset.id);
 if(t.closest('#nw-back'))return renderList();
 if(t.closest('#nw-del'))return ask();
 if(t.closest('#nw-all')){live().forEach(n=>st().nwR[n.id]=1);try{persist()}catch(x){}renderList();place()}});

const mb=document.createElement('button');mb.id='map-msg';mb.innerHTML='<img src="assets/ui/ic_mail.webp?b=1797759945" alt=""><span class="bd"></span>';document.body.appendChild(mb);
mb.addEventListener('click',()=>{try{sfx('click')}catch(e){}open('list')});
function place(){const on=typeof screen!=='undefined'&&screen==='map';mb.classList.toggle('on',on);if(!on)return;
 const sc=document.getElementById('mapscroll');if(!sc)return;const r=sc.getBoundingClientRect();let top=r.top;
 document.querySelectorAll('#map .cmdstrip,#map .mapbar').forEach(e=>{const q=e.getBoundingClientRect();if(q.height&&q.bottom>top&&q.top<r.top+80)top=q.bottom});
 const dq=document.getElementById('map-dq'),dqOn=dq&&dq.classList.contains('on');
 mb.style.left=(r.right-66)+'px';mb.style.top=(top+10+(dqOn?66:0))+'px';
 const n=unreadN();mb.classList.toggle('un',n>0);mb.querySelector('.bd').textContent=n>9?'9+':String(n);const L2=T();mb.setAttribute('aria-label',L2.role);mb.title=L2.role}
// új frissítés: a legújabb hír egyszer magától megnyílik (csak visszatérő játékosnak)
const newest=()=>live()[0];
function auto(){if(typeof screen==='undefined'||screen!=='map'||!box.hidden)return;const n=newest();if(!n||isRead(n))return;
 if(!veteran()){live().forEach(x=>st().nwR[x.id]=1);try{persist()}catch(e){}place();return}
 open('card',n.id)}
if(typeof show==='function'){const _sh=show;show=function(){const r=_sh.apply(this,arguments);const f=()=>{try{place()}catch(e){}};f();setTimeout(f,80);setTimeout(f,420);setTimeout(()=>{try{auto()}catch(e){}},350);return r}}
addEventListener('resize',()=>{try{place()}catch(e){}});
window.NEWS={busy:()=>{if(!box.hidden)return true;if(typeof screen==='undefined'||screen!=='map')return false;const n=newest();return !!(n&&!isRead(n)&&veteran())},open,list:NEWS};
})();
