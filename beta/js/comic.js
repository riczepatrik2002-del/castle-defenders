// Képregény-jelenetek: vidékek eleje (pálya előtt) és vége (főboss után); az 1. jelenet az 1. pálya megnyerése után jön, hogy a játék azonnal induljon. Jelenetenként 3 kép, alattuk 14 nyelvű szöveg; koppintásra lapoz.
// Egyszer jelennek meg (SAVE.seen.cxN); a pályatérképen a könyv gombbal visszanézhetők.
(function(){
const START={10:3,20:5,30:7,40:9,50:11,60:13,70:16,80:19,89:22},END={0:1,9:2,19:4,29:6,39:8,49:10,59:12,64:14,69:15,74:17,79:18,84:20,87:21,89:'fin'};
// III. fejezet: 23 = A befejezés (bíztál Malgorban), 24 = B befejezés, 25 = titkos befejezés (mind a 90 pályán korona)
const NCX=25,allCrowns=()=>LEVELS.filter(l=>l.id!=='endless').every(l=>(levelSave(l.id).rank||0)>=3);
const CI={hu:['Képregény','A történet képes jeleneteit itt bármikor visszanézheted a könyv gombbal.'],en:['Comic','You can replay the story’s illustrated scenes here anytime with the book button.'],de:['Comic','Mit der Buch-Taste kannst du die Bildszenen der Geschichte jederzeit erneut ansehen.'],es:['Cómic','Con el botón del libro puedes volver a ver cuando quieras las escenas ilustradas de la historia.'],fr:['BD','Avec le bouton livre, tu peux revoir à tout moment les scènes illustrées de l’histoire.'],it:['Fumetto','Con il pulsante del libro puoi rivedere quando vuoi le scene illustrate della storia.'],pt:['Quadrinhos','Com o botão do livro você pode rever a qualquer momento as cenas ilustradas da história.'],nl:['Strip','Met de boekknop kun je de getekende scènes van het verhaal altijd opnieuw bekijken.'],pl:['Komiks','Przyciskiem z książką możesz w każdej chwili obejrzeć ilustrowane sceny z historii.'],tr:['Çizgi roman','Hikâyenin resimli sahnelerini kitap düğmesiyle istediğin zaman yeniden izleyebilirsin.'],ru:['Комикс','Кнопкой с книгой можно в любой момент пересмотреть иллюстрированные сцены истории.'],ja:['コミック','本のボタンで、物語のイラスト場面をいつでも見返せます。'],ko:['만화','책 버튼으로 이야기의 그림 장면을 언제든 다시 볼 수 있습니다.'],zh:['漫画','点击书本按钮，随时重温故事中的插画场景。']};
const UI={hu:['Koppints a folytatáshoz','Átugrás','Képregény','Még nem láttad'],en:['Tap to continue','Skip','Comic','Not seen yet'],de:['Tippen zum Fortfahren','Überspringen','Comic','Noch nicht gesehen'],es:['Toca para continuar','Saltar','Cómic','Aún no visto'],fr:['Touchez pour continuer','Passer','BD','Pas encore vu'],it:['Tocca per continuare','Salta','Fumetto','Non ancora visto'],pt:['Toque para continuar','Pular','Quadrinhos','Ainda não visto'],nl:['Tik om verder te gaan','Overslaan','Strip','Nog niet gezien'],pl:['Dotknij, aby kontynuować','Pomiń','Komiks','Jeszcze nie widziane'],tr:['Devam etmek için dokun','Geç','Çizgi roman','Henüz görülmedi'],ru:['Нажми, чтобы продолжить','Пропустить','Комикс','Ещё не видели'],ja:['タップで続ける','スキップ','コミック','まだ見ていません'],ko:['탭하여 계속','건너뛰기','만화','아직 보지 않음'],zh:['点击继续','跳过','漫画','尚未观看']};
const TX={
hu:[["Visszavertük az első goblinokat. Aznap éjjel azonban vörösre gyúlt az északi ég.","„Ez csak az előőrs volt” – suttogta Elara. – „Malgor visszatért, és megtalálta a Rúnaszívet.”","A határ menti erdőkből újabb hordák törnek elő. Most minden kardra szükség van."],
["Az ősi ligetben felébredt az Entpásztor, és ránk uszította a farkasait.","Kialudtak a rúnák a kérgén, és a hatalmas pásztor térdre rogyott.","Egy menekülő goblin térképet ejtett el. A nyíl délre mutat, a királysírok felé."],
["Karavánnal keltünk át a homoktengeren, a perzselő nap alatt.","A dűnék mögött feltűntek a régi királyok sírjai. Ott rejtőzik a rúnák másik fele.","Az égen homokból formálódott meg Malgor arca. A sivatag minden törzse a hívására gyűlt."],
["A sírkapuk előtt a Skorpiókirálynő állta utunkat mérges fullánkjával.","Elara fénye és a kardjaink végül legyőzték. A királynő a homokba zuhant.","Elkéstünk: az oltár üres. Malgor elvitte a rúnát, és a nyomai északra vezetnek."],
["Hóviharban keltünk át a hágón, a király zászlói alatt.","A jégmező közepén állt a Rúnatorony, csúcsán vörösen lüktettek Malgor rúnái.","Malgor az ablakból figyelt minket. Mellette a jégsárkánya várta a parancsát."],
["A jégsárkány mellkasában izzott a Rúnaszív. Elara oda célzott.","A sárkány lezuhant, a Rúnaszív pedig vakító fénnyel megrepedt.","Malgor ereje kialudt, és az árnyékba menekült. A Rúnaszív három darabra hasadt."],
["A Rúnaszív három szilánkja a világ három szegletébe zuhant.","„Szirka, Malgor tanítványa vadászik rájuk” – mondta Elara. – „Előbb kell odaérnünk.”","A láp mélyén a boszorkány már nyúlt is az első szilánkért."],
["A láp szívében az Ősi Hidra emelkedett ki a vízből.","Végül mindhárom feje a mocsárba hullott.","De Szirka közben elrepült az első szilánkkal. Hiába nyúltunk utána."],
["A második szilánk fénye a kristálybarlangok mélyéről dereng.","Odalent Szirka koboldjai éjjel-nappal bányásszák a sziklát.","A boszorkány a magasból figyeli őket. A sötétben pókok szövik a hálójukat."],
["A fészkénél a Kristálypók-királynő támadt ránk a fiókái seregével.","Kristályai ezer darabra törtek, és a királynő elesett.","Szirka azonban a második szilánkkal együtt eltűnt az alagútban."],
["A Tűzhegy dübörög, az égből lávakövek hullanak.","Szalamandrák és lávaelementálok másztak elő a repedésekből. A tűzesőben egymást védtük.","Szirka két szilánkkal a kráter felé kúszott. Lent a lávában izzott a harmadik, és egy sárkány árnya mozdult."],
["A Lávasárkány visszazuhant a kráter mélyére.","Szirka felsikoltott, és kihullottak a kezéből a szilánkok. Elara kettőt elkapott.","A harmadikkal a boszorkány egy árnyékkapun át eltűnt. „Ez az Árnyék Birodalma” – suttogta Elara."]],
en:[["We drove back the first goblins. But that night the northern sky turned red.","“That was only the vanguard,” Elara whispered. “Malgor has returned, and he has found the Rune Heart.”","More hordes are bursting from the border forests. Every sword is needed now."],
["In the ancient grove the Ent Shepherd awoke and set his wolves upon us.","The runes on his bark faded, and the mighty shepherd sank to his knees.","A fleeing goblin dropped a map. The arrow points south, to the royal tombs."],
["We crossed the sea of sand with a caravan under the scorching sun.","Beyond the dunes rose the tombs of the old kings. The other half of the runes lies hidden there.","Malgor’s face took shape from the sand in the sky. Every desert tribe gathered at his call."],
["At the tomb gates the Scorpion Queen blocked our way with her venomous sting.","Elara’s light and our swords finally brought her down. The queen crashed into the sand.","Too late: the altar was empty. Malgor took the rune, and his trail leads north."],
["We crossed the pass through a blizzard, under the king’s banners.","In the middle of the ice field stood the Rune Tower, Malgor’s runes pulsing red at its top.","Malgor watched us from his window. Beside him, his ice dragon awaited his command."],
["The Rune Heart glowed in the ice dragon’s chest. Elara took aim.","The dragon crashed down, and the Rune Heart cracked with a blinding light.","Malgor’s power faded and he fled into the shadows. The Rune Heart split into three pieces."],
["The three shards of the Rune Heart fell to three corners of the world.","“Szirka, Malgor’s apprentice, is hunting them,” said Elara. “We must get there first.”","Deep in the swamp, the witch was already reaching for the first shard."],
["At the heart of the swamp the Ancient Hydra rose from the water.","At last all three of its heads fell into the marsh.","But meanwhile Szirka flew off with the first shard. We reached for her in vain."],
["The light of the second shard glows from deep within the crystal caves.","Down there, Szirka’s kobolds mine the rock day and night.","The witch watches them from above. In the dark, spiders spin their webs."],
["At her nest the Crystal Spider Queen attacked us with an army of her young.","Her crystals shattered into a thousand pieces, and the queen fell.","But Szirka vanished into the tunnel with the second shard."],
["The Fire Mountain rumbles, and lava stones rain from the sky.","Salamanders and lava elementals crawled out of the cracks. We shielded each other in the rain of fire.","Szirka crawled toward the crater with two shards. Below, the third glowed in the lava, and a dragon’s shadow stirred."],
["The Lava Dragon fell back into the depths of the crater.","Szirka screamed, and the shards slipped from her hands. Elara caught two of them.","With the third, the witch vanished through a shadow gate. “That is the Shadow Realm,” Elara whispered."]],
de:[["Wir haben die ersten Goblins zurückgeschlagen. Doch in jener Nacht färbte sich der Nordhimmel rot.","„Das war nur die Vorhut“, flüsterte Elara. „Malgor ist zurück, und er hat das Runenherz gefunden.“","Aus den Grenzwäldern brechen weitere Horden hervor. Jetzt zählt jedes Schwert."],
["Im uralten Hain erwachte der Entenhirte und hetzte seine Wölfe auf uns.","Die Runen auf seiner Rinde erloschen, und der mächtige Hirte sank auf die Knie.","Ein fliehender Goblin verlor eine Karte. Der Pfeil zeigt nach Süden, zu den Königsgräbern."],
["Mit einer Karawane durchquerten wir das Sandmeer unter der sengenden Sonne.","Hinter den Dünen tauchten die Gräber der alten Könige auf. Dort liegt die andere Hälfte der Runen.","Am Himmel formte sich Malgors Gesicht aus Sand. Alle Wüstenstämme folgten seinem Ruf."],
["Vor den Grabtoren versperrte uns die Skorpionkönigin mit ihrem Giftstachel den Weg.","Elaras Licht und unsere Schwerter bezwangen sie schließlich. Die Königin stürzte in den Sand.","Zu spät: Der Altar war leer. Malgor hat die Rune genommen, und seine Spur führt nach Norden."],
["Durch einen Schneesturm überquerten wir den Pass, unter den Bannern des Königs.","Mitten im Eisfeld stand der Runenturm, an seiner Spitze pulsierten Malgors Runen rot.","Malgor beobachtete uns von seinem Fenster aus. Neben ihm wartete sein Eisdrache auf Befehle."],
["In der Brust des Eisdrachen glühte das Runenherz. Elara zielte genau dorthin.","Der Drache stürzte ab, und das Runenherz zersprang in blendendem Licht.","Malgors Macht erlosch, und er floh in die Schatten. Das Runenherz zerbrach in drei Teile."],
["Die drei Splitter des Runenherzens fielen in drei Winkel der Welt.","„Szirka, Malgors Schülerin, jagt sie“, sagte Elara. „Wir müssen schneller sein.“","Tief im Sumpf griff die Hexe bereits nach dem ersten Splitter."],
["Im Herzen des Sumpfes erhob sich die Uralte Hydra aus dem Wasser.","Schließlich fielen alle drei Köpfe in den Morast.","Doch Szirka flog derweil mit dem ersten Splitter davon. Vergeblich griffen wir nach ihr."],
["Das Licht des zweiten Splitters schimmert tief aus den Kristallhöhlen.","Dort unten graben Szirkas Kobolde Tag und Nacht im Fels.","Die Hexe beobachtet sie von oben. In der Dunkelheit spinnen Spinnen ihre Netze."],
["An ihrem Nest griff uns die Kristallspinnenkönigin mit einer Armee ihrer Jungen an.","Ihre Kristalle zersprangen in tausend Stücke, und die Königin fiel.","Doch Szirka verschwand mit dem zweiten Splitter im Tunnel."],
["Der Feuerberg grollt, und Lavasteine regnen vom Himmel.","Salamander und Lavaelementare krochen aus den Spalten. Im Feuerregen schützten wir einander.","Szirka kroch mit zwei Splittern zum Krater. Unten glühte der dritte in der Lava, und der Schatten eines Drachen regte sich."],
["Der Lavadrache stürzte zurück in die Tiefe des Kraters.","Szirka schrie auf, und die Splitter glitten ihr aus den Händen. Elara fing zwei davon.","Mit dem dritten verschwand die Hexe durch ein Schattentor. „Das ist das Schattenreich“, flüsterte Elara."]],
es:[["Rechazamos a los primeros goblins. Pero esa noche el cielo del norte se tiñó de rojo.","«Solo era la avanzadilla», susurró Elara. «Malgor ha vuelto y ha encontrado el Corazón de las Runas».","De los bosques fronterizos surgen más hordas. Ahora cada espada cuenta."],
["En la arboleda ancestral despertó el Pastor Ent y lanzó sus lobos contra nosotros.","Las runas de su corteza se apagaron y el poderoso pastor cayó de rodillas.","Un goblin en fuga dejó caer un mapa. La flecha apunta al sur, a las tumbas reales."],
["Cruzamos el mar de arena con una caravana bajo un sol abrasador.","Tras las dunas aparecieron las tumbas de los antiguos reyes. Allí se oculta la otra mitad de las runas.","En el cielo, el rostro de Malgor tomó forma con la arena. Todas las tribus del desierto acudieron a su llamada."],
["Ante las puertas de la tumba, la Reina Escorpión nos cerró el paso con su aguijón venenoso.","La luz de Elara y nuestras espadas al fin la derrotaron. La reina se desplomó en la arena.","Demasiado tarde: el altar estaba vacío. Malgor se llevó la runa y su rastro lleva al norte."],
["Cruzamos el paso en medio de una ventisca, bajo los estandartes del rey.","En medio del campo de hielo se alzaba la Torre Rúnica, con las runas de Malgor latiendo en rojo en su cima.","Malgor nos observaba desde su ventana. A su lado, su dragón de hielo esperaba sus órdenes."],
["En el pecho del dragón de hielo brillaba el Corazón de las Runas. Elara apuntó allí.","El dragón se desplomó y el Corazón de las Runas se agrietó con una luz cegadora.","El poder de Malgor se apagó y huyó a las sombras. El Corazón de las Runas se partió en tres pedazos."],
["Los tres fragmentos del Corazón de las Runas cayeron en tres rincones del mundo.","«Szirka, la aprendiz de Malgor, los está buscando», dijo Elara. «Tenemos que llegar antes».","En lo profundo del pantano, la bruja ya alargaba la mano hacia el primer fragmento."],
["En el corazón del pantano, la Hidra Ancestral surgió del agua.","Por fin, sus tres cabezas cayeron al lodazal.","Pero mientras tanto Szirka se fue volando con el primer fragmento. Intentamos alcanzarla en vano."],
["La luz del segundo fragmento brilla desde lo más hondo de las cuevas de cristal.","Allí abajo, los kobolds de Szirka excavan la roca día y noche.","La bruja los vigila desde lo alto. En la oscuridad, las arañas tejen sus redes."],
["Junto a su nido, la Reina Araña de Cristal nos atacó con un ejército de crías.","Sus cristales estallaron en mil pedazos y la reina cayó.","Pero Szirka desapareció en el túnel con el segundo fragmento."],
["La Montaña de Fuego retumba y del cielo llueven piedras de lava.","Salamandras y elementales de lava salieron de las grietas. Bajo la lluvia de fuego nos protegimos unos a otros.","Szirka trepó hacia el cráter con dos fragmentos. Abajo, el tercero brillaba en la lava y la sombra de un dragón se movió."],
["El Dragón de Lava se hundió de nuevo en las profundidades del cráter.","Szirka gritó y los fragmentos se le escaparon de las manos. Elara atrapó dos.","Con el tercero, la bruja desapareció por un portal de sombras. «Es el Reino de las Sombras», susurró Elara."]],
fr:[["Nous avons repoussé les premiers gobelins. Mais cette nuit-là, le ciel du nord devint rouge.","« Ce n’était que l’avant-garde », murmura Elara. « Malgor est de retour, et il a trouvé le Cœur des Runes. »","D’autres hordes jaillissent des forêts frontalières. Chaque épée compte désormais."],
["Dans le bosquet ancestral, le Berger des Ents s’éveilla et lâcha ses loups sur nous.","Les runes de son écorce s’éteignirent et le puissant berger tomba à genoux.","Un gobelin en fuite laissa tomber une carte. La flèche pointe vers le sud, vers les tombeaux royaux."],
["Nous avons traversé la mer de sable en caravane, sous un soleil brûlant.","Derrière les dunes apparurent les tombeaux des anciens rois. L’autre moitié des runes y est cachée.","Dans le ciel, le visage de Malgor se forma dans le sable. Toutes les tribus du désert répondirent à son appel."],
["Devant les portes du tombeau, la Reine Scorpion nous barra la route avec son dard venimeux.","La lumière d’Elara et nos épées finirent par la vaincre. La reine s’écroula dans le sable.","Trop tard : l’autel était vide. Malgor a pris la rune, et sa piste mène au nord."],
["Nous avons franchi le col dans le blizzard, sous les bannières du roi.","Au milieu du champ de glace se dressait la Tour des Runes, les runes de Malgor pulsant en rouge à son sommet.","Malgor nous observait depuis sa fenêtre. À ses côtés, son dragon de glace attendait ses ordres."],
["Le Cœur des Runes brillait dans la poitrine du dragon de glace. Elara visa juste là.","Le dragon s’écrasa, et le Cœur des Runes se fendit dans une lumière aveuglante.","Le pouvoir de Malgor s’éteignit et il s’enfuit dans les ombres. Le Cœur des Runes se brisa en trois morceaux."],
["Les trois éclats du Cœur des Runes tombèrent aux trois coins du monde.","« Szirka, l’apprentie de Malgor, les traque », dit Elara. « Nous devons arriver avant elle. »","Au fond du marais, la sorcière tendait déjà la main vers le premier éclat."],
["Au cœur du marais, l’Hydre Ancestrale surgit des eaux.","Enfin, ses trois têtes tombèrent dans la vase.","Mais pendant ce temps, Szirka s’envola avec le premier éclat. Nous avons tenté de la retenir, en vain."],
["La lumière du deuxième éclat luit au plus profond des grottes de cristal.","Là-dessous, les kobolds de Szirka creusent la roche jour et nuit.","La sorcière les surveille d’en haut. Dans l’obscurité, les araignées tissent leurs toiles."],
["Près de son nid, la Reine Araignée de Cristal nous attaqua avec une armée de petits.","Ses cristaux volèrent en mille éclats, et la reine tomba.","Mais Szirka disparut dans le tunnel avec le deuxième éclat."],
["La Montagne de Feu gronde, et des pierres de lave pleuvent du ciel.","Salamandres et élémentaires de lave sortirent des failles. Sous la pluie de feu, nous nous sommes protégés les uns les autres.","Szirka rampait vers le cratère avec deux éclats. En bas, le troisième brillait dans la lave, et l’ombre d’un dragon remua."],
["Le Dragon de Lave retomba dans les profondeurs du cratère.","Szirka hurla, et les éclats lui glissèrent des mains. Elara en attrapa deux.","Avec le troisième, la sorcière disparut par un portail d’ombre. « C’est le Royaume des Ombres », murmura Elara."]],
it:[["Abbiamo respinto i primi goblin. Ma quella notte il cielo del nord divenne rosso.","«Era solo l’avanguardia», sussurrò Elara. «Malgor è tornato e ha trovato il Cuore delle Rune».","Altre orde sbucano dalle foreste di confine. Ora ogni spada conta."],
["Nel boschetto antico si risvegliò il Pastore degli Ent e ci scagliò contro i suoi lupi.","Le rune sulla sua corteccia si spensero e il possente pastore cadde in ginocchio.","Un goblin in fuga lasciò cadere una mappa. La freccia punta a sud, verso le tombe reali."],
["Attraversammo il mare di sabbia con una carovana sotto un sole cocente.","Oltre le dune apparvero le tombe degli antichi re. Lì è nascosta l’altra metà delle rune.","Nel cielo il volto di Malgor prese forma dalla sabbia. Tutte le tribù del deserto risposero al suo richiamo."],
["Davanti alle porte della tomba, la Regina Scorpione ci sbarrò la strada con il suo pungiglione velenoso.","La luce di Elara e le nostre spade alla fine la sconfissero. La regina crollò nella sabbia.","Troppo tardi: l’altare era vuoto. Malgor ha preso la runa e le sue tracce portano a nord."],
["Attraversammo il passo in una tormenta, sotto i vessilli del re.","In mezzo al campo di ghiaccio sorgeva la Torre delle Rune, con le rune di Malgor che pulsavano rosse in cima.","Malgor ci osservava dalla sua finestra. Accanto a lui, il suo drago di ghiaccio attendeva ordini."],
["Nel petto del drago di ghiaccio brillava il Cuore delle Rune. Elara mirò proprio lì.","Il drago precipitò e il Cuore delle Rune si incrinò in una luce accecante.","Il potere di Malgor si spense e lui fuggì nelle ombre. Il Cuore delle Rune si spezzò in tre parti."],
["I tre frammenti del Cuore delle Rune caddero in tre angoli del mondo.","«Szirka, l’apprendista di Malgor, dà loro la caccia», disse Elara. «Dobbiamo arrivare prima noi».","Nel profondo della palude, la strega stava già allungando la mano verso il primo frammento."],
["Nel cuore della palude, l’Antica Idra emerse dall’acqua.","Alla fine tutte e tre le teste caddero nel pantano.","Ma intanto Szirka volò via con il primo frammento. Cercammo di afferrarla, invano."],
["La luce del secondo frammento brilla dal profondo delle grotte di cristallo.","Laggiù i coboldi di Szirka scavano la roccia giorno e notte.","La strega li osserva dall’alto. Nel buio, i ragni tessono le loro tele."],
["Presso il suo nido, la Regina Ragno di Cristallo ci attaccò con un esercito di piccoli.","I suoi cristalli andarono in mille pezzi e la regina cadde.","Ma Szirka sparì nel tunnel con il secondo frammento."],
["La Montagna di Fuoco rimbomba e dal cielo piovono pietre di lava.","Salamandre ed elementali di lava strisciarono fuori dalle crepe. Sotto la pioggia di fuoco ci proteggemmo a vicenda.","Szirka strisciava verso il cratere con due frammenti. Sotto, il terzo brillava nella lava e l’ombra di un drago si mosse."],
["Il Drago di Lava ricadde nelle profondità del cratere.","Szirka urlò e i frammenti le scivolarono dalle mani. Elara ne afferrò due.","Con il terzo, la strega svanì attraverso un portale d’ombra. «È il Regno delle Ombre», sussurrò Elara."]],
pt:[["Repelimos os primeiros goblins. Mas, naquela noite, o céu do norte ficou vermelho.","“Era só a vanguarda”, sussurrou Elara. “Malgor voltou e encontrou o Coração das Runas.”","Mais hordas saem das florestas da fronteira. Agora cada espada conta."],
["No bosque ancestral, o Pastor Ent despertou e lançou seus lobos contra nós.","As runas da sua casca se apagaram, e o poderoso pastor caiu de joelhos.","Um goblin em fuga deixou cair um mapa. A seta aponta para o sul, para as tumbas reais."],
["Atravessamos o mar de areia com uma caravana sob um sol escaldante.","Atrás das dunas surgiram as tumbas dos antigos reis. Ali está escondida a outra metade das runas.","No céu, o rosto de Malgor tomou forma na areia. Todas as tribos do deserto atenderam ao seu chamado."],
["Diante dos portões da tumba, a Rainha Escorpião bloqueou nosso caminho com seu ferrão venenoso.","A luz de Elara e nossas espadas enfim a derrotaram. A rainha desabou na areia.","Tarde demais: o altar estava vazio. Malgor levou a runa, e seu rastro segue para o norte."],
["Atravessamos o desfiladeiro numa nevasca, sob os estandartes do rei.","No meio do campo de gelo erguia-se a Torre Rúnica, com as runas de Malgor pulsando em vermelho no topo.","Malgor nos observava da janela. Ao seu lado, seu dragão de gelo aguardava ordens."],
["No peito do dragão de gelo brilhava o Coração das Runas. Elara mirou ali.","O dragão despencou, e o Coração das Runas rachou numa luz ofuscante.","O poder de Malgor se apagou e ele fugiu para as sombras. O Coração das Runas se partiu em três pedaços."],
["Os três fragmentos do Coração das Runas caíram em três cantos do mundo.","“Szirka, a aprendiz de Malgor, está caçando os fragmentos”, disse Elara. “Precisamos chegar antes.”","No fundo do pântano, a bruxa já estendia a mão para o primeiro fragmento."],
["No coração do pântano, a Hidra Ancestral emergiu da água.","Por fim, suas três cabeças tombaram no lodaçal.","Mas, enquanto isso, Szirka voou para longe com o primeiro fragmento. Tentamos alcançá-la em vão."],
["A luz do segundo fragmento brilha do fundo das cavernas de cristal.","Lá embaixo, os kobolds de Szirka escavam a rocha dia e noite.","A bruxa os vigia do alto. Na escuridão, aranhas tecem suas teias."],
["Junto ao seu ninho, a Rainha Aranha de Cristal nos atacou com um exército de filhotes.","Seus cristais se partiram em mil pedaços, e a rainha caiu.","Mas Szirka sumiu no túnel com o segundo fragmento."],
["A Montanha de Fogo ruge, e pedras de lava chovem do céu.","Salamandras e elementais de lava saíram das fendas. Sob a chuva de fogo, protegemos uns aos outros.","Szirka rastejava até a cratera com dois fragmentos. Lá embaixo, o terceiro brilhava na lava, e a sombra de um dragão se mexeu."],
["O Dragão de Lava caiu de volta nas profundezas da cratera.","Szirka gritou, e os fragmentos escaparam de suas mãos. Elara pegou dois.","Com o terceiro, a bruxa sumiu por um portal de sombras. “É o Reino das Sombras”, sussurrou Elara."]],
nl:[["We hebben de eerste goblins teruggedreven. Maar die nacht kleurde de noordelijke hemel rood.","‘Dat was alleen de voorhoede,’ fluisterde Elara. ‘Malgor is terug, en hij heeft het Runenhart gevonden.’","Uit de grensbossen stormen nog meer hordes. Nu telt elk zwaard."],
["In het oeroude bosje ontwaakte de Entherder en hij hitste zijn wolven op ons af.","De runen op zijn schors doofden en de machtige herder zakte door zijn knieën.","Een vluchtende goblin liet een kaart vallen. De pijl wijst naar het zuiden, naar de koningsgraven."],
["Met een karavaan staken we de zandzee over onder een brandende zon.","Achter de duinen verschenen de graven van de oude koningen. Daar ligt de andere helft van de runen verborgen.","Aan de hemel vormde het zand Malgors gezicht. Alle woestijnstammen gaven gehoor aan zijn roep."],
["Voor de grafpoorten versperde de Schorpioenkoningin ons de weg met haar giftige angel.","Elara’s licht en onze zwaarden versloegen haar uiteindelijk. De koningin stortte neer in het zand.","Te laat: het altaar was leeg. Malgor heeft de rune meegenomen, en zijn spoor leidt naar het noorden."],
["Door een sneeuwstorm trokken we over de pas, onder de banieren van de koning.","Midden in het ijsveld stond de Runentoren, met Malgors runen rood pulserend op de top.","Malgor bekeek ons vanuit zijn raam. Naast hem wachtte zijn ijsdraak op bevelen."],
["In de borst van de ijsdraak gloeide het Runenhart. Elara mikte precies daarop.","De draak stortte neer en het Runenhart barstte met een verblindend licht.","Malgors macht doofde en hij vluchtte de schaduwen in. Het Runenhart brak in drie stukken."],
["De drie scherven van het Runenhart vielen in drie uithoeken van de wereld.","‘Szirka, Malgors leerling, jaagt erop,’ zei Elara. ‘We moeten er eerder zijn.’","Diep in het moeras reikte de heks al naar de eerste scherf."],
["In het hart van het moeras rees de Oeroude Hydra op uit het water.","Ten slotte vielen alle drie de koppen in het slijk.","Maar intussen vloog Szirka weg met de eerste scherf. Tevergeefs probeerden we haar te grijpen."],
["Het licht van de tweede scherf schemert diep uit de kristalgrotten.","Daar beneden hakken Szirka’s kobolds dag en nacht in de rots.","De heks houdt ze van bovenaf in de gaten. In het donker spinnen spinnen hun webben."],
["Bij haar nest viel de Kristalspinkoningin ons aan met een leger van haar jongen.","Haar kristallen spatten in duizend stukken uiteen, en de koningin viel.","Maar Szirka verdween met de tweede scherf in de tunnel."],
["De Vuurberg rommelt en er regenen lavastenen uit de lucht.","Salamanders en lava-elementalen kropen uit de spleten. In de vuurregen beschermden we elkaar.","Szirka kroop met twee scherven naar de krater. Beneden gloeide de derde in de lava, en de schaduw van een draak bewoog."],
["De Lavadraak stortte terug in de diepte van de krater.","Szirka gilde en de scherven glipten uit haar handen. Elara ving er twee.","Met de derde verdween de heks door een schaduwpoort. ‘Dat is het Schaduwrijk,’ fluisterde Elara."]],
pl:[["Odparliśmy pierwsze gobliny. Ale tej nocy północne niebo zapłonęło czerwienią.","„To była tylko straż przednia” – szepnęła Elara. – „Malgor powrócił i odnalazł Serce Run”.","Z przygranicznych lasów wypadają kolejne hordy. Teraz liczy się każdy miecz."],
["W pradawnym gaju przebudził się Pasterz Entów i poszczuł na nas swoje wilki.","Runy na jego korze zgasły, a potężny pasterz padł na kolana.","Uciekający goblin upuścił mapę. Strzałka wskazuje południe, królewskie grobowce."],
["Z karawaną przemierzyliśmy morze piasku w palącym słońcu.","Za wydmami ukazały się grobowce dawnych królów. Tam ukryta jest druga połowa run.","Na niebie z piasku uformowała się twarz Malgora. Wszystkie plemiona pustyni odpowiedziały na jego wezwanie."],
["Przed bramami grobowca Królowa Skorpionów zagrodziła nam drogę jadowitym żądłem.","Światło Elary i nasze miecze w końcu ją pokonały. Królowa runęła w piasek.","Za późno: ołtarz był pusty. Malgor zabrał runę, a jego ślad prowadzi na północ."],
["Przez śnieżycę przeprawiliśmy się przez przełęcz, pod sztandarami króla.","Pośrodku lodowego pola wznosiła się Runiczna Wieża, a na jej szczycie pulsowały czerwienią runy Malgora.","Malgor obserwował nas z okna. Obok niego jego lodowy smok czekał na rozkazy."],
["W piersi lodowego smoka jarzyło się Serce Run. Elara wycelowała właśnie tam.","Smok runął, a Serce Run pękło w oślepiającym blasku.","Moc Malgora zgasła i uciekł w cienie. Serce Run rozpadło się na trzy części."],
["Trzy odłamki Serca Run spadły w trzy zakątki świata.","„Szirka, uczennica Malgora, na nie poluje” – rzekła Elara. – „Musimy być pierwsi”.","W głębi bagien wiedźma już sięgała po pierwszy odłamek."],
["W sercu bagien z wody wynurzyła się Pradawna Hydra.","W końcu wszystkie trzy głowy opadły w błoto.","Ale tymczasem Szirka odleciała z pierwszym odłamkiem. Na próżno próbowaliśmy ją złapać."],
["Światło drugiego odłamka połyskuje z głębi kryształowych jaskiń.","Tam w dole kobold Szirki kują skałę dniem i nocą.","Wiedźma obserwuje ich z góry. W ciemności pająki tkają sieci."],
["Przy swoim gnieździe Kryształowa Królowa Pająków zaatakowała nas z armią młodych.","Jej kryształy rozprysły się na tysiąc kawałków, a królowa padła.","Lecz Szirka zniknęła w tunelu z drugim odłamkiem."],
["Ognista Góra huczy, a z nieba spadają lawowe kamienie.","Z rozpadlin wypełzły salamandry i żywiołaki lawy. W ognistym deszczu osłanialiśmy się nawzajem.","Szirka pełzła ku kraterowi z dwoma odłamkami. W dole, w lawie, jarzył się trzeci, a cień smoka się poruszył."],
["Lawowy Smok runął z powrotem w głąb krateru.","Szirka krzyknęła, a odłamki wypadły jej z rąk. Elara złapała dwa.","Z trzecim wiedźma zniknęła w bramie cieni. „To Królestwo Cieni” – szepnęła Elara."]],
tr:[["İlk goblinleri püskürttük. Ama o gece kuzey göğü kızıla boyandı.","“Bu yalnızca öncü birlikti,” diye fısıldadı Elara. “Malgor geri döndü ve Rün Kalbi’ni buldu.”","Sınır ormanlarından yeni sürüler fırlıyor. Artık her kılıç önemli."],
["Kadim korulukta Ent Çobanı uyandı ve kurtlarını üzerimize saldı.","Kabuğundaki rünler söndü ve kudretli çoban dizlerinin üstüne çöktü.","Kaçan bir goblin bir harita düşürdü. Ok güneyi, kraliyet mezarlarını gösteriyor."],
["Kavurucu güneşin altında bir kervanla kum denizini geçtik.","Kum tepelerinin ardında eski kralların mezarları belirdi. Rünlerin diğer yarısı orada saklı.","Gökyüzünde Malgor’un yüzü kumdan şekillendi. Çölün bütün kabileleri onun çağrısına koştu."],
["Mezar kapılarının önünde Akrep Kraliçe zehirli iğnesiyle yolumuzu kesti.","Elara’nın ışığı ve kılıçlarımız sonunda onu yendi. Kraliçe kumlara yığıldı.","Çok geç kaldık: sunak boştu. Malgor rünü almış, izleri kuzeye gidiyor."],
["Kralın sancakları altında, tipinin içinden geçidi aştık.","Buz ovasının ortasında Rün Kulesi yükseliyordu; tepesinde Malgor’un rünleri kızıl kızıl atıyordu.","Malgor penceresinden bizi izliyordu. Yanında buz ejderhası emirlerini bekliyordu."],
["Buz ejderhasının göğsünde Rün Kalbi parlıyordu. Elara tam oraya nişan aldı.","Ejderha yere çakıldı ve Rün Kalbi kör edici bir ışıkla çatladı.","Malgor’un gücü söndü ve gölgelere kaçtı. Rün Kalbi üç parçaya bölündü."],
["Rün Kalbi’nin üç parçası dünyanın üç köşesine düştü.","“Malgor’un çırağı Szirka onların peşinde,” dedi Elara. “Ondan önce varmalıyız.”","Bataklığın derinliklerinde cadı ilk parçaya çoktan uzanıyordu."],
["Bataklığın kalbinde Kadim Hidra sudan yükseldi.","Sonunda üç başı da çamura düştü.","Ama bu arada Szirka ilk parçayla uçup gitti. Onu yakalamaya çalıştık, boşuna."],
["İkinci parçanın ışığı kristal mağaraların derinliklerinden parlıyor.","Aşağıda Szirka’nın koboldları gece gündüz kayayı kazıyor.","Cadı onları yukarıdan izliyor. Karanlıkta örümcekler ağlarını örüyor."],
["Yuvasının başında Kristal Örümcek Kraliçe yavrularından bir orduyla üzerimize saldırdı.","Kristalleri bin parçaya ayrıldı ve kraliçe yere serildi.","Ama Szirka ikinci parçayla tünelde kayboldu."],
["Ateş Dağı gürlüyor, gökten lav taşları yağıyor.","Çatlaklardan semenderler ve lav elementalleri çıktı. Ateş yağmurunda birbirimizi koruduk.","Szirka iki parçayla kratere doğru süründü. Aşağıda üçüncüsü lavın içinde parlıyordu ve bir ejderhanın gölgesi kıpırdadı."],
["Lav Ejderhası kraterin derinliklerine geri düştü.","Szirka çığlık attı ve parçalar elinden kaydı. Elara ikisini yakaladı.","Cadı üçüncüsüyle bir gölge kapısından geçip kayboldu. “Bu Gölge Diyarı,” diye fısıldadı Elara."]],
ru:[["Мы отбили первых гоблинов. Но той ночью северное небо стало красным.","«Это был лишь передовой отряд, — прошептала Элара. — Малгор вернулся, и он нашёл Сердце Рун».","Из приграничных лесов хлынули новые орды. Теперь на счету каждый меч."],
["В древней роще пробудился Пастырь энтов и натравил на нас своих волков.","Руны на его коре погасли, и могучий пастырь рухнул на колени.","Убегающий гоблин обронил карту. Стрелка указывает на юг, к царским гробницам."],
["С караваном мы пересекли море песка под палящим солнцем.","За дюнами показались гробницы древних царей. Там спрятана вторая половина рун.","В небе из песка сложилось лицо Малгора. Все племена пустыни откликнулись на его зов."],
["У врат гробницы Королева скорпионов преградила нам путь ядовитым жалом.","Свет Элары и наши мечи наконец одолели её. Королева рухнула в песок.","Слишком поздно: алтарь пуст. Малгор забрал руну, и его след ведёт на север."],
["Сквозь метель мы перешли перевал под знамёнами короля.","Посреди ледяного поля стояла Башня Рун, на её вершине красным пульсировали руны Малгора.","Малгор наблюдал за нами из окна. Рядом его ледяной дракон ждал приказа."],
["В груди ледяного дракона пылало Сердце Рун. Элара прицелилась прямо туда.","Дракон рухнул, и Сердце Рун треснуло в ослепительной вспышке.","Сила Малгора угасла, и он бежал в тени. Сердце Рун раскололось на три части."],
["Три осколка Сердца Рун упали в три уголка мира.","«За ними охотится Сирка, ученица Малгора, — сказала Элара. — Мы должны успеть первыми».","В глубине болота ведьма уже тянулась к первому осколку."],
["В сердце болота из воды поднялась Древняя гидра.","Наконец все три её головы упали в трясину.","Но тем временем Сирка улетела с первым осколком. Мы тщетно пытались её схватить."],
["Свет второго осколка мерцает из глубины хрустальных пещер.","Там внизу кобольды Сирки день и ночь долбят скалу.","Ведьма следит за ними сверху. Во тьме пауки плетут свои сети."],
["У своего гнезда Хрустальная королева пауков напала на нас с армией детёнышей.","Её кристаллы разлетелись на тысячу осколков, и королева пала.","Но Сирка скрылась в туннеле со вторым осколком."],
["Огненная гора грохочет, с неба сыплются лавовые камни.","Из трещин выползли саламандры и лавовые элементали. Под огненным дождём мы прикрывали друг друга.","Сирка ползла к кратеру с двумя осколками. Внизу в лаве светился третий, и шевельнулась тень дракона."],
["Лавовый дракон рухнул обратно в глубину кратера.","Сирка закричала, и осколки выскользнули из её рук. Элара поймала два.","С третьим ведьма исчезла в теневых вратах. «Это Царство Теней», — прошептала Элара."]],
ja:[["最初のゴブリンたちは撃退した。だがその夜、北の空が赤く染まった。","「今のは先遣隊にすぎない」とエララはささやいた。「マルゴルが戻ってきた。そしてルーンの心臓を見つけたのよ」","国境の森から次々と大群があふれ出している。今こそすべての剣が必要だ。"],
["古き林でエントの牧者が目覚め、狼たちをけしかけてきた。","樹皮のルーンが消え、偉大な牧者はひざをついた。","逃げるゴブリンが地図を落とした。矢印は南、王たちの墓を指している。"],
["焼けつく太陽の下、キャラバンで砂の海を越えた。","砂丘の向こうに古き王たちの墓が現れた。ルーンのもう半分はそこに眠っている。","空に砂でマルゴルの顔が浮かび上がった。砂漠の部族はみな彼の呼びかけに集まった。"],
["墓の門の前で、サソリの女王が毒針で行く手をはばんだ。","エララの光と我らの剣がついに彼女を倒した。女王は砂の上に崩れ落ちた。","遅かった。祭壇は空だった。マルゴルがルーンを持ち去り、その足跡は北へ続いている。"],
["王の旗のもと、吹雪の中で峠を越えた。","氷原の真ん中にルーンの塔がそびえ、その頂でマルゴルのルーンが赤く脈打っていた。","マルゴルは窓から我らを見ていた。そのかたわらで氷竜が命令を待っていた。"],
["氷竜の胸でルーンの心臓が輝いていた。エララはそこを狙った。","竜は墜ち、ルーンの心臓はまばゆい光とともにひび割れた。","マルゴルの力は消え、彼は影の中へ逃げた。ルーンの心臓は三つに割れた。"],
["ルーンの心臓の三つのかけらが、世界の三つの果てに落ちた。","「マルゴルの弟子シルカがかけらを狙っている」とエララは言った。「先に着かなければ」","沼の奥深くで、魔女はすでに最初のかけらに手を伸ばしていた。"],
["沼の中心で、古のヒドラが水の中から現れた。","ついに三つの首すべてが沼に沈んだ。","だがその間に、シルカは最初のかけらを持って飛び去った。手を伸ばしたが、届かなかった。"],
["二つ目のかけらの光が、水晶の洞窟の奥深くから輝いている。","その下で、シルカのコボルトたちが昼も夜も岩を掘っている。","魔女は高みから彼らを見張っている。闇の中ではクモが巣を張っている。"],
["巣のそばで、水晶グモの女王が子グモの大群とともに襲いかかってきた。","その水晶は千のかけらに砕け、女王は倒れた。","だがシルカは二つ目のかけらを持ってトンネルの奥へ消えた。"],
["炎の山がとどろき、空から溶岩の石が降ってくる。","割れ目からサラマンダーと溶岩の精霊がはい出てきた。火の雨の中、我らは互いを守った。","シルカは二つのかけらを手に火口へとはい上がった。下の溶岩では三つ目が輝き、竜の影がうごめいた。"],
["溶岩竜は火口の奥深くへと落ちていった。","シルカが叫び、かけらが手からこぼれ落ちた。エララはそのうち二つをつかんだ。","三つ目を持って、魔女は影の門の向こうへ消えた。「あれは影の王国よ」とエララはささやいた。"]],
ko:[["우리는 첫 고블린들을 물리쳤다. 하지만 그날 밤, 북쪽 하늘이 붉게 물들었다.","\"그건 선발대일 뿐이야.\" 엘라라가 속삭였다. \"말고르가 돌아왔고, 룬의 심장을 찾아냈어.\"","국경의 숲에서 더 많은 무리가 쏟아져 나온다. 이제 모든 검이 필요하다."],
["고대의 숲에서 엔트 목자가 깨어나 늑대들을 우리에게 풀었다.","껍질의 룬이 꺼지고, 거대한 목자는 무릎을 꿇었다.","도망치던 고블린이 지도를 떨어뜨렸다. 화살표는 남쪽, 왕들의 무덤을 가리킨다."],
["불타는 태양 아래 대상과 함께 모래 바다를 건넜다.","모래 언덕 너머로 옛 왕들의 무덤이 나타났다. 룬의 나머지 절반이 그곳에 숨겨져 있다.","하늘에 모래로 말고르의 얼굴이 떠올랐다. 사막의 모든 부족이 그의 부름에 모여들었다."],
["무덤 문 앞에서 전갈 여왕이 독침으로 우리의 길을 막았다.","엘라라의 빛과 우리의 검이 마침내 그녀를 쓰러뜨렸다. 여왕은 모래 위로 무너졌다.","너무 늦었다. 제단은 비어 있었다. 말고르가 룬을 가져갔고, 그의 흔적은 북쪽으로 이어진다."],
["왕의 깃발 아래, 눈보라를 뚫고 고개를 넘었다.","얼음 벌판 한가운데 룬의 탑이 서 있었고, 꼭대기에서 말고르의 룬이 붉게 맥박쳤다.","말고르는 창문에서 우리를 지켜보았다. 그 곁에서 얼음 용이 명령을 기다렸다."],
["얼음 용의 가슴에서 룬의 심장이 빛나고 있었다. 엘라라는 그곳을 겨냥했다.","용이 추락하고, 룬의 심장이 눈부신 빛과 함께 갈라졌다.","말고르의 힘은 사라졌고 그는 그림자 속으로 달아났다. 룬의 심장은 세 조각으로 쪼개졌다."],
["룬의 심장의 세 조각이 세상의 세 끝으로 떨어졌다.","\"말고르의 제자 시르카가 조각을 쫓고 있어.\" 엘라라가 말했다. \"우리가 먼저 가야 해.\"","늪 깊은 곳에서 마녀는 이미 첫 번째 조각에 손을 뻗고 있었다."],
["늪의 심장부에서 고대 히드라가 물 위로 솟아올랐다.","마침내 세 머리가 모두 늪 속으로 쓰러졌다.","하지만 그사이 시르카가 첫 번째 조각을 들고 날아가 버렸다. 손을 뻗었지만 소용없었다."],
["두 번째 조각의 빛이 수정 동굴 깊은 곳에서 은은히 빛난다.","그 아래에서 시르카의 코볼트들이 밤낮으로 바위를 캔다.","마녀는 높은 곳에서 그들을 지켜본다. 어둠 속에서 거미들이 거미줄을 친다."],
["둥지 곁에서 수정 거미 여왕이 새끼 거미 군단과 함께 우리를 덮쳤다.","그녀의 수정은 천 조각으로 부서졌고, 여왕은 쓰러졌다.","하지만 시르카는 두 번째 조각을 들고 터널 속으로 사라졌다."],
["불의 산이 울리고, 하늘에서 용암 돌이 쏟아진다.","갈라진 틈에서 도롱뇽과 용암 정령이 기어 나왔다. 불비 속에서 우리는 서로를 지켰다.","시르카는 두 조각을 들고 분화구로 기어올랐다. 아래 용암 속에서 세 번째 조각이 빛났고, 용의 그림자가 꿈틀거렸다."],
["용암 용이 분화구 깊은 곳으로 다시 떨어졌다.","시르카가 비명을 지르자 조각들이 손에서 빠져나갔다. 엘라라가 그중 둘을 붙잡았다.","마녀는 세 번째 조각을 들고 그림자 문 너머로 사라졌다. \"저건 그림자 왕국이야.\" 엘라라가 속삭였다."]],
zh:[["我们击退了第一批哥布林。但那天夜里，北方的天空被染成了血红。","“那只是先锋，”艾拉拉低声说，“马尔戈回来了，而且他找到了符文之心。”","更多的大军正从边境森林中涌出。如今每一把剑都至关重要。"],
["在古老的林地中，树人牧者苏醒，驱使狼群向我们扑来。","他树皮上的符文渐渐熄灭，强大的牧者跪倒在地。","一个逃跑的哥布林掉落了一张地图。箭头指向南方的王陵。"],
["我们随商队在烈日下穿越沙海。","沙丘后方出现了古代国王的陵墓。符文的另一半就藏在那里。","天空中，沙尘凝聚成马尔戈的面孔。沙漠中的所有部落都响应了他的召唤。"],
["在陵墓大门前，蝎后用毒刺挡住了我们的去路。","艾拉拉的光芒和我们的剑终于击败了她。蝎后轰然倒在沙中。","来晚了：祭坛已经空了。马尔戈拿走了符文，他的踪迹通向北方。"],
["我们在国王的旗帜下，顶着暴风雪翻越山口。","冰原中央矗立着符文之塔，塔顶上马尔戈的符文闪烁着红光。","马尔戈在窗边注视着我们。他身旁的冰龙正等候着命令。"],
["符文之心在冰龙的胸口闪耀。艾拉拉瞄准了那里。","冰龙坠落，符文之心在耀眼的光芒中裂开。","马尔戈的力量消散，他逃入了阴影之中。符文之心碎成了三块。"],
["符文之心的三块碎片坠落到世界的三个角落。","“马尔戈的学徒希尔卡正在追寻碎片，”艾拉拉说，“我们必须抢先一步。”","在沼泽深处，女巫已经把手伸向了第一块碎片。"],
["在沼泽的中心，远古九头蛇从水中升起。","最终，它的三个头颅全都倒进了泥沼。","可就在这时，希尔卡带着第一块碎片飞走了。我们伸手去抓，却已来不及。"],
["第二块碎片的光芒从水晶洞窟深处隐隐透出。","在下面，希尔卡的狗头人日夜不停地开凿岩石。","女巫在高处监视着他们。黑暗中，蜘蛛正在结网。"],
["在巢穴旁，水晶蛛后带着成群的幼蛛向我们扑来。","她的水晶碎成了千万片，蛛后倒下了。","但希尔卡带着第二块碎片消失在隧道中。"],
["火山隆隆作响，熔岩石从天而降。","火蜥蜴和熔岩元素从裂缝中爬出。在火雨中，我们互相掩护。","希尔卡带着两块碎片爬向火山口。下方的熔岩中，第三块碎片闪着光，一条巨龙的影子开始蠕动。"],
["熔岩巨龙跌回了火山口深处。","希尔卡尖叫着，碎片从她手中滑落。艾拉拉接住了其中两块。","女巫带着第三块碎片，穿过一道暗影之门消失了。“那是暗影王国，”艾拉拉低声说。"]]};
if(window.CX3)for(const l in TX){const x=CX3[l]||CX3.en;if(TX[l].length===12)TX[l].push(...x)}
const lg=()=>typeof lang!=='undefined'&&TX[lang]?lang:'en';
const U=()=>UI[lg()]||UI.en;
const seen=()=>SAVE.seen||(SAVE.seen={});
const src=(n,k)=>`assets/comic/c${String(n).padStart(2,'0')}_${k}.webp`;

const css=document.createElement('style');css.textContent=`#cmx{position:fixed;inset:0;z-index:150;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:radial-gradient(circle at 50% 40%,#2a1c10,#0b0704 70%);padding:14px 12px;user-select:none;-webkit-user-select:none}
#cmx.on{display:flex}#cmx .cfr{position:relative;width:min(560px,100%);border:3px solid #d9a52b;border-radius:10px;box-shadow:0 0 0 2px #1c1108,0 10px 30px #000;overflow:hidden;background:#000}
#cmx .cfr img{display:block;width:100%;max-height:58dvh;object-fit:cover;animation:cmin .45s ease-out}
@keyframes cmin{from{opacity:0;transform:scale(1.04)}to{opacity:1;transform:none}}
#cmx .ctx{width:min(560px,100%);min-height:4.2em;color:#f6e9c8;font:600 clamp(15px,4.2vw,18px)/1.42 Georgia,'Times New Roman',serif;text-align:center;text-shadow:0 2px 4px #000;animation:cmin .5s ease-out}
#cmx .cdots{display:flex;gap:7px}#cmx .cdots i{width:9px;height:9px;border-radius:50%;background:#5a4630}#cmx .cdots i.a{background:#f2c14e}
#cmx .ctap{color:#c9b48a;font:600 12px system-ui;opacity:.8;animation:cpl 1.6s ease-in-out infinite}@keyframes cpl{50%{opacity:.35}}
#cmx .cskip{position:absolute;top:max(10px,env(safe-area-inset-top));right:12px;min-height:0;padding:6px 12px;font:700 13px system-ui;border-radius:16px;background:#2a1c10cc;color:#f2d79a;border:1px solid #8a6a3a}
#cmg{position:fixed;inset:0;z-index:149;display:none;align-items:center;justify-content:center;background:#000b;padding:14px}#cmg.on{display:flex}
#cmg .cgw{width:min(460px,100%);max-height:90dvh;overflow:auto;background:#2a1c10;border:3px solid #d9a52b;border-radius:14px;padding:14px;color:#f6e9c8}
#cmg h2{margin:0 0 10px;text-align:center;font-size:20px;color:#f2c14e}#cmg .cgl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#cmg .cgi{position:relative;aspect-ratio:3/2;border-radius:8px;overflow:hidden;border:2px solid #8a6a3a;background:#120c06 center/cover;min-height:0;padding:0}
#cmg .cgi b{position:absolute;left:4px;top:3px;font:800 13px system-ui;color:#fff;text-shadow:0 1px 3px #000}#cmg .cgi.lk{filter:grayscale(1) brightness(.35)}
#cmg .cgx{display:block;margin:12px auto 0}
#map-cm{position:fixed;z-index:21;width:52px;height:52px;display:none;min-height:0;padding:0;border-radius:50%;background:none;border:0;box-shadow:0 2px 6px #000a}#map-cm.on{display:block}#map-cm.hl{animation:cmhl 1s ease-in-out infinite}@keyframes cmhl{50%{transform:scale(1.15);box-shadow:0 0 0 2px #1c1108,0 0 22px 6px #ffd65a}}#map-cm img{width:100%;height:100%;display:block;pointer-events:none}`;
document.head.appendChild(css);
const ov=document.createElement('div');ov.id='cmx';ov.innerHTML='<button class="cskip"></button><div class="cfr"><img alt=""></div><div class="ctx"></div><div class="cdots"><i></i><i></i><i></i></div><div class="ctap"></div>';document.body.appendChild(ov);
let cur=0,step=0,done=null,wasPaused=null;
function paint(){const t=(TX[lg()]||TX.en)[cur-1]||TX.en[cur-1];const im=ov.querySelector('img');im.style.animation='none';void im.offsetWidth;im.style.animation='';im.src=src(cur,step+1);
 const tx=ov.querySelector('.ctx');tx.style.animation='none';void tx.offsetWidth;tx.style.animation='';tx.textContent=t[step];
 ov.querySelectorAll('.cdots i').forEach((d,i)=>d.classList.toggle('a',i===step));ov.querySelector('.ctap').textContent=U()[0];ov.querySelector('.cskip').textContent=U()[1];
 if(step<2){const p=new Image();p.src=src(cur,step+2)}}
function open(n,cb){cur=n;step=0;done=cb||null;seen()['cx'+n]=1;try{persist()}catch(e){}
 try{if(typeof S!=='undefined'&&S&&!S.over){wasPaused=S.paused;S.paused=true;typeof setPauseBtn==='function'&&setPauseBtn()}else wasPaused=null}catch(e){}
 paint();ov.classList.add('on')}
function close(){ov.classList.remove('on');try{if(wasPaused===false&&S&&!S.over){S.paused=false;typeof setPauseBtn==='function'&&setPauseBtn()}}catch(e){}const f=done;done=null;f&&f()}
ov.addEventListener('click',e=>{try{sfx('click')}catch(x){}if(e.target.closest('.cskip')){close();return}if(step<2){step++;paint()}else close()});

// mikor jelenik meg
if(typeof startGame==='function'){const _sg=startGame;startGame=function(i){const r=_sg.apply(this,arguments);const n=START[i];if(n&&!seen()['cx'+n]&&!(window.isEndless&&isEndless()))open(n);return r}}
if(typeof end==='function'){const _en=end;end=function(win){const was=typeof S!=='undefined'&&S&&S.over;const r=_en.apply(this,arguments);try{if(!win||was||(window.isEndless&&isEndless()))return r;let n=END[CUR];if(n==='fin')n=SAVE.malgor==='no'?24:23;
  const after=()=>{if(n===17&&!SAVE.malgor)malgorAsk();else secret()};
  if(n&&!seen()['cx'+n])setTimeout(()=>afterChest(()=>open(n,after)),1300);else if(n===17&&!SAVE.malgor)setTimeout(malgorAsk,1300);else setTimeout(secret,1300)}catch(e){}return r}}
// a láda (#chx) előbb jön; a képregény megvárja, amíg bezárják
function afterChest(fn){let k=0;const iv=setInterval(()=>{const c=document.getElementById('chx');if(++k>400||!c||!c.classList.contains('on')){clearInterval(iv);k>1?setTimeout(fn,350):fn()}},250)}
// titkos befejezés: ha a 90. pálya kész, és mind a 90 pályán megvan a korona
function secret(){try{if(!seen().cx25&&levelSave(LEVELS[89].id).cleared&&allCrowns())open(25)}catch(e){}}
// Malgor-döntés (a 75. pálya utáni képregény után; ha valaki kihagyta, a 76.+ pálya elején)
const MQ2={"hu": ["", "Biztos vagy benne?", "Ez a döntés végleges – Malgor ajánlata többé nem tér vissza.", "Mégis megbízom", "Igen, biztos"], "en": ["", "Are you sure?", "This choice is final – Malgor’s offer won’t come again.", "I’ll trust him after all", "Yes, I’m sure"], "de": ["", "Bist du sicher?", "Diese Entscheidung ist endgültig – Malgors Angebot kommt nicht wieder.", "Ich vertraue ihm doch", "Ja, sicher"], "es": ["", "¿Estás seguro?", "Esta decisión es definitiva: la oferta de Malgor no volverá.", "Confiaré en él", "Sí, seguro"], "fr": ["", "Tu es sûr ?", "Ce choix est définitif : l’offre de Malgor ne reviendra pas.", "Je lui fais confiance", "Oui, sûr"], "it": ["", "Sei sicuro?", "Questa scelta è definitiva: l’offerta di Malgor non tornerà.", "Mi fiderò di lui", "Sì, sicuro"], "pt": ["", "Tem certeza?", "Esta escolha é definitiva: a oferta de Malgor não voltará.", "Vou confiar nele", "Sim, tenho certeza"], "nl": ["", "Weet je het zeker?", "Deze keuze is definitief – Malgors aanbod komt niet terug.", "Toch vertrouwen", "Ja, zeker"], "pl": ["", "Na pewno?", "Ta decyzja jest ostateczna – oferta Malgora już nie wróci.", "Jednak mu zaufam", "Tak, na pewno"], "tr": ["", "Emin misin?", "Bu karar kesin – Malgor’un teklifi bir daha gelmeyecek.", "Ona güveneceğim", "Evet, eminim"], "ru": ["", "Ты уверен?", "Это решение окончательно – предложение Малгора больше не повторится.", "Всё же доверюсь", "Да, уверен"], "ja": ["", "本当にいいの？", "この選択は取り消せません。マルゴールの申し出は二度とありません。", "やっぱり信じる", "はい、決めた"], "ko": ["", "정말인가요?", "이 선택은 되돌릴 수 없습니다. 말고르의 제안은 다시 오지 않습니다.", "그래도 믿겠다", "네, 확실해요"], "zh": ["", "确定吗？", "此选择不可更改——马尔戈的提议不会再出现。", "还是信任他", "是的，确定"]};
function malgorAsk(cb){const q=(window.MALGOR_Q&&(MALGOR_Q[lg()]||MALGOR_Q.en));if(!q||SAVE.malgor){cb&&cb();return}const r=MQ2[lg()]||MQ2.en;
 let d=document.getElementById('mlgq');if(!d){d=document.createElement('div');d.id='mlgq';document.body.appendChild(d)}
 d.innerHTML=`<div class="mq"><small>${q[4]}</small><img src="assets/units/malgor.png?b=1797956430" alt=""><h2>${q[0]}</h2><p>${q[1]}</p><div class="mqb"><button class="primary mqy" data-m="yes">${q[2]}</button><button data-m="no">${q[3]}</button></div></div>`;d.classList.add('on');
 try{if(typeof S!=='undefined'&&S&&!S.over){S.paused=true;typeof setPauseBtn==='function'&&setPauseBtn()}}catch(e){}
 d.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;
  if(b.dataset.m==='no'&&!d.dataset.sure){d.dataset.sure=1;try{sfx('click')}catch(x){}d.querySelector('.mq').innerHTML=`<small>${q[4]}</small><img src="assets/units/malgor.png?b=1797956430" alt=""><h2>${r[1]}</h2><p>${r[2]}</p><div class="mqb"><button class="primary mqy" data-m="yes">${r[3]}</button><button data-m="no">${r[4]}</button></div>`;return}
  delete d.dataset.sure;SAVE.malgor=b.dataset.m;try{persist();sfx('click')}catch(x){}d.classList.remove('on');
  try{if(typeof S!=='undefined'&&S&&!S.over){S.paused=false;typeof setPauseBtn==='function'&&setPauseBtn()}}catch(x){}
  if(SAVE.malgor==='yes'&&typeof S!=='undefined'&&S&&!S.over&&window.SHADOW_INTRO)SHADOW_INTRO();cb&&cb()}}
{const c=document.createElement('style');c.textContent=`#mlgq{position:fixed;inset:0;z-index:152;display:none;align-items:center;justify-content:center;background:#000c;padding:16px}#mlgq.on{display:flex}
#mlgq .mq{width:min(420px,100%);background:linear-gradient(#2a1238,#12081c);border:3px solid #9a5cff;border-radius:16px;padding:16px;text-align:center;color:#f3e6ff;box-shadow:0 0 30px #8a4fd066}
#mlgq small{font:800 13px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#d7b8ff}#mlgq img{width:130px;height:130px;object-fit:cover;border-radius:50%;border:3px solid #b07cff;margin:8px auto;display:block;background:#3a1d5c}
#mlgq h2{margin:4px 0 8px;color:#ffd65a;font-size:22px}#mlgq p{font:600 15px/1.4 Nunito,system-ui;margin:0 0 14px}#mlgq .mqb{display:grid;gap:8px}#mlgq .mqy{display:flex;flex-direction:column;align-items:center;gap:3px;animation:mqp 1.6s ease-in-out infinite}#mlgq .mqy em{font:700 12px/1.3 Nunito,system-ui;font-style:normal;opacity:.9}@keyframes mqp{50%{box-shadow:0 0 18px #ffd65a99}}`;document.head.appendChild(c)}
window.malgorAsk=malgorAsk;
if(typeof startGame==='function'){const _sg2=startGame;startGame=function(i){const r=_sg2.apply(this,arguments);try{const l=LEVELS[i];if(l&&l.ch3&&i>=75&&!SAVE.malgor&&!(window.isEndless&&isEndless()))setTimeout(()=>{if(!document.querySelector('#cmx.on'))malgorAsk()},600)}catch(e){}return r}}

// visszanézés: 📖 gomb a világtérképen
const gal=document.createElement('div');gal.id='cmg';gal.innerHTML='<div class="cgw"><h2></h2><div class="cgl"></div><button class="primary cgx">OK</button></div>';document.body.appendChild(gal);
function openGal(){gal.querySelector('h2').innerHTML='<img src="assets/ui/ic_book.webp?b=1797956430" alt="" style="width:30px;height:30px;vertical-align:-8px;margin-right:6px">'+U()[2];const l=gal.querySelector('.cgl');l.innerHTML='';
 for(let n=1;n<=NCX;n++){const b=document.createElement('button');b.className='cgi'+(seen()['cx'+n]?'':' lk');b.innerHTML='<b>'+n+'</b>';if(seen()['cx'+n])b.style.backgroundImage=`url(${src(n,1)})`;else b.title=U()[3];
  b.addEventListener('click',()=>{if(!seen()['cx'+n])return;gal.classList.remove('on');open(n,()=>gal.classList.add('on'))});l.appendChild(b)}
 gal.classList.add('on')}
gal.addEventListener('click',e=>{if(e.target===gal||e.target.closest('.cgx'))gal.classList.remove('on')});
// egyszeri bemutató: az első jelenet után, amikor a gomb először látszik a térképen
function intro(){if(seen().cmIntro||typeof screen==='undefined'||screen!=='map'||!mbtn.classList.contains('on'))return;if(window.NEWS&&NEWS.busy())return;if(typeof showCard!=='function')return;
 seen().cmIntro=1;try{persist()}catch(e){}const t=CI[lg()]||CI.en;mbtn.classList.add('hl');setTimeout(()=>mbtn.classList.remove('hl'),9000);
 showCard({icon:'<img src="assets/ui/ic_book.webp?b=1797956430" alt="" style="width:86%;height:86%;object-fit:contain">',col:'#c98f1c',kicker:'',title:t[0],text:t[1]})}
// gomb a pályatérképen, a napi küldetés és az üzenetek alatt
const mbtn=document.createElement('button');mbtn.id='map-cm';mbtn.innerHTML='<img src="assets/ui/ic_book.webp?b=1797956430" alt="">';mbtn.setAttribute('aria-label','Comic');document.body.appendChild(mbtn);
mbtn.addEventListener('click',()=>{try{sfx('click')}catch(e){}openGal()});
function placeBtn(){const on=typeof screen!=='undefined'&&screen==='map';mbtn.classList.toggle('on',on);if(!on)return;
 const m=document.getElementById('map-msg');if(!m||!m.classList.contains('on'))return;const r=m.getBoundingClientRect();
 mbtn.style.left=r.left+'px';mbtn.style.top=(r.top+66)+'px';mbtn.title=U()[2];
 if(seen().cx1&&!seen().cmIntro)setTimeout(intro,900);}
if(typeof show==='function'){const _sh=show;show=function(){const r=_sh.apply(this,arguments);const f=()=>{try{placeBtn()}catch(e){}};f();setTimeout(f,120);setTimeout(f,480);return r}}
addEventListener('resize',()=>setTimeout(()=>{try{placeBtn()}catch(e){}},30));
window.COMIC={open,openGal};
})();
