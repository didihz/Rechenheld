/* Förder-Kompass, Thema Größen (Klasse 5).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k5-groessen']={
  titel:'Größen',klasse:5,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k5-groessen/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k5-groessen/hefte/starterheft.pdf',B:'../ru/k5-groessen/hefte/brueckenheft.pdf',P:'../ru/k5-groessen/hefte/pflichtheft.pdf',A:'../ru/k5-groessen/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[10,'Geld zählen'],'1.2':[11,'Vergleichen'],'1.3':[12,'Schriftlich rechnen'],'1.4':[13,'Beim Bäcker'],'2.1':[17,'Welche Einheit passt?'],'2.2':[18,'Umwandeln'],'2.3':[19,'Meter und Zentimeter'],'2.4':[20,'Ordnen'],'3.1':[24,'Maßstab 1 : 100'],'3.2':[25,'Verschiedene Pläne'],'4.1':[29,'Welche Einheit passt?'],'4.2':[30,'Umwandeln'],'4.3':[31,'Kilogramm und Gramm'],'4.4':[32,'Ergänze zu 1 kg'],'5.1':[36,'Umwandeln'],'5.2':[37,'Stunden und Minuten'],'5.3':[38,'Start, Dauer, Ende'],'5.4':[39,'Zeitspannen']},
    B:{'B1.1':[4,'Mal rechnen'],'B1.2':[5,'Geteilt rechnen'],'B2.1':[9,'Treppe runter: mal'],'B2.2':[10,'Treppe rauf: geteilt'],'B2.3':[11,'Mal oder geteilt?'],'B3.1':[15,'Geld mit Komma'],'B3.2':[16,'Längen mit Komma'],'B3.3':[17,'Gewicht mit Komma'],'B4.1':[21,'Bis zur vollen Stunde'],'B4.2':[22,'Über die Stunde hinaus']},
    P:{'1.1':[8,'Drei Schreibweisen'],'1.2':[8,'Vergleichen'],'1.3':[9,'Schriftlich rechnen'],'1.4':[10,'Beim Bäcker'],'2.1':[14,'Welche Einheit passt?'],'2.2':[15,'Umwandeln'],'2.3':[15,'Drei Schreibweisen'],'2.4':[16,'Ordnen'],'3.1':[20,'Maßstab 1 : 100'],'3.2':[20,'Verschiedene Maßstäbe'],'4.1':[24,'Welche Einheit passt?'],'4.2':[24,'Umwandeln'],'4.3':[25,'Drei Schreibweisen'],'4.4':[25,'Ergänze zu 1 kg'],'5.1':[29,'Umwandeln'],'5.2':[30,'Stunden und Minuten'],'5.3':[30,'Start, Dauer, Ende'],'5.4':[31,'Zeitspannen']},
    A:{'1.5':[2,'Finde den Fehler'],'2.5':[4,'Kilometer mit Komma'],'2.6':[5,'Mit Längen rechnen'],'2.7':[6,'Schätzen mit Vergleich'],'3.3':[8,'Unterwegs mit dem Stadtplan'],'3.4':[9,'Selbst zeichnen'],'3.5':[10,'Kleine Tiere ganz groß'],'4.5':[12,'Der Rucksack'],'4.6':[13,'Schwer beladen'],'5.5':[15,'Der Busfahrplan'],'5.6':[16,'Im Kino']}},
  bausteine:[
    {id:'einheit',t:'Passende Einheit',wahl:'Passende Einheit',kurz:'Einheit',kap:'',rot:['S:2.1','S:4.1'],gelb:['P:2.1','P:4.1'],gruen:[],digital:['Welche Einheit passt?','11-welche-einheit.html']},
    {id:'geld',t:'Geld',wahl:'Geld',kurz:'Geld',kap:'1',rot:['S:1.1','S:1.3'],gelb:['B:B3.1','P:1.1','P:1.3'],gruen:['A:1.5'],digital:['Geld legen','1-geld-legen.html']},
    {id:'laengen',t:'Längen',wahl:'Längen',kurz:'Längen',kap:'2',rot:['S:2.2','S:2.4'],gelb:['B:B2.3','P:2.2','P:2.4'],gruen:['A:2.5','A:2.6'],digital:['Längen ordnen','4-laengen-ordnen.html']},
    {id:'massstab',t:'Maßstab',wahl:'Maßstab',kurz:'Maßstab',kap:'3',rot:['S:3.1','S:3.2'],gelb:['P:3.1','P:3.2'],gruen:['A:3.3','A:3.5'],digital:['Zimmer zeichnen','5-zimmer-zeichnen.html']},
    {id:'gewicht',t:'Gewicht',wahl:'Gewicht',kurz:'Gewicht',kap:'4',rot:['S:4.2','S:4.4'],gelb:['B:B3.3','P:4.2','P:4.4'],gruen:['A:4.5','A:4.6'],digital:['Waage ins Gleichgewicht','7-waage.html']},
    {id:'zeit',t:'Zeit',wahl:'Zeit',kurz:'Zeit',kap:'5',rot:['S:5.1','S:5.3'],gelb:['B:B4.2','P:5.1','P:5.3'],gruen:['A:5.5','A:5.6'],digital:['Zeitsprünge','10-zeitspruenge.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 40 bis 42',hinweis:'Punkte wie im Heft. T1 mischt Längen, Gewicht und Zeit. Darum gibt es dafür die eigene Zeile „Passende Einheit“.',pdf:'foerder-kompass/k5-groessen-abschlusstest.pdf',
    bilder:['foerder-kompass/k5-groessen-test-1.webp','foerder-kompass/k5-groessen-test-2.webp','foerder-kompass/k5-groessen-test-3.webp'],loesungSeite:'loesungen.html#k5-groessen',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['T1','einheit',4],['T2','geld',4],['T3','geld',4],['T4','laengen',4],['T5','laengen',3],['T6','massstab',4],['T7','gewicht',3],['T8','gewicht',3],['T9','zeit',4],['T10','zeit',2]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[4,4,3,3,2,1,2,2,1,0]],['K2',0,[4,4,4,3,3,3,3,2,3,1]],['K3',0,[4,4,4,4,3,4,3,3,4,2]],['K4',0,[2,2,1,1,0,0,1,1,1,0]],['K5',0,[4,3,4,4,3,3,3,3,4,2]],['K6',0,[3,4,2,2,1,2,3,3,3,1]]]
};
