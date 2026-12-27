/* Geräusche: alles im Gerät erzeugt. Laut.spiel(name) für Handlungen, Laut.quak(id) für Froschstimmen. */
const Laut = (() => {
  let a, aus, ziel, rauschen; const zuletzt = {};
  function bau(ctx){
    a = ctx; aus = a.createDynamicsCompressor(); aus.threshold.value = -12; aus.ratio.value = 6; // Sanfte Sättigung statt Übersteuern; ihre Obertöne machen tiefe Schläge auch auf Handylautsprechern hörbar
    const w = a.createWaveShaper(); w.curve = Float32Array.from({length:1025}, (_,i) => Math.tanh((i/512-1)*3)); const vor = a.createGain(); vor.gain.value = 1/3; aus.connect(vor).connect(w).connect(a.destination);
    rauschen = a.createBuffer(1,a.sampleRate,a.sampleRate); const d = rauschen.getChannelData(0); for(let i=0;i<d.length;i++) d[i] = Math.random()*2-1;
  }
  const pegel = l => { ziel = a.createGain(); ziel.gain.value = l; ziel.connect(aus); };
  const z = (v,s=.08) => v*(1-s+Math.random()*2*s); // kleine Schwankung, damit nichts zweimal gleich klingt
  const huelle = (t,d,l,an) => { const g = a.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(l,t+Math.min(an,d/2)); g.gain.exponentialRampToValueAtTime(.0005,t+d); g.connect(ziel); return g; };
  // Ton, der von f0 nach f1 gleitet
  const ton = (t,f0,f1,d,l,typ='sine',an=.006) => { const o = a.createOscillator(); o.type = typ; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+d); o.connect(huelle(t,d,l,an)); o.start(t); o.stop(t+d); };
  // Gefiltertes Rauschen: Gras, Zischen, Wind, Holz
  const rausch = (t,f0,f1,d,l,q=1,typ='bandpass',an=.01) => { const s = a.createBufferSource(), f = a.createBiquadFilter(); s.buffer = rauschen; s.loop = true; f.type = typ; f.Q.value = q; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+d); s.connect(f).connect(huelle(t,d,l,an)); s.start(t,Math.random()*.9); s.stop(t+d); };
  const glocke = (t,f,l,d=.7) => { ton(t,f,f,d,l); ton(t,f*2.01,f*2.01,d*.5,l*.25); };
  const blase = (t,l=.1) => { const f = 180+Math.random()*260; ton(t,f,f*2.1,.07+Math.random()*.05,l,'sine',.015); };
  const knurr = (t,f0,f1,d,l,rate,formant) => stimme(t,{typ:'sawtooth',f:f0,f2:f1,d,rate,formant,q:1.2},l);

  /* Froschstimme: Grundton mit Mundfilter, in Knatterstöße (rate je Sekunde) zerhackt. Ohne rate ist es ein glatter Ruf. */
  function stimme(t, {typ='sawtooth',f,f2=f,d,rate=0,rate2=rate,formant,q=4,wackel=0}, l){
    const o = a.createOscillator(), b = a.createBiquadFilter(), g = a.createGain(); o.type = typ; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f2,t+d);
    b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(formant || f,t); b.frequency.linearRampToValueAtTime((formant || f)*1.15,t+d*.4); b.frequency.linearRampToValueAtTime((formant || f)*.95,t+d);
    if(wackel){ const w = a.createOscillator(), wt = a.createGain(); w.frequency.value = 6; wt.gain.value = f*wackel; w.connect(wt).connect(o.frequency); w.start(t); w.stop(t+d); }
    g.gain.setValueAtTime(0,t); let x = 0;
    if(!rate){ g.gain.linearRampToValueAtTime(l,t+d*.25); g.gain.linearRampToValueAtTime(l*.8,t+d*.6); g.gain.linearRampToValueAtTime(0,t+d); }
    else while(x < d){ const p = Math.min(d-x, 1/(rate+(rate2-rate)*x/d)), h = l*Math.min(1,.4+x/d*3,(d-x)/d*4); g.gain.linearRampToValueAtTime(h,t+x+p*.25); g.gain.linearRampToValueAtTime(h*.08,t+x+p*.95); x += p; }
    if(rate) g.gain.linearRampToValueAtTime(0,t+d+.01);
    o.connect(b).connect(g).connect(ziel); o.start(t); o.stop(t+d+.02);
  }
  // n Rufe im Abstand p; die echten Arten rufen ungefähr so, die drei Sagenfrösche sind erfunden. l gleicht die Lautstärke an.
  const QUAK = {
    teich:   {n:2, p:.3,  l:1.71, f:210, f2:250, d:.22, rate:48, formant:1050},
    laub:    {n:4, p:.17, l:2.14, f:300, f2:330, d:.11, rate:75, formant:2100},
    unke:    {n:2, p:.62, l:0.25, f:500, f2:460, d:.4, typ:'sine', q:1},
    see:     {n:6, p:.1,  l:2.91, f:190, f2:160, d:.075, rate:60, formant:1300, fall:.94},
    gras:    {n:1, p:1,   l:2.78, f:95,  f2:85,  d:.75, rate:26, formant:430},
    klein:   {n:1, p:1,   l:1.85, f:330, f2:380, d:.5, rate:42, formant:2400},
    spring:  {n:5, p:.13, l:1.76, f:170, f2:215, d:.06, formant:620, q:2},
    erd:     {n:3, p:.27, l:1.19, f:420, f2:520, d:.13, formant:900, q:2, typ:'triangle'},
    knob:    {n:3, p:.21, l:2.38, f:120, f2:95,  d:.07, formant:520, q:2},
    kreuz:   {n:1, p:1,   l:1.73, f:260, f2:275, d:.8, rate:32, formant:1650},
    geburt:  {n:1, p:1,   l:0.21, f:1320, f2:1300, d:.2, typ:'sine', q:1},
    gelb:    {n:3, p:.33, l:0.23, f:610, f2:570, d:.19, typ:'sine', q:1},
    moor:    {n:4, p:.16, l:0.66, f:210, f2:430, d:.09, typ:'sine', q:1},
    rusalka: {n:2, p:.34, l:0.17, f:660, f2:880, d:.36, typ:'sine', q:1, wackel:.03, fall:1.19},
    domowoi: {n:2, p:.42, l:2.19, f:70,  f2:58,  d:.34, rate:17, formant:300, q:2},
    glimm:   {n:3, p:.24, l:0.17, f:980, f2:1310, d:.3, typ:'sine', q:1, wackel:.02, fall:.84},
    smej:    {n:3, p:.3,  l:1.92,  f:95,  f2:120, d:.26, rate:22, formant:520, fall:1.25},
    feuer:   {n:3, p:.18, l:0.16,  f:880, f2:1240, d:.2, typ:'sine', q:1, fall:1.12},
    wodja:   {n:1, p:1,   l:2.76,  f:62,  f2:50,  d:1,   rate:9, formant:260},
    koscht:  {n:2, p:.4,  l:2.68,  f:150, f2:110, d:.3,  rate:14, formant:1500, q:6},
    wichor:  {n:1, p:1,   l:0.19,  f:520, f2:980, d:.7, typ:'sine', q:1, wackel:.05},
    bannik:  {n:2, p:.5,  l:1.98,  f:88,  f2:70,  d:.4, rate:20, formant:400, q:2},
    blick:   {n:2, p:.55, l:2.4,   f:74,  f2:62,  d:.45, rate:12, formant:480, q:4},
    glas:    {n:2, p:.22, l:0.17, f:1560, f2:1760, d:.14, typ:'sine', q:1},
    pfeil:   {n:7, p:.075, l:0.18, f:1180, f2:1330, d:.05, typ:'sine', q:1},
    tomate:  {n:3, p:.3,  l:1.9,  f:150, f2:128, d:.18, rate:38, formant:700},
    schubin: {n:2, p:.45, l:2.3,  f:84,  f2:70,  d:.36, rate:15, formant:360, q:2},
    herrin:  {n:2, p:.3,  l:0.18, f:740, f2:988, d:.3, typ:'sine', q:1, wackel:.02, fall:1.12},
    kiki:    {n:4, p:.12, l:1.9,  f:340, f2:290, d:.08, rate:50, formant:1700, fall:1.06},
    polew:   {n:2, p:.5,  l:2.2,  f:130, f2:150, d:.4, rate:24, formant:640},
    moros:   {n:1, p:1,   l:2.4,  f:110, f2:90,  d:.9, rate:12, formant:420, q:2},
    alko:    {n:4, p:.2,  l:0.17, f:784, f2:988, d:.22, typ:'sine', q:1, wackel:.03, fall:1.12},
    wij:     {n:1, p:1,   l:2.7,  f:52,  f2:44,  d:1.2, rate:7, formant:240},
    indrik:  {n:2, p:.5,  l:1.5,  f:196, f2:262, d:.4, formant:560, q:2, typ:'triangle'},
    polos:   {n:3, p:.26, l:2.1,  f:120, f2:104, d:.22, rate:30, formant:860, fall:.92},
    licho:   {n:2, p:.55, l:2.2,  f:200, f2:140, d:.34, rate:18, formant:940, q:5},
    kolob:   {n:3, p:.16, l:1.3,  f:300, f2:400, d:.09, formant:820, q:2, typ:'triangle', fall:1.1},
    moosf:   {n:2, p:.36, l:1.81,  f:128, f2:150, d:.16, rate:30, formant:560, q:2},
    spuk:    {n:2, p:.4,  l:0.25, f:700, f2:470, d:.42, typ:'sine', q:1, wackel:.06, fall:.89},
    regen:   {n:5, p:.14, l:0.72,  f:240, f2:190, d:.07, typ:'sine', q:1, fall:1.08},
    bolot:   {n:2, p:.6,  l:2.66,  f:66,  f2:88,  d:.5, rate:13, formant:300, q:2},
    leschi:  {n:1, p:1,   l:2.05, f:140, f2:190, d:.7, rate:11, rate2:34, formant:760, q:6}
  };

  const G = {
    // Fund, Belohnung
    lohn(t){ [523,659,784,1047].forEach((f,i) => ton(t+i*.11,f,f,.9,.09,'sine',.02)); },
    fund(t){ glocke(t,880,.06,.4); }, gold(t){ [1047,1319,1568,2093].forEach((f,i) => glocke(t+i*.06,f,.06,.5)); },
    staub(t){ [1568,2093,1760,2637,2349,3136,2794].forEach((f,i) => glocke(t+i*.055,z(f,.01),.05,.45)); rausch(t,5200,8200,.55,.035,.8,'bandpass',.12); },
    // Haustiere, Sterne und Reisig
    schnurr(t){ knurr(t,34,30,1.1,.5,26,240); knurr(t+.05,68,60,1,.25,26,420); }, wuff(t){ [0,.2].forEach(d => stimme(t+d,{f:310,f2:190,d:.12,rate:0,formant:760,q:1.4},.8)); }, kraehen(t){ [0,.26].forEach(d => knurr(t+d,z(420),330,.18,.5,62,1300)); },
    stern(t){ glocke(t,z(1760,.12),.08,.7); glocke(t+.07,z(2637,.08),.05,.6); }, klapper(t){ for(let i=0;i<5;i++) rausch(t+i*.09+Math.random()*.05,z(1500,.25),z(900),.03,.3,5); },
    glitzer(t){ [784,1175,988,1568,1319,2093,1760,2637].forEach((f,i) => glocke(t+i*.09,f,.07,1.1)); [392,587,784].forEach(f => ton(t+.75,f,f,1.4,.05,'sine',.2)); rausch(t,3800,8000,1.3,.03,.8,'bandpass',.4); },
    // Wiese und Unkraut
    sense(t){ rausch(t,z(2200),z(5200),.2,.16,.9,'bandpass',.07); }, rupf(t){ rausch(t,900,2600,.07,.22,1.5); ton(t,z(260),z(420),.07,.16,'triangle'); },
    zunge(t){ ton(t,z(320),z(980),.08,.13); ton(t+.1,z(900),z(300),.09,.1); }, dorn(t){ rausch(t,3800,2200,.035,.4,2); ton(t,z(1500),z(600),.05,.16,'triangle'); }, dick(t){ rausch(t,1200,700,.06,.35,2); ton(t,z(420),z(260),.08,.18,'triangle'); }, leer(t){ rausch(t,1400,700,.07,.08,1); },
    ranken(t){ rausch(t,900,250,.8,.3,.8); },
    // Stein
    zisch(t){ rausch(t,z(4200),z(3300),.2,.085,.7,'bandpass',.05); if(Math.random() < .3) blase(t,.05); }, brocken(t){ rausch(t,z(1100),z(400),.07,.3,3); ton(t,z(240),z(120),.06,.15,'triangle'); }, bruch(t){ for(let i=0;i<7;i++) rausch(t+i*.05*Math.random()*1.5,z(1300,.5),300,.12,.28,2); ton(t,130,50,.4,.4); },
    // Baumstumpf
    ast(t){ rausch(t,z(1700),z(700),.05,.38,2.5); ton(t,z(330),z(170),.07,.2,'triangle'); rausch(t+.05,z(2300),900,.03,.2,3); }, blatt(t){ rausch(t,z(3200),z(1800),.2,.12,.8,'bandpass',.06); },
    knarz(t){ knurr(t,90,60,.45,.3,22,700); }, treffer2(t){ ton(t,170,70,.16,.35); rausch(t,700,300,.09,.3,1.5); }, sturz(t){ ton(t,1250,210,.75,.09,'sine',.1); rausch(t,700,2600,.75,.1,1,'bandpass',.5); }, wumms(t){ ton(t,120,34,.55,.6); for(let i=0;i<6;i++) rausch(t+i*.035,z(1500,.4),350,.13,.34,2); },
    // Quelle: ein Ton je Symbol, dazu ein Tropfen
    quelle(t,i){ const f = [440,523.25,587.33,659.26,783.99][i]; glocke(t,f,.15,1); ton(t,f*.5,f*.5,.8,.06,'triangle'); blase(t+.02,.04); }, falsch(t){ ton(t,247,220,.35,.12,'triangle'); ton(t+.02,233,205,.35,.1,'triangle'); },
    // Kessel, Brauen, Nähen
    blubb(t){ for(let i=0;i<1+Math.random()*3;i++) blase(t+i*.13+Math.random()*.08,.05); }, ruehr(t){ blase(t,.09); rausch(t,500,900,.22,.06,1,'bandpass',.08); }, plumps(t){ ton(t,150,420,.14,.3,'sine',.01); rausch(t,900,500,.2,.14,.8); blase(t+.17,.1); },
    schnitt(t){ rausch(t,z(3600),2400,.05,.22,1.5); ton(t+.03,z(300),z(180),.06,.25,'triangle'); }, schael(t){ rausch(t,z(1300),z(3000),.2,.24,2,'bandpass',.07); }, stich(t){ ton(t,z(1500),z(2100),.04,.07); rausch(t+.03,2600,1800,.07,.08,1.5); },
    // Kampf: Treffer und Zustände
    wusch(t){ rausch(t,700,2400,.17,.16,1,'bandpass',.07); }, treffer(t){ ton(t,z(210),z(75),.13,.42); rausch(t,z(1500),500,.08,.34,1); }, wucht(t){ ton(t,z(150),z(42),.28,.55); rausch(t,1100,250,.18,.4,.8); },
    heil(t){ [659,784,988].forEach((f,i) => glocke(t+i*.07,f,.07,.5)); }, weg(t){ ton(t,520,130,.32,.18,'triangle'); rausch(t+.05,2400,600,.35,.12,.8); }, schluck(t){ ton(t,z(240),z(620),.07,.22); ton(t+.1,z(480),z(130),.13,.28); }, schwach(t){ stimme(t,{f:180,f2:95,d:.55,rate:20,formant:520},.7); },
    niederlage(t){ [440,392,330,220].forEach((f,i) => ton(t+i*.24,f,f*.985,.7,.12,'triangle',.03)); },
    // Fähigkeiten
    sprung(t){ ton(t,170,620,.2,.2,'triangle'); rausch(t+.05,600,2200,.18,.14,1); }, gesang(t){ [392,494,587,784].forEach((f,i) => ton(t+i*.1,f,f*1.01,.55,.085,'sine',.06)); }, schlaf(t){ [784,659,587,440].forEach((f,i) => ton(t+i*.15,f,f*.98,.55,.08,'sine',.08)); },
    irr(t){ for(let i=0;i<4;i++) ton(t+i*.11,440+i*60,440+i*60+(i%2 ? -170 : 190),.24,.09,'sine',.05); }, laubwirbel(t){ for(let i=0;i<5;i++) rausch(t+i*.07,z(2500,.3),z(4200,.3),.16,.13,1); }, gift(t){ rausch(t,3800,2400,.4,.12,.8,'bandpass',.08); for(let i=0;i<4;i++) blase(t+i*.08,.12); }, schild(t){ [220,330,440].forEach(f => ton(t,f,f,.6,.1,'triangle',.02)); rausch(t,1600,2600,.1,.12,2); },
    wasser(t){ rausch(t,500,1700,.42,.32,.8,'bandpass',.14); for(let i=0;i<5;i++) blase(t+.1+i*.06,.09); }, feuer(t){ rausch(t,300,900,.6,.24,.7,'bandpass',.15); for(let i=0;i<8;i++) rausch(t+Math.random()*.6,z(3200,.3),2000,.02,.28,2); }, wurzel(t){ knurr(t,70,110,.5,.5,16,480); rausch(t+.35,900,400,.12,.28,2); }, sand(t){ rausch(t,2300,900,.5,.24,.6,'bandpass',.1); }, stink(t){ rausch(t,420,240,.55,.34,1.2,'bandpass',.18); ton(t,130,90,.35,.14,'sawtooth',.05); }, licht(t){ [880,1109,1319,1760].forEach((f,i) => glocke(t+i*.05,f,.06,.9)); },
    mond(t){ [440,554,659,880,1109,1319].forEach((f,i) => glocke(t+i*.09,f,.075,1.4)); rausch(t,1500,6000,1,.07,.8,'bandpass',.5); }, trank(t){ glocke(t,1760,.07,.2); [0,.11,.22].forEach(d => ton(t+.12+d,260+d*300,430+d*300,.09,.2)); },
    // Tiefes Nebelmoor und Baumkrone
    storch(t){ for(let i=0;i<9;i++){ rausch(t+i*.062,z(1900,.12),1100,.03,.36,4); ton(t+i*.062,z(520,.1),340,.03,.14,'triangle'); } }, fmaus(t){ [0,.09,.17].forEach(d => ton(t+d,z(2300),z(3000),.05,.1,'sine',.01)); }, nebling(t){ rausch(t,500,1500,1.1,.3,6,'bandpass',.5); ton(t,196,185,1.2,.12,'sine',.4); ton(t+.05,208,196,1.2,.1,'sine',.4); },
    milbe(t){ for(let i=0;i<6;i++) rausch(t+i*.04,z(2900,.2),2100,.02,.32,3); }, wespe(t){ stimme(t,{f:210,f2:250,d:.5,rate:95,formant:1500,q:1.5},.5); }, wanze(t){ rausch(t,420,240,.3,.32,1.2,'bandpass',.08); ton(t+.05,190,120,.12,.2,'triangle'); }, schwest(t){ [0,.3].forEach(d => knurr(t+d,z(230),150,.26,.9,34,900)); ton(t,87,82,.9,.18,'triangle',.2); }, wiesel(t){ [0,.08,.2].forEach((d,i) => ton(t+d,z(1100+i*180),z(1500),.06,.12,'triangle',.01)); },
    // Fluss: Fische und der ohne Nummer
    stichling(t){ [0,.07].forEach(d => ton(t+d,z(900),z(1500),.05,.12,'triangle')); blase(t+.12,.08); }, blindfisch(t){ blase(t,.12); rausch(t+.05,300,700,.3,.24,1.2,'bandpass',.1); }, aal(t){ knurr(t,190,150,.4,.5,60,1300); }, hecht(t){ rausch(t,500,1500,.3,.3,1,'bandpass',.1); ton(t+.12,130,60,.35,.32,'triangle'); },
    stalker(t){ knurr(t,96,62,.9,.8,11,620); ton(t+.1,740,698,.7,.03,'sine',.2); }, rwels(t){ ton(t,70,38,.9,.4,'triangle',.15); rausch(t,240,520,.7,.3,1,'bandpass',.2); }, raal(t){ knurr(t,120,84,.8,.6,44,820); }, uralt(t){ ton(t,52,32,1.5,.42,'triangle',.3); rausch(t,180,360,1.3,.34,1.2,'bandpass',.4); },
    brumm(t){ knurr(t,104,92,.42,.55,15,430); knurr(t+.5,112,86,.5,.5,13,400); },
    // Gegner
    moskito(t){ stimme(t,{f:620,f2:760,d:.42,rate:55,formant:1900,q:1.5},.35); }, spinne(t){ for(let i=0;i<7;i++) rausch(t+i*.045,z(3400,.15),2600,.02,.34,3); }, schnecke(t){ rausch(t,350,900,.3,.3,2.5,'bandpass',.12); blase(t+.2,.15); }, regenwurm(t){ rausch(t,260,420,.4,.42,1.5,'bandpass',.12); knurr(t,60,75,.3,.35,14,260); }, schatten(t){ rausch(t,2200,350,.5,.2,5,'bandpass',.25); ton(t,300,140,.5,.13,'sine',.2); },
    jung(t){ [0,.13].forEach(d => ton(t+d,620,980,.09,.13,'sawtooth',.02)); }, fuchs(t){ [0,.19].forEach(d => stimme(t+d,{f:330,f2:210,d:.14,rate:0,formant:1000,q:1.5},.8)); }, binse(t){ [0,.13,.24].forEach((d,i) => stimme(t+d,{f:270-i*22,f2:210-i*18,d:.11,rate:0,formant:1150,q:2.5},.8)); rausch(t+.3,2600,5200,.16,.12,1.2); }, moder(t){ [0,.17,.3].forEach((d,i) => stimme(t+d,{f:170-i*12,f2:130-i*8,d:.15,rate:0,formant:620,q:2.5},.9)); for(let i=0;i<4;i++) blase(t+.3+i*.08,.1); }, raune(t){ for(let i=0;i<4;i++) rausch(t+i*.12,1400+i*300,900,.16,.2,6,'bandpass',.05); ton(t,392,370,.6,.05,'sine',.2); }, trug(t){ ton(t,520,480,.5,.07,'sine',.2); ton(t+.05,533,470,.5,.06,'sine',.2); },
    tausend(t){ knurr(t,58,40,1,1,13,340); ton(t,82,55,1,.3,'triangle',.2); ton(t+.1,622,587,.8,.03,'sine',.3); }, grollen(t){ ton(t,70,38,1.8,.45,'triangle',.4); ton(t+.1,74,41,1.7,.3,'triangle',.5); rausch(t,260,120,1.8,.4,1.5,'bandpass',.5); },
    wutfuchs(t){ knurr(t,120,85,.55,.9,26,700); stimme(t+.35,{f:360,f2:240,d:.16,rate:0,formant:1100,q:1.5},.8); }, wutjung(t){ [0,.12].forEach(d => ton(t+d,520,840,.1,.13,'sawtooth',.02)); knurr(t+.05,170,140,.3,.4,30,900); }, wolf(t){ knurr(t,68,44,.8,1,19,300); rausch(t+.1,900,300,.6,.16,3,'bandpass',.25); }, welpe(t){ [0,.12].forEach(d => stimme(t+d,{f:420,f2:300,d:.1,rate:0,formant:1100,q:2},.7)); }, dachs(t){ knurr(t,75,58,.65,1,27,380); },
    fleder(t){ [0,.07,.15].forEach(d => ton(t+d,z(3100),z(4300),.05,.09,'sine',.01)); rausch(t+.05,900,2600,.2,.14,1,'bandpass',.06); }, maulwurf(t){ knurr(t,110,82,.4,.8,24,620); rausch(t+.15,500,260,.3,.3,1.2,'bandpass',.1); }, hspinne(t){ for(let i=0;i<9;i++) rausch(t+i*.04,z(4200,.12),3200,.018,.3,3); ton(t+.1,520,300,.3,.05,'sine',.1); }, assel(t){ for(let i=0;i<8;i++) rausch(t+i*.05,z(1900,.2),1300,.025,.32,3); }, kassel(t){ for(let i=0;i<6;i++) glocke(t+i*.05,z(1700,.2),.05,.25); }, kwurm(t){ knurr(t,52,36,1,1,12,300); [622,740,932].forEach((f,i) => glocke(t+.3+i*.1,f,.05,.6)); }, skoen(t){ [1245,1480,1865].forEach((f,i) => glocke(t+i*.08,f,.07,.9)); ton(t,2600,3300,.25,.05,'sine',.05); }, spiegel(t){ glocke(t,1568,.06,.5); }, glas(t){ for(let i=0;i<9;i++) glocke(t+i*.03,z(2400,.35),.05,.3); rausch(t,5200,3000,.3,.2,1.5); }, eule(t){ [0,.42,.6].forEach((d,i) => ton(t+d,i ? 370 : 392,i ? 330 : 350,i > 1 ? .5 : .22,.16,'sine',.05)); }, klang(t,i){ const f = [523,587,659,784,880][i||0]; glocke(t,f,.05,1.6); glocke(t+.02,f*2,.015,1.2); },
    egel(t){ rausch(t,420,1100,.22,.34,3,'bandpass',.1); ton(t+.2,300,120,.12,.2); }, raub(t){ for(let i=0;i<3;i++) rausch(t+i*.07,z(2600,.2),1500,.04,.36,3); ton(t+.2,420,190,.08,.22,'triangle'); }, moorschatten(t){ rausch(t,1500,240,.6,.24,5,'bandpass',.3); ton(t,220,98,.6,.15,'sine',.25); }, geist(t){ stimme(t,{f:170,f2:260,d:.16,rate:0,formant:700,q:3},.7); stimme(t+.2,{f:230,f2:150,d:.2,rate:0,formant:640,q:3},.7); },
    irrlicht(t){ [1175,1397,1760].forEach((f,i) => ton(t+i*.07,f,f*1.06,.3,.07,'sine',.04)); rausch(t,3000,5200,.35,.05,1,'bandpass',.12); }, reiher(t){ knurr(t,250,190,.42,1,38,1050); }, schnabel(t){ rausch(t,1800,5200,.07,.3,1,'bandpass',.03); rausch(t+.07,2600,1300,.04,.4,2); ton(t+.07,340,110,.08,.35,'triangle'); }, fluegel(t){ [0,.2].forEach(d => rausch(t+d,320,900,.2,.34,.9,'bandpass',.08)); },
    muhmen(t){ [0,.15,.27,.4,.5].forEach((d,i) => stimme(t+d,{f:250-i*14,f2:200-i*12,d:.1,rate:0,formant:900+i%2*350,q:2.5},.7)); }, macht(t){ ton(t,98,65,1.3,.3,'triangle',.3); ton(t+.1,104,69,1.2,.2,'triangle',.3); rausch(t,900,240,1.1,.12,4,'bandpass',.4); },
    heulen(t){ ton(t,330,620,.45,.17,'triangle',.15); ton(t+.42,620,380,.75,.17,'triangle',.05); }, wirbel(t){ [0,.13,.26].forEach(d => rausch(t+d,600,2600,.18,.22,1,'bandpass',.07)); }, biss(t){ [0,.09].forEach(d => { rausch(t+d,2400,900,.035,.42,2); ton(t+d,260,130,.05,.28,'triangle'); }); }, pranke(t){ knurr(t,85,60,.35,.9,30,420); rausch(t+.06,900,3200,.15,.28,1); }, erdwurf(t){ ton(t,85,36,.6,.5,'sine',.05); for(let i=0;i<8;i++) rausch(t+.08+i*.045,z(700,.4),250,.1,.32,1.5); }
  };
  // Gemessener Ausgleich, damit alles so laut wirkt, wie es soll (Prüfskript: Zielpegel nach Gehör gewichtet)
  const STAERKE = {glitzer: 1.09, staub: 1.4, fund: 3.75, gold: 1.73, sense: 2.78, rupf: 18.43, zunge: 4.6, dorn: 10.16, dick: 14.46, leer: 27.73, ranken: 4.32, zisch: 3.75, brocken: 18.81, bruch: 6.34, ast: 12.89, blatt: 4.53, knarz: 3.19, treffer2: 13.57, sturz: 1.35, wumms: 7.11, quelle: 2.43, falsch: 6.2, blubb: 2.58, ruehr: 6.13, plumps: 6.08, schnitt: 10.76, schael: 3.62, stich: 10.28, wusch: 8.6, treffer: 13.06, wucht: 7.75, heil: 1.53, weg: 4.36, schluck: 2.25, schwach: 2.18, niederlage: 2.29, sprung: 11.45, gesang: 1.76, schlaf: 2.08, irr: 2.63, laubwirbel: 4.34, gift: 3.32, schild: 4.04, wasser: 2.4, feuer: 3.46, wurzel: 2.4, sand: 2.11, stink: 4.9, licht: 1.36, mond: 1.22, trank: 3.92, moskito: 1.5, spinne: 3.95, schnecke: 3.97, regenwurm: 4.67, schatten: 2.98, jung: 3.88, fuchs: 1.26, dachs: 1.81, heulen: 2, wirbel: 5.08, biss: 5.34, pranke: 1.94, erdwurf: 5.85, egel: 4.5, fleder: 3.2, maulwurf: 2.2, hspinne: 4.2, assel: 5, kassel: 1.8, kwurm: 1.4, skoen: 1.4, spiegel: 2.2, glas: 2.6, eule: 1.9, klang: 1.3, raub: 3.51, moorschatten: 3.72, geist: 1.11, irrlicht: 1.42, reiher: 1.49, schnabel: 3.99, fluegel: 5.11, muhmen: 1.52, macht: 3.08, schnurr: 2.2, wuff: 0.76, kraehen: 1.09, stern: 1.34, klapper: 3.83, storch: 6.39, fmaus: 2.08, nebling: 2.96, milbe: 3.3, wespe: 1.76, wanze: 7.75, schwest: 1.7, wiesel: 2.68, stichling: 3.34, blindfisch: 6.9, aal: 2.21, hecht: 4.13, stalker: 2.69, rwels: 4.55, raal: 2.89, uralt: 5.95, brumm: 1.54};
  // Mindestabstand in Millisekunden, wo Geräusche sonst dutzendfach je Sekunde ausgelöst würden
  const ABSTAND = {sense:110, rupf:90, zisch:110, brocken:130, ruehr:230, fund:60, treffer:40, heil:60};
  function bereit(){
    try { if(!a) bau(new AudioContext()); if(a.state !== 'running' && !document.hidden) a.resume(); return !document.hidden; } catch { return false; } // ohne Ton spielt sich das Spiel trotzdem
  }
  const spiel = (name, x) => { const j = performance.now(); if(j-(zuletzt[name] ?? -1e9) < (ABSTAND[name] || 25) || !bereit()) return; zuletzt[name] = j; pegel(STAERKE[name] || 1); G[name](a.currentTime+.005, x); };
  const quak = (id, l=1) => { const q = QUAK[id]; if(!q || !bereit()) return; rufe(q,a.currentTime+.01,l); };
  const rufe = (q,t,l) => { pegel(l); const h = z(1,.04); for(let i=0;i<q.n;i++){ const k = h*(q.fall || 1)**i; stimme(t+i*q.p*z(1,.05), {...q, f:q.f*k, f2:q.f2*k}, q.l); } };
  document.addEventListener('visibilitychange', () => { if(a) document.hidden ? a.suspend() : a.resume(); });
  return {spiel, quak, G, QUAK, STAERKE, bau, pegel, rufe};
})();
