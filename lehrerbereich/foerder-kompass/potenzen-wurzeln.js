/* Förder-Kompass, Thema Potenzen und Wurzeln (Klasse 9). Aufbau wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['potenzen-wurzeln']={
  titel:'Potenzen und Wurzeln',
  generator:'https://didihz.github.io/Rechenheld/ru/k9-potenzen-wurzeln/aufgabengenerator.html',
  hefte:{S:'../ru/k9-potenzen-wurzeln/hefte/starterheft.pdf',B:'../ru/k9-potenzen-wurzeln/hefte/brueckenheft.pdf',A:'../ru/k9-potenzen-wurzeln/hefte/arbeitsheft.pdf'},
  /* Seite im Heft (= Seite im PDF) */
  seiten:{
    S:{'1.1':9,'1.2':10,'1.3':11,'1.4':12,'2.1':16,'2.2':17,'2.3':18,'2.4':19,'3.1':23,'3.2':24,'3.3':25,'3.4':26,'4.1':30,'4.2':31,'4.3':32,'4.4':33},
    B:{'B1.1':3,'B1.2':4,'B1.3':5,'B2.1':9,'B2.2':10,'B3.1':14,'B3.2':15,'B3.3':16,'B4.1':20,'B4.2':21,'B4.3':22},
    A:{'1.1':6,'1.2':6,'1.3':7,'1.4':8,'1.5':9,'1.6':9,'2.1':12,'2.2':13,'2.3':13,'2.4':14,'2.5':15,'2.6':15,'3.1':18,'3.2':18,'3.3':19,'3.4':20,'3.5':21,'3.6':21,'4.1':24,'4.2':25,'4.3':25,'4.4':26,'4.5':27,'4.6':27,'5.1':30,'5.2':30,'5.3':31,'5.4':31,'5.5':32,'5.6':32,'6.1':35,'6.2':35,'6.3':36,'6.4':36,'6.5':37,'6.6':37,'7.1':40,'7.2':41,'7.3':42,'7.4':43}},
  nummern:window.GENERATOR.aufgaben.map(a=>({id:a.heft+':'+a.nr,heft:a.heft,nr:a.nr,titel:a.titel,zusatz:!!a.zusatz,e:!!a.e})),
  bausteine:[
    {id:'taste',t:'Taschenrechner und Runden',wahl:'Taschenrechner',kurz:'Taste',kap:'',rot:['B:B1.1','B:B1.2'],gelb:['B:B3.1','B:B3.2'],gruen:[]},
    {id:'potenzen',t:'Potenzen',wahl:'Potenzen',kurz:'Potenz',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B1.3','A:1.2','A:1.3'],gruen:['A:1.5'],gruenE:['A:1.6']},
    {id:'zehner',t:'Zehnerpotenzen',wahl:'Zehnerpotenzen',kurz:'Zehner',kap:'2',rot:['S:2.2','S:2.3'],gelb:['B:B2.2','A:2.2','A:2.3'],gruen:['A:2.5'],gruenE:['A:2.6']},
    {id:'quadrat',t:'Quadratwurzeln',wahl:'Quadratwurzeln',kurz:'√',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B3.2','A:3.3','A:3.4'],gruen:['A:3.5'],gruenE:['A:3.6']},
    {id:'kubik',t:'Kubikwurzeln',wahl:'Kubikwurzeln',kurz:'³√',kap:'4',rot:['S:4.1','S:4.2'],gelb:['B:B4.2','A:4.3','A:4.4'],gruen:['A:4.5'],gruenE:['A:4.6']},
    {id:'gesetze',t:'Potenzgesetze',wahl:'Potenzgesetze (E)',kurz:'Gesetze',kap:'5',e:true,rot:['A:5.1','A:5.2'],gelb:['A:5.3','A:5.4'],gruen:['A:5.5','A:5.6']},
    {id:'rechnen',t:'Rechnen mit Wurzeln',wahl:'Wurzeln rechnen (E)',kurz:'Rechnen',kap:'6',e:true,rot:['A:6.1','A:6.2'],gelb:['A:6.3','A:6.4'],gruen:['A:6.5','A:6.6']},
    {id:'reell',t:'Reelle Zahlen',wahl:'Reelle Zahlen (E)',kurz:'Reell',kap:'7',e:true,rot:['A:7.1'],gelb:['A:7.2','A:7.3'],gruen:['A:7.4']}
  ],
  /* Abschlusstest aus dem Arbeitsheft: [Aufgabe, Baustein, Punkte]. loesungSeite: Lösungen liegen mit Passwort im Lehrerbereich */
  test:{name:'Abschlusstest',seite:'Arbeitsheft, Seite 45 und 46',hinweis:'Aufgabe 9 bis 12 nur im E-Kurs. Aufgabe 5 ist in der Tabelle geteilt: 5ab sind Quadratwurzeln, 5cd Kubikwurzeln.',pdf:'foerder-kompass/potenzen-wurzeln-abschlusstest.pdf',
    bilder:['foerder-kompass/potenzen-wurzeln-test-1.webp','foerder-kompass/potenzen-wurzeln-test-2.webp'],loesungSeite:'loesungen.html#k9-potenzen-wurzeln/3',
    aufgaben:[['1','potenzen',4],['2','potenzen',3],['3','zehner',4],['4','zehner',4],['5ab','quadrat',2],['5cd','kubik',2],['6','quadrat',3],['7','quadrat',4],['8','kubik',4],['9','gesetze',3],['10','zehner',2],['11','rechnen',4],['12','reell',2]]},
  /* Erfundene Punkte zum Abschlusstest, null = nicht bearbeitet */
  beispiel:[['K1',0,[2,1,4,4,2,1,3,4,2,null,null,null,null]],['K2',0,[3,2,4,4,1,1,2,3,3,null,null,null,null]],['K3',1,[4,3,3,3,2,2,3,4,4,2,1,4,2]],['K4',0,[1,1,1,1,1,0,1,1,1,null,null,null,null]],['K5',1,[4,3,4,4,2,2,3,4,4,3,2,4,2]],['K6',0,[2,1,2,2,1,1,2,3,2,null,null,null,null]]]
};
