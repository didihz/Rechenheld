/* Fragen für den Chat zum Video 2 „Vergleichen und Ordnen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, wahl, tipp, karten, hundert, rechnung, strahl } = VCB;
// e,a ist größer als e,bc
const paar = () => { const e = zuf(1, 8), b = zuf(1, 7), a = zuf(b + 1, 9), c = zuf(1, 9); return { e, a, b, c, g: `${e},${a}`, k: `${e},${b}${c}` }; };
const weit = () => {
  const p = paar();
  return wahl({ video: [0, 49.4], q: `✈️ Adas Flieger: ${p.g} m. Bens Flieger: ${p.k} m.<br><b>Wer hat gewonnen?</b>`, r: 'Ada', fest: ['Ada', 'Ben'], falsch: [['Ben', `${p.b}${p.c} sieht größer aus als ${p.a}. Aber es sind ${p.b} Zehntel und ${p.a} Zehntel.`]], tipps: ['Mach beide Zahlen <b>gleich lang</b>.', `Ada: ${p.g}0 m<br>Ben: ${p.k} m`], lob: `${p.g}0 ist mehr als ${p.k}.`, loesung: `<b>Ada</b>:<br>` + rechnung(`${p.g}0\n${p.k}`) });
};
const nullen = () => {
  const p = paar();
  return wahl({ video: [31, 49.4], q: `<b>Welche Zahl ist genauso groß wie ${p.g}?</b>`, r: `${p.g}0`, falsch: [[`${p.e},0${p.a}`, `Hier wurden aus ${p.a} Zehnteln nur ${p.a} Hundertstel.`], [`${p.e}0,${p.a}`, 'Hier stehen vorne viel mehr Ganze.']], tipps: ['Wo darf eine Null dazu, ohne etwas zu ändern?', `${p.a} Zehntel = ${p.a}0 Hundertstel`], lob: 'Eine Null ganz <b>hinten</b> ändert nichts.', loesung: `<b>${p.g}0</b>. Eine Null ganz hinten ändert nichts.` });
};
const stelle = () => {
  const [e, z, a, b] = mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), zehn = Math.random() < .5, x = `${e},${z}${a}`, y = zehn ? `${e},${b}${a}` : `${e},${z}${b}`, S = ['Einer', 'Zehntel', 'Hundertstel'], r = zehn ? 'Zehntel' : 'Hundertstel';
  return wahl({ video: [49.4, 66.6], q: `Vergleiche von links:<br>${rechnung(x + '\n' + y)}<br><b>Welche Stelle entscheidet?</b>`, r, fest: S, falsch: S.filter(s => s !== r).map(s => [s, s === 'Hundertstel' ? 'So weit musst du nicht. Es gibt <b>vorher</b> schon einen Unterschied.' : `Die ${s} sind gleich. Geh eine Stelle weiter.`]), tipps: ['Geh von <b>links</b> nach rechts. Wo sind die Ziffern zum ersten Mal verschieden?'], lob: 'Die erste andere Stelle zählt.', loesung: `Die <b>${r}</b>. Alles davor ist gleich.` });
};
const groesste = () => {
  const e = zuf(1, 8), [a, b, c] = mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((x, y) => y - x), h = zuf(1, 9), w = mische([[`${e},${a}`, e + a / 10], [`${e},${b}${h}`, e + b / 10 + h / 100], [`${e},0${c}`, e + c / 100]]), max = Math.max(...w.map(x => x[1]));
  return tipp({ video: [49.4, 85.3], q: '<b>Welche Zahl ist am größten?</b> Tippe sie an.', bild: karten(w.map(x => x[0]), { tippen: true }), r: w.findIndex(x => x[1] === max), nah: i => `Vergleiche die <b>Zehntel</b>: Bei ${w[i][0]} sind es ${w[i][0][2]}.`, tipps: ['Die Einer sind gleich. Schau auf die <b>Zehntel</b>.', 'Mach alle Zahlen gleich lang: ' + w.map(x => komma(x[1], 2)).join(', ')], lob: `Sie hat die meisten Zehntel.`, loesung: `Es ist <b>${e},${a}</b>. Sie hat die meisten Zehntel.` });
};
const ordnen = () => {
  const e = zuf(1, 8), a = zuf(1, 8), x = `${e},0${a}`, y = `${e},${a}`, z = `${e},${a}${zuf(1, 9)}`, s = l => l.join(' < ');
  return wahl({ video: [66.6, 85.3], q: `<b>Ordne von klein nach groß: ${mische([x, y, z]).join(' und ')}.</b>`, r: s([x, y, z]), falsch: [[s([y, x, z]), `Schau auf die Zehntel: ${y} hat ${a}, ${x} hat <b>0</b>.`], [s([z, y, x]), 'Das ist von groß nach klein.']], tipps: ['Schreibe sie untereinander und fülle mit Nullen auf.', rechnung([x, y + '0', z].join('\n'))], lob: `Mit Null: ${x} < ${y}0 < ${z}.`.replace(/</g, '&lt;'), loesung: `<b>${s([x, y, z]).replace(/</g, '&lt;')}</b>.` });
};
const dazwischen = () => {
  const e = zuf(1, 8), a = zuf(1, 8), h = zuf(1, 9);
  return { art: 'zahl', r: e + a / 10 + h / 100, video: [49.4, 85.3], q: `Knobelfrage: <b>Finde eine Zahl zwischen ${e},${a} und ${e},${a + 1}.</b>`, pruefe: n => n > e + a / 10 + 1e-9 && n < e + (a + 1) / 10 - 1e-9 || (n > e + 1 || n < e ? 'Vor dem Komma muss die ' + e + ' stehen.' : 'Knapp daneben! Hänge an beide Zahlen eine <b>Null</b> an.'), tipps: ['Hänge an beide Zahlen eine Null an.', `${e},${a}0 und ${e},${a + 1}0. Was liegt dazwischen?`], lob: `Zwischen ${e},${a}0 und ${e},${a + 1}0 ist viel Platz.`, loesung: `Zum Beispiel <b>${e},${a}5</b>:` + strahl(10, i => i === 0 ? `${e},${a}` : i === 10 ? `${e},${a + 1}` : '', { pfeil: 5, frage: `${e},${a}5` }) };
};
VCB.chat('2-vergleichen-ordnen', {
  teile: [
    { t: 'Gleich lang machen', video: [0, 49.4], weiter: ['4-weitsprung.html', 'Wer springt am weitesten?'], fragen: [weit, nullen] },
    { t: 'Von links vergleichen', video: [49.4, 95.3], weiter: ['4-weitsprung.html', 'Wer springt am weitesten?'], fragen: [stelle, groesste, ordnen, dazwischen] },
  ],
  lexikon: [[/null/, 'Eine Null ganz <b>hinten</b> ändert nichts: 4,6 = 4,60.'], [/zehntel|hundertstel|stelle|komma/, 'Nach dem Komma kommen zuerst die <b>Zehntel</b>, dann die <b>Hundertstel</b>.'], [/vergleich|groesser|kleiner|ordne/, 'Mach die Zahlen gleich lang. Vergleiche dann von <b>links</b>. Die erste andere Stelle entscheidet.']],
});
})();
