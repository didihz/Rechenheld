/* Fragen für den Chat zum Video 1 „Kanten, Linien, Würfelnetz“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, quader, netz, falte, abc, linienpaar, svg, linie, farbe } = VCB;
const WAS = { 'Fläche': ['Flächen', 6, 'Über eine Fläche kannst du mit der Hand streichen.'], 'Kante': ['Kanten', 12, 'An einer Kante stoßen zwei Flächen zusammen.'], 'Ecke': ['Ecken', 8, 'In einer Ecke treffen sich Kanten.'] };
const teil = () => {
  const w = einer(Object.keys(WAS));
  return wahl({ video: [12.1, 39], q: '<b>Was ist hier rot?</b>', bild: quader(110, 66, 46, { farbig: w }), r: w, fest: ['Fläche', 'Kante', 'Ecke'],
    falsch: Object.keys(WAS).filter(x => x !== w).map(x => [x, WAS[x][2] + ' Passt das?']), tipps: ['Ist das Rote ein <b>Punkt</b>, eine <b>Linie</b> oder kannst du darüber <b>streichen</b>?'],
    lob: WAS[w][2], loesung: `Das ist eine <b>${w}</b>. ${WAS[w][2]}` });
};
const anzahl = w => () => {
  const k = einer(['Quader', 'Würfel']), [m, n] = WAS[w], maß = k === 'Quader' ? [110, 66, 46] : [76, 76, 46];
  const nah = { 'Kante': [[9, 'Neun siehst du sofort. Hinten sind noch welche <b>versteckt</b> (gestrichelt).'], [8, 'Das ist die Anzahl der Ecken.'], [6, 'Das ist die Anzahl der Flächen.'], [4, 'Das ist nur eine Richtung. Es gibt <b>drei</b>.']],
    'Ecke': [[7, 'Eine Ecke ist hinten <b>versteckt</b>.'], [4, 'Das ist nur eine Seite. Und gegenüber?'], [12, 'Das ist die Anzahl der Kanten.'], [6, 'Das ist die Anzahl der Flächen.']] }[w];
  return zahl({ video: w === 'Kante' ? [19.3, 33.4] : [33.7, 44.4], q: `<b>Wie viele ${m} hat der ${k}?</b>`, bild: quader(...maß), r: n, nah,
    tipps: w === 'Kante' ? ['Zähle nach Richtung: in die Länge, in die Höhe, in die Tiefe.', 'Jede Farbe ist eine Richtung:' + quader(...maß, { alle: 'Kanten' })] : ['Zähle erst vorne, dann hinten.', 'Zähle mit:' + quader(...maß, { alle: 'Ecken' })],
    lob: w === 'Kante' ? 'Drei Richtungen mit je 4 Kanten.' : 'Vorne 4 und hinten 4.', loesung: `Es sind <b>${n} ${m}</b>:` + quader(...maß, { alle: m }) });
};
const unterschied = () => wahl({ video: [39.5, 44.4], q: '<b>Was ist beim Würfel anders als bei einer Schachtel?</b>', bild: quader(76, 76, 46), r: 'Alle Flächen sind gleich große Quadrate',
  falsch: [['Er hat weniger Kanten', 'Zähle nach. Beide haben gleich viele.'], ['Er hat mehr Ecken', 'Zähle nach. Beide haben gleich viele.']], tipps: ['Zähle nicht nur. Schau auf die <b>Form</b> der Flächen.'],
  lob: 'Flächen, Kanten und Ecken sind gleich viele.', loesung: '<b>Alle Flächen sind gleich große Quadrate.</b> Die Anzahlen sind gleich.' });
const paare = () => {
  const s = einer(['senkrecht', 'parallel']), d = einer([18, 32, 57, 70]), z = mische([['senkrecht', linienpaar(90, d)], ['parallel', linienpaar(0, d + 25)], ['schief', linienpaar(einer([48, 55, 125]), d)]]);
  return tipp({ video: [49.1, 65.6], q: `<b>Welche Linien sind ${s}${s === 'senkrecht' ? ' zueinander' : ''}?</b> Tippe ein Bild an.`, bild: abc(z), r: s,
    nah: [['schief', 'Diese Linien kreuzen sich, aber <b>schief</b>.'], ['parallel', 'Diese Linien treffen sich nie. Das ist etwas anderes.'], ['senkrecht', 'Diese Linien treffen sich im rechten Winkel. Das ist etwas anderes.']],
    tipps: [s === 'parallel' ? 'Denk an <b>Schienen</b>.' : 'Halte in Gedanken die Ecke von einem Blatt Papier an.', 'Dreh dein Tablet oder den Kopf ein wenig.'],
    lob: s === 'parallel' ? 'Der Abstand ist überall gleich.' : 'Sie bilden einen rechten Winkel, auch wenn sie gedreht sind.', loesung: `Bild <b>${'ABC'[z.findIndex(x => x[0] === s)]}</b>. ${s === 'parallel' ? 'Der Abstand ist überall gleich.' : 'Dort ist ein rechter Winkel.'}` });
};
const schienen = () => {
  const p = Math.random() < .4, k = p ? 0 : einer([-1, 1]) * 13, bild = lang => {
    const y = (x, v) => v + (v < 50 ? 1 : -1) * Math.abs(k) * (k < 0 ? 300 - x : x) / 150, a = lang ? 10 : 90, b = lang ? 290 : 210;
    return svg(300, 100, linie(a, y(a, 24), b, y(b, 24)) + linie(a, y(a, 76), b, y(b, 76)), 'Zwei Linien', 380); };
  return wahl({ video: [61.7, 78.7], q: '<b>Sind diese Linien parallel?</b>', bild: bild(), r: p ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'],
    falsch: [[p ? 'Nein' : 'Ja', p ? 'Der Abstand ist links und rechts gleich.' : 'Schau, was passiert, wenn sie länger werden:' + bild(true)]], tipps: ['Vergleiche den Abstand <b>links</b> und <b>rechts</b>.'],
    lob: p ? 'Der Abstand ist überall gleich.' : 'Der Abstand wird kleiner. Länger gezeichnet treffen sie sich.', loesung: p ? '<b>Ja</b>, sie sind parallel.' : '<b>Nein</b>, sie sind nicht parallel.' });
};
const uhr = () => {
  const r = einer([3, 9]), f = einer([[1, 6], [2, 6], [5, 12], [4, 12]]);
  return wahl({ video: [49.1, 60.2], q: 'Stell dir eine Uhr vor. 🕐<br><b>Wann stehen die Zeiger senkrecht zueinander?</b>', r: `Um ${r} Uhr`, falsch: f.map(h => [`Um ${h} Uhr`, `Zeichne ${h} Uhr auf. Passt die Ecke von einem Blatt hinein?`]),
    tipps: ['Der große Zeiger zeigt nach <b>oben</b>. Wohin muss der kleine zeigen?'], lob: `Um ${r} Uhr bilden sie einen rechten Winkel.`, loesung: `Um <b>${r} Uhr</b>. Dann bilden sie einen rechten Winkel.` });
};
// Alle Netze mit einer Viererreihe, dazu zwei Treppen
const reihe = (o, u) => [[0, 1], [1, 1], [2, 1], [3, 1], [o, 0], [u, 2]];
const NETZE = [reihe(0, 0), reihe(0, 1), reihe(0, 2), reihe(1, 1), reihe(1, 2), reihe(0, 3), [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
const KEINE = [[[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 0]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 0]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [3, 0]]];
const gegenueber = () => {
  const zahlen = mische([1, 2, 3, 4, 5, 6]), n = einer(NETZE.slice(0, 6)), s = falte(n), k = zuf(0, 5), p = s.findIndex((x, i) => i !== k && x >> 1 === s[k] >> 1);
  const f = n.map((c, i) => [...c, zahlen[i], i === k ? farbe.O : null]);
  return tipp({ video: [93.3, 109.7], q: `Falte in Gedanken. <b>Welche Fläche liegt der ${zahlen[k]} gegenüber?</b> Tippe sie an.`, bild: netz(f, { tippen: true }), r: zahlen[p],
    nah: w => { const i = zahlen.indexOf(+w), d = Math.abs(n[i][0] - n[k][0]) + Math.abs(n[i][1] - n[k][1]); return d === 1 ? 'Diese Fläche ist direkt daneben. Beim Falten bleibt sie <b>Nachbar</b>.' : 'Diese beiden stoßen beim Falten aneinander.'; },
    tipps: [k < 4 ? 'Du überspringst in der Reihe immer <b>ein</b> Quadrat.' : 'Die vier in der Reihe laufen rundherum. Was bleibt für oben und unten?', 'Schneide das Netz aus Karopapier aus und falte es.'],
    lob: `${zahlen[k]} und ${zahlen[p]} liegen sich gegenüber.`, loesung: `Es ist die <b>${zahlen[p]}</b>.` });
};
const wirdWuerfel = () => {
  const ja = Math.random() < .5, n = einer(ja ? NETZE : KEINE), s = falte(n), dop = s.findIndex((x, i) => s.indexOf(x) !== i), par = s.indexOf(s[dop]);
  return wahl({ video: [111.3, 124.8], q: '<b>Wird das ein Würfel?</b>', bild: netz(n.map(c => [...c, ''])), r: ja ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'],
    falsch: [[ja ? 'Nein' : 'Ja', ja ? 'Beim Falten passt jede Fläche.' : 'Falte in Gedanken noch einmal.']], tipps: ['Sechs Quadrate allein reichen nicht. Liegen beim Falten zwei <b>aufeinander</b>?'],
    lob: ja ? 'Jedes Quadrat findet seinen Platz.' : 'Die gelben Flächen liegen aufeinander:' + netz(n.map((c, i) => [...c, '', i === dop || i === par ? farbe.O : null])),
    loesung: ja ? '<b>Ja.</b> Jedes Quadrat findet seinen Platz.' : '<b>Nein.</b> Die gelben Flächen liegen aufeinander, eine Seite bleibt offen:' + netz(n.map((c, i) => [...c, '', i === dop || i === par ? farbe.O : null])) });
};
VCB.chat('1-koerper-linien-netze', {
  teile: [
    { t: 'Flächen, Kanten, Ecken', video: [5.3, 44.4], weiter: ['3-zaehl-am-koerper.html', 'Zähl am Körper'], fragen: [teil, anzahl('Kante'), anzahl('Ecke'), unterschied] },
    { t: 'Senkrecht und parallel', video: [45.7, 78.7], weiter: ['5-senkrecht-parallel.html', 'Senkrecht und parallel'], fragen: [paare, schienen, uhr] },
    { t: 'Würfelnetz', video: [80, 124.8], weiter: ['8-was-liegt-gegenueber.html', 'Was liegt gegenüber?'], fragen: [gegenueber, wirdWuerfel, gegenueber] },
  ],
  lexikon: [
    [/senkrecht|rechter winkel/, '<b>Senkrecht</b> heißt: Die Linien bilden einen rechten Winkel. Wie die Ecke von einem Blatt.'],
    [/parallel/, '<b>Parallel</b> heißt: Der Abstand ist überall gleich. Wie bei Schienen.'],
    [/netz/, 'Ein <b>Netz</b> ist ein aufgeklappter Körper.'],
    [/kante/, 'An einer <b>Kante</b> stoßen zwei Flächen zusammen.'], [/ecke/, 'In einer <b>Ecke</b> treffen sich Kanten.'], [/flaeche/, 'Über eine <b>Fläche</b> kannst du mit der Hand streichen.'],
    [/quader|wuerfel/, 'Ein <b>Quader</b> sieht aus wie eine Schachtel. Beim <b>Würfel</b> sind alle Flächen gleich große Quadrate.'],
  ],
});
})();
