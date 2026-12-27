/* Fragen für den Chat zum Video 2 „Große Zahlen und Zahlenstrahl“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, fmt, zahl, wahl, tipp, strahl, tafel } = VCB;
const STELLEN = ['ZT', 'T', 'H', 'Z', 'E'], NAMEN = ['Zehntausender', 'Tausender', 'Hunderter', 'Zehner', 'Einer'];
const ZIG = { 20: 'zwanzig', 30: 'dreißig', 40: 'vierzig', 50: 'fünfzig', 60: 'sechzig', 70: 'siebzig', 80: 'achtzig', 90: 'neunzig' };
const stellwert = () => {
  const n = +mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).join(''), k = zuf(0, 2), z = String(n)[k];
  return { art: 'ziffer', zahl: String(n), video: [11.9, 21.5],
    q: `Im Stadion sind ${fmt(n)} Menschen. 🏟️<br><b>Tippe die ${NAMEN[k]} an.</b>`,
    pruefe: i => i === k || `Das sind die ${NAMEN[i]}. Zähle die Plätze von <b>rechts</b>.`,
    tipps: ['Ganz rechts stehen die <b>Einer</b>. Geh von dort nach links.', 'So heißen die Plätze:' + tafel(n, STELLEN)],
    lob: `Die ${z} steht bei den ${NAMEN[k]}n.`, loesung: `Es ist die <b>${z}</b>:` + tafel(n, STELLEN) };
};
const wort = () => {
  const [a, b] = mische(Object.keys(ZIG).map(Number)), n = a * 1000 + b;
  return wahl({ video: [34.9, 51.8], q: `<b>Welche Zahl heißt „${ZIG[a]}tausend${ZIG[b]}“?</b>`,
    r: fmt(n), falsch: [[fmt(a * 1000 + b * 10), `Das hat ${b / 10} Hunderter. Hörst du im Wort <b>hundert</b>?`], [fmt(a * 100 + b), `Links müssen <b>${a}</b> Tausender stehen.`]],
    tipps: ['Teile das Wort bei <b>tausend</b>.', `Links ${a}. Rechts drei Plätze für ${b}. Was kommt nach vorn?`],
    lob: `Links ${a}, rechts <b>0</b>${b}. Die Null hält den Platz frei.`, loesung: `Es ist <b>${fmt(n)}</b>:` + tafel(n, STELLEN) });
};
const schreiben = () => {
  const a = zuf(12, 89), b = zuf(2, 9), n = a * 1000 + b;
  return zahl({ video: [22, 33.4], q: `Du hörst: <b>${a} tausend ${b}</b>.<br><b>Schreibe die Zahl mit Ziffern.</b>`, r: n,
    nah: [[a * 10 + b, 'Hinter den Tausendern sind <b>drei</b> Plätze.'], [a * 100 + b, 'Fast! Hinter den Tausendern sind <b>drei</b> Plätze.'], [a * 1000 + b * 10, `Die ${b} steht bei den Zehnern. Sie soll zu den <b>Einern</b>.`], [a * 1000 + b * 100, `Die ${b} steht bei den Hundertern. Sie soll zu den <b>Einern</b>.`], [a * 10000 + b, 'Eine Null zu viel.']],
    tipps: ['Wie viele Plätze sind hinter den Tausendern?', `Hunderter? Zehner? Dort steht nichts. Was schreibst du dann hin?`],
    lob: `Zwei Nullen halten die leeren Plätze frei: <b>${fmt(n)}</b>.`, loesung: `Es ist <b>${fmt(n)}</b>:` + tafel(n, STELLEN) });
};
const laenge = () => {
  const k = zuf(7, 9) * 1000 + zuf(5, 9) * 100 + zuf(1, 9) * 10, g = zuf(10, 13) * 1000 + zuf(1, 4) * 100;
  return wahl({ video: [56.4, 62.6], q: '<b>Welche Zahl ist größer?</b>', r: fmt(g), fest: mische([fmt(k), fmt(g)]),
    falsch: [[fmt(k), `Vorne steht zwar eine ${String(k)[0]}. Aber zähle die Stellen.`]], tipps: ['Zähle zuerst die <b>Stellen</b>.'],
    lob: 'Fünf Stellen schlagen vier Stellen.', loesung: `<b>${fmt(g)}</b> ist größer. Sie hat mehr Stellen.` });
};
const entscheidet = () => {
  const z = mische([1, 2, 3, 4, 5, 6, 7, 8, 9]), k = zuf(1, 3), a = z.slice(0, 5), b = [...a];
  b[k] = z[5]; for (let i = k + 1; i < 5; i++) b[i] = z[6 + i - k - 1];
  const A = a.join(''), B = b.join('');
  return { art: 'ziffer', zahl: A, video: [63.8, 80], q: `Vergleiche von links:<span class="kopf">${fmt(A)}<br>${fmt(B)}</span><b>Bei welcher Ziffer der oberen Zahl entscheidet es sich?</b>`,
    pruefe: i => i === k || (i < k ? 'Hier sind beide Zahlen noch <b>gleich</b>. Geh weiter.' : 'Es hat sich schon <b>vorher</b> entschieden.'),
    tipps: ['Beginne ganz links. Sind die Ziffern gleich, geh weiter.', 'Wo stehen zum <b>ersten Mal</b> verschiedene Ziffern untereinander?'],
    lob: `${a[k]} und ${b[k]}: Also ist die ${a[k] > b[k] ? 'obere' : 'untere'} Zahl größer.`, loesung: `Bei der <b>${a[k]}</b>. Darunter steht ${b[k]}.` };
};
const groesste = () => {
  const z = mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), s = [...z].sort((a, b) => b - a), r = +s.join('');
  return zahl({ video: [63.8, 80], q: `Du hast diese Ziffernkarten:<span class="kopf">${z.join(' · ')}</span><b>Lege die größte Zahl.</b> Nimm jede Karte einmal.`, r,
    nah: [[+[...s].reverse().join(''), 'Das ist die <b>kleinste</b> Zahl. Dreh deine Idee um.']], tipps: ['Welcher Platz zählt am <b>meisten</b>?', `Ganz nach links kommt die ${s[0]}.`],
    lob: 'Die größte Ziffer gehört ganz nach links.', loesung: `Von groß nach klein: <b>${fmt(r)}</b>.` });
};
const SKALEN = [[1000, 10], [500, 10], [10000, 10], [200, 10], [2000, 10], [100, 5]];
const schritt = () => {
  const [m, n] = einer(SKALEN), s = m / n;
  return zahl({ video: [84.4, 98.2], q: '<b>Wie groß ist ein Schritt?</b>', bild: strahl(n, i => i === 0 ? '0' : i === n ? fmt(m) : ''), r: s,
    nah: [[n, `Es sind ${n} Schritte. Aber wie <b>groß</b> ist einer?`], [m, 'Das ist der ganze Weg. Gesucht ist <b>ein</b> Schritt.']],
    tipps: ['Zähle zuerst die <b>Schritte</b>.', `${n} Schritte bis ${fmt(m)}. Rechne ${fmt(m)} : ${n}.`], lob: `${fmt(m)} : ${n} = <b>${fmt(s)}</b>.`, loesung: `${n} Schritte bis ${fmt(m)}: Ein Schritt ist <b>${fmt(s)}</b>.` });
};
const pfeil = () => {
  const [m, n] = einer(SKALEN), s = m / n, k = einer([...Array(n - 1)].map((_, i) => i + 1).filter(i => i !== n / 2 && i > 1));
  return zahl({ video: [98.8, 109.1], q: '<b>Welche Zahl gehört zum Pfeil?</b>', bild: strahl(n, i => i === 0 ? '0' : i === n ? fmt(m) : '', { pfeil: k }), r: k * s,
    nah: [[k, `${k} Schritte stimmt. Wie <b>groß</b> ist ein Schritt?`], [(k - 1) * s, 'Ein Schritt fehlt noch.'], [(k + 1) * s, 'Ein Schritt zu viel.']],
    tipps: ['Wie groß ist <b>ein</b> Schritt?', `Ein Schritt ist ${fmt(s)}. Zähle von der Null bis zum Pfeil.`], lob: `${k} Schritte zu ${fmt(s)}.`, loesung: `${k} Schritte zu ${fmt(s)}: <b>${fmt(k * s)}</b>.` });
};
const zeigen = () => {
  const [m, n] = einer(SKALEN.filter(x => x[1] === 10)), s = m / n, k = einer([2, 3, 4, 6, 7, 8]);
  return tipp({ video: [84.4, 109.1], q: `<b>Wo liegt ${fmt(k * s)}?</b> Tippe auf den Strich.`, bild: strahl(n, i => i === 0 ? '0' : i === n ? fmt(m) : '', { tippen: true }), r: k,
    nah: w => +w < k ? 'Zu weit <b>links</b>.' : 'Zu weit <b>rechts</b>.', tipps: ['Finde zuerst heraus, wie groß <b>ein</b> Schritt ist.', `Ein Schritt ist ${fmt(s)}. Wie viele brauchst du?`],
    lob: `${k} Schritte zu ${fmt(s)}.`, loesung: `${k} Schritte zu ${fmt(s)} sind ${fmt(k * s)}.` });
};
VCB.chat('2-grosse-zahlen', {
  teile: [
    { t: 'Große Zahlen', video: [8.7, 51.8], weiter: ['../../mathe-snacks.html#s=nat', 'Mathe-Snack: Natürliche Zahlen'], fragen: [stellwert, wort, schreiben] },
    { t: 'Zahlen ordnen', video: [53.1, 80], weiter: ['../../trainings-werkstatt.html#thema-nat', 'Trainings-Werkstatt: Natürliche Zahlen'], fragen: [laenge, entscheidet, groesste] },
    { t: 'Der Zahlenstrahl', video: [81.4, 114.2], weiter: ['../../5.1_natuerliche_zahlen.html', 'Lernmodul: Natürliche Zahlen'], fragen: [schritt, pfeil, zeigen] },
  ],
  lexikon: [
    [/strahl|schritt/, 'Auf dem <b>Zahlenstrahl</b> sind alle Schritte gleich groß. Weiter rechts heißt größer.'],
    [/null/, 'Die <b>Null</b> hält einen leeren Platz frei. 305 ist nicht 35.'],
    [/tausend|hundert|zehner|einer\b|stelle/, 'Von rechts nach links: <b>Einer, Zehner, Hunderter, Tausender, Zehntausender</b>.'],
    [/vergleich|groesser|kleiner|ordne/, 'Mehr Stellen heißt größer. Bei gleich vielen Stellen vergleichst du von links.'],
  ],
});
})();
