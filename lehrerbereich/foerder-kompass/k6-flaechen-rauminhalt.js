/* Förder-Kompass, Thema Flächen- und Rauminhalt (Klasse 6).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k6-flaechen-rauminhalt']={
  titel:'Flächen- und Rauminhalt',klasse:6,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k6-flaechen-rauminhalt/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k6-flaechen-rauminhalt/hefte/starterheft.pdf',B:'../ru/k6-flaechen-rauminhalt/hefte/brueckenheft.pdf',P:'../ru/k6-flaechen-rauminhalt/hefte/pflichtheft.pdf',A:'../ru/k6-flaechen-rauminhalt/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[7,'Kästchen zählen'],'1.2':[8,'Länge mal Breite'],'1.3':[9,'Rand oder Fläche?'],'2.1':[13,'In Rechtecke zerlegen'],'2.2':[14,'Fehlende Seite finden'],'2.3':[15,'Ergänzen und abziehen'],'3.1':[19,'Ist das ein Würfelnetz?'],'3.2':[20,'Flächen, Ecken und Kanten'],'3.3':[21,'Schrägbild zeichnen'],'4.1':[25,'Oberfläche vom Würfel'],'4.2':[26,'Oberfläche vom Quader'],'4.3':[27,'Oberfläche aus dem Netz'],'5.1':[31,'Rauminhalte messen und vergleichen'],'5.2':[32,'Volumen vom Quader'],'5.3':[33,'Würfel oder Quader?']},
    B:{'B1.1':[4,'Nur der Rand hat Kästchen'],'B1.2':[5,'Ganz ohne Kästchen'],'B2.1':[9,'Nur die fehlende Seite'],'B2.2':[10,'Jetzt die ganze Fläche'],'B3.1':[14,'Welche Zahlen gehören zur Fläche?'],'B3.2':[15,'Drei Flächen, dann mal 2'],'B4.1':[19,'Boden mal Höhe'],'B4.2':[20,'Nur mit den Längen']},
    P:{'1.1':[5,'Messen und rechnen'],'1.2':[6,'Mit der Formel rechnen'],'1.3':[6,'Rand oder Fläche?'],'2.1':[10,'In Rechtecke zerlegen'],'2.2':[11,'Fehlende Seite finden'],'2.3':[12,'Ergänzen und abziehen'],'3.1':[16,'Ist das ein Würfelnetz?'],'3.2':[17,'Das Netz vom Quader'],'3.3':[18,'Schrägbild zeichnen'],'4.1':[22,'Oberfläche vom Würfel'],'4.2':[23,'Oberfläche vom Quader'],'4.3':[24,'Oberfläche aus dem Netz'],'5.1':[28,'Rauminhalte messen und vergleichen'],'5.2':[29,'Volumen vom Quader'],'5.3':[30,'Würfel oder Quader?']},
    A:{'1.4':[2,'Seite gesucht'],'1.5':[3,'Was passiert beim Verdoppeln?'],'2.4':[4,'Zaun für den Hundeauslauf'],'2.5':[5,'Weg um das Wasserbecken'],'3.4':[6,'Spielwürfel im Netz'],'3.5':[7,'Körper aus Draht'],'4.4':[8,'Kante gesucht'],'4.5':[9,'Kiste ohne Deckel'],'5.4':[10,'Höhe gesucht'],'5.5':[11,'Kisten im Lieferwagen']}},
  bausteine:[
    {id:'rechteck',t:'Rechteck und Quadrat',wahl:'Rechteck',kurz:'Rechteck',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B1.2','P:1.1','P:1.2'],gruen:['A:1.4','A:1.5'],digital:['Flächen ausrechnen','2-mit-der-formel.html']},
    {id:'zusammen',t:'Zusammengesetzte Flächen',wahl:'Zerlegen',kurz:'Zerlegen',kap:'2',rot:['S:2.1','S:2.3'],gelb:['B:B2.2','P:2.1','P:2.3'],gruen:['A:2.4','A:2.5'],digital:['Das Zimmer mit der Ecke','4-zimmer-zerlegen.html']},
    {id:'schraegbild',t:'Netze und Schrägbilder',wahl:'Netz, Schrägbild',kurz:'Schrägbild',kap:'3',rot:['S:3.2','S:3.3'],gelb:['P:3.2','P:3.3'],gruen:['A:3.4','A:3.5'],digital:['Ein Quader in 3D','7-schraegbild.html']},
    {id:'oberflaeche',t:'Oberfläche',wahl:'Oberfläche',kurz:'Oberfl.',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B3.2','P:4.1','P:4.2'],gruen:['A:4.4','A:4.5'],digital:['Wie viel Geschenkpapier?','8-geschenkpapier.html']},
    {id:'volumen',t:'Rauminhalt',wahl:'Rauminhalt',kurz:'Volumen',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B4.1','P:5.2','P:5.3'],gruen:['A:5.4','A:5.5'],digital:['Schicht für Schicht','9-schicht-fuer-schicht.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 39 bis 41',hinweis:'Punkte wie im Heft. Netze und Umfang kommen im Test nicht vor. Druck den Test in 100 %, sonst stimmen die Längen in Aufgabe 1 nicht.',pdf:'foerder-kompass/k6-flaechen-rauminhalt-abschlusstest.pdf',
    bilder:['foerder-kompass/k6-flaechen-rauminhalt-test-1.webp','foerder-kompass/k6-flaechen-rauminhalt-test-2.webp','foerder-kompass/k6-flaechen-rauminhalt-test-3.webp'],loesungSeite:'loesungen.html#k6-flaechen-rauminhalt',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','rechteck',4],['2','rechteck',4],['3','zusammen',6],['4','zusammen',6],['5','schraegbild',5],['6','oberflaeche',4],['7','oberflaeche',6],['8','volumen',6]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[4,3,3,2,3,2,1,2]],['K2',0,[4,4,5,4,5,3,4,5]],['K3',0,[4,4,6,6,5,4,6,6]],['K4',0,[2,2,1,0,1,0,0,1]],['K5',0,[4,4,6,5,3,4,6,6]],['K6',0,[3,4,4,4,4,2,2,4]]]
};
