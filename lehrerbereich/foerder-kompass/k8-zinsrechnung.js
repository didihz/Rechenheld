/* Förder-Kompass, Thema Zinsrechnung (Klasse 8).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k8-zinsrechnung']={
  titel:'Zinsrechnung',klasse:8,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k8-zinsrechnung/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k8-zinsrechnung/hefte/starterheft.pdf',B:'../ru/k8-zinsrechnung/hefte/brueckenheft.pdf',P:'../ru/k8-zinsrechnung/hefte/pflichtheft.pdf',A:'../ru/k8-zinsrechnung/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[7,'Wer ist wer?'],'1.2':[8,'Bekommen oder zahlen?'],'1.3':[9,'1 € für je 100 €'],'2.1':[13,'Mit Scheinen'],'2.2':[14,'Kurz in der Tabelle'],'2.3':[15,'Wie viel Geld ist es dann?'],'3.1':[19,'Münzen verteilen'],'3.2':[20,'Kurz in der Tabelle'],'3.3':[21,'Welche Bank gibt mehr?'],'4.1':[25,'Scheine finden'],'4.2':[26,'Kurz in der Tabelle'],'4.3':[27,'Wie viel war gespart?'],'5.1':[31,'Erst ein Monat'],'5.2':[32,'Dann alle Monate'],'5.3':[33,'Nicht das ganze Jahr'],'6.1':[37,'Erst ein Tag'],'6.2':[38,'Dann alle Tage'],'6.3':[39,'Konto im Minus']},
    B:{'B1.1':[4,'Glatte Zahlen'],'B1.2':[5,'Mit Komma'],'B2.1':[9,'Der Dreisatz'],'B2.2':[10,'Kurz in der Tabelle'],'B3.1':[14,'K, p % oder Z?'],'B3.2':[15,'Rückwärts zum Kapital'],'B4.1':[19,'Monate'],'B4.2':[20,'Tage']},
    P:{'1.1':[5,'Wer ist wer?'],'1.2':[5,'Bekommen oder zahlen?'],'1.3':[6,'1 % finden'],'2.1':[9,'Jahreszinsen mit dem Dreisatz'],'2.2':[10,'Kurz in der Tabelle'],'2.3':[11,'Zinsen im Alltag'],'3.1':[15,'Zinssatz mit dem Dreisatz'],'3.2':[16,'Kurz in der Tabelle'],'3.3':[17,'Welcher Zinssatz ist es?'],'4.1':[21,'Kapital mit dem Dreisatz'],'4.2':[22,'Kurz in der Tabelle'],'4.3':[23,'Wie viel war angelegt?'],'5.1':[27,'Monatszinsen mit dem Dreisatz'],'5.2':[28,'Vom Kapital zu den Monatszinsen'],'5.3':[29,'Nicht das ganze Jahr'],'6.1':[33,'Tageszinsen mit dem Dreisatz'],'6.2':[34,'Vom Kapital zu den Tageszinsen'],'6.3':[35,'Konto im Minus']},
    A:{'1.4':[2,'Neuer Kontostand'],'1.5':[3,'Stimmt das?'],'2.4':[4,'Neu: Mit der Formel rechnen'],'2.5':[5,'Finde den Fehler'],'3.4':[6,'Kredite vergleichen'],'3.5':[7,'Achtung, Werbung!'],'4.4':[8,'Was fehlt?'],'4.5':[9,'Mach die Probe'],'5.4':[10,'Mit Komma'],'5.5':[11,'Wie lange?'],'6.4':[12,'Neu: Runden auf Cent'],'6.5':[13,'Zinstage zählen']}},
  bausteine:[
    {id:'begriffe',t:'Kapital, Zinssatz, Zinsen',wahl:'Begriffe',kurz:'Begriffe',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B3.1','P:1.1','P:1.2'],gruen:['A:1.4','A:1.5'],digital:['Begriffe','1-zinsrechnung-ueben.html#begriffe']},
    {id:'jahr',t:'Jahreszinsen',wahl:'Jahreszinsen',kurz:'Jahr',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B2.1','P:2.1','P:2.3'],gruen:['A:2.4','A:2.5'],digital:['Jahreszinsen','1-zinsrechnung-ueben.html#jahreszinsen']},
    {id:'zinssatz',t:'Zinssatz berechnen',wahl:'Zinssatz',kurz:'Zinssatz',kap:'3',rot:['S:3.1','S:3.2'],gelb:['P:3.1','P:3.2','P:3.3'],gruen:['A:3.4','A:3.5'],digital:['Zinssatz','1-zinsrechnung-ueben.html#zinssatz']},
    {id:'kapital',t:'Kapital berechnen',wahl:'Kapital',kurz:'Kapital',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B3.2','P:4.1','P:4.3'],gruen:['A:4.4','A:4.5'],digital:['Kapital','1-zinsrechnung-ueben.html#kapital']},
    {id:'monat',t:'Monatszinsen',wahl:'Monatszinsen',kurz:'Monate',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B4.1','P:5.1','P:5.2'],gruen:['A:5.4','A:5.5'],digital:['Monatszinsen','1-zinsrechnung-ueben.html#monatszinsen']},
    {id:'tag',t:'Tageszinsen',wahl:'Tageszinsen',kurz:'Tage',kap:'6',rot:['S:6.1','S:6.2'],gelb:['B:B4.2','P:6.1','P:6.3'],gruen:['A:6.4','A:6.5'],digital:['Tageszinsen','1-zinsrechnung-ueben.html#tageszinsen']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 44 bis 45',hinweis:'Die Punkte stehen so im Heft.',pdf:'foerder-kompass/k8-zinsrechnung-abschlusstest.pdf',
    bilder:['foerder-kompass/k8-zinsrechnung-test-1.webp','foerder-kompass/k8-zinsrechnung-test-2.webp'],loesungSeite:'loesungen.html#k8-zinsrechnung',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','begriffe',3],['2','jahr',2],['3','zinssatz',2],['4','kapital',2],['5','monat',3],['6','tag',3],['7','jahr',3]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[3,2,1,1,1,0,2]],['K2',0,[1,1,0,0,0,0,1]],['K3',0,[3,2,2,2,3,3,2]],['K4',0,[1,1,1,0,1,1,0]],['K5',0,[3,2,2,1,3,2,3]],['K6',0,[2,2,0,1,2,1,2]]]
};
