/* Förder-Kompass, Thema Dezimalzahlen (Klasse 6).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k6-dezimalzahlen']={
  titel:'Dezimalzahlen',klasse:6,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k6-dezimalzahlen/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k6-dezimalzahlen/hefte/starterheft.pdf',B:'../ru/k6-dezimalzahlen/hefte/brueckenheft.pdf',P:'../ru/k6-dezimalzahlen/hefte/pflichtheft.pdf',A:'../ru/k6-dezimalzahlen/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[6,'Zahl zum Bild'],'1.2':[7,'Von der Dezimalzahl zum Bruch'],'1.3':[8,'Vom Bruch zur Dezimalzahl'],'1.4':[9,'Erst in Zehntel umwandeln'],'1.5':[10,'Prozent'],'2.1':[14,'Zahlen ablesen'],'2.2':[15,'Zahlen eintragen'],'2.3':[16,'Größer oder kleiner?'],'2.4':[17,'Der Größe nach ordnen'],'2.5':[18,'Wie geht es weiter?'],'3.1':[22,'Auf Einer runden'],'3.2':[23,'Auf Zehntel runden'],'3.3':[24,'Geld runden'],'4.1':[28,'Addieren'],'4.2':[29,'Subtrahieren'],'4.3':[30,'Einkaufen'],'5.1':[34,'Mal 10'],'5.2':[35,'Wo fehlt das Komma?'],'5.3':[36,'Mal heißt: immer wieder plus'],'5.4':[37,'Malnehmen im Hunderterfeld'],'5.5':[38,'Einkaufen'],'6.1':[42,'Geteilt durch 10'],'6.2':[43,'Durch 2 teilen'],'6.3':[44,'Dezimalzahlen teilen'],'6.4':[45,'Geld teilen']},
    B:{'B1.1':[4,'Bild und Zahl'],'B1.2':[5,'Nullen anhängen'],'B1.3':[6,'Hundertstel und Prozent'],'B2.1':[10,'Vergleichen mit Nullen'],'B2.2':[11,'Auf Einer runden'],'B3.1':[15,'Addieren mit Auffüllen'],'B3.2':[16,'Subtrahieren mit Auffüllen'],'B4.1':[20,'Erst ohne Komma'],'B4.2':[21,'Schriftlich malnehmen'],'B4.3':[22,'Teilen über das Komma']},
    P:{'1.1':[6,'Stellenwerttafel'],'1.2':[6,'Von der Dezimalzahl zum Bruch'],'1.3':[7,'Vom Bruch zur Dezimalzahl'],'1.4':[7,'Erst erweitern, dann umwandeln'],'1.5':[8,'Prozent'],'2.1':[11,'Zahlen ablesen'],'2.2':[11,'Zahlen eintragen'],'2.3':[12,'Größer, kleiner oder gleich?'],'2.4':[12,'Der Größe nach ordnen'],'2.5':[13,'Wie geht es weiter?'],'3.1':[16,'Auf Einer runden'],'3.2':[16,'Auf Zehntel runden'],'3.3':[17,'Auf Hundertstel runden'],'4.1':[20,'Schriftlich addieren'],'4.2':[21,'Schriftlich subtrahieren'],'4.3':[22,'Am Kiosk'],'5.1':[26,'Mal 10, 100 und 1000'],'5.2':[26,'Wo fehlt das Komma?'],'5.3':[27,'Mal eine ganze Zahl'],'5.4':[28,'Dezimalzahl mal Dezimalzahl'],'5.5':[29,'Einkauf fürs Klassenfest'],'6.1':[33,'Geteilt durch 10, 100 und 1000'],'6.2':[34,'Ganze Zahlen teilen'],'6.3':[35,'Dezimalzahl durch ganze Zahl'],'6.4':[36,'Teilen im Alltag']},
    A:{'1.6':[2,'Zahlen zusammensetzen'],'1.7':[3,'Drei Schreibweisen'],'1.8':[3,'Zwei Plättchen'],'2.6':[5,'Eine Zahl dazwischen'],'2.7':[6,'50-Meter-Lauf'],'2.8':[6,'Zahlenkarten'],'3.4':[8,'Achtung, Neun!'],'3.5':[9,'Was passt im Alltag?'],'3.6':[9,'Rückwärts gedacht'],'4.4':[11,'Erst überschlagen'],'4.5':[12,'Rechenmauern'],'4.6':[12,'Verschwundene Ziffern'],'5.6':[14,'Punkt vor Strich'],'5.7':[15,'Komma verschwunden!'],'6.5':[16,'Bruch heißt teilen'],'6.6':[17,'Was ist günstiger?'],'6.7':[17,'Zahlenrätsel']}},
  bausteine:[
    {id:'verstehen',t:'Dezimalzahlen verstehen',wahl:'Dezimalzahlen',kurz:'Dezimal',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B1.3','P:1.2','P:1.3'],gruen:['A:1.6','A:1.7'],digital:['Das Hunderterfeld','1-hunderterfeld.html']},
    {id:'ordnen',t:'Vergleichen und ordnen',wahl:'Vergleichen',kurz:'Ordnen',kap:'2',rot:['S:2.1','S:2.3'],gelb:['B:B2.1','P:2.3','P:2.4'],gruen:['A:2.6','A:2.7'],digital:['Wer springt am weitesten?','4-weitsprung.html']},
    {id:'runden',t:'Runden',wahl:'Runden',kurz:'Runden',kap:'3',rot:['S:3.1','S:3.2'],gelb:['P:3.1','P:3.2'],gruen:['A:3.4','A:3.5'],digital:['Welche Zahl liegt näher?','5-runden.html']},
    {id:'plusminus',t:'Addieren und Subtrahieren',wahl:'Plus und minus',kurz:'Plus, minus',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B3.2','P:4.1','P:4.2'],gruen:['A:4.4','A:4.5'],digital:['Komma unter Komma','6-komma-unter-komma.html']},
    {id:'mal',t:'Multiplizieren',wahl:'Multiplizieren',kurz:'Mal',kap:'5',rot:['S:5.1','S:5.3'],gelb:['B:B4.1','P:5.1','P:5.4'],gruen:['A:5.6','A:5.7'],digital:['Dem Komma auf der Spur','8-dem-komma-auf-der-spur.html']},
    {id:'geteilt',t:'Dividieren',wahl:'Dividieren',kurz:'Geteilt',kap:'6',rot:['S:6.2','S:6.3'],gelb:['B:B4.3','P:6.2','P:6.3'],gruen:['A:6.5','A:6.6'],digital:['Gerecht teilen','9-gerecht-teilen.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 51',hinweis:'Punkte wie im Heft. Zum Runden gibt es nur eine Aufgabe. Schau dort selbst noch einmal hin.',pdf:'foerder-kompass/k6-dezimalzahlen-abschlusstest.pdf',
    bilder:['foerder-kompass/k6-dezimalzahlen-test-1.webp'],loesungSeite:'loesungen.html#k6-dezimalzahlen',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','verstehen',2],['2','verstehen',2],['3','ordnen',2],['4','ordnen',2],['5','runden',2],['6','plusminus',2],['7','plusminus',2],['8','mal',2],['9','mal',2],['10','geteilt',2],['11','verstehen',2],['12','geteilt',2]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[2,1,1,0,2,2,1,1,0,0,1,0]],['K2',0,[2,2,2,2,0,2,2,2,1,2,2,1]],['K3',0,[2,2,2,2,2,2,2,2,2,2,2,2]],['K4',0,[1,0,0,0,0,1,0,1,0,0,0,0]],['K5',0,[2,2,2,2,2,2,1,2,2,2,2,2]],['K6',0,[2,2,1,1,2,2,2,1,1,2,1,1]]]
};
