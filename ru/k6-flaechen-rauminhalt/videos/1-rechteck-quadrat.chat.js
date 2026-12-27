/* Fragen für den Chat zum Video 1 „Rechteck und Quadrat“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, rechteck } = VCB;
const ab = () => { const b = zuf(3, 6); return [b + zuf(1, 4), b]; };
const kaestchen = () => {
  const [a, b] = ab();
  return zahl({ video: [0, 39.1], q: '<b>Wie viele Kästchen hat der Teppich?</b> Zähle geschickt!', bild: rechteck(a, b, { raster: 'voll' }), r: a * b, nah: [[a + b, 'Jede Reihe hat gleich viele. Was rechnest du?'], [2 * (a + b), 'Das ist der Weg <b>außen herum</b>. Zähle alle Kästchen.']].filter(x => x[0] !== a * b), tipps: ['Wie viele Kästchen hat <b>eine</b> Reihe? Wie viele Reihen sind es?', `${b} Reihen mit je ${a} Kästchen.`], lob: `${b} Reihen mit je ${a}: ${b} · ${a} = ${a * b}.`, loesung: `${b} Reihen mit je ${a}: ${b} · ${a} = <b>${a * b}</b>.` });
};
const groesser = () => {
  const s = zuf(4, 6), diff = einer([-2, 2, 3]), b = 3, a = Math.round((s * s + diff) / 3), A = a * b, Q = s * s;
  if (A === Q) return groesser();
  return wahl({ video: [0, 39.1], q: `Teppich A: ${b} Reihen mit je ${a} Kästchen.<br>Teppich B: ${s} Reihen mit je ${s} Kästchen.<br><b>Welcher ist größer?</b>`, r: A > Q ? 'Teppich A' : 'Teppich B', fest: ['Teppich A', 'Teppich B'], falsch: [[A > Q ? 'Teppich B' : 'Teppich A', 'Schätzen täuscht hier. Rechne beide aus.']], tipps: [`A: ${b} · ${a}<br>B: ${s} · ${s}`], lob: `A hat ${A}, B hat ${Q} Kästchen.`, loesung: `A hat ${A}, B hat ${Q} Kästchen. Größer ist <b>${A > Q ? 'A' : 'B'}</b>.` });
};
const formel = () => {
  const b = zuf(3, 9), a = b + zuf(1, 6), r = a * b;
  return zahl({ video: [39.1, 67.2], q: '<b>Wie groß ist die Fläche?</b> Antworte in cm².', bild: rechteck(a, b, { oben: `a = ${a} cm`, links: `${b} cm` }), r, nah: [[2 * (a + b), 'Das ist der <b>Umfang</b>. Gesucht ist, was hineinpasst.'], [a + b, 'Du hast plus gerechnet. Denk an die <b>Reihen</b>.']].filter(x => x[0] !== r), tipps: ['Wie viele Quadrate mit 1 cm passen hinein?', `A = a · b = ${a} · ${b}`], lob: `A = ${a} cm · ${b} cm = ${r} cm².`, loesung: `A = ${a} cm · ${b} cm = <b>${r} cm²</b>.` });
};
const quadrat = () => {
  const s = zuf(3, 9);
  return zahl({ video: [67.2, 80.2], q: '<b>Wie groß ist die Fläche vom Quadrat?</b> Antworte in cm².', bild: rechteck(s, s, { oben: `a = ${s} cm` }), r: s * s, nah: [[4 * s, 'Das ist der <b>Umfang</b>: außen herum.'], [2 * s, `Nicht ${s} · 2. Es sind ${s} Reihen mit je ${s}.`]].filter(x => x[0] !== s * s), tipps: ['Beim Quadrat sind alle Seiten <b>gleich lang</b>.', `A = a · a = ${s} · ${s}`], lob: `A = ${s} cm · ${s} cm = ${s * s} cm².`, loesung: `A = ${s} cm · ${s} cm = <b>${s * s} cm²</b>.` });
};
const seite = () => {
  const [a, b] = ab();
  return zahl({ video: [39.1, 91.2], q: `Knobelfrage: Die Fläche ist <b>${a * b} cm²</b>. Eine Seite ist ${a} cm lang.<br><b>Wie lang ist die andere Seite?</b>`, bild: rechteck(a, b, { oben: `${a} cm`, links: '? cm', innen: `${a * b} cm²` }), r: b, nah: [[a * b - a, 'Fläche ist <b>mal</b>. Rechne rückwärts.'], [a * b * a, 'Die Fläche ist schon fertig. Rechne rückwärts.']], tipps: [`${a} · ? = ${a * b}`], lob: `${a} · ${b} = ${a * b}.`, loesung: `${a * b} : ${a} = <b>${b} cm</b>.` });
};
const einheit = () => {
  const [q, r] = einer([['Wie groß ist der Boden im Klassenzimmer?', 'm²'], ['Wie groß ist ein Foto?', 'cm²'], ['Wie lang ist ein Bleistift?', 'cm'], ['Wie groß ist die Wand zum Streichen?', 'm²'], ['Wie lang ist der Zaun um den Garten?', 'm']]), F = ['cm', 'cm²', 'm', 'm²'];
  return wahl({ video: [80.2, 91.2], q: `${q}<br><b>Welche Einheit passt?</b>`, r, fest: F, falsch: F.filter(x => x !== r).map(x => [x, x.endsWith('²') !== r.endsWith('²') ? (r.endsWith('²') ? 'Hier geht es um eine <b>Fläche</b>, nicht um eine Länge.' : 'Hier geht es um eine <b>Länge</b>, nicht um eine Fläche.') : 'Die Art passt. Ist die Größe sinnvoll?']), tipps: ['Länge: cm oder m. Fläche: cm² oder m².'], lob: r.endsWith('²') ? 'Bei Flächen steht eine kleine 2.' : 'Eine Länge misst du ohne die kleine 2.', loesung: `<b>${r}</b>. ${r.endsWith('²') ? 'Bei Flächen steht eine kleine 2.' : 'Es ist eine Länge.'}` });
};
VCB.chat('1-rechteck-quadrat', {
  teile: [
    { t: 'Kästchen zählen', video: [0, 39.1], weiter: ['1-welche-decke.html', 'Welche Decke ist größer?'], fragen: [kaestchen, groesser] },
    { t: 'Mit der Formel', video: [39.1, 91.2], weiter: ['2-mit-der-formel.html', 'Flächen ausrechnen'], fragen: [formel, quadrat, einheit, seite] },
  ],
  lexikon: [[/quadrat(zenti|meter)|cm2|m2|²|einheit/, '<b>1 cm²</b> ist ein Quadrat mit 1 cm langen Seiten.'], [/quadrat/, 'Beim <b>Quadrat</b> sind alle Seiten gleich lang: A = a · a.'], [/umfang/, 'Der <b>Umfang</b> ist der Weg außen herum. Die Fläche ist das, was drin ist.'], [/formel|flaeche|rechteck/, 'Rechteck: <b>A = a · b</b>. Länge mal Breite.']],
});
})();
