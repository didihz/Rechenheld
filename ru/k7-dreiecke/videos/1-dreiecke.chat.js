/* Fragen für den Chat zum Video „Dreiecke“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, zahl, wahl, dreieckbild, dreiseit } = VCB;
const summe = () => zahl({ video: [0, 21.1], q: 'Du reißt die drei Ecken ab und legst sie aneinander. Sie bilden eine <b>gerade Linie</b>.<br><b>Wie viel Grad sind das?</b>', r: 180, nah: [[360, 'Das wäre einmal <b>ganz herum</b>. Hier ist es ein Halbkreis.'], [90, 'So groß ist <b>ein</b> rechter Winkel.']], tipps: ['Probier es mit einem Blatt Papier aus. ✂️', 'Einmal ganz herum sind 360°. Und die Hälfte?'], lob: 'Das klappt bei jedem Dreieck.', loesung: 'Eine gerade Linie hat <b>180°</b>.' });
const gross = () => wahl({ video: [0, 21.1], q: 'Du zeichnest ein Dreieck <b>doppelt so groß</b>.<br><b>Was passiert mit der Summe der Winkel?</b>', r: 'Sie bleibt 180°', falsch: [['Sie wird 360°', 'Die Seiten werden länger. Ändern sich auch die <b>Winkel</b>?'], ['Das kommt auf das Dreieck an', 'Denk an die abgerissenen Ecken. Was kam <b>immer</b> heraus?']], tipps: ['Stell dir vor, du reißt beim großen Dreieck auch die Ecken ab.'], lob: 'Die Größe ist egal.', loesung: '<b>Sie bleibt 180°.</b> Die Größe ist egal.' });
const W = () => { let a, b; do { a = zuf(6, 16) * 5; b = zuf(6, 16) * 5; } while (a + b > 145 || a === b || a + b === 90); return [a, b]; };
const dritter = () => {
  const [a, b] = W(), r = 180 - a - b;
  return zahl({ video: [21.1, 52.4], q: '<b>Wie groß ist der dritte Winkel?</b>', bild: dreieckbild(a, b, [a + '°', b + '°', '?']), r, nah: [[a + b, `Das sind die <b>zwei</b> Winkel zusammen. Wie viel fehlt bis 180°?`], [360 - a - b, 'Im Dreieck sind es zusammen <b>180°</b>, nicht 360°.'], [180 - a, `Zieh auch noch die ${b}° ab.`], [180 - b, `Zieh auch noch die ${a}° ab.`]].filter(x => x[0] !== r), tipps: ['Zähle zuerst die beiden Winkel zusammen, die du kennst.', `${a} + ${b} = ${a + b}. Wie viel fehlt bis 180?`], lob: `Probe: ${a} + ${b} + ${r} = 180.`, loesung: `180 − ${a + b} = <b>${r}</b>. Der Winkel hat ${r}°.` });
};
const recht = () => {
  const a = einer([20, 25, 30, 35, 40, 50, 55, 60]), r = 90 - a;
  return zahl({ video: [21.1, 52.4], q: `Ein Dreieck hat einen <b>rechten Winkel</b> und einen Winkel von ${a}°.<br><b>Wie groß ist der dritte?</b>`, r, nah: [[180 - a, 'Wie groß ist ein <b>rechter</b> Winkel? Zieh ihn auch ab.'], [90 + a, 'So viel sind die zwei zusammen. Was fehlt bis 180°?'], [90, 'Dann wären zwei Winkel 90° groß. Bleibt noch etwas für den dritten?']], tipps: ['Ein rechter Winkel hat 90°.', `180 − 90 − ${a}`], lob: `90 + ${a} + ${r} = 180.`, loesung: `180 − 90 − ${a} = <b>${r}</b>. Der Winkel hat ${r}°.` });
};
const geht = () => {
  const [a, b] = W(), d = einer([0, 0, 10, -10]), c = 180 - a - b + d, s = a + b + c;
  return wahl({ video: [21.1, 52.4], q: `Mia misst in einem Dreieck: <b>${a}°, ${b}° und ${c}°</b>. 🕵️<br><b>Kann das stimmen?</b>`, r: d ? 'Nein' : 'Ja', fest: ['Ja', 'Nein'], falsch: [d ? ['Ja', 'Zähle alle drei zusammen. Kommt 180 heraus?'] : ['Nein', 'Zähle noch einmal alle drei zusammen.']], tipps: ['Rechne die Summe aus.'], lob: `${a} + ${b} + ${c} = ${s}.`, loesung: `<b>${d ? 'Nein' : 'Ja'}.</b> ${a} + ${b} + ${c} = ${s}. ${d ? 'Es müssen 180 sein.' : 'Das passt.'}` });
};
const zirkel = () => {
  const [c, b, a] = einer([[6, 5, 4], [7, 4, 6], [8, 6, 5], [7, 5, 4], [8, 5, 7]]);
  return zahl({ video: [52.4, 82], q: `Du willst dieses Dreieck zeichnen. Die Seite unten ist fertig. Du stichst in die <b>linke</b> Ecke.<br><b>Auf wie viele cm stellst du den Zirkel?</b>`, bild: dreiseit(c, b, a), r: b, nah: [[a, 'Diese Seite beginnt in der <b>rechten</b> Ecke.'], [c, 'Diese Seite liegt schon da. Welche andere beginnt links?']], tipps: ['Welche Seite geht von der linken Ecke nach oben?'], lob: `Dann stichst du rechts ein und nimmst ${a} cm.`, loesung: `Von links geht die Seite mit <b>${b} cm</b> nach oben.` });
};
const kreuzen = () => {
  const [c, b, a, ja] = einer([[9, 3, 4, 0], [10, 4, 5, 0], [8, 2, 5, 0], [8, 5, 6, 1], [9, 6, 5, 1], [7, 4, 5, 1]]);
  return wahl({ video: [52.4, 82], q: `Die Seiten sollen <b>${c} cm, ${b} cm und ${a} cm</b> lang sein.<br><b>Kreuzen sich die beiden Bögen?</b>`, r: ja ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [ja ? ['Nein', `Zusammen sind die kurzen Seiten ${a + b} cm lang. Reicht das über ${c} cm?`] : ['Ja', `Zusammen sind die kurzen Seiten nur ${a + b} cm lang. Reicht das über ${c} cm?`]], tipps: ['Lege es mit Stiften oder Papierstreifen nach. ✏️', `Vergleiche ${b} + ${a} mit ${c}.`], lob: ja ? `${b} + ${a} ist mehr als ${c}. Das reicht.` : `${b} + ${a} ist weniger als ${c}. Die Bögen treffen sich nicht.`, loesung: ja ? `<b>Ja.</b> ${b} + ${a} ist mehr als ${c}.` : `<b>Nein.</b> ${b} + ${a} ist weniger als ${c}. So ein Dreieck gibt es nicht.` });
};
VCB.chat('1-dreiecke', {
  teile: [
    { t: 'Die Ecken abreißen', video: [0, 21.1], weiter: ['4-ecken-abreissen.html', 'Ecken abreißen'], fragen: [summe, gross] },
    { t: 'Den dritten Winkel berechnen', video: [21.1, 52.4], weiter: ['5-fehlender-winkel.html', 'Fehlender Winkel'], fragen: [dritter, recht, geht] },
    { t: 'Aus drei Seiten konstruieren', video: [52.4, 82], weiter: ['10-konstruieren.html', 'Konstruieren'], fragen: [zirkel, kreuzen] },
  ],
  lexikon: [[/zirkel|bogen|konstru/, 'Zeichne eine Seite. Ziehe dann um jede Ecke einen Bogen mit dem <b>Zirkel</b>. Wo sich die Bögen kreuzen, ist die dritte Ecke.'], [/summe|180/, 'Alle drei Winkel im Dreieck sind zusammen <b>180°</b>.'], [/recht/, 'Ein <b>rechter Winkel</b> hat 90°.'], [/winkel|grad/, 'Zähle die zwei Winkel zusammen, die du kennst. Zieh das von 180° ab.']],
});
})();
