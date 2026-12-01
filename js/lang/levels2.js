// Várvédők – a 2. pályacsomag (9 új pálya) nevei minden nyelven
(function(){
const ids=['forest-5','forest-6','forest-7','desert-4','desert-5','desert-6','snow-4','snow-5','snow-6'];
const N={
hu:['Kanyargós ösvény','Denevérszárnyak','Trollvölgy','Keresztút','Szűk szoros','A féreg fészke','Három hágó','Jeges ostrom','A Jégkirály trónja'],
en:['Winding Trail','Wings over the Woods','Troll Hollow','Crossroads','Narrow Gorge',"Worm's Lair",'Three Passes','Frozen Siege',"The Ice King's Throne"],
de:['Gewundener Pfad','Flügel über dem Wald','Trollsenke','Kreuzweg','Enge Schlucht','Wurmhöhle','Drei Pässe','Eisige Belagerung','Thron des Eiskönigs'],
es:['Sendero sinuoso','Alas sobre el bosque','Hondonada del trol','Encrucijada','Garganta estrecha','Guarida del gusano','Tres pasos','Asedio helado','El trono del Rey de Hielo'],
fr:['Sentier sinueux','Ailes sur la forêt','Creux du troll','Carrefour','Gorge étroite','Antre du ver','Trois cols','Siège glacé','Le trône du Roi des glaces'],
it:['Sentiero tortuoso','Ali sul bosco','Conca del troll','Crocevia','Gola stretta','Tana del verme','Tre passi','Assedio gelido','Il trono del Re del ghiaccio'],
pt:['Trilha sinuosa','Asas sobre a floresta','Vale do troll','Encruzilhada','Desfiladeiro estreito','Covil do verme','Três passagens','Cerco congelado','O trono do Rei do Gelo'],
nl:['Kronkelpad','Vleugels boven het bos','Trollenkuil','Kruispunt','Smalle kloof','Wormenhol','Drie passen','IJzig beleg','De troon van de IJskoning'],
pl:['Kręta ścieżka','Skrzydła nad lasem','Kotlina trolla','Rozdroże','Wąski wąwóz','Leże czerwia','Trzy przełęcze','Lodowe oblężenie','Tron Lodowego Króla'],
tr:['Kıvrımlı Patika','Ormanın Üstünde Kanatlar','Trol Çukuru','Kavşak','Dar Boğaz','Solucan İni','Üç Geçit','Donmuş Kuşatma','Buz Kralı’nın Tahtı'],
ru:['Извилистая тропа','Крылья над лесом','Логово тролля','Перекрёсток','Узкое ущелье','Нора червя','Три перевала','Ледяная осада','Трон Ледяного короля'],
ja:['曲がりくねった道','森の上の翼','トロルの窪地','十字路','狭い峡谷','ワームの巣','三つの峠','凍てつく包囲','氷の王の玉座'],
ko:['구불구불한 길','숲 위의 날개','트롤 골짜기','갈림길','좁은 협곡','웜의 소굴','세 고개','얼어붙은 포위','얼음 왕의 왕좌'],
zh:['蜿蜒小径','林上之翼','巨魔洼地','十字路口','狭窄峡谷','巨虫巢穴','三道山口','冰封围城','冰王的王座']};
for(const c in N){if(!I18N[c])continue;const d=I18N[c];d.lv=d.lv||{};ids.forEach((id,i)=>d.lv[id]=N[c][i])}
})();
