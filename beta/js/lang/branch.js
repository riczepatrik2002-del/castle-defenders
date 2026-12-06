// Várvédők – toronyirány kipróbálása: választás után rövid ideig ingyen cserélhető
(function(){
const T={
hu:{brHint:'Választás után 25 mp-ig ingyen cserélhetsz a két irány között.',brTry:s=>`Próbaidő: ${s} mp – ingyen cserélheted`},
en:{brHint:'After choosing, you can switch between the two paths for free for 25 s.',brTry:s=>`Trial: ${s} s – switch for free`},
de:{brHint:'Nach der Wahl kannst du 25 s lang kostenlos zwischen beiden Wegen wechseln.',brTry:s=>`Probezeit: ${s} s – kostenlos wechseln`},
es:{brHint:'Tras elegir, puedes cambiar gratis entre las dos ramas durante 25 s.',brTry:s=>`Prueba: ${s} s – cambia gratis`},
fr:{brHint:'Après ton choix, tu peux changer de voie gratuitement pendant 25 s.',brTry:s=>`Essai : ${s} s – change gratuitement`},
it:{brHint:'Dopo la scelta puoi cambiare ramo gratis per 25 s.',brTry:s=>`Prova: ${s} s – cambia gratis`},
pt:{brHint:'Depois de escolher, você pode trocar de ramo de graça por 25 s.',brTry:s=>`Teste: ${s} s – troque de graça`},
nl:{brHint:'Na je keuze kun je 25 s gratis wisselen tussen beide paden.',brTry:s=>`Proeftijd: ${s} s – gratis wisselen`},
pl:{brHint:'Po wyborze przez 25 s możesz za darmo zmienić ścieżkę.',brTry:s=>`Próba: ${s} s – zmień za darmo`},
tr:{brHint:'Seçtikten sonra 25 sn boyunca iki yol arasında ücretsiz geçiş yapabilirsin.',brTry:s=>`Deneme: ${s} sn – ücretsiz değiştir`},
ru:{brHint:'После выбора 25 с можно бесплатно переключаться между ветками.',brTry:s=>`Проба: ${s} с – смена бесплатно`},
ja:{brHint:'選択後25秒間は、2つのルートを無料で切り替えられます。',brTry:s=>`お試し：残り${s}秒 – 無料で切替`},
ko:{brHint:'선택 후 25초 동안 두 경로를 무료로 바꿀 수 있습니다.',brTry:s=>`체험: ${s}초 – 무료 변경`},
zh:{brHint:'选择后25秒内可免费切换两条路线。',brTry:s=>`试用：${s}秒 – 免费切换`}};
for(const c in I18N)Object.assign(I18N[c],T[c]||T.en);
})();
