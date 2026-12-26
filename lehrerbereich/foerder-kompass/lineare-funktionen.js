/* Förder-Kompass, Thema Lineare Funktionen (Klasse 9). Aufbau wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['lineare-funktionen']={
  titel:'Lineare Funktionen',
  generator:'https://didihz.github.io/Rechenheld/ru/k9-lineare-funktionen/aufgabengenerator.html',
  hefte:{S:'../ru/k9-lineare-funktionen/hefte/starterheft.pdf',B:'../ru/k9-lineare-funktionen/hefte/brueckenheft.pdf',A:'../ru/k9-lineare-funktionen/hefte/arbeitsheft.pdf'},
  /* Seite im Heft (= Seite im PDF) */
  seiten:{
    S:{'1.1':8,'1.2':9,'1.3':10,'2.1':14,'2.2':15,'2.3':16,'3.1':20,'3.2':21,'3.3':22,'4.1':26,'4.2':27,'4.3':28,'5.1':32,'5.2':33,'5.3':34,'6.1':38,'6.2':39,'6.3':40},
    B:{'B1.1':4,'B1.2':5,'B2.1':9,'B2.2':10,'B3.1':14,'B3.2':15,'B3.3':16,'B4.1':20,'B4.2':21,'B4.3':22},
    A:{'1.1':6,'1.2':7,'1.3':8,'1.4':9,'2.1':12,'2.2':13,'2.3':14,'2.4':15,'3.1':18,'3.2':19,'3.3':20,'3.4':21,'4.1':24,'4.2':25,'4.3':26,'4.4':27,'4.5':28,'5.1':31,'5.2':32,'5.3':32,'5.4':33,'5.5':34,'6.1':37,'6.2':38,'6.3':39,'6.4':40}},
  nummern:window.GENERATOR.aufgaben.map(a=>({id:a.heft+':'+a.nr,heft:a.heft,nr:a.nr,titel:a.titel,zusatz:!!a.zusatz,e:!!a.e})),
  bausteine:[
    {id:'minus',t:'Minuszahlen und Punkte',wahl:'Minuszahlen',kurz:'Minus',kap:'',rot:['B:B1.1','B:B1.2'],gelb:['B:B2.1','B:B2.2'],gruen:[]},
    {id:'lesen',t:'Graphen lesen',wahl:'Graphen lesen',kurz:'Lesen',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B2.1','A:1.2','A:1.3'],gruen:['A:1.4']},
    {id:'tabelle',t:'Wertetabelle und Graph',wahl:'Wertetabelle',kurz:'Tabelle',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B3.3','A:2.1','A:2.2'],gruen:['A:2.4']},
    {id:'steigung',t:'Steigung erkennen',wahl:'Steigung',kurz:'Steig.',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B4.2','A:3.1','A:3.2'],gruen:['A:3.4']},
    {id:'geraden',t:'Geraden zeichnen',wahl:'Geraden',kurz:'Geraden',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B4.3','A:4.2','A:4.3'],gruen:['A:4.5']},
    {id:'punkte',t:'Punkte prüfen und berechnen',wahl:'Punktprobe',kurz:'Punkte',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B3.2','A:5.1','A:5.2'],gruen:['A:5.4']},
    {id:'alltag',t:'Gleichungen aus dem Alltag',wahl:'Alltag',kurz:'Alltag',kap:'6',rot:['S:6.1','S:6.2'],gelb:['A:6.1','A:6.2'],gruen:['A:6.3'],gruenE:['A:6.4']},
    {id:'schnitt',t:'Schnittpunkt finden',wahl:'Schnittpunkt (E)',kurz:'Schnitt',kap:'5',e:true,rot:['A:4.2','A:5.5'],gelb:['A:5.4','A:5.5'],gruen:['A:6.4']}
  ],
  /* Abschlusstest aus dem Arbeitsheft: [Aufgabe, Baustein, Punkte]. loesungSeite: Lösungen liegen mit Passwort im Lehrerbereich */
  test:{name:'Abschlusstest',seite:'Arbeitsheft, Seite 43 bis 46',hinweis:'Aufgabe 8 nur im E-Kurs.',pdf:'foerder-kompass/lineare-funktionen-abschlusstest.pdf',
    bilder:['foerder-kompass/lineare-funktionen-test-1.webp','foerder-kompass/lineare-funktionen-test-2.webp','foerder-kompass/lineare-funktionen-test-3.webp','foerder-kompass/lineare-funktionen-test-4.webp'],loesungSeite:'loesungen.html#k9-lineare-funktionen/3',
    aufgaben:[['1','lesen',4],['2','tabelle',7],['3','steigung',3],['4','geraden',4],['5','punkte',4],['6','punkte',2],['7','alltag',4],['8','schnitt',3]]},
  /* Erfundene Punkte zum Abschlusstest, null = nicht bearbeitet */
  beispiel:[['K1',0,[2,7,3,2,4,2,4,null]],['K2',0,[3,6,2,3,4,2,3,null]],['K3',1,[4,5,3,4,3,1,4,3]],['K4',0,[1,2,1,1,1,1,1,null]],['K5',1,[4,6,3,4,4,2,4,3]],['K6',0,[2,4,2,2,2,1,3,null]]]
};
