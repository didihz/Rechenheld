/* Förder-Kompass, Thema Zuordnungen (Klasse 7).
   aufgaben = je Heft: Nummer, Seite im Heft (= Seite im PDF), Titel. S Starterheft, B Brückenheft, P Pflichtheft, A Aufbauheft.
   digital = Browser-Aufgabe für den Code auf dem Zettel. Der Rest wie in pythagoras.js erklärt. */
(window.KOMPASS_THEMEN=window.KOMPASS_THEMEN||{})['k7-zuordnungen']={
  titel:'Zuordnungen',klasse:7,ohneKurs:true,
  digital:'https://didihz.github.io/Rechenheld/ru/k7-zuordnungen/',
  namen:{B:'Brückenheft',P:'Pflichtheft',A:'Aufbauheft'},
  hefte:{B:'../ru/k7-zuordnungen/hefte/brueckenheft.pdf',P:'../ru/k7-zuordnungen/hefte/pflichtheft.pdf',A:'../ru/k7-zuordnungen/hefte/aufbauheft.pdf'},
  aufgaben:{
    B:{'1.1':[5,'Punkte ablesen'],'1.2':[6,'Einen Graphen lesen'],'2.1':[10,'Tabellen mit Komma'],'2.2':[11,'Dreisatz mit Pfeilen'],'3.1':[15,'Tabelle mit Produkt'],'3.2':[16,'Dreisatz umgekehrt'],'4.1':[20,'Ankreuzen und begründen'],'4.2':[21,'Textaufgabe mit Überschrift']},
    P:{'1.1':[6,'Sonnenblume'],'1.2':[7,'Freibad'],'1.3':[8,'Leas Schulweg'],'2.1':[12,'Tabellen ergänzen'],'2.2':[13,'Dreisatz'],'2.3':[14,'Dreisatz üben'],'2.4':[15,'Einen Graphen zeichnen'],'3.1':[19,'Tabellen ergänzen'],'3.2':[20,'Dreisatz umgekehrt'],'3.3':[21,'Dreisatz umgekehrt üben'],'4.1':[24,'Ankreuzen'],'4.2':[25,'Entscheiden und rechnen']},
    A:{'1.1':[4,'Fahrradverleih'],'1.2':[4,'Badewanne'],'2.1':[9,'Tabellen prüfen'],'2.2':[10,'Einen Graphen lesen'],'2.3':[11,'Textaufgaben: Baue die Tabelle selbst'],'2.4':[11,'Rechnen über einen Zwischenwert'],'3.1':[16,'Was passiert?'],'3.2':[17,'Arbeit verteilen'],'3.3':[17,'Textaufgaben: Baue die Tabelle selbst'],'4.1':[21,'Ankreuzen und begründen'],'4.2':[22,'Rätsel: Finde das Lösungswort'],'4.3':[23,'Entscheiden und die Tabelle selbst bauen']}},
  bausteine:[
    {id:'tabelle',t:'Proportionale Tabellen',wahl:'Tabelle proportional',kurz:'Tabelle',kap:'2',rot:['B:2.1'],gelb:['P:2.1', 'P:2.4'],gruen:['A:2.1', 'A:2.2'],digital:['Proportional üben', '3-proportional-ueben.html']},
    {id:'dreisatz',t:'Dreisatz proportional',wahl:'Dreisatz',kurz:'Dreisatz',kap:'2',rot:['B:2.2'],gelb:['P:2.2', 'P:2.3'],gruen:['A:2.3', 'A:2.4'],digital:['Proportional üben', '3-proportional-ueben.html']},
    {id:'umgekehrt',t:'Umgekehrt proportional',wahl:'Umgekehrt',kurz:'Umgekehrt',kap:'3',rot:['B:3.1', 'B:3.2'],gelb:['P:3.1', 'P:3.2', 'P:3.3'],gruen:['A:3.2', 'A:3.3'],digital:['Zuordnungen üben', '2-zuordnungen-ueben.html']},
    {id:'erkennen',t:'Zuordnung erkennen und begründen',wahl:'Erkennen',kurz:'Erkennen',kap:'4',rot:['B:4.1', 'B:4.2'],gelb:['P:4.1', 'P:4.2'],gruen:['A:4.1', 'A:4.3'],digital:['Übungsarbeit Zuordnungen', '4-uebungsarbeit.html']}
  ],
  /* Abschlusstest aus dem Selbstlernheft: [Aufgabe, Baustein, Punkte] */
  test:{name:'Abschlusstest',seite:'Selbstlernheft, Seite 44 bis 45',hinweis:'Im Heft stehen keine Punkte. Vorschlag: 1 Punkt je Lücke oder Teilaufgabe, beim Dreisatz Rechnung und Antwort je 1 Punkt. Es gibt kein Starterheft: „von vorn“ beginnt im Brückenheft.',pdf:'foerder-kompass/k7-zuordnungen-abschlusstest.pdf',
    bilder:['foerder-kompass/k7-zuordnungen-test-1.webp', 'foerder-kompass/k7-zuordnungen-test-2.webp'],loesungSeite:'loesungen.html#k7-zuordnungen',loesungHinweis:'Wähle dort das Selbstlernheft.',
    aufgaben:[['T1', 'erkennen', 2], ['T2', 'tabelle', 3], ['T3', 'dreisatz', 2], ['T4', 'umgekehrt', 2], ['T5', 'umgekehrt', 4], ['T6', 'erkennen', 2]]},
  /* Erfundene Punkte zum Abschlusstest */
  beispiel:[['K1', 0, [2, 2, 1, 1, 2, 1]], ['K2', 0, [1, 1, 0, 0, 1, 0]], ['K3', 0, [2, 3, 2, 2, 4, 2]], ['K4', 0, [1, 0, 0, 0, 0, 0]], ['K5', 0, [2, 3, 2, 1, 3, 1]], ['K6', 0, [2, 2, 2, 0, 1, 1]]]
};
