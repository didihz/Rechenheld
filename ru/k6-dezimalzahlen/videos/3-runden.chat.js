/* Fragen für den Chat zum Video 3 „Runden“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, strahl } = VCB;
const S = { 0: 'Einer', 2: 'Zehntel', 3: 'Hundertstel' };
const rund = () => { const [e, z] = mische([1, 2, 3, 4, 5, 6, 7, 8]), h = einer([1, 2, 3, 4, 6, 7, 8, 9].filter(x => x !== e && x !== z)), u = e + z / 10, auf = h > 4; return { e, z, h, t: komma(u + h / 100), u, o: +(u + .1).toFixed(1), auf, r: auf ? +(u + .1).toFixed(1) : u }; };
const naeher = () => {
  const w = rund(), r = 'Bei ' + komma(w.r), f = 'Bei ' + komma(w.auf ? w.u : w.o);
  return wahl({ video: [0, 31.6], q: `Der Pfeil zeigt auf ${w.t}. <b>Wo liegt er näher?</b>`, bild: strahl(10, i => i === 0 ? komma(w.u) : i === 10 ? komma(w.o) : '', { pfeil: w.h, frage: w.t }), r, fest: ['Bei ' + komma(w.u), 'Bei ' + komma(w.o)], falsch: [[f, 'Zähle die Schritte nach links und nach rechts.']], tipps: ['Wo ist die <b>Mitte</b>? Liegt der Pfeil davor oder dahinter?'], lob: `Es sind nur ${w.auf ? 10 - w.h : w.h} ${(w.auf ? 10 - w.h : w.h) > 1 ? 'Schritte' : 'Schritt'} bis dorthin.`, loesung: `<b>${r}</b>. Dorthin ist der Weg kürzer.` });
};
const entscheidet = () => {
  const w = rund(), z = Math.random() < .6, k = z ? 3 : 2;
  return { art: 'ziffer', zahl: w.t, video: [31.6, 52.6], q: `Du rundest ${w.t} auf <b>${z ? 'Zehntel' : 'Einer'}</b>.<br><b>Welche Ziffer entscheidet?</b>`, pruefe: i => i === k || (i === k - 1 || !z && i === 0 ? `Das sind die ${S[i]}. Sie werden gerundet. Wer <b>entscheidet</b>?` : !z && i === 3 ? 'Schau nur <b>eine</b> Stelle weiter.' : 'Hier ändert sich nichts.'), tipps: [`Wo stehen die <b>${z ? 'Zehntel' : 'Einer'}</b>?`, 'Es ist die Ziffer <b>rechts daneben</b>.'], lob: `Die Ziffer rechts daneben entscheidet.`, loesung: `Es ist die <b>${w.t[k]}</b>, rechts neben den ${z ? 'Zehnteln' : 'Einern'}.` };
};
const aufab = () => {
  const h = zuf(0, 9), auf = h > 4;
  return wahl({ video: [52.6, 69.6], q: `Rechts neben der Rundungsstelle steht eine <b>${h}</b>.<br><b>Auf oder ab?</b>`, r: auf ? 'Aufrunden' : 'Abrunden', fest: ['Abrunden', 'Aufrunden'], falsch: [[auf ? 'Abrunden' : 'Aufrunden', h === 5 ? 'Die 5 liegt genau in der Mitte. Dafür gibt es eine feste Regel.' : `Liegt die ${h} näher an 0 oder an 10?`]], tipps: ['<b>0 1 2 3 4</b> ↓ ab<br><b>5 6 7 8 9</b> ↑ auf'], lob: auf ? '5 bis 9: aufrunden.' : '0 bis 4: abrunden.', loesung: auf ? '<b>Aufrunden.</b> Das gilt bei 5 bis 9.' : '<b>Abrunden.</b> Das gilt bei 0 bis 4.' });
};
const zehntel = () => {
  const w = rund(), regel = `Rechts daneben steht die ${w.h}. Also ${w.auf ? 'aufrunden' : 'abrunden'}`;
  return zahl({ video: [31.6, 80.6], q: `<b>Runde ${w.t} auf Zehntel.</b>`, r: w.r, nah: [[w.auf ? w.u : w.o, `Schau noch einmal auf die <b>${w.h}</b>. Auf oder ab?`], [Math.round(w.u), 'Das ist auf <b>Einer</b> gerundet. Gesucht sind Zehntel.'], [w.u + w.h / 100, 'Nach dem Runden bleibt nur <b>eine</b> Stelle nach dem Komma.']], tipps: ['Welche Ziffer steht rechts neben den Zehnteln?', '<b>0 1 2 3 4</b> ↓ ab<br><b>5 6 7 8 9</b> ↑ auf'], lob: `${regel}: ${w.t} ≈ ${komma(w.r)}.`, loesung: `${regel}: <b>${komma(w.r)}</b>.` });
};
const einerR = () => {
  const w = rund(), r = w.z > 4 ? w.e + 1 : w.e;
  return zahl({ video: [52.6, 80.6], q: `<b>Runde ${w.t} auf Einer.</b>`, r, nah: [[w.r, 'Das ist auf <b>Zehntel</b> gerundet. Gesucht sind Einer.'], [w.z > 4 ? w.e : w.e + 1, `Rechts neben den Einern steht die <b>${w.z}</b>. Auf oder ab?`]], tipps: ['Welche Ziffer steht direkt <b>nach</b> dem Komma?', `Es ist die ${w.z}. Auf oder ab?`], lob: `Nach den Einern steht die ${w.z}. Also ${w.z > 4 ? 'aufrunden' : 'abrunden'}.`, loesung: `Nach den Einern steht die ${w.z}. Also ${w.z > 4 ? 'aufrunden' : 'abrunden'}: <b>${r}</b>.` });
};
const herkunft = () => {
  const w = rund(), ziel = w.r, z = Math.round(ziel * 10), k = v => komma(v / 100, 2);
  const ok = z * 10 + einer([-5, -4, -2, 1, 3, 4]);
  return wahl({ video: [31.6, 80.6], q: `Detektiv 🕵️: Auf Zehntel gerundet kommt <b>${komma(ziel, 1)}</b> heraus.<br><b>Welche Zahl war es?</b>`, r: k(ok), falsch: [[k(z * 10 + zuf(5, 8)), `Diese Zahl wird auf ${komma((z + 1) / 10, 1)} gerundet.`], [k(z * 10 - zuf(6, 9)), `Diese Zahl wird auf ${komma((z - 1) / 10, 1)} gerundet.`]], tipps: ['Runde jede Zahl auf Zehntel. Welche passt?'], lob: `${k(ok)} ≈ ${komma(ziel, 1)}.`, loesung: `Es war <b>${k(ok)}</b>.` });
};
VCB.chat('3-runden', {
  teile: [
    { t: 'Was liegt näher?', video: [0, 52.6], weiter: ['5-runden.html', 'Welche Zahl liegt näher?'], fragen: [naeher, entscheidet, aufab] },
    { t: 'Runden', video: [52.6, 80.6], weiter: ['5-runden.html', 'Welche Zahl liegt näher?'], fragen: [zehntel, einerR, herkunft] },
  ],
  lexikon: [[/aufrund|abrund|runde/, 'Schau auf die Ziffer rechts neben der Rundungsstelle. <b>0 bis 4</b>: abrunden. <b>5 bis 9</b>: aufrunden.'], [/zeichen|ungefaehr|≈/, 'Das Zeichen ≈ heißt: <b>ungefähr gleich</b>.'], [/zehntel|hundertstel|einer|stelle/, 'Vor dem Komma: Einer. Danach: <b>Zehntel</b>, dann <b>Hundertstel</b>.']],
});
})();
