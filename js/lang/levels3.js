// Várvédők – a 3. pályacsomag (11 új pálya: erdő 8–10, sivatag 7–10, hó 7–10) nevei minden nyelven
(function(){
const ids=['forest-8','forest-9','forest-10','desert-7','desert-8','desert-9','desert-10','snow-7','snow-8','snow-9','snow-10'];
const N={
hu:['Folyóátkelő','Ősfák ligete','A goblinvezér tábora','Karavánút','Az oázis','Sírkamrák','A kolosszus ébredése','Fagyott tó','Rúnakapuk','Holtak sírkertje','A Rúnatorony'],
en:['River Crossing','Grove of Ancients',"The Goblin Chief's Camp",'Caravan Road','The Oasis','Tomb Chambers','The Colossus Awakens','Frozen Lake','Rune Gates','Graveyard of the Fallen','The Rune Tower'],
de:['Flussübergang','Hain der Uralten','Lager des Goblinhäuptlings','Karawanenstraße','Die Oase','Grabkammern','Der Koloss erwacht','Gefrorener See','Runentore','Friedhof der Gefallenen','Der Runenturm'],
es:['Cruce del río','Arboleda de los Ancestros','El campamento del jefe goblin','Ruta de caravanas','El oasis','Cámaras funerarias','El coloso despierta','Lago helado','Puertas rúnicas','Cementerio de los caídos','La Torre Rúnica'],
fr:['Gué de la rivière','Bosquet des Anciens','Le camp du chef gobelin','Route des caravanes',"L'oasis",'Chambres funéraires','Le colosse s’éveille','Lac gelé','Portes runiques','Cimetière des tombés','La Tour des runes'],
it:['Guado del fiume','Bosco degli Antichi','Il campo del capo goblin','Via delle carovane',"L'oasi",'Camere funerarie','Il colosso si risveglia','Lago ghiacciato','Porte runiche','Cimitero dei caduti','La Torre delle rune'],
pt:['Travessia do rio','Bosque dos Anciões','O acampamento do chefe goblin','Rota das caravanas','O oásis','Câmaras funerárias','O colosso desperta','Lago congelado','Portões rúnicos','Cemitério dos caídos','A Torre Rúnica'],
nl:['Rivieroversteek','Woud der Ouden','Het kamp van de goblinleider','Karavaanweg','De oase','Grafkamers','De kolos ontwaakt','Bevroren meer','Runenpoorten','Kerkhof der gevallenen','De Runentoren'],
pl:['Przeprawa przez rzekę','Gaj Pradawnych','Obóz wodza goblinów','Szlak karawan','Oaza','Komnaty grobowe','Przebudzenie kolosa','Zamarznięte jezioro','Runiczne wrota','Cmentarz poległych','Runiczna Wieża'],
tr:['Nehir Geçidi','Kadimler Korusu','Goblin Şefinin Kampı','Kervan Yolu','Vaha','Mezar Odaları','Dev Uyanıyor','Donmuş Göl','Rün Kapıları','Düşmüşlerin Mezarlığı','Rün Kulesi'],
ru:['Речная переправа','Роща древних','Лагерь вождя гоблинов','Караванный путь','Оазис','Погребальные залы','Пробуждение колосса','Замёрзшее озеро','Рунические врата','Кладбище павших','Рунная башня'],
ja:['川の渡し','古き木々の林','ゴブリン族長の野営地','隊商の道','オアシス','墓所の間','巨像の目覚め','凍った湖','ルーンの門','倒れし者の墓地','ルーンの塔'],
ko:['강 건너기','고대 나무 숲','고블린 족장의 야영지','대상의 길','오아시스','무덤의 방','거상의 각성','얼어붙은 호수','룬의 문','쓰러진 자들의 묘지','룬의 탑'],
zh:['渡河口','古树林','哥布林酋长营地','商队之路','绿洲','墓室','巨像苏醒','冰封之湖','符文之门','亡者墓园','符文之塔']};
for(const c in N){if(!I18N[c])continue;const d=I18N[c];d.lv=d.lv||{};ids.forEach((id,i)=>d.lv[id]=N[c][i])}
})();
