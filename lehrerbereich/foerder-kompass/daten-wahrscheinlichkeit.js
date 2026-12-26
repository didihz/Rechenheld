/* Förder-Kompass, Thema Daten und Wahrscheinlichkeit (Klasse 9). Aufbau wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['daten-wahrscheinlichkeit']={
  titel:'Daten und Wahrscheinlichkeit',
  generator:'https://didihz.github.io/Rechenheld/ru/k9-daten-wahrscheinlichkeit/aufgabengenerator.html',
  hefte:{S:'../ru/k9-daten-wahrscheinlichkeit/hefte/starterheft.pdf',B:'../ru/k9-daten-wahrscheinlichkeit/hefte/brueckenheft.pdf',A:'../ru/k9-daten-wahrscheinlichkeit/hefte/arbeitsheft.pdf'},
  /* Seite im Heft (= Seite im PDF) */
  seiten:{
    S:{'1.1':9,'1.2':10,'1.3':11,'2.1':15,'2.2':16,'2.3':17,'3.1':21,'3.2':22,'3.3':23,'3.4':24,'4.1':28,'4.2':29,'4.3':30},
    B:{'B1.1':4,'B1.2':5,'B2.1':9,'B2.2':10,'B3.1':13,'B3.2':14,'B4.1':18,'B4.2':19,'B4.3':20},
    A:{'1.1':5,'1.2':6,'1.3':6,'1.4':8,'1.5':9,'1.6':10,'2.1':13,'2.2':13,'2.3':14,'2.4':15,'2.5':16,'2.6':17,'3.1':20,'3.2':21,'3.3':21,'3.4':22,'3.5':23,'3.6':23,'4.1':26,'4.2':27,'4.3':28,'4.4':29,'4.5':30}},
  nummern:window.GENERATOR.aufgaben.map(a=>({id:a.heft+':'+a.nr,heft:a.heft,nr:a.nr,titel:a.titel,zusatz:!!a.zusatz,e:!!a.e})),
  bausteine:[
    {id:'prozent',t:'Bruch, Dezimalzahl, Prozent',wahl:'Bruch und Prozent',kurz:'Prozent',kap:'',rot:['B:B1.1','B:B1.2'],gelb:['B:B2.1','B:B2.2'],gruen:[]},
    {id:'diagramme',t:'Diagramme',wahl:'Diagramme',kurz:'Diagr.',kap:'1',rot:['S:1.1','S:1.2'],gelb:['A:1.2','A:1.3'],gruen:['A:1.4','A:1.5'],gruenE:['A:1.6']},
    {id:'haeufigkeit',t:'Häufigkeiten',wahl:'Häufigkeiten',kurz:'Häufigk.',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B3.2','A:2.2','A:2.3'],gruen:['A:2.4','A:2.5'],gruenE:['A:2.6']},
    {id:'kennwerte',t:'Mittelwert und Median',wahl:'Kennwerte',kurz:'Kennw.',kap:'3',rot:['S:3.1','S:3.2','S:3.3'],gelb:['B:B4.3','A:3.2','A:3.3'],gruen:['A:3.4']},
    {id:'kennwerte2',t:'Kennwerte: weiterdenken',wahl:'Kennwerte (E)',kurz:'Kennw. E',kap:'3',e:true,rot:['A:3.2','A:3.3'],gelb:['A:3.4','A:3.5'],gruen:['A:3.6']},
    {id:'chance',t:'Wahrscheinlichkeit',wahl:'Zufall',kurz:'Zufall',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B2.1','A:4.2','A:4.3'],gruen:['A:4.4'],gruenE:['A:4.5']}
  ],
  /* Abschlusstest aus dem Arbeitsheft: [Aufgabe, Baustein, Punkte]. loesungSeite: Lösungen liegen mit Passwort im Lehrerbereich */
  test:{name:'Abschlusstest',seite:'Arbeitsheft, Seite 32 bis 34',hinweis:'Aufgabe T6 bis T8 nur im E-Kurs.',pdf:'foerder-kompass/daten-wahrscheinlichkeit-abschlusstest.pdf',
    bilder:['foerder-kompass/daten-wahrscheinlichkeit-test-1.webp','foerder-kompass/daten-wahrscheinlichkeit-test-2.webp','foerder-kompass/daten-wahrscheinlichkeit-test-3.webp'],loesungSeite:'loesungen.html#k9-daten-wahrscheinlichkeit/3',
    aufgaben:[['T1','diagramme',4],['T2','haeufigkeit',8],['T3','kennwerte',6],['T4','chance',8],['T5','chance',4],['T6','kennwerte2',5],['T7','kennwerte2',2],['T8','chance',3]]},
  /* Erfundene Punkte zum Abschlusstest, null = nicht bearbeitet */
  beispiel:[['K1',0,[2,8,5,8,4,null,null,null]],['K2',0,[3,7,4,7,4,null,null,null]],['K3',1,[4,5,6,5,3,4,2,2]],['K4',0,[1,3,2,3,1,null,null,null]],['K5',1,[4,7,6,7,4,5,2,3]],['K6',0,[2,5,4,5,2,null,null,null]]]
};
