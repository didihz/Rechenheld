/* Fragen für den Chat zum Video 2 „Geodreieck, Abstand, Vierecke“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, svg, linie, punkt, text, ziel, auswahl, einzeln, farbe } = VCB;
// Geodreieck auf der Geraden g: Mittellinie auf g (senkrecht) oder feine Linie auf g (parallel)
const geo = art => {
  const dreieck = `<path d="M-74 0L74 0L0 74Z" fill="#cfe3f5" fill-opacity=".85" stroke="${farbe.B}" stroke-width="2"/>` + linie(0, 0, 0, 74, farbe.B, 2) + [14, 28, 42].map(y => linie(-74 + y + 6, y, 74 - y - 6, y, '#8fb4d8', 1.2)).join('');
  const g = linie(20, 100, 280, 100) + text(290, 96, 'g');
  return svg(300, 160, art === 'senkrecht' ? `<g transform="translate(150,100) rotate(-90)">${dreieck}</g>` + g : `<g transform="translate(150,72)">${dreieck}</g>` + g, 'Geodreieck auf der Geraden g', 380);
};
const legen = () => {
  const s = einer(['senkrecht', 'parallel']);
  return wahl({ video: s === 'senkrecht' ? [12.7, 23.6] : [24.9, 37.1], q: `So liegt das Geodreieck auf g. Du zeichnest an der <b>langen Seite</b> entlang.<br><b>Was entsteht?</b>`, bild: geo(s), r: s === 'senkrecht' ? 'Eine Senkrechte zu g' : 'Eine Parallele zu g', fest: ['Eine Senkrechte zu g', 'Eine Parallele zu g'],
    falsch: [[s === 'senkrecht' ? 'Eine Parallele zu g' : 'Eine Senkrechte zu g', 'Fahre mit dem Finger an der langen Seite entlang.']], tipps: ['Such die <b>lange Seite</b>. Kreuzt sie die Gerade g?'],
    lob: s === 'senkrecht' ? 'Die Mittellinie liegt auf g.' : 'Eine feine Linie liegt auf g.', loesung: s === 'senkrecht' ? 'Die Mittellinie liegt auf g. Das gibt <b>eine Senkrechte</b>.' : 'Eine feine Linie liegt auf g. Das gibt <b>eine Parallele</b>.' });
};
const womit = () => {
  const s = einer(['Senkrechte', 'Parallele']), r = s === 'Senkrechte' ? 'Die Mittellinie' : 'Eine der feinen Linien';
  return wahl({ video: s === 'Senkrechte' ? [12.7, 23.6] : [24.9, 37.1], q: `Du willst eine <b>${s}</b> zu g zeichnen.<br><b>Was legst du genau auf g?</b>`, r, falsch: [[s === 'Senkrechte' ? 'Eine der feinen Linien' : 'Die Mittellinie', `Das brauchst du für eine ${s === 'Senkrechte' ? 'Parallele' : 'Senkrechte'}.`], ['Die lange Seite', 'An der langen Seite <b>zeichnest</b> du. Sie liegt noch nicht auf g.']],
    tipps: ['Nimm dein Geodreieck und probiere es aus.', 'So liegt es richtig:' + geo(s === 'Senkrechte' ? 'senkrecht' : 'parallel')], lob: 'Dann zeichnest du an der langen Seite entlang.', loesung: `<b>${r}</b>. So liegt es richtig:` + geo(s === 'Senkrechte' ? 'senkrecht' : 'parallel') });
};
const TIER = [['🐸', 'Der Frosch', 'Ufer'], ['🐢', 'Die Schildkröte', 'Ufer'], ['🐰', 'Der Hase', 'Zaun']];
// Wege von einem Punkt zu einer schrägen Linie; einer steht senkrecht
const wege = (neig, winkel, namen, tippen) => {
  const P = [150, 34], y = x => 150 + (x - 150) * neig, l = Math.atan(neig), h = (y(150) - 34) * Math.cos(l), F = [P[0] - h * Math.sin(l), P[1] + h * Math.cos(l)];
  let s = linie(10, y(10), 290, y(290), farbe.B, 4), t = '';
  winkel.forEach((w, i) => { const d = Math.tan(w * Math.PI / 180) * h, q = [F[0] + d * Math.cos(l), F[1] + d * Math.sin(l)], b = [q[0], q[1] + 20]; s += linie(...P, ...q, farbe.T, 2, 'stroke-dasharray="6 5"'); t += tippen ? ziel(w ? 'schräg' + i : 'gerade', 'Weg ' + 'ABC'[i], b[0] - 24, b[1] - 20, 48, 44, text(b[0], b[1] + 6, namen[i])) : text(b[0], b[1] + 5, namen[i]); });
  return [P, s + t];
};
const kuerzester = () => {
  const [ic, wer, wo] = einer(TIER), k = zuf(0, 2), w = [[0, 25, 46], [-38, 0, 32], [-46, -25, 0]][k], [P, s] = wege(einer([-.22, .2, .28]), w, ['A', 'B', 'C'], true);
  return tipp({ video: [41.1, 57.6], q: `${wer} will schnell zum ${wo}. <b>Welcher Weg ist am kürzesten?</b> Tippe den Buchstaben an.`, bild: svg(300, 215, s + text(P[0], P[1] - 4, ic, 'style="font-size:26px"'), 'Drei Wege', 400), r: 'gerade',
    nah: () => 'Dieser Weg läuft <b>schräg</b> auf die Linie zu.', tipps: [`Welcher Weg trifft im <b>rechten Winkel</b> auf die blaue Linie?`], lob: 'Er steht senkrecht auf der Linie. Seine Länge heißt <b>Abstand</b>.', loesung: `Weg <b>${'ABC'[k]}</b>. Er steht senkrecht auf der blauen Linie.` });
};
const abstand = () => {
  const a = zuf(3, 5), k = zuf(0, 2), w = [[0, 25, 46], [-38, 0, 32], [-46, -25, 0]][k], l = w.map(x => x ? a + (Math.abs(x) > 30 ? 2 : 1) : a), [P, s] = wege(einer([-.2, .2]), w, l.map(x => x + ' cm'));
  return zahl({ video: [49.8, 57.6], q: '<b>Wie groß ist der Abstand von P zur blauen Linie?</b>', bild: svg(300, 215, s + punkt(...P, farbe.R, 6) + text(P[0] + 16, P[1] - 4, 'P'), 'Punkt P mit drei Wegen', 400), r: a, nah: l.filter(x => x !== a).map(x => [x, 'Dieser Weg ist <b>schräg</b>. Es geht kürzer.']), tipps: ['Abstand heißt: der <b>kürzeste</b> Weg.', 'Such den Weg mit dem <b>rechten Winkel</b>.'], lob: 'Den Abstand misst du immer senkrecht.', loesung: `Der Abstand ist <b>${a} cm</b>. Dieser Weg steht senkrecht.` });
};
const V = { Quadrat: 'Vier gleich lange Seiten und vier rechte Winkel.', Rechteck: 'Vier rechte Winkel. Aber nicht alle Seiten sind gleich lang.', Raute: 'Vier gleich lange Seiten, aber keine rechten Winkel.', Parallelogramm: 'Gegenüberliegende Seiten sind parallel. Keine rechten Winkel, nicht alle Seiten gleich lang.', Trapez: 'Nur zwei Seiten sind parallel zueinander.', Drachen: 'Oben zwei kurze Seiten, unten zwei lange. Nichts ist parallel.' };
const wer = () => {
  const r = einer(Object.keys(V)), z = mische(Object.keys(V));
  return tipp({ video: [61.5, 88.4], q: `Rätsel: „${V[r]}“<br><b>Wer bin ich?</b> Tippe mich an.`, bild: auswahl(z), r, nah: w => `Das ist: <b>${w}</b>. Prüfe noch einmal jeden Satz im Rätsel.`, tipps: [r === 'Quadrat' || r === 'Rechteck' ? 'Nur <b>zwei</b> Vierecke haben vier rechte Winkel.' : 'Prüfe die <b>Seiten</b>: gleich lang? parallel?', 'Mit Namen:' + auswahl(z, true)], lob: `Das ist: <b>${r}</b>.`, loesung: `Es ist: <b>${r}</b>.` });
};
const name = () => {
  const r = einer(['Raute', 'Parallelogramm', 'Trapez', 'Drachen']), f = mische(Object.keys(V).filter(x => x !== r)).slice(0, 2);
  return wahl({ video: [61.5, 88.4], q: '<b>Wie heißt dieses Viereck?</b>', bild: einzeln(r), r, falsch: f.map(x => [x, 'So sieht das aus:' + einzeln(x)]), tipps: ['Sind Seiten <b>parallel</b>? Sind alle <b>gleich lang</b>?'], lob: V[r], loesung: `Das ist: <b>${r}</b>. ${V[r]}` });
};
const pruefen = () => wahl({ video: [69.5, 88.4], q: 'Eine Raute wird langsam gerade gebogen. Jetzt hat sie vier <b>rechte Winkel</b>.<br><b>Was ist sie geworden?</b>', bild: einzeln('Raute'), r: 'Ein Quadrat', falsch: [['Ein Trapez', 'Denk an die Seiten: Alle vier bleiben <b>gleich lang</b>.'], ['Ein Drachen', 'Denk an die <b>rechten Winkel</b>.']], tipps: ['Die vier Seiten bleiben <b>gleich lang</b>.', 'Vier gleich lange Seiten und vier rechte Winkel: Wer ist das?'], lob: 'Eine Raute mit rechten Winkeln ist ein Quadrat.', loesung: '<b>Ein Quadrat</b>:' + einzeln('Quadrat') });
VCB.chat('2-geodreieck-und-vierecke', {
  teile: [
    { t: 'Mit dem Geodreieck', video: [4.8, 37.1], weiter: ['3-senkrechte-zeichnen.html', 'Senkrechte zeichnen'], fragen: [legen, womit] },
    { t: 'Der Abstand', video: [38.5, 57.6], weiter: ['5-abstand-messen.html', 'Abstand messen'], fragen: [kuerzester, abstand] },
    { t: 'Vierecke', video: [59, 88.4], weiter: ['10-vierecke-erkennen.html', 'Vierecke erkennen'], fragen: [wer, name, pruefen] },
  ],
  lexikon: [
    [/mittellinie|geodreieck/, 'Die <b>Mittellinie</b> geht von der Spitze zur Mitte der langen Seite.' + geo('senkrecht')],
    [/senkrecht/, '<b>Senkrecht</b> heißt: im rechten Winkel.'], [/parallel(e|en)?\b/, '<b>Parallel</b> heißt: Der Abstand ist überall gleich.'], [/abstand/, 'Der <b>Abstand</b> ist der kürzeste Weg. Du misst ihn senkrecht.'],
    ...Object.keys(V).map(n => [new RegExp(n.toLowerCase().slice(0, 7)), `<b>${n}</b>: ${V[n]}` + einzeln(n)]),
  ],
});
})();
