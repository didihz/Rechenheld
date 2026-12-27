/* Fragen für den Chat zum Video 1 „Strichliste, Säulendiagramm, Runden“. Aufbau: siehe ../../video-chat.js
   Die Zahlen werden bei jedem Durchgang neu gewürfelt. */
(() => {
const zuf = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const einer = a => a[zuf(0, a.length - 1)];
const mische = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const fmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const TIERE = [['🐶', 'Hunde'], ['🐱', 'Katzen'], ['🐰', 'Hasen'], ['🐟', 'Fische'], ['🐹', 'Hamster'], ['🐴', 'Pferde']];
const SPORT = [['⚽', 'Fußball'], ['🏊', 'Schwimmen'], ['🏀', 'Basketball'], ['🚲', 'Radfahren']];

/* ---------- Bilder ---------- */
// Strichliste; ohneBuendel = alle Striche gerade nebeneinander; zahlen = Zählhilfe darüber
function striche(n, { ohneBuendel, zahlen } = {}) {
  let x = 14, s = '';
  const strich = () => { s += `<path d="M${x} 28V72" stroke="#1d2430" stroke-width="5" stroke-linecap="round"/>`; x += 14; };
  const zahl = (wo, z) => { if (zahlen) s += `<text x="${wo}" y="17" text-anchor="middle" font-size="16" font-weight="800" fill="#1f7a4d">${z}</text>`; };
  if (ohneBuendel) for (let i = 0; i < n; i++) strich();
  else {
    const p = Math.floor(n / 5);
    for (let i = 1; i <= p; i++) {
      const a = x; for (let k = 0; k < 4; k++) strich();
      s += `<path d="M${a - 8} 64L${x - 6} 36" stroke="#1f9a5d" stroke-width="5" stroke-linecap="round"/>`;
      zahl(a + 21, i * 5); x += 16;
    }
    for (let i = p * 5 + 1; i <= n; i++) { zahl(x, i); strich(); }
  }
  const b = Math.max(x, 200);
  return `<svg viewBox="0 ${zahlen ? 0 : 20} ${b} ${zahlen ? 80 : 60}" style="max-width:${b * 1.3}px" role="img" aria-label="Strichliste">${s}</svg>`;
}
function saeulen(werte, markiert, pfeil) {
  const y = h => 174 - h * 16, farben = ['#1f7a4d', '#5fb487', '#8fcfae', '#13492e'];
  let s = '';
  for (let i = 0; i <= 10; i++) s += `<path d="M30 ${y(i)}H290" stroke="#d5dce5"/><text x="24" y="${y(i) + 4}" text-anchor="end" font-size="12" font-weight="700" fill="#1d2430">${i}</text>`;
  werte.forEach(([ic, , w], i) => {
    const x = 46 + i * 62, m = i === markiert;
    s += `<rect x="${x}" y="${y(w)}" width="38" height="${w * 16}" fill="${farben[i]}"${m ? ' stroke="#f59e0b" stroke-width="4"' : ''}/><text x="${x + 19}" y="198" text-anchor="middle" font-size="20">${ic}</text>`;
    if (m && pfeil) s += `<path d="M${x} ${y(w)}H34m9-6l-9 6l9 6" fill="none" stroke="#c92a2a" stroke-width="3"/>`;
  });
  return `<svg viewBox="0 0 296 206" role="img" aria-label="Säulendiagramm: ${werte.map(w => w[1]).join(', ')}">${s}<path d="M30 8V174H290" fill="none" stroke="#1d2430" stroke-width="2"/></svg>`;
}
// Berg mit Kugel wie im Video
const hoehe = t => 118 - 84 * Math.exp(-((t - .5) ** 2) / .045);
const ort = t => [30 + t * 240, hoehe(t) - 9];
function berg(n) {
  const T = Math.floor(n / 1000) * 1000, t = (n - T) / 1000, [x, y] = ort(t);
  let p = 'M30 122'; for (let i = 0; i <= 40; i++) p += `L${30 + i * 6} ${hoehe(i / 40).toFixed(1)}`;
  return `<svg viewBox="0 0 300 156" role="img" aria-label="Ein Berg zwischen ${fmt(T)} und ${fmt(T + 1000)}. Die Kugel liegt bei ${fmt(n)}."><path d="${p}L270 122Z" fill="#d2ebde" stroke="#1f7a4d" stroke-width="2.5"/><path d="M22 122H278M30 116v12M150 116v12M270 116v12" stroke="#1d2430" stroke-width="2"/>
<text x="34" y="146" text-anchor="middle" font-size="15" font-weight="800">${fmt(T)}</text><text x="150" y="144" text-anchor="middle" font-size="12" fill="#5a6475">${fmt(T + 500)}</text><text x="266" y="146" text-anchor="middle" font-size="15" font-weight="800">${fmt(T + 1000)}</text>
<text x="${x + (t > .5 ? 16 : t < .5 ? -16 : 0)}" y="${y - 14}" text-anchor="middle" font-size="14" font-weight="800" fill="#b3261e">${fmt(n)}</text><circle data-t="${t}" cx="${x}" cy="${y}" r="9" fill="#f5b82e" stroke="#1d2430" stroke-width="2"/></svg>`;
}
function rolle(blase, ziel) {
  const k = blase.querySelector('circle'), a = +k.dataset.t, dauer = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 1100;
  let start;
  const schritt = z => {
    start ??= z; const f = Math.min(1, (z - start) / dauer), [x, y] = ort(a + (ziel - a) * f * f);
    k.setAttribute('cx', x); k.setAttribute('cy', y); if (f < 1) requestAnimationFrame(schritt);
  };
  requestAnimationFrame(schritt);
}

/* ---------- Teil 1: Strichliste ---------- */
function zaehlen() {
  const n = einer([7, 8, 9, 12, 13, 14]), p = Math.floor(n / 5), r = n % 5, [ic, tier] = einer(TIERE);
  return {
    art: 'zahl', video: [28.4, 42.7],
    q: `Eine Klasse wählt ihr Lieblingstier. ${ic}<br><b>Wie viele Kinder mögen ${tier}?</b>`, bild: striche(n),
    pruefe: z => z === n || (z === n - p ? 'Schau auf den <b>schrägen Strich</b>. Zählt er auch?' : z === p + r ? 'Wie viele Kinder stecken in <b>einem Päckchen</b>?' : null),
    tipps: ['Fang mit den <b>Päckchen</b> an. Wie viele Striche hat eins?', 'Zähle so weiter:' + striche(n, { zahlen: true })],
    lob: `${p > 1 ? '5, 10' : '5'} und dann noch ${r}: <b>${n}</b>.`, loesung: `Es sind <b>${n}</b>:` + striche(n, { zahlen: true }),
  };
}
function fehlerFinden() {
  const n = zuf(6, 9), [ic, tier] = einer(TIERE), name = einer(['Ben', 'Mia', 'Can', 'Lea']);
  return {
    art: 'wahl', video: [28.4, 33.3],
    q: `${name} hat für ${tier} ${ic} so gezählt. <b>Was würdest du ändern?</b>`, bild: striche(n, { ohneBuendel: true }),
    opts: [['Der 5. Strich geht quer', true], ['Zu jedem Strich eine Zahl schreiben', false, 'Dann wäre die Liste sehr voll. Es geht schneller.'], ['Nichts, so zählt man es schnell', false, 'Stell dir 30 Striche nebeneinander vor. Wie zählst du die schnell?']],
    tipps: ['Wie sieht ein <b>Fünfer-Päckchen</b> aus?', 'Denk an den <b>fünften</b> Strich im Video.'],
    lob: 'Jetzt siehst du sofort, wie viele es sind:' + striche(n), loesung: 'Der <b>5. Strich geht quer</b>. So entsteht ein Päckchen:' + striche(n),
  };
}
function haeufigkeit() {
  const n = zuf(4, 9), [ic, tier] = einer(TIERE);
  return {
    art: 'wahl', video: [43, 47.4],
    q: `${ic} ${tier} haben die <b>Häufigkeit ${n}</b>.<br><b>Was heißt das?</b>`,
    opts: [[`${n} Kinder haben ${tier} gewählt`, true], [`${tier} sind auf Platz ${n}`, false, 'Der Platz ist etwas anderes. Denk an die <b>Striche</b>.'], [`${n} Kinder haben mitgemacht`, false, 'Alle zusammen sind mehr. Es geht nur um <b>ein</b> Tier.']],
    tipps: ['In dem Wort steckt <b>„häufig“</b>.', 'Zähle in Gedanken die Striche bei diesem Tier.'],
    lob: 'Häufigkeit heißt: So oft kommt es vor.', loesung: `<b>${n} Kinder haben ${tier} gewählt.</b> Häufigkeit heißt: So oft kommt es vor.`,
  };
}

/* ---------- Teil 2: Säulendiagramm ---------- */
const umfrage = () => { const h = mische([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4); return mische(SPORT).map(([ic, t], i) => [ic, t, h[i]]); };
function saeuleBauen() {
  const n = zuf(6, 9), [ic, tier] = einer(TIERE);
  return {
    art: 'saeule', name: tier, video: [51.2, 62.8],
    q: `Aus Strichen wird eine Säule. ${ic}<br><b>Baue die Säule für ${tier}.</b>`, bild: striche(n),
    pruefe: h => h === n || (h === n - 1 ? 'Fast! Hast du den schrägen Strich mitgezählt?' : h < n ? 'Deine Säule ist noch zu <b>niedrig</b>.' : 'Deine Säule ist zu <b>hoch</b>.'),
    tipps: ['<b>Ein Kind</b> ist <b>ein Kästchen</b>.', 'Zähle erst die Striche:' + striche(n, { zahlen: true })],
    lob: `${n} Kinder, also ${n} Kästchen hoch.`, loesung: `${n} Striche, also ist die Säule <b>${n} Kästchen</b> hoch.`,
  };
}
function ablesen() {
  const w = umfrage(), i = zuf(0, 3), [ic, sport, n] = w[i];
  return {
    art: 'zahl', video: [66.6, 77.9],
    q: `<b>Wie viele Kinder mögen ${sport}?</b> ${ic}`, bild: saeulen(w),
    pruefe: z => { if (z === n) return true; const a = w.find(x => x[2] === z); return a ? `Das ist die Säule für ${a[1]} ${a[0]}. Such ${ic}.` : Math.abs(z - n) === 1 ? 'Ganz knapp daneben. Geh von oben <b>gerade</b> nach links.' : null; },
    tipps: [`Such unten ${ic}. Wo hört die Säule <b>oben</b> auf?`, 'Folge dem Pfeil:' + saeulen(w, i, true)],
    lob: `Von oben nach links zur Zahl: <b>${n}</b>.`, loesung: `Es sind <b>${n}</b> Kinder:` + saeulen(w, i, true),
  };
}
function vergleichen() {
  let w, a, b;
  do { w = umfrage(); [a, b] = mische([0, 1, 2, 3]).slice(0, 2).sort((x, y) => w[y][2] - w[x][2]); } while (w[a][2] - w[b][2] < 2);
  const [ia, ta, x] = w[a], [ib, tb, y] = w[b], d = x - y;
  return {
    art: 'zahl', video: [66.6, 77.9],
    q: `Vergleiche ${ia} und ${ib}.<br><b>Wie viele Kinder mehr mögen ${ta} als ${tb}?</b>`, bild: saeulen(w),
    pruefe: z => z === d || (z === x ? `${x} ist die ganze Säule ${ia}. Wie viel ist sie <b>höher</b> als ${ib}?` : z === y ? `${y} ist die ganze Säule ${ib}. Wie viel <b>fehlt</b> bis ${ia}?` : z === x + y ? 'Du hast beide zusammengezählt. Gesucht ist der <b>Unterschied</b>.' : null),
    tipps: ['Lies zuerst <b>beide</b> Säulen ab.', `${ia} ${x} und ${ib} ${y}. Zähle von ${y} bis ${x}.`],
    lob: `${x} − ${y} = <b>${d}</b>.`, loesung: `${ia} ${x}, ${ib} ${y}. Der Unterschied: ${x} − ${y} = <b>${d}</b>.`,
  };
}
function erklaeren() {
  return {
    art: 'text', video: [63.2, 66.3],
    q: 'Stell dir ein Diagramm <b>ohne Zahlen</b> vor.<br><b>Woran siehst du trotzdem, was gewinnt?</b> Schreib es mir.',
    pruefe: t => /klein|niedrig|kurz|kuerz/.test(t) ? false : /hoe|hoch|hoh|gro(e)?s|laeng|lang|oben/.test(t) ? true : null,
    tipps: ['Schau auf die <b>Säulen</b>. Was ist beim Sieger anders?', 'Wie <b>hoch</b> sind die Säulen?'],
    lob: 'Die höchste Säule gewinnt. Das ist der Vorteil am Bild.', loesung: 'Die höchste Säule gewinnt.',
  };
}

/* ---------- Teil 3: Runden (auf Tausender) ---------- */
// Vier verschiedene Ziffern ohne 0; hunderter kann vorgegeben werden
function vierstellig(hunderter) {
  const h = hunderter ?? einer([1, 2, 3, 4, 6, 7, 8, 9]);
  const [t, z, e] = mische([1, 2, 3, 4, 5, 6, 7, 8].filter(x => x !== h));
  return t * 1000 + h * 100 + z * 10 + e;
}
const teile = n => { const T = Math.floor(n / 1000) * 1000, auf = n - T >= 500; return { T, auf, r: T + (auf ? 1000 : 0), h: Math.floor(n / 100) % 10 }; };
function kugel() {
  const n = vierstellig(), { T, auf, r } = teile(n);
  return {
    art: 'wahl', fest: true, video: [92.5, 105.5],
    q: `Die Kugel liegt bei ${fmt(n)}. <b>Wohin rollt sie?</b>`, bild: berg(n), zeige: b => rolle(b, auf ? 1 : 0),
    opts: [[fmt(T), !auf, 'Schau, wohin sie rollt.'], [fmt(T + 1000), auf, 'Schau, wohin sie rollt.']],
    tipps: [`Oben auf dem Berg ist ${fmt(T + 500)}. Liegt die Kugel <b>links</b> oder <b>rechts</b> davon?`],
    lob: `${fmt(r)} liegt näher.`, loesung: `Zu <b>${fmt(r)}</b>, das liegt näher.`,
  };
}
function stelle() {
  const n = vierstellig(), { h } = teile(n);
  return {
    art: 'ziffer', zahl: String(n), video: [106.5, 113.4],
    q: `Jetzt ohne Berg. Runde ${fmt(n)} auf <b>Tausender</b>.<br><b>Welche Ziffer entscheidet?</b> Tippe sie an.`,
    pruefe: i => i === 1 || (i === 0 ? 'Das ist die Tausenderstelle, die wird gerundet. Wer <b>entscheidet</b>?' : 'Das ist zu weit rechts. Geh näher an die Tausender.'),
    tipps: ['Wo steht die <b>Tausenderstelle</b>?', 'Es ist die Ziffer <b>rechts neben</b> den Tausendern.'],
    lob: `Die ${h} steht rechts neben den Tausendern.`, loesung: `Es ist die <b>${h}</b>. Sie steht rechts neben den Tausendern.`,
  };
}
function runden() {
  const n = vierstellig(), { T, auf, r, h } = teile(n), regel = `Rechts daneben steht die ${h}. Also ${auf ? 'aufrunden' : 'abrunden'}`;
  return {
    art: 'zahl', video: [106.5, 120.5],
    q: `<b>Runde ${fmt(n)} auf Tausender.</b>`,
    pruefe: z => z === r || (z === T || z === T + 1000 ? `Schau noch einmal auf die <b>${h}</b>. Auf oder ab?` : z === r / 1000 ? 'Die Ziffer stimmt. Es sind aber <b>Tausender</b>. Was fehlt?' : z === Math.round(n / 100) * 100 ? 'Das ist auf <b>Hunderter</b> gerundet. Gesucht sind Tausender.' : z === Math.round(n / 10) * 10 ? 'Das ist auf <b>Zehner</b> gerundet. Gesucht sind Tausender.' : z === n + 1000 || z === n ? 'Nach dem Runden stehen hinten <b>nur Nullen</b>.' : null),
    tipps: ['Welche Ziffer steht <b>rechts neben</b> den Tausendern?', '<b>0 1 2 3 4</b> ↓ ab<br><b>5 6 7 8 9</b> ↑ auf'],
    lob: `${regel}: ${fmt(n)} ≈ <b>${fmt(r)}</b>.`, loesung: `${regel}: ${fmt(n)} ≈ <b>${fmt(r)}</b>.`,
  };
}
function gipfel() {
  const T = zuf(2, 8) * 1000, n = T + 500;
  return {
    art: 'wahl', fest: true, video: [113.6, 120.4],
    q: `Knifflig: ${fmt(n)} liegt <b>genau oben</b>.<br><b>Wohin runden wir auf Tausender?</b>`, bild: berg(n), zeige: b => rolle(b, 1),
    opts: [[fmt(T), false, 'Beide sind gleich weit weg.'], [fmt(T + 1000), true]],
    tipps: ['Die Regel hilft: Gehört die <b>5</b> zu „ab“ oder zu „auf“?'],
    lob: 'Beide sind gleich weit weg. Darum gibt es eine Regel: <b>Ab 5 wird aufgerundet.</b>', loesung: `Darum gibt es eine Regel: <b>Ab 5 wird aufgerundet.</b> Also ${fmt(T + 1000)}.`,
  };
}
function irrtum() {
  const T = zuf(2, 8) * 1000, n = T + 480 + zuf(1, 9), name = einer(['Mia', 'Ben', 'Lea', 'Can']);
  return {
    art: 'wahl', video: [106.5, 120.5],
    q: `${name} rundet ${fmt(n)} auf Tausender und sagt: „Die 8 ist groß. Also ${fmt(T + 1000)}.“<br><b>Was antwortest du?</b>`,
    opts: [['Nein, nur die 4 entscheidet', true], ['Ja, die 8 ist groß', false, 'Welche Ziffer steht <b>direkt</b> neben den Tausendern?'], ['Ja, es ist fast 500', false, `Fast reicht nicht. Ist ${fmt(n)} schon über den Berg?`]],
    tipps: ['Wer entscheidet? Die Ziffer <b>rechts neben</b> den Tausendern.', 'Stell dir den Berg vor:' + berg(n)],
    lob: `Die 4 heißt abrunden: <b>${fmt(T)}</b>.`, loesung: `Nur die <b>4</b> entscheidet. Also abrunden: <b>${fmt(T)}</b>.` + berg(n),
  };
}

window.VIDEO_CHATS = window.VIDEO_CHATS || {};
window.VIDEO_CHATS['1-daten-und-runden'] = {
  hallo: 'Hey! 👋 Hast du das Video gesehen? Dann zeig mir, was du verstanden hast.<br><b>Womit starten wir?</b>',
  teile: [
    { t: 'Strichliste', video: [12.6, 47.4], weiter: ['2-striche-lesen.html', 'Striche lesen'], fragen: [zaehlen, fehlerFinden, haeufigkeit] },
    { t: 'Säulendiagramm', video: [48.3, 80], weiter: ['5-saeulen-ablesen.html', 'Säulen ablesen'], fragen: [saeuleBauen, ablesen, vergleichen, erklaeren] },
    { t: 'Runden', video: [81.4, 135.2], weiter: ['../../mathe-snacks.html#s=nat', 'Mathe-Snack: Natürliche Zahlen'], fragen: [kugel, stelle, gipfel, runden, irrtum] },
  ],
  lexikon: [
    [/haeufig/, '<b>Häufigkeit</b> heißt: So oft kommt etwas vor.'],
    [/aufrund|abrund|runde/, 'Beim <b>Runden</b> schaust du auf die Ziffer rechts neben der Stelle.<br><b>0 bis 4</b>: abrunden. <b>5 bis 9</b>: aufrunden.'],
    [/tausender|hunderter|zehner|stellenwert/, 'Von rechts nach links: <b>Einer, Zehner, Hunderter, Tausender</b>.'],
    [/saeule|diagramm/, 'Ein <b>Säulendiagramm</b> ist ein Bild zur Liste. Je höher die Säule, desto mehr Kinder.'],
    [/strich|paeckchen|buendel|quer|schraeg/, 'In der <b>Strichliste</b> ist jedes Kind ein Strich. Der fünfte geht quer:' + striche(5)],
    [/ueberschrift/, 'Die <b>Überschrift</b> sagt, worum es im Diagramm geht.'],
    [/\bki\b|roboter|\becht|wer bist/, 'Ich bin der Rechenheld-Bot. Meine Fragen und Tipps sind vorbereitet.'],
    [/^(hallo|hi|hey)\b/, 'Hallo! 👋'],
  ],
};
})();
