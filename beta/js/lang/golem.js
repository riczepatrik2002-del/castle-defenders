// Várvédők – Rúnagólem szövegei: [név, leírás, erősség, gyengeség]
(function(){
const D={
hu:['Rúnagólem','Kőből és rézből épült, lassú gólem. A testébe vésett rúnák elvezetik a villámot.','A villám csak negyedannyit sebez rajta, és a lánc rajta megszakad.','Ágyúval és katonákkal könnyen szétverhető.'],
en:['Rune Golem','A slow golem of stone and copper. The runes carved into it ground lightning.','Lightning deals only a quarter damage and the chain stops at it.','Cannons and soldiers smash it easily.'],
de:['Runengolem','Ein langsamer Golem aus Stein und Kupfer. Seine Runen leiten Blitze ab.','Blitze machen nur ein Viertel Schaden, die Kette endet bei ihm.','Kanonen und Soldaten zerschlagen ihn leicht.'],
es:['Gólem rúnico','Un gólem lento de piedra y cobre. Sus runas desvían los rayos.','El rayo solo hace un cuarto del daño y la cadena se detiene en él.','Los cañones y los soldados lo destrozan fácilmente.'],
fr:['Golem runique','Un golem lent de pierre et de cuivre. Ses runes détournent la foudre.','La foudre ne fait qu’un quart des dégâts et la chaîne s’arrête sur lui.','Canons et soldats le brisent facilement.'],
it:['Golem runico','Un golem lento di pietra e rame. Le sue rune scaricano i fulmini.','Il fulmine fa solo un quarto dei danni e la catena si ferma su di lui.','Cannoni e soldati lo distruggono facilmente.'],
pt:['Golem rúnico','Um golem lento de pedra e cobre. Suas runas desviam os raios.','O raio causa só um quarto do dano e a corrente para nele.','Canhões e soldados o destroem facilmente.'],
nl:['Runegolem','Een trage golem van steen en koper. Zijn runen leiden bliksem af.','Bliksem doet maar een kwart schade en de keten stopt bij hem.','Kanonnen en soldaten slaan hem makkelijk kapot.'],
pl:['Runiczny golem','Powolny golem z kamienia i miedzi. Jego runy odprowadzają pioruny.','Piorun zadaje mu tylko ćwierć obrażeń, a łańcuch na nim się kończy.','Armaty i żołnierze łatwo go rozbijają.'],
tr:['Rün Golemi','Taş ve bakırdan yavaş bir golem. Rünleri yıldırımı topraklar.','Yıldırım sadece çeyrek hasar verir ve zincir onda durur.','Toplar ve askerler onu kolayca parçalar.'],
ru:['Рунный голем','Медленный голем из камня и меди. Руны отводят молнии.','Молния наносит лишь четверть урона, и цепь на нём обрывается.','Пушки и солдаты легко его разбивают.'],
ja:['ルーンゴーレム','石と銅でできた鈍いゴーレム。刻まれたルーンが雷を逃がす。','雷は4分の1しか効かず、連鎖もここで止まる。','大砲と兵士で簡単に砕ける。'],
ko:['룬 골렘','돌과 구리로 만든 느린 골렘. 새겨진 룬이 번개를 흘려보낸다.','번개는 4분의 1 피해만 주고, 연쇄도 여기서 끊긴다.','대포와 병사로 쉽게 부술 수 있다.'],
zh:['符文魔像','由石头和铜制成的缓慢魔像，身上的符文能导走闪电。','闪电只造成四分之一伤害，连锁在它身上中断。','大炮和士兵能轻松击碎它。']};
for(const c in I18N){const d=I18N[c],v=D[c]||D.en;d.en=d.en||{};d.ed=d.ed||{};d.es=d.es||{};d.ew=d.ew||{};d.en.golem=v[0];d.ed.golem=v[1];d.es.golem=v[2];d.ew.golem=v[3]}
})();
