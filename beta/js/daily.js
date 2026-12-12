// Várvédők – Napi küldetések a Kocsmában (12-09)
// Minden nap 3 küldetés (könnyű · közepes · nehéz). A dátumból sorsolva: egy napon belül mindig ugyanaz, éjfélkor új.
// Csak olyat kér, ami a játékosnál már elérhető; a számok a haladáshoz igazodnak. Naponta 1 csere.
// Jutalom: drágakő; ha mind a 3 kész, bónusz, ami a napi sorozattal nő (7. naptól a legnagyobb).
(function(){
window.DQ_AT=2; // a 2. pálya után nyílik
const DT={
hu:{b:'Kocsma',role:'Napi küldetések',desc:'A kocsma hirdetőtábláján minden nap 3 új küldetés vár: egy könnyű, egy közepes és egy nehéz. Teljesítsd őket a csatákban, aztán gyere vissza a jutalomért! Ha mind a hármat teljesíted, bónusz drágakő is jár, és minél több napig csinálod egymás után, annál nagyobb.',
 title:'Napi küldetések',sub:'Éjfélkor új küldetések érkeznek.',tier:['Könnyű','Közepes','Nehéz'],claim:'Átvétel',got:'Átvéve',swap:'Csere',swapT:'Naponta egy küldetést lecserélhetsz.',all:'Mind a 3 küldetés',allB:'Bónusz',streak:n=>`Sorozat: ${n}. nap`,done:'Küldetés teljesítve!',left:h=>`Új küldetések ${h} óra múlva`,
 q:{win:n=>n>1?`Nyerj meg ${n} pályát`:'Nyerj meg egy pályát',kill:n=>`Győzz le ${n} szörnyet`,gold:n=>`Szerezz ${n} aranyat szörnyek legyőzésével`,build:n=>`Építs ${n} tornyot`,spell:n=>`Használj ${n} varázslatot`,up:n=>`Fejlessz tornyot ${n}-szor`,boss:n=>`Győzz le ${n} főellenséget`,fly:n=>`Győzz le ${n} repülő szörnyet`,star3:()=>'Szerezz 3 csillagot egy pályán',flaw:()=>'Nyerj egy pályát élet vesztése nélkül',hard:()=>'Nyerj egy pályát nehéz fokozaton',ch2:()=>'Nyerj egy pályát a II. fejezetben',endl:n=>`Érd el a ${n}. hullámot a Rúnák Ostromában`,few:n=>`Nyerj legfeljebb ${n} toronnyal`}},
en:{b:'Tavern',role:'Daily quests',desc:'Every day the tavern notice board has 3 new quests: one easy, one medium and one hard. Complete them in battle, then come back for your reward! Finish all three for bonus gems – the more days in a row, the bigger the bonus.',
 title:'Daily quests',sub:'New quests arrive at midnight.',tier:['Easy','Medium','Hard'],claim:'Claim',got:'Claimed',swap:'Swap',swapT:'You can swap one quest per day.',all:'All 3 quests',allB:'Bonus',streak:n=>`Streak: day ${n}`,done:'Quest complete!',left:h=>`New quests in ${h} h`,
 q:{win:n=>n>1?`Win ${n} levels`:'Win a level',kill:n=>`Defeat ${n} monsters`,gold:n=>`Earn ${n} gold from monsters`,build:n=>`Build ${n} towers`,spell:n=>`Cast ${n} spells`,up:n=>`Upgrade towers ${n} times`,boss:n=>`Defeat ${n} bosses`,fly:n=>`Defeat ${n} flying monsters`,star3:()=>'Get 3 stars on a level',flaw:()=>'Win a level without losing a life',hard:()=>'Win a level on Hard',ch2:()=>'Win a level in Chapter II',endl:n=>`Reach wave ${n} in Siege of Runes`,few:n=>`Win using at most ${n} towers`}},
de:{b:'Taverne',role:'Tägliche Aufträge',desc:'Am Anschlagbrett der Taverne warten jeden Tag 3 neue Aufträge: ein leichter, ein mittlerer und ein schwerer. Erfülle sie im Kampf und hol dir dann deine Belohnung ab! Schaffst du alle drei, gibt es Bonus-Edelsteine – je mehr Tage in Folge, desto mehr.',
 title:'Tägliche Aufträge',sub:'Um Mitternacht kommen neue Aufträge.',tier:['Leicht','Mittel','Schwer'],claim:'Abholen',got:'Abgeholt',swap:'Tauschen',swapT:'Du kannst einen Auftrag pro Tag tauschen.',all:'Alle 3 Aufträge',allB:'Bonus',streak:n=>`Serie: Tag ${n}`,done:'Auftrag erfüllt!',left:h=>`Neue Aufträge in ${h} Std.`,
 q:{win:n=>n>1?`Gewinne ${n} Level`:'Gewinne ein Level',kill:n=>`Besiege ${n} Monster`,gold:n=>`Verdiene ${n} Gold durch Monster`,build:n=>`Baue ${n} Türme`,spell:n=>`Wirke ${n} Zauber`,up:n=>`Verbessere Türme ${n}-mal`,boss:n=>`Besiege ${n} Bosse`,fly:n=>`Besiege ${n} fliegende Monster`,star3:()=>'Hol 3 Sterne in einem Level',flaw:()=>'Gewinne ein Level ohne Lebensverlust',hard:()=>'Gewinne ein Level auf Schwer',ch2:()=>'Gewinne ein Level in Kapitel II',endl:n=>`Erreiche Welle ${n} in der Runenbelagerung`,few:n=>`Gewinne mit höchstens ${n} Türmen`}},
es:{b:'Taberna',role:'Misiones diarias',desc:'Cada día el tablón de la taberna tiene 3 misiones nuevas: una fácil, una media y una difícil. Complétalas en batalla y vuelve a por tu recompensa. Si completas las tres, ganas gemas extra, y cuantos más días seguidos, mayor es el bono.',
 title:'Misiones diarias',sub:'Nuevas misiones a medianoche.',tier:['Fácil','Media','Difícil'],claim:'Recoger',got:'Recogido',swap:'Cambiar',swapT:'Puedes cambiar una misión al día.',all:'Las 3 misiones',allB:'Bono',streak:n=>`Racha: día ${n}`,done:'¡Misión completada!',left:h=>`Nuevas misiones en ${h} h`,
 q:{win:n=>n>1?`Gana ${n} niveles`:'Gana un nivel',kill:n=>`Derrota ${n} monstruos`,gold:n=>`Consigue ${n} de oro de monstruos`,build:n=>`Construye ${n} torres`,spell:n=>`Lanza ${n} hechizos`,up:n=>`Mejora torres ${n} veces`,boss:n=>`Derrota ${n} jefes`,fly:n=>`Derrota ${n} monstruos voladores`,star3:()=>'Consigue 3 estrellas en un nivel',flaw:()=>'Gana un nivel sin perder vidas',hard:()=>'Gana un nivel en difícil',ch2:()=>'Gana un nivel del capítulo II',endl:n=>`Llega a la oleada ${n} en el Asedio de Runas`,few:n=>`Gana con ${n} torres como máximo`}},
fr:{b:'Taverne',role:'Quêtes du jour',desc:'Chaque jour, le tableau de la taverne propose 3 nouvelles quêtes : une facile, une moyenne et une difficile. Accomplis-les au combat, puis reviens chercher ta récompense ! Si tu réussis les trois, tu gagnes des gemmes bonus, d’autant plus si tu joues plusieurs jours d’affilée.',
 title:'Quêtes du jour',sub:'Nouvelles quêtes à minuit.',tier:['Facile','Moyenne','Difficile'],claim:'Récupérer',got:'Récupéré',swap:'Changer',swapT:'Tu peux changer une quête par jour.',all:'Les 3 quêtes',allB:'Bonus',streak:n=>`Série : jour ${n}`,done:'Quête accomplie !',left:h=>`Nouvelles quêtes dans ${h} h`,
 q:{win:n=>n>1?`Gagne ${n} niveaux`:'Gagne un niveau',kill:n=>`Vaincs ${n} monstres`,gold:n=>`Gagne ${n} or sur les monstres`,build:n=>`Construis ${n} tours`,spell:n=>`Lance ${n} sorts`,up:n=>`Améliore des tours ${n} fois`,boss:n=>`Vaincs ${n} boss`,fly:n=>`Vaincs ${n} monstres volants`,star3:()=>'Obtiens 3 étoiles sur un niveau',flaw:()=>'Gagne un niveau sans perdre de vie',hard:()=>'Gagne un niveau en difficile',ch2:()=>'Gagne un niveau du chapitre II',endl:n=>`Atteins la vague ${n} au Siège des Runes`,few:n=>`Gagne avec ${n} tours au maximum`}},
it:{b:'Taverna',role:'Missioni giornaliere',desc:'Ogni giorno la bacheca della taverna ha 3 nuove missioni: una facile, una media e una difficile. Completale in battaglia e torna a prendere la ricompensa! Se le completi tutte e tre ricevi gemme bonus, e più giorni di fila giochi, più è grande il bonus.',
 title:'Missioni giornaliere',sub:'Nuove missioni a mezzanotte.',tier:['Facile','Media','Difficile'],claim:'Riscuoti',got:'Riscosso',swap:'Cambia',swapT:'Puoi cambiare una missione al giorno.',all:'Tutte e 3 le missioni',allB:'Bonus',streak:n=>`Serie: giorno ${n}`,done:'Missione completata!',left:h=>`Nuove missioni tra ${h} h`,
 q:{win:n=>n>1?`Vinci ${n} livelli`:'Vinci un livello',kill:n=>`Sconfiggi ${n} mostri`,gold:n=>`Guadagna ${n} oro dai mostri`,build:n=>`Costruisci ${n} torri`,spell:n=>`Lancia ${n} incantesimi`,up:n=>`Potenzia torri ${n} volte`,boss:n=>`Sconfiggi ${n} boss`,fly:n=>`Sconfiggi ${n} mostri volanti`,star3:()=>'Ottieni 3 stelle in un livello',flaw:()=>'Vinci un livello senza perdere vite',hard:()=>'Vinci un livello a difficile',ch2:()=>'Vinci un livello del capitolo II',endl:n=>`Raggiungi l’ondata ${n} nell’Assedio delle Rune`,few:n=>`Vinci con al massimo ${n} torri`}},
pt:{b:'Taverna',role:'Missões diárias',desc:'Todos os dias o quadro da taverna tem 3 novas missões: uma fácil, uma média e uma difícil. Complete-as em batalha e volte para pegar a recompensa! Completando as três você ganha gemas bônus, e quanto mais dias seguidos, maior o bônus.',
 title:'Missões diárias',sub:'Novas missões à meia-noite.',tier:['Fácil','Média','Difícil'],claim:'Coletar',got:'Coletado',swap:'Trocar',swapT:'Você pode trocar uma missão por dia.',all:'Todas as 3 missões',allB:'Bônus',streak:n=>`Sequência: dia ${n}`,done:'Missão concluída!',left:h=>`Novas missões em ${h} h`,
 q:{win:n=>n>1?`Vença ${n} fases`:'Vença uma fase',kill:n=>`Derrote ${n} monstros`,gold:n=>`Ganhe ${n} de ouro com monstros`,build:n=>`Construa ${n} torres`,spell:n=>`Lance ${n} feitiços`,up:n=>`Melhore torres ${n} vezes`,boss:n=>`Derrote ${n} chefes`,fly:n=>`Derrote ${n} monstros voadores`,star3:()=>'Consiga 3 estrelas numa fase',flaw:()=>'Vença uma fase sem perder vidas',hard:()=>'Vença uma fase no difícil',ch2:()=>'Vença uma fase do capítulo II',endl:n=>`Chegue à onda ${n} no Cerco das Runas`,few:n=>`Vença usando no máximo ${n} torres`}},
nl:{b:'Herberg',role:'Dagelijkse opdrachten',desc:'Elke dag hangen er 3 nieuwe opdrachten op het prikbord van de herberg: een makkelijke, een gemiddelde en een moeilijke. Voltooi ze in de strijd en kom je beloning halen! Voltooi je alle drie, dan krijg je bonusedelstenen – hoe meer dagen op rij, hoe groter de bonus.',
 title:'Dagelijkse opdrachten',sub:'Om middernacht komen er nieuwe opdrachten.',tier:['Makkelijk','Gemiddeld','Moeilijk'],claim:'Ophalen',got:'Opgehaald',swap:'Wisselen',swapT:'Je kunt één opdracht per dag wisselen.',all:'Alle 3 opdrachten',allB:'Bonus',streak:n=>`Reeks: dag ${n}`,done:'Opdracht voltooid!',left:h=>`Nieuwe opdrachten over ${h} u`,
 q:{win:n=>n>1?`Win ${n} levels`:'Win een level',kill:n=>`Versla ${n} monsters`,gold:n=>`Verdien ${n} goud met monsters`,build:n=>`Bouw ${n} torens`,spell:n=>`Gebruik ${n} spreuken`,up:n=>`Verbeter torens ${n} keer`,boss:n=>`Versla ${n} bazen`,fly:n=>`Versla ${n} vliegende monsters`,star3:()=>'Haal 3 sterren in een level',flaw:()=>'Win een level zonder levens te verliezen',hard:()=>'Win een level op moeilijk',ch2:()=>'Win een level in hoofdstuk II',endl:n=>`Haal golf ${n} in het Runenbeleg`,few:n=>`Win met hooguit ${n} torens`}},
pl:{b:'Karczma',role:'Zadania dzienne',desc:'Codziennie na tablicy w karczmie czekają 3 nowe zadania: łatwe, średnie i trudne. Wykonaj je w bitwach i wróć po nagrodę! Za wykonanie wszystkich trzech dostaniesz bonusowe klejnoty – im więcej dni z rzędu, tym większy bonus.',
 title:'Zadania dzienne',sub:'Nowe zadania o północy.',tier:['Łatwe','Średnie','Trudne'],claim:'Odbierz',got:'Odebrano',swap:'Zmień',swapT:'Możesz zmienić jedno zadanie dziennie.',all:'Wszystkie 3 zadania',allB:'Bonus',streak:n=>`Seria: dzień ${n}`,done:'Zadanie wykonane!',left:h=>`Nowe zadania za ${h} h`,
 q:{win:n=>n>1?`Wygraj ${n} poziomy`:'Wygraj poziom',kill:n=>`Pokonaj ${n} potworów`,gold:n=>`Zdobądź ${n} złota z potworów`,build:n=>`Zbuduj ${n} wież`,spell:n=>`Rzuć ${n} zaklęć`,up:n=>`Ulepsz wieże ${n} razy`,boss:n=>`Pokonaj ${n} bossów`,fly:n=>`Pokonaj ${n} latających potworów`,star3:()=>'Zdobądź 3 gwiazdki na poziomie',flaw:()=>'Wygraj poziom bez utraty życia',hard:()=>'Wygraj poziom na trudnym',ch2:()=>'Wygraj poziom w rozdziale II',endl:n=>`Dotrzyj do fali ${n} w Oblężeniu Run`,few:n=>`Wygraj, używając najwyżej ${n} wież`}},
tr:{b:'Meyhane',role:'Günlük görevler',desc:'Meyhanenin ilan panosunda her gün 3 yeni görev var: kolay, orta ve zor. Savaşlarda tamamla, sonra ödülünü almaya gel! Üçünü de bitirirsen bonus mücevher kazanırsın; art arda ne kadar çok gün, o kadar büyük bonus.',
 title:'Günlük görevler',sub:'Gece yarısı yeni görevler gelir.',tier:['Kolay','Orta','Zor'],claim:'Al',got:'Alındı',swap:'Değiştir',swapT:'Günde bir görevi değiştirebilirsin.',all:'3 görevin hepsi',allB:'Bonus',streak:n=>`Seri: ${n}. gün`,done:'Görev tamamlandı!',left:h=>`Yeni görevler ${h} saat sonra`,
 q:{win:n=>n>1?`${n} bölüm kazan`:'Bir bölüm kazan',kill:n=>`${n} canavar yen`,gold:n=>`Canavarlardan ${n} altın kazan`,build:n=>`${n} kule kur`,spell:n=>`${n} büyü kullan`,up:n=>`Kuleleri ${n} kez geliştir`,boss:n=>`${n} boss yen`,fly:n=>`${n} uçan canavar yen`,star3:()=>'Bir bölümde 3 yıldız al',flaw:()=>'Can kaybetmeden bir bölüm kazan',hard:()=>'Zor modda bir bölüm kazan',ch2:()=>'II. bölümde bir seviye kazan',endl:n=>`Rün Kuşatması’nda ${n}. dalgaya ulaş`,few:n=>`En fazla ${n} kuleyle kazan`}},
ru:{b:'Таверна',role:'Ежедневные задания',desc:'Каждый день на доске таверны 3 новых задания: лёгкое, среднее и сложное. Выполни их в бою и возвращайся за наградой! За все три — бонусные самоцветы, и чем больше дней подряд, тем больше бонус.',
 title:'Ежедневные задания',sub:'Новые задания в полночь.',tier:['Лёгкое','Среднее','Сложное'],claim:'Забрать',got:'Получено',swap:'Заменить',swapT:'Одно задание в день можно заменить.',all:'Все 3 задания',allB:'Бонус',streak:n=>`Серия: день ${n}`,done:'Задание выполнено!',left:h=>`Новые задания через ${h} ч`,
 q:{win:n=>n>1?`Победи на ${n} уровнях`:'Победи на уровне',kill:n=>`Победи ${n} монстров`,gold:n=>`Добудь ${n} золота с монстров`,build:n=>`Построй ${n} башен`,spell:n=>`Примени ${n} заклинаний`,up:n=>`Улучши башни ${n} раз`,boss:n=>`Победи ${n} боссов`,fly:n=>`Победи ${n} летающих монстров`,star3:()=>'Получи 3 звезды на уровне',flaw:()=>'Победи на уровне без потери жизней',hard:()=>'Победи на уровне на сложном',ch2:()=>'Победи на уровне главы II',endl:n=>`Дойди до ${n}-й волны в Осаде рун`,few:n=>`Победи, используя не больше ${n} башен`}},
ja:{b:'酒場',role:'デイリークエスト',desc:'酒場の掲示板には毎日3つの新しいクエストがあります（かんたん・ふつう・むずかしい）。バトルで達成したら、報酬を受け取りに戻ってきましょう！3つすべて達成するとボーナスの宝石がもらえ、連続日数が長いほど増えます。',
 title:'デイリークエスト',sub:'毎日0時に新しいクエスト。',tier:['かんたん','ふつう','むずかしい'],claim:'受け取る',got:'受取済み',swap:'交換',swapT:'1日1回クエストを交換できます。',all:'3つすべて',allB:'ボーナス',streak:n=>`連続${n}日目`,done:'クエスト達成！',left:h=>`あと${h}時間で新クエスト`,
 q:{win:n=>`ステージを${n}回クリア`,kill:n=>`モンスターを${n}体倒す`,gold:n=>`モンスターから${n}ゴールド獲得`,build:n=>`タワーを${n}基建てる`,spell:n=>`魔法を${n}回使う`,up:n=>`タワーを${n}回強化`,boss:n=>`ボスを${n}体倒す`,fly:n=>`飛行モンスターを${n}体倒す`,star3:()=>'ステージで星3つを獲得',flaw:()=>'ライフを失わずにクリア',hard:()=>'むずかしいでクリア',ch2:()=>'第2章のステージをクリア',endl:n=>`ルーンの包囲で第${n}ウェーブに到達`,few:n=>`タワー${n}基以下でクリア`}},
ko:{b:'선술집',role:'일일 퀘스트',desc:'선술집 게시판에는 매일 3개의 새 퀘스트가 있습니다: 쉬움, 보통, 어려움. 전투에서 완료한 뒤 보상을 받으러 오세요! 세 개를 모두 완료하면 보너스 보석을 받고, 연속 일수가 길수록 보너스가 커집니다.',
 title:'일일 퀘스트',sub:'자정에 새 퀘스트가 도착합니다.',tier:['쉬움','보통','어려움'],claim:'받기',got:'받음',swap:'교체',swapT:'하루에 한 번 퀘스트를 교체할 수 있습니다.',all:'퀘스트 3개 모두',allB:'보너스',streak:n=>`연속 ${n}일째`,done:'퀘스트 완료!',left:h=>`${h}시간 후 새 퀘스트`,
 q:{win:n=>`스테이지 ${n}개 승리`,kill:n=>`몬스터 ${n}마리 처치`,gold:n=>`몬스터에게서 골드 ${n} 획득`,build:n=>`타워 ${n}개 건설`,spell:n=>`마법 ${n}번 사용`,up:n=>`타워 ${n}번 강화`,boss:n=>`보스 ${n}마리 처치`,fly:n=>`비행 몬스터 ${n}마리 처치`,star3:()=>'스테이지에서 별 3개 획득',flaw:()=>'생명을 잃지 않고 승리',hard:()=>'어려움 난이도로 승리',ch2:()=>'2장 스테이지에서 승리',endl:n=>`룬 공성전에서 ${n}웨이브 도달`,few:n=>`타워 ${n}개 이하로 승리`}},
zh:{b:'酒馆',role:'每日任务',desc:'酒馆的告示板每天有3个新任务：简单、中等和困难各一个。在战斗中完成它们，然后回来领取奖励！三个全部完成还有额外宝石，连续天数越多，奖励越大。',
 title:'每日任务',sub:'每天午夜刷新任务。',tier:['简单','中等','困难'],claim:'领取',got:'已领取',swap:'更换',swapT:'每天可以更换一个任务。',all:'全部3个任务',allB:'奖励',streak:n=>`连续第${n}天`,done:'任务完成！',left:h=>`${h}小时后刷新任务`,
 q:{win:n=>`赢得${n}个关卡`,kill:n=>`击败${n}只怪物`,gold:n=>`从怪物身上获得${n}金币`,build:n=>`建造${n}座塔`,spell:n=>`施放${n}次法术`,up:n=>`升级塔${n}次`,boss:n=>`击败${n}个首领`,fly:n=>`击败${n}只飞行怪物`,star3:()=>'在一个关卡获得3颗星',flaw:()=>'不失去生命赢得一个关卡',hard:()=>'在困难难度赢得一个关卡',ch2:()=>'赢得第二章的一个关卡',endl:n=>`在符文围城中到达第${n}波`,few:n=>`最多使用${n}座塔获胜`}}};
const T=()=>DT[typeof lang!=='undefined'&&DT[lang]?lang:'en'];
// a falu épület-szövegei
if(window.VIL_VT)for(const l in VIL_VT){const d=DT[l]||DT.en;VIL_VT[l].b.pub=d.b;VIL_VT[l].role.pub=d.role;VIL_VT[l].desc.pub=d.desc}

// ---- küldetés-sablonok: [azonosító, nehézség, darabszám(m), feltétel(m)] – m = megnyert pályák száma
const r=(v,s)=>Math.max(s,Math.round(v/s)*s);
const POOL=[ // könnyű ≈ 1 pálya, közepes ≈ 2–3 pálya, nehéz ≈ 4 pálya vagy egy kemény feltétel (12-09: a felhasználó szerint túl könnyűek voltak)
 ['win',0,()=>1],['kill',0,m=>r(150+m*5,10)],['gold',0,m=>r(1200+m*50,100)],['build',0,()=>15],['spell',0,()=>6],
 ['win',1,()=>3],['kill',1,m=>r(400+m*10,10)],['up',1,()=>15],['boss',1,()=>3,m=>m>=3],['fly',1,m=>r(30+m*1.5,5),m=>m>=4],['star3',1,()=>1],['spell',1,()=>15],['gold',1,m=>r(3000+m*120,100)],
 ['flaw',2,()=>1],['hard',2,()=>1,m=>m>=5],['ch2',2,()=>1,m=>m>=30],['endl',2,()=>20,m=>m>=(window.ENDLESS_AT||10)],['few',2,()=>5,m=>m>=3],['kill',2,m=>r(900+m*20,10)],['win',2,()=>5]];
const REW=[5,10,20],ONE={star3:1,flaw:1,hard:1,ch2:1,few:1};
const bonus=s=>15+5*Math.min(6,Math.max(0,s-1))+(s>=7?20:0);
// ---- dátum és sorsolás
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function rng(str){let h=2166136261;for(const c of str){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return((h>>>0)%100000)/100000}}
const won=()=>typeof LEVELS!=='undefined'?LEVELS.filter(l=>levelSave(l.id).cleared).length:0;
function pick(t,R,skip){const m=won(),c=POOL.filter(p=>p[1]===t&&(!p[3]||p[3](m))&&!skip.includes(p[0]));const p=c[Math.floor(R()*c.length)]||POOL[t*5];return{id:p[0],t,n:p[2](m),g:0,c:0}}
function fresh(){const R=rng('vv-dq-'+day()),q=[];for(let t=0;t<3;t++)q.push(pick(t,R,q.map(x=>x.id)));return q}
function D(){SAVE.daily=SAVE.daily||{};const d=SAVE.daily;if(d.d!==day()){d.d=day();d.q=fresh();d.sw=0;d.ab=0}return d}
const unlocked=()=>won()>=DQ_AT;
// ---- haladás
let dirty=false;
function add(id,v,max){if(!unlocked())return;const d=D();for(const q of d.q){if(q.id!==id||q.c)continue;const was=q.g>=q.n;
 q.g=max?Math.max(q.g,v):Math.min(q.n,q.g+v);dirty=true;if(!was&&q.g>=q.n){try{typeof mtoast==='function'&&mtoast('📜 '+T().done)}catch(e){};try{sfx('rank')}catch(e){}}}}
const save=()=>{if(dirty){dirty=false;try{persist()}catch(e){}}};
const isE=()=>typeof LV!=='undefined'&&LV&&LV.id==='endless';
// ölés, arany, főellenség, repülő
const _kill=kill;kill=function(e){const g0=S.gold,was=e.gone;const r=_kill.apply(this,arguments);if(!was){const d=ED[e.k]||{};add('kill',1);if(d.boss||d.lord)add('boss',1);if(d.fly)add('fly',1);if(S.gold>g0)add('gold',S.gold-g0)}return r};
// varázslat
if(typeof castAt==='function'){const _c=castAt;castAt=function(){const k=S.aim;const r=_c.apply(this,arguments);if(k&&k!=='hero')add('spell',1);return r}}
// építés és fejlesztés: a tornyokat képkockánként figyeljük
const _up=update;update=function(){const r=_up.apply(this,arguments);if(S&&S.towers){S._dqMax=Math.max(S._dqMax||0,S.towers.length);
 for(const t of S.towers){if(t._dq===undefined){t._dq=t.l||0;add('build',1)}else if((t.l||0)>t._dq){add('up',t.l-t._dq);t._dq=t.l}}
 if(isE()&&S.wave>(S._dqW||0)){S._dqW=S.wave;add('endl',S.wave,1)}}return r};
// csata vége
const _end=end;end=function(win){const over=S&&S.over;const r=_end.apply(this,arguments);if(!over&&win&&!isE()){add('win',1);
 if(S.stars>=3)add('star3',1);if(S.lives>=S.maxLives)add('flaw',1);if(diff()==='hard')add('hard',1);if(LV.ch2||CUR>=30)add('ch2',1);
 const d=D();for(const q of d.q)if(q.id==='few'&&(S._dqMax||0)<=q.n&&!q.c)q.g=q.n}save();return r};
// ---- jutalom
function claimable(){if(!unlocked())return 0;const d=D();let n=d.q.filter(q=>!q.c&&q.g>=q.n).length;if(!d.ab&&d.q.every(q=>q.c))n++;return n}
function give(n){SAVE.gems=(SAVE.gems||0)+n;try{sfx('coin')}catch(e){}}
function claim(i){const d=D(),q=d.q[i];if(!q||q.c||q.g<q.n)return;q.c=1;give(REW[q.t]);try{window.ACH_Q&&ACH_Q()}catch(e){}persist();render();try{placeBtn()}catch(e){}}
function claimAll(){const d=D();if(d.ab||!d.q.every(q=>q.c))return;d.ab=1;const y=SAVE.daily.last===day(-1)?(SAVE.daily.st||0)+1:1;SAVE.daily.st=y;SAVE.daily.last=day();give(bonus(y));try{window.ACH_Q&&ACH_Q(1)}catch(e){}try{sfx('rank')}catch(e){}persist();render();try{placeBtn()}catch(e){}}
function swap(i){const d=D(),q=d.q[i];if(!q||d.sw||q.c||q.g>=q.n)return;const R=rng('vv-dq-sw-'+day()+i);const nq=pick(q.t,R,d.q.map(x=>x.id));d.q[i]=nq;d.sw=1;persist();render()}
// ---- ablak
const box=document.createElement('div');box.id='dq';box.hidden=true;box.innerHTML='<div class="card dqc"><button class="dqx" aria-label="x">✕</button><h2 id="dq-t"></h2><p class="dqs" id="dq-s"></p><div id="dql"></div><div id="dqa"></div><p class="dqh" id="dq-h"></p></div>';
document.body.appendChild(box);
const css=document.createElement('style');css.textContent=`#dq{position:fixed;z-index:38;inset:0;display:grid;place-items:center;background:#000a;padding:16px}#dq[hidden]{display:none}
#dq .dqc{--cw:min(420px,calc(100vw - 32px));width:var(--cw);max-height:94dvh;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;position:relative;text-align:left;padding:calc(var(--cw)*.09) calc(var(--cw)*.078) calc(var(--cw)*.08) calc(var(--cw)*.075);background:url(assets/ui/dqframe.webp) 0 0/100% 100% no-repeat;border:0;box-shadow:none;border-radius:0;filter:drop-shadow(0 10px 18px #000b)}
#dq .dqc::before,#dq .dqc::after{content:none}
#dq h2{margin:2px 40px 4px;text-align:center;font-size:clamp(19px,5.6vw,26px)}#dq .dqs{margin:0 0 10px;text-align:center;font-size:13px;opacity:.8}
#dq .dqc::-webkit-scrollbar{display:none}#dq .dqx{position:absolute;right:calc(var(--cw)*.085);top:calc(var(--cw)*.075);z-index:2;width:34px;height:34px;min-height:0;padding:0;border-radius:50%;font:800 16px system-ui}
.dqi{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center;padding:10px 12px;margin:0 0 9px;border-radius:12px;background:linear-gradient(#fff8e2aa,#f1dfb2aa);border:2px dashed #b9924f;box-shadow:inset 0 0 0 3px #f6e9c8,inset 0 0 12px #c9a46533,0 2px 4px #6a4a1a33}
.dqi.ok{border-color:#6aa04a;box-shadow:inset 0 0 0 3px #eef3d2,inset 0 0 12px #6aa04a33,0 2px 4px #6a4a1a33}.dqi.cl{opacity:.8}
.dqi .tg{font:800 11px system-ui;text-transform:uppercase;letter-spacing:.05em;color:#8a5f10}.dqi.t1 .tg{color:#3f6fb0}.dqi.t2 .tg{color:#a0302a}
.dqi b{display:block;font:700 15px/1.2 system-ui;color:#3a2610;margin:2px 0 6px}
.dqi .bar{height:9px;border-radius:5px;background:#0000001f;box-shadow:inset 0 1px 2px #0003;overflow:hidden}.dqi .bar i{display:block;height:100%;border-radius:5px;background:linear-gradient(#f5b73a,#d98a16)}.dqi.ok .bar i{background:linear-gradient(#6cbf4a,#3f8f2c)}
.dqi .nn{font:700 12px system-ui;opacity:.75;margin-top:3px}
.dqi .rw{display:grid;gap:5px;justify-items:center}.dqi .gm{font:800 15px system-ui;color:#2a6fa0;white-space:nowrap}
.dqi button{min-height:0;padding:6px 12px;font-size:13px;border-radius:10px}
.dqi .sw{background:none;border:1.5px solid #8a5f1088;color:#6a4f2c;padding:3px 9px;font-size:12px}
#dqa .dqi{background:linear-gradient(#fff4d6aa,#ecd6a2aa)}#dq .dqh{margin:6px 0 0;text-align:center;font-size:12px;opacity:.7}`;document.head.appendChild(css);
const GEM='💎';
function render(){if(box.hidden)return;const L2=T(),d=D();txt('#dq-t',L2.title);
 const st=SAVE.daily.last===day()?SAVE.daily.st:SAVE.daily.last===day(-1)?SAVE.daily.st:0;
 $('#dq-s').textContent=L2.sub+(st?' · 🔥 '+L2.streak(st):'');
 $('#dql').innerHTML=d.q.map((q,i)=>{const ok=q.g>=q.n,txtq=L2.q[q.id](q.n),pc=Math.round(100*Math.min(1,q.g/q.n));
  const act=q.c?`<span class="nn">✔ ${L2.got}</span>`:ok?`<button class="primary" data-a="c" data-i="${i}">${L2.claim}</button>`:(!d.sw?`<button class="sw" data-a="s" data-i="${i}" title="${L2.swapT}">↻ ${L2.swap}</button>`:'');
  return `<div class="dqi t${q.t}${ok?' ok':''}${q.c?' cl':''}"><div><span class="tg">${L2.tier[q.t]}</span><b>${txtq}</b>${ONE[q.id]?'':`<div class="bar"><i style="width:${pc}%"></i></div><div class="nn">${Math.min(q.g,q.n)} / ${q.n}</div>`}</div><div class="rw"><span class="gm">+${REW[q.t]} ${GEM}</span>${act}</div></div>`}).join('');
 const all=d.q.every(q=>q.c),nx=SAVE.daily.last===day(-1)?(SAVE.daily.st||0)+1:SAVE.daily.last===day()?SAVE.daily.st:1;
 $('#dqa').innerHTML=`<div class="dqi${all?' ok':''}${d.ab?' cl':''}"><div><span class="tg">${L2.allB}</span><b>${L2.all}</b><div class="nn">${d.q.filter(q=>q.c).length} / 3 · 🔥 ${L2.streak(nx)}</div></div><div class="rw"><span class="gm">+${bonus(nx)} ${GEM}</span>${d.ab?`<span class="nn">✔ ${L2.got}</span>`:all?`<button class="primary" data-a="a">${L2.claim}</button>`:''}</div></div>`;
 const n=new Date(),h=Math.max(1,Math.ceil((new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n)/3600000));$('#dq-h').textContent=L2.left(h)}
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.dqx')){box.hidden=true;try{sfx('click')}catch(x){}if(typeof renderVillage==='function')try{renderVillage()}catch(x){}return}
 const b=e.target.closest('button[data-a]');if(!b)return;const i=+b.dataset.i;if(b.dataset.a==='c')claim(i);else if(b.dataset.a==='s')swap(i);else claimAll();
 if(typeof $==='function'&&$('#vil-gems'))$('#vil-gems').innerHTML=GEMICON+`<span>${SAVE.gems}</span>`});
