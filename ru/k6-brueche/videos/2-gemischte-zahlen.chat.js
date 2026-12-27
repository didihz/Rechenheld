/* Fragen für den Chat zum Video 2 „Gemischte Zahlen“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, bruch, NENNER, zahl, wahl, bruchf, kreise, streifen } = VCB;
const gem = (gm = 3) => { const n = einer([3, 4, 5, 6, 8]), g = zuf(1, gm), r = zuf(1, n - 1); return [g * n + r, n, g, r]; };
const G = g => g + (g === 1 ? ' Ganzes' : ' Ganze');
const pizzas = () => {
  const n = einer([4, 6, 8]), g = zuf(2, 3), r = zuf(1, n - 1), z = g * n + r;
  return zahl({ video: [0, 32.5], q: `🍕 ${z} Pizzastücke liegen auf dem Tisch. Eine ganze Pizza hat ${n} Stücke.<br><b>Wie viele ganze Pizzen kannst du legen?</b>`, r: g, nah: [[g + 1, 'Die letzte Pizza wird nicht <b>ganz</b> voll.'], [r, 'Das ist der Rest.'], [z - n, `Lege immer ${n} Stücke zusammen.`]], tipps: [`Lege immer <b>${n}</b> Stücke zusammen.`, `Wie oft passt ${n} in ${z}?`], lob: `${z} : ${n} = ${g} Rest ${r}.`, loesung: `Es sind <b>${g}</b> ganze Pizzen, ${r} ${r > 1 ? 'Stücke bleiben' : 'Stück bleibt'} übrig:` + kreise(z, n) });
};
const mehr = () => {
  const n = einer([3, 4, 5, 6, 8]), k = `${n + zuf(1, 2)}/${n}`;
  return wahl({ video: [18, 48.5], q: '<b>Welcher Bruch ist mehr als ein Ganzes?</b>', r: k, falsch: [[`${n - 1}/${n}`, 'Hier fehlt noch ein Stück bis zum Ganzen.'], [`${n}/${n}`, 'Das ist <b>genau</b> ein Ganzes.']], tipps: [`Ein Ganzes hat <b>${n}</b> Stücke.`], lob: 'Oben ist mehr als unten.', loesung: `<b>${k}</b>. Oben ist mehr als unten.` });
};
const gemischt = () => {
  const [z, n, g, r] = gem();
  return bruchf({ video: [32.5, 48.5], q: `<b>Schreibe ${bruch(z, n)} als gemischte Zahl</b>, zum Beispiel 1 2/3.`, z, n, form: 'gemischt', nah: [[g * r + n, r, 'Der Nenner bleibt gleich.'], [r, n, 'Das ist nur der Rest. Und die <b>Ganzen</b>?'], [g, 1, 'Das sind die Ganzen. Und der <b>Rest</b>?']], tipps: [`Teile: ${z} : ${n}. Wie oft passt es, was bleibt übrig?`, `${z} : ${n} = ${g} Rest ${r}. Der Rest kommt nach oben.`], lob: `${z} : ${n} = ${g} Rest ${r}.`, loesung: `${z} : ${n} = ${g} Rest ${r}. Also ${bruch(r, n, g)}.` });
};
const zurueck = () => {
  const [z, n, g, r] = gem();
  return zahl({ video: [48.5, 68.1], q: `${bruch(r, n, g)} = ${bruch('?', n)}<br><b>Welche Zahl gehört nach oben?</b>`, r: z, nah: [[g * n, `Das sind nur die Ganzen. ${r > 1 ? r + ' ' + NENNER[n] + ' kommen' : 'Ein Stück kommt'} noch dazu.`], [g + r, `Ein Ganzes sind ${n} ${NENNER[n]}, nicht 1.`], [n + r, 'So viel wäre es bei <b>einem</b> Ganzen.'], [g * r + n, `Rechne Ganze mal <b>Nenner</b>, dann plus Zähler.`]], tipps: [`Ein Ganzes sind ${n} ${NENNER[n]}. Wie viele sind ${G(g)}?`, `${g} · ${n} + ${r}`], lob: `${g} · ${n} + ${r} = ${z}.`, loesung: `${g} · ${n} + ${r} = <b>${z}</b>:` + kreise(z, n) });
};
const umwandeln = () => {
  const [z, n, g, r] = gem(4);
  return bruchf({ video: [48.5, 80.5], q: `Jetzt allein: <b>Schreibe ${bruch(r, n, g)} als einen Bruch.</b>`, z, n, form: 'nenner', nah: [[g + r, n, `Ein Ganzes sind ${n} ${NENNER[n]}.`], [g * n, n, 'Der <b>Rest</b> fehlt noch.']], tipps: [`Ganze mal Nenner: ${g} · ${n}`, `${g} · ${n} + ${r} kommt nach oben. Der Nenner bleibt ${n}.`], lob: `${g} · ${n} + ${r} = ${z}. Der Nenner bleibt ${n}.`, loesung: `${g} · ${n} + ${r} = ${z}. Also ${bruch(z, n)}.` });
};
const falschWer = () => {
  let z, n, g, r; do [z, n, g, r] = gem(3); while (g < 2); const name = einer(['Tom', 'Mia', 'Can', 'Lea']);
  return wahl({ video: [48.5, 68.1], q: `${name} rechnet: ${bruch(r, n, g)} = ${bruch(g * n + r, g * n)}<br><b>Was ist passiert?</b>`, r: 'Der Nenner wurde geändert', falsch: [['Alles richtig', 'Schau, welche <b>Stücke</b> es am Anfang sind.'], ['Oben ist etwas falsch', `Oben stimmt: ${g} · ${n} + ${r} = ${z}.`]], tipps: [`Am Anfang sind es ${NENNER[n]}. Und am Ende?`], lob: `Richtig ist ${bruch(z, n)}.`, loesung: `<b>Der Nenner bleibt ${n}.</b> Richtig ist ${bruch(z, n)}.` });
};
VCB.chat('2-gemischte-zahlen', {
  teile: [
    { t: 'Bruch wird gemischte Zahl', video: [0, 48.5], weiter: ['2-pizza-reste.html', 'Pizza-Reste'], fragen: [pizzas, mehr, gemischt] },
    { t: 'Gemischte Zahl wird Bruch', video: [48.5, 80.5], weiter: ['3-zahlenstrahl.html', 'Brüche am Zahlenstrahl'], fragen: [zurueck, falschWer, umwandeln] },
  ],
  lexikon: [[/gemischt|ganze/, 'Eine <b>gemischte Zahl</b> hat Ganze und einen Bruch: ' + bruch(1, 6, 2) + '.'], [/unecht/, 'Beim <b>unechten Bruch</b> ist oben mehr als unten: ' + bruch(13, 6) + '. Er ist mehr als ein Ganzes.'], [/rest/, 'Der <b>Rest</b> kommt nach oben in den Bruch.'], [/nenner/, 'Der <b>Nenner</b> steht unten. Er bleibt hier immer gleich.'], [/zaehler/, 'Der <b>Zähler</b> steht oben. Er zählt die Stücke.']],
});
})();
