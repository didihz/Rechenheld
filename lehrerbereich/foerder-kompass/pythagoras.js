/* Förder-Kompass, Thema Satz des Pythagoras (Klasse 9).
   Titel und Nummern kommen aus ru/aufgabengenerator/pythagoras.js, damit sie zu den Heften passen.
   Baustein: wahl = kurzer Name im Auswahlfeld, kurz = Tabellenkopf, kap = Kapitel im Arbeits- und Starterheft, rot/gelb/gruen = Nummern mit Heft davor
   (S Starterheft, B Brückenheft, A Arbeitsheft), gruenE = kommt im E-Kurs dazu, e = nur E-Kurs. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{}).pythagoras={
  titel:'Satz des Pythagoras',
  generator:'https://didihz.github.io/Rechenheld/ru/k9-pythagoras/aufgabengenerator.html',
  hefte:{S:'../ru/k9-pythagoras/hefte/starterheft.pdf',B:'../ru/k9-pythagoras/hefte/brueckenheft.pdf',A:'../ru/k9-pythagoras/hefte/arbeitsheft.pdf'},
  /* Seite im Heft (= Seite im PDF) */
  seiten:{
    S:{'1.1':8,'1.2':9,'1.3':10,'2.1':14,'2.2':15,'2.3':16,'3.1':20,'3.3':21,'3.4':22,'4.1':26,'4.3':27,'4.4':28,'5.1':32,'5.2':33,'5.3':34},
    B:{'B1.1':3,'B1.2':4,'B2.1':8,'B2.2':9,'B3.1':13,'B3.2':14,'B4.1':18,'B4.2':19,'B4.3':20},
    A:{'1.1':6,'1.2':7,'1.3':8,'1.4':9,'1.5':10,'2.1':14,'2.2':14,'2.3':15,'2.4':16,'2.5':16,'3.1':19,'3.2':19,'3.3':20,'3.4':21,'3.5':22,'3.6':22,'4.1':25,'4.2':26,'4.3':26,'4.4':27,'4.5':28,'4.6':28,'5.1':31,'5.2':32,'5.3':33,'5.4':34,'5.5':35,'5.6':35,'6.1':38,'6.2':39,'6.3':40,'6.4':41,'6.5':41,'7.1':44,'7.2':45,'7.3':46,'7.4':47,'7.5':48}},
  nummern:window.GENERATOR.aufgaben.map(a=>({id:a.heft+':'+a.nr,heft:a.heft,nr:a.nr,titel:a.titel,zusatz:!!a.zusatz,e:!!a.e})),
  bausteine:[
    {id:'dreieck',t:'Dreieck beschriften',wahl:'Dreieck',kurz:'Dreieck',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B4.1','A:1.2','A:1.4'],gruen:['A:1.5']},
    {id:'rechnen',t:'Quadrat, Wurzel, Runden',wahl:'Wurzel, Runden',kurz:'Wurzel',kap:'',rot:['B:B1.1','B:B1.2'],gelb:['B:B2.1','B:B2.2'],gruen:[]},
    {id:'satz',t:'Satz und Formel',wahl:'Formel',kurz:'Formel',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B3.1','A:2.2','A:2.3'],gruen:['A:2.4','A:2.5']},
    {id:'hypotenuse',t:'Hypotenuse berechnen',wahl:'Hypotenuse',kurz:'Hypot.',kap:'3',rot:['S:3.1','S:3.3'],gelb:['B:B3.2','A:3.2','A:3.3'],gruen:['A:3.5'],gruenE:['A:3.6']},
    {id:'kathete',t:'Kathete berechnen',wahl:'Kathete',kurz:'Kathete',kap:'4',rot:['S:4.1','S:4.3'],gelb:['B:B4.2','A:4.2','A:4.3'],gruen:['A:4.5'],gruenE:['A:4.6']},
    {id:'alltag',t:'Pythagoras im Alltag',wahl:'Alltag',kurz:'Alltag',kap:'5',rot:['S:5.1','S:5.2'],gelb:['B:B4.3','A:5.2','A:5.3'],gruen:['A:5.5'],gruenE:['A:5.6']},
    {id:'koerper',t:'Figuren und Körper',wahl:'Körper (E)',kurz:'Körper',kap:'6',e:true,rot:['A:6.1'],gelb:['A:6.2','A:6.3'],gruen:['A:6.4','A:6.5']},
    {id:'saetze',t:'Kathetensatz und Höhensatz',wahl:'Höhensatz (E)',kurz:'Sätze',kap:'7',e:true,rot:['A:7.1','A:7.2'],gelb:['A:7.3','A:7.4'],gruen:['A:7.5']}
  ],
  /* Abschlusstest aus dem Arbeitsheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest Pythagoras',seite:'Arbeitsheft, Seite 50 bis 52',hinweis:'Aufgabe 8 und 9 nur im E-Kurs.',pdf:'foerder-kompass/pythagoras-abschlusstest.pdf',
    bilder:['foerder-kompass/pythagoras-test-1.webp','foerder-kompass/pythagoras-test-2.webp','foerder-kompass/pythagoras-test-3.webp'],loesung:'foerder-kompass/pythagoras-test-loesung.json',
    aufgaben:[['1','dreieck',4],['2','hypotenuse',4],['3','kathete',4],['4','alltag',7],['5','alltag',7],['6','alltag',5],['7','',3],['8','koerper',4],['9','saetze',4]]},
  /* Erfundene Punkte zum Abschlusstest, null = nicht bearbeitet */
  beispiel:[['K1',0,[4,4,1,3,2,1,3,null,null]],['K2',0,[3,2,3,6,6,5,2,null,null]],['K3',1,[4,4,4,5,5,3,3,4,1]],['K4',0,[1,1,1,0,0,1,1,null,null]],['K5',1,[4,4,4,7,6,5,3,4,4]],['K6',0,[3,3,1.5,4,3,3,2,null,null]]]
};
