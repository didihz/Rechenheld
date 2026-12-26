/* Förder-Kompass, Thema Satz des Pythagoras (Klasse 9).
   Titel und Nummern kommen aus ru/aufgabengenerator/pythagoras.js, damit sie zu den Heften passen.
   Baustein: wahl = kurzer Name im Auswahlfeld, kurz = Tabellenkopf, kap = Kapitel im Arbeits- und Starterheft, rot/gelb/gruen = Nummern mit Heft davor
   (S Starterheft, B Brückenheft, A Arbeitsheft), gruenE = kommt im E-Kurs dazu, e = nur E-Kurs. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{}).pythagoras={
  titel:'Satz des Pythagoras',
  generator:'https://didihz.github.io/Rechenheld/ru/k9-pythagoras/aufgabengenerator.html',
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
  test:{name:'Abschlusstest Pythagoras',aufgaben:[['1','dreieck',4],['2','hypotenuse',4],['3','kathete',4],['4','alltag',7],['5','alltag',7],['6','alltag',5],['7','',3],['8','koerper',4],['9','saetze',4]]},
  beispiel:{name:'Beispiel',aufgaben:[['1','dreieck',4],['2','hypotenuse',8],['3','kathete',8],['4','alltag',8]],
    kinder:[['K1',0,[4,7,2,3]],['K2',0,[3,4,5,7]],['K3',1,[4,8,8,6]],['K4',0,[1,3,2,0]],['K5',1,[4,8,7,8]],['K6',0,[3,6,3.5,4]]]}
};
