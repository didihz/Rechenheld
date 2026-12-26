/* Förder-Kompass, Thema Terme und Gleichungen (Klasse 8).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k8-terme-gleichungen']={
  titel:'Terme und Gleichungen',klasse:8,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k8-terme-gleichungen/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k8-terme-gleichungen/hefte/starterheft.pdf',B:'../ru/k8-terme-gleichungen/hefte/brueckenheft.pdf',P:'../ru/k8-terme-gleichungen/hefte/pflichtheft.pdf',A:'../ru/k8-terme-gleichungen/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[10,'Kästchen-Rechnen'],'1.2':[11,'Jetzt mit x'],'1.3':[12,'Die Rechen-Maschine'],'2.1':[16,'Gleiche Buchstaben zählen'],'2.2':[17,'Zusammenfassen'],'2.3':[18,'Erst sortieren, dann zusammenfassen'],'2.4':[19,'Richtig oder falsch?'],'3.1':[23,'Was passt zusammen?'],'3.2':[24,'Schreibe als Term'],'3.3':[25,'Einkaufen'],'3.4':[26,'Umfang: aufschreiben und vereinfachen'],'4.1':[30,'Klammern auflösen'],'4.2':[31,'Mit Minus in der Klammer'],'4.3':[32,'Was passt zusammen?'],'5.1':[36,'Zahlenrätsel'],'5.2':[37,'Ein Schritt'],'5.3':[38,'Zwei Schritte']},
    B:{'B1.1':[4,'Mal mit Minus'],'B1.2':[5,'Mal mit Minus, dann plus'],'B2.1':[9,'Nur die Zahlen vor dem x'],'B2.2':[10,'Sortieren mit Zeichen'],'B3.1':[14,'Minus vor der Klammer'],'B3.2':[15,'Auch Minus in der Klammer'],'B4.1':[19,'Ein Schritt'],'B4.2':[20,'Zwei Schritte']},
    P:{'1.1':[12,'Term oder nicht?'],'1.2':[12,'Die Term-Maschine füttern'],'1.3':[13,'Termwerte berechnen'],'2.1':[18,'Fasse zusammen'],'2.2':[19,'Richtig oder falsch?'],'2.3':[19,'Sortieren'],'3.1':[24,'Übersetze in einen Term'],'3.2':[24,'Text und Term zuordnen'],'3.3':[25,'Quiz: Welcher Term passt?'],'3.4':[25,'Umfang: aufstellen und vereinfachen'],'4.1':[29,'Multipliziere aus'],'4.2':[29,'Plus- und Minusklammer'],'5.1':[34,'Welche Umkehroperation?'],'5.2':[34,'Gleichungen mit einem Schritt'],'5.3':[35,'Gleichungen mit zwei Schritten'],'6.1':[39,'Quiz: Richtig umgestellt?'],'6.2':[39,'Das Quadrat'],'6.3':[40,'Das Rechteck']},
    A:{'1.4':[3,'Große Wertetabelle'],'1.5':[4,'Achtung, negative Zahlen'],'1.6':[4,'Termdetektiv'],'2.4':[7,'Ordne und fasse zusammen'],'2.5':[7,'Erst vereinfachen, dann berechnen'],'2.6':[8,'Multipliziere'],'2.7':[8,'Termpyramide'],'2.8':[8,'Fehlerdetektiv'],'3.5':[10,'Im Freizeitpark'],'3.6':[11,'Der Handyvertrag'],'3.7':[11,'Streichholz-Muster'],'4.3':[14,'Ausmultiplizieren und zusammenfassen'],'4.4':[14,'Klammere aus'],'4.5':[15,'Rätsel: Finde das Lösungswort'],'4.6':[16,'Das Rechteck'],'4.7':[16,'Zaubertrick'],'5.4':[19,'x auf beiden Seiten'],'5.5':[20,'Zahlenrätsel'],'5.6':[21,'Gleichungen in der Geometrie'],'5.7':[21,'Zurück zu Kapitel 3'],'5.8':[21,'Taschengeld'],'5.9':[22,'Zwei Zahlen'],'5.10':[22,'Das Rechteck'],'5.11':[22,'Wie alt sind Tom und Leon?'],'6.4':[25,'Winkel im Dreieck'],'6.5':[25,'Gewichtskraft'],'6.6':[25,'Der Kreis'],'6.7':[26,'Zwei Schritte'],'7.1':[27,'Würfel-Klammer'],'7.2':[28,'Würfel-Zusammenfassen'],'7.3':[28,'Geheimzahl-Gleichung'],'7.4':[28,'Erfinde eine Aufgabe für einen Partner']}},
  bausteine:[
    {id:'termwert',t:'Termwerte berechnen',wahl:'Termwert',kurz:'Termwert',kap:'1',rot:['S:1.2','S:1.3'],gelb:['B:B1.2','P:1.2','P:1.3'],gruen:['A:1.4','A:1.5']},
    {id:'zusammen',t:'Terme zusammenfassen',wahl:'Zusammenfassen',kurz:'Zus.fassen',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B2.2','P:2.1','P:2.3'],gruen:['A:2.4','A:2.5'],digital:['Terme aufräumen mit Fino','2-lernsnack-fino.html']},
    {id:'aufstellen',t:'Terme aufstellen',wahl:'Term aufstellen',kurz:'Aufstellen',kap:'3',rot:['S:3.1','S:3.2'],gelb:['P:3.1','P:3.2','P:3.4'],gruen:['A:3.5','A:3.6']},
    {id:'klammern',t:'Klammern auflösen',wahl:'Klammern',kurz:'Klammern',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B3.1','P:4.1','P:4.2'],gruen:['A:4.3','A:4.6']},
    {id:'faktor',t:'Multiplizieren und ausklammern',wahl:'Ausklammern',kurz:'Ausklam.',kap:'',rot:['S:4.1','B:B1.1'],gelb:['A:2.6','A:4.4'],gruen:['A:2.8','A:4.5']},
    {id:'gleichungen',t:'Gleichungen lösen',wahl:'Gleichungen',kurz:'Gleich.',kap:'5',rot:['S:5.2','S:5.3'],gelb:['B:B4.2','P:5.2','P:5.3'],gruen:['A:5.4','A:5.5'],digital:['Die Waage','4-waage-entdecken.html']},
    {id:'formeln',t:'Formeln umstellen',wahl:'Formeln',kurz:'Formeln',kap:'6',rot:['B:B4.1','P:6.1'],gelb:['P:6.2','P:6.3'],gruen:['A:6.4','A:6.5']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 54 bis 55',hinweis:'Im Heft stehen keine Punkte. Vorschlag: 1 Punkt je Lücke. T9 ist geteilt: a) Term aufstellen, b) Gleichung lösen. Zu T4, T6 und T8 gibt es kein Starterheft-Kapitel: „von vorn“ nutzt dort auch andere Hefte.',pdf:'foerder-kompass/k8-terme-gleichungen-abschlusstest.pdf',
    bilder:['foerder-kompass/k8-terme-gleichungen-test-1.webp','foerder-kompass/k8-terme-gleichungen-test-2.webp'],loesungSeite:'loesungen.html#k8-terme-gleichungen',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['T1','termwert',1],['T2','zusammen',1],['T3','aufstellen',1],['T4','faktor',1],['T5','klammern',2],['T6','faktor',1],['T7','gleichungen',3],['T8','formeln',2],['T9a','aufstellen',2],['T9b','gleichungen',2]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[1,1,1,1,1,0,2,0,1,0]],['K2',0,[0,1,0,0,0,0,1,0,0,0]],['K3',0,[1,1,1,1,2,1,3,2,2,2]],['K4',0,[0,0,1,0,1,0,2,1,1,1]],['K5',0,[1,1,1,1,2,0,3,1,2,2]],['K6',0,[1,0,0,1,1,1,1,1,1,0]]]
};
