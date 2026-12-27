/* Hintergrundmusik: eigene Melodien, die Töne entstehen erst im Gerät. Keine Aufnahmen, keine fremden Stücke. */
const Musik = (() => {
  // Je Takt "Note:Schläge", dahinter die Akkorde. Großbuchstabe und Kleinbuchstabe sind Frage und Antwort.
  const TEIL = {
    A: ['E5:2 D5:1 | C5:1 B4:1 A4:1 | B4:1.5 C5:.5 D5:1 | B4:3', 'Am F G Em'],
    a: ['E5:2 D5:1 | C5:1 B4:1 C5:1 | B4:1 G4:1 B4:1 | A4:3', 'Am F G Am'],
    B: ['A4:1 C5:1 E5:1 | G5:2 E5:1 | F5:1 E5:.5 D5:.5 C5:1 | D5:3', 'Am C Dm G'],
    b: ['E5:1 F5:.5 E5:.5 D5:1 | C5:2 A4:1 | B4:1 C5:.5 B4:.5 G4:1 | A4:3', 'C F G Am'],
    C: ['A4:1.5 B4:.5 C5:1 | D5:2 C5:1 | E5:1.5 D5:.5 B4:1 | C5:2 A4:1', 'Am Dm Em Am'],
    c: ['E5:1.5 D5:.5 C5:1 | D5:1 A4:2 | B4:1 C5:.5 B4:.5 G4:1 | A4:3', 'Am Dm G Am'],
    v: ['- | -', 'Am Am'],
    p: ['- | - | - | -', '- - - -'], // Pause, nur Grillen und Frösche
    // Tag am Teich: hell und luftig
    H: ['G4:1 C5:1 E5:1 | G5:2 E5:1 | F5:1 D5:1 B4:1 | C5:3', 'C C G C'],
    h: ['A5:2 G5:1 | E5:1 F5:1 G5:1 | D5:2 E5:.5 D5:.5 | C5:3', 'F C G C'],
    I: ['A4:1 C5:1 F5:1 | E5:2 C5:1 | D5:1 F5:1 A5:1 | G5:3', 'F Am Dm G'],
    i: ['G5:1 A5:.5 G5:.5 E5:1 | F5:1 G5:.5 F5:.5 D5:1 | D5:1 B4:1 D5:1 | C5:3', 'C Dm G C'],
    J: ['C5:1.5 D5:.5 E5:1 | D5:2 A4:1 | B4:1.5 C5:.5 D5:1 | G4:3', 'C Dm G Em'],
    j: ['A4:1 B4:1 C5:1 | E5:2 D5:1 | C5:.5 D5:.5 B4:1 G4:1 | C5:3', 'Am C G C'],
    // Wildnis: langsam und geheimnisvoll, in d-Moll
    M: ['D5:1.5 E5:.5 F5:1 | E5:1 C5:1 A4:1 | B4:1.5 C5:.5 D5:1 | A4:3', 'Dm Am G Am'],
    m: ['D5:1 F5:1 A5:1 | G5:1.5 F5:.5 E5:1 | D5:1 C5:1 E5:1 | D5:3', 'Dm C Am Dm'],
    N: ['A5:2 G5:1 | F5:1 E5:1 D5:1 | C5:1 E5:1 D5:.5 C5:.5 | A4:3', 'Dm Bb Am Am'],
    n: ['A4:1 D5:1 E5:1 | F5:2 E5:1 | D5:1 C5:1 B4:1 | D5:3', 'Dm Bb G Dm'],
    r: ['- | -', 'Dm Dm'],
    // Nebelmoor: langsam, mit dem kleinen Halbton über dem Grundton
    P: ['E5:2 F5:1 | E5:2 B4:1 | C5:1.5 B4:.5 A4:1 | B4:3', 'Em F Am Em'],
    q: ['B4:1 E5:1 G5:1 | F5:2 E5:1 | D5:1 F5:1 E5:1 | E5:3', 'Em F Dm Em'],
    S: ['G5:2 F5:1 | E5:1 C5:1 B4:1 | A4:1.5 C5:.5 B4:1 | E4:3', 'C Am F Em'],
    u: ['- | -', 'Em Em'],
    // Kristallhöhle: langsam und gläsern, weit oben, mit viel Raum dazwischen
    T: ['A5:2 E5:1 | G5:1.5 F5:.5 E5:1 | C5:1 E5:1 A5:1 | B5:3', 'Am F Am Em'],
    t: ['C5:1 E5:1 G5:1 | F5:2 E5:1 | D5:1.5 C5:.5 B4:1 | A4:3', 'C F G Am'],
    U: ['E5:1 A5:1 B5:1 | A5:2 G5:1 | F5:1 A5:1 G5:.5 F5:.5 | E5:3', 'Am F Dm Em'],
    w: ['- | -', 'Am F'],
    // Minispiele: gemütlicher Walzer
    D: ['E5:1 G5:1 E5:1 | D5:1 E5:.5 D5:.5 C5:1 | D5:1 B4:1 G4:1 | C5:3', 'C Am G C'],
    d: ['E5:1 G5:1 A5:1 | G5:1 E5:.5 D5:.5 C5:1 | D5:1 E5:1 B4:1 | C5:3', 'C C G C'],
    F: ['A4:1 C5:1 F5:1 | E5:1.5 D5:.5 C5:1 | D5:1 F5:1 E5:1 | D5:3', 'F C Dm G'],
    f: ['E5:.5 F5:.5 G5:1 E5:1 | A5:1 G5:1 E5:1 | F5:.5 E5:.5 D5:1 B4:1 | C5:3', 'C Am G C'],
    G: ['A4:1 E5:2 | D5:1 C5:2 | B4:1 D5:1 C5:.5 B4:.5 | A4:3', 'Am F G Am'],
    g: ['C5:1 E5:2 | D5:1 C5:1 A4:1 | G4:1 B4:1 D5:1 | C5:3', 'C F G C'],
    o: ['- | -', 'C G'],
    // Kampf: schneller Tanz, der immer wieder nach unten zieht
    K: ['A4:.5 B4:.5 C5:1 B4:.5 A4:.5 E5:1 | D5:.5 C5:.5 B4:1 C5:.5 B4:.5 A4:1 | A4:.5 B4:.5 C5:1 D5:.5 E5:.5 F5:1 | E5:4', 'Am G F E'],
    k: ['E5:1 F5:.5 E5:.5 D5:1 C5:1 | D5:1 E5:.5 D5:.5 C5:1 B4:1 | C5:.5 B4:.5 A4:1 B4:.5 C5:.5 B4:.5 G#4:.5 | A4:4', 'Am G E Am'],
    L: ['E5:3 F5:1 | D5:2 C5:1 B4:1 | C5:3 D5:1 | B4:2 G#4:2', 'Am G F E'],
    l: ['A4:1 C5:1 E5:2 | F5:1 E5:1 D5:2 | C5:1 B4:1 G#4:1 B4:1 | A4:4', 'Am Dm E Am'],
    // Boss: tief und schwer, mit Trommel und Männerchor
    X: ['A3:1.5 A3:.5 C4:1 A3:1 | Bb3:1.5 A3:.5 G#3:2 | A3:1.5 C4:.5 E4:1 D4:1 | C4:1 Bb3:1 A3:2', 'Am Bb Dm Am'],
    x: ['E4:1.5 F4:.5 E4:1 D4:1 | C4:1.5 D4:.5 E4:2 | F4:1 E4:1 D4:1 C4:1 | B3:2 G#3:2', 'Am F Dm E'],
    Y: ['A4:3 B4:1 | C5:3 Bb4:1 | A4:2 F5:2 | E5:4', 'Am F Dm E'],
    y: ['E5:3 F5:1 | D5:3 C5:1 | Bb4:2 C5:1 Bb4:1 | A4:4', 'Am Dm Bb Am']
  };
  const STUECK = {teich:{schlag:.8, folge:['v:','A:gusli','a:gusli','B:gusli','b:gusli','v:','C:floete','c:floete','A:beide','a:beide','p:','v:','B:floete','b:floete','C:gusli','c:gusli','p:','p:']},
    tag: {schlag:.64, art:'tag', folge:['o:','H:floete','h:floete','I:gusli','i:gusli','H:beide','h:beide','p:','J:floete','j:floete','I:floete','i:floete','o:','J:gusli','j:gusli','H:floete','h:beide','p:','p:']},
    wild: {schlag:.74, art:'wild', folge:['r:','M:floete','m:floete','p:','N:gusli','n:gusli','r:','M:beide','m:beide','p:','N:floete','n:floete','r:','m:gusli','n:floete','p:','p:']},
    moor: {schlag:.86, art:'moor', wahn:0, folge:['u:','P:floete','q:floete','p:','S:gusli','P:gusli','u:','q:beide','S:floete','p:','P:floete','S:beide','u:','p:']},
    // Blutmond am Teich: das Nachtlied, langsamer und mit den Stimmen aus dem Moor
    blut: {schlag:.94, art:'moor', wahn:1, folge:['u:','A:floete','a:floete','p:','P:gusli','C:floete','c:gusli','u:','B:floete','q:floete','p:','A:beide','u:','p:']},
    tief: {schlag:.82, art:'tief', folge:['w:','T:gusli','t:gusli','p:','U:floete','t:floete','w:','T:beide','p:','U:gusli','t:beide','w:','p:']},
    spiel: {schlag:.5, art:'walzer', folge:['o:','D:gusli','d:gusli','F:gusli','f:gusli','G:floete','g:floete','D:beide','d:beide','o:','F:floete','f:floete','G:gusli','g:gusli']},
    kampf: {schlag:.38, art:'treib', laut:.85, folge:['v:','K:gusli','k:gusli','K:beide','k:beide','L:floete','l:floete','v:','K:gusli','k:beide','L:beide','l:beide']},
    boss: {schlag:.46, art:'boss', laut:.7, folge:['v:','X:gusli','x:gusli','X:beide','x:beide','Y:floete','y:floete','v:','X:gusli','x:beide','Y:beide','y:beide']}};
  const LIED = {wiese:'spiel', mini:'spiel'}, laenge = (S,teil,i) => TEIL[teil][0].split('|')[i].trim() === '-' ? S.art === 'treib' || S.art === 'boss' ? 4 : 3 : TEIL[teil][0].split('|')[i].trim().split(' ').reduce((s,x) => s + +x.split(':')[1], 0);
  const AKKORD = {Am:[45,52,57,60], F:[41,48,57,60], G:[43,50,55,59], Em:[40,47,55,59], C:[48,52,55,60], Dm:[50,53,57,62], E:[40,47,56,59], Bb:[46,53,58,62]};
  const LEITER = [55,57,59,60,62,64,65,67,69,71,72,74,76,77,79,81,83], midi = n => ({C:0,D:2,E:4,F:5,G:7,A:9,B:11})[n[0]] + (n[1] === '#') - (n[1] === 'b') + 12*(+n.at(-1)+1), hz = m => 440*2**((m-69)/12);

  function spieler(a){
    const aus = a.createGain(), hall = a.createConvolver(), nass = a.createGain(), saiten = {}, R = a.sampleRate, zu = (v,l) => v*(.75+Math.random()*.25)*l;
    const ir = a.createBuffer(2, R*1.8, R); for(let k=0;k<2;k++){ const d = ir.getChannelData(k); let y = 0; for(let i=0;i<d.length;i++) d[i] = y += .35*((Math.random()*2-1)*(1-i/d.length)**3 - y); }
    hall.buffer = ir; nass.gain.value = .45; hall.connect(nass).connect(aus); aus.connect(a.destination);
    let bus; // jedes Lied hat eigene Wege nach draußen, damit das alte beim Wechsel ausklingt
    const wechsel = (laut=1) => { if(bus){ const alt = bus; alt.forEach(g => g.gain.setTargetAtTime(0,a.currentTime,.25)); setTimeout(() => alt.forEach(g => g.disconnect()),2000); } bus = [a.createGain(),a.createGain()]; bus.forEach(g => g.gain.value = laut); bus[0].connect(aus); bus[1].connect(aus); bus[1].connect(hall); }; wechsel();
    const hin = (k,pan=0) => { const p = a.createStereoPanner(); p.pan.value = pan; k.connect(p); p.connect(bus[1]); };
    // Gezupfte Saite nach Karplus-Strong: Ein Rauschstoß läuft im Kreis und wird dabei immer weicher
    const saite = m => saiten[m] ??= (() => {
      const f = hz(m), N = Math.floor(R/f-.5), rest = R/f-.5-N, l = Math.floor(R*2.6), b = a.createBuffer(1,l,R), d = b.getChannelData(0), g = Math.min(.9995, 10**(-3/(f*(m < 55 ? 4 : 2.6)))); let y = 0, max = 0;
      for(let i=0;i<=N;i++) d[i] = y += .45*(Math.random()*2-1-y);
      for(let i=N+2;i<l;i++){ const p = i-N, x = d[p]*(1-rest)+d[p-1]*rest, x1 = d[p-1]*(1-rest)+(d[p-2]||0)*rest; d[i] = g*.5*(x+x1); }
      for(let i=0;i<l;i++) max = Math.max(max,Math.abs(d[i])); for(let i=0;i<l;i++) d[i] *= Math.min(1,(l-i)/(R*.4))/max; return b;
    })();
    const zupf = (m,t,l,pan) => { const s = a.createBufferSource(), g = a.createGain(); s.buffer = saite(m); g.gain.value = zu(1,l); s.connect(g); hin(g,pan); s.start(t); };
    const floete = (m,t,d,l,schief=0) => {
      const g = a.createGain(), f = hz(m)*2**(schief/1200), w = a.createOscillator(), wt = a.createGain(); w.frequency.value = 4.8; wt.gain.setValueAtTime(0,t); wt.gain.linearRampToValueAtTime(f*.007,t+Math.min(.6,d)); w.connect(wt);
      g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(l,t+.09); g.gain.setTargetAtTime(l*.7,t+.12,.3); g.gain.setTargetAtTime(0,t+d*.92,.07);
      [[1,1],[2,.16],[3,.05]].forEach(([k,v]) => { const o = a.createOscillator(), h = a.createGain(); o.frequency.value = f*k; h.gain.value = v; wt.connect(o.frequency); o.connect(h).connect(g); o.start(t); o.stop(t+d+.5); });
      w.start(t); w.stop(t+d+.5); hin(g,.2);
    };
    const brumm = (t,d,tief=1) => { const f = a.createBiquadFilter(), g = a.createGain(); f.frequency.value = 420; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.05,t+d*.4); g.gain.linearRampToValueAtTime(0,t+d*1.4); f.connect(g).connect(bus[0]); [110,110.6,164.8].forEach(h => { const o = a.createOscillator(); o.type = 'triangle'; o.frequency.value = h*tief; o.connect(f); o.start(t); o.stop(t+d*1.4); }); };
    const pieps = (f,t,d,l,pan,typ='sine') => { const o = a.createOscillator(), g = a.createGain(), p = a.createStereoPanner(); o.type = typ; o.frequency.value = f; p.pan.value = pan; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(l,t+d*.3); g.gain.linearRampToValueAtTime(0,t+d); o.connect(g).connect(p).connect(bus[0]); o.start(t); o.stop(t+d); };
    const vogel = (t,d) => { if(Math.random() < .6){ const z = t+Math.random()*d*.5, f = 2300+Math.random()*900, pan = Math.random()*1.4-.7, n = 2+Math.floor(Math.random()*4), hoch = Math.random() < .5 ? 1.25 : .8; for(let i=0;i<n;i++){ const o = a.createOscillator(), g = a.createGain(), p = a.createStereoPanner(), x = z+i*.13; p.pan.value = pan; o.frequency.setValueAtTime(f,x); o.frequency.exponentialRampToValueAtTime(f*hoch,x+.08); g.gain.setValueAtTime(0,x); g.gain.linearRampToValueAtTime(.016,x+.02); g.gain.linearRampToValueAtTime(0,x+.09); o.connect(g).connect(p).connect(bus[0]); p.connect(bus[1]); o.start(x); o.stop(x+.1); } } };
    // Tonlose Stimmen im Nebel: gefiltertes Rauschen, das wie Silben an- und abschwillt
    const murmeln = (t,wahn) => { const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), b = a.createBuffer(1,R,R), d = b.getChannelData(0); for(let i=0;i<R;i++) d[i] = Math.random()*2-1; s.buffer = b; s.loop = true; f.type = 'bandpass'; f.Q.value = 7; g.gain.setValueAtTime(0,t); let z = t; for(let i=0;i<5+wahn*2;i++){ const n = .07+Math.random()*.12; f.frequency.setValueAtTime(500+Math.random()*1300,z); g.gain.linearRampToValueAtTime(.05+wahn*.012,z+n*.4); g.gain.linearRampToValueAtTime(.004,z+n); z += n; } g.gain.linearRampToValueAtTime(0,z+.05); s.connect(f).connect(g); hin(g,Math.random()*1.6-.8); s.start(t); s.stop(z+.1); };
    // Ferner Eulenruf: hu-huu
    const eule = t => [[0,.22],[.42,.7]].forEach(([d,n]) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(400,t+d); o.frequency.linearRampToValueAtTime(365,t+d+n); g.gain.setValueAtTime(0,t+d); g.gain.linearRampToValueAtTime(.035,t+d+n*.3); g.gain.linearRampToValueAtTime(0,t+d+n); o.connect(g); hin(g,.5); o.start(t+d); o.stop(t+d+n); });
    const trommel = (t,l) => { for(const [f,z,v] of [[120,.32,1],[260,.09,.45]]){ const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*.42,t+z); g.gain.setValueAtTime(l*v,t); g.gain.exponentialRampToValueAtTime(.0001,t+z*1.5); o.connect(g); hin(g); o.start(t); o.stop(t+z*1.5); } };
    // Summender Männerchor: verstimmte Sägezähne durch einen O-förmigen Filter
    const chor = (ak,t,d) => { const f = a.createBiquadFilter(), g = a.createGain(); f.type = 'lowpass'; f.frequency.value = 520; f.Q.value = 3; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.055,t+d*.35); g.gain.linearRampToValueAtTime(0,t+d*1.1); f.connect(g); hin(g); [ak[0],ak[1],ak[0]+12].forEach((m,i) => [-6,7].forEach(c => { const o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = c+i*2; o.connect(f); o.start(t); o.stop(t+d*1.1); })); };
    const natur = (t,d) => {
      for(let z = t+Math.random(); z < t+d; z += .9+Math.random()*1.6){ const p = Math.random() < .5 ? -.7 : .6; for(let i=0;i<4;i++) pieps(4100+p*200,z+i*.055,.035,.009,p); }
      if(Math.random() < .55){ const z = t+Math.random()*d*.6, f = 150+Math.random()*70; for(let i=0;i<9;i++) pieps(f*(1+i*.02),z+i*.032,.03,.05,-.3,'square'); }
    };
    // Die Begleitung macht den Charakter: Wiegenlied, Walzer, treibender Tanz oder schwerer Bossmarsch
    const BEGLEITUNG = {
      wiege(ak,i,q,t,ruhig){ if(i%2 === 0) brumm(t,q*6); [0,1,2,3,2,1].forEach((k,n) => { if(n && Math.random() < .18) return; zupf(ak[k], t+n*q/2*ruhig+Math.random()*.018, n ? .13 : .24, -.25); }); },
      tag(ak,i,q,t){ if(i%2 === 0) brumm(t,q*6); [0,2,3,1,3,2].forEach((k,n) => { if(n && Math.random() < .22) return; zupf(ak[k]+(k > 1 ? 12 : 0), t+n*q/2+Math.random()*.015, n ? .1 : .22, -.25); }); },
      wild(ak,i,q,t){ if(i%2 === 0) brumm(t,q*6,4/3); [0,1,3,2].forEach((k,n) => { if(n && Math.random() < .3) return; zupf(ak[k], t+[0,1,1.5,2.5][n]*q+Math.random()*.02, n ? .12 : .24, -.25); }); },
      moor(ak,i,q,t,ruhig,wahn){ if(i%2 === 0) brumm(t,q*6,1.5*(wahn > 2 ? .97 : 1)); [0,1,3].forEach((k,n) => { if(n && Math.random() < .35) return; zupf(ak[k], t+[0,1.5,2.25][n]*q+Math.random()*.03, n ? .11 : .22, -.25); }); if(wahn > 0) chor(ak,t,q*3); if(wahn > 1 && Math.random() < .3+wahn*.1) murmeln(t+Math.random()*q,wahn); },
      tief(ak,i,q,t){ if(i%2 === 0) brumm(t,q*6,1); [0,1,2,3].forEach((k,n) => { if(n && Math.random() < .3) return; zupf(ak[k]+(n%2 ? 24 : 12), t+n*q*.75+Math.random()*.03, n ? .1 : .2, n%2 ? .35 : -.35); }); if(Math.random() < .3) zupf(ak[3]+24, t+q*2.5, .06, .3); },
      walzer(ak,i,q,t){ if(i%2 === 0) brumm(t,q*6); zupf(ak[0],t,.24,-.25); [1,2].forEach(n => { zupf(ak[2],t+n*q,.09,-.25); zupf(ak[3],t+n*q+.02,.09,-.2); }); if(Math.random() < .4) zupf(ak[1]+12,t+2.5*q,.09,-.25); },
      treib(ak,i,q,t){ brumm(t,q*4); [0,1,2,0,1,2,0,2].forEach((k,n) => zupf(ak[k], t+n*q/2+Math.random()*.008, k ? .13 : .32, -.25)); },
      boss(ak,i,q,t){ chor(ak,t,q*4); if(i%2 === 0) brumm(t,q*8,.5); [[0,.5],[1.5,.28],[2,.42],[3,.3],[3.5,.36]].forEach(([n,l]) => trommel(t+n*q,l)); [0,.75,1.5,2,2.75,3.5].forEach(n => { zupf(ak[0],t+n*q,.26,-.25); if(n === 0 || n === 2) zupf(ak[1],t+n*q+.012,.2,.2); }); }
    };
    // Spielt einen Takt ab t und gibt seine Länge zurück
    function takt(S, teil, wer, i, t){
      const [m,b] = TEIL[teil], q = S.schlag, ton = m.split('|')[i].trim(), ak = AKKORD[b.split(' ')[i]], d = laenge(S,teil,i)*q, sanft = !S.art, tief = S.art === 'boss', ruhig = sanft && i === m.split('|').length-1 ? 1.06 : 1;
      const drumrum = S.art === 'tag' ? vogel : S.art === 'tief' ? (t,d) => { for(let i=0;i<2;i++) if(Math.random() < .6) zupf([81,84,88,93][Math.floor(Math.random()*4)], t+Math.random()*d, .05, Math.random()-.5); } : S.art === 'wild' || S.art === 'moor' ? (t,d) => { natur(t,d); if(Math.random() < .35) eule(t+Math.random()); } : natur;
      if(!ak){ drumrum(t,d); return d; }
      if(sanft && teil === 'v' || S.art === 'tag' && teil === 'o' || S.art === 'wild' && teil === 'r' || S.art === 'moor' && teil === 'u' || S.art === 'tief' && teil === 'w') drumrum(t,d);
      BEGLEITUNG[S.art || 'wiege'](ak,i,q,t,ruhig,S.wahn);
      let z = t; if(ton !== '-') for(const x of ton.split(' ')){
        const [name,l] = x.split(':'), n = midi(name), s = l*q*ruhig;
        if(wer !== 'floete'){ if((sanft || S.art === 'walzer') && l >= 1 && Math.random() < .16 && LEITER.includes(n)){ zupf(LEITER[LEITER.indexOf(n)+1],z,.2,.1); zupf(n,z+.09,.42,.1); } else zupf(n, z+Math.random()*.015, tief ? .5 : .42, .1); if(l >= 3 || tief) zupf(n-12,z+(tief ? .01 : q),tief ? .34 : .16,.1); }
        if(wer !== 'gusli') floete(tief && n < 69 ? n+12 : n, z+.02, s, wer === 'beide' ? .07 : .13, S.wahn > 1 ? (Math.random()-.5)*S.wahn*22 : 0); // im Moor wird die Flöte mit der Zeit schief
        if(S.wahn > 2 && wer !== 'gusli') floete(n+(S.wahn > 3 ? 1 : 12), z+q*.5, s, .035, 30);
        z += s;
      }
      return d*ruhig;
    }
    return {aus, takt, wechsel};
  }

  let a, sp, ort = null, uhr, naechst = 0, still = false, zuletzt;
  const plane = () => { const S = STUECK[ort]; if(!S) return; naechst = Math.max(naechst,a.currentTime+.1); while(naechst < a.currentTime+1.2){ const [teil,wer] = S.folge[S.n%S.folge.length].split(':'); naechst += sp.takt(S,teil,wer,S.i,naechst); if(++S.i >= TEIL[teil][0].split('|').length){ S.i = 0; S.n++; } } };
  const stopp = () => { clearInterval(uhr); uhr = null; if(a) a.suspend(); };
  function stelle(){
    const soll = !still && !document.hidden && STUECK[ort]; clearTimeout(zuletzt);
    if(!soll){ if(!uhr) return; if(document.hidden) return stopp(); sp.aus.gain.setTargetAtTime(0,a.currentTime,.35); zuletzt = setTimeout(stopp,1500); return; }
    try {
      if(!a){ a = new AudioContext(); sp = spieler(a); sp.wechsel(STUECK[ort].laut); sp.aus.gain.value = 0; }
      a.resume(); sp.aus.gain.cancelScheduledValues(a.currentTime); sp.aus.gain.setTargetAtTime(1.3,a.currentTime,.6);
      if(!uhr){ plane(); uhr = setInterval(plane,300); }
    } catch {} // ohne Ton spielt sich das Spiel trotzdem
  }
  document.addEventListener('visibilitychange', stelle);
  Object.values(STUECK).forEach(S => S.n = S.i = 0);
  return {wahn(n){ STUECK.moor.wahn = n; }, ort(x){
    x = LIED[x] || x; if(x === ort) return; const neu = STUECK[x]; ort = x;
    if(neu){ if(neu.laut) neu.n = neu.i = 0; if(sp){ sp.wechsel(neu.laut); naechst = 0; } } // Kampflieder beginnen vorn, die anderen spielen weiter
    stelle();
  }, stumm(x){ still = x; stelle(); }, STUECK, TEIL, spieler};
})();
