/* Fibo – Spielwelt: Levelbau, Bewegung, Gegner, Rechenstationen. Ohne Zeichnen und ohne Seite,
   damit die Level automatisch auf Schaffbarkeit geprüft werden können. */
window.FiboWelt = (() => {
  const K = 48,
    H = 16,
    BODEN = 13; /* Kachelgröße, Höhe in Kacheln, Bodenzeile */
  /* Zeichen: # fest · = Lineal (von unten durchspringbar) · o Münze · B Kiste · U Überraschung · ^ Stacheln
   k Klecks · h Hüpfer · f Flieger · t Tintenfass · r Stachelklecks · s Feder · c Bröselbrett · S Stern
   m Fähre waagerecht (4 Felder nach rechts) · v Fähre senkrecht (4 Felder hoch) · w Aufwind · Zeile unten: # Boden, sonst Loch */
  /* [Mindestwelt, Schwierigkeit 1-5, Zeilen]; d=Doppelsprung, a=Kapenstoß, g=Gleiten nötig */
  const TEILE = [
    [
      1,
      1,
      `
                    
          ooo       
        S           
   ooo  ===   k     
####################`,
    ],
    [
      1,
      1,
      `
         o   o      
        o     o     
     ooo   ^   ooo  
####################`,
    ],
    [
      1,
      1,
      `
    BUB             
                S   
              ooo   
          k  #####  
####################`,
    ],
    [
      1,
      1,
      `
          oo        
         o  o       
    o              o
#########   ########`,
    ],
    [
      1,
      1,
      `
                    
       S     ooo    
      ===           
  ===      =====    
     ooo            
    k       k   ooo 
####################`,
    ],
    [
      1,
      1,
      `
              o     
             o o    
   oo             k 
  oo    ##   ^^     
####################`,
    ],
    [
      1,
      2,
      `
               S    
              ===   
   oo     BB        
            k       
  ===    =====      
######      ########`,
    ],
    [
      1,
      2,
      `
  ooo        ooo    
             o o    
      s          k  
####################`,
    ],
    [
      1,
      2,
      `
            S       
       oooo ##      
       =====##      
   k        ## B    
 s     oo   ##   k  
####################`,
    ],
    [
      1,
      2,
      `
     o     o        
    o o   o o     U 
         #          
  k     ##  ^^   k  
####   ####  #######`,
    ],
    [
      1,
      2,
      `
                    
     oo   oo   oo   
     ==   ==   ==   
                    
####   ==    ==  ###`,
    ],
    [
      2,
      2,
      `
        oo          
       m            
                S   
               ===  
    k               
#####         ######`,
    ],
    [
      2,
      2,
      `
                    
     oooooo         
     cccccc      k  
####           #####`,
    ],
    [
      2,
      2,
      `
      S             
     ===     ooo    
             ===    
         v          
  k            h    
######      ########`,
    ],
    [
      2,
      2,
      `
    ooo     ooo     
                    
   k   h  ^   h  U  
####################`,
    ],
    [
      2,
      3,
      `
          f     S   
   oo          ===  
   ==   ccc         
                    
####  c      c  ####`,
    ],
    [
      2,
      3,
      `
     B    f    B    
                    
    k    ^^^   k oo 
####  #######  #####`,
    ],
    [
      2,
      2,
      `
              oo    
             ####   
    f    ##   k     
   oo    ##  ^      
  s      ## ^^   oo 
####################`,
    ],
    [
      2,
      3,
      `
 d            S     
             ===    
     oo             
     ==     oo      
            ==      
         k          
####   #####    ####`,
    ],
    [
      2,
      3,
      `
 d       ooo        
                    
     o   oo   o     
    o    ==    o    
####            ####`,
    ],
    [
      3,
      3,
      `
 d       S          
        ===   f     
    oo        oo    
    ==  ww    ==    
        ww          
####    ww      ####`,
    ],
    [
      3,
      2,
      `
     o    o    o    
    ===  ===  ===   
                    
   t       k     t  
####################`,
    ],
    [
      3,
      3,
      `
 d   f    f         
       oo      oo   
   m        ===     
                 k  
####            ####`,
    ],
    [
      3,
      3,
      `
 d           oo     
     S      ====    
    ===  v          
         f          
   ^^          h  B 
######      ########`,
    ],
    [
      3,
      3,
      `
    ccc   f   ccc   
        ===         
   o           o    
  s     k           
####  ######   #####`,
    ],
    [
      3,
      2,
      `
   oo         oo    
  o  o   U   o  o   
      ###            
  k   ### t  ^^  r  
####################`,
    ],
    [
      3,
      3,
      `
 a                  
     BBB  ooo   S   
     BBB  ===  ###  
  k  BBB   r   ###  
####################`,
    ],
    [
      4,
      3,
      `
 a   o  o  o        
             S      
             ==     
    oo      r       
####      ##########`,
    ],
    [
      4,
      3,
      `
      f     f    oo 
   oo    oo     === 
   ==    ==         
              h     
####  ^^  ^^ #######`,
    ],
    [
      4,
      4,
      `
 d          S       
     f     ===      
    ==          oo  
         c c    ==  
              r     
####     ^^ ########`,
    ],
    [
      4,
      3,
      `
 d    ooo    ooo    
      m             
              t     
     ^^^^     ##    
####################`,
    ],
    [
      4,
      5,
      `
 g       o  o       
     oo       o   S 
     ##        o ###
 s   ##          ###
#######          ###`,
    ],
    [
      5,
      4,
      `
 g ww       ww      
   ww oooo  ww oo   
   ww       ww      
   ww  f    ww      
###ww  ==   ww   ###`,
    ],
    [
      5,
      4,
      `
 a  r  ^  r  ^  oo  
    =======  ====   
 S                  
===   t      r      
####################`,
    ],
    [
      5,
      4,
      `
 d  cc   f   cc  S  
        ===     ### 
   v         v      
                    
####            ####`,
    ],
    [
      5,
      4,
      `
        h      ^    
   oo  ===  U  ===  
   B               o
   t  ^   ^  r    k 
####################`,
    ],
    [
      6,
      5,
      `
 g    f     f    S  
     oo    oo   === 
   m         ccc    
          ==        
###              ###`,
    ],
    [
      6,
      5,
      `
 d  t       t       
   ###  oo ###   oo 
   ###  cc ###  ^   
 r ###     ### ###  
######     #########`,
    ],
    [
      6,
      5,
      `
 a  ooo       ooo   
          r         
   ===  =====  ===  
      f      f      
####   ^^ ^^    ####`,
    ],
    /* ---- Räume der zweiten Ausbaustufe ---- */
    [
      1,
      1,
      `
         BUB        
                    
   o o o     o o o  
####################`,
    ],
    [
      1,
      1,
      `
              S     
        oo   ===    
       ====         
  ==          k     
####################`,
    ],
    [
      1,
      2,
      `
   o   o   o   o    
                    
  ###  ##  ##  ###  
  ###  ##  ##  ###  
####   ##  ##  #####`,
    ],
    [
      1,
      2,
      `
                 S  
       o o o        
                ### 
  s    #####   ###  
####   #####  ######`,
    ],
    [
      1,
      1,
      `
     oooo   oooo    
    ======  =====   
                    
  k     B  B     k  
####################`,
    ],
    [
      1,
      2,
      `
         oo         
        o  o    BUB 
       ######       
     ##########     
   k            k   
####################`,
    ],
    [
      1,
      2,
      `
   S                
  ===      o   o    
      ==  o     o   
             k      
##   ######  #######`,
    ],
    [
      2,
      2,
      `
    o  o  o  o      
                 S  
    f        f  === 
                    
   ^^   ^^   ^^  k  
####################`,
    ],
    [
      2,
      2,
      `
           ooo      
  oo      =====     
 ====  s         h  
       ##    k      
#########  #########`,
    ],
    [
      2,
      2,
      `
                    
   o   o   o   o    
  ccc ccc ccc ccc   
                    
###               ##`,
    ],
    [
      2,
      3,
      `
         S          
        ===         
     v       v      
    ooo     ooo     
                    
###              ###`,
    ],
    [
      2,
      2,
      `
  BBBB   BBBB       
              o o   
                    
   k   h   k   ^^   
####################`,
    ],
    [
      3,
      3,
      `
      S             
     ===     oo     
         ww ====    
         ww         
   t     ww      k  
######   ww   ######`,
    ],
    [
      3,
      3,
      `
   oo    oo    oo   
                    
  f    f    f    f  
  ==   ==   ==   == 
                    
##                ##`,
    ],
    [
      3,
      2,
      `
          ooooo     
    s    =======    
   ##  t         r  
   ##  ##   ##      
####################`,
    ],
    [
      3,
      3,
      `
 a         o o o    
                   S
    BB     BB    ###
  k BB  r  BB  t ###
####################`,
    ],
    [
      3,
      4,
      `
 d      oooo        
                    
     m         ==   
                    
   ^^            r  
#####         ######`,
    ],
    [
      4,
      3,
      `
     o     o     S  
    o o   o o   === 
                    
  h  ^  h  ^  h     
####################`,
    ],
    [
      4,
      4,
      `
        ooo         
       =====        
   cc         cc    
         f          
      ==    ==      
##                ##`,
    ],
    [
      4,
      3,
      `
   U    B    B   U  
                    
  r     t     r     
 ###   ###   ###    
####################`,
    ],
    [
      4,
      4,
      `
 d        S         
         ===        
   v           v    
       t    t       
      ###  ###      
###   ###  ###   ###`,
    ],
    [
      5,
      4,
      `
     ooo     ooo    
    =====   =====   
       r       r    
      ===   ===     
  s                 
####   ^^ ^^   #####`,
    ],
    [
      5,
      4,
      `
        f    f      
   oo   oo   oo     
  cccc cccc cccc    
                    
##                ##`,
    ],
    [
      5,
      5,
      `
 g    ww            
      ww  o o o o  S
      ww         ###
   s  ww    r    ###
#####ww         ####`,
    ],
    [
      6,
      5,
      `
 a   t    r    t    
    ===  ===  ===   
  o   o  o  o   o   
                    
   c     c     c    
###   ^^    ^^   ###`,
    ],
    [
      6,
      5,
      `
 d                 S
     f   f   f   ###
            ==   ###
        ==       ###
    ==           ###
##               ###`,
    ],
    [
      6,
      4,
      `
   BUB  BUB  BUB    
                    
     r   h   r      
   ###  ###  ###    
 k      ^^      ^^  
####################`,
    ],
    [
      4,
      2,
      `
          o  o      
    S    ======     
   ===              
        k     h     
####################`,
    ],
    [
      4,
      3,
      `
      o   o   o     
   c   cc  cc   c   
                    
  k                k
####            ####`,
    ],
    [
      4,
      4,
      `
 g    o  o  o  o    
  ##            S   
 ###           ===  
 ###     w   w      
####     w   w  ####`,
    ],
    [
      4,
      3,
      `
          U         
       o     o      
             ###    
    ###     ####  k 
 r  ###  h  ####    
####################`,
    ],
    [
      4,
      4,
      `
        oooo        
                S   
     m         ===  
                    
  h                r
####             ###`,
    ],
    [
      4,
      3,
      `
    BB   UU   BB    
    BB   BB   BB    
                    
   k  ^^    ^^  r   
####################`,
    ],
    [
      5,
      3,
      `
       o     o      
     f    S    f    
         ===        
    ==        ==    
          r         
###### #### ########`,
    ],
    [
      5,
      4,
      `
      o  o  o  o    
                    
   cc cc cc cc cc   
                    
  t               r 
####            ####`,
    ],
    [
      5,
      4,
      `
             S      
    o  o    ===     
   ======           
           o   o    
  s   r   ^^  ^^  t 
####################`,
    ],
    [
      5,
      5,
      `
       o    o     S 
     ==    ==    == 
                    
  v          v      
        ^           
#### ### ###   #####`,
    ],
    [
      5,
      3,
      `
   ooo    ooo       
   BBB    BBB   ### 
   BBB    BBB   ### 
 k    r        h    
####################`,
    ],
    [
      6,
      4,
      `
     S              
    ===   U  oooo   
         ===        
   t    =====   t   
        =====       
####################`,
    ],
    [
      6,
      4,
      `
    o o o o o o     
                    
    cc cc  cc cc    
         ^^         
  r      ##     r   
####    ####    ####`,
    ],
    [
      6,
      5,
      `
 g    f    f    S   
  #   o o  o o ===  
 ##                 
 ##      w  w       
###      w  w   ####`,
    ],
    [
      6,
      4,
      `
       oo   oo      
  ###  BB   BB  ### 
  ###  BB   BB  ### 
                    
 k   ^    r    ^  h 
####################`,
    ],
    [
      6,
      5,
      `
          S         
   o   f ===  f   o 
  ===           === 
      =       =     
    r    t     r    
#####  #######  ####`,
    ],
    [
      1,
      1,
      `
      o   o   o     
                    
     ==   B   ==    
                    
   k      ^     k   
####################`,
    ],
    [
      1,
      1,
      `
          S         
         ===        
     o         o    
    ===       ===   
  s                 
####################`,
    ],
    [
      1,
      2,
      `
     o o     o o    
                    
    ##         ##   
   ###   k    ###   
####### #### #######`,
    ],
    [
      1,
      2,
      `
       BUB          
            o o     
                S   
    o ##   ##  ===  
   ^  ##   ##       
####################`,
    ],
    [
      1,
      2,
      `
     oooo  oooo     
                    
     ====  ====     
                    
   h     k     h    
####################`,
    ],
    [
      1,
      2,
      `
    S         o     
   ===       o o    
       ==           
          ==        
  k           ^     
######  ##  ########`,
    ],
    [
      1,
      3,
      `
        o o o       
                S   
       == == ==     
    ##         ##   
 k  ##  ^^ ^^  ##   
####################`,
    ],
    [
      1,
      3,
      `
         o          
    B   ooo   B     
         o          
      m         ##  
                ##  
#####       ########`,
    ],
    [
      2,
      2,
      `
       S            
      ###     U     
      ###           
   #  ###  #   ooo  
   #  ###  #  k     
####################`,
    ],
    [
      2,
      3,
      `
     o   o   o      
     f       f      
    ==   =   ==     
                    
  k               h 
####   ###   #######`,
    ],
    [
      2,
      3,
      `
           oo       
        ########    
  oo                
 #####      ooo     
             r      
######## ###########`,
    ],
    [
      2,
      2,
      `
   o  B  o  B  o    
                    
      #     #       
   #  #  #  #  #    
   #^^#^^#^^#^^#    
####################`,
    ],
  ];
  /* Übungsräume: jede neue Kraft einmal ohne Gefahr ausprobieren (Zahl = Welt), dazu der Einstieg in 1-1 */
  const UEBUNG = {
    2: `
          ooo       
                    
         ####       
         ####       
         ####       
####################`,
    3: `
                    
     BBB   BBB      
     BBB   BBB  ooo 
     BBB k BBB      
####################`,
    4: `
     o   o  o       
   ###        o     
  ####           o  
 #####              
######         #####`,
  };
  /* Schaustück jeder Welt: ein langer, von Hand gebauter Raum in Level 3 */
  const SCHAU = {
    1: `
    oo      o   o     oo             S  
   o  o     o  oo  o ooo o          === 
     o    ooooo o  o     o    o  o      
    o       o   o    ooo     ======     
   oooo     o  ooo                   k  
  s           k      s     ##           
########################################`,
    2: `
                  o  o  o  o            
  ######    ############################
  ######    ####                    ####
         o             oo   S       o   
        oo   k      ^^     ===   r      
   ##             ==  ==      ==        
########################################`,
    3: `
             o o o          o o     S   
                                   === 
        BBB          BBB                
        BUB    w     BBB    w           
   k    BBB    w  h  BBB    w     f     
##########     w   ######   w    #######`,
    4: `
        o   o   o           oooo     S  
       #############               ==== 
      ##############       m            
     ###############                    
  s  ###############  ^^           h  r 
########################         #######`,
    5: `
    o o o o o o   U   o o o o o o    S  
                 ===                === 
                                        
    cc cc cc cc      cc cc cc cc        
                  r                 k   
####             ####            #######`,
    6: `
                ooooo                S  
       B       =======       BB     === 
      BBB     t       t     BBBB        
     BBBBB   ===========   BUBBUB       
  k BBBBBBB             r BBBBBBBB  h   
########################################`,
  };
  const EINSTIEG = [
    `
                    
                    
     o  o  o  o     
####################`,
    `
          o         
         o o        
                    
        ###      k  
####################`,
    `
                    
         BUB        
                S   
   o o         ===  
####################`,
    `
          oo        
         o  o       
                    
         ##         
#########  #########`,
    `
              S     
      ooo    ===    
     =====          
             k      
####################`,
    `
          o         
    B    o o        
                    
         ^^      k  
####################`,
  ];
  const lesen = (w, s, z, i) => {
    let l = z.split('\n').slice(1);
    const b = Math.max(...l.map(x => x.length), l[l.length - 1].length);
    const lz = l[l.length - 1].length;
    l = l.map(x => x.padEnd(lz).slice(0, lz));
    const m = l[0].slice(0, 3).match(/^ ([dag])/);
    if (m) l[0] = '  ' + l[0].slice(2);
    return {
      i,
      w,
      s,
      fest: l.filter(x => x[x.length - 1] == '#').length > 3,
      kann: m ? m[1] : '',
      z: l,
      b: lz,
      stern: l.some(x => x.includes('S')),
    };
  };
  /* Schwierigkeit je Raum: zur Hälfte eingeschätzt, zur Hälfte mit einem Testspieler gemessen, der stur im Takt springt */
  const SCHWER = [
      1, 1.6, 1.6, 2.1, 1, 1.6, 3.1, 2, 1.5, 3.6, 2.6, 3.6, 2.6, 3.1, 2, 3.6, 3.6, 2, 2.5, 3.6, 3, 2, 3, 3, 3, 2.6, 1.9, 3.6, 3.6, 4, 2.5, 5, 2.4,
      2.9, 4, 2.9, 3.9, 4.5, 3.4, 1, 1, 3.6, 2.6, 1.6, 2, 2.6, 2.6, 3.1, 2.6, 4.1, 2, 2.5, 4.1, 1.5, 3, 4, 2.5, 3.5, 2.5, 3.5, 3.5, 4, 4.5, 4.5, 4.5,
      3.5, 1.5, 4.1, 2.9, 3, 4, 3, 2.5, 4, 2.4, 3.4, 2.5, 2.9, 3.5, 3.9, 3.5, 3.4, 1.6, 1, 2.6, 2, 2, 2.6, 3, 4.1, 3.6, 3, 2.5, 3.6,
    ],
    RAUM = TEILE.map(([w, , z], i) => lesen(w, SCHWER[i], z, i)),
    UEB = {};
  /* gespiegelt nur mit der Kiste als Stufe zu schaffen, die man zerschlagen kann */
  RAUM[8].fest = true;
  for (const w in UEBUNG) UEB[w] = lesen(+w, 1, UEBUNG[w], 200 + +w);
  const EIN = EINSTIEG.map((z, i) => lesen(1, 1, z, 300 + i)),
    SCH = {};
  for (const w in SCHAU) SCH[w] = lesen(+w, 3, SCHAU[w], 400 + +w);
  /* gespiegelt ist ein Raum ein neuer Raum; Fähren fahren dann nach links */
  const spiegel = r => ({ ...r, sp: true, z: r.z.map(x => [...x].reverse().join('')) });

  /* Zufall mit Startwert: gleiche Nummer, gleiches Level */
  function wuerfel(a) {
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Kräfte, die der Held in Welt w schon hat */
  const kraefte = w => ({ doppel: w >= 2, stoss: w >= 3, gleiten: w >= 4, herz: w >= 5 ? 1 : 0, magnet: w >= 6 });

  function neueWelt(o) {
    return {
      K,
      H,
      b: 0,
      regen: 2,
      tiles: [],
      obj: [],
      stationen: [],
      zonen: [],
      sterne: 0,
      start: { x: 6 * K, y: BODEN * K },
      ziel: 0,
      ev: [],
      t: 0,
      ...o,
      welt: o.welt || 1,
      stationen: [],
    };
  }
  /* neu = Streifen, die neu gemalt werden müssen; leer = nur ein Feld im fertigen Bild löschen (Kisten). Wand X und Zettel c stehen nicht im Streifenbild */
  function setz(W, x, y, c) {
    const alt = (W.tiles[y] || [])[x];
    (W.tiles[y] = W.tiles[y] || [])[x] = c;
    if (alt == 'X' || c == 'X' || alt == 'c' || c == 'c') return;
    if (!c && (alt == 'B' || alt == 'U')) {
      (W.leer = W.leer || []).push([x, y]);
      return;
    }
    W.neu = W.neu || new Set();
    W.neu.add(x >> 3);
    if (x % 8 == 0) W.neu.add((x >> 3) - 1);
    if (x % 8 == 7) W.neu.add((x >> 3) + 1);
  }
  const tile = (W, x, y) => (y < 0 ? 0 : x < 0 || x >= W.b ? 1 : y >= H ? 0 : (W.tiles[y] || [])[x] || 0);
  const FEST = c => c === '#' || c === 'B' || c === 'U' || c === 'X' || c === 1;

  function teilBauen(W, r, stern) {
    const x0 = W.b,
      sp = r.sp ? -1 : 1;
    W.b += r.b;
    r.z.forEach((zeile, j) => {
      const y = BODEN - (r.z.length - 1 - j);
      [...zeile].forEach((c, i) => {
        const x = x0 + i;
        if (c == ' ') return;
        if (j == r.z.length - 1) {
          if (c == '#') for (let k = y; k < H; k++) setz(W, x, k, '#');
          else if (c == '=' || c == 'c') setz(W, x, y, c);
          else if (c == 'w') W.obj.push({ a: 'wind', x: x * K, y: y * K, w: K, h: K * 3 });
          return;
        }
        if ('#=^BUc'.includes(c)) setz(W, x, y, c);
        else if (c == 'o') W.obj.push({ a: 'muenze', x: x * K + 24, y: y * K + 24 });
        else if (c == 'S')
          W.obj.push(stern ? { a: 'stern', x: x * K + 24, y: y * K + 20, nr: W.sterne++ } : { a: 'muenze', x: x * K + 24, y: y * K + 24 });
        else if (c == 's') W.obj.push({ a: 'feder', x: x * K + 24, y: (y + 1) * K, t: 0 });
        else if (c == 'm')
          W.obj.push({
            a: 'faehre',
            x0: (sp < 0 ? x - 2 : x) * K,
            y0: y * K + 8,
            x: (sp < 0 ? x - 2 : x) * K,
            y: y * K + 8,
            w: K * 3,
            h: 18,
            dx: 4 * K * sp,
            dy: 0,
            vx: 0,
            vy: 0,
          });
        else if (c == 'v')
          W.obj.push({
            a: 'faehre',
            x0: (sp < 0 ? x - 1.5 : x) * K,
            y0: (y + 1) * K,
            x: (sp < 0 ? x - 1.5 : x) * K,
            y: (y + 1) * K,
            w: K * 2.5,
            h: 18,
            dx: 0,
            dy: -4 * K,
            vx: 0,
            vy: 0,
          });
        else if (c == 'w') W.obj.push({ a: 'wind', x: x * K, y: y * K, w: K, h: K });
        else if ('khftr'.includes(c)) W.obj.push(gegner(c, x * K + 24, (y + 1) * K));
      });
    });
  }
  function gegner(c, x, y) {
    const B = { l: [38, 40], k: [40, 34], h: [40, 36], f: [40, 30], t: [44, 46], r: [44, 34] }[c];
    return {
      a: 'gegner',
      typ: c,
      x,
      y,
      x0: x,
      y0: y,
      w: B[0],
      h: B[1],
      vx: c == 'k' ? -62 : c == 'r' ? -46 : 0,
      vy: 0,
      t: ((x * 7) % 100) / 50,
      ruhe: c == 'h' ? 1 : 0,
      platt: 0,
    };
  }
  function flach(W, n) {
    const x0 = W.b;
    W.b += n;
    for (let x = x0; x < W.b; x++) for (let y = BODEN; y < H; y++) setz(W, x, y, '#');
    return x0;
  }

  /* Rechenstation: flaches Stück, drei Antworten, Tintenwand dahinter */
  const ABST = 164;
  function station(W, art) {
    const x0 = flach(W, 18),
      s = {
        a: art,
        /* fortlaufend, auch wenn der Endloslauf alte Stationen wegwirft */
        nr: (W.stZahl = (W.stZahl ?? -1) + 1),
        x0: x0 * K,
        mx: (x0 + 7) * K,
        wx: (x0 + 14) * K,
        offen: false,
        aktiv: false,
        versuche: 0,
        t: 0,
        fehlt: [],
      };
    s.links = s.x0 + K * 1.2;
    for (let y = 0; y < BODEN; y++) setz(W, x0 + 14, y, 'X');
    W.stationen.push(s);
    W.obj.push({ a: 'fahne', x: s.x0 + 6, y: BODEN * K, s });
    return s;
  }
  const feld = (W, s, i, n) => s.mx + (i - (n - 1) / 2) * (n > 3 ? 148 : ABST);

  /* Räume für ein Level auswählen: nichts aus den letzten zwei Leveln, dann nach Schwierigkeit ordnen,
   nach je drei Räumen ein ruhigerer, der schwerste am Schluss */
  function auswahlRaeume(o, gesamt, k, ausser) {
    const z = wuerfel(o.seed),
      welt = o.welt || 1,
      darf = r => r.kann == '' || (r.kann == 'd' && k.doppel) || (r.kann == 'a' && k.stoss) || (r.kann == 'g' && k.gleiten);
    const soll = o.schwer ?? welt * 0.7,
      alle = RAUM.filter(r => r.w <= welt && darf(r)),
      frisch = alle.filter(r => !ausser.has(r.i)),
      pool =
        frisch.length >= gesamt
          ? frisch
          : [...frisch, ...alle.filter(r => ausser.has(r.i)).sort((a, b) => ausser.get(a.i) - ausser.get(b.i))].slice(
              0,
              Math.max(gesamt, frisch.length),
            );
    /* ab Welt 3 keine zu leichten Räume mehr, und Räume der eigenen Welt zuerst */
    const l = pool
      .map(r => ({
        r,
        p:
          Math.abs(r.s - Math.min(4.6, soll + 0.6)) * 0.8 +
          (welt - r.w) * 0.35 +
          (r.w == welt ? -0.8 : 0) +
          (welt > 2 && r.s < Math.min(3.6, soll) - 1 ? 4 : 0) +
          z() * 1.4,
      }))
      .sort((a, b) => a.p - b.p)
      .slice(0, gesamt)
      .map(x => x.r);
    l.sort((a, b) => a.s - b.s || a.i - b.i);
    const aus = [],
      rest = [...l];
    while (rest.length) {
      const leicht = aus.length % 4 == 3 && rest.length > 2;
      aus.push(leicht ? rest.shift() : rest.length > 3 ? rest.splice(1, 1)[0] : rest.shift());
    }
    return aus.map(r => (z() < 0.5 && !r.fest ? spiegel(r) : r));
  }
  /* alle Räume eines Welt-Levels; hängt nur von Welt und Nummer ab */
  const samen = (w, n, t) => w * 101 + n * 17 + 3 + (t ? 5000 : 0),
    stufe = (w, n, t) => w * 0.62 + n * 0.16 + (t ? 1.3 : 0);
  /* Level 4 hat zwei bis drei Räume weniger, dafür eine Sonderstrecke */
  const raumzahl = n => (n == 4 ? 8 : (4 + (n > 3)) * 2 + 1),
    SONDER = { 1: { 2: 'flug' }, 2: { 2: 'floss' }, 3: { 2: 'flug' }, 4: { 2: 'floss' }, 5: { 2: 'floss' }, 6: { 0: 'flug', 3: 'floss' } },
    /* Räume vor jeder Station: nicht immer zwei */
    TAKTE = [
      [2, 2, 2, 2],
      [1, 3, 2, 2],
      [3, 1, 2, 2],
      [2, 1, 3, 2],
      [1, 2, 3, 2],
      [2, 3, 1, 2],
    ];
  /* der Reihe nach von Level 1 an, damit kein Raum aus den letzten zwei Leveln wiederkommt */
  function plan(w, n, o, k) {
    const folgen = [];
    for (let m = 1; m <= n; m++) {
      const ausser = new Map();
      folgen.slice(-2).forEach((f, a) => f.forEach(r => ausser.set(r.i, a)));
      folgen.push(auswahlRaeume({ ...o, seed: samen(w, m, o.tinte), schwer: stufe(w, m, o.tinte) }, raumzahl(m), k, ausser));
    }
    return folgen[n - 1];
  }
  const THEMA = {
    1: ['', '', 'muenz', '', 'welle'],
    2: ['', 'dunkel', 'mond', '', 'welle'],
    3: ['', 'mond', 'muenz', '', 'welle'],
    4: ['', 'welle', 'dunkel', '', 'mond'],
    5: ['', 'dunkel', 'mond', '', 'welle'],
    6: ['', 'mond', 'dunkel', '', 'welle'],
  };
  function level(o) {
    const W = neueWelt(o),
      z = wuerfel(o.seed),
      k = o.kraft || kraefte(W.welt);
    W.thema = o.thema || '';
    const n = o.stationen ?? 4,
      sonder = (o.nr == 4 && SONDER[W.welt]) || (o.tag && { 1: o.seed % 2 ? 'flug' : 'floss' }) || {},
      teile =
        o.nr == 4
          ? [2, 1, 1, 2, 1]
          : o.nr && n == 4 && !(o.nr == 1 && W.welt == 1)
            ? TAKTE[Math.floor(z() * TAKTE.length)]
            : Array(n).fill(o.teile ?? 2),
      gesamt = teile.reduce((a, b) => a + b, 0) + (o.schluss ?? 1);
    W.arten = o.arten || ['block', 'tuer', 'strahl', 'kanone', 'jagd', 'tresor', 'pumpe'];
    W.artNr = o.arten ? 0 : Math.floor(z() * W.arten.length);
    flach(W, 12);
    if (o.endlos) {
      W.z = z;
      W.stnr = 0;
      W.letzte = [];
      heldNeu(W, k);
      nachladen(W);
      if (W.thema == 'welle') W.welle = { x: -700, t: -4 };
      return W;
    }
    let folge = o.nr == 1 && W.welt == 1 && !o.tinte ? [...EIN] : o.nr ? plan(W.welt, o.nr, o, k) : auswahlRaeume(o, gesamt, k, new Map());
    if (o.nr == 1 && UEB[W.welt] && !o.tinte) folge = [UEB[W.welt], ...folge.slice(0, -1)];
    if (o.nr == 3 && SCH[W.welt] && !o.tinte) folge[2] = SCH[W.welt];
    while (folge.length < gesamt) folge.push(RAUM[[39, 1, 43][folge.length % 3]]);
    const sp = folge.map((r, i) => (r.stern ? i : -1)).filter(i => i >= 0),
      st = new Set();
    for (const zi of [0.15, 0.5, 0.85]) {
      const c = sp.filter(i => !st.has(i)).sort((a, b) => Math.abs(a / gesamt - zi) - Math.abs(b / gesamt - zi))[0];
      if (c !== undefined) st.add(c);
    }
    let j = 0;
    const lang = teile.map((t, i) => (t > 1 ? i : -1)).filter(i => i >= 0),
      geheim = o.nr || o.tag ? lang[Math.floor(z() * lang.length)] : -1;
    for (let s = 0; s < n; s++) {
      for (let i = 0; i < teile[s]; i++) {
        teilBauen(W, folge[j], st.has(j));
        j++;
        if (i == teile[s] - 1) continue;
        const da = s == geheim && !i,
          x = flach(W, da ? 4 : 2);
        if (!da) continue;
        /* ab Welt 3 liegt das Mauseloch oben auf einem Brett, nur eine Münze verrät es */
        const oben = W.welt > 2 ? 5 : 0;
        if (oben) {
          for (let q = 0; q < 4; q++) setz(W, x + q, BODEN - oben, '=');
          W.obj.push({ a: 'muenze', x: (x + 2) * K, y: (BODEN - 3) * K });
        }
        W.obj.push({ a: 'loch', x: (x + 2) * K, y: (BODEN - oben) * K, rein: true });
      }
      flach(W, 1);
      station(W, W.arten[W.artNr++ % W.arten.length]);
      if (sonder[s] == 'flug') flugstrecke(W, z);
      if (sonder[s] == 'floss') flossfahrt(W, z);
      /* in den übrigen Leveln zweimal Rechnen ohne Anhalten */
      if ([2, 3, 5].includes(o.nr) && (s == 0 || s == 2)) {
        const c = Math.min(5, W.welt);
        zahlenlauf(W, (2 * c - 1 - s / 2 - { 2: 0, 3: 2, 5: 1 }[o.nr]) % c);
      }
    }
    for (; j < gesamt; j++) teilBauen(W, folge[j], st.has(j));
    const x = flach(W, 14);
    W.ziel = (x + 6) * K;
    W.folge = folge.map(r => r.i);
    for (; W.sterne < 3; W.sterne++) W.obj.push({ a: 'stern', x: (x + 1 + W.sterne) * K, y: (BODEN - 3) * K, nr: W.sterne });
    if (W.thema == 'muenz') {
      W.obj = W.obj.filter(q => q.a != 'gegner' || q.typ == 'f');
      for (let q = 15; q < W.b - 14; q += 2)
        if (tile(W, q, BODEN) == '#' && !tile(W, q, BODEN - 1) && !W.stationen.some(t => q * K > t.x0 - 40 && q * K < t.x0 + 18 * K))
          W.obj.push({ a: 'muenze', x: q * K + 24, y: (BODEN - 1) * K + 20 });
    }
    if (W.thema == 'welle') W.welle = { x: -600, t: -2.5 };
    if (o.nr || o.tag) {
      gegnerWelt(W);
      fallen(W, z);
    }
    if (geheim >= 0) kammer(W, (W.welt + (o.nr || 0)) % 3);
    heldNeu(W, k);
    return W;
  }
  /* Raketenritt: Fibo sitzt auf dem Stift, Sprung halten heißt steigen. Unten ist Boden, abstürzen kann man nicht */
  /* Oben oder unten? Jedes Zahlentor hat zwei Öffnungen, dazwischen ein Radiergummi */
  const TOR = [
    [160, 345],
    [395, 592],
  ];
  function flugstrecke(W, z) {
    flach(W, 4);
    const x0 = flach(W, 88),
      weit = 262 - W.welt * 9;
    W.zonen.push({ a: 'flug', x0: x0 * K, x1: (x0 + 83) * K });
    let m = 330,
      ort = x0 + 3.3;
    for (let i = 0; i < 9; i++) {
      const tor = i % 3 == 2;
      ort += tor ? 13.5 : 6.2;
      const x = ort * K,
        alt = i % 3 ? m : 330;
      if (tor) {
        W.obj.push({ a: 'tor', x, i, zu: false, wahl: -1 });
        for (const q of [-7.5, -5, -2.5]) W.obj.push({ a: 'muenze', x: x + q * K, y: 370 });
        continue;
      }
      m = Math.max(170, Math.min(450, m + (z() < 0.5 ? -1 : 1) * (50 + z() * 100)));
      if (Math.abs(m - alt) < 40) m = alt > 310 ? alt - 110 : alt + 110;
      W.obj.push({ a: 'pfeiler', x, m, l: weit, i });
      for (let q = -1; q < 2; q++) W.obj.push({ a: 'muenze', x: x + q * 40, y: m });
      if (i % 3) for (let q = 1; q < 3; q++) W.obj.push({ a: 'muenze', x: x - 3.1 * K + (q - 1.5) * 44, y: (m + alt) / 2 });
      if (W.welt > 2 && i % 3 == 0 && i) W.obj.push(gegner('f', x + 3.1 * K, m < 310 ? 500 : 150));
    }
  }
  /* Rechnen im Lauf: drei Zahlen, die richtige anspringen. Ohne Wand und ohne Uhr.
     Jede Welt bringt eine neue Spielart dazu: frei, Linealstufen, schwebend, Federn, über Lücken */
  function zahlenlauf(W, art) {
    flach(W, 5);
    const x = flach(W, 21),
      g = { a: 'zahlen', land: true, art, x: (x + 5) * K, zu: false, wahl: -1 };
    W.zonen.push({ a: 'rechnen', x0: (x + 1) * K, x1: (x + 20) * K });
    W.obj.push(g);
    for (let k = 0; k < 3; k++) {
      const q = x + 6.2 + k * 3.2,
        l = Math.floor(q);
      let hoch = 4.1;
      if (art == 1) {
        /* drei Linealstufen, jede etwas höher */
        const st = 2 + k;
        for (let i = -1; i < 1; i++) setz(W, l + i, BODEN - st, '=');
        hoch = st + 2.7;
      }
      if (art == 3) {
        W.obj.push({ a: 'feder', x: q * K, y: BODEN * K, t: 0 });
        hoch = 7.2;
      }
      if (art == 4 && k < 2) for (let y = BODEN; y < H; y++) for (let i = 1; i < 3; i++) setz(W, l + i, y, 0);
      W.obj.push({ a: 'zahl', x: q * K, y: (BODEN - hoch) * K, y0: (BODEN - hoch) * K, g, k });
      if (art != 3 && art != 4 && k < 2) W.obj.push({ a: 'muenze', x: (q + 1.6) * K, y: (BODEN - 1) * K + 10 });
    }
  }
  /* Floßfahrt über die Tinte: Das Floß fährt von allein, über die Klötze muss Fibo springen */
  function flossfahrt(W, z) {
    flach(W, 5);
    const x0 = W.b,
      n = 68;
    W.b += n;
    const f = { a: 'faehre', floss: true, x0: x0 * K, y0: BODEN * K, x: x0 * K + 6, y: BODEN * K, w: K * 4, h: 22, vx: 0, vy: 0 };
    f.von = f.x;
    f.bis = (x0 + n) * K - f.w - 4;
    W.obj.push(f);
    W.zonen.push({ a: 'floss', x0: x0 * K, x1: (x0 + n) * K, f });
    const art = Math.floor(z() * 4);
    let x = x0 + 1.8;
    for (let i = 0; i < 7; i++) {
      if (i == 2 || i == 5) {
        /* drei Zahlen über dem Wasser: die richtige fangen */
        const g = { a: 'zahlen', x: (x + 8) * K, i, zu: false, wahl: -1 };
        W.obj.push(g);
        for (let k = 0; k < 3; k++) W.obj.push({ a: 'zahl', x: (x + 11 + k * 3.5) * K, y: (BODEN - 4.1) * K, g, k });
        x += 19;
        continue;
      }
      x += 6.2;
      const q = Math.floor(x),
        a = (art + i * (W.welt % 2 ? 1 : 3)) % 4;
      if (a == 0) setz(W, q, BODEN - 1, '#');
      if (a == 1) {
        setz(W, q, BODEN - 1, '#');
        setz(W, q, BODEN - 2, W.welt > 3 ? '^' : '#');
      }
      if (a == 2) W.obj.push(gegner('h', q * K, BODEN * K + 74));
      if (a == 3) {
        for (let k = 0; k < 3; k++) setz(W, q - 1 + k, BODEN - 4, '=');
        W.obj.push(gegner('f', q * K, (BODEN - 1) * K));
      }
      for (let k = -1; k < 2; k++) W.obj.push({ a: 'muenze', x: (q + 0.5 + k) * K, y: (BODEN - (a == 3 ? 5 : 4) - (k ? 0 : 0.5)) * K });
    }
    flach(W, 5);
  }
  /* Jede Welt hat ihre eigene Gefahr. Sie steht nur auf freier, ebener Strecke, nie an Station, Mauseloch oder Sonderstrecke */
  const FALLE = [0, 0, 'kristall', 'boe', 'schnee', 'geysir', 'stempel'];
  function fallen(W, z, von = 18, bis = W.b - 18, soll = 3) {
    const typ = FALLE[W.welt],
      hoch = typ == 'kristall' || typ == 'stempel' ? 0 : BODEN - 6;
    if (!typ) return;
    const eben = (x, r) => {
      for (let i = -r; i <= r; i++) {
        if (tile(W, x + i, BODEN) != '#') return false;
        for (let y = Math.abs(i) < 2 ? hoch : BODEN - 4; y < BODEN; y++) if (tile(W, x + i, y)) return false;
      }
      return (
        !W.stationen.some(s => x * K > s.x0 - 4 * K && x * K < s.wx + 5 * K) &&
        !W.zonen.some(s => x * K > s.x0 - 4 * K && x * K < s.x1 + 5 * K) &&
        !W.obj.some(o => ['feder', 'loch', 'faehre', 'wind'].includes(o.a) && Math.abs(o.x - x * K) < (o.a == 'loch' ? 6 : 4) * K)
      );
    };
    const da = [];
    /* erst großzügig freie Stellen, dann engere, bis es für diese Welt genug sind */
    for (const [r, weit] of [
      [3, 13],
      [2, 11],
      [1, 9],
    ])
      for (let x = von; x < bis && (r == 3 || da.length < soll); x++) {
        if (da.length > 4 || da.some(q => Math.abs(q - x) < weit + (r == 3 ? z() * 9 : 0)) || !eben(x, r)) continue;
        da.push(x);
        const oben = typ == 'kristall' ? 235 : typ == 'stempel' ? 330 : BODEN * K;
        W.obj.push({ a: 'falle', typ, x: x * K + 24, y: oben, y0: oben, t: z() * 2, phase: '', vy: 0, ri: z() < 0.8 ? -1 : 1 });
      }
  }
  const trifft = h => !(h.flug || h.tot > 0 || h.verdeckt > 0 || h.geheim);
  function falle(W, o, dt) {
    const h = W.h,
      d = Math.abs(h.x - o.x),
      bod = BODEN * K;
    o.t += dt;
    if (o.typ == 'kristall') {
      if (!o.phase) {
        /* fällt dorthin, wo der Held gleich ist: Wer kurz stehen bleibt, ist sicher */
        if (Math.abs(h.x + h.vx * 0.95 - o.x) < 40 && trifft(h)) {
          o.phase = 'warn';
          o.t = 0;
          ev(W, 'knirsch', { x: o.x, y: o.y });
        }
      } else if (o.phase == 'warn') {
        if (o.t > 0.45) {
          o.phase = 'fall';
          o.vy = 0;
        }
      } else if (o.phase == 'fall') {
        o.vy += 2600 * dt;
        o.y += o.vy * dt;
        if (d < 34 && o.y > h.y - h.h && o.y - 60 < h.y && trifft(h)) autsch(W, o.x);
        if (o.y >= bod) {
          o.phase = 'weg';
          o.t = 0;
          ev(W, 'klirr', { x: o.x, y: bod - 10 });
        }
      } else if (o.t > 2.6) {
        o.phase = '';
        o.y = o.y0;
      }
    } else if (o.typ == 'boe') {
      o.an = o.t % 3.4 < 1.4;
      if (
        o.an &&
        d < 4.5 * K &&
        h.y > bod - 6 * K &&
        trifft(h) &&
        h.stoss <= 0 &&
        !FEST(tile(W, Math.floor((h.x + o.ri * 20) / K), Math.floor((h.y - 10) / K)))
      )
        h.x += o.ri * 185 * dt;
    } else if (o.typ == 'schnee') {
      if (d < 620 && d > 110 && o.t > 2.7 && trifft(h)) {
        o.t = 0;
        W.drops.push({ x: o.x, y: bod - 50, vx: Math.sign(h.x - o.x) * 215, vy: -300, g: 900, ball: 1 });
        ev(W, 'schuss', { x: o.x, y: bod - 50 });
      }
    } else if (o.typ == 'geysir') {
      if (d < 560 && o.t > 2.9) {
        o.t = 0;
        (W.geysire = W.geysire || []).push({ x: o.x, t: 0 });
      }
    } else if (o.typ == 'stempel') {
      const p = o.t % 3;
      o.warn = p > 1.2 && p < 1.7;
      const zu = p < 1.7 ? 0 : p < 1.82 ? (p - 1.7) / 0.12 : p < 2.25 ? 1 : 1 - (p - 2.25) / 0.75;
      if (zu == 1 && !o.unten && d < 700) ev(W, 'bums', { x: o.x, y: bod });
      o.unten = zu == 1;
      o.y = o.y0 + (bod - o.y0) * zu;
      if (d < 48 && p > 1.7 && p < 2.25 && o.y > h.y - h.h + 6 && trifft(h)) autsch(W, o.x);
    }
  }
  function geysire(W, dt) {
    const h = W.h,
      bod = BODEN * K;
    if (!W.geysire) return;
    for (const g of W.geysire) {
      const v = g.t;
      g.t += dt;
      if (v < 0.9 && g.t >= 0.9) ev(W, 'bums', { x: g.x, y: bod });
      if (g.t > 0.9 && g.t < 1.5 && Math.abs(h.x - g.x) < 30 && h.y > bod - 230 && trifft(h)) autsch(W, g.x);
    }
    W.geysire = W.geysire.filter(g => g.t < 1.7);
  }
  /* Raketenritt: rollt von allein, steigt mit Sprung. ◀ ▶ bremsen und beschleunigen */
  function ritt(W, ein, dt) {
    const h = W.h,
      q = W.zonen.find(q => q.a == 'flug' && h.x > q.x0 && h.x < q.x1);
    if (!q) {
      if (h.ritt) {
        h.ritt = null;
        h.sprung = 0;
        h.coy = 0;
        h.steig = false;
        ev(W, 'ab', { x: h.x, y: h.y });
      }
      return false;
    }
    if (!h.ritt) {
      h.ritt = q;
      h.stoss = 0;
      h.cp = { x: q.x0 - 60, y: BODEN * K };
      ev(W, 'ritt', { x: h.x, y: h.y });
    }
    /* vor einem Zahlentor wird es langsamer: Zeit zum Rechnen */
    const denkt = W.obj.some(o => o.a == 'tor' && o.frage && !o.zu),
      tinte = h.bremse > 0;
    if (tinte) h.bremse -= dt;
    const v = (218 + W.welt * 6) * (denkt || tinte ? (W.ruhig ? 0.45 : 0.62) : W.ruhig ? 0.85 : 1) + (ein.r ? 70 : 0) - (ein.l ? 80 : 0);
    h.vx += (v - h.vx) * Math.min(1, dt * 5);
    h.vy = Math.max(-340, Math.min(360, h.vy + (ein.j ? -1500 : 1050) * dt));
    h.x += h.vx * dt;
    h.y += h.vy * dt;
    if (h.y < 74 || h.y > BODEN * K - 14) {
      h.y = Math.max(74, Math.min(BODEN * K - 14, h.y));
      h.vy = 0;
    }
    h.boden = false;
    h.gleitet = false;
    h.stand = null;
    h.blick = 1;
    h.sicher = { ...h.cp };
    return true;
  }
  /* Floß: fährt nur mit Fibo, wartet am Ende und kommt zurück, wenn er wieder vorn steht */
  function flossSchritt(W, o, dt) {
    const h = W.h,
      auf = h.stand === o || (h.floss === o && !h.boden);
    let mx = 0;
    /* Solange eine Zahl zu fangen ist, treibt das Floß langsamer */
    const denkt = W.obj.some(q => q.a == 'zahlen' && !q.land && q.frage && !q.zu);
    if (auf) mx = Math.min((128 + W.welt * 6) * (denkt ? (W.ruhig ? 0.45 : 0.62) : 1) * dt, Math.max(0, o.bis - o.x));
    else if (h.boden && h.x < o.x0) mx = -Math.min(260 * dt, o.x - o.von);
    o.x += mx;
    if (auf) h.x += mx;
    if (h.x > o.x0 && h.x < o.x0 + 6 * K && !o.cp) {
      o.cp = true;
      ev(W, 'floss', {});
      h.cp = { x: o.x0 - 2 * K, y: BODEN * K };
    }
  }

  /* Geheimraum: liegt hinter dem Ziel, erreichbar nur durchs Mauseloch. Eine Tresoraufgabe öffnet die Schatzkammer */
  /* Eigene Gegner der späten Welten: Rutscher im Eis, Springer aus der Lava, Radierer in der Burg.
     Die Tintenwelt mischt sie überall hinein */
  function gegnerWelt(W, ab = 0) {
    const w = W.tinte ? 7 : W.welt;
    let n = 0;
    for (const o of W.obj) {
      if (o.a != 'gegner' || o.neu || o.x < ab) continue;
      o.neu = true;
      if ((o.typ != 'k' && o.typ != 'r') || W.zonen.some(q => o.x > q.x0 && o.x < q.x1)) continue;
      n++;
      if ((w == 4 || (w == 7 && n % 3 == 0)) && n % 2 == (w == 7 ? n % 2 : 1)) Object.assign(o, { typ: 's', vx: -74, h: 36, w: 42 });
      else if ((w == 6 || (w == 7 && n % 3 == 1)) && n % 2 == (w == 7 ? n % 2 : 1)) Object.assign(o, { typ: 'g', vx: -50, h: 38, w: 46 });
    }
    if (w != 5 && w != 7) return;
    /* in jede zweite Lücke ein Springer, dort wo über ihm kein Brett liegt */
    let l = [],
      nr = 0;
    for (let x = Math.max(14, Math.floor(ab / K)); x < W.b - 12; x++) {
      const zu = tile(W, x, BODEN) || W.zonen.some(q => x * K > q.x0 - 60 && x * K < q.x1 + 60);
      if (!zu) {
        l.push(x);
        continue;
      }
      if (l.length > 1 && nr++ % (w == 7 ? 3 : 2) == 0) {
        const frei = l.filter(
          q =>
            [1, 2, 3, 4, 5, 6].every(y => !tile(W, q, BODEN - y)) &&
            !W.obj.some(o => (o.a == 'faehre' || o.a == 'stern') && Math.abs(o.x - q * K) < 4 * K),
        );
        if (frei.length) W.obj.push({ ...gegner('l', (frei[Math.floor(frei.length / 2)] + 0.5) * K, (BODEN + 1.6) * K), neu: true });
      }
      l = [];
    }
  }
  function kammer(W, art) {
    W.ende = W.b;
    W.b += 30;
    W.gx = W.b;
    const x = flach(W, 4);
    W.gstart = (x + 2) * K;
    W.obj.push({ a: 'loch', x: W.gstart, y: BODEN * K });
    const s = station(W, 'tresor');
    s.geheim = true;
    W.obj.pop();
    const y = flach(W, 11);
    const mz = (i, k) => W.obj.push({ a: 'muenze', x: (y + i) * K + 24, y: (BODEN - k) * K + 24 });
    if (art == 0) for (let i = 0; i < 8; i++) for (let k = 1; k < 5; k++) mz(i, k);
    if (art == 1) {
      /* Klecksnest: von Kopf zu Kopf hüpfen */
      for (let i = 0; i < 5; i++) {
        W.obj.push(gegner('k', (y + 1 + i * 1.5) * K, BODEN * K));
        for (let k = 4; k < 6; k++) mz(1 + i * 1.5, k);
      }
      for (let i = 0; i < 6; i++) mz(1 + i, 1);
    }
    if (art == 2)
      /* Kletterschatz: oben liegt das Beste */
      for (let e = 0; e < 3; e++) {
        for (let i = 0; i < 3; i++) {
          setz(W, y + [1, 5, 1][e] + i, BODEN - 3 * (e + 1), '=');
          if (e == 2 && i == 1)
            W.obj.push({ a: 'gabe', g: ['schild', 'magnet', 'turbo'][W.welt % 3], x: (y + 2) * K + 24, y: (BODEN - 11) * K, vy: 0, t: 0 });
          for (let k = 1; k < 3 + e; k++) mz([1, 5, 1][e] + i, 3 * (e + 1) + k);
        }
      }
    W.obj.push({ a: 'loch', x: (y + 9) * K, y: BODEN * K });
  }
  function loecher(W, ein) {
    const h = W.h;
    W.amLoch = h.boden && !h.flug && !(h.verdeckt > 0) ? W.obj.find(o => o.a == 'loch' && Math.abs(h.x - o.x) < 34 && Math.abs(h.y - o.y) < 6) : null;
    if (!W.amLoch || !ein.od) return;
    const o = W.amLoch;
    ein.od = 0;
    h.vx = 0;
    h.verdeckt = 0.4;
    ev(W, 'plopp', { x: h.x, y: h.y - 24 });
    h.nachher = () => {
      if (o.rein) {
        /* Wer eine offene Aufgabe hinter sich lässt, bekommt sie beim Zurückkommen neu */
        for (const s of W.stationen)
          if (!s.offen) {
            s.aktiv = s.bereit = false;
            s.antw = null;
          }
        W.zurueck = { x: o.x, y: o.y };
        h.geheim = true;
        h.x = W.gstart;
      } else {
        const s = W.stationen[W.stationen.length - 1];
        h.geheim = false;
        h.x = W.zurueck.x;
        if (!s.offen) {
          s.aktiv = s.bereit = false;
          s.antw = null;
        }
        if (W.welle) W.welle = { ...W.welle, x: h.x - 520, t: -1.5 };
        h.unv = 1;
      }
      h.y = o.rein ? BODEN * K : W.zurueck.y;
      h.sicher = { x: h.x, y: h.y };
      ev(W, 'geheim', { rein: !!o.rein, x: h.x, y: h.y - 24 });
    };
  }
  const grenzen = W => (W.h.geheim ? [W.gx * K, W.b * K] : [0, (W.ende || W.b) * K]);

  /* Endloslauf: vor dem Helden immer neue Räume anhängen, hinten aufräumen */
  function nachladen(W) {
    while (W.b * K - W.h.x < 60 * K) {
      const von = W.b,
        soll = Math.min(5, 1 + W.stnr * 0.28),
        k = W.kraft,
        p = RAUM.filter(r => r.kann == '' || (r.kann == 'd' && k.doppel) || (r.kann == 'a' && k.stoss) || (r.kann == 'g' && k.gleiten));
      for (let i = 0; i < 2; i++) {
        const r = p
          .filter(r => !W.letzte.includes(r.i))
          .map(r => ({ r, p: Math.abs(r.s - soll) + W.z() * 1.2 }))
          .sort((a, b) => a.p - b.p)[0].r;
        W.letzte.push(r.i);
        if (W.letzte.length > 16) W.letzte.shift();
        teilBauen(W, W.z() < 0.5 && !r.fest ? spiegel(r) : r, false);
        flach(W, 2);
      }
      station(W, W.arten[W.artNr++ % W.arten.length]);
      W.stnr++;
      /* unterwegs alles, was es in den Welten gibt: Ritt, Floß, Gefahren und ab Station 5 die Tintenwelle */
      if (W.stnr % 4 == 2) (W.stnr % 8 == 2 ? flugstrecke : flossfahrt)(W, W.z);
      gegnerWelt(W, von * K);
      fallen(W, W.z, von + 4, W.b - 20, 1);
      if (W.stnr == 6 && !W.welle) {
        W.welle = { x: W.h.x - 900, t: -8 };
        ev(W, 'wellekommt', {});
      }
    }
    const alt = W.h.x - 1600;
    W.obj = W.obj.filter(o => o.x > alt || (o.a == 'faehre' && o.x0 > alt - 400));
    W.stationen = W.stationen.filter(s => s.wx > alt);
    W.zonen = W.zonen.filter(q => q.x1 > alt);
  }

  function arena(o) {
    const W = neueWelt(o);
    flach(W, 22);
    for (let y = 0; y < BODEN; y++) {
      setz(W, 0, y, 'X');
      setz(W, 21, y, 'X');
    }
    /* Bretter nur am Rand und hoch oben: Über den Antworten und dem müden Endgegner bleibt frei */
    for (const [x, y] of [
      [1, 3],
      [2, 3],
      [19, 3],
      [20, 3],
      ...({
        2: [
          [10, 6],
          [11, 6],
        ],
        3: [
          [13, 6],
          [14, 6],
        ],
        6: [
          [3, 6],
          [14, 6],
        ],
      }[o.welt] || []),
    ])
      setz(W, x, BODEN - y, '=');
    W.boss = {
      a: 'boss',
      typ: W.welt,
      x: 16 * K,
      y: BODEN * K,
      w: 110,
      h: 110,
      vx: 0,
      vy: 0,
      hp: o.hp || 3 + (W.welt > 2) + (W.welt > 5),
      max: o.hp || 3 + (W.welt > 2) + (W.welt > 5),
      phase: 'intro',
      t: 0,
      n: 0,
      blick: -1,
    };
    W.stationen = [
      { a: 'block', nr: 0, x0: K, mx: 11 * K, wx: 1e9, offen: false, aktiv: false, versuche: 0, t: 0, fehlt: [], boss: true, links: 3 * K },
    ];
    W.start = { x: 4 * K, y: BODEN * K };
    heldNeu(W, o.kraft || kraefte(W.welt));
    return W;
  }

  function heldNeu(W, k) {
    W.kraft = k;
    W.h = {
      x: W.start.x,
      y: W.start.y,
      vx: 0,
      vy: 0,
      w: 28,
      h: 44,
      boden: true,
      coy: 0,
      puf: 0,
      sprung: 0,
      blick: 1,
      herz: 3 + (k.herz || 0),
      max: 3 + (k.herz || 0),
      unv: 0,
      stoss: 0,
      stossCd: 0,
      schild: 0,
      magnet: 0,
      turbo: 0,
      stumm: 0,
      sicher: { x: W.start.x, y: W.start.y },
      cp: { x: W.start.x, y: W.start.y },
      tode: 0,
      blase: 0,
      gleitet: false,
      muenzen: 0,
      sterne: [],
      besiegt: 0,
      stand: null,
      druck: 0,
    };
    W.drops = [];
    W.kamStation = null;
  }

  const G = 2350,
    VJ = -880,
    VMAX = 300,
    ACC = 2600;
  const stoert = (a, b) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 && a.y > b.y - b.h && a.y - a.h < b.y;
  function ev(W, n, d) {
    W.ev.push({ n, ...d });
  }

  /* ein Zeitschritt. ein = {l,r,j,jd (gerade gedrückt),ad (Stoß gerade gedrückt),od (Öffnen gerade gedrückt)} */
  function schritt(W, ein, dt) {
    const h = W.h;
    W.t += dt;
    for (const s of W.stationen) if (s.sperre > 0) s.sperre -= dt;
    if (h.tot > 0) {
      h.tot -= dt;
      if (h.tot <= 0) wieder(W);
      return;
    }
    if (h.flug) {
      const f = h.flug;
      f.t += dt / f.d;
      const p = Math.min(1, f.t);
      h.x = f.x0 + (f.x1 - f.x0) * p;
      h.y = f.y0 + (f.y1 - f.y0) * p - Math.sin(p * Math.PI) * f.h;
      h.vx = (f.x1 - f.x0) / f.d;
      h.vy = p < 0.5 ? -300 : 300;
      if (p >= 1) {
        h.flug = null;
        h.vy = 0;
        ev(W, 'landung', { x: h.x, y: h.y, stark: 1 });
        if (f.fertig) f.fertig();
      }
      umgebung(W, dt);
      return;
    }
    if (h.verdeckt > 0) {
      h.verdeckt -= dt;
      if (h.verdeckt <= 0 && h.nachher) {
        const n = h.nachher;
        h.nachher = null;
        n();
      }
      umgebung(W, dt);
      return;
    }
    if (h.stumm > 0) {
      h.stumm -= dt;
      ein = {};
    }
    if (ritt(W, ein, dt)) {
      if (h.unv > 0) h.unv -= dt;
      if (h.magnet > 0) h.magnet -= dt;
      umgebung(W, dt);
      return;
    }
    const eis = W.welt == 4 && h.boden,
      turbo = h.turbo > 0 ? 1.35 : 1;
    /* laufen */
    const ri = (ein.r ? 1 : 0) - (ein.l ? 1 : 0);
    if (ri) h.blick = ri;
    if (h.stoss <= 0) {
      const z = ri * VMAX * turbo,
        a = ACC * (h.boden ? (eis ? 0.32 : 1) : 0.78) * (ri && Math.sign(ri) != Math.sign(h.vx) ? 1.5 : 1);
      if (h.vx < z) h.vx = Math.min(z, h.vx + a * dt);
      else if (h.vx > z) h.vx = Math.max(z, h.vx - a * dt);
    }
    /* springen: Nachsicht nach der Kante (coy) und Vorausdrücken (puf) */
    if (ein.jd) h.puf = 0.13;
    else h.puf -= dt;
    h.coy = h.boden ? 0.1 : h.coy - dt;
    if (h.boden) h.sprung = h.kette = 0;
    if (h.puf > 0) {
      if (h.coy > 0) {
        h.vy = VJ;
        h.puf = 0;
        h.coy = 0;
        h.boden = false;
        h.sprung = 1;
        h.steig = true;
        h.stand = null;
        ev(W, 'sprung', { x: h.x, y: h.y });
      } else if (W.kraft.doppel && h.sprung < 2) {
        h.vy = VJ * 0.92;
        h.puf = 0;
        h.sprung = 2;
        h.steig = true;
        ev(W, 'doppel', { x: h.x, y: h.y });
      }
    }
    if (h.steig && !ein.j && h.vy < -300) {
      h.vy = -300;
      h.steig = false;
    }
    if (h.vy >= 0) h.steig = false;
    /* Kapenstoß */
    h.stossCd -= dt;
    if (ein.ad && W.kraft.stoss && h.stossCd <= 0) {
      h.stoss = 0.2;
      h.stossCd = 0.65;
      h.vy = 0;
      ev(W, 'stoss', { x: h.x, y: h.y });
    }
    if (h.stoss > 0) {
      h.stoss -= dt;
      h.vx = h.blick * 760;
      h.vy = 0;
      if (h.stoss <= 0) h.vx = h.blick * VMAX;
    } else h.vy += G * (W.thema == 'mond' ? 0.56 : 1) * (h.vy > 0 ? 1.12 : 1) * dt;
    h.gleitet = W.kraft.gleiten && ein.j && h.vy > 90 && !h.boden;
    if (h.gleitet) h.vy = Math.min(h.vy, 95);
    h.vy = Math.min(h.vy, W.sanft || 820);
    for (const o of W.obj)
      if (o.a == 'wind' && h.x > o.x - 6 && h.x < o.x + o.w + 6 && h.y > o.y - 30 && h.y - h.h < o.y + o.h) {
        h.vy = Math.max(h.vy - 5200 * dt, -430);
        h.sprung = Math.min(h.sprung, 1);
      }
    /* Fähren bewegen, Held mitnehmen */
    for (const o of W.obj)
      if (o.floss) flossSchritt(W, o, dt);
      else if (o.a == 'faehre') {
        const p = (1 - Math.cos(W.t * 1.15)) / 2,
          nx = o.x0 + o.dx * p,
          ny = o.y0 + o.dy * p,
          mx = nx - o.x,
          my = ny - o.y;
        if (h.stand === o) {
          h.x += mx;
          h.y += my;
        }
        o.x = nx;
        o.y = ny;
      }
    const vorher = h.boden,
      vyv = h.vy;
    bewege(W, h, dt);
    if (h.boden && !vorher && vyv > 250) ev(W, 'landung', { x: h.x, y: h.y, stark: vyv > 650 });
    if (
      h.boden &&
      !h.stand &&
      FEST(tile(W, Math.floor((h.x - 20) / K), Math.floor((h.y + 4) / K))) &&
      FEST(tile(W, Math.floor((h.x + 20) / K), Math.floor((h.y + 4) / K)))
    )
      h.sicher = { x: h.x, y: h.y };
    if (h.unv > 0) h.unv -= dt;
    if (h.magnet > 0) h.magnet -= dt;
    if (h.turbo > 0) h.turbo -= dt;
    if (h.schildPause > 0) h.schildPause -= dt;
    stacheln(W);
    if (h.y > H * K + 80) sturz(W);
    umgebung(W, dt);
    loecher(W, ein);
    stationen(W, ein, dt);
    if (W.boss) boss(W, dt);
    if (W.endlos) nachladen(W);
    if (W.welle) welle(W, dt);
    if (W.thema == 'muenz' && W.t > W.regen && !W.stationen.some(s => s.aktiv)) {
      W.regen = W.t + 0.5;
      W.obj.push({ a: 'gabe', g: 'muenze', x: h.x + ((((W.t * 977) | 0) % 9) - 3) * 70, y: h.y - 420, vy: 60, t: 0 });
    }
    if (W.ziel && h.x > W.ziel && !W.fertig && !h.geheim) {
      W.fertig = true;
      ev(W, 'ziel', {});
    }
  }

  function bewege(W, h, dt) {
    /* waagerecht */
    h.x += h.vx * dt;
    const hw = h.w / 2;
    for (const s of [-1, 1]) {
      const x = Math.floor((h.x + s * hw) / K);
      for (let y = Math.floor((h.y - h.h + 2) / K); y <= Math.floor((h.y - 3) / K); y++) {
        const c = tile(W, x, y);
        if (FEST(c)) {
          if (h.stoss > 0 && (c == 'B' || c == 'U')) {
            kiste(W, x, y, true);
            continue;
          }
          if (s * h.vx >= 0 || true) {
            h.x = s > 0 ? x * K - hw - 0.01 : (x + 1) * K + hw + 0.01;
            if (s * h.vx > 0) h.vx = 0;
          }
          break;
        }
      }
    }
    /* senkrecht */
    const y0 = h.y;
    h.y += h.vy * dt;
    h.boden = false;
    let stand = null;
    const l = h.x - hw + 3,
      r = h.x + hw - 3;
    if (h.vy >= 0) {
      for (let y = Math.floor((y0 - 1) / K); y <= Math.floor(h.y / K); y++) {
        const oben = y * K;
        if (oben < y0 - 1.5) continue;
        if (h.y < oben) break;
        let ok = false;
        for (let x = Math.floor(l / K); x <= Math.floor(r / K); x++) {
          const c = tile(W, x, y);
          if (FEST(c) || c == '=' || c == 'c') {
            ok = true;
            if (c == 'c') broesel(W, x, y);
          }
        }
        if (ok) {
          h.y = oben;
          h.vy = 0;
          h.boden = true;
          break;
        }
      }
      if (!h.boden)
        for (const o of W.obj)
          if (o.a == 'faehre' && r > o.x && l < o.x + o.w && y0 <= o.y + 10 && h.y >= o.y - 1) {
            h.y = o.y;
            h.vy = 0;
            h.boden = true;
            stand = o;
            break;
          }
    } else {
      const y = Math.floor((h.y - h.h) / K);
      for (let x = Math.floor(l / K); x <= Math.floor(r / K); x++) {
        const c = tile(W, x, y);
        if (FEST(c)) {
          /* Kopf knapp an der Ecke: vorbeischieben statt hängen bleiben */
          const links = h.x - (x * K - hw),
            rechts = (x + 1) * K + hw - h.x;
          if (links < 12 && !FEST(tile(W, x - 1, y))) {
            h.x = x * K - hw - 0.01;
            continue;
          }
          if (rechts < 12 && !FEST(tile(W, x + 1, y))) {
            h.x = (x + 1) * K + hw + 0.01;
            continue;
          }
          const m = tile(W, Math.floor(h.x / K), y);
          h.y = (y + 1) * K + h.h;
          h.vy = 40;
          const tx = m == 'B' || m == 'U' ? Math.floor(h.x / K) : x;
          const cc = tile(W, tx, y);
          if (cc == 'B' || cc == 'U') kiste(W, tx, y, false);
          else ev(W, 'kopf', { x: h.x, y: h.y - h.h });
          break;
        }
      }
      for (const s of W.stationen)
        if (s.aktiv && (s.a == 'block' || s.a == 'pumpe') && !s.offen && !(s.sperre > 0) && s.antw)
          for (let i = 0; i < s.antw.length; i++) {
            if (s.fehlt.includes(i)) continue;
            const bx = feld(W, s, i, s.antw.length);
            if (Math.abs(h.x - bx) < 70 + hw - 6 && h.y - h.h < BLOCKU && h.y - h.h > BLOCKU - 40) {
              h.y = BLOCKU + h.h;
              h.vy = 60;
              ev(W, s.a == 'pumpe' ? 'pumpe' : 'antwort', { s, i, x: bx, y: BLOCKU - 34 });
              s.stups = i;
              s.stupsT = 0.18;
              break;
            }
          }
    }
    h.stand = stand;
    if (h.boden) h.floss = stand && stand.floss ? stand : null;
    const [lo, hi] = grenzen(W);
    h.x = Math.max(lo + hw + 2, Math.min(hi - hw - 2, h.x));
  }
  const BLOCKU = BODEN * K - 148;

  function kiste(W, x, y, stoss) {
    const c = tile(W, x, y),
      px = x * K + 24,
      py = y * K + 24;
    setz(W, x, y, 0);
    (W.zer = W.zer || []).push([x, y, c]);
    if (c == 'U') {
      const g = ['schild', 'magnet', 'turbo'][Math.floor((x * 31 + y * 17) % 3)];
      W.obj.push({ a: 'gabe', g, x: px, y: py - 20, vy: -260, t: 0 });
    } else {
      W.h.muenzen++;
      ev(W, 'muenze', { x: px, y: py - 30 });
    }
    for (const o of W.obj) if (o.a == 'gegner' && !o.tot && Math.abs(o.x - px) < 40 && Math.abs(o.y - y * K) < 14) besiege(W, o, 'kiste');
    ev(W, 'kiste', { x: px, y: py, c });
  }
  function broesel(W, x, y) {
    const id = x + ',' + y;
    W.br = W.br || {};
    if (!W.br[id]) {
      W.br[id] = { x, y, t: 0 };
      ev(W, 'knirsch', { x: x * K + 24, y: y * K });
    }
  }
  /* Tintenwelle: treibt an, wartet aber an jeder Rechenstation */
  function welle(W, dt) {
    const w = W.welle,
      h = W.h;
    w.t += dt;
    if (w.t < 0 || h.flug || h.verdeckt > 0 || h.geheim) return;
    const s = W.stationen.find(s => s.aktiv && !s.offen) || W.zonen.find(q => h.x > q.x0 - 200 && h.x < q.x1);
    if (s) {
      w.x = Math.min(w.x, s.x0 - 260);
      w.t = -1.5;
      return;
    }
    /* bleibt spürbar nah: Weit weg holt sie auf, nach jedem verlorenen Leben wird sie etwas langsamer */
    const v = (W.endlos ? Math.min(230, 170 + W.stnr * 6) : 178 + W.welt * 7) * Math.max(0.65, 1 - 0.12 * h.tode);
    w.x += (h.x - w.x > 440 ? 420 : v) * dt;
    w.nah = Math.max(0, 1 - (h.x - w.x) / 460);
    if (w.x > h.x - 22 && !(h.tot > 0)) {
      w.x -= 520;
      h.unv = 0;
      autsch(W, h.x - 10);
      h.vx = 330;
      ev(W, 'welle', { x: h.x, y: h.y });
    }
  }
  function stacheln(W) {
    const h = W.h;
    for (let x = Math.floor((h.x - 9) / K); x <= Math.floor((h.x + 9) / K); x++) {
      const y = Math.floor((h.y - 4) / K);
      if (tile(W, x, y) == '^' && h.y > y * K + 20 && h.vy >= 0) {
        if (h.unv <= 0) autsch(W, x * K + 24);
        h.vy = -560;
        h.boden = false;
        h.sprung = 1;
      }
    }
  }
  function autsch(W, vonx) {
    const h = W.h;
    if (h.unv > 0 || h.stoss > 0 || h.tot > 0) return;
    if (h.blase > 0) {
      h.blase--;
      h.unv = 1.2;
      ev(W, 'blase', { x: h.x, y: h.y });
      return;
    }
    if (h.schild) {
      h.schild = 0;
      h.unv = 1.3;
      ev(W, 'schildweg', { x: h.x, y: h.y });
      return;
    }
    h.herz--;
    h.unv = 1.6;
    h.vx = (h.x < vonx ? -1 : 1) * 260;
    h.vy = -420;
    h.boden = false;
    h.stumm = 0.16;
    ev(W, 'autsch', { x: h.x, y: h.y });
    if (h.herz <= 0) sterben(W);
  }
  function sterben(W) {
    const h = W.h;
    h.tot = 1.1;
    h.tode++;
    ev(W, 'tot', { x: h.x, y: h.y });
  }
  /* Dreimal an derselben Stelle abgestürzt: Ein Lineal legt sich über das Loch. So bleibt niemand stecken */
  function bruecke(W, wo) {
    if (W.zonen.some(q => q.a == 'floss' && wo > q.x0 && wo < q.x1)) return;
    const n = (W.stuerze ??= {}),
      k = Math.floor(wo / K);
    let a = k,
      b = k;
    while (a > 0 && !FEST(tile(W, a, BODEN))) a--;
    while (b < W.b && !FEST(tile(W, b, BODEN))) b++;
    if (b >= W.b || a <= 0 || b - a < 2) return;
    n[a] = (n[a] || 0) + 1;
    if (n[a] < 3) return;
    for (let x = a + 1; x < b; x++) if (!tile(W, x, BODEN)) setz(W, x, BODEN, '=');
    ev(W, 'bruecke', { x: ((a + b + 1) / 2) * K, y: BODEN * K });
  }
  function sturz(W) {
    const h = W.h,
      wo = h.x;
    bruecke(W, wo);
    ev(W, 'sturz', { x: h.x, y: H * K });
    if (h.blase > 0) h.blase--;
    else if (h.schild) h.schild = 0;
    else {
      h.herz--;
      if (h.herz <= 0) {
        sterben(W);
        return;
      }
    }
    h.x = h.sicher.x;
    h.y = h.sicher.y;
    const q = W.zonen.find(q => q.a == 'floss' && wo > q.x0 && wo < q.x1);
    if (q) {
      /* zurück aufs Floß, ein Stück vor den Klotz */
      const f = q.f,
        frei = x => [-1, 0, 1].every(i => !tile(W, Math.floor(x / K) + i, BODEN - 1) && !tile(W, Math.floor(x / K) + i, BODEN - 2));
      while (f.x > f.von && !frei(f.x + f.w / 2)) f.x = Math.max(f.von, f.x - K / 2);
      h.x = f.x + f.w / 2;
      h.y = f.y;
      h.floss = f;
    }
    h.vx = h.vy = 0;
    h.unv = 1.8;
    h.stumm = 0.25;
    h.stand = null;
  }
  function wieder(W) {
    const h = W.h;
    h.tot = 0;
    h.x = h.cp.x;
    h.y = h.cp.y;
    h.sicher = { ...h.cp };
    h.vx = h.vy = 0;
    h.herz = h.max;
    h.unv = 1.5;
    h.stand = h.ritt = h.floss = null;
    for (const q of W.zonen) if (q.f) q.f.x = q.f.von;
    W.geysire = [];
    h.blase = h.tode % 3 == 0 || h.tode > 5 ? 3 : h.blase;
    ev(W, 'wieder', { blase: h.blase });
    for (const o of W.obj)
      if (o.a == 'gegner' && !o.tot) {
        o.x = o.x0;
        o.y = o.y0;
        o.vy = o.wut = o.matt = o.gleit = o.fall = 0;
        if (o.typ == 's') o.vx = -74;
      } else if (o.a == 'tor' || o.a == 'zahlen') Object.assign(o, { zu: false, wahl: -1, frage: null, fehlt: 0, wahlen: null });
      else if (o.a == 'zahl') o.platz = false;
    /* zerschlagene Kisten hinter dem Neustart stehen wieder */
    for (const [x, y, c] of W.zer || []) if (x * K > h.x + 60) setz(W, x, y, c == 'U' ? 'B' : c);
    W.zer = [];
    W.drops = [];
    if (W.welle) {
      W.welle.x = h.x - 620;
      W.welle.t = -1.5;
    }
    if (W.boss && W.boss.phase != 'tot') {
      const b = W.boss;
      b.phase = 'ruhe';
      b.t = 0;
      b.x = 16 * K;
      b.y = BODEN * K;
      b.vx = b.vy = b.rx = b.dreh = b.kette = 0;
      b.weg = 0;
    }
  }
  function besiege(W, o, wie) {
    o.tot = true;
    o.platt = 0.35;
    const h = W.h;
    h.besiegt++;
    h.kette = (h.kette || 0) + 1;
    const mz = wie == 'sprung' ? [1, 2, 4, 8][Math.min(h.kette, 4) - 1] : 1;
    h.muenzen += mz;
    const herz = h.kette == 5 && h.herz < h.max;
    if (herz) h.herz++;
    ev(W, 'besiegt', { x: o.x, y: o.y - o.h / 2, typ: o.typ, wie, kette: h.kette, mz, herz });
  }

  /* Zahlentor im Raketenritt: Die Aufgabe steht früh da. Falsch kostet Tempo, kein Herz */
  function tor(W, o) {
    const h = W.h;
    if (o.zu || !h.ritt) return;
    if (!o.frage) {
      if (h.x > o.x - 12.5 * K) {
        o.frage = true;
        ev(W, 'torfrage', { o, wie: 2 });
      }
      return;
    }
    const oben = h.y - 20 < (TOR[0][1] + TOR[1][0]) / 2 ? 0 : 1;
    if (Math.abs(h.x - o.x) < 36 && (h.y - 40 < TOR[oben][0] || h.y > TOR[oben][1]) && trifft(h)) autsch(W, o.x);
    if (h.x < o.x) return;
    o.zu = true;
    o.wahl = oben;
    ev(W, 'tor', { o, i: oben, x: h.x, y: h.y - 20 });
  }
  /* Auf dem Floß: die richtige der drei Zahlen fangen */
  function zahlen(W, o) {
    const h = W.h;
    if (o.zu) return;
    if (!o.frage) {
      /* auf dem Floß erst, wenn das Hindernis davor geschafft ist */
      if (h.x > o.x - (o.land ? 6 : 3.6) * K) {
        o.frage = true;
        ev(W, 'torfrage', { o, wie: o.land ? 4 : 3 });
      }
      return;
    }
    const kugeln = W.obj.filter(q => q.a == 'zahl' && q.g === o);
    for (const q of kugeln) {
      if (o.art == 2) q.y = q.y0 + Math.sin(W.t * 2 + q.k * 2.1) * 30;
      if (q.platz) continue;
      if (Math.abs(h.x - q.x) < 44 && h.y - q.y > -22 && h.y - q.y < (o.wahlen && !o.wahlen[q.k].ok ? 70 : 85)) {
        /* Falsche Zahl: Nur sie platzt, die anderen bleiben. Weiterdenken lohnt sich */
        if (o.wahlen && !o.wahlen[q.k].ok) {
          q.platz = true;
          o.fehlt = (o.fehlt || 0) + 1;
          ev(W, 'zahlplatz', { o, i: q.k, x: q.x, y: q.y });
          return;
        }
        o.zu = true;
        o.wahl = q.k;
        ev(W, 'tor', { o, i: q.k, x: q.x, y: q.y });
        return;
      }
    }
    if (h.x > kugeln[kugeln.length - 1].x + 130) {
      o.zu = true;
      ev(W, 'tor', { o, i: -1, x: h.x, y: h.y - 60 });
    }
  }
  function umgebung(W, dt) {
    const h = W.h;
    for (const id in W.br || {}) {
      const b = W.br[id];
      b.t += dt;
      if (b.t > 0.42 && !b.weg) {
        b.weg = true;
        setz(W, b.x, b.y, 0);
        ev(W, 'broesel', { x: b.x * K + 24, y: b.y * K + 10 });
      }
      if (b.t > 3) {
        const frei = Math.abs(h.x - b.x * K - 24) > 50 || h.y < b.y * K - 4 || h.y - h.h > b.y * K + 30;
        if (frei) {
          setz(W, b.x, b.y, 'c');
          delete W.br[id];
        }
      }
    }
    geysire(W, dt);
    const nah = 1100;
    for (const o of W.obj) {
      if (o.weg || o.a == 'loch' || (Math.abs(o.x - h.x) > nah && o.a != 'faehre')) continue;
      if (o.a == 'falle') falle(W, o, dt);
      if (o.a == 'tor') tor(W, o);
      if (o.a == 'zahlen') zahlen(W, o);
      if (o.a == 'pfeiler' && Math.abs(h.x - o.x) < 36 && (h.y - 40 < o.m - o.l / 2 || h.y > o.m + o.l / 2) && trifft(h)) autsch(W, o.x);
      if (o.a == 'muenze' || o.a == 'stern') {
        const dx = h.x - o.x,
          dy = h.y - 24 - o.y,
          d = Math.hypot(dx, dy);
        if (o.a == 'muenze' && d < (h.magnet > 0 ? 210 : W.kraft.magnet ? 120 + (W.sog ? 40 : 0) : W.sog || 0)) {
          o.x += (dx / d) * 620 * dt;
          o.y += (dy / d) * 620 * dt;
        }
        if (Math.abs(dx) < 32 && Math.abs(dy) < 40) {
          o.weg = true;
          if (o.a == 'stern') {
            h.sterne.push(o.nr);
            ev(W, 'stern', { x: o.x, y: o.y });
          } else {
            h.muenzen++;
            ev(W, 'muenze', { x: o.x, y: o.y });
          }
        }
      } else if (o.a == 'gabe') {
        o.t += dt;
        o.vy += 900 * dt;
        o.y += o.vy * dt;
        const ty = Math.floor((o.y + 16) / K),
          c = tile(W, Math.floor(o.x / K), ty);
        if (o.vy > 0 && (FEST(c) || c == '=')) {
          o.y = ty * K - 16;
          o.vy = 0;
        }
        if (o.y > H * K + 99) o.weg = true;
        if (o.t > 0.35 && Math.abs(h.x - o.x) < 36 && Math.abs(h.y - 22 - o.y) < 44) {
          o.weg = true;
          if (o.g == 'schild') h.schild = 1;
          if (o.g == 'muenze') {
            h.muenzen += 2;
            ev(W, 'muenze', { x: o.x, y: o.y });
            continue;
          }
          if (o.g == 'magnet') h.magnet = 14;
          if (o.g == 'turbo') h.turbo = 9;
          ev(W, 'gabe', { g: o.g, x: o.x, y: o.y });
        }
      } else if (o.a == 'feder') {
        if (o.t > 0) o.t -= dt;
        if (h.vy > 0 && Math.abs(h.x - o.x) < 34 && h.y > o.y - 26 && h.y < o.y + 8 && !h.flug) {
          h.vy = -1240;
          h.boden = false;
          h.sprung = 1;
          h.steig = false;
          o.t = 0.35;
          h.y = o.y - 27;
          ev(W, 'feder', { x: o.x, y: o.y });
        } else if (h.boden && Math.abs(h.x - o.x) < 22 && Math.abs(h.y - o.y) < 6 && !(o.t > 0)) {
          h.vy = -1240;
          h.boden = false;
          h.sprung = 1;
          h.steig = false;
          o.t = 0.35;
          ev(W, 'feder', { x: o.x, y: o.y });
        }
      } else if (o.a == 'gegner') gegnerSchritt(W, o, dt);
    }
    for (const d of W.drops) {
      d.vy += (d.g ?? 700) * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.t = (d.t || 0) + dt;
      const c = tile(W, Math.floor(d.x / K), Math.floor(d.y / K));
      if (d.ball && d.y > BODEN * K - 16 && d.y < BODEN * K + 30 && d.vy > 0 && FEST(tile(W, Math.floor(d.x / K), BODEN))) {
        d.y = BODEN * K - 16;
        d.vy = -420;
      }
      if (d.y > H * K + 50 || d.t > 7 || (FEST(tile(W, Math.floor(d.x / K), Math.floor(d.y / K))) && !d.welle)) {
        d.weg = true;
        ev(W, 'platsch', { x: d.x, y: d.y });
      }
      if (!d.weg && !h.flug && !(h.verdeckt > 0) && Math.abs(h.x - d.x) < 22 && d.y > h.y - h.h - 6 && d.y < h.y + 6) {
        if (h.stoss <= 0) {
          autsch(W, d.x);
          if (!d.welle) d.weg = true;
        }
      }
    }
    W.drops = W.drops.filter(d => !d.weg);
    if (W.obj.some(o => o.weg) && Math.random() < 0.02) W.obj = W.obj.filter(o => !o.weg);
  }

  function gegnerSchritt(W, o, dt) {
    const h = W.h;
    if (o.tot) {
      o.platt -= dt;
      if (o.platt <= 0) o.weg = true;
      return;
    }
    /* in der Tintenwelt sind alle flinker */
    if (W.tinte) dt *= 1.3;
    o.t += dt;
    const boden = x => {
      const c = tile(W, Math.floor(x / K), Math.floor((o.y + 4) / K));
      return FEST(c) || c == '=';
    };
    if (o.typ == 'k' || o.typ == 'r') {
      const nx = o.x + o.vx * dt,
        vorn = nx + (Math.sign(o.vx) * o.w) / 2,
        wc = tile(W, Math.floor(vorn / K), Math.floor((o.y - 10) / K));
      if (FEST(wc) || wc == '^' || !boden(vorn) || Math.abs(nx - o.x0) > K * 5 || W.stationen.some(s => nx > s.x0 - 10 && nx < s.x0 + 18 * K))
        o.vx *= -1;
      else o.x = nx;
    } else if (o.typ == 's' || o.typ == 'g') {
      if (o.gleit > 0) {
        /* der Rutscher nach dem ersten Treffer: fegt alles weg, was im Weg steht */
        o.gleit -= dt;
        o.x += o.vx * dt;
        const c = tile(W, Math.floor((o.x + Math.sign(o.vx) * 20) / K), Math.floor((o.y - 10) / K));
        if (FEST(c) || c == '^' || W.stationen.some(s => o.x > s.x0 - 10 && o.x < s.x0 + 18 * K)) {
          o.vx *= -1;
          o.x += o.vx * dt * 2;
        }
        if (!boden(o.x)) {
          o.fall = (o.fall || 0) + 1800 * dt;
          o.y += o.fall * dt;
          if (o.y > H * K + 60) o.weg = true;
        } else if (o.fall) {
          o.y = Math.floor((o.y + 4) / K) * K;
          o.fall = 0;
        }
        for (const q of W.obj) if (q.a == 'gegner' && q !== o && !q.tot && stoert(q, o)) besiege(W, q, 'stoss');
        if (o.gleit <= 0) besiege(W, o, 'stoss');
      } else {
        /* der Radierer nimmt Anlauf, sobald er den Helden auf gleicher Höhe sieht, danach ist ihm schwindlig */
        const sieht = o.typ == 'g' && Math.abs(h.y - o.y) < 60 && Math.abs(h.x - o.x) < 340 && Math.abs(h.x - o.x) > 40;
        o.wut = Math.max(0, (o.wut || 0) - dt);
        if (sieht && !o.wut && !(o.matt > 0)) {
          o.wut = 1.9;
          o.vx = Math.sign(h.x - o.x) * 50;
          ev(W, 'knirsch', { x: o.x, y: o.y });
        }
        if (o.matt > 0) o.matt -= dt;
        const v = o.matt > 0 ? 0 : o.wut > 1.4 ? 0 : o.wut > 0 ? 5.6 : 1,
          nx = o.x + o.vx * v * dt,
          vorn = nx + (Math.sign(o.vx) * o.w) / 2,
          c = tile(W, Math.floor(vorn / K), Math.floor((o.y - 10) / K));
        if (o.wut > 0 && o.wut - dt <= 0) o.matt = 1.3;
        if (FEST(c) || c == '^' || !boden(vorn) || Math.abs(nx - o.x0) > K * 7 || W.stationen.some(s => nx > s.x0 - 10 && nx < s.x0 + 18 * K)) {
          o.vx *= -1;
          if (o.wut > 0) {
            o.wut = 0;
            o.matt = 1.3;
          }
        } else o.x = nx;
      }
    } else if (o.typ == 'l') {
      o.ruhe = (o.ruhe || 0) - dt;
      if (o.vy || o.y < o.y0) {
        o.vy += 1500 * dt;
        o.y += o.vy * dt;
        if (o.y >= o.y0 && o.vy > 0) {
          o.y = o.y0;
          o.vy = 0;
          o.ruhe = 1.5;
        }
      } else if (o.ruhe <= 0) {
        o.vy = -1010;
        ev(W, 'blubb', { x: o.x, y: BODEN * K });
      }
    } else if (o.typ == 'h') {
      if (o.vy || !o.ruhe) {
        o.vy += 1500 * dt;
        o.y += o.vy * dt;
        if (o.y >= o.y0 && o.vy > 0) {
          o.y = o.y0;
          o.vy = 0;
          o.ruhe = 1.1;
        }
      } else {
        o.ruhe -= dt;
        if (o.ruhe <= 0) {
          o.ruhe = 0;
          o.vy = -640;
        }
      }
    } else if (o.typ == 'f') {
      o.x = o.x0 + Math.sin(o.t * 1.1) * 70;
      o.y = o.y0 + Math.sin(o.t * 2.3) * 22;
    } else if (o.typ == 't') {
      o.lad = (o.lad ?? 1.2) - dt;
      if (o.lad <= 0 && Math.abs(h.x - o.x) < 520) {
        o.lad = 2.4;
        const ri = h.x < o.x ? -1 : 1;
        W.drops.push({ x: o.x, y: o.y - 46, vx: ri * Math.min(260, 60 + Math.abs(h.x - o.x) * 0.6), vy: -430 });
        ev(W, 'schuss', { x: o.x, y: o.y - 46 });
      }
    }
    if (h.flug || h.tot > 0 || h.verdeckt > 0) return;
    if (stoert(h, o)) {
      if (h.stoss > 0 || h.turbo > 0) {
        besiege(W, o, 'stoss');
        return;
      }
      if (o.gleit > 2.7) return;
      if (h.vy > 40 && h.y < o.y - o.h * 0.35 && o.typ == 's' && !(o.gleit > 0)) {
        o.gleit = 3.2;
        o.vx = (h.x > o.x ? -1 : 1) * 470;
        h.vy = -560;
        h.sprung = 1;
        h.steig = false;
        ev(W, 'rutsch', { x: o.x, y: o.y });
        return;
      }
      if (h.vy > 40 && h.y < o.y - o.h * 0.35 && o.typ != 'r') {
        besiege(W, o, 'sprung');
        h.vy = -620;
        h.sprung = 1;
        h.steig = false;
      } else {
        if (o.typ == 'r' && h.vy > 40 && h.y < o.y - o.h * 0.35 && h.unv <= 0) ev(W, 'spitz', { x: o.x, y: o.y });
        autsch(W, o.x);
      }
    }
  }

  /* ---- Stationen ---- */
  function stationen(W, ein, dt) {
    const h = W.h;
    for (const s of W.stationen) {
      if (s.stupsT > 0) s.stupsT -= dt;
      if (s.offen) {
        s.t += dt;
        continue;
      }
      if (s.boss && !s.aktiv) continue;
      if (!s.aktiv && h.x > s.x0 + K * 1.5 && h.x < s.wx) {
        s.aktiv = true;
        h.sicher = { x: s.links + 20, y: BODEN * K };
        if (!s.geheim) h.cp = { ...h.sicher };
        if (!s.geheim && h.cpNr !== s.nr) {
          h.cpNr = s.nr;
          h.tode = 0;
          if (h.herz < h.max) h.herz++;
        }
        ev(W, 'station', { s });
      }
      if (!s.aktiv || (!s.antw && !s.bereit)) continue;
      s.nah = -1;
      const n = s.antw ? s.antw.length : 1;
      if (s.a == 'tuer' || s.a == 'tresor')
        for (let i = 0; i < n; i++) {
          const x = s.a == 'tresor' ? s.mx + K : feld(W, s, i, n);
          if (!s.fehlt.includes(i) && Math.abs(h.x - x) < 52 && h.boden) s.nah = i;
        }
      if (s.a == 'strahl' && h.boden && Math.abs(h.x - s.mx) < 5 * STRICH + 30)
        s.nah = Math.max(0, Math.min(10, Math.round((h.x - s.mx) / STRICH) + 5));
      if (s.a == 'pumpe' && s.wert && h.boden) s.nah = 0;
      if (s.a == 'jagd' && !(s.sperre > 0))
        s.karten.forEach((c, i) => {
          if (c.weg || c.zu > 0) return;
          const [x, y] = karteOrt(s, i, W.t);
          /* großzügig bei richtigen Blasen (Kopf berührt sie), streng bei falschen: So kommt man an ihnen vorbei */
          if (Math.abs(h.x - x) < (c.ok ? 60 : 42) && h.y - y > -24 && h.y - y < (c.ok ? 85 : 72)) {
            c.weg = c.ok;
            c.zu = c.ok ? 0 : 1.6;
            ev(W, 'karte', { s, i, ok: c.ok, x, y });
          }
        });
      if (s.a == 'jagd') for (const c of s.karten) if (c.zu > 0) c.zu -= dt;
      if (s.nah >= 0 && ein.od && !(s.sperre > 0)) {
        ev(W, s.a == 'tresor' ? 'tresor' : 'antwort', { s, i: s.nah, x: h.x, y: h.y - 60 });
      }
      if (s.a == 'kanone' && !(s.sperre > 0) && h.vy > 0)
        for (let i = 0; i < n; i++) {
          const x = feld(W, s, i, n);
          if (!s.fehlt.includes(i) && Math.abs(h.x - x) < 40 && h.y > BODEN * K - 104 && h.y < BODEN * K - 66) {
            h.x = x;
            ev(W, 'antwort', { s, i, x, y: h.y - 20 });
            break;
          }
        }
    }
  }
  /* Zahlenstrahl: Abstand der Striche; Jagd: Karten in zwei versetzten Reihen */
  const STRICH = 42,
    karteOrt = (s, i, t) => {
      const y = Math.sin(t * 2 + i * 1.3) * 5;
      /* hochkant beim Endgegner: vier Karten statt sechs, damit alle ins Bild passen */
      if (s.hoch) return [s.mx + [-130, 50, -50, 130][i], BODEN * K - (i > 1 ? 196 : 108) + y];
      /* die obere Reihe ist auch mit einem kurzen Sprung zu treffen */
      return [s.mx + ((i % 3) - 1) * 184 + (i > 2 ? 32 : -32), BODEN * K - (i > 2 ? 196 : 108) + y];
    };
  /* Ergebnis der Rechenfrage in die Welt übertragen */
  function richtig(W, s, i) {
    const h = W.h;
    s.offen = true;
    s.t = 0;
    s.aktiv = false;
    if (s.boss) return;
    const x = Math.floor(s.wx / K);
    for (let y = 0; y < BODEN; y++) setz(W, x, y, 0);
    if (s.a == 'kanone') {
      h.vx = 0;
      h.verdeckt = 0.55;
      h.nachher = () => {
        ev(W, 'knall', { x: h.x, y: BODEN * K - 90 });
        h.flug = { t: 0, d: 1.05, x0: h.x, y0: BODEN * K - 90, x1: s.wx + K * 2, y1: BODEN * K, h: 330 };
      };
    }
    if (s.a == 'tuer') {
      h.vx = 0;
      h.verdeckt = 0.5;
      h.nachher = () => {
        h.x = s.wx + K * 1.5;
        h.y = BODEN * K;
        h.sicher = { x: h.x, y: h.y };
        ev(W, 'plopp', { x: h.x, y: h.y - 24 });
      };
    }
    ev(W, 'wandweg', { x: s.wx + 24, s });
  }
  function falsch(W, s, i) {
    const h = W.h;
    s.versuche++;
    s.fehlt.push(i);
    s.sperre = 3;
    if (s.a == 'strahl') {
      h.vy = -380;
      h.boden = false;
    }
    if (s.a == 'kanone') {
      h.vx = 0;
      h.verdeckt = 0.35;
      h.nachher = () => {
        ev(W, 'puff', { x: h.x, y: BODEN * K - 90 });
        h.flug = { t: 0, d: 0.95, x0: h.x, y0: BODEN * K - 90, x1: Math.max(s.links, h.x - 170), y1: BODEN * K, h: 240 };
      };
    }
    if (s.a == 'tuer') {
      h.vx = 0;
      h.verdeckt = 0.35;
      h.nachher = () => {
        h.flug = { t: 0, d: 0.6, x0: h.x, y0: BODEN * K, x1: Math.max(s.links, h.x - 150), y1: BODEN * K, h: 90 };
        ev(W, 'puff', { x: h.x, y: h.y - 40 });
      };
    }
  }

  /* ---- Endgegner: greift an, wird müde, die richtige Antwort macht ihn wehrlos, dann muss Fibo treffen ---- */
  const BOSSPLATZ = 17 * K,
    BOSSART = [
      0,
      ['block'],
      ['strahl', 'block'],
      ['jagd', 'block', 'strahl'],
      ['pumpe', 'block', 'jagd'],
      ['jagd', 'strahl', 'block'],
      ['block', 'jagd', 'pumpe', 'strahl'],
    ];
  function boss(W, dt) {
    const b = W.boss,
      h = W.h,
      s = W.stationen[0],
      bod = BODEN * K,
      w = W.welt,
      wut = 1 + (b.max - b.hp) * 0.1 + w * 0.03 + (b.hp <= b.max / 2 ? 0.25 : 0);
    b.t += dt;
    if (b.treff > 0) b.treff -= dt;
    const zu = p => {
      b.phase = p;
      b.t = 0;
    };
    if (b.phase != 'tot' && b.phase != 'frage') b.blick = h.x < b.x ? -1 : 1;
    if (b.phase == 'intro') {
      if (b.t > 1.6) zu('ruhe');
    } else if (b.phase == 'ruhe') {
      b.y += (bod - b.y) * Math.min(1, dt * 6);
      if (b.t > 0.8 / wut) {
        if (b.n >= (b.hp == b.max ? 1 : 2) + (b.hp <= b.max / 2 && w > 2 ? 1 : 0)) {
          b.n = 0;
          s.a = BOSSART[w][(b.max - b.hp) % BOSSART[w].length];
          s.mx = (s.a == 'jagd' || s.a == 'pumpe' ? 9 : 11) * K;
          zu('muede');
          ev(W, 'bossmuede', { x: b.x, y: b.y });
        } else {
          b.n++;
          const mg = [
            0,
            ['sprung', 'rollen'],
            ['regen', 'sprung'],
            ['sturm', 'puste', 'sprung'],
            ['ball', 'rollen', 'sprung'],
            ['geysir', 'welle', 'sprung'],
            ['zauber', 'geysir', 'rollen', 'sturm', 'ball'],
          ][w];
          b.nr = (b.nr ?? -1) + 1;
          b.angriff = mg[b.nr % mg.length];
          /* ab der Hälfte kommt ein neuer Angriff dazu, und zwar zuerst */
          if (b.hp <= b.max / 2 && !b.neu) {
            b.neu = [0, 'regen', 'ball', 'welle', 'regen', 'ball', 'regen'][w];
            b.angriff = b.neu;
          } else if (b.neu && b.nr % 3 == 2) b.angriff = b.neu;
          zu('warn');
          ev(W, 'bosswarn', { x: b.x, y: b.y - b.h });
        }
      }
    } else if (b.phase == 'warn') {
      if (b.t > 0.6 / Math.sqrt(wut)) {
        b.zx = h.x;
        b.sx = b.x;
        b.k = 0;
        zu(b.angriff);
      }
    } else if (b.phase == 'sprung') {
      const d = 0.95 / Math.sqrt(wut),
        p = Math.min(1, b.t / d);
      b.x = b.sx + (Math.max(2.5 * K, Math.min(19.5 * K, b.zx)) - b.sx) * p;
      b.y = bod - Math.sin(p * Math.PI) * 250;
      if (p >= 1) {
        ev(W, 'bums', { x: b.x, y: bod });
        if (w >= 2) for (const r of [-1, 1]) W.drops.push({ x: b.x + r * 50, y: bod - 10, vx: r * 300, vy: 0, g: 0, welle: 1 });
        zu(++b.kette < (w >= 4 ? 2 : 1) ? 'warn' : 'ruhe');
        if (b.phase == 'ruhe') b.kette = 0;
        else b.angriff = 'sprung';
      }
      b.kette = b.kette || 0;
    } else if (b.phase == 'rollen') {
      const v = 330 * Math.sqrt(wut);
      b.rx = b.rx || (b.zx < b.sx ? -1 : 1);
      b.x += b.rx * v * dt;
      b.dreh = (b.dreh || 0) + (b.rx * v * dt) / 55;
      if (b.x < 2.4 * K || b.x > 19.6 * K) {
        b.x = Math.max(2.4 * K, Math.min(19.6 * K, b.x));
        b.rx = 0;
        b.dreh = 0;
        ev(W, 'bums', { x: b.x, y: bod });
        zu('ruhe');
      }
    } else if (b.phase == 'regen') {
      b.y += (bod - 150 - b.y) * Math.min(1, dt * 4);
      const n = 4 + Math.min(4, w);
      if (b.k < n && b.t > 0.5 + b.k * 0.32) {
        b.k++;
        W.drops.push({ x: Math.max(2 * K, Math.min(20 * K, h.x + (((b.k * 97) % 7) - 3) * 62)), y: 20, vx: 0, vy: 40, g: 430, regen: 1 });
      }
      if (b.t > 1.2 + n * 0.32) zu('ruhe');
    } else if (b.phase == 'sturm') {
      const p = b.t / 2.2;
      b.x = b.sx + (b.sx > 11 * K ? -1 : 1) * Math.min(1, p) * 13 * K;
      b.y = bod - 120 - Math.sin(p * Math.PI * 3) * 70;
      if (b.k < 3 && b.t > 0.4 + b.k * 0.6) {
        b.k++;
        W.drops.push({ x: b.x, y: b.y, vx: 0, vy: 60 });
      }
      if (p >= 1) zu('ruhe');
    } else if (b.phase == 'welle') {
      if (b.k < 2 + (w > 4) && b.t > 0.3 + b.k * 0.75) {
        b.k++;
        ev(W, 'bums', { x: b.x, y: bod });
        const r = h.x < b.x ? -1 : 1;
        W.drops.push({ x: b.x + r * 50, y: bod - 10, vx: r * 340, vy: 0, g: 0, welle: 1 });
      }
      if (b.t > 2.6) zu('ruhe');
    } else if (b.phase == 'puste') {
      /* Gegenwind, dazu Tropfen */ b.y += (bod - 60 - b.y) * Math.min(1, dt * 4);
      const ri = b.x > 11 * K ? -1 : 1;
      if (!(h.tot > 0)) h.x = Math.max(1.4 * K, Math.min(20.6 * K, h.x + ri * 105 * dt));
      W.wind = ri;
      if (b.k < 4 && b.t > 0.4 + b.k * 0.5) {
        b.k++;
        W.drops.push({ x: b.x, y: b.y - 40, vx: ri * (230 + b.k * 50), vy: -250, g: 420 });
      }
      if (b.t > 2.7) {
        W.wind = 0;
        zu('ruhe');
      }
    } else if (b.phase == 'ball') {
      /* hüpfende Schneebälle */ if (b.k < 2 + (b.hp <= b.max / 2) && b.t > 0.3 + b.k * 0.85) {
        b.k++;
        const r = h.x < b.x ? -1 : 1;
        W.drops.push({ x: b.x + r * 50, y: bod - 60, vx: r * 235, vy: -260, g: 900, ball: 1 });
        ev(W, 'schuss', { x: b.x, y: b.y - 60 });
      }
      if (b.t > 3) zu('ruhe');
    } else if (b.phase == 'geysir') {
      /* erst brodelt es, dann schießt Lava hoch */ if (b.k < 3 + (b.hp <= b.max / 2) && b.t > 0.2 + b.k * 0.7) {
        b.k++;
        (W.geysire = W.geysire || []).push({ x: Math.max(2 * K, Math.min(20 * K, h.x)), t: 0 });
      }
      if (b.t > 4) zu('ruhe');
    } else if (b.phase == 'zauber') {
      /* verschwindet und taucht woanders auf */ if (b.t < 0.4) b.weg = b.t / 0.4;
      else if (!b.k) {
        b.k = 1;
        b.x = h.x < 11 * K ? 17 * K : 5 * K;
        ev(W, 'plopp', { x: b.x, y: bod - 50 });
        for (const r of [-1, 1]) W.drops.push({ x: b.x, y: bod - 90, vx: r * 200, vy: -380, g: 700 });
      } else b.weg = Math.max(0, 1 - (b.t - 0.4) / 0.3);
      if (b.t > 1.1) {
        b.weg = 0;
        zu('ruhe');
      }
    } else if (b.phase == 'muede') {
      b.y += (bod - b.y) * Math.min(1, dt * 6);
      b.x += Math.max(-420 * dt, Math.min(420 * dt, BOSSPLATZ - b.x));
      if (b.t > 0.8 && Math.abs(b.x - BOSSPLATZ) < 4) {
        Object.assign(s, { offen: false, aktiv: true, versuche: 0, fehlt: [], antw: null, sperre: 0.2 });
        W.drops = [];
        W.geysire = [];
        zu('frage');
        ev(W, 'station', { s });
      }
    } else if (b.phase == 'frage') {
      b.y = bod;
      if (s.offen) {
        s.offen = false;
        s.aktiv = false;
        s.antw = null;
        zu('benommen');
        ev(W, 'bossoffen', { x: b.x, y: b.y - 60 });
      } else if (s.verloren) {
        s.verloren = false;
        s.aktiv = false;
        s.antw = null;
        ev(W, 'bosslacht', { x: b.x, y: b.y });
        zu('ruhe');
      }
    } else if (b.phase == 'benommen') {
      /* Die richtige Antwort macht ihn wehrlos. Den Treffer landet das Kind selbst: auf den Kopf springen oder Kapenstoß */
      b.y = bod;
      const drauf = h.vy > 60 && h.y < b.y - b.h * 0.35;
      if ((drauf || h.stoss > 0) && stoert(h, { x: b.x, y: b.y, w: b.w * 0.95, h: b.h * 0.9 })) {
        h.vy = -720;
        h.vx = -220 * b.blick * -1;
        h.stoss = 0;
        h.sprung = 1;
        h.steig = false;
        h.unv = Math.max(h.unv, 0.6);
        b.hp--;
        b.treff = 0.8;
        ev(W, 'bosstreffer', { x: b.x, y: b.y - 60, hp: b.hp });
        if (b.hp <= 0) {
          zu('tot');
          ev(W, 'bosstot', { x: b.x, y: b.y });
        } else zu('getroffen');
      } else if (b.t > 9) {
        ev(W, 'bosswach', { x: b.x, y: b.y });
        zu('ruhe');
      }
    } else if (b.phase == 'getroffen') {
      b.x += Math.sin(b.t * 50) * 2;
      if (b.t > 1) zu('ruhe');
    } else if (b.phase == 'tot') {
      if (b.t > 2.6 && !W.fertig) {
        W.fertig = true;
        ev(W, 'ziel', {});
      }
    }
    if (b.phase != 'zauber') b.weg = 0;
    if (b.phase != 'puste') W.wind = 0;
    for (const d of W.drops) if (d.welle && (d.x < 1.2 * K || d.x > 20.8 * K)) d.weg = true;
    if (
      ['sprung', 'rollen', 'sturm', 'regen', 'ruhe', 'warn'].includes(b.phase) &&
      !(h.tot > 0) &&
      stoert(h, { x: b.x, y: b.y, w: b.w * 0.72, h: b.h * 0.8 }) &&
      b.phase != 'ruhe'
    ) {
      if (h.vy > 60 && h.y < b.y - b.h * 0.45) {
        h.vy = -700;
        h.sprung = 1;
        ev(W, 'boing', { x: h.x, y: h.y });
      } else autsch(W, b.x);
    }
  }

  return {
    samen,
    stufe,
    THEMA,
    STRICH,
    karteOrt,
    UEB,
    EIN,
    SCH,
    grenzen,
    spiegel,
    nachladen,
    K,
    H,
    BODEN,
    BLOCKU,
    TOR,
    ABST,
    RAUM,
    level,
    arena,
    schritt,
    feld,
    richtig,
    falsch,
    kraefte,
    tile,
    FEST,
    heldNeu,
    teilBauen,
    neueWelt,
    flach,
    wuerfel,
    setz,
  };
})();
