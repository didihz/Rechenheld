/* Fragen für den Chat zum Video 3 „Netze und Schrägbilder“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, abc, netz, falte, quader, svg, linie, text, farbe } = VCB;
const JA = [[[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]]];
const NEIN = [[[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2]]];
const geht = f => new Set(falte(f)).size === 6;
const klein = f => { const e = 21, w = Math.max(...f.map(q => q[0])) + 1, h = Math.max(...f.map(q => q[1])) + 1, x = 46 - w * e / 2, y = 46 - h * e / 2; return f.map(([a, b]) => `<rect x="${x + a * e}" y="${y + b * e}" width="${e}" height="${e}" fill="${farbe.H}" stroke="${farbe.T}" stroke-width="2"/>`).join(''); };
const welches = () => {
  const n = mische([[0, einer(JA)], ...mische(NEIN).slice(0, 2).map((f, i) => [i + 1, f])]);
  return tipp({ video: [0, 37.2], q: '<b>Welches Netz wird ein Würfel?</b> Falte im Kopf und tippe es an.', bild: abc(n.map(([w, f]) => [w, klein(f)])), r: 0, nah: () => 'Hier liegen zwei Flächen <b>übereinander</b>. Eine Seite bleibt offen.', tipps: ['Stell dir vor: Ein Quadrat ist der Boden. Klappe die anderen hoch.', 'Zeichne es ab, schneide es aus und falte!'], lob: 'Alle 6 Flächen haben ihren Platz.', loesung: 'Nur bei diesem Netz liegt nichts doppelt.' });
};
const gegen = () => {
  const f = einer(JA), s = falte(f), i = zuf(0, 5), g = s[i] ^ 1, r = 'ABCDEF'[s.indexOf(g)], L = [...'ABCDEF'];
  return tipp({ video: [16.9, 37.2], q: `Falte das Netz zum Würfel.<br><b>Welche Fläche liegt gegenüber von ${L[i]}?</b> Tippe sie an.`, bild: netz(f.map((q, k) => [q[0], q[1], L[k], k === i ? farbe.O : undefined]), { tippen: true }), r, nah: w => `${w} ist im Würfel ein <b>Nachbar</b> von ${L[i]}.`, tipps: [`Stell ${L[i]} als <b>Boden</b> hin. Was ist dann der Deckel?`, 'In einer geraden Reihe liegt die Gegenseite immer <b>zwei</b> Felder weiter.'], lob: `${L[i]} und ${r} liegen sich gegenüber.`, loesung: `Es ist <b>${r}</b>.` });
};
const zaehlen = () => {
  const [w, r, falsch, t] = einer([['Ecken', 8, [[12, 'So viele <b>Kanten</b> sind es.'], [6, 'So viele <b>Flächen</b> sind es.'], [7, 'Eine Ecke ist <b>versteckt</b>.']], 'Vorne 4 und hinten 4.'], ['Kanten', 12, [[8, 'So viele <b>Ecken</b> sind es.'], [6, 'So viele <b>Flächen</b> sind es.'], [9, 'Drei Kanten sind <b>versteckt</b>.']], 'Vorne 4, hinten 4 und 4 dazwischen.'], ['Flächen', 6, [[8, 'So viele <b>Ecken</b> sind es.'], [12, 'So viele <b>Kanten</b> sind es.'], [3, 'So viele siehst du. Die anderen sind <b>versteckt</b>.']], 'Vorne und hinten, oben und unten, links und rechts.']]);
  return zahl({ video: [37.2, 48.3], q: `<b>Wie viele ${w} hat ein Quader?</b> 📦`, bild: quader(120, 70, 50), r, nah: falsch, tipps: ['Nimm eine Schachtel in die Hand und zähle.', 'Denk auch an die gestrichelten Linien. Sie liegen <b>hinten</b>.'], lob: t, loesung: `Es sind <b>${r}</b>: ${t}` });
};
const halb = () => {
  const a = zuf(5, 8), h = zuf(2, 4), t = einer([2, 4, 6, 8]);
  return zahl({ video: [48.3, 74.6], q: `Du zeichnest ein Schrägbild: ${a} cm lang, ${h} cm hoch, <b>${t} cm tief</b>.<br><b>Wie lang zeichnest du die schrägen Linien?</b> (in cm)`, r: t / 2, nah: [[t, 'Nach hinten sieht es kürzer aus. Zeichne nur die <b>Hälfte</b>.'], [2 * t, 'Kürzer, nicht länger!'], [a, 'Das ist die Länge vorne.'], [h, 'Das ist die Höhe vorne.']].filter(x => x[0] !== t / 2), tipps: ['Welche der drei Zahlen geht nach <b>hinten</b>?', 'Schräge Linien zeichnest du nur <b>halb</b> so lang.'], lob: `${t} cm : 2 = ${t / 2} cm.`, loesung: `Halb so lang: ${t} cm : 2 = <b>${t / 2} cm</b>.` });
};
const schritt = () => {
  const S = ['Die Vorderseite', 'Die schrägen Linien', 'Die Rückseite'], k = zuf(0, 1);
  return wahl({ video: [48.3, 74.6], q: k ? 'Die Vorderseite ist fertig.<br><b>Was zeichnest du als Nächstes?</b>' : '<b>Womit beginnst du ein Schrägbild?</b>', r: S[k], falsch: S.filter((_, i) => i !== k).map(s => [s, k ? (s === S[0] ? 'Die ist schon fertig.' : 'Woher weißt du, wo die hinteren Ecken liegen? Es fehlt etwas <b>davor</b>.') : 'Beginne mit dem, was genau so aussieht wie in echt.']), tipps: ['Welche Fläche siehst du ganz gerade vor dir?'], lob: k ? 'Halb so lang und schräg nach hinten.' : 'Sie hat die echten Maße.', loesung: `<b>${S[k]}.</b>` });
};
const versteckt = () => wahl({ video: [60, 86.1], q: '<b>Warum sind manche Linien gestrichelt?</b>', bild: quader(120, 70, 50), r: 'Diese Kanten sind verdeckt', falsch: [['Diese Kanten sind kürzer', 'Zähle die Kästchen: Sie sind gleich lang wie ihre Partner.'], ['Hier faltest du', 'Falten kannst du ein <b>Netz</b>. Das hier ist ein Schrägbild.']], tipps: ['Stell dir einen Karton vor. Kannst du alle Kanten sehen?'], lob: 'Beim Quader sind es 3 Kanten.', loesung: '<b>Diese Kanten sind verdeckt.</b> Beim Quader sind es 3.' });
VCB.chat('3-netze-schraegbilder', {
  teile: [
    { t: 'Netze falten', video: [0, 48.3], weiter: ['6-netze-falten.html', 'Wird das ein Würfel?'], fragen: [welches, gegen, zaehlen] },
    { t: 'Ein Schrägbild zeichnen', video: [48.3, 86.1], weiter: ['7-schraegbild.html', 'Ein Quader in 3D'], fragen: [schritt, halb, versteckt] },
  ],
  lexikon: [[/netz/, 'Ein <b>Netz</b> ist der aufgeklappte Körper. Beim Falten darf keine Fläche doppelt liegen.'], [/schraegbild/, 'Beim <b>Schrägbild</b> zeichnest du die schrägen Linien nur halb so lang.'], [/kante/, '<b>Kanten</b> sind die Linien am Körper. Ein Quader hat 12.'], [/ecke/, '<b>Ecken</b> sind die Spitzen. Ein Quader hat 8.'], [/flaeche/, 'Ein Quader hat 6 <b>Flächen</b>.'], [/gestrichelt|verdeckt/, 'Gestrichelte Linien sind <b>verdeckt</b>. Du siehst sie von vorne nicht.']],
});
})();