// gomb a pályatérképen (jól látható helyen), csak ha a kocsma már nyitva van
const mb=document.createElement('button');mb.id='map-dq';mb.innerHTML='<img src="assets/ui/ic_dq.webp?b=1797067541" alt="">';document.body.appendChild(mb);
const mcss=document.createElement('style');mcss.textContent=`#map-dq{position:fixed;z-index:21;width:56px;height:56px;min-height:0;padding:0;border-radius:50%;display:none;place-items:center;background:none;border:0;box-shadow:0 5px 10px #000a}#map-dq img{width:100%;height:100%;display:block;pointer-events:none}
#map-dq.on{display:grid}#map-dq.nw{animation:dqhl 1.6s ease-in-out infinite}#map-dq.hl{animation:dqhl 1s ease-in-out infinite}@keyframes dqhl{50%{transform:scale(1.15);box-shadow:0 0 0 2px #1c1108,0 0 22px 6px #ffd65a}}#map-dq[data-n]:not([data-n=""])::after{content:attr(data-n);position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;padding:0 5px;border-radius:11px;background:#e0402c;border:2px solid #fff3c4;color:#fff;font:800 12px/18px system-ui;animation:vbp 1.4s ease-in-out infinite}
#map-dq b{position:absolute;bottom:-17px;right:-2px;white-space:nowrap;font:800 11px/1 system-ui;color:#ffe7a0;text-shadow:0 1px 2px #000,0 0 4px #000}`;document.head.appendChild(mcss);
// egyszeri bemutató, amikor a napi küldetés először megjelenik a térképen
const IT={hu:['Új: napi küldetések!','Minden nap 3 új küldetés vár rád drágakőért, és ha mind a hármat teljesíted, bónusz is jár. Itt, a térkép jobb felső sarkában a 📜 tekercs gombbal nyithatod meg, de a faluban, a Kocsmában is megtalálod.'],
 en:['New: daily quests!','Every day 3 new quests wait for you, with gems as reward – and a bonus if you finish all three. Open them here with the 📜 scroll button in the top-right corner of the map, or visit the Tavern in your village.'],
 de:['Neu: tägliche Aufträge!','Jeden Tag warten 3 neue Aufträge mit Edelsteinen als Belohnung – und ein Bonus, wenn du alle drei schaffst. Öffne sie hier mit dem 📜 Schriftrollen-Knopf oben rechts auf der Karte oder besuche die Taverne in deinem Dorf.'],
 es:['¡Nuevo: misiones diarias!','Cada día te esperan 3 misiones nuevas con gemas de recompensa, y un bono si completas las tres. Ábrelas aquí con el botón del pergamino 📜 arriba a la derecha del mapa, o visita la Taberna de tu aldea.'],
 fr:['Nouveau : quêtes du jour !','Chaque jour, 3 nouvelles quêtes t’attendent avec des gemmes à la clé, et un bonus si tu réussis les trois. Ouvre-les ici avec le bouton parchemin 📜 en haut à droite de la carte, ou va à la Taverne de ton village.'],
 it:['Novità: missioni giornaliere!','Ogni giorno ti aspettano 3 nuove missioni con gemme in premio, e un bonus se le completi tutte e tre. Aprile qui con il pulsante della pergamena 📜 in alto a destra sulla mappa, oppure visita la Taverna del villaggio.'],
 pt:['Novidade: missões diárias!','Todo dia 3 novas missões esperam por você com gemas de recompensa, e um bônus se completar as três. Abra-as aqui com o botão de pergaminho 📜 no canto superior direito do mapa, ou visite a Taverna da sua vila.'],
 nl:['Nieuw: dagelijkse opdrachten!','Elke dag wachten 3 nieuwe opdrachten met edelstenen als beloning – en een bonus als je ze alle drie haalt. Open ze hier met de 📜 perkamentknop rechtsboven op de kaart, of ga naar de Herberg in je dorp.'],
 pl:['Nowość: zadania dzienne!','Codziennie czekają 3 nowe zadania z klejnotami w nagrodę, a za wykonanie wszystkich trzech – bonus. Otwórz je tutaj przyciskiem zwoju 📜 w prawym górnym rogu mapy albo odwiedź Karczmę w wiosce.'],
 tr:['Yeni: günlük görevler!','Her gün mücevher ödüllü 3 yeni görev seni bekliyor; üçünü de bitirirsen bonus var. Onları buradan, haritanın sağ üst köşesindeki 📜 parşömen düğmesiyle açabilir ya da köyündeki Meyhane’ye gidebilirsin.'],
 ru:['Новое: ежедневные задания!','Каждый день тебя ждут 3 новых задания с самоцветами в награду, а за все три — бонус. Открывай их здесь кнопкой со свитком 📜 в правом верхнем углу карты или загляни в Таверну в деревне.'],
 ja:['新登場：デイリークエスト！','毎日3つの新しいクエストが宝石の報酬つきで待っています。3つすべて達成するとボーナスも！マップ右上の📜巻物ボタン、または村の酒場から開けます。'],
 ko:['신규: 일일 퀘스트!','매일 보석 보상이 걸린 새 퀘스트 3개가 기다립니다. 세 개를 모두 완료하면 보너스도 있어요! 지도 오른쪽 위의 📜 두루마리 버튼이나 마을의 선술집에서 열 수 있습니다.'],
 zh:['新功能：每日任务！','每天有3个新任务等着你，完成可得宝石，三个全部完成还有额外奖励。在地图右上角点击📜卷轴按钮即可打开，也可以去村庄的酒馆查看。']};
