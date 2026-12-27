/* Fragen für den Chat zum Video 2 „Flächenmaße, fehlende Seite, Teppich“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, fmt, zahl, wahl, rechteck } = VCB;
const DINGE = [['Eine Briefmarke', 'cm²'], ['Ein Radiergummi', 'cm²'], ['Ein Heft', 'dm²'], ['Ein Tablet', 'dm²'], ['Eine Tür 🚪', 'm²'], ['Der Boden im Klassenzimmer', 'm²'], ['Eine Tafel', 'm²']];
const einheit = () => {
  const [d, r] = einer(DINGE), hilf = { 'cm²': '1 cm² ist so klein wie ein <b>Fingernagel</b>.', 'dm²': '1 dm² ist etwa so groß wie eine <b>Handfläche</b>.', 'm²': '1 m² ist etwa so groß wie eine halbe <b>Tür</b>.' };
  return wahl({ video: [0, 13.9], q: `${d}: <b>Welche Einheit passt am besten?</b>`, r, fest: ['cm²', 'dm²', 'm²'], falsch: ['cm²', 'dm²', 'm²'].filter(x => x !== r).map(x => [x, hilf[x]]), tipps: ['Womit könntest du die Fläche gut <b>auslegen</b>?', 'cm²: Fingernagel. dm²: Handfläche. m²: halbe Tür.'], lob: hilf[r], loesung: `<b>${r}</b>. ${hilf[r]}` });
};
const runter = () => {
  const n = zuf(2, 9), [g, k] = einer([['dm²', 'cm²'], ['m²', 'dm²']]);
  return zahl({ video: [14.3, 44.5], q: `<b>${n} ${g} = ? ${k}</b>`, r: n * 100, nah: [[n * 10, 'Bei Flächen reicht 10 nicht. In eine Reihe passen 10. Wie viele <b>Reihen</b>?'], [n * 1000, 'Zu viel. 10 Reihen mit je 10 sind?'], [n, 'Die Einheit ist kleiner. Du brauchst <b>mehr</b> davon.'], [n / 100, 'Kleinere Einheit: <b>mal</b> rechnen.']],
    tipps: [`Wie viele ${k} passen in 1 ${g}? Denk an Reihen.`, '10 Reihen mit je 10:' + rechteck(10, 10, { raster: 'voll', e: 14 })], lob: `${n} · 100 = <b>${n * 100}</b>.`, loesung: `1 ${g} sind 100 ${k}. Also ${n} · 100 = <b>${n * 100} ${k}</b>.` });
};
const hoch = () => {
  const n = zuf(2, 12), [g, k] = einer([['dm²', 'cm²'], ['m²', 'dm²']]);
  return zahl({ video: [27.6, 44.5], q: `Andersherum: <b>${fmt(n * 100)} ${k} = ? ${g}</b>`, r: n, nah: [[n * 10, 'Bei Flächen teilst du durch <b>100</b>.'], [n * 10000, 'Größere Einheit: <b>geteilt</b> rechnen.']], tipps: ['Wird die Zahl größer oder kleiner?', `100 ${k} sind 1 ${g}.`], lob: `${fmt(n * 100)} : 100 = <b>${n}</b>.`, loesung: `${fmt(n * 100)} : 100 = <b>${n} ${g}</b>.` });
};
const seite = () => {
  let a, b; do { a = zuf(4, 9); b = zuf(3, 9); } while (a === b); const A = a * b;
  return zahl({ video: [48.9, 61], q: '<b>Wie viele cm ist die andere Seite lang?</b>', bild: rechteck(Math.max(a, b), Math.min(a, b), a > b ? { oben: a + ' cm', links: '?', innen: A + ' cm²' } : { oben: '?', links: a + ' cm', innen: A + ' cm²' }), r: b, nah: [[A - a, 'Nicht minus. Fläche ist <b>mal</b>. Rechne das rückwärts.'], [A * a, 'Du kennst die Fläche schon. Rechne <b>rückwärts</b>.'], [A / 2, `Teile nicht durch 2. Eine Seite ist ${a} cm.`]],
    tipps: [`${a} mal wie viel ist ${A}?`, `Rechne ${A} : ${a}.`], lob: `${A} : ${a} = <b>${b} cm</b>.`, loesung: `${A} : ${a} = <b>${b} cm</b>.` });
};
const ausUmfang = () => {
  let a, b; do { a = zuf(4, 12); b = zuf(2, 9); } while (a <= b); const u = 2 * (a + b);
  return zahl({ video: [62.4, 77], q: `Der Umfang ist ${u} cm.<br><b>Wie viele cm ist die andere Seite lang?</b>`, bild: rechteck(a, b, { oben: a + ' cm', links: '?', farbe: '#fff' }), r: b, nah: [[u - a, 'Die lange Seite gibt es <b>zweimal</b>.'], [u - 2 * a, 'Das ist der Rest für <b>beide</b> Seiten. Was kommt noch?'], [u / 2, 'Das sind beide Seiten zusammen. Zieh die lange ab.'], [u / a, 'Teilen passt bei der Fläche. Hier geht es um den <b>Rand</b>.']],
    tipps: [`Die Seite mit ${a} cm gibt es zweimal. Wie viel bleibt übrig?`, `${u} − ${2 * a} = ${u - 2 * a}. Das ist für zwei Seiten.`], lob: `${u} − ${2 * a} = ${u - 2 * a}, davon die Hälfte: <b>${b} cm</b>.`, loesung: `2 · ${a} = ${2 * a}. ${u} − ${2 * a} = ${u - 2 * a}. Die Hälfte ist <b>${b} cm</b>.` });
};
const TEPPICH = [['Ein Zimmer bekommt einen Teppich.', 'Teppich', 1], ['Ein Beet bekommt neuen Rasen.', 'Rasen', 1], ['Eine Weide bekommt einen Zaun.', 'Zaun', 0], ['Ein Zimmer bekommt Fußleisten am Rand.', 'Leisten', 0]];
const brauche = () => {
  const [s, , f] = einer(TEPPICH), r = f ? 'Den Flächeninhalt' : 'Den Umfang';
  return wahl({ video: [100.2, 118], q: `${s}<br><b>Was rechnest du zuerst aus?</b>`, r, fest: ['Den Umfang', 'Den Flächeninhalt'], falsch: [[f ? 'Den Umfang' : 'Den Flächeninhalt', f ? 'Hier wird alles <b>innen</b> bedeckt.' : 'Hier geht es nur um den <b>Rand</b>.']], tipps: ['Rand oder Fläche? <b>Zeichne</b> es auf.'], lob: f ? 'Alles innen wird bedeckt.' : 'Es geht außen herum.', loesung: `<b>${r}</b>.` });
};
const kosten = () => {
  let a, b; do { a = zuf(3, 6); b = zuf(2, 5); } while (a <= b || a * b === 2 * (a + b)); const p = einer([5, 10, 20]), f = Math.random() < .65, m = f ? a * b : 2 * (a + b);
  return zahl({ video: [100.2, 124.4], q: f ? `Teppich für dieses Zimmer: 1 m² kostet ${p} €.<br><b>Wie viel Euro kostet er?</b>` : `Zaun für dieses Beet: 1 m kostet ${p} €.<br><b>Wie viel Euro kostet er?</b>`, bild: rechteck(a, b, { oben: a + ' m', links: b + ' m' }), r: m * p, nah: [[m, `So viele ${f ? 'm²' : 'm'} sind es. Und der <b>Preis</b>?`], [(f ? 2 * (a + b) : a * b) * p, f ? 'Du hast mit dem Umfang gerechnet. Der Teppich füllt alles <b>aus</b>.' : 'Du hast mit der Fläche gerechnet. Der Zaun geht <b>außen herum</b>.'], [p * (a + b), f ? 'Fläche heißt Länge <b>mal</b> Breite.' : 'Ein Rechteck hat <b>vier</b> Seiten.']],
    tipps: ['Rand oder Fläche? Rechne das zuerst.', f ? `${a} · ${b} m². Dann mal ${p} €.` : `2 · ${a} + 2 · ${b} m. Dann mal ${p} €.`], lob: `${m} · ${p} € = <b>${m * p} €</b>.`, loesung: `${f ? `${a} · ${b} = ${m} m²` : `2 · ${a} + 2 · ${b} = ${m} m`}. ${m} · ${p} € = <b>${m * p} €</b>.` });
};
VCB.chat('2-flaechenmasse-und-anwenden', {
  teile: [
    { t: 'Flächenmaße', video: [6.6, 44.5], weiter: ['7-masse-tauschen.html', 'Maße tauschen'], fragen: [einheit, runter, hoch] },
    { t: 'Eine Seite fehlt', video: [45.9, 95.8], weiter: ['8-seite-fehlt.html', 'Seite fehlt'], fragen: [seite, ausUmfang] },
    { t: 'Was kostet der Teppich?', video: [97.2, 124.4], weiter: ['9-haus-und-garten.html', 'Haus und Garten'], fragen: [brauche, kosten] },
  ],
  lexikon: [
    [/umfang/, 'Der <b>Umfang</b> ist der Weg einmal außen herum.'], [/dm2|dm²|quadratd/, '1 dm² ist ein Quadrat mit 1 dm Seite. Hinein passen 100 cm².'], [/cm2|cm²|m2|m²|quadrat|einheit|umrechn/, 'Bei Flächen rechnest du mit <b>100</b>: 1 dm² = 100 cm², 1 m² = 100 dm².'], [/flaeche/, 'Der <b>Flächeninhalt</b> vom Rechteck ist Länge mal Breite.'],
  ],
});
})();
