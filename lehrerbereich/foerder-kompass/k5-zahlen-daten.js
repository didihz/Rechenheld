/* Förder-Kompass, Thema Zahlen und Daten (Klasse 5).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k5-zahlen-daten']={
  titel:'Zahlen und Daten',klasse:5,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k5-zahlen-daten/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k5-zahlen-daten/hefte/starterheft.pdf',B:'../ru/k5-zahlen-daten/hefte/brueckenheft.pdf',P:'../ru/k5-zahlen-daten/hefte/pflichtheft.pdf',A:'../ru/k5-zahlen-daten/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[6,'Striche lesen'],'1.2':[7,'Striche zeichnen'],'1.3':[8,'Welches Tier magst du?'],'2.1':[12,'Säulen ablesen'],'2.2':[13,'Balken ablesen'],'2.3':[14,'Säulen zeichnen'],'3.1':[18,'Bild und Stellenwerttafel'],'3.2':[19,'Zahlen zusammensetzen'],'3.3':[20,'Vom Wort zur Zahl'],'4.1':[24,'Kleiner oder größer?'],'4.2':[25,'Zahlen ordnen'],'4.3':[26,'Vorgänger und Nachfolger'],'4.4':[27,'Zahlen ablesen'],'5.1':[31,'Nachbarzehner finden'],'5.2':[32,'Auf Zehner runden']},
    B:{'B1.1':[4,'Stellenwerttafel'],'B1.2':[5,'Zahlen zusammensetzen'],'B1.3':[6,'Zahlen über zehntausend'],'B2.1':[10,'Zweierschritte ablesen'],'B2.2':[11,'Zweierschritte zeichnen'],'B3.1':[15,'Zahlenstrahl bis 1000'],'B3.2':[16,'Nachbarhunderter finden'],'B3.3':[17,'Auf Hunderter runden']},
    P:{'1.1':[6,'Striche lesen'],'1.2':[6,'Striche zeichnen'],'1.3':[7,'Umfrage: Was spielst du in der Pause?'],'2.1':[11,'Säulendiagramm ablesen'],'2.2':[12,'Balkendiagramm ablesen'],'2.3':[13,'Säulendiagramm zeichnen'],'3.1':[17,'Zahlen in die Stellenwerttafel eintragen'],'3.2':[17,'Zahlen zusammensetzen'],'3.3':[18,'Vom Wort zur Zahl'],'3.4':[18,'Von der Zahl zum Wort'],'4.1':[22,'Kleiner oder größer?'],'4.2':[22,'Zahlen ordnen'],'4.3':[23,'Vorgänger und Nachfolger'],'4.4':[23,'Zahlen ablesen'],'4.6':[24,'Zahlen eintragen'],'5.1':[27,'Nachbarzehner finden'],'5.2':[27,'Auf Zehner runden'],'5.3':[28,'Auf Hunderter runden'],'5.4':[28,'Auf Tausender runden']},
    A:{'1.4':[2,'Alter in der Klasse'],'1.5':[3,'Tinte auf der Strichliste'],'2.4':[5,'Piktogramm lesen'],'2.5':[6,'Finde 3 Fehler'],'3.5':[8,'Million, Milliarde, Billion'],'3.6':[8,'Zahlenrätsel'],'4.5':[10,'Erst den Schritt finden'],'4.7':[11,'Genau in der Mitte'],'5.5':[13,'Schätzen mit dem Raster'],'5.6':[13,'Rückwärts gedacht'],'6.1':[17,'Sicher, möglich, unmöglich?'],'6.2':[18,'Glücksräder vergleichen']}},
  bausteine:[
    {id:'daten',t:'Daten sammeln',wahl:'Daten sammeln',kurz:'Daten',kap:'1',rot:['S:1.1','S:1.2'],gelb:['P:1.2','P:1.3'],gruen:['A:1.4','A:1.5'],digital:['Striche setzen','3-striche-setzen.html']},
    {id:'diagramme',t:'Diagramme',wahl:'Diagramme',kurz:'Diagr.',kap:'2',rot:['S:2.1','S:2.3'],gelb:['B:B2.2','P:2.1','P:2.3'],gruen:['A:2.4','A:2.5'],digital:['Säulen bauen','4-saeulen-bauen.html']},
    {id:'grosse',t:'Große Zahlen',wahl:'Große Zahlen',kurz:'Zahlen',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B1.2','P:3.2','P:3.3'],gruen:['A:3.5','A:3.6'],digital:['Natürliche Zahlen','../../5.1_natuerliche_zahlen.html']},
    {id:'ordnen',t:'Ordnen und Zahlenstrahl',wahl:'Ordnen',kurz:'Ordnen',kap:'4',rot:['S:4.1','S:4.2'],gelb:['P:4.2','P:4.3'],gruen:['A:4.5','A:4.7']},
    {id:'runden',t:'Runden',wahl:'Runden',kurz:'Runden',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B3.3','P:5.2','P:5.3'],gruen:['A:5.6'],digital:['Natürliche Zahlen','../../5.1_natuerliche_zahlen.html']},
    {id:'zufall',t:'Zufall',wahl:'Zufall (Zusatz)',kurz:'Zufall',kap:'6',rot:['A:6.1'],gelb:['A:6.1','A:6.2'],gruen:[]}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 42 und 43',hinweis:'Im Heft stehen keine Punkte. Der Vorschlag hier: 1 Punkt für jedes Feld, bei T2 je 1 Punkt für jede Säule und die Überschrift. Zufall kommt im Test nicht vor.',pdf:'foerder-kompass/k5-zahlen-daten-abschlusstest.pdf',
    bilder:['foerder-kompass/k5-zahlen-daten-test-1.webp','foerder-kompass/k5-zahlen-daten-test-2.webp'],loesungSeite:'loesungen.html#k5-zahlen-daten',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['T1','daten',3],['T2','diagramme',4],['T3','grosse',3],['T4','ordnen',3],['T5','runden',3]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[3,2,1,2,0]],['K2',0,[3,4,2,3,2]],['K3',0,[3,4,3,3,3]],['K4',0,[1,1,0,1,1]],['K5',0,[2,3,2,3,3]],['K6',0,[3,3,3,1,2]]]
};
