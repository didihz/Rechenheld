/* Förder-Kompass, Thema Umfang und Flächeninhalt (Klasse 5).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k5-umfang-flaecheninhalt']={
  titel:'Umfang und Flächeninhalt',klasse:5,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k5-umfang-flaecheninhalt/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k5-umfang-flaecheninhalt/hefte/starterheft.pdf',B:'../ru/k5-umfang-flaecheninhalt/hefte/brueckenheft.pdf',P:'../ru/k5-umfang-flaecheninhalt/hefte/pflichtheft.pdf',A:'../ru/k5-umfang-flaecheninhalt/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[8,'Kästchen zählen'],'1.2':[9,'Der Größe nach ordnen'],'2.1':[13,'Reihen mal Kästchen'],'2.2':[14,'Rechteck rechnen'],'2.3':[15,'Quadrat rechnen'],'2.4':[16,'Messen und rechnen'],'3.1':[20,'Außen herum zählen'],'3.2':[21,'Umfang vom Rechteck'],'3.3':[22,'Umfang vom Quadrat'],'4.1':[26,'Rand oder innen?'],'4.2':[27,'Beides ausrechnen'],'5.1':[31,'Welche Einheit passt?'],'5.2':[32,'dm² in cm²'],'5.3':[33,'cm² in dm²'],'6.1':[37,'Flächeninhalt bekannt'],'6.2':[38,'Umfang bekannt'],'7.1':[42,'Am Rand entlang'],'7.2':[43,'Die Fläche füllen'],'7.3':[44,'Was kostet das?']},
    B:{'B1.1':[4,'a und b ablesen'],'B1.2':[5,'In die Formel einsetzen'],'B1.3':[6,'Das Quadrat'],'B2.1':[10,'Erst mal, dann plus'],'B2.2':[11,'In die Formel einsetzen'],'B2.3':[12,'Das Quadrat'],'B3.1':[16,'Mal 100'],'B3.2':[17,'In die kleinere Einheit'],'B3.3':[18,'In die größere Einheit'],'B4.1':[22,'Welche Zahl fehlt?'],'B4.2':[23,'Der Flächeninhalt ist bekannt'],'B4.3':[24,'Der Umfang ist bekannt']},
    P:{'1.1':[6,'Kästchen zählen'],'1.2':[7,'Tiergehege ordnen'],'2.1':[11,'Reihen mal Kästchen'],'2.2':[12,'Rechteck berechnen'],'2.3':[12,'Quadrat berechnen'],'2.4':[13,'Messen und rechnen'],'2.5':[14,'Größere Zahlen'],'3.1':[18,'Außen herum zählen'],'3.2':[19,'Umfang vom Rechteck'],'3.3':[19,'Umfang vom Quadrat'],'3.4':[20,'Umfang von Vielecken'],'4.1':[24,'Umfang oder Flächeninhalt?'],'4.2':[25,'Messen: Umfang und Flächeninhalt'],'4.3':[26,'Tabelle ergänzen'],'5.1':[29,'Welche Einheit passt?'],'5.2':[30,'In die kleinere Einheit'],'5.3':[30,'In die größere Einheit'],'6.1':[34,'Flächeninhalt bekannt'],'6.2':[34,'Umfang bekannt'],'7.1':[38,'Am Rand entlang'],'7.2':[39,'Die Fläche füllen'],'7.3':[40,'Was kostet das?']},
    A:{'1.3':[3,'Halbe Kästchen'],'1.4':[3,'Gleich groß, aber anders'],'2.6':[5,'Fehler finden'],'4.4':[7,'Zerlegen und zusammenrechnen'],'5.4':[8,'Zwei Schritte'],'5.5':[9,'Vergleiche'],'6.3':[11,'Quadrat rückwärts'],'7.4':[12,'Die Schafweide']}},
  bausteine:[
    {id:'vergleichen',t:'Flächen vergleichen',wahl:'Flächen vergleichen',kurz:'Vergl.',kap:'1',rot:['S:1.1','S:1.2'],gelb:['P:1.1','P:1.2'],gruen:['A:1.3','A:1.4'],digital:['Beete auslegen','1-beete-auslegen.html']},
    {id:'flaeche',t:'Flächeninhalt',wahl:'Flächeninhalt',kurz:'Fläche',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B1.2','P:2.2','P:2.3'],gruen:['A:2.6'],digital:['Der Schoko-Trick','3-schoko-trick.html']},
    {id:'umfang',t:'Umfang',wahl:'Umfang',kurz:'Umfang',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B2.2','P:3.2','P:3.3'],gruen:['P:3.4'],digital:['Einmal außen herum','4-aussen-herum.html']},
    {id:'beides',t:'Umfang oder Flächeninhalt?',wahl:'u oder A?',kurz:'u oder A',kap:'4',rot:['S:4.1','S:4.2'],gelb:['P:4.1','P:4.3'],gruen:['A:4.4'],digital:['Rand oder innen?','5-rand-oder-innen.html']},
    {id:'masse',t:'Flächenmaße',wahl:'Flächenmaße',kurz:'Maße',kap:'5',rot:['S:5.2','S:5.3'],gelb:['B:B3.2','P:5.2','P:5.3'],gruen:['A:5.4','A:5.5'],digital:['Maße tauschen','7-masse-tauschen.html']},
    {id:'seite',t:'Eine Seite fehlt',wahl:'Seite fehlt',kurz:'Seite',kap:'6',rot:['S:6.1','S:6.2'],gelb:['B:B4.1','P:6.1','P:6.2'],gruen:['A:6.3'],digital:['Eine Seite fehlt','8-seite-fehlt.html']},
    {id:'anwenden',t:'Anwenden',wahl:'Anwenden',kurz:'Alltag',kap:'7',rot:['S:7.1','S:7.2'],gelb:['P:7.1','P:7.2'],gruen:['A:7.4'],digital:['Haus und Garten','9-haus-und-garten.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 44 bis 46',hinweis:'Punkte wie im Heft. Aufgabe 4 ist in der Tabelle geteilt: 4u ist der Umfang, 4A der Flächeninhalt. Druck den Test in 100 %, sonst stimmen die Längen in Aufgabe 4 nicht.',pdf:'foerder-kompass/k5-umfang-flaecheninhalt-abschlusstest.pdf',
    bilder:['foerder-kompass/k5-umfang-flaecheninhalt-test-1.webp','foerder-kompass/k5-umfang-flaecheninhalt-test-2.webp','foerder-kompass/k5-umfang-flaecheninhalt-test-3.webp'],loesungSeite:'loesungen.html#k5-umfang-flaecheninhalt',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','beides',4],['2','flaeche',4],['3','umfang',4],['4u','umfang',2],['4A','flaeche',2],['5','seite',6],['6','masse',4],['7','anwenden',3],['8','anwenden',3],['9','anwenden',4]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[3,4,3,1,2,2,1,2,2,1]],['K2',0,[4,3,4,2,1,4,3,3,2,3]],['K3',0,[4,4,4,2,2,6,4,3,3,4]],['K4',0,[2,1,1,0,1,0,1,0,1,0]],['K5',0,[4,4,3,2,2,5,4,3,3,3]],['K6',0,[2,4,1,1,2,3,3,1,3,1]]]
};
