/* Fragen für den Chat zum Video „Lineare Funktionen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, tipp, abc, linie, farbe, svg, graf } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);

const glas = () => {
  const s = einer([0, 1]), k = mische([['steil', 14], ['mittel', 34], ['flach', 60]]).map(([n, y]) => [n, linie(10, 80, 84, 80, '#1d2430', 2) + linie(10, 80, 10, 8, '#1d2430', 2) + (n === 'steil' ? linie(10, 80, 30, 14, farbe.R, 4) : linie(10, 80, 80, y, farbe.R, 4))]), r = s ? 'steil' : 'flach', b = s ? 26 : 96;
  return tipp({ video: [0, 17.8], q: `Drei Gläser werden gleich schnell gefüllt. Das Glas hier ist das <b>${s ? 'schmalste' : 'breiteste'}</b>. 💧<br><b>Welche Linie gehört dazu?</b>` + svg(120, 74, `<rect x="${60 - b / 2}" y="${s ? 22 : 50}" width="${b}" height="${s ? 46 : 18}" fill="#a9d3f2"/><path d="M${60 - b / 2} 6V68H${60 + b / 2}V6" fill="none" stroke="#1d2430" stroke-width="3"/>`, 'Ein Glas mit Wasser', 150), bild: abc(k), r, nah: () => `Steigt das Wasser im ${s ? 'schmalen' : 'breiten'} Glas <b>schnell</b> oder <b>langsam</b>?`, tipps: ['Probier es aus: Gieß gleich viel Wasser in ein schmales und ein breites Glas.'], lob: s ? 'Schmal: Das Wasser steigt schnell. Die Linie ist steil.' : 'Breit: Das Wasser steigt langsam. Die Linie ist flach.', loesung: s ? 'Im schmalen Glas steigt das Wasser schnell. Die Linie ist <b>steil</b>.' : 'Im breiten Glas steigt das Wasser langsam. Die Linie ist <b>flach</b>.' });
};
const G = () => { const [r, h] = einer([[2, 3], [1, 2], [2, 1], [1, 3], [4, 3], [4, 1], [2, 4]]), n = zuf(1, 3); return [r, h, n, h / r]; };
const steigung = () => {
  const [r, h, n, m] = G();
  return zahl({ video: [17.8, 35.8], q: `Geh ${r} nach rechts und ${h} nach oben.<br><b>Wie groß ist die Steigung m?</b>`, bild: graf([[m, n]], { ym: 8, sy: 1, pkt: [[0, n], [r, n + h]], dreieck: [0, n, r, h] }), r: m, nah: nicht(m, [[Math.round(r / h * 1000) / 1000, 'Andersherum: <b>hoch</b> geteilt durch <b>rechts</b>.'], [h, `Teile noch durch ${r}, die Schritte nach rechts.`], [n, 'Das ist der <b>Startwert</b>.'], [h * r, 'Rechne hoch <b>geteilt</b> durch rechts.']]), tipps: ['Steigung = hoch geteilt durch rechts', `${h} : ${r}`], lob: `${h} : ${r} = ${komma(m)}.`, loesung: `Hoch durch rechts: ${h} : ${r} = <b>${komma(m)}</b>.` });
};
const gleichung = () => {
  let r, h, n, m; do [r, h, n, m] = G(); while (m === n);
  return wahl({ video: [17.8, 35.8], q: '<b>Welche Gleichung gehört zur Geraden?</b>', bild: graf([[m, n]], { ym: 8, sy: 1, pkt: [[0, n], [r, n + h]] }), r: `y = ${komma(m)}x + ${n}`, falsch: [[`y = ${n}x + ${komma(m)}`, 'm und n sind <b>vertauscht</b>. Wo startet die Gerade?'], [`y = ${komma(m)}x`, 'Die Gerade startet nicht bei <b>0</b>.']], tipps: ['Lies zuerst den Startwert auf der y-Achse ab.', `Der Startwert ist ${n}. Er steht hinten.`], lob: `Startwert ${n}, Steigung ${komma(m)}.`, loesung: `Startwert ${n}, Steigung ${komma(m)}: <b>y = ${komma(m)}x + ${n}</b>.` });
};
const S = () => { let a, b, x; do { a = zuf(4, 7); b = zuf(1, 3); x = zuf(3, 6); } while ((a - b) * x > 20 || a * x > 28 || (a - b) * x === b); return [a, b, x, (a - b) * x]; };
const ORT = [['🏊 Im Schwimmbad', 'Besuch'], ['🧗 In der Kletterhalle', 'Besuch'], ['🎬 Im Kino', 'Film']];
const tarif = () => {
  const [a, b, , f] = S(), [o, w] = einer(ORT);
  return wahl({ video: [35.8, 75], q: `${o} zahlst du mit Karte <b>${f} € fest</b> und dann <b>${b} €</b> pro ${w}.<br><b>Welche Gleichung passt?</b>`, r: b === 1 ? `y = x + ${f}` : `y = ${b}x + ${f}`, falsch: [[b === 1 ? `y = ${f}x + 1` : `y = ${f}x + ${b}`, 'Was zahlst du nur <b>einmal</b>? Das steht ohne x.'], [`y = ${b + f}x`, `Die ${f} € zahlst du nicht jedes Mal.`]], tipps: ['Der feste Betrag ist der Startwert.'], lob: `Startwert ${f}, Steigung ${b}.`, loesung: `Fest sind ${f} €, dazu ${b} € pro ${w}: <b>${b === 1 ? `y = x + ${f}` : `y = ${b}x + ${f}`}</b>.` });
};
const gleich = () => {
  const [a, b, x, f] = S(), [o, w] = einer(ORT), W = w === 'Film' ? 'Filmen' : 'Besuchen';
  return zahl({ video: [35.8, 75], q: `${o}: ohne Karte ${a} € pro ${w}. Mit Karte ${f} € fest und ${b} € pro ${w}.<br><b>Bei wie vielen ${W} kosten beide gleich viel?</b>`, bild: graf([[a, 0, farbe.B, 'ohne'], [b, f, farbe.R, 'mit']], { xm: 8, ym: 32, sy: 4, yn: '€' }), r: x, nah: nicht(x, [[a * x, 'Das ist der <b>Preis</b> am Schnittpunkt. Gesucht ist die Anzahl.'], [f, 'Das ist der feste Preis. Schau, wo sich die Linien <b>kreuzen</b>.']]), tipps: ['Wo kreuzen sich die Linien? Geh von dort nach unten.', `Pro ${w} sparst du mit Karte ${a - b} €. Wann hast du ${f} € gespart?`], lob: `Beide kosten dann ${a * x} €.`, loesung: `Bei <b>${x}</b>. Beide kosten dann ${a * x} €.` });
};
const lohnt = () => {
  const [a, b, x, f] = S(), v = einer([x - 2, x + 2]), o = a * v, m = b * v + f, k = m < o;
  return wahl({ video: [35.8, 75], q: `🏊 Ohne Karte: ${a} € pro Besuch. Mit Karte: ${f} € fest und ${b} € pro Besuch.<br>Du gehst <b>${v}-mal</b>. <b>Was ist günstiger?</b>`, r: k ? 'Mit Karte' : 'Ohne Karte', fest: ['Mit Karte', 'Ohne Karte'], falsch: [[k ? 'Ohne Karte' : 'Mit Karte', 'Rechne beide Preise aus und vergleiche.']], tipps: [`Ohne Karte: ${a} · ${v}.`, `Mit Karte: ${b} · ${v} + ${f}.`], lob: `Ohne Karte ${o} €, mit Karte ${m} €.`, loesung: `Ohne Karte ${o} €, mit Karte ${m} €. Also <b>${k ? 'mit' : 'ohne'} Karte</b>.` });
};
VCB.chat('1-lineare-funktionen', {
  teile: [
    { t: 'Steil oder flach?', video: [0, 17.8], weiter: ['1-glas-fuellen.html', 'Glas füllen'], fragen: [glas] },
    { t: 'Die Steigung ablesen', video: [17.8, 35.8], weiter: ['6-gerade-einstellen.html', 'Gerade einstellen'], fragen: [steigung, gleichung] },
    { t: 'Welcher Tarif ist günstiger?', video: [35.8, 75], weiter: ['8-tarife.html', 'Tarife'], fragen: [tarif, gleich, lohnt] },
  ],
  lexikon: [[/schnittpunkt|kreuz/, 'Am <b>Schnittpunkt</b> sind beide gleich.'], [/steigung|steil|\bm\b/, '<b>Steigung</b> = hoch geteilt durch rechts.'], [/startwert|\bn\b/, 'Der <b>Startwert n</b> steht auf der y-Achse.'], [/gleichung|linear|funktion/, 'Eine <b>lineare Funktion</b>: y = m · x + n. m ist die Steigung, n der Startwert.']],
});
})();
