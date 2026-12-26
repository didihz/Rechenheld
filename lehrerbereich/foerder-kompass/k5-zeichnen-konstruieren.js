/* Förder-Kompass, Thema Zeichnen und Konstruieren (Klasse 5).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k5-zeichnen-konstruieren']={
  titel:'Zeichnen und Konstruieren',klasse:5,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k5-zeichnen-konstruieren/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k5-zeichnen-konstruieren/hefte/starterheft.pdf',B:'../ru/k5-zeichnen-konstruieren/hefte/brueckenheft.pdf',P:'../ru/k5-zeichnen-konstruieren/hefte/pflichtheft.pdf',A:'../ru/k5-zeichnen-konstruieren/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[8,'Welche Linie ist es?'],'1.2':[9,'Strecken messen'],'1.3':[10,'Linien zeichnen'],'2.1':[14,'Parallel oder senkrecht?'],'2.2':[15,'Straßen im Plan'],'2.3':[16,'Senkrechte zeichnen'],'2.4':[17,'Parallelen zeichnen'],'3.1':[21,'Abstand messen'],'3.2':[22,'Abstand von Parallelen'],'3.3':[23,'Parallelen mit Abstand'],'4.1':[27,'Punkte ablesen'],'4.2':[28,'Punkte eintragen'],'4.3':[29,'Stadtplan lesen'],'5.1':[33,'Spiegelachsen finden'],'5.2':[34,'Bilder ergänzen'],'5.3':[35,'Punkte spiegeln'],'6.1':[39,'Vierecke erkennen'],'6.2':[40,'Rechteck und Quadrat zeichnen'],'6.3':[41,'Vierecke ergänzen']},
    B:{'B1.1':[5,'Liegt es richtig?'],'B1.2':[6,'Senkrechte zeichnen'],'B1.3':[7,'Parallelen zeichnen'],'B2.1':[11,'Halbe Zentimeter ablesen'],'B2.2':[12,'Strecken messen'],'B2.3':[13,'Abstand messen'],'B3.1':[17,'Punkte ablesen'],'B3.2':[18,'Punkte eintragen'],'B3.3':[19,'Auf welcher Achse?'],'B4.1':[23,'Einen Punkt spiegeln'],'B4.2':[24,'Figuren spiegeln'],'B4.3':[25,'Die Achse liegt waagerecht']},
    P:{'1.1':[7,'Welche Linie ist es?'],'1.2':[8,'Strecken messen'],'1.3':[9,'Linien zeichnen'],'2.1':[14,'Parallel oder senkrecht?'],'2.2':[15,'Linien im Netz'],'2.3':[16,'Senkrechte zeichnen'],'2.4':[17,'Parallelen zeichnen'],'3.1':[21,'Abstand: Punkt und Gerade'],'3.2':[22,'Abstand: zwei Parallelen'],'3.3':[23,'Parallelen mit Abstand zeichnen'],'4.1':[27,'Punkte ablesen'],'4.2':[28,'Punkte eintragen'],'4.3':[29,'Stadtplan lesen'],'5.1':[33,'Spiegelachsen finden'],'5.2':[34,'Figuren ergänzen'],'5.3':[35,'Mit Abstand spiegeln'],'6.1':[40,'Vierecke erkennen'],'6.2':[41,'Rechteck und Quadrat zeichnen'],'6.3':[42,'Vierecke ergänzen']},
    A:{'1.4':[2,'Punkte verbinden'],'2.5':[4,'Augentäuschung'],'3.4':[5,'Schatzkarte'],'4.4':[7,'Die vierte Ecke'],'4.5':[8,'Geheimschrift'],'5.4':[9,'Spiegeln mit Koordinaten'],'5.5':[10,'Halbe Wörter'],'6.4':[12,'Steckbriefe']}},
  bausteine:[
    {id:'strecke',t:'Strecke, Strahl und Gerade',wahl:'Strecke, Gerade',kurz:'Strecke',kap:'1',rot:['S:1.1','S:1.2'],gelb:['P:1.1','P:1.3'],gruen:['A:1.4'],digital:['Strecke, Strahl, Gerade','1-strecke-strahl-gerade.html']},
    {id:'senkrecht',t:'Senkrecht und parallel',wahl:'Senkrecht, parallel',kurz:'Lage',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B1.1','P:2.1','P:2.2'],gruen:['A:2.5'],digital:['Senkrecht oder parallel?','2-senkrecht-parallel.html']},
    {id:'abstand',t:'Abstand',wahl:'Abstand',kurz:'Abstand',kap:'3',rot:['S:3.1','S:3.3'],gelb:['B:B2.3','P:3.1','P:3.3'],gruen:['A:3.4'],digital:['Der kürzeste Weg','5-abstand-messen.html']},
    {id:'punkte',t:'Koordinatensystem',wahl:'Koordinaten',kurz:'Punkte',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B3.1','P:4.1','P:4.2'],gruen:['A:4.4','A:4.5'],digital:['Punkte ablesen','6-punkte-ablesen.html']},
    {id:'spiegeln',t:'Spiegeln',wahl:'Spiegeln',kurz:'Spiegeln',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B4.2','P:5.1','P:5.2'],gruen:['A:5.4','A:5.5'],digital:['Figuren spiegeln','8-figuren-spiegeln.html']},
    {id:'vierecke',t:'Vierecke',wahl:'Vierecke',kurz:'Vierecke',kap:'6',rot:['S:6.1','S:6.2'],gelb:['P:6.1','P:6.2'],gruen:['A:6.4'],digital:['Vierecke bauen','11-vierecke-bauen.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 48 und 49',hinweis:'Punkte wie im Heft. Druck den Test in 100 %, sonst stimmen die Längen nicht.',pdf:'foerder-kompass/k5-zeichnen-konstruieren-abschlusstest.pdf',
    bilder:['foerder-kompass/k5-zeichnen-konstruieren-test-1.webp','foerder-kompass/k5-zeichnen-konstruieren-test-2.webp'],loesungSeite:'loesungen.html#k5-zeichnen-konstruieren',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','strecke',3],['2','senkrecht',2],['3','abstand',1],['4','abstand',2],['5','punkte',5],['6','spiegeln',2],['7','spiegeln',2],['8','vierecke',2]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[3,1,0,1,4,2,2,2]],['K2',0,[2,2,1,1,5,1,1,2]],['K3',0,[3,2,1,2,5,2,2,2]],['K4',0,[1,0,0,0,2,1,0,0]],['K5',0,[3,2,1,1,5,2,1,2]],['K6',0,[2,1,1,0,3,2,1,1]]]
};
