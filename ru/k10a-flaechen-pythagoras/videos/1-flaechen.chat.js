/* Fragen für den Chat zum Video „Flächen berechnen“ (Klasse 10A). Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, zahl, wahl, komma, hoehenbild, kreisbild, svg, text, linie } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > .03 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i), z2 = x => komma(Math.round(x * 100) / 100, 2);
const V1 = [0, 25], V2 = [25, 58.2], V3 = [58.2, 89.4];
const ringbild = (R, r) => svg(230, 156, `<circle cx="78" cy="78" r="70" fill="#e6dcc8" stroke="#1d2430" stroke-width="2.5"/><circle cx="78" cy="78" r="${70 * r / R}" fill="#a8d5f0" stroke="#1d2430" stroke-width="2.5"/>` + linie(78, 78, 78, 8, '#b98900', 3) + linie(78, 78, 78 + 70 * r / R, 78, '#c92a2a', 3) + linie(78, 8, 160, 20, '#b98900', 1.5) + linie(78 + 70 * r / R, 78, 160, 78, '#c92a2a', 1.5) + text(192, 25, R + ' m') + text(192, 83, r + ' m'), `Runder Weg, außen ${R} m, innen ${r} m`, 290);

const verdoppelt = () => {
  const r = zuf(6, 30);
  return zahl({ video: V1, q: `Ein Parallelogramm ist <b>${2 * r} cm²</b> groß. Du schneidest es schräg durch. ✂️<br><b>Wie groß ist ein Dreieck?</b> (in cm²)`, r, nah: [[2 * r, 'So groß sind <b>beide</b> Dreiecke zusammen.'], [4 * r, 'Ein Dreieck ist <b>kleiner</b> als das Parallelogramm.']], tipps: ['Beide Dreiecke sind gleich groß.'], lob: 'Ein Dreieck ist immer die Hälfte.', loesung: `${2 * r} : 2 = <b>${r}</b> cm².` });
};
const para = () => {
  const g = zuf(5, 12), h = zuf(3, 8), s = h + 1, r = g * h;
  return zahl({ video: V1, q: '<b>Wie groß ist die Fläche?</b> (in cm²)', bild: hoehenbild('para', { g: g + ' cm', h: h + ' cm', s: s + ' cm' }), r, nah: nicht(r, [[g * s, 'Du hast die <b>schräge</b> Seite genommen. Du brauchst die Höhe.'], [r / 2, 'Halbieren musst du nur beim Dreieck.'], [2 * (g + s), 'Das ist der <b>Umfang</b>.']]), tipps: ['Grundseite mal Höhe. Welche Zahl ist die Höhe?', `${g} · ${h}`], lob: `Die ${s} cm brauchst du nicht.`, loesung: `${g} · ${h} = <b>${r}</b> cm².` });
};
const dreieck = () => {
  const g = zuf(3, 8) * 2, h = zuf(3, 9), r = g * h / 2;
  return zahl({ video: V1, q: '<b>Wie groß ist das Dreieck?</b> (in cm²)', bild: hoehenbild('dreieck', { g: g + ' cm', h: h + ' cm' }), r, nah: nicht(r, [[g * h, 'So groß ist das ganze Parallelogramm. Nimm noch die <b>Hälfte</b>.'], [g + h, 'Rechne Grundseite <b>mal</b> Höhe.']]), tipps: ['Grundseite mal Höhe, dann geteilt durch 2.', `${g} · ${h} = ${g * h}. Und die Hälfte?`], lob: `Die Hälfte von ${g * h}.`, loesung: `${g} · ${h} : 2 = <b>${r}</b> cm².` });
};
const T = () => { let a, c, h; do { a = zuf(6, 12); c = zuf(2, a - 2); h = zuf(2, 8); } while ((a + c) % 2); return [a, c, h]; };
const mittel = () => {
  const [a, c] = T();
  return zahl({ video: V2, q: `Bei einem Trapez ist a = <b>${a} cm</b> und c = <b>${c} cm</b>.<br><b>Wie groß ist (a + c) : 2?</b>`, r: (a + c) / 2, nah: nicht((a + c) / 2, [[a + c, 'Gut. Jetzt noch die <b>Hälfte</b>.'], [a + c / 2, 'Rechne zuerst die <b>Klammer</b>.']]), tipps: ['Zuerst die Klammer: a + c.', `${a + c} : 2`], lob: `${a} + ${c} = ${a + c}, davon die Hälfte.`, loesung: `${a + c} : 2 = <b>${(a + c) / 2}</b>.` });
};
const trapez = () => {
  const [a, c, h] = T(), r = (a + c) / 2 * h;
  return zahl({ video: V2, q: '<b>Wie groß ist das Trapez?</b> (in cm²)', bild: hoehenbild('trapez', { g: a + ' cm', c: c + ' cm', h: h + ' cm' }), r, nah: nicht(r, [[(a + c) * h, 'So groß sind <b>zwei</b> Trapeze. Nimm die Hälfte.'], [a * h, 'Du hast nur die <b>untere</b> Seite genommen.'], [(a + c) / 2, 'Das ist (a + c) : 2. Jetzt noch <b>mal die Höhe</b>.']]), tipps: ['Zähle zuerst die beiden parallelen Seiten zusammen.', `${a + c} : 2 = ${(a + c) / 2}. Dann mal ${h}.`], lob: `(${a} + ${c}) : 2 · ${h}`, loesung: `${(a + c) / 2} · ${h} = <b>${r}</b> cm².` });
};
const kreis = () => {
  const d = einer([0, 1]), r = zuf(3, 9), A = Math.PI * r * r;
  return zahl({ video: V3, q: '<b>Wie groß ist die Kreisfläche?</b><br>In cm², auf 2 Stellen gerundet. 🧮', bild: kreisbild(d ? 'd' : 'r', (d ? 2 * r : r) + ' cm'), r: Math.round(A * 100) / 100, tol: .011, nah: nicht(A, [[Math.round(4 * A * 100) / 100, 'Das war der <b>Durchmesser</b>. Halbiere ihn zuerst.'], [r * r, 'Das ist r². Jetzt noch <b>mal π</b>.'], [Math.round(2 * Math.PI * r * 100) / 100, 'Das ist der <b>Umfang</b>.']]), tipps: [d ? 'Im Bild ist der Durchmesser. Halbiere ihn.' : 'r² heißt: r mal r.', `π · ${r * r}`], lob: `π · ${r}²`, loesung: `π · ${r}² ≈ <b>${z2(A)}</b> cm².` });
};
const ringRechnung = () => {
  const [R, r] = einer([[5, 2], [6, 4], [7, 3], [8, 5]]);
  return wahl({ video: V3, q: '<b>Mit welcher Rechnung findest du den Weg?</b>', bild: ringbild(R, r), r: `π · ${R}² − π · ${r}²`, falsch: [[`π · (${R} − ${r})²`, 'Rechne beide Kreise <b>einzeln</b> aus. Zieh erst danach ab.'], [`π · ${R}² + π · ${r}²`, 'Der Brunnen gehört <b>nicht</b> zum Weg.']], tipps: ['Was musst du vom großen Kreis wegnehmen?'], lob: 'Großer Kreis minus kleiner Kreis.', loesung: `Großer Kreis minus kleiner Kreis: <b>π · ${R}² − π · ${r}²</b>.` });
};
const ring = () => {
  const [R, r] = einer([[4, 2], [5, 2], [6, 4], [7, 4]]), A = Math.PI * (R * R - r * r);
  return zahl({ video: V3, q: '<b>Wie groß ist der Weg um den Brunnen?</b><br>In m², auf 2 Stellen gerundet. 🧮', bild: ringbild(R, r), r: Math.round(A * 100) / 100, tol: .021, nah: nicht(A, [[Math.round(Math.PI * R * R * 100) / 100, 'Zieh noch den <b>Brunnen</b> ab.'], [Math.round(Math.PI * (R - r) ** 2 * 100) / 100, 'Rechne beide Kreise <b>einzeln</b> aus. Zieh erst danach ab.'], [Math.round(Math.PI * (R * R + r * r) * 100) / 100, 'Der Brunnen gehört nicht dazu. Rechne <b>minus</b>.']]), tipps: [`Großer Kreis: π · ${R}² ≈ ${z2(Math.PI * R * R)}`, `Brunnen: π · ${r}² ≈ ${z2(Math.PI * r * r)}. Jetzt minus.`], lob: `π · ${R}² − π · ${r}²`, loesung: `${z2(Math.PI * R * R)} − ${z2(Math.PI * r * r)} ≈ <b>${z2(A)}</b> m².` });
};
VCB.chat('1-flaechen', {
  teile: [
    { t: 'Mal und halb', video: V1, weiter: ['4-mal-und-halb.html', 'Erst mal, dann halb? (Heft Nr. 2.2 bis 2.5)'], fragen: [verdoppelt, para, dreieck] },
    { t: 'Das Trapez', video: V2, weiter: ['6-glas-und-rahmen.html', 'Glas und Rahmen (Heft Nr. 3.2 bis 3.4)'], fragen: [mittel, trapez] },
    { t: 'Kreis und Ring', video: V3, weiter: ['8-kreis-und-ring.html', 'Rund um den Brunnen (Heft Nr. 4.3 bis 4.5)'], fragen: [kreis, ringRechnung, ring] },
  ],
  lexikon: [[/trapez/, '<b>Trapez</b>: A = (a + c) : 2 · h. a und c sind die parallelen Seiten.'], [/dreieck/, '<b>Dreieck</b>: A = g · h : 2. Es ist die Hälfte vom Parallelogramm.'], [/parallelogramm/, '<b>Parallelogramm</b>: A = g · h. Nimm die Höhe, nicht die schräge Seite.'], [/hoehe|höhe/, 'Die <b>Höhe</b> steht senkrecht auf der Grundseite.'], [/ring/, '<b>Kreisring</b>: großer Kreis minus kleiner Kreis.'], [/durchmesser|radius/, 'Der <b>Radius</b> geht von der Mitte bis zum Rand. Er ist halb so lang wie der Durchmesser.'], [/kreis|\bpi\b|π/, '<b>Kreis</b>: A = π · r². Nimm die π-Taste.']],
});
})();
