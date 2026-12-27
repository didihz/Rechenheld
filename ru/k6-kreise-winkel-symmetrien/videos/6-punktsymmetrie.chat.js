/* Fragen für den Chat zum Video 6 „Punktsymmetrie“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, drehgitter, svg, text, farbe } = VCB;
const PUNKT = () => { let x, y; do { x = zuf(0, 7); y = zuf(0, 6); } while (x === 4 || y === 3 || Math.abs(x - 4) === Math.abs(y - 3) || x === 0 && y === 3); return x > 0 ? [x, y] : [1, y === 0 || y === 6 ? 2 : y]; };
const wegText = (dx, dy) => `${Math.abs(dx)} nach ${dx > 0 ? 'rechts' : 'links'}, ${Math.abs(dy)} nach ${dy > 0 ? 'unten' : 'oben'}`;
const karte = (z, dreh) => svg(150, 84, `<rect x="4" y="4" width="142" height="76" rx="12" fill="${farbe.HELL}" stroke="${farbe.G}" stroke-width="2"/><g${dreh ? ' transform="rotate(180 75 42)"' : ''}><text x="75" y="63" text-anchor="middle" font-size="58" font-family="Arial,Helvetica,sans-serif" style="fill:${farbe.G}">${z}</text></g>`, dreh ? `Karte ${z}, auf den Kopf gedreht` : 'Karte ' + z, 170);
const KARTEN = [['69', 1], ['96', 1], ['88', 1], ['808', 1], ['66', 0], ['99', 0], ['68', 0], ['86', 0], ['609', 1], ['606', 0]];
const kopf = () => {
  const [z, ok] = einer(KARTEN);
  return wahl({ video: [0, 29.9], q: 'Du drehst die Karte auf den Kopf.<br><b>Sieht sie genau gleich aus?</b>', bild: karte(z), r: ok ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ok ? 'Nein' : 'Ja', 'So sieht sie gedreht aus:' + karte(z, true)]], tipps: ['Aus einer 6 wird eine 9. Und die Ziffern tauschen den <b>Platz</b>.', 'Dreh dein Handy oder dein Blatt auf den Kopf.'], lob: (ok ? 'Sie ist <b>punktsymmetrisch</b>:' : 'So sieht sie gedreht aus:') + karte(z, true), loesung: `<b>${ok ? 'Ja' : 'Nein'}.</b> So sieht sie gedreht aus:` + karte(z, true) });
};
const wegZaehlen = () => {
  const [x, y] = PUNKT(), dx = 4 - x, dy = 3 - y, r = wegText(dx, dy);
  return wahl({ video: [29.9, 60.9], q: '<b>Wie kommst du von A nach Z?</b>', bild: drehgitter({ pkt: [[x, y, 'A']] }), r, falsch: [[wegText(-dx, dy), 'Schau: Liegt Z links oder rechts von A?'], [wegText(dx, -dy), 'Schau: Liegt Z über oder unter A?'], ...(Math.abs(dx) !== Math.abs(dy) ? [[`${Math.abs(dy)} nach ${dx > 0 ? 'rechts' : 'links'}, ${Math.abs(dx)} nach ${dy > 0 ? 'unten' : 'oben'}`, 'Die Richtungen stimmen. Zähle die Kästchen noch einmal.']] : [])], tipps: ['Starte bei <b>A</b>. Geh erst nach links oder rechts, dann nach oben oder unten.'], lob: 'Genau diesen Weg gehst du von Z aus noch einmal.', loesung: `<b>${r}</b>:` + drehgitter({ pkt: [[x, y, 'A']], weg: [x, y, 4, 3] }) });
};
const spiegeln = () => {
  const [x, y] = PUNKT(), X = 8 - x, Y = 6 - y, dx = 4 - x, dy = 3 - y;
  return tipp({ video: [29.9, 60.9], q: '<b>Spiegele A am Punkt Z.</b> Tippe auf die Stelle von A′.', bild: drehgitter({ pkt: [[x, y, 'A']], tippen: true }), r: `${X}|${Y}`, nah: w => { const [a, b] = w.split('|').map(Number); return a === X && b === y ? 'Das ist eine <b>Achsenspiegelung</b>. Du musst auch nach oben oder unten weitergehen.' : a === x && b === Y ? 'Du musst auch nach links oder rechts weitergehen.' : a === x && b === y ? 'Das ist A selbst.' : 'Geh den Weg von A nach Z. Dann von Z aus <b>denselben Weg noch einmal</b>.'; }, tipps: [`Von A nach Z: ${wegText(dx, dy)}.`, `Von Z aus noch einmal: ${wegText(dx, dy)}.`], lob: `Zweimal der gleiche Weg: ${wegText(dx, dy)}.`, loesung: `Von Z aus noch einmal ${wegText(dx, dy)}:` + drehgitter({ pkt: [[x, y, 'A'], [X, Y, 'A′', farbe.R]], weg: [4, 3, X, Y] }) });
};
const buchstabe = () => {
  const r = einer(['S', 'Z', 'N']), f = mische(['A', 'T', 'E', 'M', 'L', 'F', 'U']).slice(0, 2), alle = mische([r, ...f]);
  return tipp({ video: [60.9, 84.8], q: '<b>Welcher Buchstabe ist punktsymmetrisch?</b> Drehe im Kopf und tippe ihn an.', bild: VCB.abc(alle.map(b => [b, '<g transform="translate(8,12) scale(.76)">' + VCB.buchstabe(b) + '</g>'])).replace(/<text x="46" y="106"[^>]*>[ABC]<\/text>/g, ''), r, nah: () => 'Auf dem Kopf sieht er <b>anders</b> aus.', tipps: ['Schreibe die Buchstaben auf einen Zettel. Drehe ihn auf den Kopf.'], lob: `Das ${r} sieht nach einer halben Drehung gleich aus.`, loesung: `Es ist das <b>${r}</b>. Nach einer halben Drehung sieht es gleich aus.` });
};
const grad = () => zahl({ video: [60.9, 84.8], q: '„Auf den Kopf drehen“ ist eine <b>halbe Drehung</b>. 🔄<br><b>Wie viel Grad sind das?</b>', r: 180, nah: [[360, 'Das ist einmal <b>ganz</b> herum.'], [90, 'Das ist nur eine <b>viertel</b> Drehung.']], tipps: ['Ganz herum sind 360°. Und die Hälfte?'], lob: '360° : 2 = 180°.', loesung: 'Ganz herum sind 360°. Die Hälfte sind <b>180°</b>.' });
VCB.chat('6-punktsymmetrie', {
  teile: [
    { t: 'Auf den Kopf gedreht', video: [0, 29.9], weiter: ['11-auf-den-kopf.html', 'Auf den Kopf gestellt'], fragen: [kopf, buchstabe, grad] },
    { t: 'An einem Punkt spiegeln', video: [29.9, 84.8], weiter: ['12-punkt-spiegeln.html', 'Den Weg noch einmal gehen'], fragen: [wegZaehlen, spiegeln] },
  ],
  lexikon: [[/zentrum|\bz\b/, 'Z ist das <b>Symmetriezentrum</b>. Um diesen Punkt wird gedreht.'], [/bildpunkt|spiegel/, 'Geh den Weg von A nach Z. Geh ihn von Z aus <b>noch einmal</b>. Dort ist A′.'], [/drehung|180|grad/, 'Eine <b>halbe Drehung</b> sind 180°.'], [/symmetr/, '<b>Punktsymmetrisch</b> heißt: Auf den Kopf gedreht sieht die Figur genau gleich aus.']],
});
})();
