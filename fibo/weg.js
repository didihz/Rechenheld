/* Fibo – Lösungswege: zu jeder Aufgabe aus lib/aufgaben.js kurze Schritte und, wo es hilft, ein Bild.
   schritte(id,t) → Liste kurzer Zeilen; die letzte enthält das Ergebnis. */
window.FiboWeg = (() => {
  const { T, f, F, rd, gcd, lcm, fm } = RHA;
  const z = s => +String(s).replace(/[−–]/g, '-').replace(/ /g, '').replace(',', '.');
  const n = x => f(x, 5),
    kl = x => (x < 0 ? `(${n(x)})` : n(x));
  const NUM = '(\\(?[−-]?[\\d]+(?:,\\d+)?\\)?)',
    zz = s => z(String(s).replace(/[()]/g, ''));
  function text(q) {
    return q
      .replace(/<svg.*?<\/svg>/gs, ' ')
      .replace(/= -(\d)/g, '= −$1')
      .replace(/<span class="box"><\/span>/g, '□')
      .replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '[$1/$2]')
      .replace(/<small>.*?<\/small>/g, '')
      .replace(/<br>/g, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const svgT = q => [...q.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]);
  const erg = s => `<b>${s}</b>`;

  /* Rechnung a op b in kleine Schritte zerlegen */
  function rechne(a, op, b) {
    if (op == '+' || op == '−') {
      const s = op == '+' ? 1 : -1,
        r = rd(a + s * b, 5);
      if (a < 0 || b < 0 || r < 0) {
        if (b < 0)
          return [`${op == '+' ? '+ (−)' : '− (−)'} wird zu ${op == '+' ? '−' : '+'}`, `${n(a)} ${op == '+' ? '−' : '+'} ${n(-b)} = ${erg(n(r))}`];
        return [
          `Starte bei ${n(a)}. Geh ${n(b)}${Number.isInteger(b) ? (b == 1 ? ' Schritt' : ' Schritte') : ''} nach ${s > 0 ? 'rechts' : 'links'}.`,
          `${n(a)} ${op} ${n(b)} = ${erg(n(r))}`,
        ];
      }
      if (Number.isInteger(a) && Number.isInteger(b) && b > 9) {
        const t = [],
          h = Math.floor(b / 100) * 100,
          ze = Math.floor((b % 100) / 10) * 10,
          e = b % 10;
        let c = a;
        for (const x of [h, ze, e])
          if (x) {
            t.push(`${n(c)} ${op} ${x} = ${n(c + s * x)}`);
            c += s * x;
          }
        t[t.length - 1] = t[t.length - 1].replace(/= (.*)$/, (m, x) => `= ${erg(x)}`);
        if (a > 9 && a < 100 && b < 100 && !e)
          return [
            `Nur die Zehner ändern sich: ${Math.floor(a / 10)} ${op} ${b / 10} = ${Math.floor(a / 10) + (s * b) / 10}`,
            a % 10 ? `Die ${a % 10} Einer bleiben: ${erg(n(r))}` : `Also ${n(a)} ${op} ${n(b)} = ${erg(n(r))}`,
          ];
        return [t.length > 1 ? `Zerlege ${b} in ${[h, ze, e].filter(x => x).join(' + ')}.` : `Starte bei ${n(a)}.`, ...t];
      }
      if (!Number.isInteger(a) || !Number.isInteger(b)) {
        const k = Math.max(...[a, b].map(x => (String(x).split('.')[1] || '').length)),
          g = x => x.toFixed(k).replace('.', ',');
        /* in Schritten: erst die Ganzen, dann Zehntel, dann Hundertstel */
        const t = [],
          gz = Math.floor(b),
          zt = Math.floor(rd((b - gz) * 10, 5)) / 10,
          ht = rd(b - gz - zt, 5);
        let c = a;
        for (const x of [gz, zt, ht])
          if (x) {
            const y = rd(c + s * x, 5);
            t.push(`${n(c)} ${op} ${n(x)} = ${n(y)}`);
            c = y;
          }
        t[t.length - 1] = t[t.length - 1].replace(/= (.*)$/, (m, x) => `= ${erg(x)}`);
        return [
          t.length > 1
            ? `Zerlege ${g(b)}: ${[gz, zt, ht]
                .filter(x => x)
                .map(n)
                .join(' + ')}`
            : `Komma unter Komma: ${g(a)} ${op} ${g(b)}`,
          ...t,
        ];
      }
      if (s > 0) {
        const ze = Math.ceil((a + 0.1) / 10) * 10,
          d = ze - a;
        return d < b
          ? [`Erst bis zum Zehner: ${a} + ${d} = ${ze}`, `${ze} + ${b - d} = ${erg(n(r))}`]
          : [`Starte bei ${n(a)} und zähl ${n(b)} weiter.`, `${n(a)} + ${n(b)} = ${erg(n(r))}`];
      }
      const ze = Math.floor(a / 10) * 10,
        d = a - ze;
      return d && d < b && ze
        ? [`Erst bis zum Zehner: ${a} − ${d} = ${ze}`, `${ze} − ${b - d} = ${erg(n(r))}`]
        : [`Starte bei ${n(a)} und geh ${n(b)} zurück.`, `${n(a)} − ${n(b)} = ${erg(n(r))}`];
    }
    if (op == '·') {
      const r = rd(a * b, 5);
      if (a < 0 || b < 0)
        return [
          a < 0 && b < 0 ? 'Minus mal Minus ist Plus.' : 'Minus mal Plus ist Minus.',
          `${n(Math.abs(a))} · ${n(Math.abs(b))} = ${n(Math.abs(r))} → ${erg(n(r))}`,
        ];
      if ([10, 100, 1000].includes(b) && Number.isInteger(a))
        return [`${a} ${b == 10 ? 'Zehner' : b == 100 ? 'Hunderter' : 'Tausender'}`, `${a} · ${b} = ${erg(n(r))}`];
      if ([10, 100, 1000].includes(b))
        return [`Mal ${b}: Komma ${String(b).length - 1} Stelle${b > 10 ? 'n' : ''} nach rechts.`, `${n(a)} → ${erg(n(r))}`];
      if (!Number.isInteger(a) || !Number.isInteger(b)) {
        const k = x => (String(x).split('.')[1] || '').length,
          A = Math.round(a * 10 ** k(a)),
          Bb = Math.round(b * 10 ** k(b)),
          s = k(a) + k(b);
        return [`Rechne ohne Komma: ${A} · ${Bb} = ${A * Bb}`, `${s} Stelle${s > 1 ? 'n' : ''} nach dem Komma → ${erg(n(r))}`];
      }
      if (a > 10 || b > 10) {
        let [g, k] = a > b || b <= 10 ? [a, b] : [b, a];
        if (b > 10 && a > 10) {
          g = b;
          k = a;
        }
        const t = Math.floor(g / 10) * 10,
          e = g % 10;
        return e
          ? [`Zerlege: ${g} = ${t} + ${e}`, `${t} · ${k} = ${t * k} und ${e} · ${k} = ${e * k}`, `${t * k} + ${e * k} = ${erg(n(r))}`]
          : [`${g / 10} · ${k} = ${(g / 10) * k}, dann mal 10 → ${erg(n(r))}`];
      }
      return a == 1 || b == 1
        ? [`Mal 1 ändert nichts: ${erg(n(r))}`]
        : [b > 2 ? `${a} · ${b - 1} = ${a * (b - 1)}, dann noch ${a} dazu.` : `${a} · 2 heißt: verdoppeln.`, `${a} · ${b} = ${erg(n(r))}`];
    }
    const r = rd(a / b, 5);
    if (a < 0 || b < 0)
      return [
        a < 0 != b < 0 ? 'Verschiedene Vorzeichen: Ergebnis ist negativ.' : 'Gleiche Vorzeichen: Ergebnis ist positiv.',
        `${n(Math.abs(a))} : ${n(Math.abs(b))} = ${n(Math.abs(r))} → ${erg(n(r))}`,
      ];
    if ([10, 100, 1000].includes(b) && !Number.isInteger(a))
      return [`Durch ${b}: Komma ${String(b).length - 1} Stelle${b > 10 ? 'n' : ''} nach links.`, `${n(a)} → ${erg(n(r))}`];
    if (Number.isInteger(a) && r > 10 && Number.isInteger(r)) {
      const g = Math.floor(r / 10) * 10 * b;
      return g == a
        ? [`${b} · ${r} = ${a}`, `Also ${a} : ${b} = ${erg(n(r))}`]
        : [
            `Zerlege: ${a} = ${g} + ${a - g}`,
            `${g} : ${b} = ${g / b} und ${a - g} : ${b} = ${(a - g) / b}`,
            `${g / b} + ${(a - g) / b} = ${erg(n(r))}`,
          ];
    }
    const kb = (String(b).split('.')[1] || '').length;
    if (kb) {
      const p = 10 ** kb,
        A = rd(a * p, 5),
        B = rd(b * p, 5);
      return [`Beide mal ${p}: ${n(A)} : ${n(B)}`, ...rechne(A, ':', B).filter(x => !/^Frag/.test(x))];
    }
    if (!Number.isInteger(r)) {
      /* Rest in Zehntel und Hundertstel wechseln */
      const t = [],
        g = Math.floor(rd(a / b, 6)),
        teile = [];
      let rest = rd(a - g * b, 5);
      if (g) {
        t.push(`${g * b} : ${b} = ${g}${rest ? `, Rest ${n(rest)}` : ''}`);
        teile.push(g);
      }
      for (const [p, wort] of [
        [10, 'Zehntel'],
        [100, 'Hundertstel'],
      ]) {
        const x = rd(rest * p, 5);
        if (!rest || !Number.isInteger(x)) continue;
        const y = Math.floor(x / b);
        if (!y) continue;
        t.push(`${n(rest)} = ${x} ${wort}, ${y * b} ${wort} : ${b} = ${y} ${wort}`);
        teile.push(y / p);
        rest = rd(rest - (y * b) / p, 5);
      }
      if (!rest && teile.length) return [...t, `${teile.length > 1 ? teile.map(n).join(' + ') + ' = ' : 'Das sind '}${erg(n(r))}`];
    }
    return [`Frag umgekehrt: ${n(b)} · ? = ${n(a)}`, `${n(b)} · ${n(r)} = ${n(a)} → ${erg(n(r))}`];
  }

  /* Geldbeträge: 8,80 statt 8,8 */
  const eu = x => (Number.isInteger(x) ? n(x) : fm(x));
  const kurz = (a, op, b) => {
    const r = rd(op == '+' ? a + b : op == '−' ? a - b : op == '·' ? a * b : a / b, 5);
    return [`${n(a)} ${op} ${kl(b)} = ${erg(n(r))}`];
  };
  /* Platzhalter □ über die Umkehrung */
  function luecke(q) {
    /* leichte Umkehrung kurz, sonst mit Zwischenschritten */
    const weg = (a, op, b) =>
      Math.max(Math.abs(a), Math.abs(b)) <= 20 && Number.isInteger(a) && Number.isInteger(b) ? kurz(a, op, b) : rechne(a, op, b);
    let m;
    if ((m = q.match(new RegExp(`^□ ([+·−:]) ${NUM} = ${NUM}$`)))) {
      const b = zz(m[2]),
        c = zz(m[3]),
        u = { '+': '−', '−': '+', '·': ':', ':': '·' }[m[1]];
      return [`Rechne rückwärts: ${n(c)} ${u} ${kl(b)}`, ...weg(c, u, b)];
    }
    if ((m = q.match(new RegExp(`^${NUM} ([+·−:]) □ = ${NUM}$`)))) {
      const a = zz(m[1]),
        c = zz(m[3]);
      if (m[2] == '+') return [`Was fehlt von ${n(a)} bis ${n(c)}?`, ...weg(c, '−', a)];
      if (m[2] == '−' && c < 0 && a > 0)
        return [`Von ${n(c)} bis 0 sind es ${n(-c)}, von 0 bis ${n(a)} sind es ${n(a)}.`, `${n(-c)} + ${n(a)} = ${erg(n(rd(a - c, 5)))}`];
      if (m[2] == '−') return [`Wie weit ist es von ${n(c)} bis ${n(a)}?`, ...weg(a, '−', c)];
      if (m[2] == '·') return [`Teile: ${n(c)} : ${kl(a)}`, ...weg(c, ':', a)];
      return [`Teile: ${n(a)} : ${kl(c)}`, ...weg(a, ':', c)];
    }
    return null;
  }
  const br = s => s.split('/').map(z);
  const folge = q => (/^\d+, \d+, \d+, \d+, □$/.test(q) ? q.match(/\d+/g).map(Number) : null);
  const EIN = { 'm>cm': 100, 'kg>g': 1000, 'h>min': 60, '€>ct': 100, 'km>m': 1000, 'cm>mm': 10, 't>kg': 1000 };
  /* kleiner Rechner für Proben: + − · Klammern */
  function rechnen(s) {
    const t = s.match(/[\d.]+|[-+*()]/g) || [];
    let i = 0;
    const atom = () => {
        const x = t[i++];
        if (x == '-') return -atom();
        if (x == '(') {
          const v = summe();
          i++;
          return v;
        }
        return parseFloat(x);
      },
      mal = () => {
        let v = atom();
        while (t[i] == '*') {
          i++;
          v *= atom();
        }
        return v;
      },
      summe = () => {
        let v = mal();
        while (t[i] == '+' || t[i] == '-') v += (t[i++] == '+' ? 1 : -1) * mal();
        return v;
      };
    const v = /^[\d\s.+*()-]+$/.test(s) ? summe() : NaN;
    return i == t.length ? rd(v, 4) : NaN;
  }
  const W = {
    hal(q, t) {
      const m = q.match(/(Doppelte|Hälfte) von (\d+)/),
        a = +m[2],
        ze = Math.floor(a / 10) * 10,
        e = a - ze,
        d = m[1] == 'Doppelte';
      if (d && (a < 11 || !e)) return [`Das Doppelte heißt ${a} + ${a}`, `${a} + ${a} = ${erg(t.ah)}`];
      if (d) return [`Zerlege: ${ze} + ${e}`, `${ze} + ${ze} = ${2 * ze} und ${e} + ${e} = ${2 * e}`, `${2 * ze} + ${2 * e} = ${erg(t.ah)}`];
      if (a < 21 || !e) return [`Welche Zahl plus sich selbst gibt ${a}?`, `${a / 2} + ${a / 2} = ${a} → ${erg(t.ah)}`];
      return [`Zerlege: ${ze} + ${e}`, `Halb: ${n(ze / 2)} und ${n(e / 2)}`, `${n(ze / 2)} + ${n(e / 2)} = ${erg(t.ah)}`];
    },
    mus(q, t) {
      const l = folge(q),
        d = l[1] - l[0];
      if (l[2] - l[1] != d) return [`Von ${l[0]} zu ${l[1]}: mal 2. Von ${l[1]} zu ${l[2]}: auch mal 2.`, `${l[3]} · 2 = ${erg(t.ah)}`];
      const w = `${d < 0 ? '−' : '+'} ${Math.abs(d)}`;
      return [`Schau auf die Sprünge: immer ${w}`, `${l[3]} ${w} = ${erg(t.ah)}`];
    },
    gel(q, t) {
      const m = q.match(/kostet (\d+) €. Du zahlst mit (\d+)/);
      if (!m) return ['Zähl erst die großen Beträge, dann die kleinen.', `Zusammen: ${erg(t.ah + ' €')}`];
      const p = +m[1],
        g = +m[2],
        ze = Math.ceil(p / 10) * 10;
      return ze == p || ze == g
        ? [`Ergänze von ${p} bis ${g}.`, `${p} + ${g - p} = ${g} → ${erg(t.ah)}`]
        : [`Von ${p} bis ${ze}: ${ze - p}`, `Von ${ze} bis ${g}: ${g - ze}`, `${ze - p} + ${g - ze} = ${erg(t.ah)}`];
    },
    nat(q, t) {
      let m;
      if ((m = q.match(/^Runde (\d+) auf (\w+)\./))) {
        const p = { Zehner: 10, Hunderter: 100, Tausender: 1000 }[m[2]],
          x = +m[1],
          d = Math.floor((x % p) / (p / 10));
        return [
          `Schau rechts daneben: Dort steht die ${d}.`,
          `${d} ist ${d < 5 ? 'kleiner als 5: abrunden' : '5 oder mehr: aufrunden'} → ${erg(t.ah)}`,
        ];
      }
      if ((m = q.match(/^(\d+) \+ □ · (\d+) = (\d+)$/))) {
        const r = m[3] - m[1];
        return [`Nimm zuerst ${m[1]} weg: ${m[3]} − ${m[1]} = ${r}`, `${r} : ${m[2]} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/^(\d+) \+ (\d+) · (\d+) =/)))
        return ['Punkt vor Strich!', `Zuerst ${m[2]} · ${m[3]} = ${m[2] * m[3]}`, `Dann ${m[1]} + ${m[2] * m[3]} = ${erg(t.ah)}`];
      if ((m = q.match(/^\((\d+) − (\d+)\) · (\d+) =/)))
        return ['Die Klammer zuerst!', `${m[1]} − ${m[2]} = ${m[1] - m[2]}`, `${m[1] - m[2]} · ${m[3]} = ${erg(t.ah)}`];
    },
    gro(q, t) {
      let m;
      if ((m = q.match(/^□ h (\d+) min = (\d+) min/)))
        return [`Nimm die ${m[1]} min weg: ${m[2] - m[1]} min`, `60 min = 1 h → ${m[2] - m[1]} : 60 = ${erg(t.ah)}`];
      if ((m = q.match(/^(\d+) h (\d+) min = □ min/)))
        return [`1 h = 60 min → ${m[1]} · 60 = ${m[1] * 60} min`, `${m[1] * 60} + ${m[2]} = ${erg(t.ah)}`];
      if ((m = q.match(/^([\d,]+) (\S+) = □ (\S+)$/)) || (m = q.match(/^□ (\S+) = ([\d,]+) (\S+)$/))) {
        let x, a, b;
        if (q[0] == '□') {
          [, b, x, a] = m;
        } else [, x, a, b] = m;
        x = z(x);
        const k = EIN[a + '>' + b];
        if (k) return [`1 ${a} = ${k} ${b}. Kleinere Einheit: mal ${k}.`, `${n(x)} · ${k} = ${erg(t.ah)}`];
        const u = EIN[b + '>' + a];
        if (u) return [`${u} ${a} = 1 ${b}. Größere Einheit: geteilt durch ${u}.`, `${n(x)} : ${u} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/wiegt ([\d,]+) kg.*wiegen (\d+) Pakete/)))
        return [`${m[1]} kg = ${n(z(m[1]) * 1000)} g`, `${n(z(m[1]) * 1000)} · ${m[2]} = ${erg(t.ah)}`];
      if ((m = q.match(/beginnt um (\d+):(\d+) Uhr und dauert (\d+) min/))) {
        const d = +m[3],
          h = Math.floor(d / 60),
          r = d % 60;
        return [`1 h = 60 min → ${d} min = ${h} h ${r} min`, `${m[1]}:${m[2]} + ${h} h = ${+m[1] + h}:${m[2]}`, `Dann noch ${r} min → ${erg(t.ah)}`];
      }
    },
    bru(q, t) {
      let m;
      if ((m = q.match(/^\[(\d+)\/(\d+)\] von (\d+) =/))) {
        const e = m[3] / m[2];
        return m[1] == 1
          ? [`Teile ${m[3]} in ${m[2]} gleiche Teile.`, `${m[3]} : ${m[2]} = ${erg(t.ah)}`]
          : [`Ein Teil: ${m[3]} : ${m[2]} = ${e}`, `${m[1]} Teile: ${m[1]} · ${e} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/^\[(\d+)\/(\d+)\] = \[(\d+)\/□\]/)))
        return [`Von ${m[1]} zu ${m[3]}: mal ${m[3] / m[1]}`, `Unten genauso: ${m[2]} · ${m[3] / m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/^\[(\d+)\/(\d+)\] = \[□\/(\d+)\]/)))
        return [`Von ${m[2]} zu ${m[3]}: mal ${m[3] / m[2]}`, `Oben genauso: ${m[1]} · ${m[3] / m[2]} = ${erg(t.ah)}`];
      if ((m = q.match(/^Kürze vollständig: \[(\d+)\/(\d+)\]/))) {
        const g = gcd(+m[1], +m[2]);
        return [`Beide Zahlen sind durch ${g} teilbar.`, `${F(m[1] + ' : ' + g, m[2] + ' : ' + g)} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/^\[(\d+)\/(\d+)\] · (\d+) =/))) {
        const r = F(m[1] * m[3], m[2]);
        return [`Nur der Zähler wird mal ${m[3]} genommen.`, `${F(m[1] + ' · ' + m[3], m[2])} = ${r}${r == t.ah ? '' : ' = ' + erg(t.ah)}`];
      }
      if ((m = q.match(/^\[(\d+)\/(\d+)\] ([+−]) \[(\d+)\/(\d+)\] =/))) {
        const [a, b, c, d] = [m[1], m[2], m[4], m[5]].map(Number),
          s = m[3] == '+' ? 1 : -1,
          k = lcm(b, d),
          A = (a * k) / b,
          C = (c * k) / d,
          r = F(A + s * C, k);
        return b == d
          ? ['Gleiche Nenner: nur die Zähler zusammenrechnen.', `${F(a + ' ' + m[3] + ' ' + c, b)} = ${r}${r == t.ah ? '' : ' = ' + erg(t.ah)}`]
          : [`Gleicher Nenner für ${b} und ${d}: ${k}`, `${F(A, k)} ${m[3]} ${F(C, k)}`, `= ${r}${r == t.ah ? '' : ' = ' + erg(t.ah)}`];
      }
    },
    dez(q, t) {
      let m;
      if ((m = q.match(/^\[(\d+)\/(\d+)\] als Dezimalzahl/))) {
        const h = 10 % m[2] == 0 ? 10 : 100;
        return [`Erweitere auf ${h == 10 ? 'Zehntel' : 'Hundertstel'}: ${F(m[1], m[2])} = ${F((m[1] * h) / m[2], h)}`, `= ${erg(t.ah)}`];
      }
      if ((m = q.match(/^Runde (\S+) auf Zehntel/))) {
        const d = (m[1].split(',')[1] || '').padEnd(2, '0')[1];
        return [`Schau auf die 2. Stelle nach dem Komma: ${d}`, `${d < 5 ? 'kleiner als 5: abrunden' : '5 oder mehr: aufrunden'} → ${erg(t.ah)}`];
      }
      if ((m = q.match(/^(\S+) als Bruch/))) {
        const k = m[1].split(',')[1].length,
          h = 10 ** k,
          a = +m[1].split(',')[1],
          g = gcd(a, h);
        return [`${k} Stelle${k > 1 ? 'n' : ''} nach dem Komma: ${F(a, h)}`, `Kürze durch ${g} → ${erg(t.ah)}`];
      }
    },
    tei(q, t) {
      let m;
      if ((m = q.match(/^Ist (\d+) durch (\d+) teilbar/))) {
        const x = m[1],
          d = +m[2],
          e = +x[x.length - 1],
          s = [...x].reduce((a, c) => a + +c, 0);
        return d == 3
          ? [`Quersumme: ${[...x].join(' + ')} = ${s}`, `${s} ist ${s % 3 ? 'nicht ' : ''}durch 3 teilbar → ${erg(t.ah)}`]
          : [`Schau auf die letzte Ziffer: ${e}`, `Durch ${d} geht es nur bei ${{ 2: '0, 2, 4, 6, 8', 5: '0 oder 5', 10: '0' }[d]} → ${erg(t.ah)}`];
      }
      if ((m = q.match(/^Das (\d+)\. Vielfache von (\d+)/)))
        return [`${m[1]}. Vielfaches heißt: ${m[1]} mal ${m[2]}`, `${m[1]} · ${m[2]} = ${erg(t.ah)}`];
      const tl = x => {
        const r = [];
        for (let i = 1; i <= x; i++) if (x % i == 0) r.push(i);
        return r;
      };
      if ((m = q.match(/^ggT\((\d+); (\d+)\)/))) {
        const g = t.chk.v,
          r = x => {
            const l = tl(x);
            return (l.length > 8 ? '… ' + l.slice(-7).join(', ') : l.join(', ')).replace(new RegExp(`(^|\\s)${g}(?=,|$)`), `$1<u>${g}</u>`);
          };
        return [`Teiler von ${m[1]}: ${r(+m[1])}`, `Teiler von ${m[2]}: ${r(+m[2])}`, `Größter gemeinsamer: ${erg(t.ah)}`];
      }
      const vf = (a, k) => {
        const l = [];
        for (let x = a; x <= k; x += a) l.push(x);
        return l.length > 6 ? '… ' + l.slice(-5).join(', ') : l.join(', ');
      };
      if ((m = q.match(/^kgV\((\d+); (\d+)\)/)))
        return [`Reihe von ${m[1]}: ${vf(+m[1], t.chk.v)}`, `Reihe von ${m[2]}: ${vf(+m[2], t.chk.v)}`, `Erste gemeinsame Zahl: ${erg(t.ah)}`];
      if ((m = q.match(/alle (\d+) min, Bus B alle (\d+) min/)))
        return [
          `Gesucht ist das kgV von ${m[1]} und ${m[2]}.`,
          `${m[1]}er-Reihe: ${vf(+m[1], t.chk.v)} · ${m[2]}er-Reihe: ${vf(+m[2], t.chk.v)}`,
          `Erstes Treffen nach ${erg(t.ah)}`,
        ];
      if ((m = q.match(/^Ist (\d+) eine Primzahl/))) {
        const l = tl(+m[1]);
        return [
          'Primzahl: nur durch 1 und sich selbst teilbar.',
          l.length == 2 ? `Durch 2, 3, 5 und 7 geht ${m[1]} nicht → ${erg('ja')}` : `${m[1]} = ${l[1]} · ${m[1] / l[1]} → ${erg('nein')}`,
        ];
      }
    },
    fla(q, t) {
      let m;
      const s = svgT(t.q).map(x => z(x.replace(/[^\d,]/g, '')));
      if ((m = q.match(/^A = (\d+) cm². Wie lang ist b/))) return [`A = a · b, also b = A : a`, `${m[1]} : ${s[0]} = ${erg(t.ah)}`];
      if (/^Quadrat/.test(q)) return ['A = Seite · Seite', `${s[0]} · ${s[0]} = ${erg(t.ah)}`];
      if (/^Berechne den Flächeninhalt A/.test(q)) return ['Fläche = Kästchen innen: a · b', `${s[0]} · ${s[1]} = ${erg(t.ah)}`];
      if (/^Berechne den Umfang u/.test(q)) return ['Umfang = einmal außen herum', `${s[0]} + ${s[1]} + ${s[0]} + ${s[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/a = (\d+) cm, b = (\d+) cm, c = (\d+) cm/)))
        return ['V = a · b · c', `${m[1]} · ${m[2]} = ${m[1] * m[2]}`, `${m[1] * m[2]} · ${m[3]} = ${erg(t.ah)}`];
      if ((m = q.match(/u = (\d+) cm, a = (\d+) cm/)))
        return [`Halber Umfang: a + b = ${m[1]} : 2 = ${m[1] / 2}`, `b = ${m[1] / 2} − ${m[2]} = ${erg(t.ah)}`];
      if (/^Berechne den Flächeninhalt der Figur/.test(q)) {
        const [w, h, o, r] = s;
        return [
          'Ergänze zum großen Rechteck.',
          `Groß: ${w} · ${h} = ${w * h}, Ecke: ${w - o} · ${h - r} = ${(w - o) * (h - r)}`,
          `${w * h} − ${(w - o) * (h - r)} = ${erg(t.ah)}`,
        ];
      }
      if ((m = q.match(/ist (\d+) cm lang, (\d+) cm breit und (\d+) cm/)))
        return [`V = ${m[1]} · ${m[2]} · ${m[3]} = ${m[1] * m[2] * m[3]} cm³`, `1000 cm³ = 1 Liter → ${erg(t.ah)}`];
      if ((m = q.match(/ist ([\d,]+) m lang und (\d+) m breit/))) return ['Bodenfläche = Länge · Breite', `${m[1]} · ${m[2]} = ${erg(t.ah)}`];
    },
    rat(q, t) {
      let m;
      if ((m = q.match(/Morgens: (\S+) °C.*?(\d+) Grad/))) return [`Starte bei ${m[1]}. Geh ${m[2]} nach oben.`, `${m[1]} + ${m[2]} = ${erg(t.ah)}`];
      if ((m = q.match(/Kontostand: (\S+) €. Es werden (\d+) €/)))
        return [`Starte bei ${m[1]}. Es kommen ${m[2]} dazu.`, `${m[1]} + ${m[2]} = ${erg(t.ah)}`];
    },
    dre(q, t) {
      let m;
      if ((m = q.match(/^Für (\d+) € bekommt man (\d+) (.+?)\. .* für (\d+) €/))) {
        const p = m[1] / m[2];
        return [`1 Stück kostet ${m[1]} : ${m[2]} = ${p} €`, `${m[4]} : ${p} = ${erg(t.ah)} Stück`];
      }
      if ((m = q.match(/^(\d+) (.+?) kosten (\d+) €. Wie viel kosten (\d+)/))) {
        const p = m[3] / m[1];
        return [`Erst auf 1: ${m[3]} : ${m[1]} = ${p} €`, `Dann mal ${m[4]}: ${p} · ${m[4]} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/(\d+) kg Äpfel kosten ([\d,]+) €. Wie viel kosten (\d+) kg/))) {
        const p = rd(z(m[2]) / m[1], 3);
        return [`1 kg: ${m[2]} : ${m[1]} = ${fm(p)} €`, `${fm(p)} · ${m[3]} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/auf (\d+) km (\d+) l Benzin. Wie viel auf (\d+) km/))) {
        const c = (m[2] / m[1]) * 100;
        return [`Auf 100 km: ${m[2]} : ${m[1] / 100} = ${n(c)} l`, `${n(c)} · ${n(m[3] / 100)} = ${erg(t.ah)}`];
      }
      const a = (q.match(/\d+/g) || []).map(Number);
      if (a.length == 3) {
        const [w1, x, w2] = a,
          e = /Pumpen/.test(q) ? 'Pumpe' : /Pferde/.test(q) ? 'Pferd' : 'Arbeiter';
        return [`1 ${e} allein: ${w1} · ${x} = ${w1 * x} ${t.unit}`, `Auf ${w2} verteilt: ${w1 * x} : ${w2} = ${erg(t.ah)}`];
      }
    },
    pro(q, t) {
      let m;
      if ((m = q.match(/^(\d+) % von □ € = ([\d,]+) €/))) {
        const k = 100 / m[1];
        return Number.isInteger(k) ? [`${m[1]} % passen ${k}-mal in 100 %.`, `${m[2]} · ${k} = ${erg(t.ah)}`] : null;
      }
      if ((m = q.match(/^(\d+) % von (\d+) € =/))) {
        const p = +m[1],
          G = +m[2],
          k = { 10: 'durch 10', 50: 'die Hälfte', 25: 'ein Viertel (durch 4)', 100: 'alles', 20: 'ein Fünftel (durch 5)' }[p];
        return k
          ? [`${p} % ist ${k}.`, `${p} % von ${G} = ${erg(t.ah)}`]
          : [`1 %: ${G} : 100 = ${n(G / 100)} €`, `${p} %: ${n(G / 100)} · ${p} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/^\[(\d+)\/(\d+)\] = □ %/))) return [`100 % : ${m[2]} = ${100 / m[2]} %`, `mal ${m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/^([\d,]+) € von (\d+) € sind □ %/)))
        return ['Teil durch Ganzes, dann mal 100', `${m[1]} : ${m[2]} = ${n(z(m[1]) / m[2])}`, `${n(z(m[1]) / m[2])} · 100 = ${erg(t.ah)}`];
      if ((m = q.match(/^(\d+) % sind ([\d,]+) €/)) || (m = q.match(/(\d+) % einer Radtour sind ([\d,]+) km/))) {
        const w = z(m[2]),
          e = rd(w / m[1], 5),
          k = 100 / m[1];
        if (Number.isInteger(k)) return [`${m[1]} % passen ${k}-mal in 100 %.`, `${m[2]} · ${k} = ${erg(t.ah)}`];
        return [`1 %: ${m[2]} : ${m[1]} = ${n(e)}`, `100 %: ${n(e)} · 100 = ${erg(t.ah)}`];
      }
      if ((m = q.match(/kostet (\d+) €. Im Sale gibt es (\d+) % Rabatt/))) {
        const r = rd((m[1] * m[2]) / 100, 2);
        return [`Rabatt: ${m[2]} % von ${m[1]} € = ${eu(r)} €`, `${m[1]} − ${eu(r)} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/ohne MwSt. (\d+) €/))) return [`19 % von ${m[1]} € = ${fm(m[1] * 0.19)} €`, `${m[1]} + ${fm(m[1] * 0.19)} = ${erg(t.ah)}`];
      if ((m = q.match(/legst (\d+) € .*Zinssatz: (\d+) %/))) return [`1 % von ${m[1]} € = ${m[1] / 100} €`, `mal ${m[2]} = ${erg(t.ah)}`];
    },
    dat(q, t) {
      let m;
      const c = [...t.q.matchAll(/class="chip">([^<]*)</g)].map(x => z(x[1])),
        s = [...c].sort((a, b) => a - b),
        su = c.reduce((a, x) => a + x, 0);
      if (/Spannweite/.test(q))
        return [`Größter Wert ${Math.max(...c)}, kleinster Wert ${Math.min(...c)}`, `${Math.max(...c)} − ${Math.min(...c)} = ${erg(t.ah)}`];
      if (/Median/.test(q)) {
        const k = s.length;
        return k % 2
          ? [`Sortiere: ${s.join(', ')}`, `In der Mitte steht ${erg(t.ah)}`]
          : [`Sortiere: ${s.join(', ')}`, `Mitte: zwischen ${s[k / 2 - 1]} und ${s[k / 2]} → ${erg(t.ah)}`];
      }
      if (/Mittelwert =$/.test(q)) return [`Alles zusammen: ${c.join(' + ')} = ${su}`, `${su} : ${c.length} = ${erg(t.ah)}`];
      if (
        (m = q.match(/^Mittelwert von 4 Zahlen ist (\d+). Drei Zahlen sind (.*?)\. Die/)) ||
        (m = q.match(/^Der Mittelwert von 4 Zahlen ist (\d+). Drei davon sind (.*?)\. Wie/))
      ) {
        const l = m[2].split(', ').map(z),
          r = l.reduce((a, x) => a + x, 0);
        return [`Alle 4 zusammen: 4 · ${m[1]} = ${4 * m[1]}`, `Die drei zusammen: ${r}`, `${4 * m[1]} − ${r} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/Wahrscheinlichkeit für (.*)\?/))) {
        const l = {
            'eine 6': '6',
            'eine gerade Zahl': '2, 4, 6',
            'eine Zahl größer als 4': '5, 6',
            'eine 1 oder 2': '1, 2',
            'eine ungerade Zahl': '1, 3, 5',
          }[m[1]],
          g = l.split(',').length;
        return [
          `Es passen: ${l}. ${g == 1 ? 'Das ist 1 Seite' : 'Das sind ' + g + ' Seiten'} von 6.`,
          `P = ${F(g, 6)}${g > 1 ? ' = ' + erg(t.ah) : ''}`,
        ];
      }
      if ((m = q.match(/(\d+) rote, (\d+) blaue, (\d+) grüne/))) {
        const g = +m[1] + +m[2] + +m[3];
        return [`Alle Kugeln: ${m[1]} + ${m[2]} + ${m[3]} = ${g}`, `Rot: ${m[1]} von ${g} → ${erg(t.ah)}`];
      }
    },
    dri(q, t) {
      let m;
      const w = svgT(t.q)
        .filter(x => /°$/.test(x))
        .map(z2 => +z2.replace(/\D/g, ''));
      if ((m = q.match(/Basiswinkel je (\d+)°/))) return [`Alle Winkel zusammen: 180°`, `180 − ${m[1]} − ${m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/Spitzenwinkel (\d+)°/)))
        return [`180 − ${m[1]} = ${180 - m[1]} bleiben übrig.`, `Auf zwei gleiche Winkel: ${180 - m[1]} : 2 = ${erg(t.ah)}`];
      if (/^Rechtwinkliges/.test(q)) return ['Alle Winkel zusammen: 180°', `180 − 90 − ${w[1]} = ${erg(t.ah)}`];
      if (/^Berechne [αγ]/.test(q)) return ['Alle Winkel zusammen: 180°', `180 − ${w[0]} − ${w[1]} = ${erg(t.ah)}`];
      if (/^Berechne den Flächeninhalt A/.test(q)) {
        const s = svgT(t.q).map(x => +x.replace(/\D/g, ''));
        return ['Das Dreieck ist ein halbes Rechteck: A = g · h : 2', `${s[0]} · ${s[1]} = ${s[0] * s[1]}, die Hälfte: ${erg(t.ah)}`];
      }
      if ((m = q.match(/A = (\d+) cm² und g = (\d+) cm/)))
        return [`Verdopple zum Rechteck: 2 · ${m[1]} = ${2 * m[1]}`, `${2 * m[1]} : ${m[2]} = ${erg(t.ah)}`];
    },
    ter(q, t) {
      let m;
      if ((m = q.match(/^Für welches x gilt (\d+)x \+ (\d+) = (\d+)/)))
        return [`− ${m[2]}: ${m[1]}x = ${m[3] - m[2]}`, `: ${m[1]} → x = ${erg(t.ah)}`];
      if ((m = q.match(/^Berechne (\d+)x ([+−]) (\d+) für x = (\S+)\.$/))) {
        const x = z(m[4]),
          p = m[1] * x;
        return [`Setze ${n(x)} für x ein: ${m[1]} · ${kl(x)} = ${n(p)}`, `${n(p)} ${m[2]} ${m[3]} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/^Fasse zusammen: (\d+)(\w) \+ (\d+)\w =/))) return [`Zähle die ${m[2]}: ${m[1]} + ${m[3]}`, `= ${erg(t.ah)}`];
      if ((m = q.match(/^Fasse zusammen: (\d+)(\w) − (\d+)\w \+ (\d+)\w =/)))
        return [`Zähle die ${m[2]}: ${m[1]} − ${m[3]} + ${m[4]} = ${m[1] - m[3] + +m[4]}`, `→ ${erg(t.ah)}`];
      if ((m = q.match(/^Fasse zusammen: (\d+)(\w) \+ (\d+) \+ (\d+)\w − (\d+) =/)))
        return [`Alle mit ${m[2]}: ${+m[1] + +m[4]}${m[2]}`, `Alle ohne: ${m[3]} − ${m[5]} = ${m[3] - m[5]}`, `Zusammen: ${erg(t.ah)}`];
      if ((m = q.match(/^Löse die Klammer auf: (−?\d+)\((\w) ([+−]) (\d+)\)/)))
        return [
          `${m[1]} trifft beide Teile in der Klammer.`,
          `${m[1]} · ${m[2]} und ${m[1]} · ${m[3] == '−' ? '(−' + m[4] + ')' : m[4]}`,
          `= ${erg(t.ah)}`,
        ];
      if ((m = q.match(/^Vereinfache: (\d+)\((\w) \+ (\d+)\) \+ (\d+)\w/)))
        return [`Klammer auflösen: ${m[1]}${m[2]} + ${m[1] * m[3]} + ${m[4]}${m[2]}`, `${m[2]} zusammenzählen: ${erg(t.ah)}`];
    },
    gle(q, t) {
      let m;
      q = q.replace(/ → x =$/, '').trim();
      if ((m = q.match(/^x \+ (\d+) = (\d+)$/))) return [`Auf beiden Seiten − ${m[1]}`, `x = ${m[2]} − ${m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/^x − (\d+) = (\d+)$/))) return [`Auf beiden Seiten + ${m[1]}`, `x = ${m[2]} + ${m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/^(\d+)x = (\d+)$/))) return [`Auf beiden Seiten : ${m[1]}`, `x = ${m[2]} : ${m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/^(\d+)x ([+−]) (\d+) = (−?\d+)$/))) {
        const r = m[2] == '+' ? z(m[4]) - m[3] : z(m[4]) + +m[3];
        return [`${m[2] == '+' ? '−' : '+'} ${m[3]} auf beiden Seiten: ${m[1]}x = ${n(r)}`, `: ${m[1]} → x = ${erg(t.ah)}`];
      }
      if ((m = q.match(/^(\d+)\(x \+ (\d+)\) = (\S+)$/))) {
        const r = z(m[3]) / m[1];
        return [`: ${m[1]} auf beiden Seiten: x + ${m[2]} = ${n(r)}`, `− ${m[2]} → x = ${erg(t.ah)}`];
      }
      if ((m = q.match(/^(\d+)x(?: ([+−]) (\d+))? = (\d+)x(?: ([+−]) (\d+))?$/))) {
        const b = (m[2] == '−' ? -1 : 1) * (m[3] || 0),
          d = (m[5] == '−' ? -1 : 1) * (m[6] || 0),
          k = m[1] - m[4];
        return [
          `− ${m[4]}x: ${k == 1 ? '' : k}x${b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : ''} = ${n(d)}`,
          ...(b ? [`${b < 0 ? '+' : '−'} ${Math.abs(b)}: ${k == 1 ? '' : k}x = ${n(d - b)}`] : []),
          k == 1 ? `x = ${erg(t.ah)}` : `: ${k} → x = ${erg(t.ah)}`,
        ];
      }
    },
    zin(q, t) {
      let m;
      if ((m = q.match(/(\d+) € liegen 1 Jahr lang zu (\d+) %/)))
        return [`Zinsen: 1 % ist ${m[1] / 100} €, mal ${m[2]} = ${(m[1] * m[2]) / 100} €`, `${m[1]} + ${(m[1] * m[2]) / 100} = ${erg(t.ah)}`];
      if ((m = q.match(/(\d+) € werden 1 Jahr lang zu (\d+) %/))) return [`1 % von ${m[1]} € = ${m[1] / 100} €`, `mal ${m[2]} = ${erg(t.ah)}`];
      if ((m = q.match(/^Für (\d+) € gibt es nach 1 Jahr (\d+) €/)))
        return [`1 % von ${m[1]} € = ${m[1] / 100} €`, `${m[2]} : ${m[1] / 100} = ${erg(t.ah)}`];
      if ((m = q.match(/^Bei (\d+) % Zinsen gibt es nach 1 Jahr (\d+) €/)))
        return [`1 % sind ${m[2]} : ${m[1]} = ${m[2] / m[1]} €`, `100 % sind ${erg(t.ah)}`];
      if ((m = q.match(/(\d+) € zu ([\d,]+) % für (\d+) Monate/))) {
        const j = rd((m[1] * z(m[2])) / 100, 2);
        return [`Ganzes Jahr: ${m[2]} % von ${m[1]} € = ${eu(j)} €`, `${m[3]} von 12 Monaten: ${eu(j)} · ${m[3]} : 12 = ${erg(t.ah)}`];
      }
    },
    lin(q, t) {
      let m;
      const gl = /y = (−?\d*)x(?: ([+−]) (\d+))?/,
        lies = () => {
          const g = q.match(gl);
          return g ? { m: g[1] == '' ? 1 : g[1] == '−' ? -1 : z(g[1]), n: (g[2] == '−' ? -1 : 1) * (g[3] || 0) } : null;
        };
      if (/^Wie groß ist n/.test(q)) return ['y = m · x + n: n steht ohne x.', `n = ${erg(t.ah)}`];
      if (/^Wie groß ist die Steigung/.test(q)) return ['y = m · x + n: m steht vor dem x.', `m = ${erg(t.ah)}`];
      if ((m = q.match(/P\((\S+)\|(\S+)\) und Q\((\S+)\|(\S+)\)/))) {
        const a = m.slice(1, 5).map(z),
          dy = a[3] - a[1],
          dx = a[2] - a[0];
        return [
          dy ? `Von P nach Q: ${dx} nach rechts, ${Math.abs(dy)} nach ${dy < 0 ? 'unten' : 'oben'}` : `Von P nach Q: ${dx} nach rechts, nicht hoch`,
          `m = ${n(dy)} : ${dx} = ${erg(t.ah)}`,
        ];
      }
      const g = lies();
      if (!g) return null;
      const ne = g.n ? (g.n < 0 ? ' − ' : ' + ') + Math.abs(g.n) : '';
      if ((m = q.match(/Berechne y für x = (\S+)\.$/))) {
        const x = z(m[1]);
        if (g.m == 1) return [`Setze ${n(x)} für x ein.`, `${n(x)}${ne} = ${erg(t.ah)}`];
        return [`Setze ein: ${n(g.m)} · ${kl(x)}${ne}`, g.n ? `${n(g.m * x)}${ne} = ${erg(t.ah)}` : `= ${erg(t.ah)}`];
      }
      if ((m = q.match(/Für welches x ist y = (\S+)\?$/))) {
        const y = z(m[1]);
        const mx = (g.m == 1 ? '' : g.m == -1 ? '−' : n(g.m)) + 'x';
        return [
          `Setze y ein: ${n(y)} = ${mx}${ne}`,
          ...(g.n ? [`${g.n < 0 ? '+' : '−'} ${Math.abs(g.n)}: ${n(y - g.n)} = ${mx}`] : []),
          g.m == 1 ? `x = ${erg(t.ah)}` : `: ${kl(g.m)} → x = ${erg(t.ah)}`,
        ];
      }
      if ((m = q.match(/Punkt P\((\S+)\|(\S+)\)/))) {
        const x = z(m[1]),
          y = g.m * x + g.n;
        return [`Setze x = ${n(x)} ein: y = ${n(y)}`, `P hat y = ${m[2]} → ${erg(t.ah)}`];
      }
      if (/schneidet/.test(q)) {
        const mx = (g.m == 1 ? '' : n(g.m)) + 'x';
        return [
          `Auf der x-Achse ist y = 0: 0 = ${mx}${ne}`,
          ...(g.n ? [`${g.n < 0 ? '+' : '−'} ${Math.abs(g.n)}: ${n(-g.n)} = ${mx}`] : []),
          g.m == 1 ? `x = ${erg(t.ah)}` : `: ${n(g.m)} → x = ${erg(t.ah)}`,
        ];
      }
    },
    pri(q, t) {
      let m;
      if ((m = q.match(/^Parallelogramm: A = (\d+) cm², g = (\d+)/))) return ['A = g · h, also h = A : g', `${m[1]} : ${m[2]} = ${erg(t.ah)}`];
      if ((m = q.match(/^Parallelogramm: g = (\d+) cm, h = (\d+)/))) return ['A = g · h (wie beim Rechteck)', `${m[1]} · ${m[2]} = ${erg(t.ah)}`];
      if ((m = q.match(/^Trapez: a = (\d+) cm, c = (\d+) cm, h = (\d+)/))) {
        const k = (+m[1] + +m[2]) / 2;
        return [`Mitte von a und c: (${m[1]} + ${m[2]}) : 2 = ${k}`, `${k} · ${m[3]} = ${erg(t.ah)}`];
      }
      if ((m = q.match(/g = (\d+) cm, h = (\d+) cm; Körperhöhe (\d+)/)))
        return [`Grundfläche: ${m[1]} · ${m[2]} : 2 = ${(m[1] * m[2]) / 2}`, `mal Körperhöhe: ${(m[1] * m[2]) / 2} · ${m[3]} = ${erg(t.ah)}`];
      if ((m = q.match(/^Quader: a = (\d+) cm, b = (\d+) cm, c = (\d+)/))) {
        const [a, b, c] = m.slice(1).map(Number);
        return [`Drei Flächen: ${a * b} + ${a * c} + ${b * c} = ${a * b + a * c + b * c}`, `Jede gibt es zweimal: ${erg(t.ah)}`];
      }
      if ((m = q.match(/ist (\d+) m lang, (\d+) m breit und ([\d,]+) m tief/)))
        return ['V = Länge · Breite · Tiefe', `${m[1]} · ${m[2]} = ${m[1] * m[2]}`, `${m[1] * m[2]} · ${m[3]} = ${erg(t.ah)}`];
      if ((m = q.match(/a = (\d+) dm, c = (\d+) dm, h = (\d+) dm; Länge (\d+)/))) {
        const G = ((+m[1] + +m[2]) / 2) * m[3];
        return [`Trapez: (${m[1]} + ${m[2]}) : 2 · ${m[3]} = ${G}`, `mal Länge: ${G} · ${m[4]} = ${erg(t.ah)}`];
      }
    },
    zuo(q, t) {
      let m;
      if ((m = q.match(/„(.*) → (.*)“/)))
        return [
          `„${m[1]}“ verdoppelt sich. Was macht „${m[2]}“?`,
          t.ah == 'proportional' ? `Es verdoppelt sich → ${erg(t.ah)}` : `Es halbiert sich → ${erg(t.ah)}`,
        ];
      if ((m = q.match(/^Proportional: (\d+) → (\d+) · (\d+) →/)))
        return [`Auf 1: ${m[2]} : ${m[1]} = ${m[2] / m[1]}`, `mal ${m[3]}: ${m[2] / m[1]} · ${m[3]} = ${erg(t.ah)}`];
      if ((m = q.match(/^Antiproportional: (\d+) → (\d+) · (\d+) →/)))
        return [`Das Produkt bleibt gleich: ${m[1]} · ${m[2]} = ${m[1] * m[2]}`, `${m[1] * m[2]} : ${m[3]} = ${erg(t.ah)}`];
      if ((m = q.match(/^Erkenne den Typ und ergänze: (\d+) → (\S+) · (\d+) → (\S+) · (\d+) →/))) {
        const p = z(m[4]) > z(m[2]);
        return [
          `Links verdoppelt sich. Rechts wird es ${p ? 'auch doppelt' : 'halb so groß'}: ${p ? '' : 'anti'}proportional.`,
          `${m[4]} ${p ? '· 2' : ': 2'} = ${erg(t.ah)}`,
        ];
      }
    },
    pyt(q, t) {
      let m;
      const s = svgT(t.q).map(x => z(x.replace(/[^\d,]/g, '') || '0'));
      if ((m = q.match(/([\d,]+) m lange Leiter steht ([\d,]+) m/))) {
        const c = z(m[1]),
          a = z(m[2]);
        return [`Leiter = längste Seite: h² = ${n(c)}² − ${n(a)}²`, `= ${n(rd(c * c - a * a, 4))}, Wurzel ziehen → ${erg(t.ah)}`];
      }
      if (/Kathete/.test(q)) return [`a² = c² − b² = ${s[2] ** 2} − ${s[1] ** 2} = ${s[2] ** 2 - s[1] ** 2}`, `Wurzel ziehen → ${erg(t.ah)}`];
      return [`c² = a² + b² = ${s[0] ** 2} + ${s[1] ** 2} = ${s[0] ** 2 + s[1] ** 2}`, `Wurzel ziehen → ${erg(t.ah)}`];
    },
    kre(q, t) {
      let m;
      if ((m = q.match(/Radius r = (\d+) cm. Wie groß ist der Durchmesser/))) return ['Durchmesser = 2 · Radius', `2 · ${m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/Durchmesser d = (\d+) cm. Wie groß ist der Radius/))) return ['Radius = halber Durchmesser', `${m[1]} : 2 = ${erg(t.ah)}`];
      if ((m = q.match(/1 : 100. .* (\d+) cm lang/))) return [`In echt 100-mal so lang: ${m[1] * 100} cm`, `100 cm = 1 m → ${erg(t.ah)}`];
      if ((m = q.match(/1 : 10 ist (\d+) cm/))) return ['In echt 10-mal so lang.', `${m[1]} · 10 = ${erg(t.ah)}`];
      if ((m = q.match(/25 000.*sind es (\d+) cm/)))
        return ['1 cm auf der Karte sind 25 000 cm in echt, also 250 m = 0,25 km.', `${m[1]} · 0,25 = ${erg(t.ah)}`];
      if ((m = q.match(/Zylinder: r = (\d+) cm, h = (\d+)/)))
        return [`Grundfläche: 3,14 · ${m[1]} · ${m[1]} = ${n(rd(3.14 * m[1] ** 2, 2))}`, `mal Höhe ${m[2]} = ${erg(t.ah)}`];
      if ((m = q.match(/r = (\d+) cm. Berechne den Umfang/))) return ['u = 2 · π · r', `2 · 3,14 · ${m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/r = (\d+) cm. Berechne den Flächen/))) return ['A = π · r · r', `3,14 · ${m[1]} · ${m[1]} = ${erg(t.ah)}`];
      if ((m = q.match(/Durchmesser d = (\d+) cm. Berechne A/)))
        return [`r ist die Hälfte: ${n(m[1] / 2)} cm`, `3,14 · ${n(m[1] / 2)} · ${n(m[1] / 2)} = ${erg(t.ah)}`];
    },
  };
  /* Dreisatz mit glattem Vielfachen: gleich verdoppeln oder verdreifachen statt über 1 */
  function vielfaches(id, q, t) {
    const m =
      id == 'dre' &&
      (q.match(/^(\d+) (Hefte|Brötchen|Stifte|Kugeln Eis) kosten ([\d,]+) €. Wie viel kosten (\d+)/) ||
        q.match(/(\d+) (kg) Äpfel kosten ([\d,]+) €. Wie viel kosten (\d+)/));
    if (!m || m[1] == 1 || m[4] % m[1] || m[4] == m[1]) return null;
    const k = m[4] / m[1];
    return [`${m[4]} ${m[2]} sind ${k}-mal so viel wie ${m[1]} ${m[2]}.`, `${k} · ${m[3]} = <b>${t.ah}</b>`];
  }
  function schritte(id, t) {
    const q = text(t.q);
    let r = vielfaches(id, q, t);
    try {
      r = r || (W[id] && W[id](q, t));
      if (!r && ['bas', 'plu', 'nat', 'dez', 'rat'].includes(id)) {
        r = luecke(q);
        if (!r) {
          const m = q.match(new RegExp(`^${NUM} ([+·−:]) ${NUM} =`));
          if (m) r = rechne(zz(m[1]), m[2], zz(m[3]));
        }
      }
    } catch (e) {
      r = null;
    }
    /* Einzahl und Geldbeträge glätten */
    return (
      r &&
      r.map(x =>
        typeof x == 'string'
          ? x.replace(/(^|[^\d,])1 Tage\b/g, (_, a) => a + '1 Tag').replace(/(^|[^\d,])(\d+,\d) €/g, (_, a, b) => a + b + '0 €')
          : x,
      )
    );
  }

  /* ---- kleine Bilder zum Selbst-Entdecken ---- */
  const S = (w, h, i) => `<svg class="wb" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img">${i}</svg>`;
  /* Tipp: nur Start, Richtung und Weite. Erst im ganzen Rechenweg ist das Ziel markiert */
  function strahl(a, b, voll) {
    const e = a + b,
      lo = Math.min(a, e, 0) - 1,
      hi = Math.max(a, e, 0) + 1,
      k = hi - lo > 26 ? 10 : hi - lo > 13 ? 5 : 1,
      W = 300,
      x = v => 14 + ((v - lo) / (hi - lo)) * (W - 28);
    let s = `<line x1="6" y1="46" x2="${W - 6}" y2="46" stroke="#334" stroke-width="2"/>`;
    for (let v = Math.ceil(lo / k) * k; v <= hi; v += k)
      s += `<line x1="${x(v)}" y1="41" x2="${x(v)}" y2="51" stroke="#334" stroke-width="${v ? 1.5 : 3}"/><text x="${x(v)}" y="66" text-anchor="middle" font-size="12" font-weight="${v ? 600 : 900}">${n(v)}</text>`;
    const m = (x(a) + x(e)) / 2;
    s += `<path d="M${x(a)} 44Q${m} 2 ${x(e)} 44" fill="none" stroke="#e8590c" stroke-width="3" stroke-dasharray="6 4"/><circle cx="${x(a)}" cy="46" r="6" fill="#1971c2"/><text x="${m}" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="#c2410c">${b < 0 ? '−' : '+'} ${n(Math.abs(b))}</text><circle cx="${x(e)}" cy="46" r="6" fill="#fff" stroke="#e8590c" stroke-width="3"/>`;
    if (!voll) {
      const r = Math.sign(b) || 1,
        p = Math.max(20, Math.min(W - 20, x(a) + r * 46));
      s =
        s.slice(0, s.indexOf('<path')) +
        `<circle cx="${x(a)}" cy="46" r="6" fill="#1971c2"/><path d="M${x(a)} 32H${p}m${-7 * r} -6l${7 * r} 6l${-7 * r} 6" fill="none" stroke="#e8590c" stroke-width="3.5"/><text x="${Math.max(60, Math.min(W - 60, x(a) + r * 20))}" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="#c2410c">${n(Math.abs(b))} ${Math.abs(b) == 1 ? 'Schritt' : 'Schritte'}</text>`;
    }
    return S(W, 70, s);
  }
  /* Stellentafel: Ziffern stehen richtig untereinander */
  function stellen(a, op, b, r) {
    const z2 = s => {
        const [g, k = ''] = s.split(',');
        return [...g.padStart(3, ' '), ...k.padEnd(2, ' ')];
      },
      X0 = 40,
      B = 34;
    let s = '';
    ['H', 'Z', 'E', 'z', 'h'].forEach((k, i) => {
      s += `<rect x="${X0 + i * B + (i > 2 ? 8 : 0)}" y="2" width="${B}" height="80" fill="${['#ffe3e3', '#d3f9d8', '#d0ebff', '#fff3bf', '#f3d9fa'][i]}" stroke="#fff"/><text x="${X0 + i * B + B / 2 + (i > 2 ? 8 : 0)}" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="#555">${k}</text>`;
    });
    [a, b, r || '?'].forEach((w, j) => {
      const y = 33 + j * 22;
      if (w == '?') s += `<text x="${X0 + 2.5 * B}" y="${y + 1}" text-anchor="middle" font-size="17" font-weight="900" fill="#c2410c">?</text>`;
      else {
        z2(w).forEach(
          (d, i) =>
            (s += `<text x="${X0 + i * B + B / 2 + (i > 2 ? 8 : 0)}" y="${y}" text-anchor="middle" font-size="17" font-weight="800" fill="${j == 2 ? '#c2410c' : '#222'}">${d}</text>`),
        );
        if (w.includes(',')) s += `<text x="${X0 + 3 * B + 4}" y="${y}" text-anchor="middle" font-size="19" font-weight="900">,</text>`;
      }
    });
    s += `<text x="26" y="55" text-anchor="middle" font-size="17" font-weight="900">${op}</text><path d="M20 60H${X0 + 5 * B + 10}" stroke="#334" stroke-width="2"/>`;
    return S(X0 + 5 * B + 14, 84, s);
  }
  /* Zahlenstrahl mit Zehnersprüngen: große Bögen für Zehner, ein kleiner für die Einer */
  /* ergaenzen: Start und Ziel sind bekannt, gesucht ist die Weite. Erst zum nächsten Zehner */
  function spruenge(a, r, b, voll, ergaenzen) {
    const W = 300,
      e = a + r * b,
      lo = Math.floor(Math.min(a, e) / 10) * 10,
      hi = Math.max(lo + 10, Math.ceil(Math.max(a, e) / 10) * 10),
      x = v => 16 + ((v - lo) / (hi - lo)) * (W - 32);
    let s = `<line x1="6" y1="50" x2="${W - 6}" y2="50" stroke="#334" stroke-width="2"/>`,
      p = a;
    for (let v = lo; v <= hi; v += 10)
      s += `<line x1="${x(v)}" y1="44" x2="${x(v)}" y2="56" stroke="#334" stroke-width="2"/><text x="${x(v)}" y="70" text-anchor="middle" font-size="12" font-weight="700">${v}</text>`;
    const ez = ergaenzen ? Math.min(b, (10 - (a % 10)) % 10) : 0,
      w = ergaenzen
        ? [...(ez ? [ez] : []), ...Array(Math.floor((b - ez) / 10)).fill(10), ...((b - ez) % 10 ? [(b - ez) % 10] : [])]
        : [...Array(Math.floor(b / 10)).fill(10), ...(b % 10 ? [b % 10] : [])];
    for (const k of w) {
      const q = p + r * k,
        h = k == 10 ? 6 : 24;
      s += `<path d="M${x(p)} 48Q${(x(p) + x(q)) / 2} ${h} ${x(q)} 48" fill="none" stroke="${k == 10 ? '#e8590c' : '#1971c2'}" stroke-width="3"/><text x="${(x(p) + x(q)) / 2}" y="${k == 10 ? 18 : 28}" text-anchor="middle" font-size="12" font-weight="800">${r > 0 ? '+' : '−'}${k}</text>`;
      p = q;
    }
    s += `<circle cx="${x(a)}" cy="50" r="6" fill="#1971c2"/><circle cx="${x(e)}" cy="50" r="7" fill="#fff" stroke="#e8590c" stroke-width="3"/>`;
    s += `<text x="${x(a)}" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#1971c2">${a}</text><text x="${x(e)}" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="#c2410c">${voll || ergaenzen ? e : '?'}</text>`;
    return S(W, 88, s);
  }
  function balken(z1, n1, c, y = 0, W = 220) {
    let s = '';
    for (let i = 0; i < n1; i++)
      s += `<rect x="${2 + (i * W) / n1}" y="${y + 2}" width="${W / n1}" height="22" fill="${i < z1 ? c : '#fff'}" stroke="#334" stroke-width="1.4"/>`;
    return s + `<text x="${W + 10}" y="${y + 18}" font-size="13" font-weight="800">${z1}/${n1}</text>`;
  }
  function streifen(p, a, b) {
    const W = 230;
    return S(
      270,
      56,
      `<rect x="6" y="18" width="${W}" height="20" rx="4" fill="#fff" stroke="#334" stroke-width="1.5"/><rect x="6" y="18" width="${(W * p) / 100}" height="20" rx="4" fill="#ffa94d" stroke="#334" stroke-width="1.5"/><text x="${6 + (W * p) / 100}" y="13" text-anchor="middle" font-size="12" font-weight="800">${p} %</text><text x="${6 + W}" y="13" text-anchor="middle" font-size="12" font-weight="800">${p > 85 ? '' : '100 %'}</text><text x="${Math.max(12, 6 + (W * p) / 100)}" y="53" text-anchor="middle" font-size="12" font-weight="700">${a}</text><text x="${6 + W}" y="53" text-anchor="middle" font-size="12" font-weight="700">${p > 85 ? '' : b}</text>`,
    );
  }
  /* zwei parallele Zahlenstrahlen für Dreisatz und Zuordnung */
  function doppel(a, b, c, la, lb) {
    const W = 290,
      mx = Math.max(a, c),
      x = v => 16 + (v / mx) * (W - 50);
    let s = '';
    for (const [y, l] of [
      [24, la],
      [62, lb],
    ])
      s += `<line x1="16" y1="${y}" x2="${W - 26}" y2="${y}" stroke="#334" stroke-width="3"/><text x="${W - 22}" y="${y + 5}" font-size="${l.length > 3 ? 10 : 12}" font-weight="800">${l == 'Stück' ? 'St.' : l}</text>`;
    for (const [v, o, u] of [
      [0, 0, 0],
      [1, 1, '·'],
      [a, a, b],
      [c, c, '?'],
    ])
      s += `<line x1="${x(v)}" y1="18" x2="${x(v)}" y2="68" stroke="${v == c ? '#e8590c' : '#8f84a8'}" stroke-width="2" stroke-dasharray="4 3"/><text x="${x(v)}" y="13" text-anchor="middle" font-size="12" font-weight="800">${n(o)}</text><text x="${x(v)}" y="82" text-anchor="middle" font-size="${u == '?' ? 15 : 12}" font-weight="900" fill="${u == '?' ? '#c2410c' : '#222'}">${typeof u == 'number' ? n(u) : u}</text>`;
    return S(W, 86, s);
  }
  function waage(k, b, r, kx = 0) {
    const x0 = v =>
      Array.from(
        { length: Math.min(k, 6) },
        (_, i) =>
          `<rect x="${18 + i * 19}" y="38" width="17" height="17" rx="4" fill="#74c0fc" stroke="#334"/><text x="${26.5 + i * 19}" y="51" text-anchor="middle" font-size="12" font-weight="800">x</text>`,
      ).join('');
    return S(
      280,
      86,
      x0() +
        (k > 6 ? `<text x="26" y="33" font-size="12" font-weight="800">${k} mal x</text>` : '') +
        (b
          ? `<circle cx="${30 + Math.min(k, 6) * 19}" cy="46" r="${b > 0 ? 11 : 11}" fill="${b > 0 ? '#ffd43b' : '#ffc9c9'}" stroke="#334"/><text x="${30 + Math.min(k, 6) * 19}" y="50" text-anchor="middle" font-size="11" font-weight="900">${b > 0 ? '' : '−'}${Math.abs(b)}</text>`
          : '') +
        `<circle cx="216" cy="44" r="14" fill="#ffd43b" stroke="#334"/><text x="216" y="49" text-anchor="middle" font-size="12" font-weight="900">${n(r)}</text><path d="M12 58H128M176 58H258M70 58V64H216V58M143 64V80M125 80H161" fill="none" stroke="#334" stroke-width="3"/>`,
    );
  }
  function steigung(x1, y1, x2, y2, voll) {
    return S(
      190,
      104,
      `<path d="M20 84H150V24" fill="none" stroke="#e8590c" stroke-width="3" stroke-dasharray="6 4"/><path d="M20 ${y2 >= y1 ? 84 : 24}L150 ${y2 >= y1 ? 24 : 84}" stroke="#1971c2" stroke-width="4"/><text x="85" y="100" text-anchor="middle" font-size="13" font-weight="800">${n(x2 - x1)} nach rechts</text><text x="156" y="58" font-size="13" font-weight="800">${voll ? `${n(Math.abs(y2 - y1))} ${y2 >= y1 ? 'hoch' : 'runter'}` : `${y2 >= y1 ? '+' : '−'}?`}</text><circle cx="20" cy="${y2 >= y1 ? 84 : 24}" r="5" fill="#1971c2"/><circle cx="150" cy="${y2 >= y1 ? 24 : 84}" r="5" fill="#1971c2"/>`.replace(
        'H150V24',
        y2 >= y1 ? 'H150V24' : 'H150V84',
      ),
    );
  }
  function tafel(x, a, b, k) {
    const s = String(rd(x, 3)).split('.'),
      g = s[0],
      d = (s[1] || '').padEnd(Math.max((s[1] || '').length, Math.log10(k)), '0');
    const z0 = [...g, ',', ...d];
    return S(
      290,
      64,
      z0
        .map((c, i) =>
          c == ','
            ? `<text x="${22 + i * 30}" y="42" font-size="24" font-weight="900" fill="#e8590c">,</text>`
            : `<rect x="${10 + i * 30}" y="16" width="28" height="34" rx="5" fill="${i < g.length ? '#d0ebff' : '#fff3bf'}" stroke="#334"/><text x="${24 + i * 30}" y="41" text-anchor="middle" font-size="20" font-weight="800">${c}</text>`,
        )
        .join('') +
        `<text x="${10 + g.length * 14}" y="12" text-anchor="middle" font-size="11" font-weight="800">${a}</text><path d="M${24 + g.length * 30} 54h${Math.log10(k) * 30 - 6}l-6 -5m6 5l-6 5" fill="none" stroke="#e8590c" stroke-width="3"/>`,
    );
  }
  function bild(id, t, voll = true) {
    const q = text(t.q);
    let m;
    try {
      const sk = skizze(id, q);
      if (sk) return sk;
      if (id == 'dre' || id == 'zuo') {
        if ((m = q.match(/^(\d+) (?:Hefte|Brötchen|Stifte|Kugeln Eis) kosten (\d+) €. Wie viel kosten (\d+)/)))
          return doppel(+m[1], +m[2], +m[3], 'Stück', '€');
        if ((m = q.match(/(\d+) kg Äpfel kosten ([\d,]+) €. Wie viel kosten (\d+)/))) return doppel(+m[1], z(m[2]), +m[3], 'kg', '€');
        if ((m = q.match(/^Proportional: (\d+) → (\d+) · (\d+) →/))) return doppel(+m[1], +m[2], +m[3], '', '');
        if ((m = q.match(/auf (\d+) km (\d+) l Benzin. Wie viel auf (\d+)/))) return doppel(+m[1] / 100, +m[2], m[3] / 100, '100 km', 'l');
      }
      if (
        id == 'gle' &&
        (m = q
          .replace(/ → x =$/, '')
          .trim()
          .match(/^(\d*)x(?: ([+−]) (\d+))? = (−?\d+)$/))
      )
        return waage(+(m[1] || 1), (m[2] == '−' ? -1 : 1) * (m[3] || 0), z(m[4]));
      if (id == 'ter' && (m = q.match(/^Fasse zusammen: (\d+)(\w) \+ (\d+)\w =/)))
        return S(
          280,
          40,
          Array.from(
            { length: +m[1] + +m[3] },
            (_, i) =>
              `<rect x="${4 + i * 19 + (i >= m[1] ? 8 : 0)}" y="8" width="17" height="22" rx="4" fill="${i < m[1] ? '#74c0fc' : '#ffa94d'}" stroke="#334"/><text x="${12.5 + i * 19 + (i >= m[1] ? 8 : 0)}" y="24" text-anchor="middle" font-size="12" font-weight="800">${m[2]}</text>`,
          ).join(''),
        );
      if (id == 'lin' && (m = q.match(/P\((\S+)\|(\S+)\) und Q\((\S+)\|(\S+)\)/))) return steigung(...m.slice(1, 5).map(z), voll);
      if (id == 'gro' && (m = q.match(/^([\d,]+) (\S+) = □ (\S+)$/)) && [100, 1000, 10].includes(EIN[m[2] + '>' + m[3]]) && z(m[1]) < 100)
        return tafel(z(m[1]), m[2], m[3], EIN[m[2] + '>' + m[3]]);
      if (id == 'tei' && (m = q.match(/^Das (\d+)\. Vielfache von (\d+)/)))
        return S(
          290,
          34,
          Array.from(
            { length: Math.min(+m[1], 9) },
            (_, i) =>
              `<text x="${16 + i * 31}" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="${i == m[1] - 1 ? '#c2410c' : '#222'}">${i == m[1] - 1 ? '?' : m[2] * (i + 1)}</text>`,
          ).join(''),
        );
      if (id == 'bas' && (m = q.match(/^(\d+) ([+−]) (\d+) =/))) return strahl(+m[1], m[2] == '+' ? +m[3] : -m[3], voll);
      if (id == 'hal' && (m = q.match(/(Doppelte|Hälfte) von (\d+)/))) {
        const a = +m[2],
          d = m[1] == 'Doppelte';
        return S(
          250,
          58,
          (d
            ? `<rect x="6" y="6" width="116" height="24" rx="5" fill="#74c0fc" stroke="#334"/><rect x="126" y="6" width="116" height="24" rx="5" fill="#74c0fc" stroke="#334"/><text x="64" y="23" text-anchor="middle" font-size="14" font-weight="800">${a}</text><text x="184" y="23" text-anchor="middle" font-size="14" font-weight="800">${a}</text>`
            : `<rect x="6" y="6" width="236" height="24" rx="5" fill="#74c0fc" stroke="#334"/><path d="M124 2V34" stroke="#e8590c" stroke-width="3" stroke-dasharray="5 4"/><text x="124" y="23" text-anchor="middle" font-size="14" font-weight="800" stroke="#74c0fc" stroke-width="4" paint-order="stroke">${a}</text>`) +
            `<text x="${d ? 124 : 64}" y="52" text-anchor="middle" font-size="15" font-weight="900" fill="#c2410c">${voll ? t.ah : '?'}</text>${d ? '' : `<text x="184" y="52" text-anchor="middle" font-size="15" font-weight="900" fill="#c2410c">${voll ? t.ah : '?'}</text>`}`,
        );
      }
      if (id == 'mus' && folge(q)) {
        const l = [...folge(q), voll ? t.ah : '?'],
          x = i => 24 + i * 60,
          sp = l[1] - l[0] == l[2] - l[1] ? w => (l[1] > l[0] ? '+' : '−') + Math.abs(l[1] - l[0]) : () => '· 2';
        return S(
          290,
          62,
          l
            .map(
              (v, i) =>
                `<text x="${x(i)}" y="54" text-anchor="middle" font-size="16" font-weight="900" fill="${i > 3 ? '#c2410c' : '#222'}">${v}</text>`,
            )
            .join('') +
            [0, 1, 2, 3]
              .map(
                i =>
                  `<path d="M${x(i) + 4} 38Q${x(i) + 30} 8 ${x(i) + 56} 38" fill="none" stroke="#e8590c" stroke-width="3"/><text x="${x(i) + 30}" y="14" text-anchor="middle" font-size="12" font-weight="800">${voll || !i ? sp() : '?'}</text>`,
              )
              .join(''),
        );
      }
      if (id == 'gel' && (m = q.match(/kostet (\d+) €. Du zahlst mit (\d+)/))) return m[2] < 101 ? spruenge(+m[1], 1, m[2] - m[1], voll, true) : null;
      if (id == 'dez' && (m = q.match(/^([\d,]+) ([+−]) ([\d,]+) =/))) return stellen(m[1], m[2], m[3], voll ? t.ah : '');
      if (id == 'dat' && /Mittelwert =$/.test(q)) {
        const l = q.replace(/^\D+/, '').match(/\d+/g).map(Number),
          mx = Math.max(...l),
          b = Math.min(34, 220 / l.length),
          h = v => (v / mx) * 48;
        return S(
          260,
          74,
          l
            .map(
              (v, i) =>
                `<rect x="${10 + i * (b + 6)}" y="${54 - h(v)}" width="${b}" height="${h(v)}" fill="#74c0fc" stroke="#334"/><text x="${10 + i * (b + 6) + b / 2}" y="70" text-anchor="middle" font-size="12" font-weight="800">${v}</text>`,
            )
            .join('') +
            (voll ? `<path d="M4 ${54 - h(t.chk.v)}H${16 + l.length * (b + 6)}" stroke="#e8590c" stroke-width="3" stroke-dasharray="6 4"/>` : ''),
        );
      }
      if (id == 'zin' && (m = q.match(/([\d.]+) € werden 1 Jahr lang zu (\d+) %/))) return streifen(+m[2], '?', m[1] + ' €');
      if (id == 'plu' && (m = q.match(/^(\d+) ([+−]) (\d+) =/))) return spruenge(+m[1], m[2] == '+' ? 1 : -1, +m[3], voll);
      if (id == 'rat') {
        if ((m = q.match(/Morgens: (\S+) °C.*?(\d+) Grad/))) return strahl(z(m[1]), +m[2], voll);
        if ((m = q.match(new RegExp(`^${NUM} ([+−]) ${NUM} =`)))) {
          const a = zz(m[1]),
            b = zz(m[3]) * (m[2] == '+' ? 1 : -1);
          if (Number.isInteger(a) && Number.isInteger(b)) return strahl(a, b, voll);
        }
      }
      if (id == 'bru') {
        if ((m = q.match(/^\[(\d+)\/(\d+)\] ([+−]) \[(\d+)\/(\d+)\] =/))) {
          const [a, b, c, d] = [m[1], m[2], m[4], m[5]].map(Number),
            k = lcm(b, d);
          return k <= 24 && b != d
            ? S(270, 56, balken((a * k) / b, k, '#ffa94d') + balken((c * k) / d, k, '#74c0fc', 28))
            : b == d
              ? S(270, 56, balken(a, b, '#ffa94d') + balken(c, d, '#74c0fc', 28))
              : '';
        }
        if ((m = q.match(/^\[(\d+)\/(\d+)\] von (\d+) =/))) {
          const e = m[3] / m[2];
          let s = balken(+m[1], +m[2], '#ffa94d');
          for (let i = 0; i < m[2]; i++)
            s += `<text x="${2 + ((i + 0.5) * 220) / m[2]}" y="18" text-anchor="middle" font-size="12" font-weight="800">?</text>`;
          return S(270, 42, s + `<text x="112" y="40" text-anchor="middle" font-size="13" font-weight="800">zusammen ${m[3]}</text>`);
        }
        if ((m = q.match(/^\[(\d+)\/(\d+)\] = \[(?:□|(\d+))\/(?:□|(\d+))\]/))) {
          const k = m[3] ? m[3] / m[1] : m[4] / m[2];
          return m[2] * k <= 30
            ? S(270, 56, balken(+m[1], +m[2], '#ffa94d') + balken(m[1] * k, m[2] * k, '#ffa94d', 28).replace(/<text.*<\/text>/, ''))
            : '';
        }
      }
      if (id == 'pro') {
        if ((m = q.match(/^(\d+) % von (\d+) € =/))) return streifen(+m[1], '?', m[2] + ' €');
        if ((m = q.match(/^(\d+) % sind ([\d,]+) €/))) return streifen(+m[1], m[2] + ' €', '?');
        if ((m = q.match(/kostet (\d+) €. Im Sale gibt es (\d+) %/))) return streifen(+m[2], 'Rabatt', m[1] + ' €');
      }
    } catch (e) {}
    return '';
  }
  /* Tipp: Anfang des Rechenwegs, aber nie das Ergebnis */
  function tipp(id, t) {
    const s = schritte(id, t);
    if (!s) return null;
    const q = text(t.q);
    let m;
    if ((m = q.match(/^(ggT|kgV)\((\d+); (\d+)\)/)))
      return m[1] == 'ggT'
        ? ['Welche Zahl teilt beide? Nimm die größte.', `Probiere: Ist ${Math.min(m[2], m[3])} durch 2, 3, 5 … teilbar?`]
        : ['Welche Zahl steht in beiden Reihen? Nimm die kleinste.', `${m[2]}, ${2 * m[2]}, ${3 * m[2]} …`];
    if (id == 'ter' && (m = q.match(/^Fasse zusammen: \d+(\w)/)))
      return / \+ \d+ \+ /.test(q)
        ? [`Erst alle mit ${m[1]}, dann alle ohne.`]
        : [`Zähle nur die ${m[1]}: ${q.replace(/^Fasse zusammen: | =.*$/g, '').replace(/[a-z]/g, '')}`];
    const aus = [s[0]];
    if (s.length > 2 && !/<b>|Reihe|Teiler von/.test(s[1])) aus.push(s[1]);
    const e = t.chk.t == 'num' ? text(String(t.ah)).replace(/[^\d,−]/g, '') : '';
    if (!e) return aus.length == 1 && text(aus[0]).replace(/\s/g, '') == text(t.q).replace(/[\s□=]/g, '') ? null : aus;
    /* Das Ergebnis selbst wird zum Fragezeichen. Nur am Ende einer Rechnung, nie eine gleiche Zahl mittendrin */
    const weg = new RegExp(`((?:[=→]|[^ ]:) ?)${e}(?![\\d,a-z·])(?=\\D{0,8}$| = [a-z]$)`, 'g');
    return aus.map(x => {
      x = x.replace(/<\/?b>/g, '');
      if (!/Reihe|Teiler von/.test(x)) return x.replace(weg, '$1?');
      /* Zahlenreihen: nur der Anfang, die gesuchte Zahl findet das Kind selbst */
      const [kopf, ...rest] = x.replace(/<\/?u>/g, '').split(':'),
        zahlen = rest.join(':').split(/, ?/),
        k = zahlen.findIndex(y => text(y).trim() == e);
      return `${kopf}: ${(k > 0 ? zahlen.slice(0, Math.min(k, 3)) : zahlen.slice(0, 2)).join(', ')} …`;
    });
  }

  /* Rückmeldung zur gewählten falschen Antwort: benennt den typischen Denkfehler. null = nichts Sicheres zu sagen */
  function warum(id, t, gewaehlt) {
    return deutlich(id, t, gewaehlt) || weiter(id, t, gewaehlt);
  }
  function deutlich(id, t, gewaehlt) {
    const q = text(t.q),
      g = text(String(gewaehlt)),
      c = zz(g.replace(/[^\d,−-]/g, '')),
      v = t.chk.t == 'num' ? t.chk.v : NaN,
      gl = (a, b) => Math.abs(a - b) < 1e-6;
    let m;
    if (/ja|nein|proportional/.test(t.ah)) return null;
    if (id == 'hal' && (m = q.match(/(Doppelte|Hälfte) von (\d+)/))) {
      const a = +m[2];
      if (m[1] == 'Doppelte')
        return gl(c, a + 2) ? `${a} plus 2 ist nicht das Doppelte. Rechne ${a} + ${a}.` : `Die Hälfte von ${n(c)} ist ${n(c / 2)}, nicht ${a}.`;
      return gl(c, 2 * a)
        ? 'Das ist das Doppelte.'
        : gl(c, a - 2)
          ? 'Halb heißt teilen, nicht 2 weg.'
          : `Probe: ${n(c)} + ${n(c)} = ${n(2 * c)}, nicht ${a}.`;
    }
    if (id == 'mus' && folge(q)) {
      const l = folge(q),
        d = l[1] - l[0],
        gleich = l[2] - l[1] == d;
      if (!gleich) return `Die Sprünge werden größer: + ${l[1] - l[0]}, + ${l[2] - l[1]}, + ${l[3] - l[2]} … Was passiert mit jeder Zahl?`;
      return `Von ${l[3]} zu ${n(c)} sind es ${n(Math.abs(c - l[3]))}. Vorher waren es immer ${Math.abs(d)}.`;
    }
    if (id == 'gel') {
      if ((m = q.match(/kostet (\d+) €. Du zahlst mit (\d+)/)))
        return gl(c, +m[1]) ? 'So viel kostet es. Was bekommst du zurück?' : `Probe: ${m[1]} + ${n(c)} = ${n(+m[1] + c)}, nicht ${m[2]}.`;
      return c < v ? 'Das ist zu wenig. Zähl jeden Schein und jede Münze.' : 'Das ist zu viel. Tippe beim Zählen jedes Stück nur einmal an.';
    }
    if (id == 'bru') {
      if (
        (m = q.match(/^\[(\d+)\/(\d+)\] ([+−]) \[(\d+)\/(\d+)\] =/)) &&
        m[2] != m[5] &&
        g.includes(`/${m[3] == '+' ? +m[2] + +m[5] : Math.abs(m[2] - m[5]) || 1}]`)
      )
        return 'Die Nenner darf man nicht einfach verrechnen. Mach sie erst gleich.';
      if (m && m[2] == m[5] && g.includes(`/${2 * m[2]}]`)) return 'Der Nenner bleibt gleich. Nur oben wird gerechnet.';
      if ((m = q.match(/^\[(\d+)\/(\d+)\] · (\d+) =/)) && g.includes(`/${m[2] * m[3]}]`))
        return 'Nur der Zähler wird malgenommen, der Nenner bleibt.';
      if (/^Kürze/.test(q)) return 'Teile oben und unten durch dieselbe Zahl.';
      if ((m = q.match(/^\[(\d+)\/(\d+)\] von (\d+) =/)) && gl(c, m[3] / m[2]) && m[1] > 1)
        return `${g} ist erst ein Teil. Du brauchst ${m[1]} Teile.`;
    }
    if (id == 'ter') {
      if ((m = q.match(/^Fasse zusammen: (\d+)(\w) \+ (\d+)\w =/)) && gl(c, m[1] * m[3])) return 'Da wurde malgenommen. Hier zählst du zusammen.';
      if ((m = q.match(/(\d+)\((\w) ([+−]) (\d+)\)/)) && new RegExp(`(^|\\D)${m[4]}$`).test(g)) return `Die ${m[1]} trifft auch die ${m[4]}.`;
      if (/ohne|\+ \d+ \+/.test(q) && /^\d+\w$/.test(g)) return 'Zahlen mit und ohne Buchstabe bleiben getrennt.';
    }
    if (!isFinite(v) || !isFinite(c)) return null;
    if ((m = q.match(/^(\d+) \+ (\d+) · (\d+) =/)) && gl(c, (+m[1] + +m[2]) * m[3])) return `${g}? Da kam Plus zuerst dran. Punkt vor Strich!`;
    if ((m = q.match(/^\((\d+) − (\d+)\) · (\d+) =/)) && gl(c, m[1] - m[2] * m[3])) return `${g}? Da kam Mal zuerst dran. Die Klammer geht vor!`;
    if ((m = q.match(/^(\d+) · (\d+) =/))) {
      const [a, b] = [+m[1], +m[2]];
      if (gl(c, a + b)) return `${g} ist ${a} plus ${b}. Hier steht mal.`;
      for (const d of [-1, 1]) if (b + d > 0 && gl(c, a * (b + d))) return `Knapp! ${g} ist ${a} · ${b + d}.`;
      for (const d of [-1, 1]) if (a + d > 0 && gl(c, (a + d) * b)) return `Knapp! ${g} ist ${a + d} · ${b}.`;
    }
    if ((m = q.match(/^Runde ([\d,]+) auf (\w+)/))) {
      const x = z(m[1]),
        u = { Zehner: 10, Hunderter: 100, Tausender: 1000, Ganze: 1, Einer: 1, Zehntel: 0.1, Hundertstel: 0.01 }[m[2]];
      if (!u) return null;
      if (Math.abs(c / u - Math.round(c / u)) > 1e-6 || gl(c, x)) return `${g} ist nicht auf ${m[2]} gerundet.`;
      return Math.abs(c - x) < u ? `${c > v ? 'Hier wird ab' : 'Hier wird auf'}gerundet. Schau auf die Ziffer rechts daneben.` : null;
    }
    const mehr = genauer(id, q, t, c, v, g, gl);
    if (mehr) return mehr;
    if (v && gl(c, -v)) return 'Die Zahl stimmt. Aber das Vorzeichen?';
    if (id == 'gle' && (m = q.match(/^(\d+)x/)) && gl(c, m[1] * v)) return `${g} ist erst ${m[1]}x. Jetzt noch teilen!`;
    if (id == 'pyt') {
      if (gl(c, Math.round(v * v))) return 'Fast! Jetzt noch die Wurzel ziehen.';
      const s = svgT(t.q).map(x => z(x.replace(/[^\d,]/g, '') || '0'));
      if (/Leiter/.test(q)) return null;
      if (/Kathete/.test(q))
        return gl(c, s[2] * s[2] + s[1] * s[1]) ? 'Hier wird abgezogen: c² − b².' : gl(c, s[2] - s[1]) ? 'Erst quadrieren, dann abziehen.' : null;
      return gl(c, s[0] + s[1]) ? 'Erst quadrieren, dann zusammenzählen.' : null;
    }
    if (id == 'fla' || id == 'dri' || id == 'pri') {
      const s = svgT(t.q).map(x => z(x.replace(/[^\d,]/g, '')));
      if (/Flächeninhalt A/.test(q) && id == 'fla' && gl(c, 2 * (s[0] + s[1]))) return `${g} ist der Umfang. Gesucht ist die Fläche.`;
      if (/Umfang u/.test(q) && gl(c, s[0] * s[1])) return `${g} ist die Fläche. Gesucht ist der Umfang.`;
      if (/Umfang u|u = /.test(q) && gl(2 * c, v)) return 'Das ist erst der halbe Umfang.';
      if (/Quadrat/.test(q) && gl(c, 4 * s[0])) return `${g} ist der Umfang. Gesucht ist die Fläche.`;
      if ((/Dreiecksprisma|Trapez/.test(q) || (id == 'dri' && /Flächeninhalt/.test(q))) && gl(c, 2 * v))
        return 'Das ist doppelt so viel. Da fehlt noch die Hälfte.';
      if (/Oberfläche/.test(q) && gl(2 * c, v)) return 'Jede Fläche gibt es zweimal.';
      if (id == 'dri' && t.unit == '°' && c > v) return 'Zusammen wären das mehr als 180°.';
    }
    if (id == 'pro' && /Rabatt/.test(q) && gl(c, zz((schritte(id, t)[0].match(/= ([\d,]+) €/) || [])[1] || '')))
      return `${g} ist der Rabatt. Zieh ihn noch ab.`;
    if (id == 'dat') {
      const w = [...t.q.matchAll(/class="chip">([^<]*)</g)].map(x => z(x[1]));
      if (
        /Mittelwert =/.test(q) &&
        gl(
          c,
          w.reduce((a, x) => a + x, 0),
        )
      )
        return `${g} ist die Summe. Teile noch durch ${w.length}.`;
      if (/Median/.test(q)) {
        const o = [...w].sort((a, b) => a - b),
          k = o.length / 2;
        if (o.length % 2 == 0 && (gl(c, o[k]) || gl(c, o[k - 1]))) return 'Es gibt zwei mittlere Werte. Nimm die Mitte dazwischen.';
        return gl(c, w[Math.floor((w.length - 1) / 2)]) ? 'Erst sortieren, dann die Mitte suchen.' : null;
      }
      if (/Spannweite/.test(q)) return 'Spannweite: vom kleinsten bis zum größten Wert.';
    }
    if (id == 'tei' && /kgV|Bus/.test(q))
      return c > v && c % v == 0 ? 'Das passt für beide, aber es geht noch kleiner.' : 'Die Zahl muss in beiden Reihen stehen.';
    if (id == 'tei' && /ggT/.test(q)) return v % c == 0 ? 'Das teilt beide, aber es geht noch größer.' : `${g} teilt nicht beide Zahlen.`;
    if (id == 'lin' && /Steigung m bei/.test(q)) return 'Die Steigung steht direkt vor dem x.';
    if (id == 'dre' && (m = q.match(/(\d+) (?:Arbeiter brauchen|Pumpen ist .* in|Pferde) (\d+)/))) {
      if ((c - m[2]) * (v - m[2]) <= 0) return v < m[2] ? 'Hier wird es weniger, nicht mehr.' : 'Hier wird es mehr, nicht weniger.';
      return /Arbeiter/.test(q)
        ? 'Rechne erst: Wie lange braucht einer allein?'
        : /Pumpen/.test(q)
          ? 'Rechne erst: Wie lange braucht eine Pumpe?'
          : 'Rechne erst: Wie lange reicht es für ein Pferd?';
    }
    if (id == 'zuo' && (m = q.match(/^Antiproportional: (\d+) → (\d+) · (\d+)/)))
      return (c - m[2]) * (v - m[2]) <= 0
        ? +m[3] > +m[1]
          ? 'Links mehr heißt hier: rechts weniger.'
          : 'Links weniger heißt hier: rechts mehr.'
        : null;
    if (v && [10, 100, 1000, 0.1, 0.01, 0.001].some(k => gl(c, v * k)))
      return /dez|kre|pro|zin/.test(id)
        ? (m = q.match(/^(\d+) : (\d+) =/))
          ? `Probe: ${m[2]} · ${n(c)} = ${n(rd(m[2] * c, 5))}, nicht ${m[1]}.`
          : `Die Ziffern stimmen, aber es ist zu ${Math.abs(c) > Math.abs(v) ? 'groß' : 'klein'}. Wo gehört das Komma hin?`
        : null;
    return null;
  }

  /* Zweite Runde: weitere erkennbare Rechnungen, Regeln bei Ja/Nein, zuletzt "nur 1 daneben" */
  function weiter(id, t, gewaehlt) {
    const q = text(t.q),
      g = text(String(gewaehlt)),
      ist = t.chk.t == 'num',
      c = zz(g.replace(/[^\d,−-]/g, '')),
      v = ist ? t.chk.v : NaN,
      gl = (a, b) => Math.abs(a - b) < 0.006,
      bg = g.match(/^\[(−?\d+)\/(−?\d+)\]$/);
    let m;
    if (id == 'tei') {
      if ((m = q.match(/^Ist (\d+) durch (\d+) teilbar/))) {
        const k = +m[2],
          qs = [...m[1]].reduce((a, x) => a + +x, 0);
        return k == 2
          ? `Schau auf die letzte Ziffer: ${m[1].slice(-1)}. Gerade?`
          : k == 5 || k == 10
            ? `Schau auf die letzte Ziffer: ${m[1].slice(-1)}.`
            : k == 3 || k == 9
              ? `Quersumme: ${[...m[1]].join(' + ')} = ${qs}. Geht ${qs} durch ${k}?`
              : k == 4
                ? `Schau auf die letzten zwei Ziffern: ${m[1].slice(-2)}.`
                : null;
      }
      if ((m = q.match(/^Ist (\d+) eine Primzahl/))) {
        for (let i = 2; i * i <= m[1]; i++) if (m[1] % i == 0) return `${m[1]} = ${i} · ${m[1] / i}. Darf eine Primzahl das?`;
        return `Such eine Zahl, die ${m[1]} teilt: 2, 3, 5, 7? Findest du eine?`;
      }
      if ((m = q.match(/^Das (\d+)\. Vielfache von (\d+)/))) {
        if (gl(c, +m[1] + +m[2])) return `Das ist ${m[1]} plus ${m[2]}. Hier steht mal.`;
        if (c % m[2] == 0) return `${g} ist das ${c / m[2]}. Vielfache. Gesucht ist das ${m[1]}.`;
      }
    }
    if (id == 'lin') {
      if ((m = q.match(/^Liegt der Punkt P\((\S+)\|(\S+)\) auf/))) return `Setz x = ${m[1]} ein. Kommt ${m[2]} heraus?`;
      if (/^Wie groß ist n/.test(q)) return 'n steht ganz hinten, ohne x.';
      if ((m = q.match(/P\((\S+)\|(\S+)\) und Q\((\S+)\|(\S+)\)/))) {
        const [a, b, x, y] = m.slice(1, 5).map(z);
        if (x - a != 1 && gl(c, y - b)) return `${n(y - b)} ist nur die Höhe. Teile noch durch ${n(x - a)} nach rechts.`;
        if (gl(c, x - a)) return 'Das ist nur der Schritt nach rechts. Wie weit geht es hoch?';
        if (gl(c, -v)) return y > b ? 'Es geht bergauf: Die Steigung ist positiv.' : 'Es geht bergab: Die Steigung ist negativ.';
        return `Probe: ${n(x - a)} · ${n(c)} = ${n((x - a) * c)}. Es geht aber um ${n(y - b)} ${y < b ? 'nach unten' : 'hoch'}.`;
      }
      if ((m = q.match(/^y = (−?\d*)x(?: ([+−]) (\d+))?\. Für welches x ist y = (−?\d+)/))) {
        const a = m[1] == '' ? 1 : m[1] == '−' ? -1 : z(m[1]),
          b = m[3] ? (m[2] == '+' ? 1 : -1) * m[3] : 0;
        return `Probe mit x = ${g}: y wird ${n(a * c + b)}, nicht ${m[4]}.`;
      }
    }
    if (id == 'bru') {
      if ((m = q.match(/^\[(\d+)\/(\d+)\] von (\d+) =/))) {
        const [a, b, G] = [+m[1], +m[2], +m[3]];
        if (gl(c, G - b)) return 'Hier wird geteilt, nicht abgezogen.';
        if (gl(c, G * b)) return `Teile durch ${b}, nicht mal ${b}.`;
        if (gl(c, G * a)) return `Teile ${G} erst noch in ${b} gleiche Teile.`;
        if (c > G) return `Ein Teil von ${G} kann nicht mehr sein als ${G}.`;
        return `Teile ${G} in ${b} gleiche Teile. Nimm ${a} davon.`;
      }
      if ((m = q.match(/^\[(\d+)\/(\d+)\] ([+−]) \[(\d+)\/(\d+)\] =/)) && bg) {
        const [a, b, d, e] = [+m[1], +m[2], +m[4], +m[5]],
          w = bg[1] / bg[2],
          s = m[3] == '+';
        if (s && w <= Math.max(a / b, d / e) + 1e-9) return 'Zusammen muss es mehr sein als jeder Teil allein.';
        if (!s && w >= a / b - 1e-9) return `Du nimmst etwas weg. Es muss weniger sein als ${F ? `${a}/${b}` : ''}.`;
        if (bg[2] == b && b == e) return `Der Nenner stimmt. Rechne oben: ${a} ${m[3]} ${d}.`;
        const k = lcm(b, e);
        if (k % bg[2] == 0 || bg[2] % k == 0) return `Nenner ${k} passt. Rechne oben: ${(a * k) / b} ${m[3]} ${(d * k) / e}.`;
        return `Mach beide Nenner zu ${k}.`;
      }
      if ((m = q.match(/^\[(\d+)\/(\d+)\] · (\d+) =/)) && bg && bg[1] == +m[1] + +m[3]) return `Oben steht mal: ${m[1]} · ${m[3]}, nicht plus.`;
    }
    if (id == 'dez') {
      if ((m = q.match(/^\[(\d+)\/(\d+)\] als Dezimalzahl/))) {
        if (gl(c, z(`${m[1]},${m[2]}`))) return 'Der Bruchstrich ist kein Komma. Er heißt: geteilt.';
        if (gl(c, z(`0,${m[2]}`))) return `${m[2]} steht unten. Wie viele Zehntel sind ${m[1]}/${m[2]}?`;
        return `Mach unten eine 10 oder 100. Oder teile ${m[1]} : ${m[2]}.`;
      }
      if ((m = q.match(/^([\d,]+) als Bruch/)) && bg) {
        const x = z(m[1]);
        if (gl(bg[1] / bg[2], x)) return 'Der Wert stimmt. Jetzt noch weiter kürzen.';
        return `${m[1]} sind ${n(rd(x * 10 ** (m[1].length - 2)))} ${m[1].length == 3 ? 'Zehntel' : m[1].length == 4 ? 'Hundertstel' : 'Tausendstel'}. Kürze das.`;
      }
      if ((m = q.match(/^([\d,]+) ([+−]) ([\d,]+) =/)) && (m[1].split(',')[1] || '').length != (m[3].split(',')[1] || '').length)
        return 'Komma unter Komma! Zehntel zu Zehntel.';
    }
    if (id == 'dat') {
      if ((m = q.match(/Mittelwert von 4 Zahlen ist (\d+)\. Drei (?:davon |Zahlen )sind (\d+), (\d+), (\d+)/))) {
        const M = +m[1],
          s = +m[2] + +m[3] + +m[4];
        if (gl(c, 4 * M)) return `${g} ist die Summe aller vier. Zieh die drei ab.`;
        if (gl(c, s)) return `${g} ist die Summe der drei. Alle vier ergeben ${4 * M}.`;
        return `Probe: ${m[2]} + ${m[3]} + ${m[4]} + ${g} = ${s + c}. Es sollen ${4 * M} sein.`;
      }
      if (/Wahrscheinlichkeit|P\(rot\)/.test(q) && bg) {
        if (bg[1] / bg[2] > 1) return 'Umgekehrt: Oben stehen die passenden, unten alle.';
        if (/würfelst/.test(q)) return bg[2] == 6 ? 'Zähle die passenden Seiten noch einmal.' : 'Ein Würfel hat 6 Seiten. Wie viele passen?';
        if ((m = q.match(/(\d+) rote, (\d+) blaue, (\d+) grüne/)))
          return bg[2] == +m[2] + +m[3]
            ? 'Unten stehen alle Kugeln, auch die roten.'
            : bg[1] != m[1] && bg[2] == +m[1] + +m[2] + +m[3]
              ? `Es gibt ${m[1]} rote Kugeln. Alle zählen mit.`
              : 'Zähle alle Kugeln im Beutel.';
      }
      if (/Mittelwert =/.test(q)) return 'Alles zusammenzählen, dann durch die Anzahl teilen.';
      if (/Median/.test(q)) return 'Sortiere die Zahlen. Welche steht genau in der Mitte?';
    }
    if (id == 'rat') {
      if ((m = q.match(/Morgens: (\S+) °C.*?(\d+) Grad/)))
        return c < z(m[1])
          ? 'Wärmer heißt: nach oben zählen.'
          : gl(c, Math.abs(z(m[1])) + +m[2])
            ? `Achtung, du startest unter null, bei ${m[1]}.`
            : `Geh von ${m[1]} erst bis 0. Wie viele Grad bleiben?`;
      if ((m = q.match(/Kontostand: (−\d+) €. Es werden (\d+)/)))
        return c < z(m[1]) ? 'Einzahlen: Es wird mehr Geld.' : `Du startest mit ${m[1].slice(1)} € Schulden. Die gehen zuerst weg.`;
      if ((m = q.match(new RegExp(`^${NUM} ([+·−:]) ${NUM} =`)))) {
        const [a, o, b] = [zz(m[1]), m[2], zz(m[3])];
        if (o == '·' || o == ':') {
          if (gl(Math.abs(c), Math.abs(a + b)) || gl(Math.abs(c), Math.abs(a - b)))
            return `Hier steht ${o == '·' ? 'mal' : 'geteilt'}, nicht plus oder minus.`;
        } else {
          const w = o == '+' ? b : -b;
          if (w > 0 ? c < a : c > a) return `Falsche Richtung. Von ${n(a)} geht es nach ${w > 0 ? 'rechts' : 'links'}.`;
          return `Starte bei ${n(a)} und geh ${n(Math.abs(w))} nach ${w > 0 ? 'rechts' : 'links'}. Achte auf die Null.`;
        }
      }
    }
    if (id == 'zuo' && ist && (m = q.match(/(\d+) → (\d+) · (\d+) → (\d+|□)(?: · (\d+))?/))) {
      const [a, b, x, y] = [+m[1], +m[2], +m[3], +m[4]];
      if (/^Prop/.test(q)) {
        if (gl(c, b + x - a)) return `Nicht ${x - a} dazu, sondern mal rechnen. Was gehört zu 1?`;
        return `Zu 1 gehört ${n(b / a)}. Und zu ${x}?`;
      }
      if (/^Anti/.test(q)) return `${a} · ${b} = ${a * b}. Auch ${x} mal deine Zahl muss ${a * b} ergeben.`;
      return a * b == x * y
        ? `Schau genau: ${a} · ${b} und ${x} · ${y} sind gleich.`
        : `Schau genau: Links mal ${n(x / a)}, rechts auch mal ${n(y / b)}.`;
    }
    if (id == 'dre' && (m = q.match(/(\d+) (?:Hefte|Brötchen|Stifte|Kugeln Eis|kg Äpfel) kosten ([\d,]+) €. Wie viel kosten (\d+)/)))
      return `Eins kostet ${eu(rd(z(m[2]) / m[1], 2))} €. ${m[3]} kosten dann …?`;
    if (id == 'dre' && (m = q.match(/auf (\d+) km (\d+) l Benzin. Wie viel auf (\d+)/)))
      return (c - m[2]) * (m[3] - m[1]) <= 0
        ? `${+m[3] < +m[1] ? 'Weniger' : 'Mehr'} km heißt ${+m[3] < +m[1] ? 'weniger' : 'mehr'} Benzin.`
        : `Auf 100 km sind es ${n(rd((m[2] / m[1]) * 100, 2))} l.`;
    if (id == 'pri' || id == 'dri') {
      if ((m = q.match(/^Trapez: a = (\d+) cm, c = (\d+) cm, h = (\d+)/))) {
        const [a, d, h] = [+m[1], +m[2], +m[3]];
        if (gl(c, a + d + h)) return 'Hier wird nicht nur addiert. Mitte aus a und c, dann mal h.';
        if (gl(c, a * h) || gl(c, d * h)) return `Nimm die Mitte zwischen ${a} und ${d}, dann mal ${h}.`;
        return `Erst a + c = ${a + d}. Dann halbieren, dann mal h.`;
      }
      if ((m = q.match(/^Parallelogramm: g = (\d+) cm, h = (\d+)/)))
        return gl(c, 2 * (+m[1] + +m[2]))
          ? 'Das wäre ein Umfang. Fläche: g mal h.'
          : gl(c, (m[1] * m[2]) / 2)
            ? 'Halbiert wird nur beim Dreieck.'
            : gl(c, +m[1] + +m[2])
              ? 'g mal h, nicht plus.'
              : null;
      if ((m = q.match(/^Parallelogramm: A = (\d+) cm², g = (\d+)/))) return `Probe: ${m[2]} · ${n(c)} = ${n(m[2] * c)}. Es sollen ${m[1]} sein.`;
      if ((m = q.match(/a = (\d+) cm, b = (\d+) cm, c = (\d+) cm\. Oberfläche/))) {
        if (gl(c, m[1] * m[2] * m[3])) return 'Das ist das Volumen. Gesucht sind alle sechs Flächen.';
        return 'Sechs Flächen: je zwei gleiche. Hast du alle?';
      }
      if ((m = q.match(/g = (\d+) cm, h = (\d+) cm; Körperhöhe (\d+)/)))
        return gl(c, (m[1] * m[2]) / 2)
          ? 'Das ist erst das Dreieck. Jetzt mal Körperhöhe.'
          : `Erst das Dreieck: ${m[1]} · ${m[2]} : 2. Dann mal ${m[3]}.`;
      if ((m = q.match(/(\d+) m lang, (\d+) m breit und ([\d,]+) m tief/)))
        return c > 50 * v ? 'So viele Liter wären es. Gefragt sind m³.' : 'Länge mal Breite mal Tiefe.';
      if (/Graben/.test(q)) return gl(c, 2 * v) ? 'Beim Trapez fehlt noch: durch 2.' : 'Erst die Fläche vom Trapez, dann mal Länge.';
      if ((m = q.match(/Dreieck hat A = (\d+) cm² und g = (\d+)/)))
        return `Probe: ${m[2]} · ${n(c)} : 2 = ${n((m[2] * c) / 2)}. Es sollen ${m[1]} sein.`;
      if ((m = q.match(/Basiswinkel je (\d+)/))) return `Probe: ${m[1]} + ${m[1]} + ${n(c)} ergibt nicht 180.`;
      if ((m = q.match(/Spitzenwinkel (\d+)/))) return `Probe: ${m[1]} + ${n(c)} + ${n(c)} ergibt nicht 180.`;
      if (id == 'dri' && /Flächeninhalt A/.test(q)) return 'Grundseite mal Höhe, dann halbieren.';
      if (id == 'dri' && t.unit == '°') return 'Alle drei Winkel zusammen: 180°.';
    }
    if (id == 'fla' && /Figur/.test(q))
      return c < v ? 'Da fehlt ein Stück. Zerlege die Figur in zwei Rechtecke.' : 'Das ist zu viel. Ein Stück der Figur fehlt.';
    if (id == 'ter') {
      if ((m = q.match(/^Fasse zusammen: (.*?) =/)) && /^−?\d*[a-z]$/.test(g) && !/ \d+(?![\da-z])/.test(m[1]))
        return `Rechne nur die Zahlen vor dem ${g.slice(-1)}: ${m[1].replace(/[a-z]/g, '')}.`;
      if (/^Fasse zusammen: .* [+−] \d+(?![\da-z])/.test(q)) return 'Erst alle mit Buchstabe, dann die Zahlen. Achte auf Minus.';
      if ((m = q.match(/^Löse die Klammer auf: (−?\d+)\((\w) ([+−]) (\d+)\)/)))
        return z(m[1]) < 0 ? `Minus vor der Klammer dreht beide Zeichen um.` : `${m[1]} · ${m[2]} und ${m[1]} · ${m[4]}. Beides ausrechnen.`;
      if ((m = q.match(/^Vereinfache: (\d+)\((\w) ([+−]) (\d+)\)/)))
        return `Erst die Klammer: ${m[1]}${m[2]} ${m[3]} ${m[1] * m[4]}. Dann alle ${m[2]} zusammen.`;
      if ((m = q.match(/^Berechne (\d+)x .* für x = (−?\d+)/))) return `Erst ${m[1]} · ${z(m[2]) < 0 ? `(${m[2]})` : m[2]}. Dann den Rest.`;
    }
    if (id == 'pro' && (m = q.match(/(\d+) % (?:von □|sind).*?(\d+) €/))) return `Probe: ${m[1]} % von ${n(c)} € sind nicht ${m[2]} €.`;
    if (id == 'zin') {
      if ((m = q.match(/^Bei ([\d,]+) % .* (\d+) € Zinsen/)))
        return c < m[2] ? 'Das Kapital muss viel größer sein als die Zinsen.' : `Probe: ${m[1]} % von ${n(c)} € sind nicht ${m[2]} €.`;
      if ((m = q.match(/^Für (\d+) € .* (\d+) € Zinsen/))) return `1 % von ${m[1]} € sind ${eu(m[1] / 100)} €. Wie oft passt das in ${m[2]} €?`;
    }
    if (id == 'pyt') {
      if ((m = q.match(/Eine ([\d,]+) m lange Leiter steht ([\d,]+)/)))
        return c > z(m[1])
          ? 'Höher als die Leiter lang ist? Hier wird abgezogen.'
          : gl(c, z(m[1]) - z(m[2]))
            ? 'Erst quadrieren, dann abziehen.'
            : 'Leiter² minus Abstand², dann die Wurzel.';
      if (/Nachkommastelle/.test(q))
        return gl(Math.abs(c - v), 0.1) ? 'Fast! Schau auf die zweite Stelle nach dem Komma.' : 'Quadrieren, zusammenzählen, Wurzel ziehen.';
      const s = svgT(t.q).map(x => z(x.replace(/[^\d,]/g, '') || '0'));
      if (/Hypotenuse/.test(q)) return `Probe: ${n(c)}² = ${n(c * c)}. Es sollen ${n(s[0] * s[0] + s[1] * s[1])} sein.`;
      if (/Kathete/.test(q) && isFinite(c)) return `Probe: ${n(c)}² = ${n(c * c)}. Das passt noch nicht.`;
    }
    if (id == 'kre') {
      if ((m = q.match(/Maßstab 1 : (\d+)/))) return `1 cm im Modell sind ${m[1]} cm in echt. Also mal ${m[1]}.`;
      if (/Flächeninhalt|Berechne A/.test(q)) return 'Fläche: 3,14 · r · r. Ist π dabei? Ist r richtig?';
      if (/Umfang/.test(q)) return 'π ist etwas mehr als 3: rechne mit 3,14.';
    }
    if (id == 'gro') {
      if (/kg.*Gramm/.test(q)) return c < 1000 ? 'So wenig? 1 kg sind schon 1000 g.' : 'Erst kg in g: mal 1000.';
      if ((m = q.match(/um (\d+):(\d+) Uhr und dauert (\d+) min/)))
        return m[3] >= 60 ? `${m[3]} min sind ${Math.floor(m[3] / 60)} h und ${m[3] % 60} min.` : 'Zähl erst bis zur vollen Stunde.';
      if (/h \d+ min = □ min/.test(q)) return 'Eine Stunde zu viel oder zu wenig. Zähl die Stunden nach.';
    }
    if (id == 'nat' && (m = q.match(/^(\d+) \+ (\d+) · (\d+) =/))) return `Erst nur ${m[2]} · ${m[3]}. Dann plus ${m[1]}.`;
    if (id == 'nat' && (m = q.match(/^\((\d+) ([+−]) (\d+)\) · (\d+) =/))) return `Erst die Klammer: ${m[1]} ${m[2]} ${m[3]}. Dann mal ${m[4]}.`;
    if (!ist || !isFinite(c)) return null;
    if ((m = q.match(/^(\d+) : (\d+) =/))) return `Probe: ${n(c)} · ${m[2]} = ${n(c * m[2])}, nicht ${m[1]}.`;
    if ((m = q.match(/^([\d,]+) ([+−]) □ = ([\d,]+)/))) return `Probe: ${m[1]} ${m[2]} ${n(c)} ist nicht ${m[3]}.`;
    if ((m = q.match(/^□ ([+−]) ([\d,]+) = ([\d,]+)/))) return `Probe: ${n(c)} ${m[1]} ${m[2]} ist nicht ${m[3]}.`;
    if ((m = q.match(/^(\d+) · (\d+) =/)) && m[1] > 10 && gl(Math.abs(c - v) % 10, 0)) return 'Fast! Die Einer stimmen. Rechne die Zehner nach.';
    const ab = rd(Math.abs(c - v), 5);
    if (/[Rr]unde/.test(q)) return ab < Math.abs(v) ? 'Schau auf die Ziffer rechts neben der Rundungsstelle.' : null;
    if ([1, 0.1, 0.01].includes(ab)) return `Ganz knapp! Nur ${n(ab)} daneben.`;
    return isFinite(ab) ? `${g} ist etwas zu ${c > v ? 'groß' : 'klein'}. Rechne noch mal in kleinen Schritten.` : null;
  }

  /* Themen mit eigenen typischen Fehlern. Jede Meldung hängt an einer Rechnung, die genau zu dieser falschen Zahl führt */
  function genauer(id, q, t, c, v, g, gl) {
    let m;
    const eur = x => eu(rd(x, 2)) + ' €',
      nah = (a, b) => Math.abs(a - b) < 0.011;
    if ((id == 'nat' || id == 'dez' || id == 'bas' || id == 'plu') && (m = q.match(/^([\d,]+) ([+−]) ([\d,]+) =/))) {
      const [a, b] = [z(m[1]), z(m[3])];
      if (gl(c, rd(m[2] == '+' ? Math.abs(a - b) : a + b, 5)))
        return m[2] == '+' ? 'Hier steht Plus. Du hast abgezogen.' : 'Hier steht Minus. Du hast dazugezählt.';
      const st = [100, 10, 1, 0.1, 0.01].find(k => gl(rd(Math.abs(c - v), 5), k));
      if (st && (a > 20 || id == 'dez')) {
        /* Übertrag nur nennen, wenn an der Stelle daneben wirklich einer entsteht */
        const zf = x => Math.floor(x / (st / 10) + 1e-6) % 10,
          ue = m[2] == '+' ? zf(a) + zf(b) > 9 : zf(a) < zf(b);
        return ue && st > 0.01
          ? 'Fast! Hast du an den Übertrag gedacht?'
          : `Fast! Schau noch mal auf die ${{ 100: 'Hunderter', 10: 'Zehner', 1: 'Einer', 0.1: 'Zehntel', 0.01: 'Hundertstel' }[st]}.`;
      }
    }
    /* Stellenwert verwechselt: 45 + 40 = 49 */
    if ((m = q.match(/^(\d+) ([+−]) (\d+) =/)) && id != 'rat') {
      const [a, s, b] = [+m[1], m[2] == '+' ? 1 : -1, +m[3]];
      if (s < 0 && a > 9 && b > 9 && a < 100 && a % 10 < b % 10 && gl(c, 10 * (Math.floor(a / 10) - Math.floor(b / 10)) + (b % 10) - (a % 10)))
        return `${a % 10} − ${b % 10} geht nicht. Dreh die Einer nicht um, hol dir einen Zehner.`;
      if (b > 9 && b % 10 == 0 && b < 100 && gl(c, a + (s * b) / 10)) return `Die ${b / 10} in ${b} sind Zehner, keine Einer.`;
      if (b < 10 && gl(c, a + s * b * 10)) return `Die ${b} sind Einer, keine Zehner.`;
      if (b < 10 && a > 9 && gl(c, a + s * (b * 10 + b))) return `Die ${b} nur einmal rechnen, bei den Einern.`;
      if (a > 9 && b > 9 && gl(c, v + (s > 0 ? -10 : 10)) && a < 100) return 'Fast! Ein Zehner fehlt. Zähl die Zehner nach.';
    }
    if ((id == 'nat' || id == 'dez') && (m = q.match(/^□ \+ ([\d,]+) = ([\d,]+)/)) && gl(c, rd(z(m[1]) + z(m[2]), 5)))
      return `Probe: ${g} + ${m[1]} ist schon mehr als ${m[2]}.`;
    if (id == 'bru' && (m = q.match(/^\[(\d+|□)\/(\d+|□)\] = \[(\d+|□)\/(\d+|□)\]/))) {
      const o = m[1] != '□' && m[3] != '□';
      const [a, b, x] = o ? [+m[1], +m[2], +m[3]] : [+m[2], +m[1], +m[4]];
      if (gl(c, b + x - a)) return 'Nicht dazuzählen. Oben und unten mit derselben Zahl malnehmen.';
      return `Von ${a} zu ${x} ist es mal ${n(x / a)}. Mach das auch ${o ? 'unten' : 'oben'}.`;
    }
    if (id == 'gro' && (m = q.match(/^(\d+) h (\d+) min = □ min/))) {
      if (gl(c, +m[1] + +m[2])) return `${m[1]} h sind nicht ${m[1]} min. Eine Stunde hat 60 min.`;
      if (gl(c, m[1] * 100 + +m[2])) return 'Eine Stunde hat 60 min, nicht 100.';
      if (gl(c, m[1] * 60)) return `Die ${m[2]} min fehlen noch.`;
    }
    if (id == 'dre' && (m = q.match(/(\d+) (?:Hefte|Brötchen|Stifte|Kugeln Eis|kg Äpfel) kosten ([\d,]+) €. Wie viel kosten (\d+)/))) {
      const [a, p, b] = [+m[1], z(m[2]), +m[3]];
      if (b < a) {
        if (c >= p) return 'Weniger davon muss weniger kosten.';
        if (nah(c, p - (a - b))) return `${a - b} weniger heißt nicht ${a - b} € weniger. Was kostet eins?`;
        return null;
      }
      if (nah(c, p + b - a)) return `${b - a} mehr heißt nicht ${b - a} € mehr. Was kostet eins?`;
      if (nah(c, p * b)) return `${eur(p)} kosten schon ${a}, nicht eins.`;
      if (nah(c, a * b)) return `${g}? Da steckt der Preis ${eur(p)} nicht drin.`;
      if (nah(c, p / a)) return 'Das ist der Preis für eins.';
      if (c <= p) return 'Mehr davon muss mehr kosten.';
    }
    if (id == 'lin' && (m = q.match(/^y = (−?\d*)x ([+−]) (\d+). Berechne y für x = (−?\d+)/))) {
      const [a, b, x] = [m[1] == '' ? 1 : m[1] == '−' ? -1 : z(m[1]), (m[2] == '+' ? 1 : -1) * m[3], z(m[4])];
      if (gl(c, a * (x + b))) return `Erst ${n(a)} · ${n(x)}. Dann erst ${m[2]} ${m[3]}.`;
      if (gl(c, a + x + b)) return `${m[1] == '' ? '' : m[1] == '−' ? '−' : n(a)}x heißt ${n(a)} mal x, nicht plus.`;
      if (gl(c, a * x)) return `${m[2]} ${m[3]} fehlt noch.`;
      if (gl(c, a * x - b)) return `Hier steht ${m[2]} ${m[3]}. Schau auf das Zeichen.`;
    }
    if (id == 'kre') {
      const p = 3.14;
      if ((m = q.match(/^Kreis mit (r|Durchmesser d) = ([\d,]+) cm. Berechne (?:den )?(Umfang|Flächeninhalt|A)/))) {
        const x = z(m[2]),
          rr = m[1] == 'r' ? x : x / 2;
        if (m[3] == 'Umfang') {
          if (nah(c, p * rr * rr)) return 'Das ist die Fläche. Der Umfang ist 2 · π · r.';
          if (nah(c, p * rr)) return 'Das ist erst der halbe Umfang.';
        } else {
          if (m[1] != 'r' && nah(c, p * x * x)) return 'Du hast mit d gerechnet. Nimm r, also die Hälfte.';
          if (nah(c, 2 * p * rr) || nah(c, p * x)) return 'Das ist der Umfang. Die Fläche ist π · r · r.';
        }
      }
      if ((m = q.match(/Zylinder: r = ([\d,]+) cm, h = ([\d,]+)/))) {
        const [a, h] = [z(m[1]), z(m[2])];
        if (nah(c, p * a * a)) return 'Das ist erst die Grundfläche. Jetzt noch mal die Höhe.';
        if (nah(c, 2 * p * a * h)) return 'Für die Grundfläche brauchst du π · r · r.';
        if (nah(c, 4 * p * a * a * h)) return 'Du hast mit d gerechnet. Nimm r, also die Hälfte.';
        if (nah(c, p * a * h)) return 'r kommt zweimal vor: π · r · r.';
      }
      if (/Wie groß ist der Radius/.test(q) && c > v) return 'Der Radius ist die Hälfte, nicht mehr.';
      if (/Wie groß ist der Durchmesser/.test(q) && c < v) return 'Der Durchmesser geht ganz durch, also zweimal r.';
    }
    if (id == 'gro' && (m = q.match(/ (\S+) = □ (\S+)$/))) {
      const k = EIN[m[1] + '>' + m[2]],
        r = EIN[m[2] + '>' + m[1]];
      if (k) return `Merk dir: 1 ${m[1]} ${m[1] == 'h' ? 'hat' : 'sind'} ${k} ${m[2]}.`;
      if (r) return `Merk dir: ${r} ${m[1]} sind 1 ${m[2]}.`;
    }
    if (id == 'gle') {
      const p = q.replace(/ → x =$/, '').trim(),
        ein = s => {
          /* Probe: gewählte Zahl für x einsetzen */
          const r = s
            .replace(/−/g, '-')
            .replace(/,/g, '.')
            .replace(/(\d)\(/g, '$1*(')
            .replace(/(\d)x/g, '$1*x')
            .replace(/x/g, `(${c})`);
          return rechnen(r);
        },
        [l, r] = p.split('=');
      if ((m = p.match(/^(\d+)x = (\d+)$/)) && !gl(c, m[1] * v)) return `${m[1]}x heißt ${m[1]} mal x. Also teilen.`;
      if ((m = p.match(/^x ([+−]) (\d+) = (\d+)$/)) && gl(c, m[1] == '+' ? +m[3] + +m[2] : Math.abs(m[3] - m[2])))
        return `Rechne das Gegenteil: ${m[1] == '+' ? '−' : '+'} ${m[2]}.`;
      if ((m = p.match(/^(\d+)x/)) && gl(c, m[1] * v) && !/x.*x|\(/.test(p)) return null;
      const a = r && ein(l),
        b = r && ein(r);
      if (isFinite(a) && isFinite(b) && !gl(a, b)) return `Probe mit x = ${g}: links ${n(a)}, rechts ${n(b)}. Passt noch nicht.`;
    }
    if (id == 'ter') {
      if ((m = q.match(/^Berechne (\d+)x ([+−]) (\d+) für x = (−?\d+)/))) {
        const [a, b, x] = [+m[1], (m[2] == '+' ? 1 : -1) * m[3], z(m[4])];
        if (gl(c, a + x + b)) return `${a}x heißt ${a} mal x, nicht plus.`;
        if (gl(c, a * (x + b))) return 'Punkt vor Strich: erst malnehmen.';
        if (gl(c, a * x)) return `${m[2]} ${m[3]} fehlt noch.`;
        if (gl(c, -a * x + b)) return 'x ist negativ. Plus mal Minus ergibt Minus.';
      }
      if ((m = q.match(/^Für welches x gilt (\d+)x \+ (\d+) = (\d+)/)))
        return `Probe: ${m[1]} · ${n(c)} + ${m[2]} = ${m[1] * c + +m[2]}, nicht ${m[3]}.`;
    }
    if (id == 'pro' || id == 'zin') {
      if ((m = q.match(/^(\d+) % von (\d+) € =/))) {
        if (gl(c, m[2] - m[1])) return `${m[1]} % sind nicht ${m[1]} €. Prozent heißt: von 100.`;
        if (gl(c, rd(m[2] / m[1], 2)) && !gl(c, v)) return `Nicht durch ${m[1]} teilen. Was sind 10 %?`;
      }
      if ((m = q.match(/^\[(\d+)\/(\d+)\] = □ %/))) return `Mach aus ${m[2]} im Nenner eine 100.`;
      if ((m = q.match(/^([\d,]+) € von (\d+) € sind/))) {
        if (gl(c, z(m[1]))) return `${g.replace(/ %/, '')} sind Euro. Wie viel wäre das von 100?`;
        if (gl(c, 100 - v)) return 'Das ist der Rest bis 100 %.';
      }
      if (/100 % sind|ganze Tour/.test(q) && (m = q.match(/(\d+) % (?:einer Radtour )?sind ([\d,]+)/))) {
        if (c <= z(m[2])) return `Das Ganze muss größer sein als ${m[2]}.`;
        if (gl(c, z(m[2]) + +m[1]) || gl(c, z(m[2]) + 100 - m[1])) return 'Prozent und Menge darf man nicht zusammenzählen.';
      }
      if ((m = q.match(/kostet (\d+) €. Im Sale gibt es (\d+) %/))) {
        if (gl(c, m[1] - m[2])) return `${m[2]} % sind nicht ${m[2]} €.`;
        if (c > m[1]) return 'Rabatt macht es billiger, nicht teurer.';
      }
      if ((m = q.match(/ohne MwSt. (\d+) €/))) {
        if (gl(c, rd(m[1] * 0.19, 2))) return 'Das ist nur die Steuer. Sie kommt noch dazu.';
        if (gl(c, +m[1] + 19)) return '19 % sind nicht 19 €.';
        return 'So viel wären 90 % mehr. Es sind nur 19 %.';
      }
      if ((m = q.match(/legst (\d+) € .*Zinssatz: (\d+) %/)) || (m = q.match(/(\d+) € (?:werden|liegen) 1 Jahr lang zu (\d+) %/))) {
        const j = (m[1] * m[2]) / 100;
        if (/am Ende/.test(q)) {
          if (gl(c, j)) return 'Das sind nur die Zinsen. Wie viel ist es zusammen?';
          if (gl(c, +m[1] + +m[2])) return `${m[2]} % sind nicht ${m[2]} €.`;
        } else {
          if (gl(c, +m[1] + j)) return 'Das ist alles zusammen. Gefragt sind nur die Zinsen.';
          if (gl(c, rd(m[1] / m[2], 2)) && !gl(c, v)) return `Nicht durch ${m[2]} teilen. 1 % ist ${eur(m[1] / 100)}.`;
        }
      }
      if ((m = q.match(/: (\d+) € zu ([\d,]+) % für (\d+) Monate/))) {
        const j = (m[1] * z(m[2])) / 100;
        if (gl(c, rd(j, 2))) return `Das wäre ein ganzes Jahr. Es sind nur ${m[3]} Monate.`;
        if (gl(c, rd(j * m[3], 2))) return `Das wären ${m[3]} Jahre. Teile noch durch 12.`;
        if (gl(c, rd(j / m[3], 2))) return `Erst ein Monat: durch 12. Dann mal ${m[3]}.`;
      }
    }
    if (id == 'fla') {
      const s = svgT(t.q).map(x => z(x.replace(/[^\d,]/g, '') || '0'));
      if ((m = q.match(/^Rechteck: u = (\d+) cm, a = (\d+)/))) {
        if (gl(c, m[1] - m[2])) return 'Die Seite a gibt es zweimal.';
        if (gl(c, m[1] / 2)) return `${m[1] / 2} ist a + b. Zieh a noch ab.`;
        if (gl(c, m[1] - 2 * m[2])) return 'Das sind noch zwei Seiten b.';
      }
      if ((m = q.match(/a = (\d+) cm, b = (\d+) cm, c = (\d+) cm. Berechne V/))) {
        if (gl(c, +m[1] + +m[2] + +m[3])) return 'Hier wird malgenommen, nicht addiert.';
        if (gl(c, 2 * (m[1] * m[2] + m[2] * m[3] + m[1] * m[3]))) return 'Das ist die Oberfläche. Gesucht ist das Volumen.';
      }
      if ((m = q.match(/A = (\d+) cm². Wie lang ist b/))) return `Probe: ${s[0] || m[1] / v} · ${n(c)} ergibt nicht ${m[1]}.`;
      if (/Quadrat/.test(q) && gl(c, 2 * s[0])) return `${s[0]} · ${s[0]} ist nicht dasselbe wie 2 · ${s[0]}.`;
      if (/Fläche/.test(q) && s.length > 1 && gl(c, s[0] + s[1])) return 'Für die Fläche wird malgenommen.';
      if ((m = q.match(/Zimmer ist ([\d,]+) m lang und (\d+) m/))) {
        if (gl(c, rd(2 * (z(m[1]) + +m[2])))) return 'Das ist der Umfang. Gesucht ist die Fläche.';
        if (gl(c, rd(z(m[1]) + +m[2]))) return 'Für die Fläche wird malgenommen.';
      }
      if (/Aquarium/.test(q)) return '1 Liter sind 1000 cm³.';
      if (/der Figur/.test(q)) return c > v ? 'Da ist die fehlende Ecke noch dabei.' : null;
    }
    return null;
  }

  /* Kartenjagd: Was ist die falsche Karte wirklich? */
  function karte(frage, h) {
    const q = text(frage),
      g = text(h);
    let m, k;
    if ((m = q.match(/Vielfachen von (\d+)/)) && /^\d+$/.test(g)) return `${g} steht nicht in der ${m[1]}er-Reihe.`;
    if ((m = q.match(/Teiler von (\d+)/)) && /^\d+$/.test(g)) return `${m[1]} : ${g} geht nicht auf.`;
    if ((m = q.match(/was (−?\d+) ergibt/)) && (k = g.match(new RegExp(`^${NUM} ([+·−:]) ${NUM}$`)))) {
      const a = zz(k[1]),
        b = zz(k[3]),
        e = { '+': a + b, '−': a - b, '·': a * b, ':': a / b }[k[2]];
      return `${g} = ${n(rd(e, 3))}, nicht ${m[1]}.`;
    }
    if ((m = q.match(/passt x = (\d+)/)) && (k = g.match(/^(\d*)x(?: ([+−]) (\d+))? = (\d+)$/))) {
      const links = (k[1] ? `${k[1]} · ` : '') + m[1] + (k[2] ? ` ${k[2]} ${k[3]}` : '');
      return `${links} = ${(k[1] || 1) * m[1] + (k[2] ? (k[2] == '+' ? +k[3] : -k[3]) : 0)}, nicht ${k[4]}.`;
    }
    return null;
  }

  /* beschriftete Skizzen und Punktefeld */
  function skizze(id, q) {
    let m;
    const tx = (x, y, s, f = '#222') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="800" fill="${f}">${s}</text>`,
      form = 'fill="#e7f5ff" stroke="#1864ab" stroke-width="2.5" stroke-linejoin="round"',
      hoehe = 'stroke="#e8590c" stroke-width="2.5" stroke-dasharray="5 4"';
    if ((id == 'bas' || id == 'nat') && (m = q.match(/^(\d+) · (\d+) =/)) && m[1] <= 12 && m[2] <= 12) {
      const [r, sp] = [+m[1], +m[2]].sort((a, b) => a - b);
      let s = '';
      for (let i = 0; i < r; i++)
        for (let j = 0; j < sp; j++)
          s += `<circle cx="${34 + j * 13 + (j > 4 ? 5 : 0) + (j > 9 ? 5 : 0)}" cy="${20 + i * 11 + (i > 4 ? 4 : 0)}" r="4.6" fill="${i > 4 == j > 4 ? '#ff922b' : '#4dabf7'}"/>`;
      return S(210, 26 + r * 11 + (r > 5 ? 4 : 0), tx(30 + sp * 6.5, 10, sp) + tx(14, 22 + r * 5.5, r) + s);
    }
    if (id == 'kre') {
      if ((m = q.match(/(r|d) = (\d+) cm/)) && !/Zylinder/.test(q))
        return S(
          130,
          104,
          `<circle cx="62" cy="52" r="46" ${form}/><path d="M${m[1] == 'r' ? 62 : 16} 52H108" ${hoehe}/><circle cx="62" cy="52" r="3.5" fill="#222"/>` +
            tx(m[1] == 'r' ? 86 : 62, 45, `${m[1]} = ${m[2]}`),
        );
      if ((m = q.match(/Zylinder: r = (\d+) cm, h = (\d+)/)))
        return S(
          150,
          110,
          `<path d="M18 22V88A42 13 0 0 0 102 88V22" ${form}/><ellipse cx="60" cy="22" rx="42" ry="13" ${form}/><path d="M60 22H102M112 22V88" ${hoehe}/>` +
            tx(80, 18, `r = ${m[1]}`) +
            tx(130, 60, `h = ${m[2]}`),
        );
    }
    if (id == 'pri') {
      if ((m = q.match(/^Parallelogramm: g = (\d+) cm, h = (\d+)/)) || /^Parallelogramm/.test(q)) {
        const a = q.match(/g = (\d+)/);
        return S(
          200,
          92,
          `<path d="M14 72H140L176 14H50Z" ${form}/><path d="M50 14V72" ${hoehe}/>` +
            tx(90, 88, `g = ${a[1]}`) +
            tx(76, 48, m ? `h = ${m[2]}` : 'h = ?'),
        );
      }
      if ((m = q.match(/a = (\d+) d?c?m, c = (\d+) d?c?m, h = (\d+)/)))
        return S(
          200,
          104,
          `<path d="M14 84H176L134 24H60Z" ${form}/><path d="M60 24V84" ${hoehe}/>` +
            tx(95, 100, `a = ${m[1]}`) +
            tx(97, 18, `c = ${m[2]}`) +
            tx(86, 60, `h = ${m[3]}`),
        );
      if ((m = q.match(/g = (\d+) cm, h = (\d+) cm; Körperhöhe (\d+)/)))
        return S(
          220,
          108,
          `<path d="M14 88H84L50 30Z" ${form}/><path d="M50 30L150 14L184 72L84 88Z" ${form}/><path d="M50 30V88" ${hoehe}/>` +
            tx(49, 104, `g = ${m[1]}`) +
            tx(66, 72, m[2]) +
            tx(168, 102, `Körperhöhe ${m[3]}`),
        );
    }
    return '';
  }
  return { schritte, tipp, warum, karte, bild, text };
})();
