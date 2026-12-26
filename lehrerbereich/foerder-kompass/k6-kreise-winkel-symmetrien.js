/* Förder-Kompass, Thema Kreise, Winkel und Symmetrien (Klasse 6).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k6-kreise-winkel-symmetrien']={
  titel:'Kreise, Winkel und Symmetrien',klasse:6,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k6-kreise-winkel-symmetrien/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k6-kreise-winkel-symmetrien/hefte/starterheft.pdf',B:'../ru/k6-kreise-winkel-symmetrien/hefte/brueckenheft.pdf',P:'../ru/k6-kreise-winkel-symmetrien/hefte/pflichtheft.pdf',A:'../ru/k6-kreise-winkel-symmetrien/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[7,'Kreis beschriften'],'1.2':[8,'Kästchen zählen'],'1.3':[9,'Kreise messen'],'1.4':[10,'Kreise zeichnen'],'2.1':[14,'Winkel vergleichen'],'2.2':[15,'Von der Zahl zum Wort'],'2.3':[16,'Winkel an der Uhr'],'3.1':[20,'Gradzahl ablesen'],'3.2':[21,'Winkel messen'],'3.3':[22,'Der Rest vom Kreis'],'4.1':[26,'Spitze Winkel zeichnen'],'4.2':[27,'Stumpfe Winkel zeichnen'],'5.1':[31,'Ist das eine Faltlinie?'],'5.2':[32,'Kästchen spiegeln'],'5.3':[33,'Punkte spiegeln'],'6.1':[37,'Gleich auf dem Kopf?'],'6.2':[38,'Punkte an Z spiegeln']},
    B:{'B1.1':[4,'Ungerade Zahlen halbieren'],'B1.2':[5,'Durchmesser messen, Radius berechnen'],'B2.1':[9,'Welche Zahl stimmt?'],'B2.2':[10,'Genau ablesen'],'B3.1':[14,'Außen ausrechnen'],'B3.2':[15,'Erst messen, dann rechnen'],'B4.1':[19,'Punkte ablesen'],'B4.2':[20,'Punkte spiegeln']},
    P:{'1.1':[8,'Kreis beschriften'],'1.2':[8,'Radius und Durchmesser umrechnen'],'1.3':[9,'Kreise messen'],'1.4':[10,'Kreise zeichnen'],'2.1':[14,'Winkelarten erkennen'],'2.2':[15,'Von der Zahl zur Winkelart'],'2.3':[16,'Winkel an der Uhr'],'3.1':[21,'Gradzahl ablesen'],'3.2':[22,'Winkel messen'],'3.3':[23,'Winkel über 180° messen'],'3.4':[24,'Erst schätzen, dann messen'],'4.1':[29,'Spitze Winkel zeichnen'],'4.2':[30,'Stumpfe Winkel zeichnen'],'5.1':[34,'Symmetrieachsen finden'],'5.2':[35,'Figuren ergänzen'],'5.3':[36,'Spiegeln im Koordinatensystem'],'6.1':[40,'Punktsymmetrische Figuren finden'],'6.2':[41,'Punktspiegelung zeichnen']},
    A:{'1.5':[3,'Zirkelblume'],'1.6':[4,'Finde den Fehler'],'1.7':[4,'Dosen in der Kiste'],'2.4':[7,'Winkel im Segelboot'],'2.5':[8,'Drehen mit dem Kompass'],'2.6':[9,'Uhrzeiten gesucht'],'3.5':[11,'Drei Winkel im Dreieck'],'3.6':[12,'Ausrechnen statt messen'],'4.3':[15,'Winkel über 180° zeichnen'],'4.4':[16,'Dreiecke zeichnen'],'4.5':[17,'Pizza gerecht teilen'],'5.4':[20,'Drei Fehler im Spiegelbild'],'5.5':[20,'Schräge Achse'],'5.6':[21,'Wörter im Spiegel'],'6.3':[23,'Beide Symmetrien prüfen'],'6.4':[24,'Punktspiegelung im Koordinatensystem'],'6.5':[25,'Wo liegt das Zentrum?'],'6.6':[26,'Drehsymmetrie']}},
  bausteine:[
    {id:'kreis',t:'Der Kreis',wahl:'Der Kreis',kurz:'Kreis',kap:'1',rot:['S:1.1','S:1.4'],gelb:['B:B1.1','P:1.2','P:1.4'],gruen:['A:1.5','A:1.6'],digital:['Den Zirkel einstellen','2-zirkel-einstellen.html']},
    {id:'arten',t:'Winkelarten',wahl:'Winkelarten',kurz:'Arten',kap:'2',rot:['S:2.1','S:2.2'],gelb:['P:2.1','P:2.2'],gruen:['A:2.4','A:2.5'],digital:['Winkel aufklappen','4-winkel-aufklappen.html']},
    {id:'messen',t:'Winkel messen',wahl:'Winkel messen',kurz:'Messen',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B2.1','P:3.2','P:3.3'],gruen:['A:3.5','A:3.6'],digital:['50 Grad oder 130 Grad?','6-wer-hat-recht.html']},
    {id:'zeichnen',t:'Winkel zeichnen',wahl:'Winkel zeichnen',kurz:'Zeichnen',kap:'4',rot:['S:4.1','S:4.2'],gelb:['P:4.1','P:4.2'],gruen:['A:4.3','A:4.4'],digital:['Winkel zeichnen','8-winkel-zeichnen.html']},
    {id:'achse',t:'Achsensymmetrie',wahl:'Achsensymm.',kurz:'Achse',kap:'5',rot:['S:5.1','S:5.2'],gelb:['P:5.1','P:5.2'],gruen:['A:5.4','A:5.5'],digital:['Aufklappen und spiegeln','10-spiegeln.html']},
    {id:'punkt',t:'Punktsymmetrie',wahl:'Punktsymm.',kurz:'Punkt',kap:'6',rot:['S:6.1','S:6.2'],gelb:['P:6.1','P:6.2'],gruen:['A:6.3','A:6.4'],digital:['Den Weg noch einmal gehen','12-punkt-spiegeln.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 59 bis 61',hinweis:'Punkte wie im Heft. T6 zählt zu „Winkel messen“. Druck den Test in 100 %, sonst stimmen die Längen nicht.',pdf:'foerder-kompass/k6-kreise-winkel-symmetrien-abschlusstest.pdf',
    bilder:['foerder-kompass/k6-kreise-winkel-symmetrien-test-1.webp','foerder-kompass/k6-kreise-winkel-symmetrien-test-2.webp','foerder-kompass/k6-kreise-winkel-symmetrien-test-3.webp'],loesungSeite:'loesungen.html#k6-kreise-winkel-symmetrien',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['T1','kreis',4],['T2','kreis',2],['T3','arten',4],['T4','messen',4],['T5','zeichnen',4],['T6','messen',2],['T7','achse',3],['T8','achse',4],['T9','punkt',3]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[3,2,2,2,1,0,2,2,0]],['K2',0,[4,2,4,3,3,1,3,4,2]],['K3',0,[4,2,4,4,4,2,3,4,3]],['K4',0,[1,1,1,0,0,0,1,1,0]],['K5',0,[4,2,3,4,4,2,3,3,3]],['K6',0,[4,1,4,2,3,0,3,3,1]]]
};
