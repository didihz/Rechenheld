/* Fragen für den Chat zum Video „Potenzen und Wurzeln“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, zahl, wahl, rechteck } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);

const H = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'];
const falten = () => {
  const n = zuf(3, 6), r = 2 ** n;
  return zahl({ video: [0, 26.4], q: `📄 Du faltest ein Blatt ${n}-mal in der Mitte.<br><b>Wie viele Schichten sind es?</b>`, r, nah: nicht(r, [[2 * n, 'Es kommen nicht immer 2 dazu. Bei jedem Falten wird es <b>doppelt</b> so viel.'], [r / 2, 'Einmal falten fehlt noch.'], [r * 2, 'Einmal zu viel gefaltet.']]), tipps: ['Probier es mit einem Blatt aus und zähle.', '1-mal: 2 Schichten. 2-mal: 4 Schichten. Und dann?'], lob: `Kurz: 2${H[n]} = ${r}.`, loesung: `Immer verdoppeln: ${Array.from({ length: n }, (_, i) => 2 ** (i + 1)).join(', ')}. Es sind <b>${r}</b>.` });
};
const B = () => { let b, e; do { b = zuf(2, 6); e = zuf(2, 4); } while (b === e || b ** e > 300); return [b, e]; };
const kurz = () => {
  const [b, e] = B();
  return wahl({ video: [0, 26.4], q: `<b>${Array(e).fill(b).join(' · ')}</b><br><b>Wie schreibst du das kurz?</b>`, r: `${b}${H[e]}`, falsch: [[`${e}${H[b]}`, 'Unten steht die Zahl, die <b>malgenommen</b> wird.'], [`${e} · ${b}`, `Das wäre ${b} <b>plus</b> ${b} und so weiter.`]], tipps: ['Unten: welche Zahl? Oben: wie oft?'], lob: `${b} wird ${e}-mal malgenommen.`, loesung: `<b>${b}${H[e]}</b>: ${b} wird ${e}-mal malgenommen.` });
};
const potenz = () => {
  const [b, e] = B(), r = b ** e;
  return zahl({ video: [0, 26.4], q: `<b>Wie viel ist ${b}${H[e]}?</b>`, r, nah: nicht(r, [[b * e, `Nicht ${b} mal ${e}. Die kleine Zahl sagt, <b>wie oft</b> du ${b} malnimmst.`], [e ** b, 'Unten und oben sind <b>vertauscht</b>.'], [b + e, 'Hier wird <b>malgenommen</b>.']]), tipps: [`Schreibe es lang auf: ${Array(e).fill(b).join(' · ')}.`], lob: `${Array(e).fill(b).join(' · ')} = ${r}.`, loesung: `${Array(e).fill(b).join(' · ')} = <b>${r}</b>.` });
};
const seite = () => {
  const s = zuf(4, 12), a = s * s;
  return zahl({ video: [26.4, 52.5], q: `Ein Quadrat ist <b>${a} cm²</b> groß.<br><b>Wie lang ist eine Seite?</b> (in cm)`, bild: rechteck(4, 4, { innen: a + ' cm²', oben: '?' }), r: s, nah: nicht(s, [[a / 2, 'Nicht halbieren. Welche Zahl <b>mal sich selbst</b> ergibt ' + a + '?'], [a / 4, 'Du suchst nicht den Umfang. Welche Zahl <b>mal sich selbst</b> ergibt ' + a + '?']]), tipps: ['Beim Quadrat sind beide Seiten gleich lang.', `Welche Zahl mal sich selbst ist ${a}?`], lob: `${s} · ${s} = ${a}.`, loesung: `${s} · ${s} = ${a}. Die Seite ist <b>${s}</b> cm lang.` });
};
const wurzel = () => {
  const s = zuf(3, 13), a = s * s;
  return zahl({ video: [26.4, 52.5], q: `<b>Wie viel ist die Wurzel aus ${a}?</b>`, r: s, nah: nicht(s, [[a / 2, 'Wurzelziehen ist nicht <b>halbieren</b>.'], [a * a, 'Das ist das Quadrat. Die Wurzel geht den Weg <b>zurück</b>.'], [s + 1, `Rechne nach: ${s + 1} · ${s + 1}.`], [s - 1, `Rechne nach: ${s - 1} · ${s - 1}.`]]), tipps: [`Welche Zahl mal sich selbst ist ${a}?`, `Probiere: ${s - 1} · ${s - 1} = ${(s - 1) ** 2}. Zu klein.`], lob: `${s} · ${s} = ${a}.`, loesung: `Es ist <b>${s}</b>, denn ${s} · ${s} = ${a}.` });
};
const Z = () => { const k = zuf(2, 9); return [k, k * k + zuf(1, 2 * k)]; };
const zwischen = () => {
  const [k, a] = Z(), t = x => `zwischen ${x} und ${x + 1}`;
  return wahl({ video: [52.5, 82], q: `<b>Wo liegt die Wurzel aus ${a}?</b>`, r: t(k), fest: [t(k - 1), t(k), t(k + 1)], falsch: [[t(k - 1), `${k} · ${k} = ${k * k}. Das ist noch zu klein.`], [t(k + 1), `${k + 1} · ${k + 1} = ${(k + 1) ** 2}. Das ist schon zu groß.`]], tipps: ['Probiere Zahlen mal sich selbst.', `${k} · ${k} = ${k * k}`], lob: `${k} · ${k} = ${k * k} und ${k + 1} · ${k + 1} = ${(k + 1) ** 2}.`, loesung: `${k} · ${k} = ${k * k} und ${k + 1} · ${k + 1} = ${(k + 1) ** 2}. Also <b>${t(k)}</b>.` });
};
const halb = () => {
  const s = 2 * zuf(2, 6), a = s * s, ok = einer([0, 1, 0]), v = ok ? s : a / 2;
  return wahl({ video: [52.5, 82], q: `Tim sagt: Die Wurzel aus ${a} ist ${v}. 🕵️<br><b>Stimmt das?</b>`, r: ok ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ok ? 'Nein' : 'Ja', `Mach die Probe: Wie viel ist ${v} · ${v}?`]], tipps: [`Rechne ${v} mal ${v}.`], lob: ok ? `${v} · ${v} = ${a}.` : `${v} · ${v} = ${v * v}. Richtig ist ${s}.`, loesung: ok ? `<b>Ja.</b> ${v} · ${v} = ${a}.` : `<b>Nein.</b> Tim hat halbiert. Richtig ist ${s}, denn ${s} · ${s} = ${a}.` });
};
VCB.chat('1-potenzen-wurzeln', {
  teile: [
    { t: 'Potenzen', video: [0, 26.4], weiter: ['1-papier-falten.html', 'Papier falten'], fragen: [falten, kurz, potenz] },
    { t: 'Die Quadratwurzel', video: [26.4, 52.5], weiter: ['3-seite-gesucht.html', 'Seite gesucht'], fragen: [seite, wurzel] },
    { t: 'Wenn es nicht glatt aufgeht', video: [52.5, 82], weiter: ['4-zwischen-nachbarn.html', 'Zwischen Nachbarn'], fragen: [zwischen, halb] },
  ],
  lexikon: [[/basis/, 'Die <b>Basis</b> steht unten. Sie wird malgenommen.'], [/exponent|hochzahl/, 'Der <b>Exponent</b> steht oben. Er sagt, wie oft malgenommen wird.'], [/potenz|hoch/, 'Eine <b>Potenz</b> ist eine kurze Schreibweise für malnehmen: 2³ = 2 · 2 · 2.'], [/wurzel|√/, 'Die <b>Wurzel</b> macht das Quadrat rückgängig. Prüfe immer mit mal sich selbst.']],
});
})();
