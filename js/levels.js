// Várvédők – pályák
// Pályák leírása. Új pálya = új elem ebben a listában.
// Mezők: id (egyedi, a mentés és a fordítás kulcsa), world (forest/desert/snow),
//   cols/rows (rácsméret), gold (kezdő arany), lives (életek),
//   path vagy paths (az ellenségek útja/útjai töréspontokkal; több út = több bejárat;
//     a mellékút elég, ha a főút egyik töréspontjáig tart, onnan a főúton megy tovább),
//   hp (opcionális ellenség-életerő szorzó), castle (a vár bal felső mezője és szélessége),
//   trees/rocks (díszek, ide nem lehet építeni), waves (hullámok csoportokkal).
// Csillagok: 3 csillag, ha az életek legalább 90%-a megmaradt, 2 csillag, ha legalább 50%, különben 1.
// path: töréspontok rácskoordinátában (oszlop, sor); az első lehet a táblán kívül (-1).
const LEVELS=[
 {id:'forest-1',world:'forest',cols:9,rows:14,gold:120,lives:20,
  path:[[1,-1],[1,2],[7,2],[7,5],[2,5],[2,8],[6,8],[6,11],[4,11],[4,13]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[4,0],[8,0],[0,4],[5,4],[4,6],[8,7],[0,10],[8,12],[1,12],[0,13],[8,13],[3,0]],
  rocks:[[3,10],[7,9],[5,0]],
  // Hullámok: minden sor egy hullám, csoportokkal [ellenség, darab, (időköz)]
  waves:[
   [['goblin',6]],
   [['goblin',8]],
   [['goblin',4],['wolf',3],['goblin',3]],
   [['goblin',4],['wolf',4],['ork',2],['goblin',2]],
   [['goblin',5],['wolf',4],['ork',3]],
   [['goblin',6],['wolf',6],['ork',4],['troll',1]]
  ]},
 {id:'forest-2',world:'forest',cols:9,rows:14,gold:140,lives:20,
  path:[[-1,2],[3,2],[3,5],[7,5],[7,9],[2,9],[2,12],[4,12],[4,13]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[5,0],[8,0],[8,2],[0,6],[5,7],[8,11],[0,13],[8,13],[1,4],[6,11]],
  rocks:[[5,3],[1,10],[6,12]],
  waves:[
   [['goblin',5],['wolf',3]],
   [['wolf',6],['goblin',4]],
   [['goblin',6],['ork',2],['wolf',4]],
   [['wolf',8],['ork',3]],
   [['goblin',6],['wolf',6],['ork',3],['troll',1]],
   [['ork',4],['wolf',8],['goblin',6]],
   [['wolf',10],['ork',5]],
   [['wolf',12],['ork',8],['troll',1],['ork',6],['troll',1]]
  ]},
 {id:'forest-3',world:'forest',cols:9,rows:14,gold:150,lives:20,hp:1.05,
  path:[[7,-1],[7,3],[1,3],[1,7],[6,7],[6,10],[2,10],[2,12],[4,12],[4,13]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[3,0],[5,1],[8,5],[4,5],[0,10],[8,9],[8,12],[0,13],[8,13],[4,9]],
  rocks:[[3,1],[7,11],[0,5]],
  waves:['g8','g6 o2','w6 g6','o4 w6 g4','o6 g6 t1','w10 o4 b4','o8 g8','w10 o6 w4','o10 w8 b6','o10 t1 w14 o8 t2']},
 {id:'forest-4',world:'forest',cols:9,rows:14,gold:160,lives:20,hp:1.15,
  // két bejárat: bal felső és jobb felső, a 10. sorban összefutnak
  paths:[[[1,-1],[1,3],[5,3],[5,6],[2,6],[2,10],[4,10],[4,13]],
         [[7,-1],[7,10],[4,10]]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[3,0],[8,0],[3,5],[8,12],[0,13],[8,13],[0,8],[6,1],[4,7]],
  rocks:[[3,8],[6,12],[0,11]],
  waves:['g4 g4','g5 w3','w4 g4 o2','g6 w4 k2','o3 g6 w4 t1','w6 w6','o4 o4 g6 k3','w8 o3 w6','o5 o5 b6','g8 w8 o4 t1','w10 o6 k4 b6','o8 w10 t1 o6 t1 d1']},
 {id:'desert-1',world:'desert',cols:9,rows:14,gold:170,lives:20,hp:1.15,
  path:[[-1,1],[6,1],[6,4],[2,4],[2,7],[7,7],[7,11],[4,11],[4,13]],
  castle:{x:3,y:13,w:3},
  trees:[[0,3],[8,0],[4,2],[8,5],[0,9],[5,9],[1,12],[8,13],[0,13],[3,6]],
  rocks:[[1,6],[6,9],[2,10]],
  waves:['g8','w6 g4','g6 o3 s1','w8 o2','g8 o4 t1','w10 g6 s2','o6 w6','w8 o6 g6 l4','o8 w8','o6 w10 o4 t1 l6 s2','w12 o6','o10 w12 t2 b8']},
 {id:'desert-2',world:'desert',cols:9,rows:14,gold:180,lives:20,hp:1.2,
  // felülről és jobbról, az oázisnál (6,5) összefutnak
  paths:[[[2,-1],[2,5],[6,5],[6,9],[4,9],[4,13]],
         [[9,3],[6,3],[6,5]]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[5,0],[8,0],[0,7],[3,7],[8,7],[0,12],[8,12],[7,11],[1,10]],
  rocks:[[4,1],[8,10],[2,11]],
  waves:['g5 g5','w4 w4 l4','g6 o2','w6 o3','o3 o3 t1 s2','w8 w6','o4 o4 w6 b6','g8 g8 o4','w10 o5 x3','o6 o6 t1 w8','w10 w10 k4','o8 o8','w12 o6 o6 x5 s3','o8 w12 t1 o8 t1']},
 {id:'desert-3',world:'desert',cols:9,rows:14,gold:180,lives:20,hp:1.1,
  path:[[4,-1],[4,1],[1,1],[1,4],[7,4],[7,7],[1,7],[1,10],[7,10],[7,12],[4,12],[4,13]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[8,0],[6,2],[3,2],[0,5],[8,6],[4,8],[0,12],[8,13],[2,12]],
  rocks:[[5,5],[3,11],[8,9]],
  waves:['g8','w8','g8 o3 x4','w10 o2','o5 g8 t1','w12 s2 l4','o6 w8','o8 g10 b8','w14 o4','o8 w8 t1 k5 x4','w12 o8','o10 w10 l8 s3','o12 w12','w16 o8 b10 x6','o10 t1 w14 o10 t2 u1']},
 {id:'snow-1',world:'snow',cols:9,rows:14,gold:200,lives:20,hp:1.25,
  path:[[8,-1],[8,2],[2,2],[2,5],[6,5],[6,8],[1,8],[1,11],[4,11],[4,13]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[5,0],[0,4],[4,3],[8,6],[3,7],[8,10],[6,11],[0,13],[8,13]],
  rocks:[[6,3],[4,9],[2,12]],
  waves:['g8','g6 w4 b6','o3 g6','w8 o3 k3','o5 w6 t1','g10 o4 x4','w10 o5','o8 w8 s3 l6','w12 o6','o8 w10 t1 b10','o10 w10','w14 o8 k6 x6','o12 w12','w16 o10 l10 s4','o14 w14 t1','o12 t1 w16 t2 b12 k6']},
 {id:'snow-2',world:'snow',cols:9,rows:14,gold:220,lives:20,hp:1.3,
  // felülről és jobbról, a 9. sorban összefutnak
  paths:[[[1,-1],[1,3],[4,3],[4,6],[1,6],[1,9],[4,9],[4,13]],
         [[9,5],[7,5],[7,9],[4,9]]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[6,0],[8,1],[3,1],[6,3],[2,4],[8,11],[0,12],[6,12],[2,11]],
  rocks:[[5,7],[0,8],[8,8]],
  waves:['g5 g5','w5 w5','o2 g6 g6 k4','w6 o3 w6','o4 o4 t1 b8','w8 w8','o5 o5 g6 x6','w10 o4 w6','o6 o6 l8 s3','w10 o6 t1 o4','w12 w8 k6 b8','o8 o8 w8','w12 o6 o6 x8 l8','o10 w10','o10 o10 t1 b12 s4','w14 w12','o12 o10 k8 x8','o10 w12 t1 o10 t2 d1']},
 {id:'snow-3',world:'snow',cols:9,rows:14,gold:250,lives:20,hp:1.35,
  // nagy finálé: balról és jobbról, a vár előtt (4,11) futnak össze
  paths:[[[-1,1],[3,1],[3,4],[1,4],[1,8],[3,8],[3,11],[4,11],[4,13]],
         [[9,1],[5,1],[5,6],[7,6],[7,10],[5,10],[5,11],[4,11]]],
  castle:{x:3,y:13,w:3},
  trees:[[0,0],[4,0],[8,0],[2,6],[4,3],[8,3],[0,11],[8,12],[6,8],[0,13],[8,13]],
  rocks:[[3,6],[6,12],[1,10]],
  waves:['g6 g6','w6 w6 b6','o3 g8 o3','w8 w8 k4','o4 o4 t1','w10 o4 w6 x6','o6 o6','w12 w10 s4 l8','o8 g10 o6','o6 w10 t1 o6 t1 d1','w14 o6','o10 o10 b12 k6','w14 w12','o10 w10 o6 x8 s4','o12 o12 t1','w16 w14 l12 k8','o14 o12','w16 o12 t1 b14 x8','o14 o14 w12','o12 t1 w16 o12 t2 t1 c1']}
];
// A térkép pontjai (360×1000-es térképen), alulról felfelé haladva.
// Ahol még nincs pálya a LEVELS-ben, ott „Hamarosan” látszik.
// Pályapontok a festett világtérképen (a kép pixeleiben, 941×1672); a 11. pont a következő, még készülő pálya
const MAP_W=941,MAP_H=1672;
const MAP_NODES=[
 {x:415,y:1358,world:'forest'},{x:614,y:1219,world:'forest'},{x:296,y:1082,world:'forest'},{x:645,y:971,world:'forest'},
 {x:458,y:822,world:'desert'},{x:336,y:652,world:'desert'},{x:659,y:568,world:'desert'},
 {x:427,y:425,world:'snow'},{x:372,y:268,world:'snow'},{x:679,y:200,world:'snow'},{x:543,y:90,world:'snow'}
];
