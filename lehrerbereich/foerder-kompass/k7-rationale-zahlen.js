/* Förder-Kompass, Thema Rationale Zahlen (Klasse 7).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k7-rationale-zahlen']={
  titel:'Rationale Zahlen',klasse:7,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k7-rationale-zahlen/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k7-rationale-zahlen/hefte/starterheft.pdf',B:'../ru/k7-rationale-zahlen/hefte/brueckenheft.pdf',P:'../ru/k7-rationale-zahlen/hefte/pflichtheft.pdf',A:'../ru/k7-rationale-zahlen/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[6,'Über oder unter null?'],'1.2':[7,'Thermometer ablesen'],'1.3':[8,'Minus oder Plus?'],'2.1':[12,'Zahlen ablesen'],'2.2':[13,'Was ist kleiner?'],'2.3':[14,'Ordnen'],'3.1':[18,'Mit dem Aufzug'],'3.2':[19,'Auf der Zahlengeraden springen'],'3.3':[20,'Rechnen'],'4.1':[23,'Mehrmals springen'],'4.2':[24,'Plus oder Minus?'],'4.3':[25,'Malnehmen']},
    B:{'1.1':[3,'Kommazahlen ablesen'],'1.2':[4,'Thermometer mit Kommazahlen'],'2.1':[7,'Vergleichen'],'2.2':[8,'Ordnen'],'3.1':[11,'Größere Zahlen'],'3.2':[12,'Klammern weg'],'4.1':[15,'Malnehmen'],'4.2':[16,'Teilen']},
    P:{'1.1':[6,'Plus oder Minus?'],'1.2':[7,'Thermometer ablesen'],'1.3':[8,'Was bedeutet die Zahl?'],'2.1':[12,'Zahlen ablesen'],'2.2':[12,'Zahlen eintragen'],'2.3':[13,'Größer oder kleiner?'],'2.4':[13,'Der Größe nach ordnen'],'3.1':[17,'Rauf und runter'],'3.2':[18,'Größere Zahlen und Kommazahlen'],'3.3':[18,'Temperaturunterschied'],'3.4':[19,'Klammern auflösen'],'3.5':[20,'Textaufgaben'],'4.1':[24,'Erst das Vorzeichen'],'4.2':[24,'Multiplizieren'],'4.3':[25,'Dividieren']},
    A:{'1.4':[3,'Hoch hinaus, tief hinunter'],'1.5':[3,'Erfinde Situationen'],'2.5':[6,'Betrag und Gegenzahl'],'2.6':[6,'Zahlen dazwischen'],'3.6':[9,'Rechenketten'],'3.7':[9,'Vorzeichen einsetzen'],'4.4':[11,'Punkt vor Strich'],'4.5':[11,'Fehler finden']}},
  bausteine:[
    {id:'ordnen',t:'Ordnen und vergleichen',wahl:'Ordnen',kurz:'Ordnen',kap:'2',rot:['S:2.2', 'S:2.3'],gelb:['B:2.1', 'P:2.3', 'P:2.4'],gruen:['A:2.5', 'A:2.6'],digital:['Zahlen unter null', '2-zahlen-und-ordnen.html']},
    {id:'plusminus',t:'Addieren und subtrahieren',wahl:'Plus und Minus',kurz:'Plus/Minus',kap:'3',rot:['S:3.1', 'S:3.3'],gelb:['B:3.2', 'P:3.1', 'P:3.4'],gruen:['A:3.6', 'A:3.7'],digital:['Rechnen mit negativen Zahlen', '3-rechnen-ueben.html']},
    {id:'anwenden',t:'Temperatur und Textaufgaben',wahl:'Temperatur, Text',kurz:'Text',kap:'3',rot:['S:1.2', 'S:3.1'],gelb:['P:3.3', 'P:3.5'],gruen:['A:3.6'],digital:['Der Zahlen-Aufzug', '1-zahlen-aufzug.html']},
    {id:'malgeteilt',t:'Multiplizieren und dividieren',wahl:'Mal und Geteilt',kurz:'Mal/Geteilt',kap:'4',rot:['S:4.1', 'S:4.3'],gelb:['B:4.1', 'P:4.2', 'P:4.3'],gruen:['A:4.4', 'A:4.5'],digital:['Rechnen mit negativen Zahlen', '3-rechnen-ueben.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 28',hinweis:'Im Heft stehen keine Punkte. Vorschlag: 1 Punkt je Aufgabe, Ordnen (1) 2 Punkte. Zu Kapitel 1 gibt es keine Testaufgabe.',pdf:'foerder-kompass/k7-rationale-zahlen-abschlusstest.pdf',
    bilder:['foerder-kompass/k7-rationale-zahlen-test-1.webp'],loesungSeite:'loesungen.html#k7-rationale-zahlen',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1', 'ordnen', 2], ['2', 'ordnen', 1], ['3', 'plusminus', 1], ['4', 'plusminus', 1], ['5', 'plusminus', 1], ['6', 'anwenden', 1], ['7', 'anwenden', 1], ['8', 'malgeteilt', 1], ['9', 'malgeteilt', 1], ['10', 'malgeteilt', 1]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1', 0, [2, 1, 1, 1, 0, 1, 0, 1, 1, 0]], ['K2', 0, [1, 1, 1, 0, 0, 0, 0, 1, 0, 0]], ['K3', 0, [2, 1, 1, 1, 1, 1, 1, 1, 1, 1]], ['K4', 0, [0, 0, 1, 0, 0, 0, 0, 0, 0, 0]], ['K5', 0, [2, 1, 1, 1, 1, 0, 1, 1, 1, 0]], ['K6', 0, [1, 0, 1, 1, 0, 1, 1, 0, 1, 0]]]
};
