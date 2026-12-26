/* Förder-Kompass, Thema Ähnlichkeit (Klasse 9). Aufbau wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['aehnlichkeit']={
  titel:'Ähnlichkeit',
  generator:'https://didihz.github.io/Rechenheld/ru/k9-aehnlichkeit/aufgabengenerator.html',
  hefte:{S:'../ru/k9-aehnlichkeit/hefte/starterheft.pdf',B:'../ru/k9-aehnlichkeit/hefte/brueckenheft.pdf',A:'../ru/k9-aehnlichkeit/hefte/arbeitsheft.pdf'},
  /* Seite im Heft (= Seite im PDF) */
  seiten:{
    S:{'1.1':9,'1.2':10,'1.3':11,'1.5':12,'2.1':16,'2.2':17,'2.3':18,'2.4':19,'3.1':23,'3.2':24,'3.3':25,'3.4':26},
    B:{'B1.1':4,'B1.2':5,'B1.3':6,'B2.1':10,'B2.2':11,'B3.1':14,'B3.2':15,'B4.1':19,'B4.2':20,'B4.3':21},
    A:{'1.1':5,'1.2':5,'1.3':6,'1.4':7,'1.5':8,'1.6':9,'2.1':12,'2.2':12,'2.3':13,'2.4':14,'2.5':15,'3.1':18,'3.2':19,'3.3':20,'3.4':21,'3.5':22,'4.1':25,'4.2':25,'4.3':26,'4.4':26,'4.5':27,'5.1':30,'5.2':31,'5.3':32,'5.4':33,'5.5':34,'6.1':37,'6.2':38,'6.3':39,'6.4':40,'6.5':42}},
  nummern:window.GENERATOR.aufgaben.map(a=>({id:a.heft+':'+a.nr,heft:a.heft,nr:a.nr,titel:a.titel,zusatz:!!a.zusatz,e:!!a.e})),
  bausteine:[
    {id:'laengen',t:'Längen umrechnen, Komma',wahl:'Umrechnen',kurz:'Längen',kap:'',rot:['B:B1.1','B:B1.2'],gelb:['B:B2.1','B:B2.2'],gruen:[]},
    {id:'massstab',t:'Maßstab',wahl:'Maßstab',kurz:'Maßstab',kap:'1',rot:['S:1.1','S:1.2'],gelb:['B:B1.3','A:1.3','A:1.4'],gruen:['A:1.6']},
    {id:'strecken',t:'Vergrößern und verkleinern',wahl:'Streckfaktor',kurz:'Faktor k',kap:'2',rot:['S:2.1','S:2.2'],gelb:['B:B3.1','A:2.2','A:2.3'],gruen:['A:2.4'],gruenE:['A:2.5']},
    {id:'figuren',t:'Ähnliche Figuren',wahl:'Ähnliche Figuren',kurz:'Ähnlich',kap:'3',rot:['S:3.1','S:3.2'],gelb:['B:B4.3','A:3.2','A:3.3'],gruen:['A:3.4'],gruenE:['A:3.5']},
    {id:'zentrum',t:'Zentrische Streckung',wahl:'Streckung (E)',kurz:'Streck.',kap:'4',e:true,rot:['A:4.1'],gelb:['A:4.2','A:4.3'],gruen:['A:4.5']},
    {id:'strahl1',t:'Erster Strahlensatz',wahl:'1. Strahlensatz (E)',kurz:'Strahl 1',kap:'5',e:true,rot:['A:5.1'],gelb:['A:5.2','A:5.3'],gruen:['A:5.5']},
    {id:'strahl2',t:'Zweiter Strahlensatz',wahl:'2. Strahlensatz (E)',kurz:'Strahl 2',kap:'6',e:true,rot:['A:6.1'],gelb:['A:6.2','A:6.3'],gruen:['A:6.5']}
  ],
  /* Abschlusstest aus dem Arbeitsheft: [Aufgabe, Baustein, Punkte]. loesungSeite: Lösungen liegen mit Passwort im Lehrerbereich */
  test:{name:'Abschlusstest',seite:'Arbeitsheft, Seite 45 bis 48',hinweis:'Aufgabe T8 bis T10 nur im E-Kurs. T9 ist in der Tabelle in a und b geteilt.',pdf:'foerder-kompass/aehnlichkeit-abschlusstest.pdf',
    bilder:['foerder-kompass/aehnlichkeit-test-1.webp','foerder-kompass/aehnlichkeit-test-2.webp','foerder-kompass/aehnlichkeit-test-3.webp','foerder-kompass/aehnlichkeit-test-4.webp'],loesungSeite:'loesungen.html#k9-aehnlichkeit/3',
    aufgaben:[['T1','massstab',3],['T2','strecken',2],['T3','strecken',2],['T4','figuren',2],['T5','figuren',2],['T6','massstab',2],['T7','strecken',2],['T8','zentrum',3],['T9a','strahl1',2],['T9b','strahl2',2],['T10','strahl2',2]]},
  /* Erfundene Punkte zum Abschlusstest, null = nicht bearbeitet */
  beispiel:[['K1',0,[1,2,2,2,2,1,2,null,null,null,null]],['K2',0,[2,2,2,1,1,1,2,null,null,null,null]],['K3',1,[3,1,1,2,2,2,1,3,1,2,2]],['K4',0,[1,1,1,1,1,0,1,null,null,null,null]],['K5',1,[3,2,2,2,2,2,2,3,2,2,2]],['K6',0,[1,1,1,1,1,1,1,null,null,null,null]]]
};
