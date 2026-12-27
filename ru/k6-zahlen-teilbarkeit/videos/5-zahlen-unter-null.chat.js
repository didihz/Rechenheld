/* Fragen für den Chat zum Video 5 „Zahlen unter null“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, tipp, gerade, thermometer } = VCB;
const ablesen = () => {
  const v = -einer([1, 2, 3, 4, 6, 7, 8]);
  return zahl({ video: [16.9, 35], q: '<b>Wie kalt ist es?</b> Schreibe die Zahl mit Vorzeichen.', bild: thermometer(v), r: v, nah: [[-v, 'Das wäre über null. Welches <b>Zeichen</b> fehlt?'], [-10 - v, 'Zähle von der <b>0</b> nach unten.']], tipps: ['Suche zuerst die <b>0</b>. Zähle dann nach unten.', `Es sind ${-v} Striche unter null.`], lob: `${-v} Grad unter null: ${komma(v)} °C.`, loesung: `Es sind <b>${komma(v)} °C</b>.` });
};
const kaelter = () => {
  const s = zuf(1, 6), m = s + zuf(1, Math.min(6, 9 - s) + 1), r = s - m;
  return zahl({ video: [0, 35], q: `Es sind ${s} °C. In der Nacht wird es <b>${m} Grad kälter</b>. 🌙<br><b>Wie kalt ist es dann?</b>`, r, nah: [[-r, 'Du bist <b>unter</b> null gelandet. Was gehört vor die Zahl?'], [s + m, 'Es wird <b>kälter</b>, nicht wärmer.'], [-m, `Du startest bei ${s}, nicht bei 0.`]], tipps: ['Geh erst bis zur <b>Null</b>.', `${s} Grad runter bis 0. Dann noch ${m - s} Grad.`], lob: `Erst ${s} bis zur Null, dann noch ${m - s}: ${komma(r)} °C.`, loesung: `Erst ${s} Grad bis zur Null, dann noch ${m - s}: <b>${komma(r)} °C</b>.` });
};
const waermer = () => {
  const s = -zuf(2, 6), z = zuf(1, 5), m = z - s;
  return zahl({ video: [54.1, 68.6], q: `Am Morgen sind es ${komma(s)} °C. Bis mittags wird es <b>${m} Grad wärmer</b>. ☀️<br><b>Wie warm ist es dann?</b>`, r: z, nah: [[s - m, 'Es wird <b>wärmer</b>. Geh nach oben.'], [-s + m, `Du startest bei <b>${komma(s)}</b>, also unter null.`], [-z, 'Du bist schon <b>über</b> der Null.']], tipps: ['Geh erst bis zur <b>Null</b>.', `${-s} Schritte bis 0. Wie viele bleiben von ${m}?`], lob: `${-s} bis zur Null, dann noch ${z}.`, loesung: `Es sind <b>${z} °C</b>:` + gerade(8, { marken: [[s, ''], [z, '']], bogen: [[s, 0, -s + ' Schritte'], [0, z, String(z)]] }) });
};
const zeigen = () => {
  const v = -zuf(1, 5);
  return tipp({ video: [35, 54.1], q: `<b>Wo liegt ${komma(v)}?</b> Tippe den Strich an.`, bild: gerade(6, { tippen: true }).replace(/(<text[^>]*>)([^<]*)(<\/text>)/g, (m, a, t, c) => t === '0' || t === '1' ? m : ''), r: v, nah: w => +w === -v ? 'Das ist <b>über</b> null. Minuszahlen liegen links.' : +w > 0 ? 'Minuszahlen liegen <b>links</b> von der Null.' : +w === 0 ? 'Das ist die Null.' : 'Zähle die Schritte von der <b>0</b> aus.', tipps: ['Minuszahlen liegen <b>links</b> von der Null.', `Geh von der 0 aus ${-v} Schritte nach links.`], lob: `${-v} ${v === -1 ? 'Schritt' : 'Schritte'} links von der Null.`, loesung: `${-v} ${v === -1 ? 'Schritt' : 'Schritte'} links von der Null:` + gerade(6, { marken: [[v, '']] }) });
};
const kleiner = () => {
  const [a, b] = mische([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 2), g = -Math.max(a, b), k = -Math.min(a, b), t = v => komma(v) + ' °C';
  return wahl({ video: [35, 54.1], q: '<b>Was ist kälter?</b> 🥶', r: t(g), fest: mische([t(g), t(k)]), falsch: [[t(k), `${-g} ist mehr als ${-k}. Aber <b>unter</b> null ist es umgekehrt.`]], tipps: ['Welche Zahl liegt auf der Zahlengerade weiter <b>links</b>?'], lob: `${komma(g)} liegt weiter links: ${komma(g)} &lt; ${komma(k)}.`, loesung: `<b>${t(g)}</b>. Weiter links heißt kleiner:` + gerade(9, { marken: [[g, ''], [k, '']] }) });
};
const ordnen = () => {
  const [a, b] = mische([1, 2, 3, 4, 5, 6, 7]).slice(0, 2).sort((x, y) => x - y), p = zuf(1, 8), s = l => l.map(v => komma(v)).join(' < ');
  return wahl({ video: [35, 54.1], q: `<b>Ordne ${mische([-a, -b, p]).map(v => komma(v)).join(', ')}.</b> Beginne mit der kleinsten Zahl.`, r: s([-b, -a, p]), falsch: [[s([-a, -b, p]), `Vergleiche noch einmal ${komma(-a)} und ${komma(-b)}. Was ist kälter?`], [s([p, -a, -b]), 'Das ist von groß nach klein.']], tipps: ['Stell dir Temperaturen vor. Was ist am <b>kältesten</b>?', 'Zeichne eine Zahlengerade. Lies von links nach rechts.'], lob: 'Von links nach rechts werden die Zahlen größer.', loesung: `<b>${s([-b, -a, p]).replace(/</g, '&lt;')}</b>.` });
};
VCB.chat('5-zahlen-unter-null', {
  teile: [
    { t: 'Wärmer und kälter', video: [0, 35], weiter: ['8-thermometer.html', 'Wärmer und kälter'], fragen: [ablesen, kaelter, waermer] },
    { t: 'Vergleichen und ordnen', video: [35, 54.1], weiter: ['9-zahlengerade.html', 'Links von der Null'], fragen: [zeigen, kleiner, ordnen] },
  ],
  lexikon: [[/negativ|minus|unter null/, '<b>Negative Zahlen</b> liegen unter null. Vor ihnen steht ein Minus: −3.'], [/kleiner|groesser|kaelter|ordne/, 'Weiter <b>links</b> auf der Zahlengerade heißt kleiner. −7 ist kleiner als −2.'], [/zahlengerade|zahlenstrahl/, 'Auf der <b>Zahlengerade</b> liegen Minuszahlen links von der Null.'], [/waermer/, 'Wärmer heißt: nach oben. Geh erst bis zur <b>Null</b>, dann weiter.']],
});
})();
