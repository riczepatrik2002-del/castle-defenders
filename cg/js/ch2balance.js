// Várvédők – II. fejezet végső életerő-szorzói (12-09): az új útvonalakhoz és hullámokhoz igazítva, szimulátorral
// (átlagos és gyenge bot). Utoljára töltődik be, felülírja a korábbi pályánkénti hp-hangolásokat.
(function(){
const HP={'swamp-1':2.0,'swamp-2':1.7,'swamp-3':1.65,'swamp-4':2.2,'swamp-5':1.6,'swamp-6':2.2,'swamp-7':1.9,'swamp-8':2.2,'swamp-9':1.75,'swamp-10':1.7,
 'crystal-1':1.45,'crystal-2':1.6,'crystal-3':1.8,'crystal-4':2.2,'crystal-5':2.1,'crystal-6':1.26,'crystal-7':1.95,'crystal-8':2.3,'crystal-9':2.3,'crystal-10':2.6,
 'volcano-1':2.55,'volcano-2':2.0,'volcano-3':2.25,'volcano-4':2.3,'volcano-5':2.9,'volcano-6':3.0,'volcano-7':2.7,'volcano-8':2.35,'volcano-9':3.0,'volcano-10':2.25};
for(const lv of LEVELS)if(HP[lv.id]){lv.hp=HP[lv.id];lv._dk=1}
})();
