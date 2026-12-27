/* Fragen für den Chat zum Video 2 „Winkelarten“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, wahl, tipp, abc, winkel, winkelbild, svg, linie, punkt, text, ziel, farbe } = VCB;
const ART = [['spitz', 25, 70, 'kleiner als 90°'], ['recht', 90, 90, 'genau 90°'], ['stumpf', 110, 155, 'zwischen 90° und 180°'], ['gestreckt', 180, 180, 'genau 180°'], ['überstumpf', 210, 310, 'größer als 180°']], NAMEN = ART.map(a => a[0]);
const art = w => ART.find(a => w >= a[1] && w <= a[2]) || ART[w < 90 ? 0 : w < 180 ? 2 : 4], wert = a => 5 * zuf(a[1] / 5, a[2] / 5);
const groesser = () => {
  const k = mische([zuf(5, 7) * 5, zuf(10, 13) * 5, zuf(16, 20) * 5].map((w, i) => [w, [62, 48, 34][i]])), r = Math.max(...k.map(x => x[0]));
  return tipp({ video: [0, 32.9], q: '<b>Welcher Winkel ist am größten?</b> Tippe ihn an.', bild: abc(k.map(([w, l]) => [w, winkel(w, { l, x: w > 85 ? 24 : 12, y: 82, r: 18 })])), r, nah: () => 'Achte nicht auf die <b>Länge</b> der Linien. Welches Maul ist weiter offen? 🐊', tipps: ['Stell dir ein Krokodilmaul vor. 🐊 Welches ist am <b>weitesten</b> offen?'], lob: 'Die Länge der Schenkel ist egal. Nur die Öffnung zählt.', loesung: 'Dieser ist am weitesten offen. Die Länge der Schenkel ist egal.' });
};
const laenger = () => wahl({ video: [16.9, 32.9], q: 'Du machst die Schenkel von einem Winkel <b>doppelt so lang</b>.<br><b>Was passiert mit dem Winkel?</b>', bild: winkelbild(50, { l: 60, L: 60 }), r: 'Er bleibt gleich', falsch: [['Er wird doppelt so groß', 'Öffnet sich dabei das Maul weiter? 🐊'], ['Er wird kleiner', 'Schau nur auf die <b>Öffnung</b>. Ändert sie sich?']], tipps: ['Zeichne einen Winkel und verlängere die Linien mit dem Lineal.'], lob: 'Nur die Öffnung zählt:' + winkelbild(50, { l: 100 }), loesung: '<b>Er bleibt gleich.</b> Nur die Öffnung zählt.' });
const teil = () => {
  const r = einer(['S', 'k']), P = [30, 105];
  const bild = svg(200, 120, ziel('k', 'Obere Linie', 60, 22, 92, 40, linie(...P, 145, 22) + linie(...P, 145, 22, 'transparent', 30)) + linie(...P, 185, 105) + `<path d="M62 105A32 32 0 0 0 56 86" fill="none" stroke="${farbe.G}" stroke-width="3"/>` + ziel('a', 'Bogen', 66, 72, 34, 32, text(76, 98, 'α')) + ziel('S', 'Punkt an der Spitze', 12, 86, 38, 34, punkt(...P, farbe.R, 7)), 'Ein Winkel mit Teilen', 280);
  return tipp({ video: [32.9, 43.9], q: `<b>Tippe ${r === 'S' ? 'den Scheitelpunkt' : 'einen Schenkel'} an.</b>`, bild, r, nah: w => ({ S: 'Das ist der <b>Scheitelpunkt</b>.', k: 'Das ist ein <b>Schenkel</b>.', a: 'α (Alpha) ist der Name vom <b>Winkel</b> selbst.' })[w], tipps: [r === 'S' ? 'Dort treffen sich die beiden Linien.' : 'So heißen die beiden Linien.'], lob: r === 'S' ? 'Im Scheitelpunkt treffen sich die Schenkel.' : 'Ein Winkel hat zwei Schenkel.', loesung: r === 'S' ? 'Im <b>Scheitelpunkt</b> treffen sich die beiden Linien.' : 'Die beiden Linien heißen <b>Schenkel</b>.' });
};
const nennen = () => {
  const a = einer(ART), w = wert(a);
  return wahl({ video: [43.9, 82.7], q: '<b>Welche Winkelart ist das?</b>', bild: winkelbild(w), r: a[0], fest: NAMEN, falsch: ART.filter(x => x !== a).map(x => [x[0], `${x[0][0].toUpperCase() + x[0].slice(1)} heißt: ${x[3]}.`]), tipps: ['Vergleiche mit einer <b>Blattecke</b>. Sie hat 90°.', 'Eine gerade Linie hat 180°. Ist der Winkel kleiner oder größer?'], lob: `${a[0][0].toUpperCase() + a[0].slice(1)} heißt: ${a[3]}.`, loesung: `Der Winkel ist <b>${a[0]}</b>: ${a[3]}.` });
};
const zahlArt = () => {
  const a = einer([ART[0], ART[2], ART[4], ART[2]]), w = zuf(a[1], a[2]) === 90 ? 89 : a === ART[0] ? zuf(8, 89) : a === ART[2] ? zuf(91, 179) : zuf(181, 350);
  return wahl({ video: [43.9, 82.7], q: `Ein Winkel hat <b>${w}°</b>. <b>Wie heißt er?</b>`, r: art(w)[0], fest: ['spitz', 'stumpf', 'überstumpf'], falsch: ART.filter(x => ['spitz', 'stumpf', 'überstumpf'].includes(x[0]) && x[0] !== art(w)[0]).map(x => [x[0], `${x[0][0].toUpperCase() + x[0].slice(1)} heißt: ${x[3]}.`]), tipps: ['Merke dir zwei Zahlen: <b>90°</b> und <b>180°</b>.'], lob: `${w}° ist ${art(w)[3]}.`, loesung: `<b>${art(w)[0]}</b>. ${w}° ist ${art(w)[3]}.` });
};
const uhr = () => {
  const [h, r] = einer([[3, 'recht'], [9, 'recht'], [6, 'gestreckt'], [1, 'spitz'], [2, 'spitz'], [4, 'stumpf'], [5, 'stumpf']]), Z = (a, l, b) => linie(70, 70, 70 + l * Math.sin(a * Math.PI / 180), 70 - l * Math.cos(a * Math.PI / 180), farbe.T, b);
  const bild = svg(140, 140, `<circle cx="70" cy="70" r="64" fill="#fff" stroke="${farbe.T}" stroke-width="3"/>` + [...Array(12)].map((_, i) => text(70 + 52 * Math.sin((i + 1) * Math.PI / 6), 75 - 52 * Math.cos((i + 1) * Math.PI / 6), i + 1, 'style="font-size:12px"')).join('') + Z(0, 40, 3) + Z(h * 30, 28, 5) + punkt(70, 70, farbe.T, 4), 'Uhr', 180);
  return wahl({ video: [43.9, 82.7], q: `Es ist ${h} Uhr. 🕒<br><b>Welchen Winkel bilden die Zeiger?</b> Nimm den kleineren.`, bild, r, fest: NAMEN.slice(0, 4), falsch: ART.slice(0, 4).filter(x => x[0] !== r).map(x => [x[0], `${x[0][0].toUpperCase() + x[0].slice(1)} heißt: ${x[3]}.`]), tipps: ['Um 3 Uhr stehen die Zeiger wie eine <b>Blattecke</b>.'], lob: 'Schau mal auf eine echte Uhr. Dort gibt es viele Winkel!', loesung: `Der Winkel ist <b>${r}</b>: ${ART.find(a => a[0] === r)[3]}.` });
};
VCB.chat('2-winkelarten', {
  teile: [
    { t: 'Was ist ein Winkel?', video: [0, 43.9], weiter: ['3-offene-maeuler.html', 'Wer hat das größte Maul?'], fragen: [groesser, laenger, teil] },
    { t: 'Die Winkelarten', video: [43.9, 82.7], weiter: ['4-winkel-aufklappen.html', 'Winkel aufklappen'], fragen: [nennen, zahlArt, uhr] },
  ],
  lexikon: [[/ueberstumpf/, '<b>Überstumpf</b>: größer als 180°.'], [/spitz/, '<b>Spitz</b>: kleiner als 90°.'], [/stumpf/, '<b>Stumpf</b>: zwischen 90° und 180°.'], [/recht/, '<b>Recht</b>: genau 90°, wie die Ecke vom Blatt.'], [/gestreckt/, '<b>Gestreckt</b>: genau 180°, eine gerade Linie.'], [/voll/, '<b>Voll</b>: genau 360°, einmal ganz herum.'], [/scheitel/, 'Im <b>Scheitelpunkt</b> treffen sich die beiden Linien.'], [/schenkel/, 'Die beiden Linien am Winkel heißen <b>Schenkel</b>.'], [/winkel|grad/, 'Ein <b>Winkel</b> sagt, wie weit zwei Linien geöffnet sind. Gemessen wird in Grad (°).']],
});
})();
