/* Förder-Kompass, Thema Zahlen, Größen und Teilbarkeit (Klasse 6).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k6-zahlen-teilbarkeit']={
  titel:'Zahlen, Größen und Teilbarkeit',klasse:6,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k6-zahlen-teilbarkeit/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k6-zahlen-teilbarkeit/hefte/starterheft.pdf',B:'../ru/k6-zahlen-teilbarkeit/hefte/brueckenheft.pdf',P:'../ru/k6-zahlen-teilbarkeit/hefte/pflichtheft.pdf',A:'../ru/k6-zahlen-teilbarkeit/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[6,'In Schritten hüpfen'],'1.2':[7,'Teiler sehen'],'1.3':[8,'Geht es auf?'],'2.1':[12,'Durch 2 und durch 4'],'2.2':[13,'Durch 5 und durch 10'],'2.3':[14,'Die Quersumme'],'3.1':[18,'Das kleine Primzahl-Sieb'],'3.2':[19,'Teiler zählen'],'3.3':[20,'Primzahl oder nicht?'],'4.1':[24,'Die erste gleiche Zahl (kgV)'],'4.2':[25,'Der größte gleiche Teiler (ggT)'],'4.3':[26,'Reihen oder Teiler?'],'5.1':[30,'Thermometer ablesen'],'5.2':[31,'Zahlen auf der Zahlengeraden'],'5.3':[32,'Wärmer und kälter'],'6.1':[36,'Vom Weg zum Punkt'],'6.2':[37,'Punkte ablesen'],'6.3':[38,'Punkte eintragen'],'7.1':[42,'Von 1 auf viele'],'7.2':[43,'Von vielen auf 1'],'7.3':[44,'Erst auf 1, dann weiter']},
    B:{'B1.1':[4,'Teiler-Paare'],'B1.2':[5,'Fehlt ein Teiler?'],'B2.1':[9,'Quersumme und dann teilen'],'B2.2':[10,'Alle Regeln'],'B3.1':[14,'Weg und Punkt'],'B3.2':[15,'Punkte in allen vier Feldern'],'B4.1':[19,'Euro in Cent und zurück'],'B4.2':[20,'Dreisatz mit Kommazahlen']},
    P:{'1.1':[5,'Vielfache aufschreiben'],'1.2':[5,'Alle Teiler finden'],'1.3':[6,'Teiler oder Vielfaches?'],'2.1':[9,'Auf die letzten Ziffern schauen'],'2.2':[10,'Mit der Quersumme prüfen'],'2.3':[10,'Alle Regeln zusammen'],'3.1':[14,'Das Primzahl-Sieb'],'3.2':[14,'Primzahl oder nicht?'],'3.3':[15,'Begründe'],'4.1':[18,'Das kgV finden'],'4.2':[19,'Den ggT finden'],'4.3':[20,'kgV oder ggT?'],'5.1':[23,'Thermometer ablesen'],'5.2':[24,'Zahlen an der Zahlengeraden'],'5.3':[25,'Wärmer und kälter'],'6.1':[28,'Vom Weg zum Punkt'],'6.2':[28,'Punkte ablesen'],'6.3':[29,'Punkte eintragen'],'7.1':[33,'Ein Schritt'],'7.2':[34,'Zwei Schritte'],'7.3':[35,'Aufgaben mit Text']},
    A:{'1.4':[2,'Fehler finden'],'1.5':[3,'Rätselzahlen'],'2.4':[4,'Mit „weil“ begründen'],'2.5':[5,'Fehlende Ziffer'],'3.4':[6,'Zahlen in Primzahlen zerlegen'],'3.5':[7,'Summe aus zwei Primzahlen'],'4.4':[8,'Im Alltag'],'4.5':[9,'Zahlen gesucht'],'5.4':[10,'Der Größe nach ordnen'],'5.5':[11,'Wie groß ist der Unterschied?'],'6.4':[12,'Die vierte Ecke'],'6.5':[13,'Ein Dreieck verschieben'],'7.4':[14,'Welches Angebot ist günstiger?'],'7.5':[15,'Wie viele bekommst du?']}},
  bausteine:[
    {id:'teiler',t:'Vielfache und Teiler',wahl:'Vielfache, Teiler',kurz:'Teiler',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B1.1','P:1.2','P:1.3'],gruen:['A:1.4','A:1.5'],digital:['Stühle stellen','1-stuehle-stellen.html']},
    {id:'regeln',t:'Teilbarkeitsregeln',wahl:'Teilbarkeit',kurz:'Regeln',kap:'2',rot:['S:2.1','S:2.3'],gelb:['B:B2.2','P:2.1','P:2.2'],gruen:['A:2.4','A:2.5'],digital:['Teilbar oder nicht?','3-teilbar-oder-nicht.html']},
    {id:'prim',t:'Primzahlen',wahl:'Primzahlen',kurz:'Primz.',kap:'3',rot:['S:3.1','S:3.3'],gelb:['P:3.1','P:3.2'],gruen:['A:3.4','A:3.5'],digital:['Primzahl oder nicht?','5-primzahl-oder-nicht.html']},
    {id:'kgv',t:'kgV und ggT',wahl:'kgV und ggT',kurz:'kgV, ggT',kap:'4',rot:['S:4.1','S:4.2'],gelb:['P:4.1','P:4.2'],gruen:['A:4.4','A:4.5'],digital:['Zwei Lampen','6-lampen.html']},
    {id:'minus',t:'Zahlen unter null',wahl:'Zahlen unter null',kurz:'Unter 0',kap:'5',rot:['S:5.1','S:5.3'],gelb:['P:5.2','P:5.3'],gruen:['A:5.4','A:5.5'],digital:['Wärmer und kälter','8-thermometer.html']},
    {id:'punkte',t:'Koordinatensystem',wahl:'Koordinaten',kurz:'Punkte',kap:'6',rot:['S:6.1','S:6.2'],gelb:['B:B3.2','P:6.2','P:6.3'],gruen:['A:6.4','A:6.5'],digital:['Schatzsuche','10-schatzsuche.html']},
    {id:'preise',t:'Anzahl und Preis',wahl:'Anzahl und Preis',kurz:'Preise',kap:'7',rot:['S:7.1','S:7.3'],gelb:['B:B4.2','P:7.1','P:7.2'],gruen:['A:7.4','A:7.5'],digital:['Erst auf 1, dann auf viele','11-preise.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 49 und 50',hinweis:'Punkte wie im Heft.',pdf:'foerder-kompass/k6-zahlen-teilbarkeit-abschlusstest.pdf',
    bilder:['foerder-kompass/k6-zahlen-teilbarkeit-test-1.webp','foerder-kompass/k6-zahlen-teilbarkeit-test-2.webp'],loesungSeite:'loesungen.html#k6-zahlen-teilbarkeit',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','teiler',6],['2','regeln',6],['3','prim',4],['4','kgv',4],['5','minus',4],['6','punkte',6],['7','preise',6]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[4,3,3,1,3,4,2]],['K2',0,[6,5,4,3,2,6,5]],['K3',0,[6,6,4,4,4,6,6]],['K4',0,[2,2,1,0,1,2,0]],['K5',0,[6,5,4,4,4,3,6]],['K6',0,[5,2,3,2,4,5,3]]]
};
