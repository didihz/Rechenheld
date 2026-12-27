/* Fragen für den Chat zum Video „Kreis und Zylinder“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, komma, zahl, wahl, kreisbild, dose } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);

const P = Math.PI, rund = v => komma(+v.toFixed(1)), ca = '<br>Rechne mit 3,14 oder der π-Taste. Runden ist okay.';
const etwa = (r, o) => ({ r: +r.toFixed(1), tol: Math.max(.6, r * .006), ...o });
const nahe = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > r * .02 + 1 && l.findIndex(y => y[0] === x[0]) === i).flatMap(([v, t]) => [[+(v).toFixed(2), t], [+(v / P * 3.14).toFixed(2), t], [Math.round(v), t], [+(v).toFixed(1), t]]).filter((x, i, l) => l.findIndex(y => y[0] === x[0]) === i);
const passt = () => wahl({ video: [0, 26.9], q: 'Ein Rad rollt einmal herum. Du legst den Durchmesser neben den Weg.<br><b>Wie oft passt er hinein?</b>', bild: kreisbild('d', 'd'), r: 'Etwas mehr als 3-mal', falsch: [['Genau 3-mal', 'Fast. Bleibt ein kleines Stück übrig?'], ['Genau 4-mal', 'Miss nach: Faden um ein Glas legen und mit dem Durchmesser vergleichen.'], ['Das ist bei jedem Kreis anders', 'Probier es mit zwei verschiedenen Gläsern aus.']], tipps: ['Probier es aus: Lege einen Faden um ein Glas. 🧵'], lob: 'Die genaue Zahl heißt Pi: ungefähr 3,14.', loesung: '<b>Etwas mehr als 3-mal</b>, ungefähr 3,14-mal. Diese Zahl heißt Pi.' });
const umfang = () => {
  const d = zuf(3, 12) * 5, u = P * d;
  return zahl({ video: [0, 26.9], q: `🚲 Ein Rad hat <b>${d} cm Durchmesser</b>.<br><b>Wie viele cm rollt es bei einer Umdrehung?</b>${ca}`, bild: kreisbild('d', d + ' cm'), ...etwa(u), nah: nahe(u, [[2 * u, `${d} cm ist schon der <b>Durchmesser</b>. Du musst nicht verdoppeln.`], [u / 2, 'Du hast den Radius genommen. Hier brauchst du den <b>Durchmesser</b>.'], [P * d * d / 4, 'Das ist die <b>Fläche</b>.']]), tipps: ['Umfang = Pi mal Durchmesser', `3,14 · ${d}`], lob: `Pi · ${d} ist ungefähr ${rund(u)}.`, loesung: `3,14 · ${d}, das sind ungefähr <b>${rund(u)}</b> cm.` });
};
const radius = () => {
  const r = zuf(2, 15);
  return zahl({ video: [0, 44.2], q: `Der Durchmesser ist <b>${2 * r} cm</b>.<br><b>Wie lang ist der Radius?</b> (in cm)`, bild: kreisbild('d', 2 * r + ' cm'), r, nah: [[4 * r, 'Der Radius ist <b>kürzer</b> als der Durchmesser.'], [2 * r, 'Das ist der Durchmesser. Der Radius geht nur bis zur <b>Mitte</b>.']], tipps: ['Der Radius geht von der Mitte bis zum Rand.'], lob: 'Schau immer zuerst: Radius oder Durchmesser?', loesung: `Die Hälfte von ${2 * r}: <b>${r}</b> cm.` });
};
const flaeche = () => {
  const r = zuf(3, 10), a = P * r * r;
  return zahl({ video: [26.9, 44.2], q: `<b>Wie groß ist die Fläche?</b> (in cm²)${ca}`, bild: kreisbild('r', r + ' cm'), ...etwa(a), nah: nahe(a, [[2 * P * r, 'Das ist der <b>Umfang</b>. Für die Fläche brauchst du r mal r.'], [P * r, 'Nimm den Radius <b>zweimal</b>: Pi · r · r.'], [4 * a, 'Du hast den <b>Durchmesser</b> genommen. Du brauchst den Radius.'], [(P * r) ** 2, 'Erst r mal r, dann <b>einmal</b> mal Pi.'], [r * r, 'Es fehlt noch mal Pi.']]), tipps: ['Fläche = Pi mal Radius mal Radius', `3,14 · ${r} · ${r}`], lob: `Pi · ${r * r} ist ungefähr ${rund(a)}.`, loesung: `3,14 · ${r} · ${r}, das sind ungefähr <b>${rund(a)}</b> cm².` });
};
const torte = () => wahl({ video: [26.9, 44.2], q: '🍰 Du legst die Tortenstücke zu einem Rechteck, immer abwechselnd nach oben und unten.<br><b>Wie hoch ist das Rechteck?</b>', r: 'So hoch wie der Radius', falsch: [['So hoch wie der Durchmesser', 'Ein Tortenstück geht nur von der <b>Mitte</b> bis zum Rand.'], ['So hoch wie der Umfang', 'Der Rand liegt oben und unten. Wie lang ist ein Tortenstück?']], tipps: ['Wie lang ist ein Tortenstück von der Spitze bis zum Rand?'], lob: 'Und es ist so breit wie der halbe Umfang.', loesung: '<b>So hoch wie der Radius.</b> So lang ist ein Tortenstück.' });
const volumen = () => {
  const r = zuf(2, 6), h = zuf(4, 12), v = P * r * r * h;
  return zahl({ video: [44.2, 87], q: `🥫 <b>Wie groß ist das Volumen?</b> (in cm³)${ca}`, bild: dose(r + ' cm', h + ' cm'), ...etwa(v), nah: nahe(v, [[P * r * r, 'Das ist die <b>Grundfläche</b>. Nimm sie noch mal die Höhe.'], [2 * P * r * h, 'Das ist der <b>Mantel</b>, also das Etikett.'], [P * r * h, 'Nimm den Radius <b>zweimal</b>: Pi · r · r · h.'], [4 * v, 'Du hast den <b>Durchmesser</b> genommen. Du brauchst den Radius.']]), tipps: ['Volumen = Grundfläche mal Höhe', `Grundfläche: 3,14 · ${r} · ${r}. Dann mal ${h}.`], lob: `Pi · ${r * r} · ${h} ist ungefähr ${rund(v)}.`, loesung: `3,14 · ${r} · ${r} · ${h}, das sind ungefähr <b>${rund(v)}</b> cm³.` });
};
const etikett = () => wahl({ video: [44.2, 87], q: '🥫 Du löst das Etikett von einer Dose und legst es flach hin. Es ist ein Rechteck.<br><b>Wie breit ist es?</b>', bild: dose('r', 'h'), r: 'So breit wie der Umfang', falsch: [['So breit wie der Durchmesser', 'Das Etikett geht einmal ganz <b>herum</b>.'], ['So breit wie die Höhe', 'Die Höhe ist die andere Seite vom Rechteck.']], tipps: ['Probier es mit einer Dose und Papier aus.'], lob: 'Einmal herum: Pi · d.', loesung: '<b>So breit wie der Umfang.</b> Es geht einmal herum.' });
VCB.chat('1-kreis-zylinder', {
  teile: [
    { t: 'Der Umfang', video: [0, 26.9], weiter: ['2-umfang-berechnen.html', 'Umfang berechnen'], fragen: [passt, umfang] },
    { t: 'Die Fläche', video: [26.9, 44.2], weiter: ['3-torte-umlegen.html', 'Torte umlegen'], fragen: [radius, torte, flaeche] },
    { t: 'Der Zylinder', video: [44.2, 87], weiter: ['8-volumen-zylinder.html', 'Volumen vom Zylinder'], fragen: [volumen, etikett] },
  ],
  lexikon: [[/\bpi\b|π/, '<b>Pi</b> ist ungefähr 3,14. So oft passt der Durchmesser in den Umfang.'], [/umfang/, '<b>Umfang</b> = Pi mal Durchmesser.'], [/radius|durchmesser/, 'Der <b>Radius</b> geht von der Mitte zum Rand. Der <b>Durchmesser</b> ist doppelt so lang.'], [/zylinder|volumen/, '<b>Volumen</b> vom Zylinder: Pi · r · r · h.'], [/flaeche|kreis/, '<b>Fläche</b> vom Kreis: Pi · r · r.']],
});
})();
