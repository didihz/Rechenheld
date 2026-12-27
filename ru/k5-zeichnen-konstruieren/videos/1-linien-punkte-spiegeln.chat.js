/* Fragen für den Chat zum Video 1 „Linien, Koordinaten, Spiegeln“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, svg, linie, punkt, text, ziel, koordinaten, spiegel, farbe } = VCB;
const LINIEN = { Strecke: 'zwei Endpunkte', Strahl: 'einen Anfang, aber kein Ende', Gerade: 'keinen Anfang und kein Ende' };
const linien = z => svg(300, 168, z.map((n, i) => {
  const y = 28 + i * 56, k = [6, -7, 4][i], a = n === 'Gerade' ? 40 : 70, b = n === 'Strecke' ? 230 : 298;
  return ziel(n, 'Linie ' + (i + 1), 0, y - 26, 300, 52, text(16, y + 5, i + 1) + linie(a, y + k, b, y - k) + (n === 'Gerade' ? '' : punkt(a, y + k, farbe.T)) + (n === 'Strecke' ? punkt(b, y - k, farbe.T) : ''));
}).join(''), 'Drei Linien', 400);
const welche = () => {
  const z = mische(Object.keys(LINIEN)), r = einer(z);
  return tipp({ video: [9.7, 40.7], q: `<b>Welche Linie ist ${r === 'Strahl' ? 'ein' : 'eine'} ${r}?</b> Tippe sie an.`, bild: linien(z), r, nah: w => `Diese Linie hat ${LINIEN[w]}. Das ist etwas anderes.`,
    tipps: ['Schau auf die <b>Enden</b>. Siehst du Punkte?', { Strecke: 'Eine Strecke kannst du <b>messen</b>.', Strahl: 'Denk an das Licht einer <b>Taschenlampe</b>.', Gerade: 'Sie geht in <b>beide</b> Richtungen immer weiter.' }[r]], lob: `Sie hat ${LINIEN[r]}.`, loesung: `Linie <b>${z.indexOf(r) + 1}</b>. Sie hat ${LINIEN[r]}.` });
};
const messen = () => {
  const [name, c] = [einer(['Lea', 'Can', 'Mia', 'Ben']), zuf(4, 9)];
  return wahl({ video: [9.7, 13.6], q: `${name} zeichnet eine Linie. Sie ist genau ${c} cm lang.<br><b>Was hat ${name} gezeichnet?</b>`, r: 'Eine Strecke', falsch: [['Eine Gerade', 'Eine Gerade hört nie auf. Kannst du sie <b>messen</b>?'], ['Einen Strahl', 'Ein Strahl hat kein Ende. Kannst du ihn <b>messen</b>?']], tipps: ['Welche Linie hat <b>zwei</b> Enden?'], lob: 'Nur eine Strecke kannst du messen.', loesung: '<b>Eine Strecke.</b> Nur sie hat zwei Endpunkte, also kannst du sie messen.' });
};
const xy = () => mische([1, 2, 3, 4, 5, 6]).slice(0, 2);
const setzen = () => {
  const [x, y] = xy();
  return tipp({ video: [45.2, 59.1], q: `<b>Wo liegt P (${x} | ${y})?</b> Tippe auf den Punkt.`, bild: koordinaten([], { tippen: true }), r: `${x}|${y}`,
    nah: w => { const [a, b] = w.split('|').map(Number); return a === y && b === x ? 'Du hast die Zahlen <b>vertauscht</b>. Erst rechts, dann hoch.' : a === x ? `Nach rechts stimmt. Geh jetzt <b>${y}</b> hoch.` : b === y ? `Die Höhe stimmt. Geh <b>${x}</b> nach rechts.` : `Starte bei 0. Geh zuerst <b>${x}</b> nach rechts.`; },
    tipps: ['Die <b>erste</b> Zahl sagt: nach rechts.', `Starte bei 0. ${x} nach rechts, dann ${y} hoch.`], lob: 'Erst rechts, dann hoch.', loesung: `Erst ${x} nach rechts, dann ${y} hoch:` + koordinaten([], { weg: [x, y] }) });
};
const ablesen = () => {
  const [x, y] = xy(), n = einer(['A', 'B', 'S']);
  return wahl({ video: [51.5, 77.2], q: `<b>Welche Adresse hat ${n}?</b>`, bild: koordinaten([[x, y, n]]), r: `(${x} | ${y})`, falsch: [[`(${y} | ${x})`, 'Vertauscht. Was kommt <b>zuerst</b>: rechts oder hoch?'], [`(${x} | ${y > 1 ? y - 1 : y + 1})`, 'Schau noch einmal genau auf die <b>Höhe</b>.']],
    tipps: ['Lies zuerst unten ab: Wie weit nach <b>rechts</b>?', 'Folge dem Weg:' + koordinaten([], { weg: [x, y] })], lob: `${x} nach rechts, ${y} hoch.`, loesung: `Es ist <b>(${x} | ${y})</b>:` + koordinaten([], { weg: [x, y] }) });
};
const achse = () => {
  const n = zuf(2, 6), x = Math.random() < .5;
  return wahl({ video: [45.2, 59.1], q: `Knobelfrage: Ein Punkt hat die Adresse (${x ? n + ' | 0' : '0 | ' + n}).<br><b>Wo liegt er?</b>`, r: x ? 'Auf der x-Achse' : 'Auf der y-Achse', falsch: [[x ? 'Auf der y-Achse' : 'Auf der x-Achse', 'Geh den Weg: Welche Zahl ist <b>null</b>?'], ['Mitten im Gitter', 'Eine Zahl ist <b>null</b>. In diese Richtung gehst du gar nicht.']],
    tipps: ['Eine Null heißt: In diese Richtung gehst du <b>nicht</b>.', 'Geh den Weg mit dem Finger.'], lob: x ? 'Null hoch heißt: unten auf der Achse bleiben.' : 'Null nach rechts heißt: gleich hochgehen.', loesung: (x ? '<b>Auf der x-Achse</b>:' : '<b>Auf der y-Achse</b>:') + koordinaten([], { weg: x ? [n, 0] : [0, n] }) });
};
const bildpunkt = () => {
  const d = zuf(1, 4), y = zuf(1, 4), n = einer(['A', 'B', 'C']), x = 4 - d;
  return tipp({ video: [86.1, 110.1], q: `Die rote Linie ist die Spiegelachse.<br><b>Wo liegt der Bildpunkt von ${n}?</b> Tippe darauf.`, bild: spiegel({ punkte: [[x, y, n]], tippen: true }), r: `${4 + d}|${y}`,
    nah: w => { const [a, b] = w.split('|').map(Number); return a < 4 ? 'Der Bildpunkt liegt auf der <b>anderen</b> Seite.' : b !== y ? 'Bleib auf der <b>gleichen Höhe</b>.' : a < 4 + d ? 'Noch zu <b>nah</b> an der Achse.' : 'Zu <b>weit</b> weg von der Achse.'; },
    tipps: [`Wie viele Kästchen ist ${n} von der Achse entfernt?`, `${d} Kästchen bis zur Achse. Und dann noch einmal ${d}.`], lob: `Beide sind ${d} Kästchen von der Achse entfernt.`, loesung: `${d} Kästchen bis zur Achse, ${d} Kästchen weiter:` + spiegel({ punkte: [[x, y, n], [4 + d, y, n + '′', farbe.R]], hilfe: [[x, 4 + d, y]] }) });
};
const stimmt = () => {
  const p = einer([[[1, 1], [3, 2], [2, 4]], [[0, 3], [3, 1], [3, 4]], [[1, 4], [2, 1], [3, 3]]]), ja = Math.random() < .5, q = p.map(([x, y]) => [ja ? 8 - x : x + 4, y]), richtig = p.map(([x, y]) => [8 - x, y]);
  return wahl({ video: [81.1, 121.4], q: '<b>Ist das ein richtiges Spiegelbild?</b>', bild: spiegel({ figuren: [[p, '#a5d6bd'], [q, '#a9c8ea']] }), r: ja ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ja ? 'Nein' : 'Ja', ja ? 'Falte in Gedanken an der roten Linie. Es passt.' : 'Das Dreieck wurde nur <b>verschoben</b>.']],
    tipps: ['<b>Falte</b> in Gedanken an der roten Linie. Liegt alles aufeinander?'], lob: ja ? 'Beim Falten passt alles aufeinander.' : 'Es ist nur verschoben. So wäre es richtig:' + spiegel({ figuren: [[p, '#a5d6bd'], [richtig, '#a9c8ea']] }), loesung: ja ? '<b>Ja.</b> Beim Falten passt alles aufeinander.' : '<b>Nein.</b> So wäre es richtig:' + spiegel({ figuren: [[p, '#a5d6bd'], [richtig, '#a9c8ea']] }) });
};
const abstand = () => {
  const d = zuf(3, 9);
  return zahl({ video: [97.5, 112.8], q: `Ohne Bild: Punkt B ist ${d} Kästchen von der Spiegelachse entfernt.<br><b>Wie viele Kästchen liegen zwischen B und seinem Bildpunkt?</b>`, r: 2 * d, nah: [[d, 'Das ist der Weg bis zur <b>Achse</b>. Und dann?']], tipps: ['Mach eine kleine <b>Skizze</b>.', `${d} Kästchen bis zur Achse. Auf der anderen Seite noch einmal ${d}.`], lob: `${d} + ${d} = <b>${2 * d}</b>.`, loesung: `${d} bis zur Achse und ${d} dahinter: <b>${2 * d}</b>.` });
};
VCB.chat('1-linien-punkte-spiegeln', {
  teile: [
    { t: 'Strecke, Strahl, Gerade', video: [6, 40.7], weiter: ['1-strecke-strahl-gerade.html', 'Strecke, Strahl, Gerade'], fragen: [welche, messen] },
    { t: 'Koordinatensystem', video: [42, 77.2], weiter: ['7-punkte-eintragen.html', 'Punkte eintragen'], fragen: [setzen, ablesen, achse] },
    { t: 'Spiegeln', video: [78.5, 121.4], weiter: ['8-figuren-spiegeln.html', 'Figuren spiegeln'], fragen: [bildpunkt, stimmt, abstand] },
  ],
  lexikon: [
    [/strecke/, 'Eine <b>Strecke</b> hat zwei Endpunkte. Du kannst sie messen.'], [/strahl/, 'Ein <b>Strahl</b> hat einen Anfang, aber kein Ende.'], [/gerade/, 'Eine <b>Gerade</b> hat keinen Anfang und kein Ende.'],
    [/spiegelachse|achse.*spiegel/, 'An der <b>Spiegelachse</b> könntest du das Bild falten.'], [/bildpunkt|spiegel/, 'Der <b>Bildpunkt</b> liegt auf der anderen Seite, gleich weit von der Achse.'],
    [/koordinat|adresse|achse/, 'Im <b>Koordinatensystem</b> hat jeder Punkt eine Adresse. Erst nach rechts (x), dann nach oben (y).'],
  ],
});
})();
