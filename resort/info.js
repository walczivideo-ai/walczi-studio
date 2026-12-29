/* sample opening hours and prices for the places on the picture; text order: pl, en, de, cs, sk */
window.INFO = (() => {
const daily = ['codziennie','daily','täglich','denně','denne'];
const T = {
  close: ['Zamknij','Close','Schließen','Zavřít','Zavrieť'],
  note: ['To tylko próbka: godziny i ceny są przykładowe.','This is only a demo: hours and prices are examples.','Nur ein Muster: Zeiten und Preise sind Beispiele.','Jde jen o ukázku: časy a ceny jsou smyšlené.','Ide len o ukážku: časy a ceny sú vymyslené.'],
  menuNote: ['Menu jest przykładowe.','The menu is a sample.','Die Speisekarte ist ein Beispiel.','Jídelní lístek je jen ukázkový.','Jedálny lístok je len ukážkový.'],
  free: ['bezpłatnie','free','kostenlos','zdarma','zadarmo'],
};
const P = {
restauracja: {title: ['Restauracja','Restaurant','Restaurant','Restaurace','Reštaurácia'], menu: true, sections: [
  {head: ['Godziny otwarcia','Opening hours','Öffnungszeiten','Otevírací doba','Otváracie hodiny'], rows: [
    [daily, '8:00–22:00'], [['śniadania','breakfast','Frühstück','snídaně','raňajky'], '8:00–11:00']]},
  {head: ['Przykładowe menu','Sample menu','Beispielkarte','Ukázkové menu','Ukážkové menu'], rows: [
    [['Żurek na zakwasie','Sour rye soup','Sauerteigsuppe','Kyselá žitná polévka','Kyslá ražná polievka'], 24],
    [['Rosół z domowym makaronem','Chicken soup with noodles','Hühnerbrühe mit Nudeln','Kuřecí vývar s nudlemi','Slepačí vývar s rezancami'], 19],
    [['Pierogi ruskie','Potato and cheese dumplings','Piroggen mit Kartoffel und Quark','Pirohy s bramborem a tvarohem','Pirohy so zemiakmi a tvarohom'], 34],
    [['Placek po zbójnicku','Potato pancake with goulash','Kartoffelpuffer mit Gulasch','Bramborák s gulášem','Zemiaková placka s gulášom'], 46],
    [['Pstrąg z pieca','Oven-baked trout','Forelle aus dem Ofen','Pečený pstruh','Pečený pstruh'], 58],
    [['Szarlotka na ciepło','Warm apple pie','Warmer Apfelkuchen','Teplý jablečný koláč','Teplý jablkový koláč'], 22],
    [['Grzane wino','Mulled wine','Glühwein','Svařené víno','Varené víno'], 20],
    [['Gorąca czekolada','Hot chocolate','Heiße Schokolade','Horká čokoláda','Horúca čokoláda'], 18]]}]},
wypozyczalnia: {title: ['Wypożyczalnia sprzętu','Equipment rental','Skiverleih','Půjčovna','Požičovňa'], sections: [
  {head: ['Godziny otwarcia','Opening hours','Öffnungszeiten','Otevírací doba','Otváracie hodiny'], rows: [[daily, '8:00–19:00']]},
  {head: ['Cennik za dzień','Prices per day','Preise pro Tag','Ceník za den','Cenník za deň'], rows: [
    [['Narty, buty i kije','Skis, boots and poles','Ski, Schuhe und Stöcke','Lyže, boty a hole','Lyže, lyžiarky a palice'], 80],
    [['Snowboard z butami','Snowboard with boots','Snowboard mit Boots','Snowboard s botami','Snowboard s topánkami'], 80],
    [['Zestaw dziecięcy','Children\'s set','Kinderset','Dětská sada','Detská súprava'], 50],
    [['Kask','Helmet','Helm','Helma','Prilba'], 20],
    [['Serwis i smarowanie','Service and waxing','Service und Wachsen','Servis a voskování','Servis a voskovanie'], 45]]}]},
szkolka: {title: ['Szkółka dla dzieci',"Kids' ski school",'Kinderskischule','Dětská škola','Detská škola'], sections: [
  {head: ['Godziny zajęć','Lesson hours','Kurszeiten','Výuka','Výučba'], rows: [
    [daily, '9:00–16:00'], [['wiek dzieci','ages','Alter','věk dětí','vek detí'], '4–12']]},
  {head: ['Cennik','Prices','Preise','Ceník','Cenník'], rows: [
    [['Lekcja indywidualna, 1 h','Private lesson, 1 h','Einzelstunde, 1 Std.','Individuální lekce, 1 h','Individuálna lekcia, 1 h'], 150],
    [['Zajęcia w grupie, 2 h','Group lesson, 2 h','Gruppenkurs, 2 Std.','Skupinová lekce, 2 h','Skupinová lekcia, 2 h'], 120],
    [['Kurs 5 dni','5-day course','5-Tage-Kurs','Kurz na 5 dní','Kurz na 5 dní'], 520]]}]},
lodowisko: {title: ['Lodowisko','Ice rink','Eislaufbahn','Kluziště','Klzisko'], sections: [
  {head: ['Godziny otwarcia','Opening hours','Öffnungszeiten','Otevírací doba','Otváracie hodiny'], rows: [
    [daily, '10:00–21:00'], [['czyszczenie lodu','ice resurfacing','Eisaufbereitung','úprava ledu','úprava ľadu'], '15:00–15:30']]},
  {head: ['Cennik','Prices','Preise','Ceník','Cenník'], rows: [
    [['Bilet normalny, 1 h','Adult, 1 h','Erwachsene, 1 Std.','Dospělý, 1 h','Dospelý, 1 h'], 20],
    [['Bilet ulgowy, 1 h','Child or student, 1 h','Ermäßigt, 1 Std.','Zlevněné, 1 h','Zľavnené, 1 h'], 15],
    [['Wypożyczenie łyżew','Skate hire','Schlittschuhverleih','Půjčení bruslí','Požičanie korčúľ'], 15]]}]},
parking: {title: ['Parking','Parking','Parkplatz','Parkoviště','Parkovisko'], sections: [
  {head: ['Dostępność','Availability','Verfügbarkeit','Dostupnost','Dostupnosť'], rows: [
    [['otwarty','open','geöffnet','otevřeno','otvorené'], '24/7'], [['liczba miejsc','spaces','Stellplätze','počet míst','počet miest'], '60']]},
  {head: ['Opłaty','Fees','Gebühren','Poplatky','Poplatky'], rows: [
    [['Goście domków','Chalet guests','Hüttengäste','Hosté chat','Hostia chát'], T.free],
    [['Pozostali, 1 h','Visitors, 1 h','Besucher, 1 Std.','Ostatní, 1 h','Ostatní, 1 h'], 5],
    [['Pozostali, cały dzień','Visitors, all day','Besucher, ganzer Tag','Ostatní, celý den','Ostatní, celý deň'], 30]]}]},
wyciag: {title: ['Wyciąg i stok','Ski lift and slope','Lift und Piste','Lanovka a sjezdovka','Lanovka a zjazdovka'], sections: [
  {head: ['Godziny','Hours','Zeiten','Provozní doba','Prevádzkové hodiny'], rows: [
    [['wyciąg, codziennie','lift, daily','Lift, täglich','lanovka, denně','lanovka, denne'], '9:00–16:00'],
    [['jazda wieczorna, pt. i sob.','night skiing, Fri and Sat','Nachtski, Fr und Sa','večerní lyžování, pá a so','večerné lyžovanie, pi a so'], '17:00–20:00']]},
  {head: ['Ratrakowanie','Slope grooming','Pistenpflege','Úprava sjezdovky','Úprava zjazdovky'], rows: [
    [['po jeździe dziennej','after day skiing','nach dem Tagesbetrieb','po denním provozu','po dennej prevádzke'], '16:00–17:00'],
    [['na noc, przed otwarciem','overnight, for the morning','über Nacht für den Morgen','na noc, před otevřením','na noc, pred otvorením'], '20:00–22:00']]},
  {head: ['Karnety','Lift passes','Skipässe','Skipasy','Skipasy'], rows: [
    [['3 godziny','3 hours','3 Stunden','3 hodiny','3 hodiny'], 110],
    [['1 dzień','1 day','1 Tag','1 den','1 deň'], 150],
    [['1 dzień, ulgowy','1 day, reduced','1 Tag, ermäßigt','1 den, zlevněný','1 deň, zľavnený'], 110],
    [['3 dni','3 days','3 Tage','3 dny','3 dni'], 400]]}]},
};
return {T, P};
})();
