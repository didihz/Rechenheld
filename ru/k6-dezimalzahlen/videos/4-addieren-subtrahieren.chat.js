/* Fragen für den Chat zum Video 4 „Addieren und Subtrahieren“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, komma, zahl, wahl, rechnung } = VCB;
const f2 = v => +v.toFixed(2), unter = (x, op, y, e = '') => rechnung(`  ${x}\n${op} ${y}${e && `\n= ${e}`}`);
const P = () => { const a = zuf(2, 6), b = zuf(2, 8), c = zuf(1, 3), d = zuf(1, 9), e = zuf(1, 9), x = f2(a + b / 10), y = f2(c + d / 10 + e / 100); return { a, b, c, d, e, x, y, s: f2(x + y), falsch: f2((a * 10 + b + c * 100 + d * 10 + e) / 100) }; };
const stimmt = () => {
  const p = P(), ok = Math.random() < .35;
  return wahl({ video: [0, 29.1], q: `Ohne genaues Rechnen: ${rechnung(`${komma(p.x)} + ${komma(p.y)} = ${komma(ok ? p.s : p.falsch)}`)}<br><b>Kann das stimmen?</b>`, r: ok ? 'Ja, das passt' : 'Nein, viel zu wenig', fest: ['Ja, das passt', 'Nein, viel zu wenig'], falsch: [[ok ? 'Nein, viel zu wenig' : 'Ja, das passt', `Überschlage: ${p.a} + ${p.c} = ${p.a + p.c}. Vergleiche.`]], tipps: ['Rechne nur mit den Zahlen <b>vor</b> dem Komma.'], lob: `${p.a} + ${p.c} = ${p.a + p.c}. ${ok ? 'Das passt ungefähr.' : `${komma(p.falsch)} ist zu wenig.`}`, loesung: `${p.a} + ${p.c} = ${p.a + p.c}. ${ok ? '<b>Es passt.</b>' : '<b>Es ist zu wenig.</b> Die Kommas standen nicht untereinander.'}` });
};
const schreiben = () => {
  const p = P(), x = komma(p.x), y = komma(p.y);
  return wahl({ video: [29.1, 55.7], q: `Du rechnest ${x} + ${y}.<br><b>Was machst du mit ${x}?</b>`, r: `${x}0 schreiben`, falsch: [[`${p.a},0${p.b} schreiben`, `Das ist weniger. Aus ${p.b} Zehnteln wurden ${p.b} Hundertstel.`], ['Ganz nach rechts rücken', 'Dann stehen die <b>Kommas</b> nicht untereinander.']], tipps: ['Beide Zahlen sollen <b>gleich lang</b> sein. Der Wert bleibt.'], lob: 'Jetzt passt alles untereinander:' + unter(x + '0', '+', y), loesung: `<b>${x}0 schreiben.</b> Dann passt es:` + unter(x + '0', '+', y) });
};
const plus = () => {
  const p = P();
  return zahl({ video: [29.1, 55.7], q: `<b>${komma(p.x)} + ${komma(p.y)} = ?</b>`, r: p.s, nah: [[p.falsch, `Achtung: Die ${p.b} sind <b>Zehntel</b>. Schreib Komma unter Komma.`], [Math.round(p.s * 100), 'Fast! Es fehlt das <b>Komma</b>.'], [f2(p.a + p.c + (p.b + p.d) % 10 / 10 + p.e / 100), 'Hast du den <b>Übertrag</b> vergessen?'], [f2(p.s - p.e / 100), `Die ${p.e} Hundertstel fehlen noch.`]], tipps: ['Schreibe <b>Komma unter Komma</b> in dein Heft.', 'Fülle mit einer Null auf:' + unter(komma(p.x, 2), '+', komma(p.y))], lob: 'So steht es richtig:' + unter(komma(p.x, 2), '+', komma(p.y), komma(p.s, 2)), loesung: 'So geht es:' + unter(komma(p.x, 2), '+', komma(p.y), komma(p.s, 2)) });
};
const M = () => { const a = zuf(4, 9), b = zuf(3, 9), c = zuf(1, a - 2), d = zuf(1, b - 1), e = zuf(1, 9), x = f2(a + b / 10), y = f2(c + d / 10 + e / 100); return { a, b, c, d, e, x, y, r: f2(x - y) }; };
const minus = () => {
  const m = M();
  return zahl({ video: [55.7, 87.8], q: `<b>${komma(m.x)} − ${komma(m.y)} = ?</b>`, r: m.r, nah: [[f2(m.a - m.c + (m.b - m.d) / 10 + m.e / 100), `Von 0 kannst du ${m.e} nicht abziehen. Rechne von ${m.e} bis <b>10</b>.`], [f2(m.r + .1), 'Hast du die <b>kleine 1</b> vergessen?'], [f2(m.x + m.y), 'Du hast plus gerechnet.'], [Math.round(m.r * 100), 'Fast! Es fehlt das <b>Komma</b>.']], tipps: ['Fülle mit einer Null auf:' + unter(komma(m.x, 2), '−', komma(m.y)), `Beginne rechts: Von ${m.e} bis 10 sind es ${10 - m.e}. Merke dir die 1.`], lob: 'So steht es richtig:' + unter(komma(m.x, 2), '−', komma(m.y), komma(m.r, 2)), loesung: 'So geht es:' + unter(komma(m.x, 2), '−', komma(m.y), komma(m.r, 2)) });
};
const probe = () => {
  const m = M();
  return wahl({ video: [80, 87.8], q: `${komma(m.x)} − ${komma(m.y)} = ${komma(m.r)}<br><b>Mit welcher Rechnung prüfst du das?</b>`, r: `${komma(m.r)} + ${komma(m.y)}`, falsch: [[`${komma(m.x)} + ${komma(m.y)}`, 'Starte mit deinem <b>Ergebnis</b>. Du willst wieder zum Anfang zurück.'], [`${komma(m.x)} − ${komma(m.r)} − ${komma(m.y)}`, 'Das Gegenteil von minus ist <b>plus</b>.']], tipps: ['Bei der <b>Probe</b> rechnest du rückwärts.'], lob: `Es muss wieder ${komma(m.x)} herauskommen.`, loesung: `<b>${komma(m.r)} + ${komma(m.y)}</b>. Es muss ${komma(m.x)} herauskommen.` });
};
const geld = () => {
  const a = zuf(2, 8), b = einer([5, 10, 15, 20, 25, 35, 45, 60, 70, 85]), p = f2(a + b / 100), g = 10, r = f2(g - p);
  return zahl({ video: [55.7, 87.8], q: `🍕 Die Pizza kostet ${komma(p, 2)} €. Du zahlst mit einem 10-€-Schein.<br><b>Wie viel € bekommst du zurück?</b>`, r, nah: [[f2(r + 1), 'Prüfe mit der Probe: Pizza plus Rückgeld muss <b>10 €</b> ergeben.'], [f2(g + p), 'Du bekommst Geld <b>zurück</b>. Rechne minus.']], tipps: ['Schreibe 10 als <b>10,00</b>.', `Oder ergänze: von ${komma(p, 2)} bis ${a + 1},00 und weiter bis 10.`], lob: `Probe: ${komma(r, 2)} € + ${komma(p, 2)} € = 10 €.`, loesung: `10,00 − ${komma(p, 2)} = <b>${komma(r, 2)} €</b>.` });
};
VCB.chat('4-addieren-subtrahieren', {
  teile: [
    { t: 'Komma unter Komma: plus', video: [0, 55.7], weiter: ['6-komma-unter-komma.html', 'Komma unter Komma'], fragen: [stimmt, schreiben, plus] },
    { t: 'Komma unter Komma: minus', video: [55.7, 97.9], weiter: ['6-komma-unter-komma.html', 'Komma unter Komma'], fragen: [minus, probe, geld] },
  ],
  lexikon: [[/ueberschlag/, 'Beim <b>Überschlag</b> rechnest du mit einfachen Zahlen, zum Beispiel nur mit den Einern.'], [/probe/, 'Bei der <b>Probe</b> rechnest du rückwärts. Bei minus prüfst du mit plus.'], [/uebertrag|kleine/, 'Der <b>Übertrag</b> ist die kleine 1. Sie zählt an der nächsten Stelle links mit.'], [/null/, 'Eine Null ganz hinten ändert nichts: 3,6 = 3,60.'], [/komma|plus|minus|rechne/, 'Schreibe <b>Komma unter Komma</b>. Rechne dann von rechts.']],
});
})();
