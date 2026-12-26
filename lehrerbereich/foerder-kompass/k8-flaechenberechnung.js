/* Förder-Kompass, Thema Flächenberechnung (Klasse 8).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k8-flaechenberechnung']={
  titel:'Flächenberechnung',klasse:8,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k8-flaechenberechnung/hefte/starterheft.pdf',B:'../ru/k8-flaechenberechnung/hefte/brueckenheft.pdf',P:'../ru/k8-flaechenberechnung/hefte/pflichtheft.pdf',A:'../ru/k8-flaechenberechnung/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[7,'Kästchen zählen'],'1.2':[8,'Mit Zahlen statt Kästchen'],'1.3':[9,'Einmal außen herum'],'2.1':[13,'g und h zählen'],'2.2':[14,'g mal h'],'2.3':[15,'Einmal außen herum'],'3.1':[19,'Die Hälfte vom Rechteck'],'3.2':[20,'Erst mal nehmen, dann halbieren'],'3.3':[21,'Drei Seiten addieren'],'4.1':[25,'Addieren und halbieren'],'4.2':[26,'Dann mal die Höhe'],'4.3':[27,'Vier Seiten addieren'],'5.1':[31,'Zwei Teile zählen'],'5.2':[32,'Zwei Rechtecke'],'5.3':[33,'Haus mit Dach'],'6.1':[37,'Innen oder außen?'],'6.2':[38,'Rasensamen'],'6.3':[39,'Was kostet der Zaun?']},
    B:{'B1.1':[4,'m und cm'],'B1.2':[5,'g und kg'],'B2.1':[9,'Höhe einzeichnen'],'B2.2':[10,'Welche Zahl ist die Höhe?'],'B3.1':[14,'Einsetzen'],'B3.2':[15,'Das Trapez in drei Schritten'],'B4.1':[19,'Zwei Rechtecke'],'B4.2':[20,'Rechteck und Dreieck']},
    P:{'1.1':[5,'Umfang und Flächeninhalt'],'1.2':[6,'Kurz in der Tabelle'],'1.3':[6,'Umfang oder Fläche?'],'2.1':[10,'Parallelogramme berechnen'],'2.2':[11,'Eine Zahl zu viel'],'2.3':[12,'Kurz in der Tabelle'],'3.1':[15,'Dreiecke berechnen'],'3.2':[16,'Höhe selbst finden'],'3.3':[17,'Kurz in der Tabelle'],'4.1':[20,'Trapeze berechnen'],'4.2':[21,'Das Trapez steht anders'],'4.3':[22,'In drei Schritten'],'5.1':[25,'Zwei Rechtecke'],'5.2':[26,'Hauswände'],'5.3':[27,'Grundstücke'],'6.1':[31,'Rasensamen'],'6.2':[31,'Was kostet der Zaun?'],'6.3':[32,'Material berechnen']},
    A:{'1.4':[2,'Eine Seite fehlt'],'1.5':[2,'Vom Umfang zur Fläche'],'2.4':[4,'Höhe oder Grundseite gesucht'],'2.5':[5,'Welches ist am größten?'],'3.4':[6,'Höhe oder Grundseite gesucht'],'3.5':[7,'Die Höhe liegt außen'],'4.4':[10,'Trapeze im Alltag'],'4.5':[11,'Höhe gesucht'],'5.4':[13,'Mit Loch'],'5.5':[14,'Finde deinen Weg'],'6.4':[16,'Der Schulgarten'],'6.5':[17,'Welcher Eimer ist günstiger?']}},
  bausteine:[
    {id:'rechteck',t:'Rechteck und Quadrat',wahl:'Rechteck',kurz:'Rechteck',kap:'1',rot:['S:1.2','S:1.3'],gelb:['P:1.1','P:1.3'],gruen:['A:1.4','A:1.5'],digital:['Rechtecke','trainings-werkstatt.html#sk=fla.1.6&quiz']},
    {id:'parallelogramm',t:'Parallelogramm',wahl:'Parallelogramm',kurz:'Parallelo.',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B2.2','P:2.1','P:2.3'],gruen:['A:2.4','A:2.5'],digital:['Parallelogramm und Trapez','trainings-werkstatt.html#sk=pri.1.6&quiz']},
    {id:'dreieck',t:'Dreieck',wahl:'Dreieck',kurz:'Dreieck',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B2.1','P:3.1','P:3.3'],gruen:['A:3.4','A:3.5']},
    {id:'trapez',t:'Trapez',wahl:'Trapez',kurz:'Trapez',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B3.2','P:4.1','P:4.3'],gruen:['A:4.4','A:4.5'],digital:['Parallelogramm und Trapez','trainings-werkstatt.html#sk=pri.1.6&quiz']},
    {id:'zerlegen',t:'Zusammengesetzte Flächen',wahl:'Zerlegen',kurz:'Zerlegen',kap:'5',rot:['S:5.2','S:5.3'],gelb:['B:B4.2','P:5.1','P:5.2'],gruen:['A:5.4','A:5.5']},
    {id:'alltag',t:'Flächen im Alltag',wahl:'Alltag',kurz:'Alltag',kap:'6',rot:['S:6.2','S:6.3'],gelb:['B:B1.2','P:6.1','P:6.2'],gruen:['A:6.4','A:6.5']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 44 bis 45',hinweis:'Die Punkte stehen so im Heft. Aufgabe 1 (Figuren benennen) zählt nur zur Summe.',pdf:'foerder-kompass/k8-flaechenberechnung-abschlusstest.pdf',
    bilder:['foerder-kompass/k8-flaechenberechnung-test-1.webp','foerder-kompass/k8-flaechenberechnung-test-2.webp'],loesungSeite:'loesungen.html#k8-flaechenberechnung',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','',3],['2','rechteck',4],['3','parallelogramm',4],['4','dreieck',4],['5','trapez',4],['6','zerlegen',5],['7','alltag',6]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[3,4,3,2,1,2,3]],['K2',0,[2,2,1,1,0,1,1]],['K3',0,[3,4,4,4,4,5,5]],['K4',0,[3,3,1,1,1,0,2]],['K5',0,[3,4,4,3,4,3,6]],['K6',0,[2,4,2,3,2,2,2]]]
};
