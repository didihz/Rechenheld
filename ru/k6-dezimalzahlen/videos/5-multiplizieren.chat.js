/* Fragen für den Chat zum Video 5 „Multiplizieren“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, komma, zahl, wahl, malfeld } = VCB;
const f = v => +v.toFixed(4), klein = () => { let a, b; do { a = zuf(3, 9); b = zuf(2, 8); } while (a * b % 10 === 0 || a * b < 10); return [a, b]; };
const schaetzen = () => {
  const [a, b] = klein();
  return wahl({ video: [0, 39], q: `0,${a} · 0,${b}<br><b>Was kommt heraus?</b>`, r: `Weniger als 0,${a}`, fest: [`Weniger als 0,${a}`, `Genau 0,${a}`, `Mehr als 0,${a}`], falsch: [[`Mehr als 0,${a}`, `Du nimmst nur einen <b>Teil</b> von 0,${a}. Wird es dann mehr?`], [`Genau 0,${a}`, `Das wäre 0,${a} · <b>1</b>.`]], tipps: [`0,${b} ist weniger als 1. Du nimmst also nicht alles.`], lob: 'Mal eine Zahl unter 1 macht das Ergebnis kleiner.', loesung: `<b>Weniger als 0,${a}.</b> Du nimmst nur einen Teil davon:` + malfeld(a, b) });
};
const feld = () => {
  const [a, b] = klein(), r = f(a * b / 100);
  return zahl({ video: [17.2, 39], q: `Das ganze Feld ist 1. Es sind ${a} Streifen nach rechts und ${b} nach oben gefärbt.<br><b>0,${a} · 0,${b} = ?</b>`, bild: malfeld(a, b), r, nah: [[f(a * b / 10), 'Es ist weniger als ein ganzes Feld. Zähle die Kästchen von <b>100</b>.'], [a * b, 'So viele Kästchen sind es. Wie viele von <b>100</b>?'], [f((a + b) / 10), 'Das war plus. Rechne <b>mal</b>.']], tipps: ['Wie viele Kästchen sind gefärbt?', `${a} · ${b} = ${a * b} von 100 Kästchen.`], lob: `${a * b} von 100 Kästchen.`, loesung: `${a} · ${b} = ${a * b} von 100 Kästchen: <b>${komma(r)}</b>.` });
};
const S = () => einer([[1, 1], [1, 1], [2, 1], [1, 0], [2, 0]]);
const zif = n => { let x; do x = zuf(n > 1 ? 11 : 2, n > 1 ? 99 : 9); while (x % 10 === 0); return x; };
const stellen = () => {
  const [p, q] = S(), a = f((p === 2 ? zuf(1, 5) * 100 + zif(2) : zuf(1, 5) * 10 + zif(1)) / 10 ** p), b = f(q ? (zuf(1, 5) * 10 + zif(1)) / 10 : zuf(2, 9));
  return zahl({ video: [39, 53], q: `${komma(a)} · ${komma(b)}<br><b>Wie viele Stellen nach dem Komma bekommt das Ergebnis?</b>`, r: p + q, nah: [[Math.max(p, q), 'Zähle die Stellen von <b>beiden</b> Zahlen zusammen.']].filter(x => x[0] !== p + q), tipps: ['Zähle bei beiden Zahlen die Stellen nach dem Komma.', `${komma(a)}: ${p} ${p > 1 ? 'Stellen' : 'Stelle'}. ${komma(b)}: ${q || 'keine'} ${q === 1 ? 'Stelle' : 'Stellen'}.`], lob: `${p} + ${q} = ${p + q}.`, loesung: `${p} + ${q} = <b>${p + q}</b>.` });
};
const kommaSetzen = () => {
  let x, y; do { x = zuf(12, 48); y = zuf(12, 29); } while (x % 10 === 0 || y % 10 === 0 || x * y % 10 === 0);
  const n = x * y, u = Math.round(x / 10) * Math.round(y / 10);
  return wahl({ video: [53, 82.8], q: `${x} · ${y} = ${n}<br><b>Wie viel ist dann ${komma(x / 10)} · ${komma(y / 10)}?</b>`, r: komma(n / 100, 2), falsch: [[komma(n / 10, 1), `Überschlag: ${Math.round(x / 10)} · ${Math.round(y / 10)} = ${u}. Das ist viel zu viel.`], [komma(n / 1000, 3), `Überschlag: ${Math.round(x / 10)} · ${Math.round(y / 10)} = ${u}. Das ist viel zu wenig.`]], tipps: ['Zähle die Stellen von beiden Zahlen: 1 + 1.', `Setze das Komma so, dass <b>2 Stellen</b> dahinter stehen.`], lob: `2 Stellen nach dem Komma. Überschlag: ${Math.round(x / 10)} · ${Math.round(y / 10)} = ${u}. Passt!`, loesung: `<b>${komma(n / 100, 2)}</b>. 1 Stelle + 1 Stelle = 2 Stellen.` });
};
const allein = () => {
  let x, y; do { x = zuf(11, 25); y = einer([11, 12, 13, 14, 15]); } while (x % 10 === 0 || x * y % 10 === 0);
  const r = f(x * y / 100);
  return zahl({ video: [53, 92.9], q: `Rechne im Heft: <b>${komma(x / 10)} · ${komma(y / 10)} = ?</b> ✏️`, r, nah: [[x * y, 'Die Ziffern stimmen! Setze jetzt das <b>Komma</b>.'], [f(x * y / 10), 'Die Ziffern stimmen! Zähle die Stellen von <b>beiden</b> Zahlen.'], [f(Math.floor(x / 10) * Math.floor(y / 10) + (x % 10) * (y % 10) / 100), `Rechne ${x} · ${y} vollständig: erst mal 10, dann mal ${y - 10}.`]], tipps: [`Rechne zuerst ohne Komma: ${x} · ${y}.`, `${x} · 10 = ${x * 10} und ${x} · ${y - 10} = ${x * (y - 10)}. Zusammen? Dann 2 Stellen abtrennen.`], lob: `${x} · ${y} = ${x * y}, dann 2 Stellen: ${komma(r)}.`, loesung: `${x} · ${y} = ${x * y}. Mit 2 Stellen nach dem Komma: <b>${komma(r)}</b>.` });
};
const preis = () => {
  const [w, i, p] = einer([['Hefte', '📓', .8], ['Brötchen', '🥨', .6], ['Äpfel', '🍎', .7], ['Stifte', '✏️', .9]]), n = zuf(3, 9), r = f(n * p);
  return zahl({ video: [39, 92.9], q: `${i} ${n} ${w} kosten je ${komma(p, 2)} €.<br><b>Wie viel € sind das zusammen?</b>`, r, nah: [[f(n * p * 10), `Rechne nach: ${n}-mal weniger als 1 €. Kann das so viel sein?`], [f(r / 10), 'Das ist weniger als ein Stück kostet.'], [f(n + p), 'Rechne <b>mal</b>, nicht plus.']], tipps: [`Rechne ohne Komma: ${n} · ${Math.round(p * 10)}.`, `${n * Math.round(p * 10)} Zehntel. Setze das Komma.`], lob: `${n} · ${komma(p)} = ${komma(r)}.`, loesung: `${n} · ${komma(p)} = <b>${komma(r)}</b>.` });
};
VCB.chat('5-multiplizieren', {
  teile: [
    { t: 'Größer oder kleiner?', video: [0, 39], weiter: ['7-komma-rutsche.html', 'Die Komma-Rutsche'], fragen: [schaetzen, feld] },
    { t: 'Das Komma setzen', video: [39, 92.9], weiter: ['8-dem-komma-auf-der-spur.html', 'Dem Komma auf der Spur'], fragen: [stellen, kommaSetzen, preis, allein] },
  ],
  lexikon: [[/ueberschlag/, 'Beim <b>Überschlag</b> rechnest du mit gerundeten Zahlen. So merkst du, ob das Komma stimmt.'], [/stelle/, 'Zähle bei <b>beiden</b> Zahlen die Stellen nach dem Komma und rechne sie zusammen.'], [/komma|\bmal\b|multiplizier|rechne/, 'Rechne zuerst <b>ohne</b> Komma. Zähle dann die Stellen von beiden Zahlen und setze das Komma.']],
});
})();
