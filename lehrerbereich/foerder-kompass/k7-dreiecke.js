/* Förder-Kompass, Thema Dreiecke (Klasse 7).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k7-dreiecke']={
  titel:'Dreiecke',klasse:7,ohneKurs:true,
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k7-dreiecke/hefte/starterheft.pdf',B:'../ru/k7-dreiecke/hefte/brueckenheft.pdf',P:'../ru/k7-dreiecke/hefte/pflichtheft.pdf',A:'../ru/k7-dreiecke/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[7,'Beschrifte die Seiten'],'1.2':[8,'Miss die Seiten'],'1.3':[9,'Miss die Winkel'],'2.1':[13,'Gleichseitig oder gleichschenklig?'],'2.2':[14,'Prüfe mit einer Papier-Ecke'],'2.3':[15,'Wie heißt das Dreieck?'],'3.1':[19,'Ergänze bis 180'],'3.2':[20,'Der dritte Winkel fehlt'],'3.3':[21,'Winkel am Bild'],'4.1':[25,'Gegenüber'],'4.2':[26,'Daneben'],'4.3':[27,'Alle Winkel finden'],'5.1':[31,'Übe mit dem Zirkel'],'5.2a':[32,'Drei Seiten'],'5.2b':[33,'Drei Seiten allein'],'5.3':[34,'Eine Seite und zwei Winkel']},
    B:{'B1.1':[4,'cm und mm'],'B1.2':[5,'Miss die Seiten genau'],'B2.1':[9,'Addiere schriftlich oder im Kopf'],'B2.2':[10,'Der dritte Winkel'],'B2.3':[11,'Gleichschenklige Dreiecke'],'B3.1':[15,'Gleiche Stelle und Z-Form'],'B3.2':[16,'Jetzt auch daneben'],'B4.1':[20,'Markiere in der Planfigur'],'B4.2':[21,'Zwei Seiten und der Winkel dazwischen'],'B4.3':[22,'Eine Seite und zwei Winkel']},
    P:{'1.1':[6,'Beschrifte Ecken, Seiten und Winkel'],'1.2':[7,'Miss die Seiten'],'1.3':[8,'Miss die Winkel'],'1.4':[9,'Finde die Fehler'],'2.1':[12,'Achte auf die Winkel'],'2.2':[13,'Achte auf die Seiten'],'2.3':[13,'Miss und kreuze an'],'2.4':[15,'Kann das sein?'],'3.1':[18,'Berechne den fehlenden Winkel'],'3.2':[18,'Berechne, nicht messen'],'3.3':[19,'Winkel und Dreiecksart'],'3.4':[20,'Gibt es dieses Dreieck?'],'4.1':[23,'Geradenkreuzung'],'4.2':[24,'Parallele Geraden'],'4.3':[24,'Drei Geraden, ein Punkt'],'5.1':[29,'Welcher Kongruenzsatz passt?'],'5.2a':[29,'Konstruiere mit drei Seiten'],'5.2b':[30,'Konstruiere mit drei Seiten'],'5.3a':[30,'Zwei Seiten und der Winkel dazwischen'],'5.3b':[31,'Zwei Seiten und der Winkel dazwischen'],'5.4a':[31,'Eine Seite und zwei Winkel'],'5.4b':[32,'Eine Seite und zwei Winkel'],'5.5':[32,'Schreibe auf, wie du konstruierst'],'5.6':[33,'Warum geht das nicht?'],'6.1':[36,'Rechne mit dem Maßstab'],'6.2':[37,'Wie hoch ist der Leuchtturm?'],'6.3':[38,'Wie lang ist der See?'],'6.4':[39,'Kurs auf den Hafen']},
    A:{'1.5':[2,'Umfang vom Dreieck'],'1.6':[3,'Zeichne die Höhe'],'2.5':[4,'Zeichne passende Dreiecke'],'2.6':[5,'Immer, manchmal oder nie?'],'3.5':[6,'Gleichschenklige Dreiecke'],'3.6':[7,'Winkel im Viereck'],'3.7':[7,'Winkelrätsel'],'4.4':[9,'Warum sind es 180°?'],'4.5':[10,'Rechne mit Außenwinkeln'],'5.7a':[13,'Konstruiere mit SsW'],'5.7b':[14,'Konstruiere mit SsW'],'5.8':[14,'Zwei Dreiecke auf einmal'],'5.9':[15,'Gleich oder nicht?'],'6.5':[16,'Die Leiter'],'6.6':[17,'Das Schiff auf dem Meer'],'6.7':[18,'Das Zelt'],'7.1':[19,'Würfel-Winkel'],'7.2':[20,'Würfel-Seiten'],'7.3':[20,'Erfinde eine Aufgabe']}},
  bausteine:[
    {id:'messen',t:'Beschriften und messen',wahl:'Messen',kurz:'Messen',kap:'1',rot:['S:1.2', 'S:1.3'],gelb:['B:B1.2', 'P:1.1', 'P:1.3'],gruen:['A:1.5', 'A:1.6']},
    {id:'arten',t:'Dreiecksarten',wahl:'Dreiecksarten',kurz:'Arten',kap:'2',rot:['S:2.1', 'S:2.3'],gelb:['P:2.1', 'P:2.2', 'P:2.3'],gruen:['A:2.5', 'A:2.6']},
    {id:'winkelsumme',t:'Winkelsumme',wahl:'Winkelsumme',kurz:'180°',kap:'3',rot:['S:3.1', 'S:3.2'],gelb:['B:B2.2', 'P:3.1', 'P:3.2'],gruen:['A:3.6', 'A:3.7']},
    {id:'geraden',t:'Winkel an Geraden',wahl:'Geraden',kurz:'Geraden',kap:'4',rot:['S:4.1', 'S:4.2'],gelb:['B:B3.2', 'P:4.1', 'P:4.2'],gruen:['A:4.4', 'A:4.5']},
    {id:'konstruieren',t:'Konstruieren',wahl:'Konstruieren',kurz:'Konstr.',kap:'5',rot:['S:5.2a', 'S:5.3'],gelb:['B:B4.2', 'P:5.2a', 'P:5.5'],gruen:['A:5.7a', 'A:5.8']},
    {id:'massstab',t:'Zeichnen mit Maßstab',wahl:'Maßstab',kurz:'Maßstab',kap:'6',rot:['B:B1.1', 'P:6.1'],gelb:['P:6.2', 'P:6.3'],gruen:['A:6.5', 'A:6.6']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 50 bis 52',hinweis:'Im Heft stehen keine Punkte. Vorschlag: 1 Punkt je Lücke, beim Konstruieren 1 Punkt für die Zeichnung. Kein digitaler Baustein für Dreiecke.',pdf:'foerder-kompass/k7-dreiecke-abschlusstest.pdf',
    bilder:['foerder-kompass/k7-dreiecke-test-1.webp', 'foerder-kompass/k7-dreiecke-test-2.webp', 'foerder-kompass/k7-dreiecke-test-3.webp'],loesungSeite:'loesungen.html#k7-dreiecke',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['T1', 'messen', 3], ['T2', 'winkelsumme', 1], ['T3', 'arten', 2], ['T4', 'geraden', 3], ['T5', 'konstruieren', 3], ['T6', 'konstruieren', 3], ['T7', 'massstab', 2], ['T8', 'konstruieren', 1]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1', 0, [3, 1, 1, 2, 2, 1, 1, 0]], ['K2', 0, [1, 0, 1, 1, 0, 0, 0, 0]], ['K3', 0, [3, 1, 2, 3, 3, 3, 2, 1]], ['K4', 0, [1, 1, 0, 0, 0, 0, 0, 0]], ['K5', 0, [3, 1, 2, 2, 3, 2, 1, 1]], ['K6', 0, [2, 1, 2, 3, 1, 1, 2, 0]]]
};
