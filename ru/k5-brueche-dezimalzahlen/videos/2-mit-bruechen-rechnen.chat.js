/* Fragen für den Chat zum Video 2 „Gemischte Zahlen, Brüche plus und minus“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, mische, bruch, NENNER, zahl, wahl, kreise, streifen } = VCB;
const oben = b => b.g * b.n + b.z, gleich = (b, z, n) => oben(b) * n === z * b.n;
const gem = () => { const n = einer([3, 4, 5, 6]), g = zuf(1, 2), r = zuf(1, n - 1); return [g * n + r, n, g, r]; };
const mehr = () => {
  const n = einer([3, 4, 5, 6, 8]), k = `${n + zuf(1, 2)}/${n}`;
  return wahl({ video: [9.1, 18.5], q: '<b>Was ist mehr als ein Ganzes?</b>', r: k, falsch: [[`${n - 1}/${n}`, 'Hier fehlt noch ein Stück bis zum Ganzen.'], [`${n}/${n}`, 'Das ist <b>genau</b> ein Ganzes.']], tipps: [`Ein Ganzes hat <b>${n}</b> Stücke.`], lob: 'Oben ist mehr als unten.', loesung: `<b>${k}</b>. Oben ist mehr als unten.` });
};
const gemischt = () => {
  const [z, n, g, r] = gem();
  return { art: 'bruch', video: [9.1, 33.1], q: `So viel ist übrig: ${bruch(z, n)}.<br><b>Schreibe als gemischte Zahl</b>, zum Beispiel 1 1/2.`, bild: kreise(z, n), pruefe: b => gleich(b, z, n) ? b.g === g || 'Das ist gleich viel. Wie viele <b>Ganze</b> sind es?' : b.z === 0 && b.g === g ? 'Das sind die Ganzen. Und der <b>Rest</b>?' : b.g === g && b.z === r ? `Die Stücke heißen immer noch <b>${NENNER[n]}</b>.` : b.g && b.g !== g ? 'Zähle die <b>vollen</b> Kreise.' : undefined,
    tipps: ['Wie viele Kreise sind <b>ganz</b> voll?', `${g} ${g > 1 ? 'Ganze' : 'Ganzes'}. Wie viele ${NENNER[n]} bleiben übrig?`], lob: `${g} ${g > 1 ? 'Ganze' : 'Ganzes'} und ${bruch(r, n)}.`, loesung: `${bruch(z, n)} = ${bruch(r, n, g)}.` };
};
const zurueck = () => {
  const [z, n, g, r] = gem();
  return zahl({ video: [9.1, 18.5], q: `Andersherum: Du hast ${bruch(r, n, g)} Kuchen. 🍰<br><b>Wie viele ${NENNER[n]} sind das?</b>`, r: z, nah: [[g + r, `Ein Ganzes ist mehr als ein Stück. Wie viele ${NENNER[n]} hat es?`], [g * n, 'Das sind die Ganzen. Der <b>Rest</b> kommt dazu.'], [r, 'Das ist nur der Rest. Und die <b>Ganzen</b>?'], [n + r, 'Es ist mehr als ein Ganzes da.']].filter(x => x[0] !== z), tipps: [`Ein Ganzes sind ${n} ${NENNER[n]}.`, 'Zähle die Stücke:' + kreise(z, n)], lob: `${g} · ${n} + ${r} = <b>${z}</b>.`, loesung: `${g} · ${n} + ${r} = <b>${z}</b>:` + kreise(z, n) });
};
const summe = () => { const n = einer([5, 6, 7, 8, 9]), a = zuf(1, n - 3), b = zuf(1, n - a - 1); return [a, b, n]; };
const plus = () => {
  const [a, b, n] = summe();
  return { art: 'bruch', video: [37.3, 54.2], q: `Du isst ${bruch(a, n)}, dein Freund ${bruch(b, n)}. 🍫<br><b>Wie viel ist das zusammen?</b>`, bild: streifen(n, [[a, '#f5b82e'], [b, '#74a9d8']]), pruefe: x => gleich(x, a + b, n) || (oben(x) === a + b && x.n === 2 * n ? `Zähle die Stücke im Bild. Sind es ${2 * n} geworden?` : oben(x) === a + b && x.n === 1 ? `So viele Stücke stimmt. Welche Stücke? Schreib den ganzen <b>Bruch</b>.` : undefined),
    tipps: ['Zähle die <b>gefärbten</b> Stücke.', `${a} + ${b} Stücke. Es bleiben ${NENNER[n]}.`], lob: `${a} + ${b} = ${a + b}. Der Nenner bleibt: ${bruch(a + b, n)}.`, loesung: `${bruch(a, n)} + ${bruch(b, n)} = ${bruch(a + b, n)}. Der Nenner bleibt gleich.` };
};
const irrtum = () => {
  const [a, b, n] = summe(), name = einer(['Tom', 'Mia', 'Can', 'Lea']);
  return wahl({ video: [42.4, 54.2], q: `${name} rechnet: ${bruch(a, n)} + ${bruch(b, n)} = ${bruch(a + b, 2 * n)}<br><b>Was sagst du?</b>`, r: 'Der Nenner bleibt gleich', falsch: [['Das stimmt', `Die Stücke bleiben <b>gleich groß</b>. Wie heißen sie?`], ['Oben ist etwas falsch', `Oben stimmt: ${a} + ${b} = ${a + b}. Schau nach <b>unten</b>.`]], tipps: ['Werden die Stücke beim Zusammenlegen <b>kleiner</b>?', 'Schau ins Bild:' + streifen(n, [[a, '#f5b82e'], [b, '#74a9d8']])], lob: `Es sind immer noch ${NENNER[n]}: ${bruch(a + b, n)}.`, loesung: `<b>Der Nenner bleibt gleich.</b> Richtig ist ${bruch(a + b, n)}.` });
};
const ganz = () => {
  const n = einer([5, 6, 7, 8, 9, 10]), a = zuf(2, n - 2);
  return zahl({ video: [37.3, 65.9], q: `${bruch(a, n)} sind schon da. <b>Wie viele ${NENNER[n]} fehlen bis zum Ganzen?</b>`, r: n - a, nah: [[n, `${n} ${NENNER[n]} sind das ganze Stück. Etwas ist schon da.`], ...(2 * a !== n ? [[a, 'So viele sind schon da.']] : [])], tipps: [`Ein Ganzes sind ${n} ${NENNER[n]}.`, 'Zähle die weißen Felder:' + streifen(n, [[a, '#f5b82e']])], lob: `${a} + ${n - a} = ${n}.`, loesung: `Es fehlen <b>${n - a}</b>:` + streifen(n, [[a, '#f5b82e']]) });
};
const rest = () => { const n = einer([5, 6, 7, 8, 9]), a = zuf(3, n - 1), b = zuf(1, a - 1); return [a, b, n]; };
const minus = () => {
  const [a, b, n] = rest();
  return { art: 'bruch', video: [70, 88.8], q: `Es sind ${bruch(a, n)} da. ${bruch(b, n)} nimmst du weg.<br><b>Wie viel bleibt?</b>`, bild: streifen(n, [[a, '#f5b82e']], { weg: b }), pruefe: x => gleich(x, a - b, n) || (oben(x) === a - b && x.n === 1 ? 'So viele Stücke stimmt. Schreib den ganzen <b>Bruch</b>.' : gleich(x, a + b, n) ? 'Du hast plus gerechnet. Es wird etwas <b>weggenommen</b>.' : gleich(x, a, n) ? 'Die roten Kreuze sind weg.' : undefined),
    tipps: ['Welche gelben Stücke haben <b>kein</b> Kreuz?', `${a} − ${b}. Der Nenner bleibt.`], lob: `${a} − ${b} = ${a - b}. Der Nenner bleibt: ${bruch(a - b, n)}.`, loesung: `${bruch(a, n)} − ${bruch(b, n)} = ${bruch(a - b, n)}.` };
};
const luecke = () => {
  const [a, b, n] = rest(), c = a - b;
  return zahl({ video: [70, 88.8], q: `Knobelfrage: ${bruch(a, n)} − ${bruch('?', n)} = ${bruch(c, n)}<br><b>Welche Zahl gehört zum Fragezeichen?</b>`, r: b, nah: [[a + c, 'Schau genau: Es wird etwas <b>weggenommen</b>.'], [0, 'Dann würde sich nichts ändern.']], tipps: ['Der Nenner ist überall gleich. Schau nur nach <b>oben</b>.', `${a} minus wie viel ist ${c}?`], lob: `${a} − ${b} = ${c}.`, loesung: `Es ist die <b>${b}</b>, denn ${a} − ${b} = ${c}.` });
};
VCB.chat('2-mit-bruechen-rechnen', {
  teile: [
    { t: 'Gemischte Zahlen', video: [6, 33.1], weiter: ['5-mehr-als-ein-ganzes.html', 'Mehr als ein Ganzes'], fragen: [mehr, gemischt, zurueck] },
    { t: 'Brüche plus', video: [34.5, 65.9], weiter: ['6-brueche-plus-minus.html', 'Brüche plus und minus'], fragen: [plus, irrtum, ganz] },
    { t: 'Brüche minus', video: [67.3, 88.8], weiter: ['6-brueche-plus-minus.html', 'Brüche plus und minus'], fragen: [minus, luecke] },
  ],
  lexikon: [
    [/gemischt|ganze/, 'Eine <b>gemischte Zahl</b> hat Ganze und einen Bruch: ' + bruch(3, 4, 1) + '.'], [/nenner/, 'Der <b>Nenner</b> steht unten. Beim Plus und Minus bleibt er gleich.'], [/zaehler/, 'Der <b>Zähler</b> steht oben. Er zählt die Stücke.'], [/plus|minus|rechne/, 'Zähle die Stücke oben. Der Nenner bleibt gleich.'],
  ],
});
})();