function intro(){if(window.NEWS&&NEWS.busy())return;if(SAVE.seen.dqIntro||typeof showCard!=='function')return;SAVE.seen.dqIntro=1;try{persist()}catch(e){}const t=IT[typeof lang!=='undefined'&&IT[lang]?lang:'en'];
 mb.classList.add('hl');setTimeout(()=>mb.classList.remove('hl'),9000);
 showCard({icon:'<img src="assets/village/pub1.webp?b=1797067541" alt="" style="width:88%;height:88%;object-fit:contain">',col:'#c98f1c',kicker:T().b,title:t[0],text:t[1]})}
function placeBtn(){const on=typeof screen!=='undefined'&&screen==='map'&&unlocked();mb.classList.toggle('on',on);if(!on)return;const sc=document.getElementById('mapscroll');if(!sc)return;const r=sc.getBoundingClientRect();
 let top=r.top;document.querySelectorAll('#map .cmdstrip,#map .mapbar').forEach(e=>{const q=e.getBoundingClientRect();if(q.height&&q.bottom>top&&q.top<r.top+80)top=q.bottom});mb.style.left=(r.right-68)+'px';mb.style.top=(top+10)+'px';const n=claimable(),fresh=isNewDay();mb.dataset.n=n?String(n):fresh?'!':'';mb.classList.toggle('nw',fresh&&!n);mb.setAttribute('aria-label',T().role);mb.title=T().role;if(!SAVE.seen.dqIntro)setTimeout(()=>{if(screen==='map'&&mb.classList.contains('on'))intro()},500)}
mb.addEventListener('click',()=>{try{sfx('click')}catch(e){}window.DQ.open()});
if(typeof show==='function'){const _sh=show;show=function(){const r=_sh.apply(this,arguments);const f=()=>{try{placeBtn()}catch(e){}};f();setTimeout(f,60);setTimeout(f,400);return r}}
addEventListener('resize',()=>{try{placeBtn()}catch(e){}});
// új napi küldetések jelzése: amíg a játékos aznap meg nem nyitotta a küldetéseket, „!” a gombon (és a Kocsmán)
function isNewDay(){if(!unlocked())return false;const d=D();return SAVE.daily.sd!==d.d}
window.DQ={claimable,isNewDay,open(){D();SAVE.daily.sd=SAVE.daily.d;box.hidden=false;try{placeBtn()}catch(e){}render();try{persist()}catch(e){}},add,_state:D};
})();
