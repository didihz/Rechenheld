/* Fragen für den Chat zum Video „Ähnlichkeit“. Aufbau: siehe ../../video-chat.js */
(() => {
const { zuf, einer, komma, zahl, wahl, svg, vieleck, linie, text, farbe } = VCB;
const nicht = (r, l) => l.filter((x, i) => Math.abs(x[0] - r) > 1e-6 && l.findIndex(y => Math.abs(y[0] - x[0]) < 1e-6) === i);

const foto = (b, h) => { const e = 18; return svg(b * e + 60, h * e + 34, `<rect x="4" y="4" width="${b * e}" height="${h * e}" rx="4" fill="${farbe.H}" stroke="${farbe.G}" stroke-width="2.5"/><ellipse cx="${4 + b * e / 2}" cy="${4 + h * e / 2}" rx="${b * e * .28}" ry="${h * e * .38}" fill="${farbe.O}"/><circle cx="${4 + b * e * .41}" cy="${4 + h * e * .4}" r="2.5"/><circle cx="${4 + b * e * .59}" cy="${4 + h * e * .4}" r="2.5"/><path d="M${4 + b * e * .4} ${4 + h * e * .6}Q${4 + b * e / 2} ${4 + h * e * .76} ${4 + b * e * .6} ${4 + h * e * .6}" fill="none" stroke="#1d2430" stroke-width="2.5"/>` + text(4 + b * e / 2, h * e + 25, b + ' cm') + text(b * e + 32, 9 + h * e / 2, h + ' cm'), 'Foto'); };
const verzerrt = () => {
  const [n, h, ok] = einer([[8, 6, 1], [8, 3, 0], [4, 6, 0], [12, 9, 1], [8, 7, 0]]);
  return wahl({ video: [0, 23.1], q: `Dieses Foto soll <b>${n} cm breit</b> und <b>${h} cm hoch</b> werden.<br><b>Sieht das Gesicht dann noch richtig aus?</b>`, bild: foto(4, 3), r: ok ? 'Ja' : 'Nein', fest: ['Ja', 'Nein'], falsch: [[ok ? 'Nein' : 'Ja', 'Vergleiche: Werden Breite und Höhe mit <b>derselben Zahl</b> malgenommen?']], tipps: [`Wie oft passt 4 in ${n}? Und 3 in ${h}?`], lob: ok ? `Beide Seiten werden ${n / 4}-mal so lang.` : 'Die Seiten wachsen verschieden.', loesung: ok ? `<b>Ja.</b> Beide Seiten werden ${n / 4}-mal so lang.` : '<b>Nein.</b> Breite und Höhe wachsen verschieden.' });
};
const hoehe = () => {
  const [b, h] = einer([[4, 3], [6, 4], [5, 3], [9, 6]]), k = einer([2, 3, 4]), r = h * k;
  return zahl({ video: [0, 23.1], q: `🖼️ Ein Foto ist ${b} cm breit und ${h} cm hoch. Es soll <b>${b * k} cm breit</b> werden.<br><b>Wie hoch muss es werden?</b> (in cm)`, r, nah: nicht(r, [[h + b * k - b, 'Nicht gleich viel dazuzählen. Nimm beide Seiten mit derselben Zahl <b>mal</b>.'], [h, 'Dann wird das Gesicht nur in die <b>Breite</b> gezogen.'], [k, 'Das ist der <b>Streckfaktor</b>. Wende ihn auf die Höhe an.']]), tipps: [`Womit wird ${b} malgenommen, damit ${b * k} herauskommt?`, `Der Streckfaktor ist ${k}.`], lob: `${h} · ${k} = ${r}.`, loesung: `${b * k} : ${b} = ${k}. ${h} · ${k} = <b>${r}</b> cm.` });
};
const D = () => { const k = einer([1.5, 2, 2.5, 3]); let a, b; do { a = zuf(2, 5) * 2; b = zuf(2, 5) * 2; } while (a === b || a > 2 * b || b > 2 * a || b * k - (b + a * k - a) === 0); return [a, b, k]; };
const paar = ([a, b, k], x) => { const f = 84 / Math.max(a, b) / k, dr = (o, u, z, A, B) => { const w = a * f * z, h = Math.sqrt(b * b - .1225 * a * a) * f * z, P = [[o, u], [o + w, u], [o + w * .35, u - h]]; return vieleck(P, z > 1 ? '#fbe3a0' : farbe.H) + text(o + w / 2, u + 19, A) + text(o + w * .175 - 8, u - h / 2 + 2, B, 'style="text-anchor:end"'); }; return svg(300, 104, dr(52, 80, 1, a + ' cm', b + ' cm') + dr(196, 80, k, komma(a * k) + ' cm', x), 'Zwei ähnliche Dreiecke', 400); };
const faktor = () => {
  const d = D(), [a, , k] = d;
  return zahl({ video: [23.1, 46.2], q: 'Die Dreiecke sind ähnlich.<br><b>Wie groß ist der Streckfaktor k?</b>', bild: paar(d, ''), r: k, nah: nicht(k, [[a * k - a, 'Nicht minus. Rechne neu <b>geteilt durch</b> alt.'], [Math.round(1000 / k) / 1000, 'Andersherum: <b>neu</b> geteilt durch <b>alt</b>.']]), tipps: ['Such ein Paar, bei dem du beide Längen kennst.', `${komma(a * k)} : ${a}`], lob: `${komma(a * k)} : ${a} = ${komma(k)}.`, loesung: `Neu durch alt: ${komma(a * k)} : ${a} = <b>${komma(k)}</b>.` });
};
const seite = () => {
  const d = D(), [a, b, k] = d, r = b * k;
  return zahl({ video: [23.1, 46.2], q: 'Die Dreiecke sind ähnlich.<br><b>Wie lang ist x?</b> (in cm)', bild: paar(d, 'x'), r, nah: nicht(r, [[b + a * k - a, 'Nicht gleich viel dazuzählen. Rechne mit dem <b>Streckfaktor</b>.'], [k, 'Das ist k. Nimm jetzt die andere Seite mal k.'], [b, 'x ist die <b>neue</b> Seite. Sie ist länger.']]), tipps: ['Rechne zuerst den Streckfaktor k aus.', `k = ${komma(k)}. Dann ${b} · ${komma(k)}.`], lob: `${b} · ${komma(k)} = ${komma(r)}.`, loesung: `k = ${komma(k)}. ${b} · ${komma(k)} = <b>${komma(r)}</b> cm.` });
};
const kleiner = () => {
  const [k, r] = einer([['0,5', 'kleiner'], ['3', 'größer'], ['0,2', 'kleiner'], ['1,5', 'größer'], ['1', 'gleich groß']]), alle = ['kleiner', 'gleich groß', 'größer'];
  return wahl({ video: [23.1, 46.2], q: `Du nimmst alle Seiten mal <b>k = ${k}</b>.<br><b>Wie wird die Figur?</b>`, r, fest: alle, falsch: alle.filter(a => a !== r).map(a => [a, `Probier es aus: Wie viel ist 10 · ${k}?`]), tipps: [`Nimm eine Seite mit 10 cm. Rechne 10 · ${k}.`], lob: `Aus 10 cm werden ${komma(+(10 * k.replace(',', '.')).toFixed(2))} cm.`, loesung: `Aus 10 cm werden ${komma(+(10 * k.replace(',', '.')).toFixed(2))} cm. Die Figur wird <b>${r}</b>.` });
};
const schattenbild = (s, S, h) => { const X = 30, W = 220, f = W / S, x = Math.min(X + 74, Math.max(X + 40, X + s * f)), y = 150 - 110 * (x - X) / W; return svg(300, 184, vieleck([[X, 150], [X + W, 150], [X + W, 40]], '#fbe3a0') + linie(x, 150, x, y, farbe.B, 5) + linie(X + W, 150, X + W, 46, '#8a5a2b', 8) + `<circle cx="${X + W}" cy="34" r="26" fill="#7cb86a"/>` + text(x + 8, (150 + y) / 2 + 6, h + ' m', `style="font-size:13px;text-anchor:start;fill:${farbe.B}"`) + text((X + x) / 2, 167, s + ' m', 'style="font-size:13px"') + linie(X, 158, X, 180, '#8a97a8', 1.5) + text(X + W / 2 + 30, 180, S + ' m Schatten', 'style="font-size:14px"') + text(X + W - 18, 100, '?', 'style="font-size:20px"'), 'Baum und Stab mit Schatten', 400); };
const baum = () => {
  let s, k; do { s = zuf(2, 3); k = zuf(3, 7); } while (s * k === k + s); const h = einer([1, 1, 2]), S = s * k, r = h * k;
  return zahl({ video: [46.2, 73], q: `🌳 Ein Stab ist ${h} m hoch. Sein Schatten ist ${s} m lang. Der Baum hat <b>${S} m</b> Schatten.<br><b>Wie hoch ist der Baum?</b> (in m)`, bild: schattenbild(s, S, h), r, nah: nicht(r, [[S, 'So lang ist der <b>Schatten</b>.'], [h + S - s, 'Nicht dazuzählen. Wie <b>oft</b> passt der kleine Schatten in den großen?'], [S * s, 'Teile die Schatten: groß durch klein.'], [k, `Der Baum ist ${k}-mal so hoch wie der Stab. Der Stab ist ${h} m hoch.`]]), tipps: [`Wie oft passt ${s} in ${S}?`, `Alles ist ${k}-mal so groß.`], lob: `${S} : ${s} = ${k}, ${h} · ${k} = ${r}.`, loesung: `${S} : ${s} = ${k}. Der Baum ist ${h} · ${k} = <b>${r}</b> m hoch.` });
};
const warum = () => wahl({ video: [46.2, 73], q: '🌞 Stab und Baum werfen Schatten.<br><b>Warum sind die beiden Dreiecke ähnlich?</b>', r: 'Die Sonne scheint gleich schräg', falsch: [['Stab und Baum sind gleich hoch', 'Dann bräuchtest du gar nicht zu rechnen. 😄'], ['Die Schatten sind gleich lang', 'Der Schatten vom Baum ist viel länger.']], tipps: ['Welcher Winkel ist bei beiden Dreiecken gleich?'], lob: 'Die Winkel sind gleich. Also ist auch die Form gleich.', loesung: '<b>Die Sonne scheint gleich schräg.</b> Alle Winkel sind gleich.' });
VCB.chat('1-aehnlichkeit', {
  teile: [
    { t: 'Vergrößern ohne Verzerren', video: [0, 23.1], weiter: ['2-foto-zerren.html', 'Foto zerren'], fragen: [verzerrt, hoehe] },
    { t: 'Fehlende Seite finden', video: [23.1, 46.2], weiter: ['3-figurenfamilie.html', 'Figurenfamilie'], fragen: [faktor, seite, kleiner] },
    { t: 'Der Baum', video: [46.2, 73], weiter: ['5-strahlensatz-eins.html', 'Strahlensatz'], fragen: [baum, warum] },
  ],
  lexikon: [[/streckfaktor|\bk\b/, 'Der <b>Streckfaktor k</b> ist neu geteilt durch alt. Alle Seiten werden mit k malgenommen.'], [/aehnlich/, '<b>Ähnlich</b> heißt: gleiche Form, andere Größe.'], [/schatten|baum/, 'Vergleiche die Schatten: groß geteilt durch klein. So oft passt auch der Stab in den Baum.']],
});
})();
