/* Fragen für den Chat zum Video 2 „Zusammengesetzte Flächen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, zahl, wahl, eckform } = VCB;
// ganz a×b, oben rechts fehlt c×d
const F = () => { let a, b, c, d; do { a = zuf(7, 10); b = zuf(5, 8); c = zuf(3, a - 3); d = zuf(2, b - 2); } while (c === d || a - c === c || b - d === d || a <= b); return { a, b, c, d, A: (a - c) * b, B: c * (b - d), G: a * b, L: c * d, r: a * b - c * d }; };
const bild = (f, o) => eckform(f.a, f.b, f.c, f.d, o);
const schnitt = () => {
  const f = F();
  return zahl({ video: [16.9, 40.5], q: '<b>Wie groß ist Teil A?</b> Antworte in m².', bild: bild(f, { teilen: true }), r: f.A, nah: [[f.G, 'Das ist das <b>ganze</b> große Rechteck. Teil A ist schmaler.'], [2 * (f.a - f.c + f.b), 'Das ist der Umfang von Teil A.'], [f.B, 'Das ist Teil <b>B</b>.']].filter(x => x[0] !== f.r && x[0] !== f.A), tipps: ['Teil A ist ein Rechteck. Suche die beiden Seiten.', `Oben ${f.a - f.c} m, links ${f.b} m.`], lob: `${f.a - f.c} · ${f.b} = ${f.A} m².`, loesung: `${f.a - f.c} · ${f.b} = <b>${f.A} m²</b>.` });
};
const fehlend = () => {
  const f = F();
  return zahl({ video: [16.9, 40.5], q: '<b>Wie breit ist Teil B?</b> Diese Länge steht nicht im Bild.', bild: bild(f, { teilen: true }), r: f.c, nah: [[f.a, 'Das ist die <b>ganze</b> Breite unten.'], [f.a - f.c, 'Das ist die Breite von Teil <b>A</b>.'], [f.b - f.d, 'Das ist die <b>Höhe</b> von Teil B.']].filter(x => x[0] !== f.c), tipps: [`Unten sind es zusammen ${f.a} m. Teil A ist ${f.a - f.c} m breit.`, `${f.a} − ${f.a - f.c}`], lob: `${f.a} − ${f.a - f.c} = ${f.c} m.`, loesung: `${f.a} − ${f.a - f.c} = <b>${f.c} m</b>.` });
};
const zusammen = () => {
  const f = F();
  return zahl({ video: [16.9, 40.5], q: `Teil A hat ${f.A} m². Teil B ist ${f.c} m breit und ${f.b - f.d} m hoch.<br><b>Wie groß ist das ganze Zimmer?</b> (in m²)`, bild: bild(f, { teilen: true }), r: f.r, nah: [[f.B, 'Das ist nur Teil B. Rechne A dazu.'], [f.A - f.B, 'Die Teile liegen nebeneinander. <b>Addiere</b> sie.']].filter(x => x[0] !== f.r), tipps: [`Teil B: ${f.c} · ${f.b - f.d}`, `${f.A} + ${f.B}`], lob: `${f.A} + ${f.B} = ${f.r} m².`, loesung: `Teil B hat ${f.B} m². ${f.A} + ${f.B} = <b>${f.r} m²</b>.` });
};
const loch = () => {
  const f = F();
  return zahl({ video: [40.5, 64.5], q: `Das große Rechteck hat ${f.G} m². Die fehlende Ecke ist ${f.c} m breit und ${f.d} m hoch.<br><b>Wie groß ist das Zimmer?</b> (in m²)`, bild: bild(f, { loch: true }), r: f.r, nah: [[f.L, 'So groß ist die fehlende Ecke. Was machst du damit?'], [f.G + f.L, 'Die Ecke gehört <b>nicht</b> zum Zimmer.'], [f.G, 'Zieh noch die fehlende Ecke ab.']], tipps: [`Fehlende Ecke: ${f.c} · ${f.d}`, `${f.G} − ${f.L}`], lob: `${f.G} − ${f.L} = ${f.r} m².`, loesung: `Es fehlen ${f.L} m². ${f.G} − ${f.L} = <b>${f.r} m²</b>.` });
};
const weg = () => {
  const zer = Math.random() < .5;
  const [r, f] = zer ? ['Beide Teile addieren', 'Ein Teil vom anderen abziehen'] : ['Die Ecke abziehen', 'Die Ecke addieren'];
  return wahl({ video: [16.9, 74.5], q: zer ? 'Du <b>zerlegst</b> das Zimmer in zwei Rechtecke.<br><b>Was machst du am Ende?</b>' : 'Du <b>ergänzt</b> das Zimmer zu einem großen Rechteck.<br><b>Was machst du am Ende?</b>', bild: bild(F(), zer ? { teilen: true } : { loch: true }), r, falsch: [[f, zer ? 'Beide Teile gehören zum Zimmer.' : 'Die Ecke gehört nicht zum Zimmer.'], ['Alle Seiten addieren', 'Dann bekommst du den <b>Umfang</b>.']], tipps: [zer ? 'Gehören beide Teile zum Boden?' : 'Gehört die Ecke zum Boden?'], lob: zer ? 'Beide Teile gehören zum Boden.' : 'Die Ecke war nur geborgt.', loesung: `<b>${r}.</b>` });
};
const allein = () => {
  const f = F();
  return zahl({ video: [0, 86], q: 'Jetzt allein, auf deinem Weg: <b>Wie viel m² hat der Boden?</b>', bild: bild(f), r: f.r, nah: [[f.G, 'Das ist das große Rechteck. Eine Ecke <b>fehlt</b>.'], [f.A, 'Das ist nur ein Teil.'], [(f.a - f.c) * f.b + f.a * (f.b - f.d), 'Du hast ein Stück <b>doppelt</b> gerechnet.'], [2 * (f.a + f.b), 'Das ist der Umfang.']].filter(x => x[0] !== f.r), tipps: ['Zerlege in zwei Rechtecke oder ergänze die Ecke.', `So geht es zum Beispiel: ${f.a} · ${f.b} − ${f.c} · ${f.d}` + bild(f, { loch: true })], lob: `${f.G} − ${f.L} = ${f.r} m². Oder: ${f.A} + ${f.B} = ${f.r} m².`, loesung: `${f.A} + ${f.B} = <b>${f.r} m²</b>. Oder: ${f.G} − ${f.L}.` });
};
VCB.chat('2-zusammengesetzte-flaechen', {
  teile: [
    { t: 'Zerlegen', video: [0, 40.5], weiter: ['4-zimmer-zerlegen.html', 'Das Zimmer mit der Ecke'], fragen: [fehlend, schnitt, zusammen] },
    { t: 'Ergänzen', video: [40.5, 74.5], weiter: ['5-was-fehlt.html', 'Ganz minus Loch'], fragen: [loch, weg, allein] },
  ],
  lexikon: [[/zerleg/, '<b>Zerlegen</b>: Teile die Figur in Rechtecke. Rechne beide aus und addiere.'], [/ergaenz/, '<b>Ergänzen</b>: Mach ein großes Rechteck daraus. Zieh dann ab, was fehlt.'], [/umfang/, 'Der <b>Umfang</b> ist der Weg außen herum.'], [/flaeche|m2|m²|rechne/, 'Fläche vom Rechteck: <b>Länge mal Breite</b>.']],
});
})();
