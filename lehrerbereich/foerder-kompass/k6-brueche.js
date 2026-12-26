/* Förder-Kompass, Thema Rechnen mit Brüchen (Klasse 6).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k6-brueche']={
  titel:'Rechnen mit Brüchen',klasse:6,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k6-brueche/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k6-brueche/hefte/starterheft.pdf',B:'../ru/k6-brueche/hefte/brueckenheft.pdf',P:'../ru/k6-brueche/hefte/pflichtheft.pdf',A:'../ru/k6-brueche/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[6,'Bruch ablesen'],'1.2':[7,'Teile färben'],'2.1':[11,'Ganze und Teile zählen'],'2.2':[12,'Färben und umwandeln'],'2.3':[13,'Zahlenstrahl'],'3.1':[17,'Gleich viel färben'],'3.2':[18,'Weniger Teile, gleich viel'],'3.3':[19,'Was ist mehr?'],'4.1':[23,'Plus mit gleichen Teilen'],'4.2':[24,'Minus mit gleichen Teilen'],'5.1':[28,'Plus: Erst tauschen'],'5.2':[29,'Minus: Erst tauschen'],'6.1':[33,'Mal: immer der gleiche Teil'],'6.2':[34,'Geteilt: gerecht verteilen']},
    B:{'B1.1':[4,'Zähler und Nenner'],'B1.2':[5,'Bis zum Ganzen'],'B2.1':[9,'Teilen mit Rest hilft'],'B2.2':[10,'Und zurück'],'B3.1':[14,'Erweitern'],'B3.2':[15,'Kürzen'],'B4.1':[19,'Gleiche Nenner'],'B4.2':[20,'Erst erweitern, dann rechnen'],'B4.3':[21,'Mal und Geteilt']},
    P:{'1.1':[5,'Bruch ablesen'],'1.2':[6,'Bruchteil färben'],'1.3':[7,'Zum Ganzen ergänzen'],'2.1':[11,'Vom Bild zur gemischten Zahl'],'2.2':[12,'Unechter Bruch → gemischte Zahl'],'2.3':[12,'Gemischte Zahl → unechter Bruch'],'2.4':[13,'Zahlenstrahl'],'3.1':[17,'Erweitern'],'3.2':[17,'Kürzen'],'3.3':[18,'Welche Zahl fehlt?'],'3.4':[18,'So weit wie möglich kürzen'],'3.5':[19,'Brüche vergleichen'],'4.1':[23,'Addieren mit gleichem Nenner'],'4.2':[24,'Subtrahieren mit gleichem Nenner'],'4.3':[24,'Rechnen und kürzen'],'5.1':[28,'Addieren: Ein Nenner passt schon'],'5.2':[28,'Subtrahieren: Ein Nenner passt schon'],'5.3':[29,'Addieren: Beide Brüche erweitern'],'5.4':[29,'Subtrahieren: Beide Brüche erweitern'],'6.1':[33,'Bruch mal Zahl'],'6.2':[34,'Bruch geteilt durch Zahl: Der Zähler passt'],'6.3':[34,'Bruch geteilt durch Zahl: Der Zähler passt nicht']},
    A:{'1.4':[2,'Anteil von einer Zahl'],'1.5':[3,'Verschieden große Teile'],'1.6':[3,'Das Ganze gesucht'],'2.5':[5,'Größer, kleiner oder gleich?'],'2.6':[6,'Ganze und Stücke im Alltag'],'3.6':[7,'Anteile in der Perlen-Dose'],'3.7':[8,'Drei Brüche ordnen'],'4.4':[9,'Zahl gesucht'],'4.5':[10,'Mehr als ein Ganzes'],'4.6':[11,'Rechenmauern mit Brüchen'],'5.5':[13,'Brüche im Alltag'],'5.6':[14,'Finde den Fehler'],'6.4':[16,'Mal und mehr als ein Ganzes'],'6.5':[17,'Rezept und Band']}},
  bausteine:[
    {id:'teile',t:'Bruchteile',wahl:'Bruchteile',kurz:'Teile',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B1.2','P:1.1','P:1.3'],gruen:['A:1.4','A:1.6'],digital:['Bruchteile färben','1-bruchteile-faerben.html']},
    {id:'gemischt',t:'Gemischte Zahlen',wahl:'Gemischte Z.',kurz:'Gemischt',kap:'2',rot:['S:2.1','S:2.2'],gelb:['P:2.2','P:2.3'],gruen:['A:2.5','A:2.6'],digital:['Pizza-Reste','2-pizza-reste.html']},
    {id:'erweitern',t:'Erweitern, kürzen, vergleichen',wahl:'Erweitern',kurz:'Erweitern',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B3.1','P:3.2','P:3.5'],gruen:['A:3.6','A:3.7'],digital:['Gleich viel?','4-gleich-viel.html']},
    {id:'gleich',t:'Plus und minus: gleicher Nenner',wahl:'+ − gleich',kurz:'Gleicher N.',kap:'4',rot:['S:4.1','S:4.2'],gelb:['P:4.1','P:4.2'],gruen:['A:4.4','A:4.5'],digital:['Eine Tafel für zwei','7-schokolade-teilen.html']},
    {id:'verschieden',t:'Plus und minus: verschiedene Nenner',wahl:'+ − verschieden',kurz:'Versch. N.',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B4.2','P:5.1','P:5.3'],gruen:['A:5.5','A:5.6'],digital:['Erst gleiche Stücke','8-gleiche-stuecke.html']},
    {id:'malgeteilt',t:'Bruch mal und geteilt',wahl:'Mal und geteilt',kurz:'Mal, geteilt',kap:'6',rot:['S:6.1','S:6.2'],gelb:['P:6.1','P:6.2'],gruen:['A:6.4','A:6.5'],digital:['Bruch mal Zahl','9-bruch-mal-zahl.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 50',hinweis:'Punkte wie im Heft.',pdf:'foerder-kompass/k6-brueche-abschlusstest.pdf',
    bilder:['foerder-kompass/k6-brueche-test-1.webp'],loesungSeite:'loesungen.html#k6-brueche',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','teile',1],['2','teile',1],['3','gemischt',1],['4','gemischt',1],['5','erweitern',1],['6','erweitern',1],['7','gleich',1],['8','gleich',1],['9','verschieden',2],['10','verschieden',2],['11','verschieden',2],['12','erweitern',2],['13','malgeteilt',1],['14','malgeteilt',1],['15','malgeteilt',1]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[1,1,1,0,1,0,1,1,1,0,0,0,1,0,0]],['K2',0,[1,1,1,1,1,1,1,1,2,1,1,2,1,1,0]],['K3',0,[1,1,1,1,1,1,1,1,2,2,2,2,1,1,1]],['K4',0,[1,0,0,0,0,0,1,0,0,0,0,0,0,0,0]],['K5',0,[1,1,1,1,1,1,1,1,2,2,2,2,1,0,1]],['K6',0,[1,1,1,0,1,1,1,1,1,1,0,2,1,1,1]]]
};
