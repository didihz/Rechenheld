/* Fragen für den Chat zum Video „Pythagoras: plus oder minus?“ (Klasse 10A). Aufbau: siehe ../../video-chat.js */
(() => {
const { einer, zahl, wahl, tipp, rechtwinklig } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);
const V1 = [0, 20], V2 = [20, 41.3], V3 = [41.3, 82.8];
const TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];

const hypo = () => tipp({ video: V1, q: '<b>Tippe die Hypotenuse an.</b>', bild: rechtwinklig([], { tippen: true, gedreht: einer([true, false]) }), r: 'h', nah: () => 'Das ist eine <b>Kathete</b>. Sie liegt direkt am rechten Winkel.', tipps: ['Such zuerst den rechten Winkel.', 'Die Hypotenuse liegt dem rechten Winkel <b>gegenüber</b>.'], lob: 'Sie liegt gegenüber vom rechten Winkel.', loesung: 'Die <b>Hypotenuse</b> liegt gegenüber vom rechten Winkel.' });
const laengste = () => {
  const [a, b, c] = einer(TR);
  return zahl({ video: V1, q: `Ein rechtwinkliges Dreieck hat die Seiten <b>${b} cm, ${c} cm und ${a} cm</b>.<br><b>Wie lang ist die Hypotenuse?</b> (in cm)`, r: c, nah: [[a, 'Die Hypotenuse ist die <b>längste</b> Seite.'], [b, 'Die Hypotenuse ist die <b>längste</b> Seite.']], tipps: ['Du musst nichts rechnen.', 'Die Hypotenuse ist die längste Seite.'], lob: 'Sie ist immer die längste Seite.', loesung: `Die längste Seite ist <b>${c}</b> cm.` });
};
const plusMinus = () => {
  const [a, b, c] = einer(TR), k = einer([0, 1]);
  return wahl({ video: k ? V3 : V2, q: '<b>Plus oder minus?</b>', bild: k ? rechtwinklig([a + ' cm', '?', c + ' cm']) : rechtwinklig([b + ' cm', a + ' cm', '?']), r: k ? `${c}² − ${a}²` : `${b}² + ${a}²`, falsch: [[k ? `${c}² + ${a}²` : `${b}² − ${a}²`, k ? 'Eine <b>Kathete</b> fehlt. Sie ist kürzer als die Hypotenuse.' : 'Die <b>Hypotenuse</b> fehlt. Sie ist die längste Seite.']], tipps: ['Welche Seite fehlt: Hypotenuse oder Kathete?', 'Hypotenuse fehlt: plus. Kathete fehlt: minus.'], lob: k ? 'Eine Kathete fehlt, also minus.' : 'Die Hypotenuse fehlt, also plus.', loesung: k ? `Eine Kathete fehlt, also minus: <b>${c}² − ${a}²</b>.` : `Die Hypotenuse fehlt, also plus: <b>${b}² + ${a}²</b>.` });
};
const wiese = () => {
  const [a, b, c] = einer([[30, 40, 50], [50, 120, 130], [90, 120, 150]]);
  return zahl({ video: V2, q: `🌼 Eine Wiese ist <b>${b} m</b> lang und <b>${a} m</b> breit. Du gehst quer von Ecke zu Ecke.<br><b>Wie lang ist dein Weg?</b> (in m)`, bild: rechtwinklig([b + ' m', a + ' m', '?']), r: c, nah: nicht(c, [[c * c, 'Fast fertig. Zieh noch die <b>Wurzel</b>.'], [a + b, 'So lang ist der Weg <b>außen herum</b>.']]), tipps: [`${a}² + ${b}² = ${a * a} + ${b * b}`, `Zieh die Wurzel aus ${c * c}.`], lob: `${a * a} + ${b * b} = ${c * c}, Wurzel: ${c}.`, loesung: `${a * a} + ${b * b} = ${c * c}. Die Wurzel ist <b>${c}</b>.` });
};
const gespart = () => {
  const [a, b, c] = einer([[30, 40, 50], [60, 80, 100], [90, 120, 150]]);
  return zahl({ video: V2, q: `Außen herum gehst du <b>${b} m</b> und dann <b>${a} m</b>. Quer sind es <b>${c} m</b>.<br><b>Wie viele Meter sparst du?</b>`, r: a + b - c, nah: [[a + b, 'Das ist der Weg <b>außen herum</b>. Zieh die Abkürzung ab.']], tipps: [`Außen herum: ${b} + ${a} = ${a + b} m`, `${a + b} − ${c}`], lob: `${a + b} − ${c} = ${a + b - c}.`, loesung: `${a + b} − ${c} = <b>${a + b - c}</b> m.` });
};
const mast = () => {
  const [a, b, c] = einer([[6, 8, 10], [9, 12, 15], [8, 15, 17]]);
  return zahl({ video: V3, q: `Ein Seil ist <b>${c} m</b> lang. Es endet <b>${a} m</b> neben dem Mast.<br><b>Wie hoch ist der Mast?</b> (in m)`, bild: rechtwinklig([a + ' m', '?', c + ' m']), r: b, nah: nicht(b, [[b * b, 'Fast fertig. Zieh noch die <b>Wurzel</b>.'], [c - a, 'Rechne mit den <b>Quadraten</b> der Seiten.'], [c * c + a * a, 'Das Seil ist die Hypotenuse. Eine Kathete fehlt, also <b>minus</b>.']]), tipps: ['Das Seil ist die Hypotenuse. Eine Kathete fehlt.', `${c * c} − ${a * a} = ${b * b}. Zieh die Wurzel.`], lob: `${c * c} − ${a * a} = ${b * b}, Wurzel: ${b}.`, loesung: `${c * c} − ${a * a} = ${b * b}. Die Wurzel ist <b>${b}</b>.` });
};
VCB.chat('2-pythagoras', {
  teile: [
    { t: 'Die längste Seite', video: V1, weiter: ['10-was-fehlt.html', 'Was fehlt? (Heft Nr. 6.1 und 6.4)'], fragen: [hypo, laengste] },
    { t: 'Die Abkürzung', video: V2, weiter: ['11-fehlende-seite.html', 'Die fehlende Seite (Heft Nr. 6.2 bis 6.5)'], fragen: [plusMinus, wiese, gespart] },
    { t: 'Der Mast', video: V3, weiter: ['12-seilbahn.html', 'Seilbahn, Abkürzung, Leiter (Heft Nr. 7.1 bis 7.4)'], fragen: [plusMinus, mast] },
  ],
  lexikon: [[/hypotenuse/, 'Die <b>Hypotenuse</b> liegt gegenüber vom rechten Winkel. Sie ist die längste Seite.'], [/kathete/, 'Die <b>Katheten</b> sind die beiden Seiten am rechten Winkel.'], [/wurzel/, 'Die <b>Wurzel</b> aus 25 ist 5, denn 5 · 5 = 25.'], [/pythagoras|satz|formel|plus|minus/, '<b>Satz des Pythagoras</b>: a² + b² = c². Hypotenuse fehlt: plus. Kathete fehlt: minus.']],
});
})();
