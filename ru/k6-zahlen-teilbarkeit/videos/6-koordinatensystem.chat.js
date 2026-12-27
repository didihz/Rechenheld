/* Fragen für den Chat zum Video 6 „Koordinatensystem“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, tipp, vierfeld } = VCB;
const P = (x, y) => `(${komma(x)}/${komma(y)})`, anders = () => { const a = zuf(1, 4), b = einer([1, 2, 3, 4].filter(v => v !== a)); return [a, b]; };
const vz = () => einer([[-1, 1], [1, -1], [-1, -1]]), pkt = () => { const [a, b] = anders(), [s, t] = vz(); return [a * s, b * t]; };
const weg = (x, y) => `${Math.abs(x)} nach ${x < 0 ? 'links' : 'rechts'}, ${Math.abs(y)} nach ${y < 0 ? 'unten' : 'oben'}`;
const start = () => {
  const [x, y] = pkt();
  return wahl({ video: [0, 35.4], q: `Du suchst den Schatz bei S${P(x, y)}. 🗺️<br><b>Wohin gehst du vom Nullpunkt zuerst?</b>`, r: `${Math.abs(x)} nach ${x < 0 ? 'links' : 'rechts'}`, falsch: [[`${Math.abs(x)} nach ${x < 0 ? 'rechts' : 'links'}`, `Achte auf das Vorzeichen: ${komma(x)}.`], [`${Math.abs(y)} nach ${y < 0 ? 'unten' : 'oben'}`, 'Das ist der <b>zweite</b> Schritt.']], tipps: ['Die <b>erste</b> Zahl ist x. x geht nach links oder rechts.', 'Minus heißt bei x: nach <b>links</b>.'], lob: `Danach ${Math.abs(y)} nach ${y < 0 ? 'unten' : 'oben'}.`, loesung: `Erst <b>${Math.abs(x)} nach ${x < 0 ? 'links' : 'rechts'}</b>, dann ${Math.abs(y)} nach ${y < 0 ? 'unten' : 'oben'}.` });
};
const setzen = () => {
  const [x, y] = pkt();
  return tipp({ video: [16.4, 35.4], q: `<b>Wo liegt S${P(x, y)}?</b> Tippe auf die Stelle.`, bild: vierfeld([], { tippen: true }), r: `${x}|${y}`, nah: w => { const [a, b] = w.split('|').map(Number); return a === y && b === x ? 'Du hast x und y <b>vertauscht</b>. Erst links oder rechts.' : a === -x && b === y ? `Achte auf x: ${komma(x)} heißt nach ${x < 0 ? 'links' : 'rechts'}.` : a === x && b === -y ? `Achte auf y: ${komma(y)} heißt nach ${y < 0 ? 'unten' : 'oben'}.` : 'Starte im Nullpunkt in der Mitte. Zähle noch einmal.'; }, tipps: ['Starte in der Mitte. Erst <b>x</b>, dann <b>y</b>.', weg(x, y) + '.'], lob: weg(x, y) + '.', loesung: `${weg(x, y)}:` + vierfeld([], { weg: [x, y] }) });
};
const lesen = () => {
  const [x, y] = pkt();
  return wahl({ video: [35.4, 54.4], q: '<b>Wie heißen die Koordinaten von T?</b>', bild: vierfeld([[x, y, 'T']]), r: 'T' + P(x, y), falsch: [['T' + P(y, x), 'x und y sind <b>vertauscht</b>. Zuerst kommt links oder rechts.'], ['T' + P(-x, y), `Liegt T links oder rechts? Links heißt <b>minus</b>.`], ['T' + P(x, -y), 'Liegt T oben oder unten? Unten heißt <b>minus</b>.']], tipps: ['Geh von der Mitte erst nach links oder rechts. Das ist <b>x</b>.', weg(x, y) + '.'], lob: weg(x, y) + '.', loesung: `<b>T${P(x, y)}</b>:` + vierfeld([], { weg: [x, y] }) });
};
const nurY = () => {
  const [x, y] = pkt();
  return zahl({ video: [35.4, 54.4], q: `A(${komma(x)}/?) <b>Welche Zahl fehlt?</b>`, bild: vierfeld([[x, y, 'A']]), r: y, nah: [[-y, 'Schau auf das <b>Vorzeichen</b>: oben oder unten?'], [x, 'Das ist x. Es fehlt <b>y</b>.']], tipps: ['Es fehlt <b>y</b>: Wie weit geht es nach oben oder unten?', 'Unten heißt <b>minus</b>.'], lob: `${Math.abs(y)} nach ${y < 0 ? 'unten' : 'oben'}: A${P(x, y)}.`, loesung: `Es fehlt <b>${komma(y)}</b>: A${P(x, y)}.` });
};
const feld = () => {
  const [x, y] = pkt(), F = [['Oben links', -1, 1], ['Oben rechts', 1, 1], ['Unten links', -1, -1], ['Unten rechts', 1, -1]], r = F.find(f => f[1] === Math.sign(x) && f[2] === Math.sign(y))[0];
  return wahl({ video: [16.4, 63.6], q: `Ohne Zeichnen: <b>In welchem Feld liegt P${P(x, y)}?</b>`, r, fest: F.map(f => f[0]), falsch: F.filter(f => f[0] !== r).map(f => [f[0], f[1] !== Math.sign(x) ? `Schau auf x: ${komma(x)}. Links oder rechts?` : `Schau auf y: ${komma(y)}. Oben oder unten?`]), tipps: ['Schau nur auf die <b>Vorzeichen</b>.', 'x mit Minus: links. y mit Minus: unten.'], lob: 'Die Vorzeichen verraten es.', loesung: `<b>${r}</b>: ${weg(x, y)}.` });
};
VCB.chat('6-koordinatensystem', {
  teile: [
    { t: 'Einen Punkt finden', video: [0, 35.4], weiter: ['10-schatzsuche.html', 'Schatzsuche'], fragen: [start, setzen] },
    { t: 'Einen Punkt ablesen', video: [35.4, 63.6], weiter: ['10-schatzsuche.html', 'Schatzsuche'], fragen: [lesen, nurY, feld] },
  ],
  lexikon: [[/nullpunkt|mitte|start/, 'Der <b>Nullpunkt</b> (0/0) liegt dort, wo sich die Achsen kreuzen. Dort startest du.'], [/achse/, 'Die <b>x-Achse</b> liegt waagerecht. Die <b>y-Achse</b> steht senkrecht.'], [/minus|vorzeichen/, 'x mit Minus: nach <b>links</b>. y mit Minus: nach <b>unten</b>.'], [/koordinat|\bx\b|\by\b/, '<b>Koordinaten</b> sagen, wo ein Punkt liegt. Erst x (links/rechts), dann y (oben/unten).']],
});
})();
