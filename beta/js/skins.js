// Várvédők – hős-skinek koronákért (12-10)
// A skin magától feloldódik, amint a játékosnak megvan a szükséges számú koronája (a koronák nem fogynak el).
// Csak a kinézetet változtatja; a hős szintje, ereje és képességei ugyanúgy fejlődnek. A hős képernyőjén fel- és levehető.
(function(){
// csak azok a skinek jelennek meg, amelyeknek már van képe (img:1)
const SKINS=[
 {id:'ranger',need:10,img:1,sheet:{fw:208,fh:230,fig:171}},
 {id:'sultan',need:20,img:1,sheet:{fw:160,fh:195,fig:171}},{id:'ice',need:30,img:1,sheet:{fw:202,fh:211,fig:171}},{id:'night',need:45,img:1,sheet:{fw:201,fh:204,fig:171}},{id:'sun',need:60,img:1,sheet:{fw:203,fh:204,fig:171}},
 // fejezetzáró jutalom: a 90. pálya (a III. fejezet fináléja) teljesítésekor nyílik meg, korona nélkül
 {id:'shadow',lvl:89,img:1,sheet:{fw:283,fh:243,fig:171}}];
for(const s of SKINS)if(s.img)HSHEETS['sk_'+s.id]=Object.assign({src:`assets/units/hs_sk_${s.id}.png?b=1797972533`},s.sheet);
const crowns=()=>LEVELS.filter(l=>(levelSave(l.id).rank||0)>=3).length;
const owned=s=>s.lvl!=null?!!(LEVELS[s.lvl]&&levelSave(LEVELS[s.lvl].id).cleared):crowns()>=s.need;
window.heroSkin=()=>{const id=SAVE.skin,s=id&&SKINS.find(x=>x.id===id&&x.img);return s&&owned(s)?'sk_'+s.id:''};
const TX={
hu:{t:'Skinek',on:'Viselve',put:'Felvesz',off:'Levesz',need:n=>`${n} korona kell`,have:(a,b)=>`Koronáid: ${a} / ${b}`,new:'Új skin a hősödnek:',tip:'A skin csak a kinézetet változtatja, a hős ereje ugyanúgy fejlődik. Koronát a nehéz fokozat 3 csillagos győzelmeiért kapsz.',
 n:{ranger:'Erdei vadász',sultan:'Sivatagi szultán',ice:'Jéglovag',night:'Éjlovag',sun:'Napkirály',shadow:'Árnyékvadász'}},
en:{t:'Skins',on:'Equipped',put:'Equip',off:'Remove',need:n=>`Needs ${n} crowns`,have:(a,b)=>`Your crowns: ${a} / ${b}`,new:'New skin for your hero:',tip:'A skin only changes the look – your hero keeps growing stronger as usual. Crowns are earned with 3-star wins on Hard.',
 n:{ranger:'Forest Ranger',sultan:'Desert Sultan',ice:'Ice Knight',night:'Night Knight',sun:'Sun King',shadow:'Shadow Hunter'}},
de:{t:'Skins',on:'Angelegt',put:'Anlegen',off:'Ablegen',need:n=>`${n} Kronen nötig`,have:(a,b)=>`Deine Kronen: ${a} / ${b}`,new:'Neuer Skin für deinen Helden:',tip:'Ein Skin ändert nur das Aussehen – dein Held wird wie gewohnt stärker. Kronen gibt es für 3-Sterne-Siege auf Schwer.',
 n:{ranger:'Waldläufer',sultan:'Wüstensultan',ice:'Eisritter',night:'Nachtritter',sun:'Sonnenkönig',shadow:'Schattenjäger'}},
es:{t:'Aspectos',on:'Equipado',put:'Equipar',off:'Quitar',need:n=>`Necesitas ${n} coronas`,have:(a,b)=>`Tus coronas: ${a} / ${b}`,new:'Nuevo aspecto para tu héroe:',tip:'Un aspecto solo cambia la apariencia: tu héroe sigue haciéndose más fuerte. Las coronas se ganan con victorias de 3 estrellas en difícil.',
 n:{ranger:'Guardabosques',sultan:'Sultán del desierto',ice:'Caballero de hielo',night:'Caballero nocturno',sun:'Rey Sol',shadow:'Cazador de sombras'}},
fr:{t:'Apparences',on:'Équipée',put:'Équiper',off:'Retirer',need:n=>`${n} couronnes requises`,have:(a,b)=>`Tes couronnes : ${a} / ${b}`,new:'Nouvelle apparence pour ton héros :',tip:'Une apparence ne change que le look : ton héros continue de progresser normalement. Les couronnes s’obtiennent avec des victoires 3 étoiles en difficile.',
 n:{ranger:'Rôdeur des bois',sultan:'Sultan du désert',ice:'Chevalier de glace',night:'Chevalier de la nuit',sun:'Roi Soleil',shadow:'Chasseur d’ombres'}},
it:{t:'Skin',on:'Indossata',put:'Indossa',off:'Togli',need:n=>`Servono ${n} corone`,have:(a,b)=>`Le tue corone: ${a} / ${b}`,new:'Nuova skin per il tuo eroe:',tip:'Una skin cambia solo l’aspetto: l’eroe continua a rafforzarsi come sempre. Le corone si ottengono con vittorie a 3 stelle a difficile.',
 n:{ranger:'Ramingo della foresta',sultan:'Sultano del deserto',ice:'Cavaliere di ghiaccio',night:'Cavaliere della notte',sun:'Re Sole',shadow:'Cacciatore d’ombre'}},
pt:{t:'Visuais',on:'Equipado',put:'Equipar',off:'Remover',need:n=>`Precisa de ${n} coroas`,have:(a,b)=>`Suas coroas: ${a} / ${b}`,new:'Novo visual para o seu herói:',tip:'Um visual só muda a aparência – seu herói continua ficando mais forte. Coroas vêm de vitórias de 3 estrelas no difícil.',
 n:{ranger:'Patrulheiro da floresta',sultan:'Sultão do deserto',ice:'Cavaleiro de gelo',night:'Cavaleiro noturno',sun:'Rei Sol',shadow:'Caçador das sombras'}},
nl:{t:'Skins',on:'Gedragen',put:'Aantrekken',off:'Uittrekken',need:n=>`${n} kronen nodig`,have:(a,b)=>`Jouw kronen: ${a} / ${b}`,new:'Nieuwe skin voor je held:',tip:'Een skin verandert alleen het uiterlijk – je held wordt gewoon sterker. Kronen verdien je met 3-sterrenoverwinningen op moeilijk.',
 n:{ranger:'Woudloper',sultan:'Woestijnsultan',ice:'IJsridder',night:'Nachtridder',sun:'Zonnekoning',shadow:'Schaduwjager'}},
pl:{t:'Skórki',on:'Założona',put:'Załóż',off:'Zdejmij',need:n=>`Potrzeba ${n} koron`,have:(a,b)=>`Twoje korony: ${a} / ${b}`,new:'Nowa skórka dla bohatera:',tip:'Skórka zmienia tylko wygląd – bohater dalej rośnie w siłę. Korony zdobywasz za zwycięstwa na 3 gwiazdki na trudnym.',
 n:{ranger:'Leśny tropiciel',sultan:'Pustynny sułtan',ice:'Lodowy rycerz',night:'Nocny rycerz',sun:'Król Słońce',shadow:'Łowca cieni'}},
tr:{t:'Kostümler',on:'Giyildi',put:'Giy',off:'Çıkar',need:n=>`${n} taç gerekli`,have:(a,b)=>`Taçların: ${a} / ${b}`,new:'Kahramanın için yeni kostüm:',tip:'Kostüm yalnızca görünümü değiştirir; kahramanın her zamanki gibi güçlenir. Taçlar zor modda 3 yıldızlı zaferlerle kazanılır.',
 n:{ranger:'Orman korucusu',sultan:'Çöl sultanı',ice:'Buz şövalyesi',night:'Gece şövalyesi',sun:'Güneş Kral',shadow:'Gölge Avcısı'}},
ru:{t:'Облики',on:'Надет',put:'Надеть',off:'Снять',need:n=>`Нужно корон: ${n}`,have:(a,b)=>`Твои короны: ${a} / ${b}`,new:'Новый облик для героя:',tip:'Облик меняет только внешний вид – герой продолжает становиться сильнее. Короны дают за победы на 3 звезды на сложном.',
 n:{ranger:'Лесной следопыт',sultan:'Султан пустыни',ice:'Ледяной рыцарь',night:'Ночной рыцарь',sun:'Король-Солнце',shadow:'Охотник на тени'}},
ja:{t:'スキン',on:'装備中',put:'装備',off:'外す',need:n=>`王冠${n}個が必要`,have:(a,b)=>`王冠：${a} / ${b}`,new:'英雄の新しいスキン：',tip:'スキンは見た目だけが変わり、英雄はいつも通り強くなります。王冠はむずかしいで星3つのクリアで手に入ります。',
 n:{ranger:'森のレンジャー',sultan:'砂漠のスルタン',ice:'氷の騎士',night:'夜の騎士',sun:'太陽王',shadow:'影の狩人'}},
ko:{t:'스킨',on:'착용 중',put:'착용',off:'해제',need:n=>`왕관 ${n}개 필요`,have:(a,b)=>`내 왕관: ${a} / ${b}`,new:'영웅의 새 스킨:',tip:'스킨은 외형만 바꿉니다. 영웅은 평소처럼 계속 강해집니다. 왕관은 어려움 난이도 별 3개 승리로 얻습니다.',
 n:{ranger:'숲의 순찰자',sultan:'사막의 술탄',ice:'얼음 기사',night:'밤의 기사',sun:'태양왕',shadow:'그림자 사냥꾼'}},
zh:{t:'皮肤',on:'已穿戴',put:'穿戴',off:'卸下',need:n=>`需要${n}顶王冠`,have:(a,b)=>`你的王冠：${a} / ${b}`,new:'英雄的新皮肤：',tip:'皮肤只改变外观，英雄会照常变强。王冠可在困难难度下以三星胜利获得。',
 n:{ranger:'森林游侠',sultan:'沙漠苏丹',ice:'冰霜骑士',night:'暗夜骑士',sun:'太阳王',shadow:'暗影猎手'}}};
const T=()=>TX[typeof lang!=='undefined'&&TX[lang]?lang:'en'];
const css=document.createElement('style');css.textContent=`.skrow{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}
.skc{position:relative;display:grid;justify-items:center;gap:3px;padding:6px 4px 8px;border-radius:12px;background:#0003;border:2px solid #6a4a2a}
.skc.on{border-color:#e9b63b;box-shadow:0 0 10px #e9b63b88}.skc img{width:78px;height:78px;object-fit:contain}.skc.lk img{filter:brightness(.25) grayscale(1)}
.skc b{font:800 12px/1.1 system-ui;text-align:center;color:#ffe7a0}.skc small{font:700 11px system-ui;opacity:.85;text-align:center}
.skc button{min-height:0;padding:4px 10px;font-size:12px;border-radius:9px}.sktip{font-size:12px;margin:6px 0 0;padding:5px 8px;border-radius:8px;background:#000a;color:#f3e6c8}`;document.head.appendChild(css);
function section(){const L2=T(),c=crowns(),list=SKINS.filter(s=>s.img);if(!list.length)return'';
 return `<section class="hrsec"><h3>${L2.t}</h3><p class="sktip">👑 ${L2.have(c,LEVELS.length)}</p><div class="skrow">${list.map(s=>{const ok=owned(s),on=SAVE.skin===s.id&&ok;
  return `<div class="skc${on?' on':''}${ok?'':' lk'}"><img src="assets/units/sk_${s.id}.png?b=1797972533" alt=""><b>${L2.n[s.id]}</b>${ok?(on?`<button data-skin="">${L2.off}</button><small>✔ ${L2.on}</small>`:`<button class="primary" data-skin="${s.id}">${L2.put}</button>`):`<small>🔒 ${s.lvl!=null?(s.lvl+1)+'.':s.need+' 👑'}</small>`}</div>`}).join('')}</div><p class="sktip">${L2.tip}</p></section>`}
const _r=renderHeroScr;renderHeroScr=function(){const r=_r.apply(this,arguments);try{const w=$('#hrwrap'),sk=heroSkin();
 if(sk){const im=w.querySelector('.hrstage>img');if(im)im.src=`assets/units/${sk}.png?b=1797972533`}
 const first=w.querySelector('.hrsec');if(first)first.insertAdjacentHTML('beforebegin',section())}catch(e){}return r};
document.addEventListener('click',e=>{const b=e.target.closest('#hrwrap [data-skin]');if(!b)return;SAVE.skin=b.dataset.skin;try{sfx('click')}catch(x){}persist();
 const hk=heroImgName();try{loadU(hk);hsReady(hk)}catch(x){}renderHeroScr();try{typeof renderSpells==='function'&&renderSpells()}catch(x){}});
// új skin jelzése a csata után
const _end=end;end=function(win){const o0=SKINS.map(owned);const r=_end.apply(this,arguments);try{for(const [i,s] of SKINS.entries())if(s.img&&!o0[i]&&owned(s)){typeof mtoast==='function'&&mtoast('👑 '+T().new+' '+T().n[s.id]);break}}catch(e){}return r};
window.SKINS=SKINS;
})();
