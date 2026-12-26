/* Förder-Kompass, Thema Lineare Funktionen (Klasse 8).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k8-lineare-funktionen']={
  titel:'Lineare Funktionen',klasse:8,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k8-lineare-funktionen/hefte/starterheft.pdf',B:'../ru/k8-lineare-funktionen/hefte/brueckenheft.pdf',P:'../ru/k8-lineare-funktionen/hefte/pflichtheft.pdf',A:'../ru/k8-lineare-funktionen/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[7,'Punkte ablesen'],'1.2':[8,'Punkte eintragen'],'1.3':[9,'Vom Weg zum Punkt'],'2.1':[13,'Wie weit ist Tim?'],'2.2':[14,'Funktion oder nicht?'],'2.3':[15,'Gehen oder Pause?'],'3.1':[19,'Mal rechnen'],'3.2':[20,'Mal und plus'],'3.3':[21,'Punkte und Gerade'],'4.1':[25,'Steigt oder fällt?'],'4.2':[26,'Wie viele nach oben?'],'4.3':[27,'Zeichne weiter'],'5.1':[31,'Wo startet sie?'],'5.2':[32,'m und n ablesen'],'5.3':[33,'Geraden zeichnen'],'6.1':[37,'Preise ausrechnen'],'6.2':[38,'Welche Rechnung passt?'],'6.3':[39,'Preise ablesen']},
    B:{'B1.1':[4,'Punkte ablesen'],'B1.2':[5,'Punkte eintragen'],'B2.1':[9,'Plus und minus'],'B2.2':[10,'Mal rechnen'],'B3.1':[14,'Eine Zahl einsetzen'],'B3.2':[15,'Eine Tabelle ausfüllen'],'B4.1':[19,'m ablesen'],'B4.2':[20,'Achte auf das Minus']},
    P:{'1.1':[5,'Punkte ablesen'],'1.2':[6,'Punkte eintragen'],'1.3':[6,'In welchem Feld liegt der Punkt?'],'2.1':[10,'Elifs Radtour'],'2.2':[11,'Funktion oder nicht?'],'2.3':[12,'Funktionen im Alltag'],'3.1':[15,'Wertetabellen ausfüllen'],'3.2':[16,'Graphen zeichnen'],'3.3':[17,'Liegt der Punkt auf dem Graphen?'],'4.1':[21,'Steigt oder fällt die Gerade?'],'4.2':[22,'Steigung am Dreieck ablesen'],'4.3':[23,'Zeichne selbst ein Steigungsdreieck'],'5.1':[27,'m und n erkennen'],'5.2':[28,'Gleichung ablesen'],'5.3':[29,'Zeichnen ohne Tabelle'],'6.1':[34,'Tabelle und Gleichung'],'6.2':[35,'Vom Text zur Gleichung'],'6.3':[36,'Fahrrad leihen']},
    A:{'1.4':[2,'Das Rechteck wandert'],'1.5':[3,'Die geheime Regel'],'2.4':[5,'Neu: Der Lineal-Test'],'2.5':[6,'Erzähle die Geschichte'],'3.4':[8,'Welche Gleichung passt?'],'3.5':[9,'Rückwärts rechnen'],'4.4':[11,'Neu: Steigung mit Komma'],'4.5':[12,'Finde den Fehler'],'5.4':[15,'Zeichnen mit Komma-Steigung'],'5.5':[16,'Gerade gesucht'],'6.4':[19,'Welcher Tarif ist besser?'],'6.5':[20,'Zwei Kerzen']}},
  bausteine:[
    {id:'minus',t:'Rechnen mit Minus, Einsetzen',wahl:'Minus, Einsetzen',kurz:'Minus',kap:'',rot:['B:B2.1','B:B2.2'],gelb:['B:B3.1','B:B3.2'],gruen:[]},
    {id:'punkte',t:'Punkte im Koordinatensystem',wahl:'Punkte',kurz:'Punkte',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B1.1','P:1.1','P:1.2'],gruen:['A:1.4','A:1.5']},
    {id:'funktion',t:'Funktion oder nicht?',wahl:'Funktion?',kurz:'Funktion',kap:'2',rot:['S:2.1','S:2.2'],gelb:['P:2.1','P:2.2','P:2.3'],gruen:['A:2.4','A:2.5']},
    {id:'tabelle',t:'Wertetabelle und Graph',wahl:'Wertetabelle',kurz:'Tabelle',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B3.2','P:3.1','P:3.2'],gruen:['A:3.4','A:3.5'],digital:['Werte berechnen','trainings-werkstatt.html#sk=lin.1.6&quiz']},
    {id:'steigung',t:'Steigung',wahl:'Steigung',kurz:'Steigung',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B4.1','P:4.2','P:4.3'],gruen:['A:4.4','A:4.5']},
    {id:'gleichung',t:'Gleichung ablesen und zeichnen',wahl:'y = mx + n',kurz:'mx + n',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B4.2','P:5.2','P:5.3'],gruen:['A:5.4','A:5.5']},
    {id:'alltag',t:'Funktionen im Alltag',wahl:'Alltag',kurz:'Alltag',kap:'6',rot:['S:6.1','S:6.2'],gelb:['P:6.1','P:6.2','P:6.3'],gruen:['A:6.4','A:6.5']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 49 bis 50',hinweis:'Die Punkte stehen so im Heft. Zur Steigung am Dreieck (Kapitel 4) gibt es keine eigene Aufgabe.',pdf:'foerder-kompass/k8-lineare-funktionen-abschlusstest.pdf',
    bilder:['foerder-kompass/k8-lineare-funktionen-test-1.webp','foerder-kompass/k8-lineare-funktionen-test-2.webp'],loesungSeite:'loesungen.html#k8-lineare-funktionen',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','punkte',3],['2','funktion',2],['3','tabelle',6],['4','tabelle',2],['5','gleichung',2],['6','gleichung',3],['7','alltag',2]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[3,1,4,1,1,1,1]],['K2',0,[1,1,2,0,0,0,0]],['K3',0,[3,2,6,2,2,3,2]],['K4',0,[2,0,3,0,1,0,1]],['K5',0,[3,2,6,1,2,2,1]],['K6',0,[1,2,4,1,0,1,2]]]
};
