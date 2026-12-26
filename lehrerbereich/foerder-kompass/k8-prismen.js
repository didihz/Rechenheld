/* Förder-Kompass, Thema Prismen (Klasse 8).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k8-prismen']={
  titel:'Prismen',klasse:8,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/',
  namen:{S:'Starterheft',B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{S:'../ru/k8-prismen/hefte/starterheft.pdf',B:'../ru/k8-prismen/hefte/brueckenheft.pdf',P:'../ru/k8-prismen/hefte/pflichtheft.pdf',A:'../ru/k8-prismen/hefte/aufbauheft.pdf'},
  aufgaben:{
    S:{'1.1':[7,'Prisma oder nicht?'],'1.2':[8,'Ecken und Flächen zählen'],'1.3':[9,'Welche Form hat die Grundfläche?'],'2.1':[13,'Welcher Körper entsteht?'],'2.2':[14,'Flächen zählen'],'2.3':[15,'Netze fertig zeichnen'],'3.1':[19,'Quader fertig zeichnen'],'3.2':[20,'Mit dem Lineal messen'],'3.3':[21,'Dreiecksprisma fertig zeichnen'],'4.1':[25,'Rechtecke auszählen'],'4.2':[26,'Das ganze Netz'],'4.3':[27,'Kurz in der Tabelle'],'5.1':[31,'Eine Schicht'],'5.2':[32,'Viele Schichten'],'5.3':[33,'Das halbe Volumen'],'6.1':[37,'Außen oder innen?'],'6.2':[38,'Wasser und Sand'],'6.3':[39,'Papier und Farbe']},
    B:{'B1.1':[4,'Fläche und Umfang'],'B1.2':[5,'Umfang vom Dreieck'],'B2.1':[9,'Das halbe Rechteck'],'B2.2':[10,'Kurz in der Tabelle'],'B3.1':[14,'Vom Umfang zum Mantel'],'B3.2':[15,'Kurz in der Tabelle'],'B4.1':[19,'Welche Einheit passt?'],'B4.2':[20,'Schicht mal Höhe']},
    P:{'1.1':[5,'Prisma oder nicht?'],'1.2':[6,'Ecken, Kanten, Flächen'],'1.3':[7,'Grundfläche und Körperhöhe'],'2.1':[11,'Welcher Körper entsteht?'],'2.2':[12,'Wie lang ist der Mantel?'],'2.3':[13,'Netze zeichnen'],'3.1':[17,'Quader zeichnen'],'3.2':[18,'Maße ablesen'],'3.3':[19,'Dreiecksprisma zeichnen'],'4.1':[23,'Oberfläche vom Quader'],'4.2':[24,'Kurz in der Tabelle'],'4.3':[25,'Oberfläche vom Dreiecksprisma'],'5.1':[29,'Volumen vom Quader'],'5.2':[30,'Kurz in der Tabelle'],'5.3':[31,'Volumen vom Dreiecksprisma'],'6.1':[35,'O oder V?'],'6.2':[36,'Was passt hinein?'],'6.3':[37,'Was kommt außen herum?']},
    A:{'1.4':[2,'Entdecke die Regel'],'1.5':[3,'Stimmt das?'],'2.4':[4,'Kann man das falten?'],'2.5':[5,'Ein Netz ganz allein'],'3.4':[8,'Andere Grundflächen'],'3.5':[9,'Finde den Fehler'],'4.4':[11,'Ohne Deckel'],'4.5':[12,'Doppelt so lang'],'5.4':[13,'Rückwärts zur Höhe'],'5.5':[14,'Wo ist mehr Wasser?'],'6.4':[15,'Neu: Liter'],'6.5':[16,'Wie groß ist das Haus?']}},
  bausteine:[
    {id:'erkennen',t:'Prismen erkennen',wahl:'Erkennen',kurz:'Erkennen',kap:'1',rot:['S:1.1','S:1.2'],gelb:['P:1.1','P:1.2','P:1.3'],gruen:['A:1.4','A:1.5']},
    {id:'netze',t:'Netze',wahl:'Netze',kurz:'Netze',kap:'2',rot:['S:2.1','S:2.3'],gelb:['P:2.1','P:2.2','P:2.3'],gruen:['A:2.4','A:2.5']},
    {id:'schraegbild',t:'Schrägbilder',wahl:'Schrägbild',kurz:'Schrägb.',kap:'3',rot:['S:3.1','S:3.3'],gelb:['P:3.1','P:3.2','P:3.3'],gruen:['A:3.4','A:3.5']},
    {id:'oberflaeche',t:'Oberfläche',wahl:'Oberfläche',kurz:'Oberfl.',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B3.1','P:4.1','P:4.3'],gruen:['A:4.4','A:4.5'],digital:['Oberfläche und Volumen','trainings-werkstatt.html#sk=pri.2.6&quiz']},
    {id:'volumen',t:'Volumen',wahl:'Volumen',kurz:'Volumen',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B4.2','P:5.1','P:5.3'],gruen:['A:5.4','A:5.5'],digital:['Oberfläche und Volumen','trainings-werkstatt.html#sk=pri.2.6&quiz']},
    {id:'alltag',t:'Prismen im Alltag',wahl:'Alltag',kurz:'Alltag',kap:'6',rot:['S:6.1','S:6.2'],gelb:['P:6.1','P:6.2','P:6.3'],gruen:['A:6.4','A:6.5']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 47 bis 48',hinweis:'Die Punkte stehen so im Heft. Aufgabe 5 und 6 sind geteilt: O = Oberfläche, V = Volumen. Die Aufteilung ist ein Vorschlag. Zu den Netzen (Kapitel 2) gibt es keine Aufgabe.',pdf:'foerder-kompass/k8-prismen-abschlusstest.pdf',
    bilder:['foerder-kompass/k8-prismen-test-1.webp','foerder-kompass/k8-prismen-test-2.webp'],loesungSeite:'loesungen.html#k8-prismen',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['1','erkennen',3],['2','erkennen',3],['3','schraegbild',3],['4','oberflaeche',2],['5O','oberflaeche',2],['5V','volumen',2],['6O','oberflaeche',3],['6V','volumen',2],['7','alltag',2]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1',0,[3,2,2,1,1,2,1,1,1]],['K2',0,[1,1,1,0,0,1,0,0,0]],['K3',0,[3,3,3,2,2,2,3,2,2]],['K4',0,[2,1,0,1,1,0,0,0,1]],['K5',0,[3,3,2,2,2,2,2,2,1]],['K6',0,[2,3,3,1,0,2,1,1,0]]]
};
