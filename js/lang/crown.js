// Várvédők – arany korona jutalom és a nehéz fokozat zárolása, minden nyelven
(function(){
const T={
hu:{hardLock:'A nehéz fokozat akkor nyílik meg, ha ezt a pályát normálon teljesítetted.',crownB:n=>`Arany korona! +${n}`,crowns:'Arany koronák'},
en:{hardLock:'Hard unlocks after you clear this level on Normal.',crownB:n=>`Gold crown! +${n}`,crowns:'Gold crowns'},
de:{hardLock:'Schwer wird freigeschaltet, wenn du dieses Level auf Normal schaffst.',crownB:n=>`Goldkrone! +${n}`,crowns:'Goldkronen'},
es:{hardLock:'Difícil se desbloquea al superar este nivel en Normal.',crownB:n=>`¡Corona de oro! +${n}`,crowns:'Coronas de oro'},
fr:{hardLock:'Difficile se débloque après avoir réussi ce niveau en Normal.',crownB:n=>`Couronne d’or ! +${n}`,crowns:'Couronnes d’or'},
it:{hardLock:'Difficile si sblocca dopo aver superato il livello a Normale.',crownB:n=>`Corona d’oro! +${n}`,crowns:'Corone d’oro'},
pt:{hardLock:'O Difícil é liberado após vencer esta fase no Normal.',crownB:n=>`Coroa de ouro! +${n}`,crowns:'Coroas de ouro'},
nl:{hardLock:'Moeilijk wordt vrijgespeeld als je dit level op Normaal haalt.',crownB:n=>`Gouden kroon! +${n}`,crowns:'Gouden kronen'},
pl:{hardLock:'Trudny odblokuje się po ukończeniu poziomu na Normalnym.',crownB:n=>`Złota korona! +${n}`,crowns:'Złote korony'},
tr:{hardLock:'Zor, bu bölümü Normal’de geçince açılır.',crownB:n=>`Altın taç! +${n}`,crowns:'Altın taçlar'},
ru:{hardLock:'«Сложно» откроется после прохождения уровня на «Нормально».',crownB:n=>`Золотая корона! +${n}`,crowns:'Золотые короны'},
ja:{hardLock:'ハードはこのステージをノーマルでクリアすると解放されます。',crownB:n=>`金の王冠！ +${n}`,crowns:'金の王冠'},
ko:{hardLock:'어려움은 이 스테이지를 보통으로 깨면 열립니다.',crownB:n=>`황금 왕관! +${n}`,crowns:'황금 왕관'},
zh:{hardLock:'在普通难度通关此关后解锁困难。',crownB:n=>`金冠！+${n}`,crowns:'金冠'}};
for(const c in I18N)Object.assign(I18N[c],T[c]||T.en);
})();
