/* Fragen für den Chat zum Video 3 „Mit Kommazahlen rechnen und runden“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, strahl } = VCB;
const S = { 0: 'Einer', 2: 'Zehntel', 3: 'Hundertstel' };
const drei = () => mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
const stelle = () => {
  const [e, z, h] = drei(), k = einer([2, 3, 2, 3, 0]), s = `${e},${z}${h}`;
  return { art: 'ziffer', zahl: s, video: [10.4, 20.6], q: `Beim Weitsprung: ${s} m. 🏃<br><b>Tippe die ${S[k]} an.</b>`, pruefe: i => i === k || `Das sind die ${S[i]}. Zähle ab dem <b>Komma</b>.`, tipps: ['Vor dem Komma stehen die <b>Einer</b>. Was kommt danach?', 'Einer , Zehntel Hundertstel'], lob: `Die ${s[k]} steht bei den ${S[k].replace(/r$|l$/, m => m + 'n')}.`, loesung: `Es ist die <b>${s[k]}</b>: Einer , Zehntel, Hundertstel.` };
};
const hundertstel = () => {
  const h = zuf(2, 9), e = zuf(0, 6), r = e + h / 100;
  return zahl({ video: [21.9, 39.9], q: `<b>Schreibe als Kommazahl:</b> ${e ? e + ' Einer und ' : ''}${h} Hundertstel.`, r, nah: [[e + h / 10, `Das wären ${h} <b>Zehntel</b>. Welcher Platz ist leer?`], [e * 100 + h, 'Es fehlt das <b>Komma</b>.'], [e + h / 1000, 'Eine Null zu viel.'], [e + h, 'Hundertstel stehen <b>hinter</b> dem Komma.']].filter(x => Math.abs(x[0] - r) > 1e-6), tipps: ['Direkt nach dem Komma kommen die <b>Zehntel</b>. Wie viele gibt es?', `Keine Zehntel, also steht dort eine Null: ${e},0…`], lob: `Keine Zehntel, darum die Null: <b>${komma(r)}</b>.`, loesung: `<b>${komma(r)}</b>. Es gibt keine Zehntel, darum steht dort eine Null.` });
};
const zusammen = () => {
  const [e, z, h] = drei(), r = e + z / 10 + h / 100;
  return zahl({ video: [10.4, 20.6], q: `Durcheinander! 🙃 ${h} Hundertstel, ${e} Einer, ${z} Zehntel.<br><b>Welche Kommazahl ist das?</b>`, r, nah: [[e + h / 10 + z / 100, 'Zehntel und Hundertstel sind <b>vertauscht</b>.'], [h + e / 10 + z / 100, 'Ordne zuerst. Was steht <b>vor</b> dem Komma?'], [e * 100 + z * 10 + h, 'Es fehlt das <b>Komma</b>.']], tipps: ['Beginne mit den <b>Einern</b>.', `${e},__ Jetzt die Zehntel, dann die Hundertstel.`], lob: `Einer, Zehntel, Hundertstel: <b>${komma(r)}</b>.`, loesung: `Einer, Zehntel, Hundertstel: <b>${komma(r)}</b>.` });
};
const rund = () => { const e = zuf(1, 8), z = einer([1, 2, 3, 4, 5, 6, 7, 8].filter(x => x !== e)), h = einer([1, 2, 3, 4, 6, 7, 8, 9].filter(x => x !== e && x !== z)), n = e + z / 10 + h / 100, u = e + z / 10, o = u + .1, auf = h > 4; return { h, t: komma(n), u: komma(u), o: komma(o), uz: u, oz: o, auf, r: auf ? o : u }; };
const naeher = () => {
  const w = rund(), r = komma(w.r);
  return wahl({ video: [45.1, 63.6], q: `Der Pfeil zeigt auf ${w.t}. <b>Wo liegt er näher?</b>`, bild: strahl(10, i => i === 0 ? w.u : i === 10 ? w.o : '', { pfeil: w.h, frage: w.t }), r: 'Bei ' + r, fest: ['Bei ' + w.u, 'Bei ' + w.o], falsch: [['Bei ' + (w.auf ? w.u : w.o), 'Zähle die Schritte nach links und nach rechts.']], tipps: ['Wo ist die <b>Mitte</b>? Liegt der Pfeil davor oder dahinter?'], lob: `Also rundest du ${w.auf ? 'auf' : 'ab'}.`, loesung: `Bei <b>${r}</b>. Dorthin ist der Weg kürzer.` });
};
const entscheidet = () => {
  const w = rund();
  return { art: 'ziffer', zahl: w.t, video: [58.4, 84.7], q: `Du rundest ${w.t} auf <b>Zehntel</b>.<br><b>Welche Ziffer entscheidet?</b>`, pruefe: i => i === 3 || (i === 2 ? 'Das sind die Zehntel. Die werden gerundet. Wer <b>entscheidet</b>?' : 'Vor dem Komma ändert sich hier nichts.'), tipps: ['Wo stehen die <b>Zehntel</b>?', 'Es ist die Ziffer <b>dahinter</b>.'], lob: `Die ${w.h} heißt: ${w.auf ? 'aufrunden' : 'abrunden'}.`, loesung: `Es ist die <b>${w.h}</b>, die Ziffer hinter den Zehnteln.` };
};
const runden = () => {
  const w = rund(), falsch = w.auf ? w.uz : w.oz, regel = `Hinter den Zehnteln steht die ${w.h}. Also ${w.auf ? 'aufrunden' : 'abrunden'}`;
  return zahl({ video: [65, 84.7], q: `<b>Runde ${w.t} auf Zehntel.</b>`, r: w.r, nah: [[falsch, `Schau noch einmal auf die <b>${w.h}</b>. Auf oder ab?`], [Math.round(w.uz + w.h / 100), 'Das ist auf <b>Ganze</b> gerundet. Gesucht sind Zehntel.'], [w.uz + w.h / 100, 'Nach dem Runden bleibt nur <b>eine</b> Stelle hinter dem Komma.']].filter(x => Math.abs(x[0] - w.r) > 1e-6), tipps: ['Welche Ziffer steht hinter den Zehnteln?', '<b>0 1 2 3 4</b> ↓ ab<br><b>5 6 7 8 9</b> ↑ auf'], lob: `${regel}: <b>${komma(w.r)}</b>.`, loesung: `${regel}: <b>${komma(w.r)}</b>.` });
};
const unter = (x, op, y, e = '') => `<span class="kopf" style="font-family:ui-monospace,Menlo,Consolas,monospace;white-space:pre;line-height:1.35">  ${x}\n${op} ${y}${e && `\n= ${e}`}</span>`;
const schreiben = () => {
  const [a, b] = drei(), [c, d, e] = drei(), x = `${a},${b}`, y = `${c},${d}${e}`;
  return wahl({ video: [89.5, 99.5], q: `Rechne ${x} + ${y}.<br><b>Wie wird aus ${x} eine Zahl mit zwei Stellen hinter dem Komma?</b>`, r: `${x}0`, falsch: [[`${a},0${b}`, `Das ist weniger. Aus ${b} Zehnteln wurden ${b} Hundertstel.`], [`0,${a}${b}`, 'Das ist viel weniger. Die Einer müssen Einer bleiben.']], tipps: ['Die Zahl darf sich <b>nicht</b> ändern.', 'Wo fehlt eine Ziffer? Ganz <b>hinten</b>.'], lob: 'Jetzt passt Komma unter Komma:' + unter(x + '0', '+', y), loesung: `<b>${x}0</b>. Die Null ganz hinten ändert nichts:` + unter(x + '0', '+', y) });
};
const plus = () => {
  const a = zuf(1, 6), b = zuf(1, 5), c = zuf(1, 3), d = zuf(1, 9 - b - 1), e = zuf(1, 9), x = a + b / 10, y = c + d / 10 + e / 100, r = +(x + y).toFixed(2);
  return zahl({ video: [89.5, 111.5], q: `<b>${komma(x)} + ${komma(y)} = ?</b>`, r, nah: [[+(a + c + (d * 10 + e + b) / 100).toFixed(2), `Achtung: Die ${b} sind <b>Zehntel</b>. Schreib Komma unter Komma.`], [+(r * 100).toFixed(0), 'Fast! Es fehlt das <b>Komma</b>.'], [+(a + c + (b + d) / 10).toFixed(1), `Die ${e} Hundertstel fehlen noch.`]].filter(z => Math.abs(z[0] - r) > 1e-6), tipps: ['Schreibe <b>Komma unter Komma</b> auf ein Blatt.', 'Häng eine Null an:' + unter(komma(x, 2), '+', komma(y))], lob: `So steht es richtig:` + unter(komma(x, 2), '+', komma(y), komma(r)), loesung: 'So geht es:' + unter(komma(x, 2), '+', komma(y), komma(r)) });
};
const minus = () => {
  const a = zuf(4, 9), b = zuf(4, 9), h = zuf(1, 9), c = zuf(1, a - 2), d = zuf(1, b - 1), x = a + b / 10 + h / 100, y = c + d / 10, r = +(x - y).toFixed(2);
  return zahl({ video: [112.9, 130.2], q: `<b>${komma(x)} − ${komma(y)} = ?</b>`, r, nah: [[+(a - c + (b * 10 + h - d) / 100).toFixed(2), `Achtung: Die ${d} sind <b>Zehntel</b>. Schreib Komma unter Komma.`], [+(x + y).toFixed(2), 'Du hast plus gerechnet.'], [+(a - c + (b - d) / 10).toFixed(1), `Die ${h} Hundertstel bleiben stehen.`], [Math.round(r * 100), 'Fast! Es fehlt das <b>Komma</b>.']].filter(z => Math.abs(z[0] - r) > 1e-6), tipps: ['Schreibe <b>Komma unter Komma</b> auf ein Blatt.', 'Häng eine Null an:' + unter(komma(x), '−', komma(y, 2))], lob: 'So steht es richtig:' + unter(komma(x), '−', komma(y, 2), komma(r)), loesung: 'So geht es:' + unter(komma(x), '−', komma(y, 2), komma(r)) });
};
VCB.chat('3-mit-kommazahlen-rechnen', {
  teile: [
    { t: 'Stellen hinter dem Komma', video: [6.9, 39.9], weiter: ['7-hunderterfeld.html', 'Hunderterfeld'], fragen: [stelle, hundertstel, zusammen] },
    { t: 'Kommazahlen runden', video: [41.3, 84.7], weiter: ['10-runden.html', 'Runden'], fragen: [naeher, entscheidet, runden] },
    { t: 'Komma unter Komma', video: [86.1, 130.2], weiter: ['11-komma-unter-komma.html', 'Komma unter Komma'], fragen: [schreiben, plus, minus] },
  ],
  lexikon: [
    [/aufrund|abrund|runde/, 'Schau auf die Ziffer dahinter. <b>0 bis 4</b>: abrunden. <b>5 bis 9</b>: aufrunden.'], [/zehntel|hundertstel|einer/, 'Vor dem Komma: Einer. Danach: <b>Zehntel</b>, dann <b>Hundertstel</b>.'], [/komma|plus|minus|rechne/, 'Schreibe <b>Komma unter Komma</b>. Häng hinten Nullen an, bis beide gleich lang sind.'], [/null/, 'Eine Null ganz hinten ändert nichts: 0,5 = 0,50.'],
  ],
});
})();
