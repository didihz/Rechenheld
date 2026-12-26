/* Förder-Kompass, Thema Kreis und Zylinder (Klasse 9). Aufbau wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['kreis-zylinder']={
  titel:'Kreis und Zylinder',
  generator:'https://didihz.github.io/Rechenheld/ru/k9-kreis-zylinder/aufgabengenerator.html',
  hefte:{S:'../ru/k9-kreis-zylinder/hefte/starterheft.pdf',B:'../ru/k9-kreis-zylinder/hefte/brueckenheft.pdf',A:'../ru/k9-kreis-zylinder/hefte/arbeitsheft.pdf'},
  /* Seite im Heft (= Seite im PDF) */
  seiten:{
    S:{'1.1':8,'1.2':9,'1.3':10,'1.4':11,'2.1':15,'2.2':16,'2.3':17,'2.4':18,'3.1':22,'3.2':23,'3.3':24,'5.1':28,'5.2':29,'5.3':30,'5.4':31,'6.1':35,'6.2':36,'6.3':37,'6.4':38},
    B:{'B1.1':4,'B1.2':5,'B2.1':9,'B2.2':10,'B2.3':11,'B3.1':15,'B3.2':16,'B3.3':17,'B4.1':21,'B4.2':22,'B4.3':23},
    A:{'1.1':6,'1.2':7,'1.3':7,'1.4':8,'1.5':9,'1.6':9,'2.1':12,'2.2':13,'2.3':13,'2.4':14,'2.5':15,'2.6':15,'3.1':18,'3.2':19,'3.3':19,'3.4':20,'3.5':21,'3.6':21,'4.1':24,'4.2':25,'4.3':25,'4.4':26,'4.5':27,'4.6':27,'5.1':30,'5.2':31,'5.3':31,'5.4':32,'5.5':33,'5.6':33,'6.1':36,'6.2':36,'6.3':37,'6.4':38,'6.5':39,'6.6':40,'6.7':40}},
  nummern:window.GENERATOR.aufgaben.map(a=>({id:a.heft+':'+a.nr,heft:a.heft,nr:a.nr,titel:a.titel,zusatz:!!a.zusatz,e:!!a.e})),
  bausteine:[
    {id:'runden',t:'Mit π rechnen und runden',wahl:'π und Runden',kurz:'π',kap:'',rot:['B:B1.1','B:B1.2'],gelb:['B:B2.1','B:B2.2'],gruen:[]},
    {id:'umfang',t:'Umfang vom Kreis',wahl:'Umfang',kurz:'Umfang',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B2.3','A:1.3','A:1.4'],gruen:['A:1.5'],gruenE:['A:1.6']},
    {id:'flaeche',t:'Fläche vom Kreis',wahl:'Kreisfläche',kurz:'Fläche',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B2.2','A:2.2','A:2.4'],gruen:['A:2.5'],gruenE:['A:2.6']},
    {id:'rueck',t:'Rückwärts rechnen',wahl:'Rückwärts',kurz:'Rückw.',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B3.3','A:3.1','A:3.2'],gruen:['A:3.5'],gruenE:['A:3.6']},
    {id:'teile',t:'Kreisteile und Kreisring',wahl:'Kreisteile (E)',kurz:'Teile',kap:'4',e:true,rot:['A:4.1'],gelb:['A:4.2','A:4.3'],gruen:['A:4.5','A:4.6']},
    {id:'oberflaeche',t:'Oberfläche vom Zylinder',wahl:'Oberfläche',kurz:'Oberfl.',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B4.2','A:5.2','A:5.3'],gruen:['A:5.5'],gruenE:['A:5.6']},
    {id:'volumen',t:'Volumen vom Zylinder',wahl:'Volumen',kurz:'Volumen',kap:'6',rot:['S:6.1','S:6.2'],gelb:['B:B4.1','A:6.2','A:6.4'],gruen:['A:6.6'],gruenE:['A:6.7']}
  ],
  /* Abschlusstest aus dem Arbeitsheft: [Aufgabe, Baustein, Punkte]. loesungSeite: Lösungen liegen mit Passwort im Lehrerbereich */
  test:{name:'Abschlusstest',seite:'Arbeitsheft, Seite 42 und 43',hinweis:'Aufgabe 5 und 6 nur im E-Kurs. Zwei Aufgaben sind in der Tabelle geteilt: 2u ist der Umfang, 2A die Fläche. 7O ist die Oberfläche mit G und M, 7V das Volumen.',pdf:'foerder-kompass/kreis-zylinder-abschlusstest.pdf',
    bilder:['foerder-kompass/kreis-zylinder-test-1.webp','foerder-kompass/kreis-zylinder-test-2.webp'],loesungSeite:'loesungen.html#k9-kreis-zylinder/3',
    aufgaben:[['1','umfang',3],['2u','umfang',2],['2A','flaeche',2],['3','rueck',4],['4','rueck',3],['5','teile',4],['6','teile',3],['7O','oberflaeche',6],['7V','volumen',2],['8','volumen',4],['9','volumen',4]]},
  /* Erfundene Punkte zum Abschlusstest, null = nicht bearbeitet */
  beispiel:[['K1',0,[1,1,2,4,3,null,null,6,2,4,4]],['K2',0,[2,1,2,3,2,null,null,5,1,3,3]],['K3',1,[3,2,1,4,3,4,3,4,2,4,4]],['K4',0,[1,0,1,1,1,null,null,2,1,1,1]],['K5',1,[3,2,2,4,3,4,3,5,2,4,4]],['K6',0,[1,1,1,3,2,null,null,4,1,3,3]]]
};
