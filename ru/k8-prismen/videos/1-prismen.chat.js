/* Fragen für den Chat zum Video „Prismen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, zahl, wahl, tipp, abc, form, stapel, DREIECKSPRISMA } = VCB;
const nicht = (r, l) => l.filter((x, i) => x[0] !== r && l.findIndex(y => y[0] === x[0]) === i);
const welches = () => {
  const p = einer(['Dreiecksprisma', 'Quader', 'Würfel']), k = mische([p, ...mische(['Pyramide', 'Kegel', 'Kugel']).slice(0, 2)]), z = n => n === 'Dreiecksprisma' ? DREIECKSPRISMA() : form(n);
  return tipp({ video: [0, 19.3], q: '<b>Welcher Körper ist ein Prisma?</b> Tippe ihn an.', bild: abc(k.map(n => [n, z(n)])), r: p, nah: w => ({ Pyramide: 'Die <b>Pyramide</b> läuft spitz zu. Wo ist die zweite gleiche Fläche?', Kegel: 'Der <b>Kegel</b> läuft spitz zu. Wo ist die zweite gleiche Fläche?', Kugel: 'Die <b>Kugel</b> ist überall rund. Du brauchst zwei gleiche Flächen.' })[w], tipps: ['Denk an ein Brot: Jede Scheibe sieht gleich aus. 🍞'], lob: `Das ist ein ${p}.`, loesung: `Der ${p} hat zwei gleiche Flächen, die parallel liegen.`.replace('Der Dreiecksprisma', 'Das Dreiecksprisma') });
};
const zelt = () => {
  const [t, r, a, b] = einer([['⛺ Ein Zelt ist ein Prisma', 'Das Dreieck', 'Das Rechteck am Boden', 'Das schräge Dach'], ['🍫 Eine dreieckige Schokoladenpackung ist ein Prisma', 'Das Dreieck', 'Das Rechteck unten', 'Der Schriftzug an der Seite']]);
  return wahl({ video: [0, 19.3], q: `${t}.<br><b>Was ist die Grundfläche?</b>`, r, falsch: [[a, 'Die Grundfläche muss nicht unten liegen. Welche Fläche gibt es <b>vorne und hinten</b> gleich?'], [b, 'Schneide in Gedanken Scheiben ab. Welche Form haben sie?']], tipps: ['Welche Fläche gibt es zweimal, vorne und hinten?'], lob: 'Vorne und hinten ist es gleich.', loesung: `<b>${r}.</b> Es ist vorne und hinten gleich.` });
};
const S = () => { let a, b, c; do { a = zuf(2, 5); b = zuf(2, 4); c = zuf(2, 5); } while (a === b || a * b === b * c); return [a, b, c]; };
const schicht = () => {
  const [a, b, c] = S(), r = a * b;
  return zahl({ video: [19.3, 48], q: `Der Quader ist ${a} Würfel lang und ${b} Würfel tief.<br><b>Wie viele Würfel sind in einer Schicht?</b>`, bild: stapel(a, b, c), r, nah: nicht(r, [[r * c, 'So viele sind es <b>insgesamt</b>.'], [a + b, 'Rechne lang <b>mal</b> tief.'], [a, 'Das ist nur die erste <b>Reihe</b>.'], [a * c, 'Das ist die Fläche von <b>vorne</b>.']]), tipps: ['Schau von oben drauf.', `${b} Reihen mit je ${a}`], lob: `${a} · ${b} = ${r}.`, loesung: `${a} · ${b} = <b>${r}</b> Würfel.` });
};
const alle = () => {
  const [a, b, c] = S(), g = a * b, r = g * c;
  return zahl({ video: [19.3, 48], q: `In einer Schicht sind ${g} Würfel. Es sind ${c} Schichten.<br><b>Wie viele Würfel sind es zusammen?</b>`, bild: stapel(a, b, c), r, nah: nicht(r, [[g + c, 'Jede Schicht hat wieder <b>' + g + '</b> Würfel.'], [g, 'Das ist erst <b>eine</b> Schicht.']]), tipps: [`${c}-mal die gleiche Schicht`], lob: `${g} · ${c} = ${r}.`, loesung: `${g} · ${c} = <b>${r}</b> Würfel.` });
};
const volumen = () => {
  const g = zuf(6, 30), h = zuf(3, 10), r = g * h;
  return zahl({ video: [19.3, 48], q: `Ein Prisma hat die Grundfläche <b>${g} cm²</b> und die Höhe <b>${h} cm</b>.<br><b>Wie groß ist das Volumen?</b> (in cm³)`, r, nah: nicht(r, [[g + h, 'Rechne Grundfläche <b>mal</b> Höhe.'], [2 * g + h, 'Für das Volumen brauchst du nur Grundfläche mal Höhe.'], [r / 2, 'Die Grundfläche ist schon fertig. Du musst nicht halbieren.']]), tipps: ['Volumen = Grundfläche mal Höhe', `${g} · ${h}`], lob: 'Das klappt bei jedem Prisma.', loesung: `${g} · ${h} = <b>${r}</b> cm³.` });
};
const mantel = () => {
  const [a, b, c] = einer([[3, 4, 5], [6, 8, 10], [5, 5, 6], [4, 4, 4], [5, 12, 13]]), h = einer([2, 5, 10]), u = a + b + c, r = u * h;
  return zahl({ video: [48, 70], q: `Die Grundfläche ist ein Dreieck mit den Seiten ${a} cm, ${b} cm und ${c} cm. Das Prisma ist ${h} cm hoch.<br><b>Wie groß ist der Mantel?</b> (in cm²)`, r, nah: nicht(r, [[u, `Das ist der <b>Umfang</b>. Jetzt noch mal die Höhe.`], [a * b * c, 'Die Seiten liegen <b>nebeneinander</b>. Zähle sie zusammen.'], [a * h, 'Das ist nur <b>eine</b> Seite.']]), tipps: ['Der Mantel ist ein langes Rechteck. So lang wie der Umfang.', `Umfang: ${u} cm. Dann mal ${h}.`], lob: `Umfang ${u} cm mal Höhe ${h} cm.`, loesung: `(${a} + ${b} + ${c}) · ${h} = <b>${r}</b> cm².` });
};
const oberflaeche = () => {
  const g = zuf(4, 12), m = zuf(5, 12) * 10, r = 2 * g + m;
  return zahl({ video: [48, 70], q: `Der Mantel ist <b>${m} cm²</b> groß, die Grundfläche <b>${g} cm²</b>.<br><b>Wie groß ist die ganze Oberfläche?</b> (in cm²)`, r, nah: nicht(r, [[g + m, 'Vorne und hinten! Die Grundfläche gibt es <b>zweimal</b>.'], [g * m, 'Zähle alle Flächen <b>zusammen</b>.'], [m, 'Es fehlen noch die beiden Grundflächen.']]), tipps: ['Wie oft gibt es die Grundfläche?', `${m} + ${g} + ${g}`], lob: `${m} + 2 · ${g} = ${r}.`, loesung: `${m} + 2 · ${g} = <b>${r}</b> cm².` });
};
const aussen = () => {
  const [t, v] = einer([['🐠 Wasser in ein Aquarium füllen', 1], ['🎁 Ein Geschenk einpacken', 0], ['⛺ Stoff für ein Zelt mit Boden kaufen', 0], ['🏖️ Sand in einen Kasten schütten', 1]]);
  return wahl({ video: [48, 70], q: `${t}.<br><b>Was rechnest du aus?</b>`, r: v ? 'Volumen' : 'Oberfläche', fest: ['Volumen', 'Oberfläche'], falsch: [[v ? 'Oberfläche' : 'Volumen', v ? 'Es geht um das, was <b>hineinpasst</b>.' : 'Es geht um das, was <b>außen herum</b> ist.']], tipps: ['Geht es um innen oder um außen?'], lob: v ? 'Was passt hinein? Volumen.' : 'Was ist außen herum? Oberfläche.', loesung: `<b>${v ? 'Volumen' : 'Oberfläche'}.</b> Es geht um ${v ? 'innen' : 'außen'}.` });
};
VCB.chat('1-prismen', {
  teile: [
    { t: 'Woran erkennst du ein Prisma?', video: [0, 19.3], weiter: ['1-prisma-oder-nicht.html', 'Prisma oder nicht?'], fragen: [welches, zelt] },
    { t: 'Schicht für Schicht', video: [19.3, 48], weiter: ['8-schicht-fuer-schicht.html', 'Schicht für Schicht'], fragen: [schicht, alle, volumen] },
    { t: 'Klapp es auf', video: [48, 70], weiter: ['4-mantel-ausrollen.html', 'Mantel ausrollen'], fragen: [mantel, oberflaeche, aussen] },
  ],
  lexikon: [[/mantel/, 'Der <b>Mantel</b> sind alle Rechtecke zusammen: Umfang mal Höhe.'], [/grundflaeche/, 'Die <b>Grundfläche</b> gibt es zweimal, vorne und hinten gleich.'], [/oberflaeche/, '<b>Oberfläche</b>: zwei Grundflächen und der Mantel.'], [/volumen/, '<b>Volumen</b>: Grundfläche mal Höhe.'], [/prisma|prismen/, 'Ein <b>Prisma</b> hat zwei gleiche Flächen, die parallel liegen. Dazwischen sind Rechtecke.']],
});
})();
