/* Förder-Kompass, Thema Daten und Zufall (Klasse 6).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k6-daten-zufall']={
  titel:'Daten und Zufall',klasse:6,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k6-daten-zufall/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k6-daten-zufall/hefte/starterheft.pdf',B:'../ru/k6-daten-zufall/hefte/brueckenheft.pdf',P:'../ru/k6-daten-zufall/hefte/pflichtheft.pdf',A:'../ru/k6-daten-zufall/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[7,'Striche zählen'],'1.2':[8,'Formen zählen'],'1.3':[9,'Eine Tabelle lesen'],'2.1':[13,'Säulen ablesen'],'2.2':[14,'Balken ablesen'],'2.3':[15,'Säulen zeichnen'],'3.1':[19,'Zahlen ordnen'],'3.2':[20,'Wie groß ist der Abstand?'],'3.3':[21,'Die Mitte finden'],'4.1':[25,'Gleich hohe Türme'],'4.2':[26,'Mittelwert rechnen'],'4.3':[27,'Wer hat mehr Punkte?'],'5.1':[31,'Würfe zählen'],'5.2':[32,'Wie viele von allen?'],'5.3':[33,'Selbst würfeln']},
    B:{'B1.1':[4,'Von Strichen zu Zahlen'],'B1.2':[5,'Selbst auszählen'],'B2.1':[9,'Zehnerschritte ablesen'],'B2.2':[10,'Zweierschritte zeichnen'],'B3.1':[14,'Rangliste und Spannweite'],'B3.2':[15,'Median finden'],'B4.1':[19,'Mittelwert Schritt für Schritt'],'B4.2':[20,'Punkte im Spiel']},
    P:{'1.1':[5,'Striche zählen'],'1.2':[6,'Strichliste und Tabelle'],'1.3':[6,'Eine Häufigkeitstabelle lesen'],'2.1':[10,'Säulen ablesen'],'2.2':[11,'Balken ablesen'],'2.3':[12,'Säulen zeichnen'],'3.1':[16,'Rangliste schreiben'],'3.2':[16,'Minimum, Maximum, Spannweite'],'3.3':[17,'Median: eine Zahl in der Mitte'],'3.4':[17,'Median: zwei Zahlen in der Mitte'],'3.5':[18,'Alles zusammen'],'4.1':[21,'Schritt für Schritt zum Mittelwert'],'4.2':[21,'Mittelwert berechnen'],'4.3':[22,'Taschengeld vergleichen'],'4.4':[22,'Welche Erklärung passt?'],'5.1':[26,'Einen Versuch auswerten'],'5.2':[26,'Relative Häufigkeit'],'5.3':[27,'Münze werfen']},
    A:{'1.4':[2,'Zahlen als Daten'],'1.5':[3,'Daten in Gruppen'],'2.4':[5,'Zwischen den Linien'],'2.5':[6,'Ein Diagramm trickst'],'3.6':[7,'Rückwärts denken'],'3.7':[8,'Zahlen erfinden'],'4.5':[10,'Mittelwert mit Komma'],'4.6':[10,'Ein Wert fällt auf'],'4.7':[11,'Die fehlende Zahl'],'5.4':[13,'Wer trifft besser?'],'5.5':[14,'Ein Kreisdiagramm lesen']}},
  bausteine:[
    {id:'daten',t:'Daten sammeln',wahl:'Daten sammeln',kurz:'Daten',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B1.2','P:1.2','P:1.3'],gruen:['A:1.4','A:1.5'],digital:['Welches Tier gewinnt?','1-zettel-zaehlen.html']},
    {id:'diagramme',t:'Diagramme',wahl:'Diagramme',kurz:'Diagr.',kap:'2',rot:['S:2.1','S:2.3'],gelb:['B:B2.2','P:2.1','P:2.3'],gruen:['A:2.4','A:2.5'],digital:['Säulen bauen','4-saeulen-bauen.html']},
    {id:'median',t:'Rangliste und Median',wahl:'Median',kurz:'Median',kap:'3',rot:['S:3.1','S:3.3'],gelb:['B:B3.1','P:3.3','P:3.4'],gruen:['A:3.6','A:3.7'],digital:['Wer steht in der Mitte?','5-wer-steht-in-der-mitte.html']},
    {id:'mittelwert',t:'Mittelwert',wahl:'Mittelwert',kurz:'Mittelw.',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B4.1','P:4.2','P:4.3'],gruen:['A:4.5','A:4.6'],digital:['Den Mittelwert berechnen','8-mittelwert-rechnen.html']},
    {id:'zufall',t:'Zufall und Häufigkeit',wahl:'Zufall, Häufigkeit',kurz:'Zufall',kap:'5',rot:['S:5.1','S:5.2'],gelb:['P:5.1','P:5.2'],gruen:['A:5.4','A:5.5'],digital:['Welche Zahl gewinnt?','9-wuerfeln.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 33 und 34',hinweis:'Im Heft stehen keine Punkte. Der Vorschlag hier: 1 Punkt für jedes Feld, bei T2 je 1 Punkt für jede Säule, die Überschrift und die Achsen, bei T4 und T5 auch für die Rechnung. T1 ist in der Tabelle geteilt: T1r ist die relative Häufigkeit.',pdf:'foerder-kompass/k6-daten-zufall-abschlusstest.pdf',
    bilder:['foerder-kompass/k6-daten-zufall-test-1.webp','foerder-kompass/k6-daten-zufall-test-2.webp'],loesungSeite:'loesungen.html#k6-daten-zufall',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['T1','daten',6],['T1r','zufall',3],['T2','diagramme',5],['T3','median',5],['T4','mittelwert',2],['T5','mittelwert',3],['T6','zufall',2]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[5,0,3,3,1,0,1]],['K2',0,[6,2,5,4,2,2,2]],['K3',0,[6,3,5,5,2,3,2]],['K4',0,[3,0,1,1,0,0,0]],['K5',0,[6,3,4,5,2,3,1]],['K6',0,[6,1,4,2,2,1,1]]]
};
