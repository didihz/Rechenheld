/* Fragen für den Chat zum Video „Der Satz des Pythagoras“. Aufbau: siehe ../../video-chat.js */
(() => {
const { einer, zahl, wahl, tipp, rechtwinklig } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);

const TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]];
const hypo = () => tipp({ video: [0, 19.3], q: '<b>Tippe die Hypotenuse an.</b>', bild: rechtwinklig([], { tippen: true, gedreht: einer([true, false]) }), r: 'h', nah: () => 'Das ist eine <b>Kathete</b>. Sie liegt direkt am rechten Winkel.', tipps: ['Such zuerst den rechten Winkel.', 'Die Hypotenuse liegt dem rechten Winkel <b>gegenüber</b>.'], lob: 'Sie liegt gegenüber vom rechten Winkel.', loesung: 'Die <b>Hypotenuse</b> liegt gegenüber vom rechten Winkel. Sie ist die längste Seite.' });
const gilt = () => {
  const [t, ok] = einer([['90°, 60° und 30°', 1], ['80°, 60° und 40°', 0], ['90°, 45° und 45°', 1], ['100°, 50° und 30°', 0], ['60°, 60° und 60°', 0]]);
  return wahl({ video: [0, 19.3], q: `Ein Dreieck hat die Winkel <b>${t}</b>.<br><b>Gilt hier der Satz des Pythagoras?</b>`, r: ok ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ok ? 'Nein' : 'Ja', 'Der Satz gilt nur mit einem <b>rechten Winkel</b>.']], tipps: ['Gibt es einen Winkel mit 90°?'], lob: ok ? 'Es hat einen rechten Winkel.' : 'Es fehlt der rechte Winkel.', loesung: ok ? '<b>Ja.</b> Es hat einen rechten Winkel.' : '<b>Nein.</b> Es hat keinen rechten Winkel.' });
};
const quadrate = () => {
  const [a, b, c] = einer(TR.slice(0, 5));
  return zahl({ video: [19.3, 38.5], q: `Das Quadrat an einer Kathete hat <b>${a * a}</b> Kästchen, das andere <b>${b * b}</b>.<br><b>Wie viele hat das große Quadrat an der Hypotenuse?</b>`, r: c * c, nah: nicht(c * c, [[b * b - a * a, 'Das große Quadrat ist so groß wie <b>beide zusammen</b>.'], [c, 'Das ist die <b>Seite</b>. Gesucht sind die Kästchen.']]), tipps: ['Die beiden kleinen Quadrate zusammen sind so groß wie das große.'], lob: `${a * a} + ${b * b} = ${c * c}.`, loesung: `${a * a} + ${b * b} = <b>${c * c}</b>.` });
};
const seite = () => {
  const c = einer(TR)[2];
  return zahl({ video: [19.3, 38.5], q: `Das große Quadrat hat <b>${c * c}</b> Kästchen.<br><b>Wie lang ist seine Seite?</b>`, r: c, nah: nicht(c, [[c * c / 2, 'Nicht halbieren. Zieh die <b>Wurzel</b>.'], [c * c / 4, 'Zieh die <b>Wurzel</b>. Welche Zahl mal sich selbst?']]), tipps: [`Welche Zahl mal sich selbst ist ${c * c}?`], lob: `${c} · ${c} = ${c * c}.`, loesung: `Die Wurzel aus ${c * c} ist <b>${c}</b>.` });
};
const plusMinus = () => {
  const [a, b, c] = einer(TR), k = einer([0, 1]);
  return wahl({ video: [38.5, 82], q: '<b>Welche Rechnung passt?</b>', bild: k ? rechtwinklig([a + ' cm', '?', c + ' cm']) : rechtwinklig([b + ' cm', a + ' cm', '?']), r: k ? `${c}² − ${a}²` : `${b}² + ${a}²`, falsch: [[k ? `${c}² + ${a}²` : `${b}² − ${a}²`, k ? 'Eine <b>Kathete</b> fehlt. Sie ist kürzer als die Hypotenuse.' : 'Die <b>Hypotenuse</b> fehlt. Sie ist die längste Seite.'], [k ? `${c} − ${a}` : `${b} + ${a}`, 'Rechne mit den <b>Quadraten</b> der Seiten.']], tipps: ['Welche Seite fehlt: Hypotenuse oder Kathete?', 'Hypotenuse fehlt: plus. Kathete fehlt: minus.'], lob: k ? 'Eine Kathete fehlt, also minus.' : 'Die Hypotenuse fehlt, also plus.', loesung: k ? `Eine Kathete fehlt, also minus: <b>${c}² − ${a}²</b>.` : `Die Hypotenuse fehlt, also plus: <b>${b}² + ${a}²</b>.` });
};
const lang = () => {
  const [a, b, c] = einer(TR);
  return zahl({ video: [38.5, 82], q: '<b>Wie lang ist die Hypotenuse?</b> (in cm)', bild: rechtwinklig([b + ' cm', a + ' cm', '?']), r: c, nah: nicht(c, [[c * c, 'Fast fertig. Zieh noch die <b>Wurzel</b>.'], [a + b, 'Rechne mit den <b>Quadraten</b>. Der schräge Weg ist kürzer.'], [b - a, 'Die Hypotenuse ist die <b>längste</b> Seite.']]), tipps: [`${a} · ${a} = ${a * a} und ${b} · ${b} = ${b * b}. Zähle zusammen.`, `Zieh die Wurzel aus ${c * c}.`], lob: `${a * a} + ${b * b} = ${c * c}, Wurzel: ${c}.`, loesung: `${a * a} + ${b * b} = ${c * c}. Die Wurzel ist <b>${c}</b>.` });
};
const leiter = () => {
  const [a, b, c] = einer([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
  return zahl({ video: [38.5, 82], q: `🪜 Eine Leiter ist <b>${c} m</b> lang. Sie steht <b>${a} m</b> von der Wand weg.<br><b>Wie viele Meter hoch reicht sie?</b>`, bild: rechtwinklig([a + ' m', '?', c + ' m']), r: b, nah: nicht(b, [[b * b, 'Fast fertig. Zieh noch die <b>Wurzel</b>.'], [c - a, 'Rechne mit den <b>Quadraten</b> der Seiten.'], [c * c + a * a, 'Die Leiter ist die Hypotenuse. Eine Kathete fehlt, also <b>minus</b>.']]), tipps: ['Die Leiter ist die Hypotenuse. Eine Kathete fehlt.', `${c * c} − ${a * a} = ${b * b}. Zieh die Wurzel.`], lob: `${c * c} − ${a * a} = ${b * b}, Wurzel: ${b}.`, loesung: `${c * c} − ${a * a} = ${b * b}. Die Wurzel ist <b>${b}</b>.` });
};
VCB.chat('1-pythagoras', {
  teile: [
    { t: 'Die Namen der Seiten', video: [0, 19.3], weiter: ['1-laengste-seite.html', 'Die längste Seite'], fragen: [hypo, gilt] },
    { t: 'Drei Quadrate', video: [19.3, 38.5], weiter: ['2-drei-quadrate.html', 'Drei Quadrate'], fragen: [quadrate, seite] },
    { t: 'Zurück zur Leiter', video: [38.5, 82], weiter: ['6-pythagoras-alltag.html', 'Pythagoras im Alltag'], fragen: [plusMinus, lang, leiter] },
  ],
  lexikon: [[/hypotenuse/, 'Die <b>Hypotenuse</b> liegt gegenüber vom rechten Winkel. Sie ist die längste Seite.'], [/kathete/, 'Die <b>Katheten</b> sind die beiden Seiten am rechten Winkel.'], [/wurzel/, 'Die <b>Wurzel</b> aus 25 ist 5, denn 5 · 5 = 25.'], [/pythagoras|satz|formel/, '<b>Satz des Pythagoras</b>: a² + b² = c². Hypotenuse fehlt: plus. Kathete fehlt: minus.']],
});
})();
