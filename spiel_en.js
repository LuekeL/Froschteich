/* Automatisch aus spiel.js gebaut (sprache/baue.js). Nicht von Hand ändern. */
(() => {
const $ = id => document.getElementById(id), app = $('app'), dlg = $('blatt');
const spielzeit = () => Date.now() + (st.versatz || 0); // der Dämmertrank stellt die Uhr am Teich vor
const HEUTE = () => uhr(spielzeit()).tag; // ein Spieltag
const warte = ms => new Promise(r => setTimeout(r, ms));
const DEKO = Object.keys(WARE).filter(k => WARE[k].art === 'deko');
const FERTIG = 99, STD = 36e5, KEY = 'froschteich1';

/* ---------- Spielstand ---------- */
// macht: was die Muhmen heimlich durch deinen Handel gewinnen; log merkt sich für später, was du ihnen gegeben hast
// phase: 0 ruhig, 1 Ritual, 2 Portal offen, 3 Portal zu (nur noch Vogelscheuchen), 4 Portal wieder offen; tot: besiegte Muhmen als Bits; film: gesehene Bildergeschichten
const MOORLEER = {pfad:0, macht:0, besuche:0, siege:0, buch:0, phase:0, tot:0, letzte:0, blicke:0, film:0, tief:0, storch:0, nebling:0, log:[]};
// Was der Elster gestohlen wurde. n: erledigte Teile, an: gerade angenommen, da: Fund für die Elster im Beutel, versuch: Siege über den Dachs, nacht/tag: wann zuletzt etwas geschah, tuer: Rätsel gelöst, siege: Schwester erlöst, handel: letzter Kauf bei ihr
const FLEER = {n:0, an:0, da:0, versuch:0, nacht:0, tag:0, tuer:0, siege:0, handel:0};
// Kristallhöhle. loch: 1 gerade gefunden, 2 bekannt; samen: 1 im Beutel, 2 gepflanzt (am Tag saat), 3 der Baum steht; licht: gelöste Geoden für das Tor
// rang: Siege ohne seltenen Frosch; seiten: gefundene, gelesen: entzifferte Notizen (die letzte am Tag lese); pech: Versuche ohne Notiz
const HLEER = {fremd:0, loch:0, da:0, samen:0, saat:0, licht:0, siege:0, wurm:0, spiegel:0, rang:0, boden:0, seiten:0, gelesen:0, lese:0, pech:0, film:0, lore:0, geoden:0};
// Haustiere. da: eingezogene, wer: das Begleittier, kost: getragenes Kostüm, schrank: genähte Kostüme, tag/fund: Morgengabe, futter/abend: Katze anlocken
const TLEER = {da:{}, wer:'', name:{}, kost:{}, schrank:[], tag:0, fund:null, futter:0, abend:0};
// Teleskop. staub: Sternenstaub, fertig: vollendete Sternbilder, linie: gezogene Linien im nächsten, nacht: letzte benutzte Nacht + 1
const SLEER = {staub:0, fertig:0, linie:0, nacht:0};
const ZLEER = Object.fromEntries(Object.keys(ZUTAT).map(k => [k,0])), zahl = x => Math.max(0, Math.floor(+x) || 0);
// Der verborgene Fluss, siehe dort
const FLUSS0 = {da:0, pech:0, siege:0, tuer:0, nr:0, lohn:0, strich:0, t:0, sicht:0, tag:0, wo:0, akt:0, spur:0, ankh:0, gabe:0, hutte:0};
const flussNeu = () => ({...FLUSS0, name:'', sattel:['rot'], sitzt:'rot', hab:[], moebel:{}});
const neu = () => { const grid = Array(56).fill('.'); [16,17,18,23,24,25].forEach(i => grid[i]='w');
  const wild = [['unkraut',1],['unkraut',5],['unkraut',13],['unkraut',28],['unkraut',53],['stumpf',11],['stumpf',36],['fels',44]].map(([a,c]) => ({a,c}));
  return {v:1, t:0, staub:40, lager:{seerose:0,zaun:1,stein:1}, bretter:0, knochen:{}, tut:0, hind:wild, wuchs:0, wartend:[], grid, put:[{id:'laterne',c:29,s:0}], frogs:[], seen:[], ing:{...ZLEER, kraut:4, pilz:2}, rezepte:[], traenke:{}, versuche:[], wirkt:{}, versatz:0, pack:null, futter:null, moor:{...MOORLEER}, zaun:[], klotz:0, klotzpech:0, figur:{frosch:0, stern:0, muhme:0}, fluss:flussNeu(), formen:1, lehre:0, zauber:{}, zucht:{stufe:{}, leer:{}}, brut:null, baum:{}, skill:'mond', kessel:1, hoehle:{...HLEER}, tiere:structuredClone(TLEER), sterne:{...SLEER}, kbuch:{}, kat:{}, blut:0, fall:{...FLEER, stein:null}, becken:1, brut2:null, brut3:null, tief:null, filin:0, fund:{}, museum:{}, voll:0, nachzucht:1, spindel:0, rekord:0, glitzer:{}, finster:0, kristall:0, anz:{}, kann:{}, zst:{kreis:1,stern:0,salz:0}, altar:1, koeder:[], pech:0, zaehl:{schatten:0,wiesen:0,kaempfe:0,zucht:0,dachs:0,wut:0}, ziele:[], wuensche:[], erfuellt:0, kleid:{kopf:'rottuch',kleid:'pflaume',hals:'halstuch',stab:'kristallstab'}, schrank:['rottuch','pflaume','halstuch','kristallstab'], trank:2, signs:['kreis'], groggy:{}, team:[], last:Date.now(), besuch:null, naechst:Date.now()+STD/3, hag:{}, ruf:0, elster:null, wild:null, run:null, siege:0, raster:true, tipp:0}; };
const BK = ['brut','brut2','brut3']; // ein Gelege je Zuchtbecken
const tierName = s => typeof s === 'string' ? s.replace(/[^\p{L}\p{N} '-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14) : '';
const istZaun = id => id === 'zaun' || id === 'xzaun';
// Unvollständige oder fremde Stände dürfen das Spiel nicht zum Absturz bringen.
function pruefe(x){
  if(!x || x.v !== 1 || !Array.isArray(x.grid) || !x.grid.length || x.grid.length % STUECK || x.grid.length > 5*STUECK) return null;
  const n = {...neu(), ...structuredClone(x)};
  if(x.tut === undefined){ n.tut = FERTIG; if(!x.hind) n.hind = []; } // Stände von vor dem Tutorial
  n.frogs = n.frogs.filter(f => FROSCH[f]); n.team = n.team.filter(f => n.frogs.includes(f));
  if(!x.anz){ // Stand aus der ersten Version: Zutaten verdoppeln, weil Funde und Rezepte sich verdoppelt haben
    n.anz = {}; n.ing = {kraut:(+x.ing?.kraut||0)*2, pilz:(+x.ing?.pilz||0)*2};
    n.zst = {kreis:1, stern:n.signs.includes('stern') ? 1 : 0}; n.neuigkeit = 1;
    if(!n.lager.stein && !n.put.some(d => d.id === 'stein')) n.lager.stein = 1;
    if(n.zst.stern) n.lager.sternstein = 1;
  }
  n.frogs.forEach(f => n.anz[f] = Math.max(1, +n.anz[f] || 0));
  if(x.anz && !x.knochen) n.neuigkeit = 2;
  else if(x.knochen && x.tut === undefined) n.neuigkeit = 3;
  else if(x.anz && x.elster === undefined && n.tut >= FERTIG) n.neuigkeit = 4;
  else if(x.anz && x.wild === undefined && n.tut >= FERTIG) n.neuigkeit ??= 5;
  else if(x.anz && x.rezepte === undefined && n.tut >= FERTIG) n.neuigkeit ??= 6;
  else if(x.anz && x.futter === undefined && n.tut >= FERTIG) n.neuigkeit ??= 7;
  else if(x.anz && x.moor === undefined && n.tut >= FERTIG) n.neuigkeit ??= 8;
  else if(x.anz && x.formen === undefined && n.tut >= FERTIG) n.neuigkeit ??= 9;
  else if(x.anz && x.lehre === undefined && n.tut >= FERTIG) n.neuigkeit ??= 10;
  else if(x.anz && x.zauber === undefined && n.tut >= FERTIG) n.neuigkeit ??= 11;
  else if(x.anz && x.zucht === undefined && n.tut >= FERTIG) n.neuigkeit ??= 12;
  else if(x.anz && x.spindel === undefined && n.tut >= FERTIG) n.neuigkeit ??= 13;
  else if(x.anz && x.baum === undefined && n.tut >= FERTIG) n.neuigkeit ??= 14;
  else if(x.anz && x.hoehle === undefined && n.tut >= FERTIG) n.neuigkeit ??= 15;
  else if(x.anz && x.tiere === undefined && n.tut >= FERTIG) n.neuigkeit ??= 16;
  else if(x.anz && x.becken === undefined && n.tut >= FERTIG) n.neuigkeit ??= 17;
  else if(x.anz && x.fall === undefined && n.tut >= FERTIG) n.neuigkeit ??= 18;
  else if(x.anz && x.klotz === undefined && n.tut >= FERTIG) n.neuigkeit ??= 19;
  else if(x.anz && x.fluss === undefined && n.tut >= FERTIG) n.neuigkeit ??= 20;
  // zucht: Stufen je Art und Fehlversuche je Art oder Paar; glitzer: gefundene Glitzerarten, true heißt sichtbar
  const Z = n.zucht && typeof n.zucht === 'object' ? n.zucht : {}, nurArten = (o, f) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k]) => FROSCH[k]).map(([k,v]) => [k, f(v)]));
  n.zucht = {stufe:nurArten(Z.stufe, v => Math.min(5, zahl(v))), leer:nurArten(Z.leer, zahl)}; n.glitzer = nurArten(n.glitzer, Boolean);
  n.becken = Math.max(1, Math.min(BK.length, zahl(n.becken)));
  BK.forEach(k => { const B = n[k]; if(!FROSCH[B?.a] || !FROSCH[B.b] || !(B.t > 0)) n[k] = null; else if(B.k) B.k = EIPREIS; });
  n.zaehl = {...neu().zaehl, ...n.zaehl}; for(const k in n.zaehl) n.zaehl[k] = zahl(n.zaehl[k]);
  if(x.zaehl?.zucht === undefined) n.zaehl.zucht = [...Object.values(n.zucht.stufe), ...Object.values(n.zucht.leer)].reduce((a,b) => a+b, 0); // vorher ungezählt, aber daran ablesbar
  // Vor 0.7.2 fehlten in der Zählung alle Paare, aus denen nichts werden konnte. Wer nachweislich gezüchtet hat, bekommt den Besuch der Muhmen
  if(x.nachzucht === undefined && (n.zaehl.zucht || n.brut)) n.zaehl.zucht = Math.max(2, n.zaehl.zucht); n.nachzucht = 1;
  n.spindel = zahl(n.spindel); n.rekord = zahl(n.rekord);
  n.lehre = zahl(n.lehre);
  n.baum = Object.fromEntries(Object.keys(BAUM).map(a => [a, Math.min(BAUM[a].s.length, zahl(n.baum?.[a]))])); if(!SKILL[n.skill]) n.skill = 'mond';
  n.finster = zahl(n.finster);
  n.zst = Object.fromEntries(['kreis','stern','salz'].map(z => [z, Math.min(5, zahl(n.zst?.[z]))])); n.zst.kreis ||= 1;
  { const f = n.fall && typeof n.fall === 'object' ? n.fall : {}; n.fall = {...Object.fromEntries(Object.keys(FLEER).map(k => [k, zahl(f[k])])), stein:pGueltig(f.stein) ? f.stein : null}; n.fall.n = Math.min(5, n.fall.n); }
  n.hoehle = Object.fromEntries(Object.keys(HLEER).map(k => [k, zahl(n.hoehle?.[k])])); if(x.hoehle === undefined && Object.values(n.baum).some(Boolean)) n.hoehle.samen = 3; // wer schon Knospen hat, behält seinen Baum
  n.kessel = Math.max(1, Math.min(KESSEL.length-1, zahl(n.kessel))); n.filin = zahl(n.filin); n.voll = zahl(n.voll);
  n.fund = Object.fromEntries(Object.entries(n.fund && typeof n.fund === 'object' ? n.fund : {}).filter(([k,v]) => (FUND[k] || k === 'knochen') && zahl(v)).map(([k,v]) => [k, zahl(v)])); n.museum = Object.fromEntries(Object.keys(FUND).filter(k => n.museum?.[k]).map(k => [k, 1]));
  n.moor = {...MOORLEER, ...n.moor}; for(const k in MOORLEER) if(k !== 'log') n.moor[k] = zahl(n.moor[k]); if(!Array.isArray(n.moor.log)) n.moor.log = [];
  if(!Array.isArray(n.wild?.hind) || !Array.isArray(n.wild.wuchs) || n.wild.boden?.length !== WILDBREIT*STUECK) n.wild = null;
  if(!Array.isArray(n.tief?.hind) || !Array.isArray(n.tief.wuchs) || n.tief.boden?.length !== WILDBREIT*STUECK) n.tief = null;
  n.ruf = rufPlus(+n.ruf || 0, 0);
  n.ing = Object.fromEntries(Object.keys(ZUTAT).map(k => [k, zahl(n.ing?.[k])]));
  n.rezepte = (Array.isArray(n.rezepte) ? n.rezepte : []).filter(k => TRANK[k]?.p); n.versuche = (Array.isArray(n.versuche) ? n.versuche : []).filter(v => typeof v === 'string' && !mische(v.split(':')[0].split('+'), []).rezept); // neue Rezepte dürfen nicht als Fehlversuch gelten
  if(!TRANK[n.futter?.k]?.futter) n.futter = null;
  n.traenke = Object.fromEntries(Object.keys(TRANK).filter(k => k !== 'trank' && zahl(n.traenke?.[k])).map(k => [k, zahl(n.traenke[k])]));
  n.wirkt = n.wirkt || {}; n.versatz = +n.versatz || 0;
  if(!Array.isArray(n.elster?.ware)) n.elster = null;
  else { n.elster.ware = n.elster.ware.filter(w => WARE[w?.k]); if(n.elster.geschenk !== 'knochen' && !WARE[n.elster.geschenk]) n.elster.geschenk = null; }
  n.hind = n.hind.filter(h => h && (HINDERNIS[h.a] || h.a === 'bau') && h.c >= 0 && h.c < n.grid.length); n.wartend = n.wartend.filter(f => FROSCH[f]);
  n.koeder = n.koeder.filter(k => WARE[k?.k]?.art === 'koeder');
  const s = neu(); n.schrank = [...new Set([...s.schrank, ...(Array.isArray(n.schrank) ? n.schrank : [])])].filter(k => KLEID[k]);
  for(const f in FACH) if(n.schrank.includes(n.kleid?.[f]) && KLEID[n.kleid[f]].s === f) s.kleid[f] = n.kleid[f];
  n.kleid = s.kleid;
  n.zauber = Object.fromEntries(Object.entries(n.zauber && typeof n.zauber === 'object' ? n.zauber : {}).filter(([k,z]) => n.schrank.includes(k) && n.schrank.includes(z) && KLEID[z].zt));
  n.put = n.put.filter(d => WARE[d.id]?.art === 'deko' && d.c >= 0 && d.c < n.grid.length);
  n.klotz = zahl(n.klotz); n.klotzpech = zahl(n.klotzpech); n.figur = Object.fromEntries(Object.keys(FIGUR).map(k => [k, zahl(n.figur?.[k])]));
  // Zäune standen bis 0.9.1 mitten auf dem Feld, jetzt stehen sie an seinem unteren Rand
  n.zaun = [...(Array.isArray(n.zaun) ? n.zaun : []), ...n.put.filter(d => istZaun(d.id))].map(z => ({id:z?.id, c:z?.c, r:[0,1,2,3].includes(z?.r) ? z.r : 0})).filter(z => istZaun(z.id) && z.c >= 0 && z.c < n.grid.length); n.put = n.put.filter(d => !istZaun(d.id));
  n.put.forEach(d => { const B = d.saat; if(!B) return; if(d.id !== 'beet' || !BEETKRAUT.includes(B.a) || B.b && !BEETKRAUT.includes(B.b) || !(B.t > 0)) delete d.saat; else d.saat = {a:B.a, ...(B.b && {b:B.b}), t:+B.t, ...(B.n > 0 && {n:+B.n})}; });
  const obj = o => o && typeof o === 'object' ? o : {}, Q = obj(n.tiere), arten = Object.keys(TIER).filter(a => obj(Q.da)[a]); // Namen landen in der Seite, darum nur Buchstaben und Ziffern
  n.tiere = {da:Object.fromEntries(arten.map(a => [a,1])), wer:arten.includes(Q.wer) ? Q.wer : arten[0] || '', name:Object.fromEntries(arten.map(a => [a, tierName(obj(Q.name)[a]) || TIER[a].name])), schrank:Object.keys(TIERKLEID).filter(k => Array.isArray(Q.schrank) && Q.schrank.includes(k)), kost:{}, tag:zahl(Q.tag), fund:null, futter:zahl(Q.futter), abend:zahl(Q.abend)};
  arten.forEach(a => { const k = obj(Q.kost)[a]; for(const x of typeof k === 'string' ? [k] : Object.values(obj(k))) if(n.tiere.schrank.includes(x)) (n.tiere.kost[a] ??= {})[TIERKLEID[x].s] = x; }); // bis 0.9.1 trug jedes Tier nur ein Stück
  const F = Q.fund; if(F && (ZUTAT[F.z] && zahl(F.n) || zahl(F.bretter) || zahl(F.staub) || F.knochen)) n.tiere.fund = ZUTAT[F.z] ? {z:F.z, n:Math.min(9,zahl(F.n))} : F.bretter ? {bretter:Math.min(9,zahl(F.bretter))} : F.staub ? {staub:Math.min(99,zahl(F.staub))} : {knochen:1};
  n.sterne = Object.fromEntries(Object.keys(SLEER).map(k => [k, zahl(obj(n.sterne)[k])])); n.sterne.fertig = Math.min(STERNBILD.length, n.sterne.fertig); n.sterne.linie = Math.min((STERNBILD[n.sterne.fertig]?.p.length || 2)-2, n.sterne.linie);
  n.kbuch = Object.fromEntries(KATEGORIE.pflanzen.k.filter(k => obj(n.kbuch)[k]).map(k => [k,1])); n.kat = Object.fromEntries(Object.keys(KATEGORIE).filter(k => obj(n.kat)[k]).map(k => [k,1])); n.blut = zahl(n.blut);
  { const f = obj(n.fluss), liste = a => Array.isArray(a) ? a : [], m = obj(f.moebel); n.fluss = {...Object.fromEntries(Object.keys(FLUSS0).map(k => [k, zahl(f[k])])), name:tierName(f.name), sattel:['rot','moos','nacht'].filter(k => k === 'rot' || liste(f.sattel).includes(k)), hab:Object.keys(MOEBELWARE).filter(k => liste(f.hab).includes(k)), moebel:{}}; const F = n.fluss;
    F.sitzt = F.sattel.includes(f.sitzt) ? f.sitzt : 'rot'; F.akt = Math.min(6, F.akt); F.hutte = Math.min(HUTTE.length-1, F.hutte); F.strich = Math.min(3, F.strich); for(const p in MOEBELPLATZ) if(MOEBELWARE[m[p]]?.p === p) F.moebel[p] = m[p]; }
  return n;
}
let st = neu(), wolke = null, wolkeZu = false;
/* Spielstände gehen vor: In der Android-App liegt zusätzlich eine Datei im Gerät (window.Geraet), der neuere Stand gewinnt.
   Lässt sich ein Stand nicht lesen, wird er beiseitegelegt und nie überschrieben. */
const Geraet = window.Geraet || null, VORHER = KEY+'-vorher';
const lies = f => { let t = null; try { t = f(); if(!t) return null; const x = pruefe(JSON.parse(t)); if(x) return x; } catch {} if(t) try { localStorage.setItem(KEY+'-unlesbar-'+Date.now(), t); } catch {} return null; };
for(const x of [lies(() => localStorage.getItem(KEY)), Geraet && lies(() => Geraet.lade())]) if(x && x.t > st.t) st = x;
let schreibt = false, nochmal = false;
let echt = null; // während eines Probespiels liegt hier der echte Stand, und nichts wird gespeichert
// Gespeichert wird nach jeder Handlung und zusätzlich alle zehn Minuten, dann aber nur bei Änderungen: Ein vergessenes offenes Fenster darf keinen neueren Stand überschreiben.
let gesichert = ''; const abdruck = () => JSON.stringify({...st, t:0});
setInterval(() => { if(gestartet && !echt && abdruck() !== gesichert) sichern(); }, 6e5);
function sichern(){
  if(echt) return;
  st.t = Date.now(); gesichert = abdruck();
  const t = JSON.stringify(st); try { localStorage.setItem(KEY, t); } catch {}
  try { Geraet?.sichere(t); } catch {}
  hochladen();
}
async function hochladen(){
  if(!wolke || wolkeZu) return;
  if(schreibt){ nochmal = true; return; }
  schreibt = true;
  try { await wolke.set(JSON.parse(JSON.stringify(st))); } catch { /* lokal ist gesichert, der nächste Schritt versucht es erneut */ }
  await warte(1500); schreibt = false;
  if(nochmal){ nochmal = false; hochladen(); }
}
let gestartet = false;
async function verbinden(){
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
  const id = db && user && await user.id(); if(!id) return;
  const doc = db.doc(`data/users/${id}/save`), snap = await doc.get();
  if(snap.metadata?.fromCache) return;
  const fern = snap.exists && pruefe(snap.data());
  if(snap.exists && !fern){ wolkeZu = true; return; } // unlesbar, vielleicht von einer neueren Version: nicht anfassen
  if(fern && fern.t > st.t){
    if(gestartet){ wolkeZu = true; return; } // schon losgespielt: den neueren Stand nicht überschreiben
    st = fern;
  }
  wolke = doc;
}

/* ---------- Hilfen ---------- */
let bild1 = 'titel', notizZeit;
// Eigener Schlüssel, damit der Spielstand davon unberührt bleibt
const stumm = (() => { try { return JSON.parse(localStorage.getItem('froschteich-stumm')) || {}; } catch { return {}; } })(); Musik.stumm(!!stumm.musik);
const laut = (n, x) => { if(!stumm.klang) Laut.spiel(n, x); }, quak = (id, l) => { if(!stumm.klang) Laut.quak(id, l); }, klang = () => laut('lohn');
function zeige(id){ if(id !== 'kampf') Musik.ort(id === 'teich' ? teichLied() : id === 'karte' && inMoor() ? 'moor' : id === 'wild' && inTief() ? 'tief' : id); if(id !== bild1) $('notiz').hidden = true; bild1 = id; app.querySelectorAll(':scope>section').forEach(s => s.hidden = s.id !== id); buffs(); }
function notiz(t){ const n = $('notiz'); n.textContent = t; n.hidden = false; clearTimeout(notizZeit); notizZeit = setTimeout(() => n.hidden = true, 3200); }
let danach = null;
function fenster(html, zu){ danach = zu || null; dlg.innerHTML = html; if(!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
dlg.addEventListener('close', () => { const f = danach; danach = null; f && f(); });
const kopf = t => `<button class="schluss" data-a="zu" aria-label="Close">✕</button><h2>${t}</h2>`;
const leben = (hp,max) => `<div class="lb"><i class="${hp/max<.35?'tief':''}" style="width:${hp/max*100}%"></i></div>`;
const wach = id => !(st.groggy[id] > Date.now());
const minuten = id => Math.ceil((st.groggy[id]-Date.now())/6e4);
const jeStunde = () => Math.round(st.frogs.length*10*(ast(st.baum,'bluete',1) ? 1.2 : 1));
const ertrag = () => Math.floor(Math.min(8, (Date.now()-st.last)/STD) * jeStunde());
const stern = id => sterne(st.anz[id]||0, id), zuchtstufe = id => st.zucht.stufe[id] || 0, hpMax = id => werte(id, stern(id), zuchtstufe(id), st.baum).l;
// Eigene Frösche sehen je nach Sternen anders aus, wilde immer wie die Grundform
const glanz1 = id => st.glitzer[id] === true, formName = (id, s=stern(id)) => glanz1(id) ? id+s+'g' : s > 1 ? id+s : id;
const FUNKEL = `<span class="funkel">${'<i></i>'.repeat(5)}</span>`;
const froschBild = (id, s=stern(id)) => { const b = bild(formName(id, s)), f = s > 1 ? b.replace('<img',"<img class=\"form\"") : b; return glanz1(id) ? `<span class="glitz">${f}${FUNKEL}</span>` : f; };
let aufstieg = null; // zuletzt aufgestiegene Art, bis ihre Verwandlung gezeigt wurde
let glitzerfund = null; // Art, die gerade zum ersten Mal glitzernd aufgetaucht ist
function glitzerWurf(id, chance){ if(id in st.glitzer || Math.random() >= chance*(figurAn('stern') ? FIGURMAL.stern : 1)) return ''; st.glitzer[id] = true; glitzerfund = id; return ` <b>Wait a moment … it glitters!</b> Nobody has ever seen a colour like that. You can switch it on and off in the bestiary at any time.`; }
function fundBild(id){
  if(glitzerfund === id){ glitzerfund = aufstieg = null; setTimeout(() => laut('glitzer'), 250); return `<div class="glitzerfund">${froschBild(id)}</div>`; }
  if(aufstieg?.id !== id) return bild(id);
  const {vor, nun} = aufstieg; aufstieg = null; setTimeout(klang, 900);
  return `<div class="wandel">${bild(formName(id,vor))}${bild(formName(id,nun))}</div>`;
}
const zeigSterne = id => { const n = stern(id); return `<span class="sterne" aria-label="${n} of 6 stars">${n > 5 ? "Master class" : '★'.repeat(n)+'☆'.repeat(5-n)}</span>`; };
// neu: zweite Fähigkeit, dritt: die ab 4 Sternen, top: welche (a, b oder c) ab 5 Sternen ein zweites Mal verstärkt ist
const gelernt = id => ({stark:false, neu:false, dritt:false, top:null, akt:'a', ...st.kann[id]});
const hatK = (g, w) => w === 'a' || (w === 'b' ? g.neu : g.dritt), aktiveK = g => hatK(g, g.akt) ? g.akt : 'a';
const kaempfer = id => { return mitK(id, aktiveK(gelernt(id))); };
const mitK = (id, w, g=gelernt(id)) => ({id, stern:stern(id), zucht:zuchtstufe(id), stark:g.stark, neu:w === 'b', dritt:w === 'c', top:g.top === w});
const faehigkeit = id => kannText(kaempfer(id))[0];
const mal = (n, ein, viele) => `${n} ${n === 1 ? ein : viele}`;
const kristalle = n => mal(n, "magic crystal", "magic crystals");
const glueck = p => { if(Math.random() >= p*beuteMal()*irrMal()) return ''; st.kristall++; return `<p class="fund">${bild('kristall')} A <b>magic crystal</b> sparkles among it all!</p>`; };
const eichenfrosch = () => imFinstern() && Math.random() < .15*glueckFrosch() ? seltener() : wilder('eiche');
const VERSCHENKT = DEKOWARE.filter(k => !WARE[k].stufe); // Seltenes gibt es nur bei der Elster selbst
const HAB = {w:"water tiles", f:"forest floor tiles", s:"sand tiles", r:"rock tiles", m:"moor tiles", k:"crystal ground tiles"}, LEBT = {w:"Water", f:"Forest Floor", s:"Sand", r:"Rock", m:"Moor", k:"Crystal Ground"}, BODEN_ARTEN = Object.keys(HAB);
const kennt = k => k === 'trank' || (TRANK[k].von ? st.kessel > 2 && TRANK[k].von.every(kennt) : st.rezepte.includes(k)), hat = k => k === 'trank' ? st.trank : st.traenke[k] || 0;
const gibTrank = (k, n) => { if(k === 'trank') st.trank += n; else st.traenke[k] = hat(k)+n; };
const menge = (k, n) => `${n} ${n === 1 && ZUTAT[k].eins || ZUTAT[k].n}`, zwischen = (a, b) => a+Math.floor(Math.random()*(b-a+1));
const finde = (k, n) => { st.ing[k] += n; return menge(k, n); };
const offenW = k => WARE[k].tief && !(WARE[k].art === 'boden' ? st.hoehle.boden : st.hoehle.da) ? false : WARE[k].rezept ? !kennt(WARE[k].rezept) && st.ruf >= TRANK[WARE[k].rezept].ruf : !WARE[k].ab || st.frogs.length >= WARE[k].ab;

/* ---------- Froschfang ---------- */
function wilder(ort){
  let ids = Object.keys(FROSCH).filter(id => !FROSCH[id].nur && (ort === 'eiche' ? FROSCH[id].sel !== "rare" && id !== 'see' && 'wf'.includes(FROSCH[id].h) : lockt(id, st.put) && (st.frogs.includes(id) || platz(st.grid,st.frogs,FROSCH[id].h) > 0)));
  const frisch = ids.filter(id => !st.frogs.includes(id));
  if(frisch.length && Math.random() < .65) ids = frisch;
  return zufall(ids);
}
const STERNGABE = [null, null, () => "+3 life and a new note.", () => "+3 life, +1 strength and a sketch.", () => "+3 life, +1 speed and a clue to the source of the magic.", F => `+3 life. Trait: ${F.eig}.`, F => `+3 life. Trait: ${F.eig6}.`];
function fange(id, chance=1/GLITZER.natur){ const t = fangeNormal(id), g = glitzerWurf(id, chance); return t+g; }
// Eigene Frösche: am Teich oder vorübergehend ohne Habitat. Neue Wartende haben noch keinen Eintrag in anz
const obdachlos = id => st.wartend.includes(id) && st.anz[id] > 0, meine = () => [...st.frogs, ...new Set(st.wartend.filter(obdachlos))];
function fangeNormal(id){ // liefert den Text zum Ergebnis
  const F = FROSCH[id]; aufstieg = glitzerfund = null; if(!st.seen.includes(id)) st.seen.push(id);
  if(meine().includes(id)){
    const vor = stern(id);
    if(vor > 5){ st.staub += 15; return `This species has reached the master class. You set it free, and it gives you 15 magic dust.`; }
    st.anz[id]++; const nun = stern(id); if(nun > vor) aufstieg = {id, vor, nun};
    return `You set it free, and its magic strengthens the whole species. ` + (nun > vor ? `${F.n}: <b>${nun > 5 ? "Master class" : nun+" Stars"}</b>! ${STERNGABE[nun](F)}` : `${st.anz[id]} of ${schwellen(id)[nun]} to the next star.`);
  }
  if(platz(st.grid,st.frogs,F.h) < 1 && (F.sel === "rare" || F.nur)){ st.wartend.push(id); return `It would like to stay with you, but there is no room for it yet. You need ${FELDER} free ${HAB[F.h]}. Until then it waits patiently at the pond.`; }
  if(platz(st.grid,st.frogs,F.h) < 1) return `It would love to come along, but there is no room for it at the pond. You need ${FELDER} free ${HAB[F.h]}. It will stay nearby.`;
  st.frogs.push(id); st.anz[id] = 1; if(st.team.length < 3) st.team.push(id);
  return `${F.n} is moving in at your pond!`;
}
// Einen seltenen Frosch aussuchen, am liebsten einen, der noch fehlt
function seltener(vorzug){
  const alle = Object.keys(FROSCH).filter(id => FROSCH[id].sel === "rare" && !FROSCH[id].nur), neu = alle.filter(id => !st.frogs.includes(id) && !st.wartend.includes(id));
  return neu.includes(vorzug) ? vorzug : neu.length && Math.random() < .75 ? zufall(neu) : zufall(alle);
}
const begegnung = (id, text, zu) => fenster(`<div class="blatt"><h2>${FROSCH[id].n}</h2>${fundBild(id)}<p>${text}</p><button class="haupt" data-a="zu">Continue</button></div>`, zu);
function besuchPruefen(sicher){
  if(st.tut < FERTIG) return;
  if(st.besuch || !(sicher || Date.now() > st.naechst)) return;
  st.besuch = wilder('teich'); st.naechst = Date.now() + STD/3;
}

/* ---------- Teich ---------- */
let ort = {}, bauen = false, werkzeug = null, gewaehlt = null, zelle = 48;
const frei = h => st.grid.map((g,i) => g === h && i !== ALTAR ? i : -1).filter(i => i >= 0);
const nacht = () => uhr(spielzeit()).p >= .5;
// Blutmond gibt es erst, wenn man das Nebelmoor kennt. Er verdoppelt die Chance auf seltene Frösche und den Preis der Muhmen
const blutHeute = () => !!st.moor.pfad && blutTag(HEUTE()), blut = () => nacht() && blutHeute(), klar = () => nacht() && klarTag(HEUTE()), glueckBlut = () => blut() ? 2 : 1;
// figur: frosch und stern wirken bis zu einem Zeitpunkt, muhme zählt vorbereitete Ausflüge
const figurAn = k => k === 'muhme' ? st.figur.muhme > 0 : st.figur[k] > Date.now(), glueckFrosch = () => glueckBlut()*(figurAn('frosch') ? FIGURMAL.frosch : 1), irrMal = () => st.run?.irre ? FIGURMAL.muhme : 1;
const teichLied = () => !nacht() ? 'tag' : blut() ? 'blut' : 'teich';
// Himmel, Gestirne und Licht nachführen, rechts am Beutel vorbei; zwischen zwei Aufrufen gleitet alles per CSS
function tageslicht(){
  const {p} = uhr(spielzeit()), d = dunkelheit(p), t = p%.5*2, bahn = G => { G.style.left = 58+46*t+'%'; G.style.top = 76-72*Math.sin(Math.PI*t)+'px'; };
  for(const id of ['teich','wild']){
    const S = $(id); S.style.setProperty('--d', d.toFixed(3)); S.style.setProperty('--abendrot', (4*d*(1-d)).toFixed(3)); S.classList.toggle('blut', blutHeute() && p >= .45); S.classList.toggle('klar', klarTag(HEUTE()) && p >= .45);
    S.querySelectorAll('.sonne').forEach(x => { x.hidden = p >= .5; bahn(x); }); S.querySelectorAll('.mond').forEach(x => { x.hidden = p < .5; bahn(x); });
  }
}
const himmelBau = () => ['nacht','blut','tag','rot'].map(a => `<div class="himmel ${a}" style="background-image:url(&quot;${himmel(a)}&quot;)"></div>`).join('')+`<div class="stern sonne">${bild('sonne')}</div><div class="zelt">${Array.from({length:18}, (_,i) => `<i style="left:${(i*53+7)%98}%;top:${(i*29+5)%62}%;animation-delay:${-i*.7}s"></i>`).join('')}<b></b></div><div class="stern mond">${bild('mond')}${bild('blutmond')}</div>`;
const horizont = f => `<div class="huegel abend" style="background-image:url(&quot;${f()}&quot;)"></div><div class="huegel tag" style="background-image:url(&quot;${f(true)}&quot;)"></div>`;
const horizontBreite = K => { const f = Math.max(app.clientWidth/360, 118/130); K.querySelectorAll('.huegel').forEach(h => h.style.backgroundSize = `${720*f}px ${130*f}px`); };
// Im Kessel badet jeder Frosch gern, egal auf welchem Boden er steht. Beim Gestalten steigen alle aus.
const imKessel = c => st.put.some(d => d.id === 'kessel' && d.c === c), badet = c => !bauen && imKessel(c);
const hoehe = c => badet(c) ? -.25 : -.02;
/* Frösche spielen mit der Deko. p: Plätze [Versatz nach rechts, Höhe der Füße in Feldern ab Oberkante], b: Größe, k: Klasse für die Bewegung, ms: Dauer.
   nachts: nur im Dunkeln. Das gilt nur für den Augenblick und wird nicht gespeichert. */
const AKT = {
  schaukel:   {p:[[.02,.6]], b:.5, k:'schaukelt', ms:16000},
  haeuschen:  {p:[[0,.86]], b:.5, k:'drin', ms:26000},
  bank:       {p:[[-.21,.6],[.21,.6]], b:.5, k:'sitzt', ms:20000},
  steg:       {p:[[0,.6]], b:.55, k:'baumelt', ms:12000},
  seerose:    {p:[[0,.66]], b:.55, k:'sonnt', ms:16000},
  spieluhr:   {p:[[-.72,.84],[.72,.84]], b:.72, k:'tanzt', ms:12000},
  windspiel:  {p:[[-.72,.84],[.72,.84]], b:.72, k:'tanzt', ms:12000},
  samowar:    {p:[[.72,.84]], b:.72, k:'trinkt', ms:13000},
  mondspiegel:{p:[[.62,.84]], b:.72, k:'schaut', ms:12000},
  laterne:    {p:[[-.68,.84],[.68,.84]], b:.68, k:'waermt', ms:24000, nachts:1},
  kuerbis:    {p:[[-.68,.84],[.68,.84]], b:.68, k:'waermt', ms:24000, nachts:1},
  klore:      {p:[[0,.52]], b:.5, k:'faehrt', ms:16000},
  mooskissen: {p:[[0,.76]], b:.62, k:'schlummert', ms:26000},
  klangstein: {p:[[-.7,.84],[.7,.84]], b:.7, k:'klopft', ms:13000},
  haengematte:{p:[[0,.72]], b:.55, k:'doest', ms:26000},
  rutsche:    {p:[[0,.5]], b:.42, k:'rutscht', ms:14000},
  feuerstelle:{p:[[-.72,.88],[.72,.88]], b:.7, k:'waermt', ms:26000, nachts:1},
  angelsteg:  {p:[[-.1,.52]], b:.5, k:'baumelt', ms:18000},
  lebkuchen:  {p:[[-.7,.84],[.7,.84]], b:.7, k:'klopft', ms:13000},
  schlitten:  {p:[[.06,.5]], b:.5, k:'sitzt', ms:18000},
  schirmblume:{p:[[-.22,.92],[.24,.92]], b:.48, k:'sonnt', ms:22000}, schirmblumer:{p:[[-.22,.92],[.24,.92]], b:.48, k:'sonnt', ms:22000}
};
// Manche Deko sieht je nach Tag oder Stunde anders aus
const dekoBild = id => id === 'steinhaufen' ? ['steinhaufen','steinhaufen1','steinhaufen2'][HEUTE()%3] : id === 'advent' ? 'advent'+adventKerzen() : id === 'daemmerblume' && Math.abs(uhr(spielzeit()).p%.5-.25) < .13 ? 'daemmerzu' : id;
// Drehen. s: 0 vorn, 1 vorn gespiegelt, 2 von hinten, 3 und 4 die beiden Seiten. Ohne eigene Seitenansicht wird nur gespiegelt
const drehbar = id => !!BILD[id+'_s'], weiter = d => drehbar(d.id) ? {0:3, 3:2, 2:4, 4:0}[d.s] ?? 3 : d.s ? 0 : 1;
const ansicht = d => { const s = drehbar(d.id) ? d.s : d.s ? 1 : 0, h = BILD[d.id+'_h']; return {n:s > 2 ? d.id+'_s' : s === 2 && h ? d.id+'_h' : dekoBild(d.id), m:s === 1 || s === 4 || s === 2 && !h ? "transform:scaleX(-1)" : ''}; };
const EIGEN = ['vogelhaus','beet','teleskop'], hatDeko = id => [...st.put, ...st.zaun].some(d => d.id === id), besitzt = id => (st.lager[id]||0)+[...st.put, ...st.zaun].filter(d => d.id === id).length;
const akt = {}, dekoAuf = c => st.put.find(d => d.c === c), rufbar = d => AKT[d.id] || d.id === 'kessel' || d.id === 'matroschka';
const spielen = c => Object.keys(akt).filter(id => akt[id].c === c), aktOk = id => { const a = akt[id], d = a && dekoAuf(a.c); return !!d && d.id === a.d && !bauen && wach(id); };
const freierPlatz = d => { const A = AKT[d.id]; if(!A || A.nachts && !nacht()) return -1; const weg = spielen(d.c).map(id => akt[id].i); return A.p.findIndex((_,i) => !weg.includes(i)); };
// Lage und Klasse eines Froschs, beim Spielen am Platz neben oder auf der Deko, sonst auf seinem Feld
function lageVon(id){
  const c = ort[id], a = akt[id];
  if(!a) return {l:(sx(c)+.05)*zelle, t:(zeile(c)+hoehe(c))*zelle, w:.9*zelle, z:zeile(c)+2, k:badet(c) ? 'bad' : ''};
  const A = AKT[a.d], s = dekoAuf(a.c)?.s || 0, nah = Math.abs(A.p[a.i][0]) < .4; let [dx,u] = A.p[a.i], kl = A.k;
  if(s > 2 && nah){ u += Math.sign(dx)*.08; dx *= .25; if(kl === 'faehrt' || kl === 'rutscht') kl = 'sitzt'; } // von der Seite sitzen zwei hintereinander
  if(kl === 'rutscht' && s) kl += ' um';
  if(Math.abs(dx) > .4 && (sx(c)+.5+dx-A.b/2 < 0 || sx(c)+.5+dx+A.b/2 > stuecke()*7)) [dx,u] = A.p.length > 1 ? [0, zeile(c) > 6 ? .98 : 1.18] : [-dx,u]; // am Rand des Grundstücks
  return {l:(sx(c)+.5+dx-A.b/2)*zelle, t:(zeile(c)+u-.92*A.b)*zelle, w:A.b*zelle, z:zeile(c)+(s === 2 && nah && a.d === 'bank' ? 0 : 2), k:'spielt '+kl};
}
const lageStil = L => `left:${L.l}px;top:${L.t}px;width:${L.w}px;z-index:${L.z};`;
const SPIELBILD = {haeuschen:() => bild('haeuschen_an'), schaukel:d => { const q = d.s > 2 ? '_s' : ''; return bild('schaukel_leer'+q)+bild('schaukel_sitz'+q).replace('<img',"<img class=\"sitz\""); }, mondspiegel:() => '<img class="spiegel" alt="">'};
const dekoBau = d => `<button class="deko zst tu ${d.id} ${d.s > 1 ? 's'+d.s : ''} ${d.s > 1 && d.id !== 'schaukel' && !(d.id === 'klore' && d.s === 2) ? 'seitlich' : ''}" data-c="${d.c}" data-a="${bauen?'':'rufe'}" data-id="${d.c}" aria-label="${WARE[d.id].n}, call a frog" style="${pos(d.c,.92,-.12)}height:${zelle}px;z-index:${zeile(d.c)+1}"><span class="dreh" style="${ansicht(d).m}"><img class="ruhig" src="${bildUri(ansicht(d).n)}" alt="">${SPIELBILD[d.id] && (!(d.s > 1) || d.id === 'schaukel') ? `<span class="belebt">${SPIELBILD[d.id](d)}</span>` : ''}</span>${'<i></i>'.repeat(3)}</button>`;
function dekoStand(c){
  const el = $('feld').querySelector(`.tu[data-c="${c}"]`); if(!el) return; const wer = spielen(c);
  el.classList.toggle('an', wer.length > 0); el.classList.toggle('zwei', wer.length > 1); el.classList.toggle('gold', wer.length > 1 && !!paarVon(...wer)); el.classList.toggle('schlaf', nacht());
  const S = el.querySelector('.spiegel'); if(S && wer[0]) S.src = bildUri(formName(wer[0]));
}
function ruecke(id, still){ // zum neuen Platz hüpfen; die Bewegung beginnt erst nach der Landung
  const el = $('f_'+id); if(!el) return; const L = lageVon(id); if(!still) quak(id, .35);
  el.className = 'frosch'+(wach(id) ? '' : ' groggy')+' hopp'; Object.assign(el.style, {left:L.l+'px', top:L.t+'px', width:L.w+'px', zIndex:L.z});
  setTimeout(() => { const M = lageVon(id); if(!el.isConnected) return; el.classList.remove('hopp'); if(M.k) el.classList.add(...M.k.split(' ')); if(akt[id]) dekoStand(akt[id].c); }, 520);
}
function hinzu(id, d){
  const alt = akt[id]?.c; delete akt[id]; if(alt !== undefined) dekoStand(alt);
  if(AKT[d.id]) akt[id] = {c:d.c, d:d.id, i:freierPlatz(d), bis:Date.now()+AKT[d.id].ms*(.8+Math.random()*.5)}; // zuletzt gesetzt, damit freierPlatz den Frosch nicht mitzählt
  ort[id] = d.c; ruecke(id);
}
// Zwei Frösche, aus denen ein Zuchtfrosch werden kann. Was noch fehlt, kommt zuerst
function goldPaar(){
  const P = Object.entries(PAAR).filter(([,Q]) => Q.every(f => st.frogs.includes(f) && wach(f) && !akt[f])), neu = P.filter(([z]) => !meine().includes(z)); return P.length ? zufall(neu.length ? neu : P)[1] : null;
}
function aufhoeren(id){
  const {c, d} = akt[id]; delete akt[id]; dekoStand(c);
  if(d === 'steg' || d === 'angelsteg'){ laut('plumps'); $('feld').insertAdjacentHTML('beforeend', `<div class="platsch" style="${pos(c,1,.1)}height:${zelle}px;z-index:${zeile(c)+3}">${'<i></i>'.repeat(6)}</div>`); const P = $('feld').lastElementChild; setTimeout(() => P.remove(), 900); }
  ort[id] = setze(id); ruecke(id, d === 'steg' || d === 'angelsteg');
}
const vorbei = id => { const a = akt[id], A = AKT[a.d]; return A.nachts ? !nacht() || Date.now() > a.bis : a.d === 'haeuschen' && nacht() ? false : Date.now() > a.bis; }; // im Häuschen schläft er bis zum Morgen
// Antippen: Der nächste freie Frosch kommt herbei
function rufe(c){
  c = +c; const d = dekoAuf(c); if(!d) return;
  if(d.id === 'matroschka') return matroschka(c);
  if(AKT[d.id]?.nachts && !nacht()) return notiz("The frogs only warm themselves here once it is dark.");
  const voll = d.id === 'kessel' ? st.frogs.some(id => ort[id] === c) : freierPlatz(d) < 0;
  if(voll){ const id = st.frogs.find(id => ort[id] === c); quak(id, .5); if(akt[id]) akt[id].bis += 6000; return; }
  const id = st.frogs.filter(id => wach(id) && !akt[id] && !badet(ort[id])).sort((a,b) => Math.hypot(sx(ort[a])-sx(c),zeile(ort[a])-zeile(c)) - Math.hypot(sx(ort[b])-sx(c),zeile(ort[b])-zeile(c)))[0];
  if(!id) return notiz("No frog has time right now."); hinzu(id, d);
}
function matroschka(c){
  const el = $('feld').querySelector(`.tu[data-c="${c}"]`); if(!el || el.classList.contains('auf')) return; const id = zufall(st.frogs);
  el.classList.add('auf'); laut('schael'); setTimeout(() => quak(id, .5), 450);
  el.querySelector('.dreh').insertAdjacentHTML('beforeend', `<span class="puppe"><img class="gast" src="${bildUri(formName(id))}" alt=""><img class="unten" src="${bildUri('matroschka')}" alt=""><img class="oben" src="${bildUri('matroschka')}" alt=""></span>`);
  setTimeout(() => { el.classList.remove('auf'); el.querySelector('.puppe')?.remove(); }, 2800);
}
const BRUTORT = [ALTAR-1, ALTAR+1, ALTAR-7], brutAuf = c => BK.some((k,i) => st[k] && BRUTORT[i] === c);
function setze(id){ // Frösche sitzen gern bei Deko
  const h = FROSCH[id].h, belegt = Object.entries(ort).filter(([k]) => k !== id).map(x => x[1]);
  const z = [...new Set([...frei(h), ...st.put.filter(d => d.id === 'kessel').map(d => d.c)])].filter(i => !belegt.includes(i) && !brutAuf(i) && !AKT[dekoAuf(i)?.id] && !(bauen && imKessel(i))), gern = z.filter(i => st.put.some(d => d.c === i));
  return gern.length && Math.random() < .4 ? zufall(gern) : z.length ? zufall(z) : zufall(frei(h));
}
const stuecke = () => st.grid.length/STUECK, sx = c => spalte(c, stuecke());
const pos = (c, b=1, dy=0) => `left:${(sx(c)+(1-b)/2)*zelle}px;top:${(zeile(c)+dy)*zelle}px;width:${b*zelle}px;`;
// Blickfeld: schau zählt in Feldern, wie weit man vom Altar weggezogen hat
let schau = 0, bodenKey = '', bodenBilder = [];
const heimX = () => (-links(stuecke())*7 + 3.5)*zelle - $('feldrahmen').clientWidth/2;
function ufer(){
  $('ufer').style.transform = `translateX(${-schau*zelle*.3}px)`; $('zumaltar').hidden = Math.abs(schau) < 4;
}
$('feldrahmen').addEventListener('scroll', () => { if(bild1 !== 'teich' || !$('ufer')) return; schau = ($('feldrahmen').scrollLeft - heimX())/zelle; ufer(); });
function gleite(ziel){ $('feldrahmen').scrollTo({left:heimX()+ziel*zelle, behavior:matchMedia("(prefers-reduced-motion:reduce)").matches ? 'auto' : 'smooth'}); }
/* Auf neuem Land wächst langsam etwas nach, höchstens bis fünf Hindernisse stehen */
const WUCHS = 5*STD, imWegSteht = c => (inTief() ? st.tief : inWild() ? st.wild : st).hind.find(h => h.c === c);
function wachsen(){
  const jetzt = Date.now(); if(!st.run) st.hind.forEach(h => delete h.drin);
  st.hind = st.hind.filter(h => h.a !== 'bau' || h.bis > jetzt || h.drin);
  if(stuecke() < 2) return;
  if(!st.wuchs) st.wuchs = jetzt+WUCHS;
  for(let i = 0; jetzt >= st.wuchs && i < 5; i++){
    st.wuchs += WUCHS; if(st.hind.filter(h => h.a !== 'bau').length >= 5) continue;
    const f = st.grid.map((g,c) => c >= STUECK && g === '.' && !st.put.some(d => d.c === c) && !imWegSteht(c) ? c : -1).filter(c => c >= 0);
    if(f.length) st.hind.push({a:gewuerfelt(), c:zufall(f)});
  }
  if(jetzt >= st.wuchs) st.wuchs = jetzt+WUCHS;
}
function teich(){
  if(inWild()) return gelaende(); // wer dort unterwegs ist, kehrt nach Fenstern und Minispielen auch dorthin zurück
  zeige('teich'); const R = $('feldrahmen'); 
  $('menue').hidden = bauen; $('bau').hidden = !bauen;
  if(bauen) schale();
  if(!bauen) wachsen();
  // Nur einmal aufbauen, damit das Haus beim Neuzeichnen nicht mitten im Schritt stehen bleibt.
  if(!$('haus')) $('kopf').innerHTML = `${himmelBau()}<div id="ufer">${horizont(huegel)}<button id="baum" data-a="baum" aria-label="Look at the witch’s tree"></button><button id="hutte" data-a="huttetippen" hidden></button><button id="becken" data-a="becken" hidden></button><button id="reit" data-a="er" hidden></button><div class="h" id="haus" style="left:${hausOrt*100}%"><div class="bein">${bild('bein')}</div><div class="bein">${bild('bein')}</div><button class="rumpf" data-a="haus" aria-label="Go into the witch’s house">${bild('huette')}<span id="schlaefer"></span></button><button id="klammer" data-a="er" aria-label="He is clinging to your house" hidden></button></div><button id="gast" hidden></button><button id="tier" data-a="tier" hidden></button><button class="x" id="hexenbild" style="left:${hexeOrt*100}%" data-a="schrank" aria-label="Change the witch’s outfit"></button></div><button class="beutel" data-a="inventar" aria-label="Open the bag">${bild('tasche')}<i></i>${bild('staub')}<span id="staubzahl"></span>${bild('kristall')}<span id="kristallzahl"></span></button>`;
  zieheAn(); $('hexenbild').innerHTML = bild('hexe'); tierMorgen(); tierZeigen(); erZeigen();
  $('teich').classList.toggle('advent', istDezember());
  const wuchs = Math.min(4, Math.ceil(knospen()/5)+(knospen() > 14)); const S = st.hoehle.samen; $('baum').hidden = st.tut < FERTIG || !S; $('baum').setAttribute('aria-label', S < 2 ? "Loose Soil" : S < 3 ? "A little seedling" : "Look at the witch’s tree"); $('baum').className = S < 3 ? 'w0' : 'w'+wuchs; $('baum').innerHTML = S < 3 ? bild(S < 2 ? 'erdfleck' : 'saatfleck')+(S < 2 ? '<i class="punkt"></i>' : '') : bild('baum'+wuchs)+(Object.keys(BAUM).some(bezahlbar) ? '<i class="punkt"></i>' : '');
  $('staubzahl').textContent = st.staub; $('kristallzahl').textContent = st.kristall;
  const eule = nacht() && st.filin; elsterHeute(); $('nav').innerHTML = [['laterne',"Decorate",'bauen'],['teich',"Bestiary",'buch'],eule ? ['uhu',"Filin",'laden'] : [elsterHeute().art === 'weg' ? 'feder' : schlaeft() ? 'elsterschlaf' : elsterHeute().art ? 'elsterrot' : 'elster',"Magpie",'laden'],['kessel',"Cauldron",'kessel']].map(([b,t,a]) => `<button data-a="${a}" class="${a === 'laden' && flug ? 'flug' : ''}">${bild(b)}${t}${a === 'buch' && zielFertig().length || eule && a === 'laden' && (funde() || leseBar() || filinFeder() && (!st.fall.tag || HEUTE() >= st.fall.tag)) || a === 'laden' && elsterHeute().art !== 'weg' && !schlaeft() && (st.elster.geschenk || st.wuensche.some(wunschOk) || elsterHeute().art !== 'rot' && fallOffen() && (!st.fall.an || st.fall.da)) ? "<i class=\"punkt\" aria-label=\"Something is ready\"></i>" : ''}</button>`).join(''); flug = false;
  $('los').textContent = st.run ? inMoor() ? "Continue in the Misty Moor" : inTief() ? "Continue in the cave" : imBau() ? "Continue in the badger’s den" : inKrone() ? "Continue in the Treetop" : inFluss() ? "Continue by the river" : inHalle() ? "Back through the door" : imFinstern() ? "Continue in the darkness" : "Continue in the Great Oak" : st.tut < FERTIG ? `To the Great Oak with 3 frogs` : st.moor.pfad ? "Great Oak" : "To the Hollow Oak"; $('zurwildnis').textContent = st.moor.pfad ? "Wilds" : "Into the Wilds"; $('zurwildnis').hidden = !st.siege || !!st.run; $('los').classList.toggle('glimmt', !!st.finster && !st.run || imFinstern()); $('zummoor').hidden = !st.moor.pfad || !!st.run;
  zelle = Math.floor(Math.min(R.clientWidth/7, R.clientHeight/8.25)); // oben bleibt Luft, weil Deko und badende Frösche über ihr Feld hinausragen
  const n = stuecke(), F = $('feld'), key = st.grid.join(''); if(key !== bodenKey){ bodenKey = key; bodenBilder = LAGE.slice(0,n).map((_,i) => `url("${boden(i,st.grid)}")`); }
  F.style.cssText = `--z:${zelle}px;width:${zelle*7*n}px;height:${zelle*8}px;margin-top:${zelle*.25}px;background-size:${zelle*7}px 100%;background-repeat:no-repeat;background-position:${LAGE.slice(0,n).map(x => `${(x-links(n))*7*zelle}px 0`).join(',')};background-image:${bodenBilder.join(',')}`;
  horizontBreite($('kopf'));
  tageslicht(); const e = reicht() ? ertrag() : 0;
  let h = '<div class="nacht"></div>';
  h += st.put.filter(d => WARE[d.id].licht).map(d => `<div class="schein" data-c="${d.c}" style="--licht:${WARE[d.id].licht};${pos(d.c,2.6,-.9)}height:${zelle*2.6}px"></div>`).join('');
  h += `<button id="altar" data-a="altar" aria-label="${st.koeder.some(Boolean) ? "Altar with bait" : "Altar"}" style="${pos(ALTAR,1.35,-.1)}z-index:4">${reif() ? "<b>A bite!</b>" : e ? `<b>+${e} dust</b>` : ''}${altarBild()}</button>`; reifGezeigt = reif();
  if(!bauen) BK.forEach((k,i) => { const B = st[k]; if(!B) return; const F = brutFertig(B), c = BRUTORT[i]; h += `<button class="gelege" id="gelege${i ? i+1 : ''}" data-a="zucht" data-id="${k}" aria-label="Spawn${F ? ", something is wriggling" : ''}" style="left:${sx(c)*zelle}px;top:${(zeile(c)+.06)*zelle}px;width:${.92*zelle}px;z-index:${F ? 13 : 5}">${F ? "<b>Hatched!</b>" : ''}${bild(brutBild(B))}</button>`; }); brutGezeigt = brutSchluessel();
  h += st.put.filter(d => WARE[d.id].zeichen).map(d => `<button class="deko zst" data-c="${d.c}" data-a="${bauen?'':'zstein'}" data-id="${WARE[d.id].zeichen}" aria-label="${WARE[d.id].n}" style="${pos(d.c,.92,-.12)}height:${zelle}px;z-index:${zeile(d.c)+3}"><img src="${bildUri(ansicht(d).n)}" alt="" style="${ansicht(d).m}"></button>`).join('');
  h += st.put.filter(d => d.id === 'vogelhaus').map(d => `<button class="deko zst vh" data-c="${d.c}" data-a="${bauen?'':'vogelhaus'}" aria-label="Bird house${st.futter ? " with food" : ''}" style="${pos(d.c,.92,-.12)}height:${zelle}px;z-index:${zeile(d.c)+3}"><img src="${bildUri(ansicht(d).n)}" alt="" style="${ansicht(d).m}">${st.futter && !(d.s > 1) ? `<img class="futter" src="${bildUri('t_'+st.futter.k)}" alt="">` : ''}</button>`).join('');
  h += st.put.filter(d => d.id === 'beet').map(beetBau).join(''); beetGezeigt = beetSchluessel();
  h += st.put.filter(d => d.id === 'teleskop').map(d => `<button class="deko zst teleskop" data-c="${d.c}" data-a="${bauen?'':'teleskop'}" aria-label="Telescope" style="${pos(d.c,.98,-.18)}height:${zelle*1.06}px;z-index:${zeile(d.c)+3}"><img src="${bildUri(ansicht(d).n)}" alt="" style="${ansicht(d).m}"></button>`).join('');
  h += st.zaun.map(zaunBau).join('');
  h += st.put.filter(rufbar).map(dekoBau).join('');
  h += st.put.filter(d => !WARE[d.id].zeichen && !EIGEN.includes(d.id) && !rufbar(d)).map(d => `<div class="deko ${d.id}" data-c="${d.c}" style="${pos(d.c,.92,-.12)}height:${zelle}px;z-index:${zeile(d.c)+1}"><img src="${bildUri(ansicht(d).n)}" alt="${WARE[d.id].n}" style="${ansicht(d).m}">${d.id === 'maske' && !(d.s > 1) ? '<i></i><i></i>' : d.id === 'nebelkerze' ? `<img class="nhaende" src="${bildUri('nhaende')}" alt="">` : ''}</div>`).join('');
  Object.keys(akt).forEach(id => { if(!st.frogs.includes(id) || !aktOk(id)) delete akt[id]; });
  st.frogs.forEach(id => { const c = ort[id]; if(akt[id]) return; if(!(c >= 0 && !AKT[dekoAuf(c)?.id] && !brutAuf(c) && (imKessel(c) ? !bauen : st.grid[c] === FROSCH[id].h))) ort[id] = setze(id); });
  h += st.frogs.map(id => { const L = lageVon(id); return `<button class="frosch ${wach(id)?'':'groggy'} ${L.k}" data-a="${bauen?'':'steck'}" data-id="${id}" id="f_${id}" aria-label="${FROSCH[id].n}" style="${lageStil(L)}${bauen?";pointer-events:none;opacity:.55":''}">${froschBild(id)}${'<i class="blub"></i>'.repeat(4)}</button>`; }).join('');
  if(st.besuch && !bauen) h += `<button class="frosch" data-a="besuch" aria-label="A visitor" style="${pos(50,1.1,-.1)}z-index:12"><b style="position:absolute;bottom:92%;left:50%;transform:translateX(-50%);white-space:nowrap;background:var(--honig);border:2px solid var(--tusche);border-radius:12px;padding:0 9px;font-weight:400;font-size:15px">Visitor!</b>${bild(st.besuch)}</button>`;
  if(bauen) h += st.grid.map((g,i) => i === ALTAR ? '' : `<button class="zelle ${st.raster?'':'ohne'} ${gewaehlt===i?'gew':''}" data-a="feld" data-id="${i}" aria-label="Tile ${sx(i)+1}, ${zeile(i)+1}" style="${pos(i)}height:${zelle}px;z-index:20"></button>`).join('');
  h += st.hind.map(x => { const bau = x.a === 'bau', min = Math.max(1, Math.ceil((x.bis-Date.now())/6e4));
    return `<button class="hind ${bau ? 'bau' : ''}" data-a="${bauen?'':'hind'}" data-id="${x.c}" aria-label="${bau ? "Badger’s den, open for "+min+" more minutes" : HINDERNIS[x.a].n}" style="${pos(x.c,1.08,-.14)}z-index:${zeile(x.c)+2}">${bau ? `<b>${min} min left</b>` : ''}${bild('h_'+x.a)}${bau ? '<i></i><i></i>' : ''}</button>`; }).join('');
  if(!bauen) h += [...new Set(st.wartend)].map((id,i) => `<button class="frosch" data-a="wartet" data-id="${id}" aria-label="${FROSCH[id].n} is waiting for room" style="${pos(48-i,1,-.05)}z-index:11"><b class="schildchen">waiting</b>${obdachlos(id) ? froschBild(id) : bild(id)}</button>`).join('');
  F.innerHTML = h; st.put.filter(d => AKT[d.id]).forEach(d => dekoStand(d.c)); R.scrollLeft = heimX() + schau*zelle; ufer();
  $('tutzeile').hidden = !TUTZEILE[st.tut] && !echt; $('tuttext').textContent = TUTZEILE[st.tut] || "You are playing in trial mode."; $('probeende').hidden = !echt; $('los').disabled = st.tut < FERTIG;
  const neueKat = katPruefen(); if(!bauen && !dlg.open){ if(st.tut < FERTIG) tutSchritt(); else if(!szenen()) einziehen(); if(neueKat && !dlg.open && st.tut >= FERTIG) notiz(neueKat); }
}
// Alle zehn Sekunden rückt die Zeit sichtbar weiter; morgens kommt die Elster mit neuer Ware
const BLUTWARNUNG = "The magpie is uneasy: “The moon will turn red tonight. I’m staying in my nest.”";
let warNacht = nacht(), flug = false; // flug: Elster und Uhu tauschen gerade den Platz
setInterval(() => {
  if(bild1 !== 'teich' && bild1 !== 'wild' || document.hidden) return; tageslicht();
  if(bild1 === 'wild'){
    if(inTief()){ if(!dlg.open && st.tief.tag !== HEUTE()){ hoehle(); notiz("There is a crunching in the rock. New crystals have grown."); } warNacht = nacht(); return; }
    if(!dlg.open && irrlichtDa() !== !!$('irrlicht')){ wildnis(); if($('irrlicht')) notiz("A strange light is floating between the trees."); }
    if(!dlg.open && st.wild.tag !== HEUTE()){ wildnis(); notiz("A new morning. Everything has grown back overnight."); }
    else if(warNacht !== nacht() && nacht()) notiz("It is getting dark. At night there is more going on in the Wilds.");
    warNacht = nacht(); return;
  }
  if(warNacht !== nacht()){ warNacht = nacht(); Musik.ort(teichLied()); flug = !!st.filin; if(!dlg.open && !bauen && st.tut >= FERTIG && warNacht){ teich(); if(st.filin){ laut('fluegel'); if(!dlg.open) notiz("The magpie is asleep. Professor Filin is awake."); } if(!dlg.open && blut()){ laut('grollen'); notiz("The moon rises blood-red over the hills."); } else if(!dlg.open && klar() && hatDeko('teleskop')) notiz("The sky is clear and full of stars. The telescope is waiting."); } }
  if(!dlg.open && !bauen && huschBereit() && Math.random() < .3) return huschen();
  if(dlg.open || bauen || st.tut < FERTIG || st.elster?.tag === HEUTE()) return;
  const hungrig = !st.futter; teich(); if(!dlg.open) notiz(blutHeute() && st.elster.art !== 'weg' ? BLUTWARNUNG : !hungrig && st.elster.satt && !st.elster.art ? "The bird house has been picked clean, and the magpie is in a good mood!" : {rot:"The magpie is here. Her eyes are glowing red!", weg:"The magpie didn’t come today."}[st.elster.art] || (st.elster.geschenk ? "The magpie is here, and she has brought you something!" : "Good morning! The magpie has new wares."));
}, 10000);
// Wartende seltene Frösche ziehen ein, sobald ihr Habitat steht
// Verliert ein Habitat Felder, zieht zuerst aus, wer gerade auf dem Feld sitzt, sonst der zuletzt Eingezogene. Ein Team auf Reisen bleibt verschont
const ziehtAus = (grid, h, c) => { const zuviel = -platz(grid, st.frogs, h), da = st.frogs.filter(id => FROSCH[id].h === h && !(st.run && st.team.includes(id))).reverse(); if(zuviel < 1) return []; const vorn = da.find(id => ort[id] === c); return da.length < zuviel ? null : [...new Set([vorn, ...da].filter(Boolean))].slice(0, zuviel); };
function ausziehen(weg){
  if(!weg?.length) return ''; st.frogs = st.frogs.filter(id => !weg.includes(id)); st.team = st.team.filter(id => !weg.includes(id)); st.wartend.unshift(...weg); weg.forEach(id => { delete ort[id]; delete akt[id]; });
  return `${weg.map(id => FROSCH[id].n).join(" and ")} ${weg.length > 1 ? "are waiting" : "is waiting"} for a new home now.`;
}
function einziehen(){
  const zurueck = []; for(const id of [...new Set(st.wartend.filter(obdachlos))]) if(platz(st.grid,st.frogs,FROSCH[id].h) > 0){ st.wartend = st.wartend.filter(x => x !== id); st.frogs.push(id); if(st.team.length < 3 && !st.run) st.team.push(id); zurueck.push(FROSCH[id].n); }
  if(zurueck.length){ sichern(); teich(); return notiz(`${zurueck.join(" and ")} ${zurueck.length > 1 ? "have" : "has"} a home again.`); }
  const i = st.wartend.findIndex(id => !obdachlos(id) && (st.frogs.includes(id) || platz(st.grid,st.frogs,FROSCH[id].h) > 0)); if(i < 0) return;
  const id = st.wartend.splice(i,1)[0], t = fange(id); sichern(); begegnung(id, "It likes its new home. "+t, teich);
}
function wartet(id){ quak(id); const F = FROSCH[id]; fenster(kopf(F.n) + `<div class="blatt">${obdachlos(id) ? froschBild(id) : bild(id)}<p>It waits patiently until you build it a home.${obdachlos(id) ? " It keeps its stars and abilities." : ''} It needs ${FELDER} free ${HAB[F.h]}.</p></div>`); }
// Steht ein Köder bereit, ist er am Seerosenblatt festgebunden und Glühwürmchen schweben darum
const altarBild = () => { const k = st.koeder.filter(Boolean).map(x => x.k); return `<span class="altarbild"><img src="${altar(st.altar,k)}" alt="" draggable="false">${k.length ? '<i></i>'.repeat(6) : ''}</span>`; };
// Köder brauchen eine halbe Stunde, auch bei geschlossenem Spiel
const koederFlink = () => (traegt('quellstab') ? 5 : 0)+(ast(st.baum,'bluete',3) ? 5 : 0); // Minuten
const KOEDERZEIT = STD/2, fertigK = k => k && Date.now() - k.t >= KOEDERZEIT, reif = () => st.koeder.some(fertigK);
let reifGezeigt = false, brutGezeigt = null;
setInterval(() => {
  if(bild1 !== 'teich' || bauen || dlg.open || document.hidden) return;
  if(reif() !== reifGezeigt || beetSchluessel() !== beetGezeigt || brutSchluessel() !== brutGezeigt) teich();
  Object.keys(akt).filter(id => !aktOk(id) || vorbei(id)).forEach(aufhoeren);
  const id = zufall(st.frogs.filter(id => wach(id) && !akt[id])); if(!id) return;
  // Höchstens zwei Drittel spielen gleichzeitig, der Rest hüpft wie gewohnt umher
  const lockt = st.put.filter(d => freierPlatz(d) >= 0), d = lockt.length && Object.keys(akt).length < Math.ceil(st.frogs.length*2/3) && Math.random() < .4 && zufall(lockt); if(d?.id === 'bank' && !spielen(d.c).length && Math.random() < 1/3){ const P = goldPaar(); if(P) return P.forEach(f => hinzu(f, d)); } if(d) return hinzu(id, d);
  const vorher = ort[id]; ort[id] = setze(id);
  if(ort[id] === vorher && badet(vorher)) return; // bleibt noch im Kessel sitzen
  ruecke(id);
}, 2600);

// Der Tausendblick-Frosch blinzelt mit jedem zweiten Rückenauge
setInterval(async () => {
  const i = bild1 === 'teich' && !document.hidden && stern('blick') > 1 && $('f_blick')?.querySelector('.form'); if(!i) return;
  const auf = i.src, zu = new Image(); zu.src = bildUri(formName('blick', stern('blick'))+zufall(['x','y'])); await zu.decode().catch(() => {}); if(i.src === auf){ i.src = zu.src; setTimeout(() => i.src = auf, 170); }
}, 3100);
// Sitzt ein Frosch im Kessel, blubbert es leise
setInterval(() => { if(bild1 === 'teich' && !dlg.open && !document.hidden && st.frogs.some(id => badet(ort[id]))) laut('blubb'); }, 750);
setInterval(() => { if(bild1 === 'teich' && !dlg.open && !document.hidden && Object.values(akt).some(a => a.d === 'klangstein')) laut('klang', Math.floor(Math.random()*5)); }, 1300);

/* Das Hexenhaus steht ab und zu auf, läuft hin und her und lässt sich woanders nieder */
const HAUSPLATZ = [.16,.22,.27,.66,.71,.75]; // links und rechts von der Hexe
let hausOrt = .71, hexeOrt = .3, unterwegs = false; // Haus und Hexe laufen nie gleichzeitig
// Je breiter das Grundstück, desto weiter reicht das Ufer
const weit = a => { const n = stuecke(), lo = links(n)*.3, hi = (n-1+links(n))*.3; return a.flatMap(p => [p, p-.6, p+.6]).filter(p => p >= lo+.02 && p <= hi+.81); };
const amBaum = (p, w) => p < .7 && p + w/app.clientWidth > .47; // vor dem Hexenbaum bleibt niemand stehen
const imWeg = (haus, hexe) => { const b = app.clientWidth; return hexe < haus + 88/b && hexe + 50/b > haus; };
async function hausSpaziert(){
  const H = $('haus');
  if(!H || unterwegs || bild1 !== 'teich' || dlg.open || document.hidden || matchMedia("(prefers-reduced-motion:reduce)").matches) return false;
  unterwegs = true;
  const neuer = zufall(weit(HAUSPLATZ).filter(p => !amBaum(p, 88) && p !== hausOrt && !imWeg(p, hexeOrt))) ?? zufall(weit(HAUSPLATZ).filter(p => !amBaum(p, 88) && p !== hausOrt)), umweg = zufall(weit(HAUSPLATZ).filter(p => !amBaum(p, 88) && p !== hausOrt && p !== neuer));
  H.classList.add('steht'); await warte(1700);
  for(const p of [umweg, neuer]){ erFolgt(p*app.clientWidth);
    const ms = Math.max(900, Math.abs(p-hausOrt)*app.clientWidth*26);
    H.classList.add('geht'); H.style.transition = `left ${ms}ms linear`; H.style.left = p*100+'%'; hausOrt = p;
    await warte(ms); H.classList.remove('geht'); await warte(600);
  }
  H.classList.remove('steht'); erSchlaeft(); await warte(1500); await erKette; unterwegs = false; gastOrt();
  return true;
}
(function hausUhr(ms){ setTimeout(async () => hausUhr(await hausSpaziert() ? 35000+Math.random()*35000 : 5000), ms); })(12000);

/* Die Hexe spaziert regelmäßig ein Stück am Ufer entlang, der Stab zeigt in Laufrichtung */
async function hexeSpaziert(){
  const X = $('hexenbild');
  if(!X || unterwegs || bild1 !== 'teich' || dlg.open || document.hidden || matchMedia("(prefers-reduced-motion:reduce)").matches) return false;
  const ziel = zufall(weit([.03,.12,.21,.3,.39,.51,.6,.7,.8]).filter(p => !amBaum(p, 50) && Math.abs(p-hexeOrt) > .08 && !imWeg(hausOrt, p))); if(ziel === undefined) return false;
  unterwegs = true; if(erDa() && !erUnterwegs && !erImHaus() && Math.abs(ziel-hexeOrt) > .15 && Math.random() < .4){ await ausritt(ziel); unterwegs = false; return true; }
  const ms = Math.max(900, Math.abs(ziel-hexeOrt)*app.clientWidth*24);
  X.classList.toggle('links', ziel < hexeOrt); X.classList.add('geht');
  X.style.transition = `left ${ms}ms linear`; X.style.left = ziel*100+'%'; const L = ziel < hexeOrt; hexeOrt = ziel; tierLauf(ms, L);
  await warte(ms); X.classList.remove('geht'); $('tier')?.classList.remove('geht'); unterwegs = false;
  return true;
}
(function hexenUhr(ms){ setTimeout(async () => hexenUhr(await hexeSpaziert() ? 15000 : 4000), ms); })(5000);

let bauKat = '';
/* Zäune stehen auf der Kante eines Feldes. r: 0 unten, 1 rechts, 2 oben, 3 links. Dieselbe Kante gehört zwei Feldern, darum wird sie zum Vergleichen vereinheitlicht */
let zaunWahl = null, tipp = null;
const kante = (c, r) => { const x = sx(c), y = zeile(c), n = stuecke(); return r === 2 && y ? feldNr(x,y-1,n)+':0' : r === 3 && x ? feldNr(x-1,y,n)+':1' : c+':'+r; };
const zaunAn = (c, r) => st.zaun.find(z => kante(z.c,z.r) === kante(c,r));
function feldKante(e){ // die nächste Kante unter dem Finger, d: Abstand in Feldern
  const q = $('feld').getBoundingClientRect(), x = (e.clientX-q.left)/zelle, y = (e.clientY-q.top)/zelle, fx = x-Math.floor(x), fy = y-Math.floor(y), w = [1-fy, 1-fx, fy, fx], r = w.indexOf(Math.min(...w)); return {c:feldBei(e), r, d:w[r]};
}
const zaunNah = e => { const k = feldKante(e), z = k.c >= 0 && zaunAn(k.c,k.r); return z && k.d < (dekoAuf(k.c) ? .16 : .3) ? z : null; };
function zaunBau(z){
  const x = sx(z.c), y = zeile(z.c), quer = z.r%2 === 0, W = quer ? 1 : 24/72, H = (quer ? 64 : 116)/72, X = quer ? x : x+(z.r === 1)-W/2, Y = quer ? y+(z.r === 0 ? 1 : .3)-58/72 : y+1-112/72, L = WARE[z.id].licht;
  return (L ? `<div class="schein" style="--licht:${L};left:${(X+W/2-.9)*zelle}px;top:${(Y+H/2-.9)*zelle}px;width:${1.8*zelle}px;height:${1.8*zelle}px"></div>` : '')+`<div class="deko zaun ${zaunWahl === z ? 'gewz' : ''}" style="left:${X*zelle}px;top:${Y*zelle}px;width:${W*zelle}px;height:${H*zelle}px;z-index:${quer ? y+(z.r === 0 ? 2 : 1) : y+2}"><img src="${bildUri(z.id+(quer ? '_q' : '_l'))}" alt="${WARE[z.id].n}"></div>`;
}
function schale(){
  const alle = [...BODEN_ARTEN, ...DEKO].filter(k => st.lager[k] > 0), inKat = (k, f) => f === 'boden' ? WARE[k].art === 'boden' : WARE[k].kat === f, kats = ['boden', ...Object.keys(KATEGORIE)].filter(f => alle.some(k => inKat(k,f)));
  if(!kats.includes(bauKat)) bauKat = ''; const da = bauKat ? alle.filter(k => inKat(k,bauKat)) : alle;
  $('schalenkat').hidden = kats.length < 2; $('schalenkat').innerHTML = ['', ...kats].map(f => `<button data-a="baukat" data-id="${f}" aria-pressed="${f === bauKat}">${f ? KATEGORIE[f]?.n || "Ground" : "Everything"}</button>`).join('');
  if(werkzeug && !st.lager[werkzeug]) werkzeug = null;
  $('schale').innerHTML = da.map(k => `<button data-a="nimm" data-id="${k}" aria-pressed="${werkzeug===k}">${bild(k)}${WARE[k].n} ×${st.lager[k]}</button>`).join('');
  if(gewaehlt !== null || werkzeug || !st.zaun.includes(zaunWahl)) zaunWahl = null;
  const d = st.put.find(x => x.c === gewaehlt), b = !d && bodenAuf(gewaehlt), w = zaunWahl ? zaunWahl.id : d ? d.id : b && st.grid[gewaehlt];
  $('bautext').textContent = w ? `${WARE[w].n} selected. Press and hold to move it.` : istZaun(werkzeug) ? `${WARE[werkzeug].n}: Tap the edge of a tile.` : werkzeug ? `${WARE[werkzeug].n}: tap a tile.` : da.length ? "Tap, or press, hold and drag. Ground that is already laid can be moved too." : "Your storage is empty. Press and hold anything already in place to move it.";
  $('sp').hidden = !d && !zaunWahl; $('sp').textContent = zaunWahl || d && drehbar(d.id) ? "Turn" : "Flip"; $('ep').hidden = !w; $('rasterknopf').textContent = st.raster ? "Grid off" : "Grid on";
}
const bodenAuf = i => i >= 0 && i !== ALTAR && !imWegSteht(i) && WARE[st.grid[i]]?.art === 'boden';
function einpacken(){
  if(zaunWahl){ st.zaun = st.zaun.filter(z => z !== zaunWahl); st.lager[zaunWahl.id] = (st.lager[zaunWahl.id]||0)+1; zaunWahl = null; sichern(); return teich(); }
  const d = st.put.find(x => x.c === gewaehlt), k = d ? d.id : bodenAuf(gewaehlt) && st.grid[gewaehlt]; if(!k) return; if(d?.saat) return notiz(VOLLESBEET); let t = '';
  if(d) st.put = st.put.filter(x => x !== d);
  else { const grund = bodenGrund('.', gewaehlt); if(grund) return notiz(grund); const neu = st.grid.map((g,j) => j === gewaehlt ? '.' : g); t = ausziehen(ziehtAus(neu, k, gewaehlt)); st.grid = neu; }
  st.lager[k] = (st.lager[k]||0)+1; gewaehlt = null; sichern(); teich(); if(t) notiz(t);
}
function baue(i){
  const K = tipp && feldBei(tipp) === i ? feldKante(tipp) : {c:i, r:0, d:1};
  if(istZaun(werkzeug)){
    const da = zaunAn(K.c,K.r); if(da){ werkzeug = gewaehlt = null; zaunWahl = da; return teich(); }
    st.zaun.push({id:werkzeug, c:K.c, r:K.r}); st.lager[werkzeug]--; gewaehlt = null; sichern(); return teich();
  }
  if(!werkzeug && tipp && zaunNah(tipp)){ gewaehlt = null; zaunWahl = zaunNah(tipp); return teich(); }
  zaunWahl = null;
  const d = st.put.find(x => x.c === i);
  if(!werkzeug || (d && WARE[werkzeug].art === 'deko')){ gewaehlt = d || bodenAuf(i) ? i : null; werkzeug = null; return teich(); }
  if(imWegSteht(i)) return notiz("Something has to be cleared away here first.");
  const k = werkzeug, alt = st.grid[i]; let t = '';
  if(WARE[k].art === 'boden'){
    const grund = d?.saat && k === 'w' ? VOLLESBEET : bodenGrund(k, i); if(grund) return notiz(grund);
    const probe = [...st.grid]; probe[i] = k; if(alt !== '.') t = ausziehen(ziehtAus(probe, alt, i));
    if(d && !!WARE[d.id].nass !== (k === 'w')){ st.lager[d.id] = (st.lager[d.id]||0)+1; st.put = st.put.filter(x => x !== d); }
    if(alt !== '.') st.lager[alt] = (st.lager[alt]||0)+1;
    st.grid = probe;
  } else {
    if(!!WARE[k].nass !== (alt === 'w')) return notiz(WARE[k].nass ? "That belongs on the water." : "That needs solid ground.");
    st.put.push({id:k, c:i, s:0});
  }
  st.lager[k]--; gewaehlt = null; sichern(); teich(); if(t) notiz(t);
}

/* Deko gedrückt halten und an eine andere Stelle ziehen */
let griff = null, abgesetzt = 0; const VOLLESBEET = "Something is still growing in this bed. Harvest it first.";
const bodenGrund = (k, i) => st.grid[i] === k ? "That is already here."
  : st.grid[i] === '.' ? '' : (w => w && !(w.length && st.tut < FERTIG) ? '' : w ? "Frogs live here. Make room for them somewhere else first." : "Your team lives here, and it is out and about right now.")(ziehtAus(st.grid.map((g,j) => j === i ? k : g), st.grid[i], i));
const hindernis = (d, i) => istZaun(d.id) ? '' : i === d.c || i === d.von ? '' : i === ALTAR ? "The altar stands here." : imWegSteht(i) ? "Something has to be cleared away here first." : WARE[d.id].art === 'boden' && d.id === 'w' && st.put.find(x => x.c === i)?.saat ? VOLLESBEET : WARE[d.id].art === 'boden' ? d.von >= 0 ? st.grid[i] === d.id ? "That is already here." : '' : bodenGrund(d.id, i) : st.put.some(x => x.c === i) ? "Something already stands here."
  : !!WARE[d.id].nass !== (st.grid[i] === 'w') ? (WARE[d.id].nass ? "That belongs on the water." : "That needs solid ground.") : '';
// Ein liegender Boden zieht um. Ist das Ziel belegt, tauschen beide, so verliert kein Frosch seinen Platz
function bodenUmzug(von, i){
  const k = st.grid[von], d = st.put.find(x => x.c === i), raus = d && !!WARE[d.id].nass !== (k === 'w'); st.grid[von] = st.grid[i]; st.grid[i] = k;
  if(raus){ st.put = st.put.filter(x => x !== d); st.lager[d.id] = (st.lager[d.id]||0)+1; } sichern(); return raus ? `${WARE[d.id].n} no longer fits here and is now in storage.` : '';
}
function geistAn(g){
  const s = Math.max(40, zelle*1.15); g.geist = document.createElement('div'); g.geist.id = 'geist';
  g.geist.style.width = g.geist.style.height = s+'px'; g.geist.innerHTML = bild(g.d.id); app.append(g.geist);
}
function feldBei(e){
  const r = $('feld').getBoundingClientRect(), x = Math.floor((e.clientX-r.left)/zelle), y = Math.floor((e.clientY-r.top)/zelle);
  return feldNr(x, y, stuecke());
}
function ziehe(e){
  const g = griff, F = $('feld'), i = feldBei(e);
  if(g.geist){ g.geist.style.left = e.clientX+'px'; g.geist.style.top = e.clientY+'px'; }
  F.querySelectorAll(`[data-c="${g.d.c}"]`).forEach(el => {
    const deko = el.classList.contains('deko');
    el.style.transform = `translate(${e.clientX-g.x+$('feldrahmen').scrollLeft-g.s0}px,${e.clientY-g.y-zelle*.3}px)${deko ? ' scale(1.2)' : ''}`;
    if(deko) el.classList.add('gehoben');
  });
  F.querySelectorAll('.zelle').forEach(z => { const hier = +z.dataset.id === i, nein = hier && !!hindernis(g.d, i); z.classList.toggle('gew', hier && !nein); z.classList.toggle('nein', nein); });
  if(!g.lauf) randLauf();
}
// Am Rand zieht das Grundstück mit
function randLauf(){
  const g = griff; if(!g?.hoch) return;
  const R = $('feldrahmen'), q = R.getBoundingClientRect(), x = g.letzt.clientX, y = g.letzt.clientY, d = y < q.top || y > q.bottom ? 0 : x < q.left+36 ? -6 : x > q.right-36 ? 6 : 0;
  g.lauf = !!d; if(d){ R.scrollLeft += d; ziehe(g.letzt); requestAnimationFrame(randLauf); }
}
/* Grundstück durch Wischen bewegen. Außerhalb des Bauens übernimmt das am Handy der Browser selbst. */
let wisch = null, gewischt = 0;
for(const R of [$('feldrahmen'), $('wrahmen')]){
  R.addEventListener('pointerdown', e => { if(e.button || !e.isPrimary || (!bauen && e.pointerType !== 'mouse')) return; wisch = {R, id:e.pointerId, x:e.clientX, s:R.scrollLeft, an:false}; });
  R.addEventListener('click', e => { if(Date.now()-gewischt < 300) e.stopPropagation(); }, true);
}
addEventListener('pointermove', e => {
  if(!wisch || e.pointerId !== wisch.id) return; if(griff?.hoch){ wisch = null; return; }
  const d = e.clientX-wisch.x; if(Math.abs(d) > 12) wisch.an = true; if(wisch.an) wisch.R.scrollLeft = wisch.s-d;
});
const wischEnde = e => { if(!wisch || e.pointerId !== wisch.id) return; if(wisch.an) gewischt = Date.now(); wisch = null; };
addEventListener('pointerup', wischEnde); addEventListener('pointercancel', wischEnde);
$('feld').addEventListener('pointerdown', e => {
  if(!bauen || griff || !e.isPrimary || e.button) return;
  tipp = e; const c = feldBei(e), Z = !werkzeug && zaunNah(e), boden = c >= 0 && c !== ALTAR && !imWegSteht(c) && WARE[st.grid[c]]?.art === 'boden', d = Z ? {id:Z.id, c:-1, zaun:Z} : st.put.find(x => x.c === c) || boden && {id:st.grid[c], c:-1, von:c}; if(!d) return;
  const g = griff = {d, id:e.pointerId, x:e.clientX, y:e.clientY, s0:$('feldrahmen').scrollLeft, letzt:e, hoch:false};
  g.uhr = setTimeout(() => {
    if(griff !== g) return;
    g.hoch = true; werkzeug = null; gewaehlt = d.von >= 0 || d.zaun ? null : d.c; schale(); if(d.zaun){ geistAn(g); $('bautext').textContent = `${WARE[d.id].n}: Drag it to the edge of a tile.`; } if(d.von >= 0){ geistAn(g); $('bautext').textContent = `${WARE[d.id].n}: drag it to another tile.`; $('feld').querySelector(`.zelle[data-id="${d.von}"]`)?.classList.add('weg'); }
    try { $('feld').setPointerCapture(g.id); } catch {}
    ziehe(g.letzt);
  }, 280);
});
// Dasselbe aus dem Lager heraus: kurzes Wischen scrollt die Leiste, Halten hebt das Stück an.
$('schale').addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-id]'); if(!b || !bauen || griff || !e.isPrimary || e.button) return;
  const k = b.dataset.id, g = griff = {d:{id:k, c:-1}, id:e.pointerId, x:e.clientX, y:e.clientY, s0:$('feldrahmen').scrollLeft, letzt:e, hoch:false};
  g.uhr = setTimeout(() => {
    if(griff !== g || !bauen) return;
    g.hoch = true; werkzeug = gewaehlt = null; b.style.opacity = .5;
    $('sp').hidden = $('ep').hidden = true; $('bautext').textContent = `${WARE[k].n}: drag it onto a tile.`;
    geistAn(g); ziehe(g.letzt);
  }, 280);
});
$('schale').addEventListener('touchmove', e => { if(griff?.hoch && e.cancelable) e.preventDefault(); }, {passive:false});
$('schale').addEventListener('contextmenu', e => e.preventDefault());
$('schale').addEventListener('click', e => { if(Date.now() - abgesetzt < 350) e.stopPropagation(); }, true);
addEventListener('pointermove', e => {
  const g = griff; if(!g || e.pointerId !== g.id) return;
  g.letzt = e;
  if(g.hoch) ziehe(e);
  else if(Math.hypot(e.clientX-g.x, e.clientY-g.y) > 12){ clearTimeout(g.uhr); griff = null; }
});
const absetzen = e => {
  const g = griff; if(!g || e.pointerId !== g.id) return;
  clearTimeout(g.uhr); griff = null; if(!g.hoch) return;
  abgesetzt = Date.now();
  const i = e.type === 'pointerup' ? feldBei(e) : -1, grund = i < 0 ? '' : hindernis(g.d, i);
  if(g.geist){
    const k = g.d.id; g.geist.remove();
    if(g.d.zaun){ const K = i >= 0 && feldKante(e); if(K && !zaunAn(K.c,K.r)) Object.assign(g.d.zaun, {c:K.c, r:K.r}); zaunWahl = g.d.zaun; gewaehlt = null; sichern(); return teich(); }
    if(g.d.von >= 0){ const t = i >= 0 && i !== g.d.von && !grund ? bodenUmzug(g.d.von, i) : grund; gewaehlt = null; teich(); if(t) notiz(t); return; }
    if(i >= 0 && !grund && st.lager[k] > 0){ werkzeug = k; tipp = e; baue(i); werkzeug = null; gewaehlt = WARE[k].art === 'deko' && !istZaun(k) ? i : null; }
    else if(e.type === 'pointerup' && Math.hypot(e.clientX-g.x, e.clientY-g.y) < 12) werkzeug = k; // nur lange getippt
    teich(); if(grund) notiz(grund);
    return;
  }
  if(i >= 0 && i !== g.d.c && !grund && st.put.includes(g.d)){ g.d.c = i; sichern(); }
  gewaehlt = st.put.includes(g.d) ? g.d.c : null; teich();
  if(grund) notiz(grund);
};
addEventListener('pointerup', absetzen); addEventListener('pointercancel', absetzen);
// Das Loslassen nach dem Ziehen zählt nicht als Antippen.
$('feld').addEventListener('click', e => { if(Date.now() - abgesetzt < 350) e.stopPropagation(); }, true);
$('feld').addEventListener('contextmenu', e => { if(bauen) e.preventDefault(); });

/* ---------- Bestiarium, Team, Kessel ---------- */
function buch(){
  const alle = Object.keys(FROSCH), natur = NATUR, ids = alle.filter(id => natur.includes(id) || HOEHLENART.includes(id) && st.hoehle.da || MOORART.includes(id) && st.moor.tief || meine().includes(id)), hatM = meine().filter(moorArt).length, hatH = meine().filter(tiefArt).length, hatN = meine().filter(id => natur.includes(id)).length, hatZ = meine().filter(id => FROSCH[id].nur === 'zucht').length, z = zielFertig().length;
  fenster(kopf("Bestiary") + `<p>${hatN} of ${natur.length} species researched${hatZ ? ` and ${mal(hatZ,"bred frog","bred frogs")}` : ''}${hatH ? `, plus ${mal(hatH,"cave frog","cave frogs")}` : ''}${hatM ? `, plus ${hatM} from the Deep Misty Moor` : ''}${meine().includes('blick') ? ` ${hatH || hatM ? "and" : ", plus"} one from beyond the portal` : ''}. Tap an entry.</p><p><button class="${z?'haupt':''}" data-a="ziele">Research goals${z ? ` (${z} ready)` : ''}</button> <button data-a="wirkbuch">Status effects</button>${st.fluss.nr || st.fluss.strich ? " <button data-a=\"verlorene\">The Lost Ones</button>" : ''}</p><div class="buch">${ids.map(id => { const k = meine().includes(id); return `<button class="${k?stern(id)>5?'gold':'':'neu'}" data-a="steck" data-id="${id}">${k ? froschBild(id) : bild(id)}${k || st.seen.includes(id) ? FROSCH[id].n : "Unknown"}${k ? zeigSterne(id)+(zuchtOk() ? `<small class="zpunkte" aria-label="Breeding level ${zuchtstufe(id)} of 5">Bred ${zuchtstufe(id)}/5</small>` : '') : ''}</button>`; }).join('')}</div>`, bild1 === 'teich' ? teich : null);
}
// Forschungsketten: Erst wenn eine Stufe abgeholt ist, erscheint die nächste. lohn: Zahl der Kristalle oder ein Dekostück; da: erst sichtbar, wenn man davon weiß
const tiefArt = id => HOEHLENART.includes(id) || TIEFENART.includes(id), moorArt = id => MOORART.includes(id) || id === 'bolot', NATUR = Object.keys(FROSCH).filter(id => !eigeneSterne(id) && !tiefArt(id) && !moorArt(id)), ARTEN = () => meine().filter(id => NATUR.includes(id)).length, REZEPTE = () => REZEPT.filter(kennt).length, METER = () => Math.floor(st.rekord/METERPX), HOECHST = () => Math.max(0, ...meine().map(stern));
const KETTEN = [
  {n:"Frog species", ist:ARTEN, s:[{id:'arten', soll:6}, {id:'arten2', soll:10}, {id:'arten3', soll:14}, {id:'arten4', soll:NATUR.length, n:"Discover all the frog species of the forest", lohn:'goldfrosch'}].map(z => ({n:`Discover ${z.soll} frog species`, ...z}))},
  {n:"Stars", ist:HOECHST, s:[{id:'stern', soll:3}, {id:'stern4', soll:4}, {id:'stern5', soll:5}, {id:'stern6', soll:6, n:"Bring a species to the master class", lohn:'sternglas'}].map(z => ({n:`Bring a species to ${z.soll} stars`, ...z}))},
  {n:"Shadow Creature", ist:() => st.zaehl.schatten, s:[{id:'schatten', soll:10}, {id:'schatten2', soll:30}, {id:'schatten3', soll:75, lohn:'schattenlampe'}].map(z => ({n:`Defeat ${z.soll} shadow creatures`, ...z}))},
  {n:"Big opponents", geheim:1, s:[
    {id:'fuchs', n:"Drive away the Old Fox 3 times", soll:3, ist:() => st.siege}, {id:'dachs', n:"Get the badger to fall asleep", soll:1, ist:() => st.zaehl.dachs},
    {id:'reiher', n:"Defeat the Grey Heron", soll:1, ist:() => st.moor.siege, da:() => st.moor.pfad}, {id:'wut', n:"Calm the Raging Fox", soll:1, ist:() => st.zaehl.wut, da:() => st.finster}, {id:'wolf', n:"Find out what lives beneath the Dark Oak", soll:1, ist:() => +(st.finster > 1), da:() => st.finster},
    {id:'muhmen', n:"Interrupt the song of the three Aunties", soll:3, ist:muhmenTot, da:() => st.moor.phase}, {id:'tausend', n:"Close the blood-red portal", soll:1, lohn:3, ist:() => st.moor.blicke, da:() => st.moor.phase > 1},
    {id:'storch', n:"Defeat the Stork in the Deep Misty Moor", soll:1, lohn:2, ist:() => st.moor.storch, da:() => st.moor.tief}, {id:'nebling', n:"Look the Mistling in the eye", soll:1, lohn:2, ist:() => st.moor.nebling, da:() => st.moor.tief}, {id:'schwester', n:"Find out who lives in the Treetop", soll:1, lohn:2, ist:() => st.fall.siege, da:() => st.fall.tuer}]},
  {n:"Brew", ist:REZEPTE, s:[{id:'rezept3', soll:3}, {id:'rezept8', soll:8}, {id:'rezeptalle', soll:REZEPT.length, n:"Complete your recipe book", lohn:3}].map(z => ({n:`Know ${z.soll} recipes`, ...z}))},
  {n:"Tree Stump", ist:METER, s:HOEHEN.map((h,i) => ({id:'hoehe'+(i+1), soll:h/METERPX, n:`Climb ${h/METERPX} metres up the tree stump`, ...(i === 3 && {lohn:'himmelsnest'})}))},
  {n:"Breeding", s:[{id:'zucht1', n:"Let a spawn hatch", soll:1, ist:() => st.zaehl.zucht, da:() => st.moor.buch}, {id:'zucht5', n:"Bring a species to breeding level 5", soll:5, lohn:2, ist:() => Math.max(0, ...Object.values(st.zucht.stufe)), da:() => st.moor.buch}]},
  {n:"Crystal Cave", geheim:1, s:[
    {id:'geode', n:"Light up 3 geodes", soll:3, ist:() => st.hoehle.geoden, da:() => st.hoehle.da}, {id:'kwurm', n:"Defeat the Crystal Worm", soll:1, lohn:2, ist:() => st.hoehle.wurm, da:() => st.hoehle.da}, {id:'skoen', n:"Shatter the mirrors of the Mirror Queen", soll:1, lohn:2, ist:() => st.hoehle.spiegel, da:() => st.hoehle.da}]},
  {n:"cave frogs", ist:() => meine().filter(tiefArt).length, s:[{id:'tief1', soll:1, n:"Find a cave frog"}, {id:'tief3', soll:3}, {id:'tief5', soll:5, lohn:3}].map(z => ({n:`Find ${z.soll} cave frogs`, da:() => st.hoehle.da, ...z}))},
  {n:"Frogs of the Deep", ist:() => meine().filter(moorArt).length, s:[{id:'tm1', soll:1, n:"Find a frog of the Deep Misty Moor"}, {id:'tm3', soll:3}, {id:'tm4', soll:4, lohn:3}].map(z => ({n:`Find ${z.soll} frogs of the Deep Misty Moor`, da:() => st.moor.tief, ...z}))},
  {n:"Mine cart ride", ist:() => st.hoehle.lore, s:[150,300,500,800].map((m,i) => ({id:'lore'+(i+1), soll:m, n:`Ride the mine cart for ${m} metres`, da:() => st.hoehle.da, ...(i > 2 && {lohn:3})}))},
  {n:"Meadows", s:[{id:'wiesen', n:"Mow 10 meadows", soll:10, ist:() => st.zaehl.wiesen}]},
  {n:"Signs", s:[{id:'zeichen', n:"Upgrade a sign to level 3", soll:3, ist:() => Math.max(st.zst.kreis, st.zst.stern, st.zst.salz)}]}
];
function muhmenTot(){ return [0,1,2].filter(i => st.moor.tot >> i & 1).length; }
const amZug = k => k.s.find(z => !st.ziele.includes(z.id)), istZiel = (k, z) => Math.min(z.soll, (z.ist || k.ist)()), sichtbar = z => !z.da || z.da();
const zielFertig = () => KETTEN.map(k => [k, amZug(k)]).filter(([k,z]) => z && sichtbar(z) && istZiel(k,z) >= z.soll).map(([,z]) => z), lohnText = z => typeof z.lohn === 'string' ? WARE[z.lohn].n : kristalle(z.lohn || 1);
function ziele(text=''){
  fenster(kopf("Research goals") + `<p role="status">${text || `Once you complete a step, the next one appears. You have ${kristalle(st.kristall)}.`}</p><div class="liste">${KETTEN.map(k => { const z = amZug(k), nr = k.s.indexOf(z)+1;
    if(!z) return `<div class="aufgabe"><span>${k.n}<small>Fully researched</small></span><b>Done!</b></div>`; if(!sichtbar(z)) return ''; const i = istZiel(k,z);
    return `<div class="aufgabe"><span>${z.n}<small>${k.geheim || k.s.length < 2 ? '' : `Step ${nr} of ${k.s.length}. `}Reward: ${lohnText(z)}</small><div class="lade"><i style="width:${i/z.soll*100}%"></i></div></span>${i >= z.soll ? `<button class="haupt" data-a="abholen" data-id="${z.id}">Collect</button>` : `<b>${i} of ${z.soll}</b>`}</div>`; }).join('')}</div><button data-a="buch">Back to the bestiary</button>`, bild1 === 'teich' ? teich : null);
}
function abholen(id){ const z = zielFertig().find(z => z.id === id); if(!z) return; st.ziele.push(id); if(typeof z.lohn === 'string') st.lager[z.lohn] = (st.lager[z.lohn]||0)+1; else st.kristall += z.lohn || 1; sichern(); klang(); ziele(typeof z.lohn === 'string' ? `<b>${WARE[z.lohn].n}</b> is now in your storage under “Decorate”.` : `You receive ${kristalle(z.lohn || 1)} and now have ${st.kristall}.`); }
// Im Eintrag seitlich wischen: weiter zum nächsten erforschten Frosch
let blaettert = null;
const nachbar = (id, d) => { const a = Object.keys(FROSCH).filter(f => meine().includes(f)); return a[(a.indexOf(id)+d+a.length) % a.length]; };
dlg.addEventListener('pointerdown', e => { const b = dlg.querySelector('.blattern'); blaettert = b && e.isPrimary ? {b, id:e.pointerId, x:e.clientX, y:e.clientY} : null; });
addEventListener('pointercancel', () => blaettert = null);
addEventListener('pointerup', e => { const w = blaettert; blaettert = null; if(!w || e.pointerId !== w.id || !w.b.isConnected || !dlg.open) return;
  const x = e.clientX-w.x; if(Math.abs(x) < 50 || Math.abs(x) < 1.6*Math.abs(e.clientY-w.y)) return; gehalten = Date.now(); steck(w.b.children[x < 0 ? 2 : 0].dataset.id, ausTeam); });
let ausTeam = false; // Eintrag wurde aus der Teamauswahl geöffnet und führt dorthin zurück
function steck(id, team){
  quak(id);
  ausTeam = team === true;
  const F = FROSCH[id], k = meine().includes(id), name = k || st.seen.includes(id) ? F.n : "Unknown frog";
  if(!k) return fenster(kopf(name) + `<p>Habitat: ${LEBT[F.h]}, ${F.sel}</p><p>${F.wo}</p><p>It needs ${FELDER} free ${HAB[F.h]}. ${platz(st.grid,st.frogs,F.h) > 0 ? "There is room for it." : "There is no room for it yet."}</p><button data-a="buch">Back to the bestiary</button>`);
  const s = stern(id), Zs = zuchtstufe(id), Zb = ZUCHT[Zs], plusZ = n => n ? `<small>+${n} bred</small>` : '', w = werte(id, s, Zs, st.baum), [kn, kt] = kannText(kaempfer(id));
  fenster((ausTeam ? kopf(F.n).replace("data-a=\"zu\" aria-label=\"Close\"", "data-a=\"teamzurueck\" aria-label=\"Back to team selection\"") : kopf(F.n)) + `${meine().length > 1 ? `<div class="blattern"><button data-a="blaettern" data-id="${nachbar(id,-1)}" aria-label="Previous frog">‹</button><span>${Object.keys(FROSCH).filter(f => meine().includes(f)).indexOf(id)+1} of ${meine().length}</span><button data-a="blaettern" data-id="${nachbar(id,1)}" aria-label="Next frog">›</button></div>` : ''}<div class="blatt ${s > 5 ? 'gold' : ''}">${froschBild(id)}${s > 1 ? `<div class="formen" role="group" aria-label="Forms so far">${Array.from({length:s}, (_,i) => `<button data-a="form" data-id="${id}${i+1}" aria-pressed="${i+1 === s}" aria-label="${i > 4 ? "Master class" : "Form with "+mal(i+1,"star","stars")}">${froschBild(id,i+1)}</button>`).join('')}</div>` : ''}${id in st.glitzer ? `<p><button data-a="glanz" data-id="${id}" aria-pressed="${glanz1(id)}">${glanz1(id) ? "Show normal colour" : "Show glittering"}</button></p>` : ''}${wach(id) ? '' : `<p>Recovering at the altar for another ${minuten(id)} min.</p>${st.trank ? `<button class="haupt" data-a="wecken">${st.frogs.filter(f => !wach(f)).length > 1 ? "Give a healing potion and wake everyone" : "Give a healing potion and wake it"} (have ${st.trank})</button>` : "<p>You have no healing potion right now.</p>" + (ausTeam ? '' : "<button class=\"haupt\" data-a=\"kessel\">To the witch’s cauldron</button>")}`}<div class="werte"><div><b>${w.l}</b>Life${plusZ(Zb.l)}</div><div><b>${w.k}</b>Strength${plusZ(Zb.k)}</div><div><b>${w.t}</b>Speed${plusZ(Zb.t)}</div></div>
  <p>${zeigSterne(id)}<br>${s > 5 ? "This species is fully researched." : `${st.anz[id]} of ${schwellen(id)[s]} frogs until ${s > 4 ? "master class" : `star ${s+1}`}`}</p><div class="lade"><i style="width:${s > 5 ? 100 : st.anz[id]/schwellen(id)[s]*100}%"></i></div>
  ${Zs || zuchtOk() ? `<p class="zstufe">Breeding level ${Zs} of 5${Zs < 5 ? `, next: ${ZUCHTTEXT[Zs+1]}` : ''}</p><div class="fuenf" aria-hidden="true">${[1,2,3,4,5].map(n => `<i class="${n <= Zs ? 'an' : ''}"></i>`).join('')}</div>` : ''}
  <dl><dt>${kn}</dt><dd>${kt}</dd><dt>Mutation</dt><dd>${F.mut}</dd><dt>Trait</dt><dd>${F.art}${s > 4 ? `. ${s > 5 ? F.eig6 : F.eig}` : ", helps from 5 stars"}</dd><dt>Habitat</dt><dd>${LEBT[F.h]}, ${F.sel}</dd><dt>Note</dt><dd>${F.txt}${s > 1 ? ' '+F.txt2 : ''}</dd>${s > 3 ? `<dt>Trail</dt><dd>${F.spur}</dd>` : ''}</dl>${s > 2 && s < 6 ? `<img class="skizze" src="${fetzen(id)}" alt="Torn charcoal sketch of an unknown shape">` : ''}<p>${obdachlos(id) ? `It is waiting for ${FELDER} free ${HAB[F.h]}.` : ausTeam ? "<button class=\"haupt\" data-a=\"teamzurueck\">Back to team selection</button>" : `<button data-a="ritualfrosch" data-id="${id}">To the altar ritual</button>`}</p></div>`, ausTeam ? teamZurueck : bild1 === 'teich' ? teich : null);
}
/* Höchstens drei Tränke passen in die Tasche. Sie bleiben im Vorrat, bis sie im Kampf gebraucht werden. */
const KAMPFTRANK = Object.keys(TRANK).filter(k => TRANK[k].kampf), summeVon = p => Object.values(p).reduce((a,b) => a+b, 0);
function gepackt(){ // die Auswahl vom letzten Mal, soweit der Vorrat noch reicht
  const p = {}; let frei = packt(st.baum); for(const k of KAMPFTRANK){ const n = Math.min(frei, hat(k), st.pack ? zahl(st.pack[k]) : k === 'trank' ? packt(st.baum) : 0); if(n){ p[k] = n; frei -= n; } } return p;
}
const hatSkill = k => k === 'mond' || SKILL[k] && ast(st.baum, SKILL[k].ast, 5), meinSkill = () => hatSkill(st.skill) ? st.skill : 'mond', knospen = () => Object.values(st.baum).reduce((a,b) => a+b, 0);
const naechste = a => BAUM[a].s[st.baum[a]||0], bezahlbar = a => naechste(a) && st.kristall >= naechste(a).k;
const skillText = k => SKILL[k].t.replace(/\d+/, k === 'kreis' ? ast(st.baum,'wurzel',7) ? 8 : 6 : k === 'quell' ? 7 : mondKraft({baum:st.baum, nord:0, rot:blut()}, k));
function skillWahl(){
  const da = Object.keys(SKILL).filter(hatSkill); if(da.length < 2) return '';
  return `<h3>Witch skill</h3><div class="tasche skills">${da.map(k => `<button data-a="skill" data-id="${k}" aria-pressed="${meinSkill() === k}">${bild('s_'+k)}${SKILL[k].n}<small>${skillText(k)}</small></button>`).join('')}</div>`;
}
function skill(k){ if(!hatSkill(k)) return; st.skill = k; sichern(); laut({mond:'mond', kreis:'wurzel', blut:'macht', quell:'wasser'}[k]); const y = dlg.scrollTop; if(dlg.querySelector('.hexenbaum')) hexenbaum(); else teamwahl(teamZu.knopf, teamZu.weiter); dlg.scrollTop = y; }
let knospe = null; // [Ast, Nummer], im Baum angetippt
function hexenbaum(text=''){
  const leer = !knospen(); if(!knospe || !BAUM[knospe[0]]?.s[knospe[1]]){ const a = Object.keys(BAUM).find(bezahlbar) || Object.keys(BAUM).find(naechste) || 'wurzel'; knospe = [a, Math.min(BAUM[a].s.length-1, st.baum[a]||0)]; }
  const [a, i] = knospe, N = BAUM[a].s[i], hab = st.baum[a]||0, dran = i === hab;
  fenster(kopf("Witch’s Tree") + `<p role="status">${text || (leer ? "Overnight a tree has sprouted on the bank. Give it <b>magic crystals</b> and it strengthens all your frogs. A new witch skill waits on three of its branches, and the top one helps you at home." : `You have ${kristalle(st.kristall)}.`)}</p>
  <div class="hexenbaum"><img src="${baumBild(st.baum)}" alt="">${Object.keys(BAUM).map(b => BAUM[b].s.map((n,j) => { const [x,y] = KNOSPEN[b][j], da = j < (st.baum[b]||0), jetzt = j === (st.baum[b]||0); return `<button class="${b} ${da ? 'da' : jetzt ? 'jetzt' : 'zu'} ${n.skill ? 'gross' : ''}" data-a="knospe" data-id="${b}:${j}" aria-pressed="${b === a && j === i}" aria-label="${n.n}, ${da ? "unlocked" : jetzt ? kristalle(n.k) : "still closed"}" style="left:${x/3.6}%;top:${(y+120)/BAUMHOCH*100}%">${n.skill ? bild('s_'+n.skill) : da ? '<i></i>' : `<b>${n.k}</b>`}</button>`; }).join('')).join('')}</div>
  <div class="aufgabe"><span><b>${N.n}</b><small>${BAUM[a].n}, ${BAUM[a].t}</small>${N.t}</span>${i < hab ? "<b>In bloom</b>" : dran ? `<button class="haupt" data-a="wachse" data-id="${a}" ${st.kristall >= N.k ? '' : 'disabled'}>${kristalle(N.k)}</button>` : "<small>The bud before it comes first</small>"}</div>${leer ? `<p>You have ${kristalle(st.kristall)}.</p>` : ''}${skillWahl()}`, teich);
}
function wachse(a){
  const N = BAUM[a] && naechste(a); if(!N || st.kristall < N.k) return; st.kristall -= N.k; st.baum[a] = (st.baum[a]||0)+1; if(N.skill) st.skill = N.skill; sichern(); klang(); if(N.skill) setTimeout(() => laut('glitzer'),250);
  const y = dlg.scrollTop; knospe = [a, Math.min(BAUM[a].s.length-1, st.baum[a])]; hexenbaum(`<b>${N.n}</b> has blossomed! ${N.t}${N.skill ? " It is selected right away." : ''}`); dlg.scrollTop = y;
}
function taschenWahl(){
  const da = KAMPFTRANK.filter(hat), p = gepackt(); if(!da.length) return '';
  return `<h3>Bag: ${summeVon(p)} of ${packt(st.baum)} potions</h3><div class="tasche">${da.map(k => `<button data-a="packe" data-id="${k}" aria-pressed="${!!p[k]}">${bild('t_'+k)}${TRANK[k].n}<small>${p[k] || 0} packed, ${hat(k)} in stock</small></button>`).join('')}</div>`;
}
function packe(k){ const p = gepackt(); if(hat(k) > (p[k]||0) && summeVon(p) < packt(st.baum)) p[k] = (p[k]||0)+1; else p[k] = 0; st.pack = p; const y = dlg.scrollTop; teamwahl(teamZu.knopf, teamZu.weiter); dlg.scrollTop = y; }
const inTasche = k => Math.min(hat(k), (st.run.pack ??= gepackt())[k] || 0);
let teamZu = null;
const teamZurueck = () => teamwahl(teamZu.knopf, teamZu.weiter);
// Frosch in der Teamauswahl gedrückt halten: Bestiariumseintrag öffnen
let halten = null, gehalten = 0;
dlg.addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-a=team]'); if(!b || halten || !e.isPrimary || e.button) return;
  const g = halten = {id:e.pointerId, x:e.clientX, y:e.clientY, offen:false};
  g.uhr = setTimeout(() => { if(halten !== g || !dlg.open || !b.isConnected) return; g.offen = true; steck(b.dataset.id, true); }, 400);
});
addEventListener('pointermove', e => { const g = halten; if(g && !g.offen && e.pointerId === g.id && Math.hypot(e.clientX-g.x, e.clientY-g.y) > 12){ clearTimeout(g.uhr); halten = null; } });
const haltenEnde = e => { const g = halten; if(!g || e.pointerId !== g.id) return; clearTimeout(g.uhr); halten = null; if(g.offen) gehalten = Date.now(); };
addEventListener('pointerup', haltenEnde); addEventListener('pointercancel', haltenEnde);
dlg.addEventListener('contextmenu', e => { if(halten || e.target.closest('[data-a=team]')) e.preventDefault(); });
// Das Loslassen danach zählt nicht als Antippen.
dlg.addEventListener('click', e => { if(Date.now() - gehalten < 350) e.stopPropagation(); }, true);
function teamwahl(knopf, weiter){
  teamZu = {knopf, weiter}; st.team = st.team.filter(wach);
  fenster(kopf("Your team") + `<p>Choose up to 3 frogs. Hold one down to read its entry.</p><div class="buch">${st.frogs.map(id => `<button data-a="team" data-id="${id}" aria-pressed="${st.team.includes(id)}" ${wach(id)?'':'aria-disabled="true"'}>${froschBild(id)}${FROSCH[id].n}<small>${wach(id) ? faehigkeit(id) : "back in "+minuten(id)+" min"}</small></button>`).join('')}</div>
  ${imDungeon ? '' : skillWahl()+taschenWahl()}${st.frogs.some(id => !wach(id)) ? "<p>Exhausted frogs are resting. A healing potion at the altar wakes them at once.</p>" : ''}<p><button class="haupt los" data-a="teamlos" ${st.team.length?'':'disabled'}>${knopf}</button></p>`);
}
const zeigeZutaten = z => Object.entries(z).map(([k,n]) => `<span class="zt ${st.ing[k] < n ? 'fehlt' : ''}">${bild(zbild(k))}${st.ing[k]}/${n} ${ZUTAT[k].n}</span>`).join('');
const rezeptKarte = k => { const T = TRANK[k]; return `<div class="rezept">${bild('t_'+k)}<div><b>${T.n}</b> <span>(you have ${hat(k)})</span><small>${T.txt}</small><div class="zts">${T.von ? T.von.map(v => `<span class="zt ${hat(v) ? '' : 'fehlt'}">${bild('t_'+v)}${hat(v)}/1 ${TRANK[v].n}</span>`).join('') : zeigeZutaten(T.z)}</div><div class="reihe"><button data-a="braue" data-id="${k}" ${kannBrauen(k)?'':'disabled'}>${T.von ? "Combine" : T.futter ? "Mix" : "Brew"}</button>${[3,5].filter(n => n <= KESSEL[st.kessel].kann).map(n => `<button data-a="braue" data-id="${k}:${n}" ${kannBrauen(k,n)?'':'disabled'} aria-label="${n} in stock">× ${n}</button>`).join('')}${T.futter ? `<button data-a="vogelhaus" ${hat(k) && st.put.some(d => d.id === 'vogelhaus') ? '' : 'disabled'}>To the bird house</button>` : T.kampf ? '' : `<button data-a="trinke" data-id="${k}" ${hat(k) && !wirktSchon(k) ? '' : 'disabled'}>Use</button>`}</div></div></div>`; };
// Verschmierte Seiten: Sobald ein Versuch mindestens zwei Zutaten eines unbekannten Rezepts traf, sind sie dort lesbar
const lesbar = k => Object.keys(TRANK[k].z).filter(z => st.versuche.some(v => { const m = v.split(':')[0].split('+'); return m.includes(z) && m.filter(x => TRANK[k].z[x]).length > 1; }));
function seiten(){
  const a = REZEPT.filter(k => !kennt(k)).map(k => [k, lesbar(k), Object.keys(TRANK[k].z).length]).sort((p,q) => q[1].length/q[2]-p[1].length/p[2]);
  return `<h3>Smudged pages</h3><p>When two ingredients go together in an experiment, they become readable here.</p><div class="seiten">${a.map(([k,l,n]) => `<div class="${l.length ? 'halb' : ''}"><small>${TRANK[k].futter ? "Bird food" : "Potion"}</small><span class="zts">${l.map(z => `<span class="zt">${bild(zbild(z))}${ZUTAT[z].n}</span>`).join('')}${'<i>?</i>'.repeat(n-l.length)}</span><b>${l.length} of ${n} discovered</b>${l.length ? `<button data-a="weitermix" data-id="${k}" ${l.every(z => st.ing[z]) ? '' : 'disabled'}>Continue with this</button>` : ''}</div>`).join('')}</div>`;
}
function kessel(text=''){
  Q = null; const buch = REZEPT.filter(kennt), kombi = Object.keys(TRANK).filter(k => TRANK[k].von), rest = REZEPT.length-buch.length, N = KESSEL[st.kessel+1], bekannt = st.kessel < 2 || st.hoehle.da, an = Object.keys(st.wirkt).filter(k => st.wirkt[k]), haus = st.put.some(d => d.id === 'vogelhaus');
  fenster(kopf(KESSEL[st.kessel].n) + (text ? `<p role="status"><b>${text}</b></p>` : '') + (an.length ? `<p>Still working: ${an.map(k => TRANK[k].n).join(', ')}.</p>` : '') + `<div class="reihe">${rest ? "<button class=\"w\" data-a=\"mischen\">Try something out yourself</button>" : ''}${N && bekannt ? `<button class="w ${zuchtReicht(N) ? 'haupt' : ''}" data-a="kesselbau" ${zuchtReicht(N) ? '' : 'disabled'}>Improve the cauldron</button>` : ''}</div>${N ? bekannt ? `<div class="aufgabe ausbau"><span><b>${N.n}</b><small>${N.t}</small><span class="zts">${zeigeZutaten(N.z)}<span class="zt ${st.staub < N.s ? 'fehlt' : ''}">${bild('staub')}${st.staub.toLocaleString('en-GB')}/${N.s.toLocaleString('en-GB')} dust</span></span></span></div>` : "<p>The witch lacks the material for an even better cauldron. Perhaps it lies deep under the earth.</p>" : ''}<h3>Recipe book</h3><p>${buch.length} of ${REZEPT.length} recipes</p><div class="lade"><i style="width:${buch.length/REZEPT.length*100}%"></i></div><div class="liste">${buch.filter(k => !TRANK[k].futter).map(rezeptKarte).join('')}</div>${st.kessel > 2 ? `<h3>Combination potions</h3><p>Two finished potions become one. It works twice over and takes up only one space in the bag.</p><div class="liste">${kombi.map(k => kennt(k) ? rezeptKarte(k) : `<div class="rezept leer">${bild('t_'+k)}<div><b>${TRANK[k].n}</b><small>For this you need the recipes ${TRANK[k].von.map(v => TRANK[v].n).join(" and ")}.</small></div></div>`).join('')}</div>` : ''}${st.hoehle.boden ? `<h3>Baits</h3><div class="liste"><div class="rezept">${bild('hkoeder')}<div><b>Cave Bait</b> <span>(you have ${st.lager.hkoeder||0})</span><small>${WARE.hkoeder.txt}</small><div class="zts">${zeigeZutaten(HOEHLENKOEDER)}</div><div class="reihe"><button data-a="hkoeder" ${zuchtReicht({s:0, z:HOEHLENKOEDER}) ? '' : 'disabled'}>Knead</button></div></div></div></div>` : ''}${buch.some(k => TRANK[k].futter) ? `<h3>Bird food</h3>${haus ? '' : "<p>To put it out you need a <b>bird house</b>. You can build one in the workshop in the witch’s house.</p>"}<div class="liste">${buch.filter(k => TRANK[k].futter).map(rezeptKarte).join('')}</div>` : ''}
  ${rest ? seiten() : "<p>Your recipe book is complete!</p>"}
  <h3>Your supplies</h3><div class="vorrat">${Object.keys(ZUTAT).filter(k => !ZUTAT[k].tief || st.hoehle.da || st.ing[k]).map(k => `<div class="${st.ing[k] ? '' : 'leer'}">${bild(zbild(k))}<b>${st.ing[k]}</b> ${ZUTAT[k].n}<small>${ZUTAT[k].wo}</small></div>`).join('')}</div>
  <h3>Witch skill</h3><p>${SKILL[meinSkill()].n} charges during a fight through attacks and hits.${st.hoehle.samen > 2 ? " New skills grow on the witch’s tree on the bank." : ''}</p><h3>Signs you know</h3><p>${zeichenText('kreis')}<br>${st.zst.stern ? zeichenText('stern') : "The Old Fox is still guarding a second one."}</p><p>Tap a sign stone at the pond to upgrade the sign.</p>`);
}
const wirktSchon = k => (TRANK[k].von || [k]).some(v => st.wirkt[v]);
function kesselbau(){ const N = KESSEL[st.kessel+1]; if(!N || st.kessel > 1 && !st.hoehle.da || !zuchtReicht(N)) return; st.staub -= N.s; for(const z in N.z) st.ing[z] -= N.z[z]; st.kessel++; sichern(); klang(); setTimeout(() => laut('blubb'), 500); kessel(`The ${N.n} bubbles for the first time!`); }
function hkoeder(){ if(!st.hoehle.boden || !zuchtReicht({s:0, z:HOEHLENKOEDER})) return; beginne("Knead cave bait", 'kessel', [...handgriffe(HOEHLENKOEDER), teigKneten], koederFertig, 'hkoeder'); }
function koederFertig(){ Q = null; if(!zuchtReicht({s:0, z:HOEHLENKOEDER})) return kessel(); for(const z in HOEHLENKOEDER) st.ing[z] -= HOEHLENKOEDER[z]; st.lager.hkoeder = (st.lager.hkoeder||0)+1; sichern(); klang();
  fenster(`<div class="blatt"><h2>Cave Bait</h2>${bild('hkoeder')}<p>Nice and sticky, and it sparkles a little. Down in the cave nobody can resist that.</p><p>You now have ${st.lager.hkoeder} of them. Put it out at the altar.</p><div class="reihe"><button class="w" data-a="kessel">To the cauldron</button>${zuchtReicht({s:0, z:HOEHLENKOEDER}) ? "<button class=\"haupt w\" data-a=\"hkoeder\">Knead another one</button>" : "<button class=\"haupt w\" data-a=\"zu\">Done</button>"}</div></div>`); }
const benutzen = k => { const T = TRANK[k], knopf = (a, t, ok=1) => `<button data-a="${a}" data-id="${k}" ${ok ? '' : 'disabled'}>${t}</button>`; return T.futter ? st.put.some(d => d.id === 'vogelhaus') ? knopf('vogelhaus',"To the bird house") : "<small><b>Needs a bird house</b></small>" : T.kampf ? "<small><b>For fights</b></small>" : knopf('trinkehier', wirktSchon(k) ? "Already working" : "Use", !wirktSchon(k)); };
function inventar(text=''){
  const fach = (t, a) => a.length ? `<h3>${t}</h3><div class="vorrat">${a.map(([b,n,name,txt,,k]) => `<div>${bild(b)}<b>${n}</b> ${name}<small>${txt}</small>${k ? benutzen(k) : ''}</div>`).join('')}</div>` : '', lager = art => Object.keys(WARE).filter(k => WARE[k].art === art && st.lager[k] > 0).map(k => [k, st.lager[k], WARE[k].n, WARE[k].txt]);
  const tr = Object.keys(TRANK).filter(k => hat(k) > 0).map(k => ['t_'+k, hat(k), TRANK[k].n, TRANK[k].txt, TRANK[k].futter, k]);
  const h = (funde() || st.hoehle.seiten > st.hoehle.gelesen || st.hoehle.samen === 1 ? fach("Finds", [...Object.keys(st.fund).filter(k => st.fund[k]).map(k => [k, st.fund[k], k === 'knochen' ? "Bones" : FUND[k].n, st.filin ? "Show this to Professor Filin at night." : "Someone should identify this."]), ...(st.hoehle.seiten > st.hoehle.gelesen ? [['buch15', st.hoehle.seiten-st.hoehle.gelesen, st.hoehle.seiten-st.hoehle.gelesen > 1 ? "Book pages" : "Book page", "Barely readable. Perhaps someone can decipher it."]] : []), ...(st.hoehle.samen === 1 ? [['same', 1, "Strange Seed", "There is a patch of loose soil on the bank of your pond."]] : [])]) : '') + fach("Ingredients", Object.keys(ZUTAT).filter(k => st.ing[k]).map(k => [zbild(k), st.ing[k], ZUTAT[k].n, ZUTAT[k].wo])) + fach("Potions", tr.filter(x => !x[4])) + fach("Bird food", tr.filter(x => x[4])) + fach("Baits", lager('koeder')) + fach("Ground", lager('boden')) + fach("Decorations", lager('deko')) + (st.bretter ? fach("Workshop", [['holz', st.bretter, st.bretter === 1 ? "plank" : "planks", "For building in the witch’s house."]]) : '');
  fenster(kopf("Your bag") + (text ? `<p role="status"><b>${text}</b></p>` : '') + `<p>${st.staub.toLocaleString('en-GB')} magic dust and ${kristalle(st.kristall)}</p>${figurZeit() ? `<p><b>Active now.</b> ${figurZeit()}</p>` : ''}${st.klotz ? fach("From the forest", [['klotz', st.klotz, st.klotz > 1 ? "Carving Blocks" : "Carving Block", "Carve it into a figurine in the workshop."]]) : ''}${h || "<p>Otherwise it is still empty.</p>"}`, bild1 === 'teich' ? teich : null);
}
/* Vogelhaus: eine Portion Futter pro Spieltag, sie wirkt am nächsten Morgen */
const FUTTER = Object.keys(TRANK).filter(k => TRANK[k].futter);
const lohnt = k => { const f = TRANK[k].futter; return f === 'glitzer' || f === 'honig' || elsterWaren().some(w => WARE[w].art === f); };
function vogelhaus(){
  const da = FUTTER.filter(hat), F = st.futter;
  fenster(kopf("Bird House") + (F ? `<div class="blatt">${bild('t_'+F.k)}<p>In here: <b>${TRANK[F.k].n}</b>. ${TRANK[F.k].txt}</p><p>By tomorrow morning it will surely be picked clean.</p></div>`
    : da.length ? `<p>What will you put inside? One portion lasts for a day.</p><div class="liste">${da.map(k => `<button class="ware" data-a="fuettere" data-id="${k}" ${lohnt(k) ? '' : 'disabled'}>${bild('t_'+k)}<span>${TRANK[k].n}<small>${lohnt(k) ? TRANK[k].txt : TRANK[k].futter === 'boden' ? "Other grounds are only available once you have researched 5 species." : "The magpie has nothing new of that kind for you right now."}</small></span><b>×${hat(k)}</b></button>`).join('')}</div>`
    : `<div class="blatt">${bild('vogelhaus')}<p>The bird house is empty. You can mix bird food in the witch’s cauldron.</p><button class="haupt" data-a="kessel">To the cauldron</button></div>`));
}
function fuettere(k){
  if(!hat(k) || st.futter || !TRANK[k].futter || !lohnt(k)) return; if(!st.put.some(d => d.id === 'vogelhaus')) return notiz("For that you first need a bird house at the pond.");
  elsterHeute(); gibTrank(k,-1); st.futter = {k, tag:HEUTE()}; sichern(); laut('fund'); dlg.close(); teich(); notiz(`${TRANK[k].n} is in the bird house. Tomorrow morning you will see what it does.`);
}
/* Ausprobieren: zwei oder drei Zutaten, je ein Stück. Jeder Versuch steht danach in den Notizen. */
let mix = [];
const mixKey = () => [...mix].sort().join('+'), NOTIZ = n => n > 2 ? "almost!" : n > 1 ? "two go together" : "don’t go together at all";
function mischen(text=''){
  mix = mix.filter(k => st.ing[k] > 0); const war = st.versuche.find(v => v.startsWith(mixKey()+':')), y = dlg.open ? dlg.scrollTop : 0;
  fenster(kopf("Try something new") + `<p role="status">${text || "Choose two or three ingredients. Each attempt uses up one of each."}</p><div class="tasche">${Object.keys(ZUTAT).filter(k => st.ing[k]).map(k => `<button data-a="mixe" data-id="${k}" aria-pressed="${mix.includes(k)}">${bild(zbild(k))}${ZUTAT[k].n}<small>have ${st.ing[k]}</small></button>`).join('') || "<p>You don’t have any ingredients yet.</p>"}</div>
  <p>${mix.length ? `In the cauldron: <b>${mix.map(k => ZUTAT[k].n).join(', ')}</b>` : "The cauldron is still empty."}${war ? ` <br>You have already tried that: ${NOTIZ(+war.split(':')[1])}.` : ''}</p>
  <div class="reihe"><button data-a="kessel">Back</button><button class="haupt w" data-a="probiere" ${mix.length > 1 && !war ? '' : 'disabled'}>Into the cauldron with it!</button></div>
  ${st.versuche.length ? `<h3>Your notes</h3><ul class="notizen">${[...st.versuche].reverse().map(v => { const [z,n] = v.split(':'); return `<li class="${n > 1 ? 'gut' : ''}">${z.split('+').map(k => ZUTAT[k]?.n || k).join(', ')}: ${NOTIZ(+n)}</li>`; }).join('')}</ul>` : ''}`);
  dlg.scrollTop = y;
}
function probiere(){
  if(mix.length < 2 || mix.some(k => st.ing[k] < 1)) return; const e = mische(mix, ['trank', ...st.rezepte]);
  if(e.rezept && !e.neu) return mischen(`You already know this one: ${TRANK[e.rezept].n}! You keep the ingredients.`);
  mix.forEach(k => st.ing[k]--); laut('plumps');
  if(e.rezept){
    const k = e.rezept; st.rezepte.push(k); gibTrank(k,1); mix = []; sichern(); setTimeout(klang,350);
    return fenster(`<div class="blatt"><h2>A new recipe!</h2>${bild('t_'+k)}<p>It bubbles, it sparkles, and suddenly it smells just right: <b>${TRANK[k].n}</b>.</p><p>${TRANK[k].txt}</p><p>The witch writes it all down in her recipe book. You even have one portion ready already.</p><button class="haupt" data-a="kessel">To the recipe book</button></div>`);
  }
  const les = () => REZEPT.reduce((s,k) => s+(kennt(k) ? 0 : lesbar(k).length), 0), vorher = les(), n = e.treffer; st.versuche.push(mixKey()+':'+n); sichern(); setTimeout(() => laut('weg'),300); mix = [];
  mischen((n > 1 ? n === 2 && st.versuche.at(-1).split('+').length === 2 ? "<b>It hisses and smells lovely!</b> These two belong together, but something is still missing." : "<b>Poof!</b> Two of them get along splendidly. The third ingredient got in the way." : "<b>Poof!</b> A black cloud rises. Nothing here went together at all.") + (les() > vorher ? " Something becomes readable on a smudged page of the recipe book." : ''));
}
function trinke(k, zeig=kessel){
  if(!hat(k) || TRANK[k].kampf || TRANK[k].futter || wirktSchon(k)) return; gibTrank(k,-1); laut('trank'); setTimeout(() => laut('licht'),400);
  if(k === 'daemmer'){ st.versatz += (.5-uhr(spielzeit()).p%.5)*SPIELTAG+61e3; sichern(); dlg.close(); teich(); return notiz(nacht() ? "The sky grows dark. It is night." : "The sun leaps over the hills. A new morning!"); }
  (TRANK[k].von || [k]).forEach(v => st.wirkt[v] = true); sichern(); zeig({leucht:"Your next spawn is glowing. Surprises are three times as likely.", goldernte:"Your next meadow gives double loot, and the next dungeon boss is sure to leave a magic crystal.", locke:"Put out a bait now, it works at once.", ernte:"Your next meadow gives double loot.", glueck:"Luck is on your side. Off to the next dungeon boss!"}[k]);
}
const ZNAME = {kreis:"Circle", stern:"star", salz:"Salt"}, salzFund = n => `+${n} ${ZUTAT.sonne.n} at night, +${n} ${ZUTAT.tau.n} by day${n > 4 ? " and sometimes a fern blossom in the sunshine" : ''}`;
const zeichenText = z => `${ZNAME[z]}, level ${st.zst[z]}: ${z === 'salz' ? salzFund(st.zst.salz) : z === 'kreis' ? `+${st.zst[z]*20}% loot on the meadow` : `${st.zst[z]*20}% chance of something rare`}`;
const preisText = p => [p.s && `${p.s.toLocaleString('en-GB')} magic dust`, p.k && kristalle(p.k)].filter(Boolean).join(" and ");
const kannZahlen = p => st.staub >= (p.s||0) && st.kristall >= (p.k||0), zahle = p => { st.staub -= p.s||0; st.kristall -= p.k||0; };
// Liegt genug Staub bereit, sammelt der erste Tipp ihn nur ein; erst der nächste öffnet den Altar. Kleinstmengen bleiben liegen, sonst käme man bei vielen Fröschen kaum hinein.
const reicht = () => st.tut >= FERTIG && ertrag() >= 5;
function altarAuf(){
  if(!reicht()) return altarBlatt(`Together your frogs gather ${jeStunde()} magic dust per hour, for up to 8 hours.`);
  const e = ertrag(); st.staub += e; st.last = Date.now(); sichern(); laut('staub'); teich();
  $('altar').insertAdjacentHTML('afterend', `<div class="glitzer" role="status" style="${pos(ALTAR,1.35,-.1)}height:${zelle*1.35}px;z-index:15"><b>+${e}</b>${Array.from({length:18}, (_,i) => `<i style="--x:${Math.round(Math.cos(i*2.4)*(28+i*3))}%;--y:${Math.round(-40-Math.abs(Math.sin(i*1.7))*90)}%;left:${30+i*37%41}%;top:${35+i*23%34}%;animation-delay:${i*32}ms"></i>`).join('')}</div>`);
  const g = $('feld').querySelector('.glitzer'); setTimeout(() => g.remove(), 1900);
}
function altarBlatt(text=''){
  const m = st.frogs.filter(id => !wach(id)), n = AUSBAU[st.altar+1];
  const plaetze = Array.from({length:st.altar > 1 ? 2 : 1}, (_,i) => { const k = st.koeder[i];
    return !k ? `<button class="ware" data-a="koederwahl" data-id="${i}"><span></span><span>Put out a bait<small>Someone will bite after 30 minutes.</small></span><b>Empty</b></button>`
      : `<button class="ware ${fertigK(k) ? 'haupt' : ''}" data-a="nachsehen" data-id="${i}" ${fertigK(k) ? '' : 'disabled'}>${bild(k.k)}<span>${WARE[k.k].n}<small>${fertigK(k) ? "Something is wriggling!" : `${Math.ceil((k.t+KOEDERZEIT-Date.now())/6e4)} min left`}</small></span><b>${fertigK(k) ? "Take a look" : ''}</b></button>`; });
  fenster(kopf(`Altar, level ${st.altar}`) + `<div class="blatt">${altarBild()}</div>${text ? `<p role="status">${text}</p>` : ''}
  ${m.length ? `<p>Recovering here: ${m.map(id => `${FROSCH[id].n} (${minuten(id)} min)`).join(', ')}.</p><button class="haupt" data-a="wecken" ${st.trank?'':'disabled'}>Give a healing potion and wake everyone (you have ${st.trank})</button>` : ''}
  <div class="liste">${plaetze.join('')}<button class="ware" data-a="ritual">${bild('kristall')}<span>Altar ritual<small>Strengthen or change abilities</small></span><b>have ${st.kristall}</b></button><button class="ware ${irgendeinsFertig() ? 'haupt' : ''}" data-a="zucht">${bild(st.brut ? brutBild(st.brut) : 'zuchtbuch')}<span>Breeding<small>${!st.moor.buch ? "You still lack the knowledge for this." : st.altar < 2 ? "From altar level 2" : irgendeinsFertig() ? "Something is wriggling in the spawn!" : BK.some(k => st[k]) ? `${mal(BK.filter(k => st[k]).length,"batch of spawn","batches of spawn")} in ${mal(st.becken,"pool","pools")}` : "Offspring make the whole species stronger."}</small></span><b>${irgendeinsFertig() ? "Take a look" : ''}</b></button></div>
  <h3>Upgrade</h3>${n ? `<p>Level ${st.altar+1}: ${n.t}</p><button class="haupt" data-a="ausbauen" ${kannZahlen(n)?'':'disabled'}>Upgrade for ${preisText(n)}</button><p>You have ${st.staub.toLocaleString('en-GB')} magic dust and ${kristalle(st.kristall)}.</p>` : "<p>Your altar is fully upgraded.</p>"}`, teich);
}
/* Zucht: ein Paar, ein Gelege, eine halbe Stunde. Gleiche Art hebt die Zuchtstufe, zwei Arten bringen selten einen Zuchtfrosch. */
let bk = 'brut', mitKristall = false; // das gerade geöffnete Becken; ob Kristalle ins Wasser kommen
const brutZeit = () => ast(st.baum,'bluete',4) ? STD/3 : STD/2, brutTeil = (B=st[bk]) => Math.min(1, (Date.now()-B.t)/brutZeit()), brutFertig = (B=st[bk]) => !!B && brutTeil(B) >= 1, brutBild = (B=st[bk]) => 'laich'+(brutFertig(B) ? 2 : brutTeil(B) < .45 ? 0 : 1);
const irgendeinsFertig = () => BK.some(k => brutFertig(st[k])), brutSchluessel = () => BK.map(k => st[k] ? brutBild(st[k]) : '').join();
const zuchtOk = () => st.moor.buch && st.altar > 1, darfBrueten = (a, b) => st.frogs.includes(a) && st.frogs.includes(b) && (a !== b || stern(a) > 1);
const zuchtReicht = K => st.staub >= K.s && Object.entries(K.z).every(([z,n]) => st.ing[z] >= n);
let elter = null;
function zucht(text){
  if(!zuchtOk()) return fenster(kopf("Breeding") + `<div class="blatt">${bild('zuchtbuch')}<p>${st.moor.buch ? "The altar is still too weak for spawn. Upgrade it to level 2." : "The witch doesn’t know how that works yet. Perhaps there is a book about it somewhere."}</p><button data-a="altarblatt">Back to the altar</button></div>`, teich);
  if(st[bk]){ const {a,b,t,k} = st[bk], F = brutFertig();
    return fenster(kopf("The Spawn") + `<div class="blatt">${bild(brutBild())}<p>${a === b ? FROSCH[a].n : `${FROSCH[a].n} and ${FROSCH[b].n}`}</p>${k ? `<p class="fund">${bild('kristall')} ${k} magic crystals sparkle between the eggs.</p>` : ''}${F ? "<p>Something is wriggling in the water!</p><button class=\"haupt\" data-a=\"schluepfen\">Take a look</button>" : `<p>${brutTeil() < .45 ? "The spawn lies still in the warm water." : "Little tadpoles are darting about."} ${Math.max(1, Math.ceil((t+brutZeit()-Date.now())/6e4))} min left.</p><div class="lade"><i style="width:${brutTeil()*100}%"></i></div>${st.spindel ? spindelZeile() : ''}`}${text ? `<p role="status">${text}</p>` : ''}</div>${st.becken > 1 ? "<button data-a=\"zucht\">To the breeding pools</button>" : ''}`, teich); }
  elter = null; const da = st.frogs;
  fenster(kopf("Breeding") + `<p>Who shall have offspring? Your frogs stay perfectly healthy and cheerful.</p><div class="buch">${da.map(id => `<button data-a="elter" data-id="${id}">${froschBild(id)}${FROSCH[id].n}<small>Level ${zuchtstufe(id)} of 5</small></button>`).join('')}</div><p><button data-a="zucht">To the breeding pools</button></p>`, teich);
}
// Übersicht über alle Becken; jedes trägt ein eigenes Gelege
const BECKENNAME = ["Water Lily Pool","Reed Pool","Moon Pool"];
function beckenBlatt(text=''){
  if(!zuchtOk()) return zucht(); const N = BECKEN[st.becken];
  fenster(kopf("Breeding Pools") + `<p role="status">${text || (st.becken > 1 ? "Each pool can hold its own spawn." : "One spawn is always growing up here. Another pool would have room for one more.")}</p><div class="liste">${BK.slice(0,st.becken).map((k,i) => { const B = st[k], F = brutFertig(B); return `<button class="ware ${F ? 'haupt' : ''}" data-a="zucht" data-id="${k}">${B ? bild(brutBild(B)) : bild('seerose')}<span>${BECKENNAME[i]}<small>${B ? `${B.a === B.b ? FROSCH[B.a].n : `${FROSCH[B.a].n} and ${FROSCH[B.b].n}`}${F ? '' : `, ${Math.max(1, Math.ceil((B.t+brutZeit()-Date.now())/6e4))} min left`}` : "Free for new spawn"}</small></span><b>${F ? "Take a look" : B ? '' : "Start"}</b></button>`; }).join('')}</div>${N ? `<h3>${BECKENNAME[st.becken]}</h3><p>One more spawn at the same time. You have ${st.staub.toLocaleString('en-GB')} magic dust and ${kristalle(st.kristall)}.</p><button class="haupt" data-a="beckenbau" ${kannZahlen(N) ? '' : 'disabled'}>Build for ${preisText(N)}</button>` : ''}<p><button data-a="altarblatt">Back to the altar</button></p>`, teich);
}
function beckenbau(){ const N = BECKEN[st.becken]; if(!zuchtOk() || !N || !kannZahlen(N)) return; zahle(N); st.becken++; sichern(); laut('wasser'); klang(); beckenBlatt(`The <b>${BECKENNAME[st.becken-1]}</b> is filled and nice and warm.`); }
function elternwahl(id){
  if(!zuchtOk() || st[bk] || !st.frogs.includes(id)) return; elter = id; mitKristall = false;
  fenster(kopf(FROSCH[id].n) + `<div class="blatt">${froschBild(id)}</div><p>With whom?</p><div class="buch">${[id, ...st.frogs.filter(f => f !== id)].map(f => `<button class="${f === id && stern(id) > 1 ? 'haupt' : ''}" data-a="paar" data-id="${f}" ${darfBrueten(id,f) ? '' : 'disabled'}>${froschBild(f)}${f === id ? "Same species" : FROSCH[f].n}<small>${f === id ? stern(id) > 1 ? zuchtstufe(id) < 5 ? `Level ${zuchtstufe(id)+1}: ${ZUCHTTEXT[zuchtstufe(id)+1]}` : "All levels reached" : "needs 2 stars" : `Breeding level ${zuchtstufe(f)} of 5`}</small></button>`).join('')}</div><p><button data-a="zucht" data-id="${bk}">Back</button></p>`, teich);
}
function paarwahl(b){
  const a = elter; if(!a || !darfBrueten(a,b) || st[bk]) return; const K = zuchtKosten(a,b,zuchtstufe(a)), n = zuchtstufe(a), gleich = a === b;
  fenster(kopf("Start breeding") + `<div class="blatt eltern">${froschBild(a)}${froschBild(b)}</div><p>${gleich ? n < 5 ? `The whole species grows stronger: <b>${ZUCHTTEXT[n+1]}</b> (level ${n+1} of 5).` : "This species has reached every breeding level. Sometimes a surprise hatches all the same." : "Two different species. The young one takes after one of them and strengthens that whole species. In the breeding book there is a question mark next to the recipe."}</p>
  ${gleich && !(a in st.glitzer) ? `<p>Chance of a glittering colour: ${(st.zucht.leer[a]||0)+1} in ${GLITZER.zucht}. It rises every time you breed this species.</p>` : ''}
  ${gleich ? '' : `<button class="ware" data-a="kristallei" data-id="${b}" aria-pressed="${mitKristall}" ${mitKristall || st.kristall >= EIPREIS ? '' : 'disabled'}>${bild('kristall')}<span>Add ${EIPREIS} magic crystals<small>If a very special frog is hidden in this pair, it is now sure to hatch. Otherwise you get the crystals back, and they show you a clue.</small></span><b>${mitKristall ? "Added" : `have ${st.kristall}`}</b></button>`}
  <div class="zts">${zeigeZutaten(K.z)}</div>${st.wirkt.leucht ? "<p><b>The Glow Potion is working:</b> surprises are three times as likely.</p>" : ''}<p>It takes ${brutZeit()/6e4} minutes, even while the game is closed. You have ${st.staub.toLocaleString('en-GB')} magic dust.</p><div class="reihe"><button data-a="elter" data-id="${a}">Back</button><button class="haupt w" data-a="brueten" data-id="${b}" ${zuchtReicht(K) ? '' : 'disabled'}>Start for ${K.s.toLocaleString('en-GB')} dust</button></div>`, teich);
}
// Die Nebelspindel der Muhmen: Das Gelege ist sofort fertig, dafür wächst ihre Macht
const SPINDELPREIS = {faden:2, quell:1}, spindelGeht = () => st.moor.phase !== 1 && Object.entries(SPINDELPREIS).every(([z,n]) => st.ing[z] >= n);
const spindelZeile = () => st.moor.phase === 1 ? "<p>The mist spindle is ice-cold. Nobody answers, someone is just singing far away.</p>" : `<div class="zts">${zeigeZutaten(SPINDELPREIS)}</div><button data-a="spinnen" ${spindelGeht() ? '' : 'disabled'}>${st.moor.phase > 1 ? "Call the scarecrows" : "Call the Aunties"}</button><p><small>Then it hatches at once. The chances stay the same.</small></p>`;
function spinnen(){
  if(!st[bk] || brutFertig() || !st.spindel || !spindelGeht()) return; for(const z in SPINDELPREIS) st.ing[z] -= SPINDELPREIS[z];
  const vor = wahn(), M = st.moor; M.macht++; M.log.push(['spindel', HEUTE()]); st[bk].t = Date.now()-brutZeit(); sichern(); laut('muhmen'); setTimeout(() => laut('macht'),350);
  zucht("The spindle turns all by itself. Mist winds around the eggs, and already something is wriggling."+(wahn() > vor ? " <b>For a heartbeat, everything at the pond goes quiet.</b>" : ''));
}
function kristallei(b){ if(!mitKristall && st.kristall < EIPREIS) return; mitKristall = !mitKristall; laut('quelle', 3); const y = dlg.scrollTop; paarwahl(b); dlg.scrollTop = y; }
function brueten(b){
  const a = elter; if(!a || !zuchtOk() || st[bk] || !darfBrueten(a,b)) return; const K = zuchtKosten(a,b,zuchtstufe(a)); if(!zuchtReicht(K)) return;
  st.staub -= K.s; for(const z in K.z) st.ing[z] -= K.z[z]; const k = mitKristall && a !== b && st.kristall >= EIPREIS; if(k) st.kristall -= EIPREIS; mitKristall = false; st[bk] = {a, b, t:Date.now(), ...(st.wirkt.leucht && {hell:1}), ...(k && {k:EIPREIS})}; delete st.wirkt.leucht; sichern(); laut('plumps'); dlg.close(); teich(); notiz("A batch of spawn is now floating next to the altar.");
}
// Kristalle beim falschen Paar: Sie verraten einen richtigen Partner, aber nicht, was daraus wird
function spurZu(a, b){
  const alle = Object.entries(PAAR).filter(([z]) => !meine().includes(z)).flatMap(([,[p,q]]) => [[p,q],[q,p]]).filter(([p]) => p === a || p === b); if(!alle.length) return "They stay completely dark. It seems nothing more is slumbering in these two.";
  const [p,q] = zufall(alle); return `In their light, two outlines stand side by side for a moment: <b>${FROSCH[p].n}</b> and ${st.seen.includes(q) ? `<b>${FROSCH[q].n}</b>` : "a frog you have never seen before"}.`;
}
function schluepfen(){
  if(!brutFertig()) return zucht(); const {a,b,hell,k:gelegt} = st[bk], L = st.zucht.leer, mal3 = (hell ? GLITZER.leucht : 1)*(ast(st.baum,'bluete',8) ? 2 : 1); st[bk] = null; st.zaehl.zucht++; aufstieg = glitzerfund = null; let titel, bildH, text;
  if(a === b){
    const n = zuchtstufe(a); if(n < 5) st.zucht.stufe[a] = n+1;
    const g = a in st.glitzer ? '' : glitzerWurf(a, ((L[a]||0)+1)/GLITZER.zucht*mal3); if(g) delete L[a]; else if(!(a in st.glitzer)) L[a] = (L[a]||0)+1;
    titel = n < 5 ? `Breeding level ${n+1}!` : "Healthy offspring"; bildH = g ? fundBild(a) : froschBild(a);
    text = (n < 5 ? `The little ones hop away, and their strength passes to the whole species: <b>${ZUCHTTEXT[n+1]}</b>.` : "The little ones hop happily into the forest.") + g;
  } else {
    const z = paarVon(a,b), k = z && ((L[z]||0)+1)/GLITZER.paar*mal3;
    const sicher = gelegt && z && stern(z) < 6; if(gelegt && !sicher) st.kristall += gelegt; // was nicht wirken kann, kommt zurück
    if(z && (sicher || Math.random() < k)){ if(!sicher) delete L[z]; const erster = !st.frogs.includes(z) && !st.wartend.includes(z); text = `${erster ? "No pond has ever brought forth a frog like this. The witch drops her book in surprise." : "You have done it again!"} ${fange(z, 1/GLITZER.zucht)}`; titel = erster ? "Well, I never!" : FROSCH[z].n; bildH = `<div class="wunder">${fundBild(z)}</div>`; setTimeout(() => laut('glitzer'), 200); }
    else { // Das Junge kommt nach einem der Eltern und stärkt dessen Art. Ist sie ausgelernt, dann die andere, sonst zählt es als Doppelter für die Sterne
      if(z) L[z] = (L[z]||0)+1; const wahl = [a,b].filter(id => zuchtstufe(id) < 5), kind = zufall(wahl.length ? wahl : [a,b]), n = zuchtstufe(kind);
      if(n < 5){ st.zucht.stufe[kind] = n+1; titel = `${FROSCH[kind].n}: breeding level ${n+1}!`; bildH = froschBild(kind); text = `The young one takes entirely after one of its parents: <b>${FROSCH[kind].n}</b>. Its strength passes to the whole species: <b>${ZUCHTTEXT[n+1]}</b>.`; }
      else { text = "One young frog, as fit as a fiddle. "+fange(kind, 0); titel = "Healthy offspring"; bildH = fundBild(kind); }
      if(gelegt && !z) text += `</p><p class="fund">${bild('kristall')} The ${gelegt} crystals lie unused in the water, and you take them out again. ${spurZu(a,b)}`;
      else if(z) text += " For a moment, an egg beside it shimmered golden. Then it was over.";
    }
  }
  sichern(); if(!glitzerfund && a === b) klang();
  fenster(`<div class="blatt"><h2>${titel}</h2>${bildH}<p>${text}</p><div class="reihe"><button class="w" data-a="zu">To the pond</button><button class="haupt w" data-a="zucht" data-id="${bk}">New spawn</button></div></div>`, teich);
}
function ausbauen(){ const n = AUSBAU[st.altar+1]; if(!n || !kannZahlen(n)) return; zahle(n); st.altar++; sichern(); klang(); altarBlatt(`The altar shines at level ${st.altar}!`); }
let platzNr = 0;
function koederwahl(i){
  platzNr = +i; const da = Object.keys(WARE).filter(k => WARE[k].art === 'koeder' && st.lager[k] > 0);
  fenster(kopf("Put out a bait") + (da.length ? `<p>Only species you have room for, or that already live with you, will come.${lockSelten() ? ` At most ${mal(SICHER-st.pech,"Baits","baits")} more until a rare species.` : " There is no room for a rare species yet."}</p><div class="liste">${da.map(k => `<button class="ware" data-a="koeder" data-id="${k}">${bild(k)}<span>${WARE[k].n}<small>${WARE[k].txt}</small></span><b>×${st.lager[k]}</b></button>`).join('')}</div>` : "<p>You have no baits. The magpie sells some.</p><button class=\"haupt\" data-a=\"laden\">To the magpie</button> ") + "<button data-a=\"altarblatt\">Back to the altar</button>", teich);
}
const lockSelten = () => Object.keys(FROSCH).some(id => FROSCH[id].sel === "rare" && !FROSCH[id].nur && (st.frogs.includes(id) || platz(st.grid,st.frogs,FROSCH[id].h) > 0));
function koeder(k){ if(!(st.lager[k] > 0) || st.koeder[platzNr]) return;
  if(!anbiss(k, st.grid, st.frogs, 0).id) return notiz(`The habitat for that is still missing: ${FELDER} free ${HAB[WARE[k].h]}.`);
  st.lager[k]--; const flink = st.wirkt.locke; delete st.wirkt.locke; st.koeder[platzNr] = {k, t:Date.now()-(st.tut === 4 || flink ? KOEDERZEIT : koederFlink()*6e4), ...(flink && {doppelt:1})}; sichern(); if(flink) return altarBlatt("The scent of the Luring Elixir drifts deep into the forest. Something is wriggling already!"); if(st.tut === 4) return altarBlatt("The bait has barely been put out, and something is wriggling already!"); altarBlatt(`${WARE[k].n} is ready. In ${30-koederFlink()} minutes it is worth taking a look, even if you close the game.`); }
function nachsehen(i){
  const k = st.koeder[i]; if(!fertigK(k)) return;
  const a = st.tut === 4 ? {id:'unke', pech:0} : anbiss(k.k, st.grid, st.frogs, st.pech, (k.doppelt ? 2 : 1)*glueckFrosch()); st.pech = a.pech;
  if(!a.id){ if(k.doppelt) st.wirkt.locke = true; st.koeder[i] = null; st.lager[k.k] = (st.lager[k.k]||0)+1; sichern(); return altarBlatt("Nobody took the bait because the right habitat is missing. You get the bait back."); } st.koeder[i] = null; const t = fange(a.id); if(st.tut === 4) st.tut = 5; sichern(); begegnung(a.id, t, teich);
}
function ritual(){
  fenster(kopf("Altar ritual") + `<p>Who will you place on the lily pad?</p><div class="buch">${st.frogs.map(id => `<button data-a="ritualfrosch" data-id="${id}">${froschBild(id)}${FROSCH[id].n}<small>${faehigkeit(id)}</small></button>`).join('')}</div><p><button data-a="altarblatt">Back to the altar</button></p>`, bild1 === 'teich' ? teich : null);
}
const ritualGeht = () => st.kristall > 0 && st.ing.kraut >= RITUAL.kraut && st.ing.pilz >= RITUAL.pilz;
function ritualFrosch(id, text=''){
  const F = FROSCH[id], g = gelernt(id), s = stern(id), aktiv = aktiveK(g), y = dlg.open && dlg.dataset.ritual === id ? dlg.scrollTop : 0;
  const zeile = (n, t, knopf) => `<div class="aufgabe"><span>${n}<small>${t}</small></span>${knopf}</div>`, lern = art => `<button class="haupt" data-a="lerne" data-id="${id}:${art}" ${ritualGeht()?'':'disabled'}>Unlock</button>`;
  const wahl = w => aktiv === w ? "<b>Active</b>" : `<button data-a="wechsle" data-id="${id}:${w}" ${st.staub >= WECHSEL ? '' : 'disabled'}>Switch<small>${WECHSEL} dust</small></button>`;
  const hatSie = w => { const [n,t] = kannText(mitK(id,w,g)); return zeile(n+(g.top === w ? ", mastered" : w === 'a' && g.stark ? ", strengthened" : ''), t, wahl(w)); };
  const top = ['a','b','c'].filter(w => hatK(g,w) && g.top !== w && (w !== 'a' || g.stark));
  fenster(kopf(F.n) + `<div class="blatt">${froschBild(id)}</div>${text ? `<p role="status">${text}</p>` : ''}
  <h3>Abilities</h3><div class="liste">${hatSie('a')}${g.stark ? '' : zeile("Strengthen "+F.a, F.as, lern('stark'))}${g.neu ? hatSie('b') : zeile("Learn "+F.b, F.bt, lern('neu'))}
  ${g.dritt ? hatSie('c') : s > 3 ? zeile("Learn "+F.c, F.ct, lern('dritt')) : zeile("Still hidden", "From 4 stars on, this species learns a third ability.", '<b>★★★★</b>')}</div>
  <h3>Master an ability</h3>${s < 5 ? "<p>From 5 stars on, you can strengthen one learned ability a second time.</p>" : `<p>One ability per species can be mastered. ${g.top ? "If you choose another one, the current one loses this level." : "Choose which one."}${g.stark ? '' : ` You have to strengthen ${F.a} once first.`}</p><div class="liste">${top.map(w => { const [n,t] = kannText({...mitK(id,w,g), top:true}); return zeile(n, t, lern('top-'+w)); }).join('')}</div>`}
  <p>Each unlock costs a magic crystal, ${RITUAL.kraut} moonwort and ${RITUAL.pilz} forest mushrooms. You have ${kristalle(st.kristall)}, ${st.ing.kraut} moonwort and ${mal(st.ing.pilz,"Forest Mushroom","Forest Mushrooms")}.</p><button data-a="ritual">Another frog</button>`, bild1 === 'teich' ? teich : null);
  dlg.dataset.ritual = id; dlg.scrollTop = text ? 0 : y;
}
function lerne(x){
  const [id, art] = x.split(':'), g = gelernt(id), s = stern(id), top = art.startsWith('top-') && art.slice(4), F = FROSCH[id]; if(!ritualGeht()) return;
  if(top ? s < 5 || !hatK(g,top) || g.top === top || top === 'a' && !g.stark : g[art] || art === 'dritt' && s < 4) return;
  st.kristall--; st.ing.kraut -= RITUAL.kraut; st.ing.pilz -= RITUAL.pilz;
  if(top) g.top = top; else g[art] = true; g.akt = top || {stark:'a', neu:'b', dritt:'c'}[art]; st.kann[id] = g; sichern(); klang();
  ritualFrosch(id, `The water lights up. ${F.n} now knows ${F[g.akt]}${top ? " perfectly" : art === 'stark' ? " in strengthened form" : ''}!`);
}
function wechsle(x){ const [id, w] = x.split(':'), g = gelernt(id); if(st.staub < WECHSEL || aktiveK(g) === w || !hatK(g,w)) return; st.staub -= WECHSEL; g.akt = w; st.kann[id] = g; sichern(); ritualFrosch(id); }
function zstein(z, text=''){
  const n = st.zst[z], p = ZEICHENPREIS[n+1];
  if(!n) return fenster(kopf(z === 'salz' ? "Salt Stone" : "Star Stone") + `<p>${z === 'salz' ? "You have to learn this sign first. The Stork guards it." : "You have to learn this sign first. The Old Fox guards it."}</p>`);
  fenster(kopf(ZNAME[z]+" Stone") + `<div class="blatt">${bild({kreis:'stein', stern:'sternstein', salz:'salzstein'}[z])}</div>${text ? `<p role="status">${text}</p>` : ''}<p>${zeichenText(z)}</p><div class="lade"><i style="width:${n*20}%"></i></div>
  ${p ? `<p>${z === 'salz' ? `Level ${n+1}: ${salzFund(n+1)}` : `Level ${n+1}: ${(n+1)*20}% ${z === 'kreis' ? "more loot" : "chance of something rare"}`}</p><button class="haupt" data-a="zauf" data-id="${z}" ${kannZahlen(p)?'':'disabled'}>Upgrade for ${preisText(p)}</button><p>You have ${st.staub.toLocaleString('en-GB')} magic dust and ${kristalle(st.kristall)}.</p>` : "<p>This sign is complete.</p>"}`, teich);
}
function zauf(z){ const p = ZEICHENPREIS[st.zst[z]+1]; if(!st.zst[z] || !p || !kannZahlen(p)) return; zahle(p); st.zst[z]++; sichern(); klang(); zstein(z, "The sign in the stone glows golden."); }

/* ---------- Kleiderschrank der Hexe ---------- */
let fach = 'kopf';
function zieheAn(){ hexenKleid = st.kleid; delete uri.hexe; sattelAn(); }
const kannNaehen = k => Object.entries(KLEID[k].z).every(([z,n]) => st.ing[z] >= n);
// Welche Zauber gerade wirken: die an den getragenen Stücken, jeder zählt nur einmal
const traegt = z => Object.values(st.kleid).some(k => st.zauber[k] === z), gelernteZ = () => st.schrank.filter(k => KLEID[k].zt);
function schrank(f){
  Q = null; if(FACH[f]) fach = f;
  const y = dlg.open ? dlg.scrollTop : 0;
  const zeile = id => {
    const k = KLEID[id], da = st.schrank.includes(id), an = st.kleid[fach] === id, Z = KLEID[st.zauber[id]];
    return `<div class="stoff"><button class="ware" data-a="kleid" data-id="${id}" aria-pressed="${an}" ${da || kannNaehen(id) ? '' : 'disabled'}><img src="${kleidUri(fach,id)}" alt="" draggable="false"><span>${k.n}${da ? `<small>${fach === 'stab' ? "Is in your wardrobe" : "Hangs in your wardrobe"}</small>` : `<span class="zts">${zeigeZutaten(k.z)}</span>${k.zt ? `<small><b>${k.zn}:</b> ${k.zt}</small>` : ''}`}</span><b>${an ? "On" : da ? fach === 'stab' ? "Take" : "Put on" : fach === 'stab' ? "Carve" : "Sew"}</b></button>${da ? `<button class="anhaenger ${Z ? 'voll' : ''}" data-a="zauberwahl" data-id="${id}">${Z ? `Spell: ${Z.zn}` : "Attach a spell"}</button>` : ''}</div>`;
  };
  const wirkt = gelernteZ().filter(traegt);
  fenster(kopf("Wardrobe") + schrankWer('') + `<div class="blatt">${bild('hexe')}</div>${wirkt.length ? `<p>Currently ${wirkt.length > 1 ? "working" : "working"}:</p><ul class="wirkt">${wirkt.map(z => `<li><b>${KLEID[z].zn}:</b> ${KLEID[z].zt}</li>`).join('')}</ul>` : "<p>No spell is working right now. The special pieces teach you some.</p>"}<div class="drei vier">${Object.keys(FACH).map(k => `<button data-a="schrank" data-id="${k}" aria-pressed="${k===fach}">${FACH[k]}</button>`).join('')}</div>
  <div class="liste">${Object.keys(KLEID).filter(k => KLEID[k].s === fach && (!KLEID[k].nur && (!KLEID[k].tief || st.hoehle.da) || st.schrank.includes(k))).map(zeile).join('')}</div>`, teich);
  dlg.scrollTop = y;
}
function zauberwahl(id){
  const k = KLEID[id], da = gelernteZ(), jetzt = st.zauber[id];
  fenster(kopf("Attach a spell") + `<div class="blatt"><img src="${kleidUri(k.s,id)}" alt=""><p><b>${k.n}</b><br>Which spell should go on it?</p></div>` + (da.length ? `<div class="liste">${da.map(z => `<button class="ware" data-a="heften" data-id="${id}:${z}" aria-pressed="${z === jetzt}" ${z !== jetzt && st.staub >= HEFTEN ? '' : 'disabled'}><img src="${kleidUri(KLEID[z].s,z)}" alt=""><span>${KLEID[z].zn}<small>${KLEID[z].zt}${z !== jetzt && k.s && Object.entries(st.kleid).some(([f,x]) => f !== k.s && st.zauber[x] === z) && st.kleid[k.s] === id ? " Already working on another piece." : ''}</small></span><b>${z === jetzt ? "On it" : `${HEFTEN} dust`}</b></button>`).join('')}</div><p>The spell stays on the piece until you swap it. You have ${st.staub.toLocaleString('en-GB')} magic dust.</p>` : "<p>You don’t know any spells yet. The special pieces, such as the straw hat or the wormwood scarf, teach you one when you sew them.</p>") + `<button data-a="schrank" data-id="${k.s}">Back to the wardrobe</button>`, teich);
}
function heften(x){
  const [id, z] = x.split(':'); if(!st.schrank.includes(id) || !gelernteZ().includes(z) || st.zauber[id] === z || st.staub < HEFTEN) return;
  st.staub -= HEFTEN; st.zauber[id] = z; sichern(); laut('stich'); klang(); schrank(KLEID[id].s);
}
function kleidWahl(id){
  const k = KLEID[id];
  if(!st.schrank.includes(id)){ if(k.nur) return;
    if(!kannNaehen(id)) return;
    const stab = k.s === 'stab';
    return beginne(`${stab ? "Carve" : "Sew"}: ${k.n}`, 'schrank', [...handgriffe(k.z).slice(0,2), stab && naehSchnitzen, naehNaht].filter(Boolean), naehFertig, id);
  }
  st.kleid[k.s] = id; zieheAn(); sichern(); schrank();
}

/* ---------- Handarbeit: Brauen und Nähen teilen sich das Schneiden und Abtrennen ---------- */
let Q = null; // läuft gerade eine Arbeit? Zutaten werden erst am Ende verbraucht.
function beginne(titel, zurueck, schritte, fertig, id){ Q = {titel, zurueck, schritte, fertig, id, nr:0}; weiterArbeiten(); }
const weiterArbeiten = () => (Q.schritte[Q.nr++] || Q.fertig)();
const kannBrauen = (k, n=1) => kennt(k) && n <= KESSEL[st.kessel].kann && (TRANK[k].von || []).every(v => hat(v) >= n) && Object.entries(TRANK[k].z).every(([z,m]) => st.ing[z] >= m*n);
const teil = (n, x, y, b, h) => `<image href="${bildUri(n)}" x="${x}" y="${y}" width="${b}" height="${h}"/>`;
const MESSER = () => `<g id="messer" visibility="hidden">${teil('messer',-4,-56,60,60)}</g>`;
const messerAn = p => { const m = $('messer'); m.setAttribute('visibility','visible'); m.setAttribute('transform',`translate(${p.x} ${p.y})`); };
const nachher = (q, f, ms=900) => { q.still = true; setTimeout(() => { if(Q === q) f(); }, ms); };
function buehne(text, inhalt, h, unten=''){
  const q = Q; q.still = false; q.fix = h.fix;
  fenster(kopf(q.titel) + `<p role="status">Step ${q.nr} of ${q.schritte.length}: ${text}</p><svg id="brau" viewBox="0 0 300 230" role="img" aria-label="${text}">${inhalt}</svg>${unten}<div class="reihe"><button data-a="${q.zurueck}">Back</button><span class="w"></span><button data-a="braufix">Do it for me</button></div>`, () => { Q = null; });
  const s = $('brau'), stelle = e => new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());
  let a = null;
  s.onpointerdown = e => { if(q.still || !e.isPrimary) return; e.preventDefault(); try { s.setPointerCapture(e.pointerId); } catch {} a = stelle(e); h.ab?.(a); h.zug?.(a,a); };
  s.onpointermove = e => { if(!a || q.still || !e.isPrimary) return; const p = stelle(e); h.zug?.(a,p); a = p; };
  s.onpointerup = s.onpointercancel = () => { if(!a) return; const p = a; a = null; if(!q.still) h.auf?.(p); };
  return s;
}
function brauPilz(){
  const q = Q, X = 75, Y = 30, B = 150, H = 161, b = B/3, h = H/3, offen = {v0:X+b, v1:X+2*b, h0:Y+h, h1:Y+2*h}, weg = [];
  let stuecke = '', linien = '', start = null;
  for(let j=0;j<3;j++) for(let i=0;i<3;i++) stuecke += `<g class="weich" data-i="${i}" data-j="${j}"><svg x="${X+i*b}" y="${Y+j*h}" width="${b}" height="${h}" viewBox="${i*b} ${j*h} ${b} ${h}">${teil('pilz',0,0,B,H)}</svg></g>`;
  for(const k in offen) linien += `<path data-k="${k}" d="${k[0]==='v' ? `M${offen[k]} ${Y-10}V${Y+H+10}` : `M${X-14} ${offen[k]}H${X+B+14}`}" stroke="#fff3df" stroke-width="3.5" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  const schnitt = k => {
    laut('schnitt');
    delete offen[k]; weg.push(k); s.querySelector(`[data-k=${k}]`).remove();
    const ab = (art, n) => weg.filter(w => w[0] === art).reduce((m,w) => m + (n <= +w[1] ? -7 : 7), 0);
    s.querySelectorAll('[data-i]').forEach(g => g.style.transform = `translate(${ab('v',+g.dataset.i)}px,${ab('h',+g.dataset.j)*.8}px)`);
    if(weg.length === 4) nachher(q, weiterArbeiten);
  };
  const s = buehne("Cut the mushroom into cubes. Swipe along the lines.", teil('brett',0,4,300,222) + stuecke + linien + MESSER(), {
    ab(p){ start = p; },
    zug(_, p){
      messerAn(p); if(!start) return;
      const dx = Math.abs(p.x-start.x), dy = Math.abs(p.y-start.y), art = dy > 90 && dx < dy*.6 ? 'v' : dx > 90 && dy < dx*.6 ? 'h' : ''; if(!art) return;
      const m = art === 'v' ? (start.x+p.x)/2 : (start.y+p.y)/2;
      const k = Object.keys(offen).filter(o => o[0] === art).sort((a,b) => Math.abs(offen[a]-m) - Math.abs(offen[b]-m))[0];
      if(k && Math.abs(offen[k]-m) < 38){ start = null; schnitt(k); }
    },
    fix(){ Object.keys(offen).forEach(schnitt); }
  });
}
function brauKraut(z='kraut'){
  const q = Q, G = 2.6, hals = [];
  [10,154].forEach(x => [[25.5,20,26,9],[12,31,8,24],[38,24,43,16]].forEach(([a,b,c,d]) => hals.push({x:x+a*G, y:34+b*G, bx:x+c*G, by:34+d*G})));
  const trenne = i => {
    const n = hals[i]; if(n.ab) return; n.ab = true; laut('schnitt');
    s.querySelector(`[data-m="${i}"]`).remove(); s.querySelector(`[data-b="${i}"]`).style.transform = `translate(${(i%3-1)*8}px,${196-n.by}px)`;
    if(hals.every(z => z.ab)) nachher(q, weiterArbeiten);
  };
  const s = buehne((z === 'kraut' ? "Separate the moonwort blossoms" : `Separate ${ZUTAT[z].n}`)+" from the stalk. Swipe through the marked spots.", teil('brett',0,4,300,222) + [10,154].map(x => teil('strunk',x,34,52*G,60*G)).join('')
    + hals.map((n,i) => `<g class="weich" data-b="${i}"><path d="M${n.x} ${n.y}L${n.bx} ${n.by}" stroke="#5f8f4c" stroke-width="6" stroke-linecap="round"/>${teil(z === 'kraut' ? 'bluete' : 'bluete_'+z,n.bx-19,n.by-19,38,38)}</g>`).join('')
    + hals.map((n,i) => { const w = Math.atan2(n.by-n.y,n.bx-n.x)+Math.PI/2, c = Math.cos(w)*15, d = Math.sin(w)*15; return `<path data-m="${i}" d="M${n.x-c} ${n.y-d}L${n.x+c} ${n.y+d}" stroke="#fff3df" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/>`; }).join('') + MESSER(), {
    zug(a, p){
      messerAn(p); const L = (p.x-a.x)**2 + (p.y-a.y)**2;
      hals.forEach((n,i) => { const t = L ? Math.max(0,Math.min(1,((n.x-a.x)*(p.x-a.x)+(n.y-a.y)*(p.y-a.y))/L)) : 0; if(Math.hypot(n.x-a.x-t*(p.x-a.x), n.y-a.y-t*(p.y-a.y)) < 12) trenne(i); });
    },
    fix(){ hals.forEach((_,i) => trenne(i)); }
  });
}
function brauTopf(){
  const q = Q, S = [{n:'schuesselp',x:18,y:4},{n:'schuesselk',x:188,y:4}]; let g = null, start;
  const el = i => s.querySelector(`[data-s="${i}"]`), hin = (i,x,y,z=1) => el(i).style.transform = `translate(${x}px,${y}px) scale(${z})`;
  const rein = i => { if(S[i].drin) return; S[i].drin = true; laut('plumps'); el(i).classList.add('weich'); hin(i,133,118,.35); el(i).style.opacity = 0; if(S.every(x => x.drin)) nachher(q, weiterArbeiten, 700); };
  const s = buehne("Put everything in the pot. Drag the bowls over or tap them.", `<g transform="translate(45 69) scale(.7)">${teil('topf',0,0,300,230)}<ellipse cx="150" cy="94" rx="90" ry="30" fill="#7bd6c8"/></g>`
    + S.map((x,i) => `<g data-s="${i}" style="transform:translate(${x.x}px,${x.y}px)">${teil(x.n,0,0,94,76)}</g>`).join(''), {
    ab(p){ g = S.findIndex(x => !x.drin && p.x > x.x-8 && p.x < x.x+102 && p.y < x.y+84); start = p; if(g >= 0) el(g).classList.remove('weich'); },
    zug(_, p){ if(g >= 0) hin(g, S[g].x+p.x-start.x, S[g].y+p.y-start.y); },
    auf(p){ if(g < 0) return; if(Math.hypot(p.x-start.x,p.y-start.y) < 10 || (p.y > 85 && p.x > 55 && p.x < 245)) rein(g); else { el(g).classList.add('weich'); hin(g,S[g].x,S[g].y); } g = -1; },
    fix(){ rein(0); rein(1); }
  });
}
// Schleife für Schritte, in denen sich etwas von selbst bewegt; endet mit dem Schritt
const brauLauf = (q, tick) => { const nr = q.nr; let t0 = performance.now(); requestAnimationFrame(function lauf(t){ if(Q !== q || q.nr !== nr || q.still) return; const dt = Math.min(.05, Math.max(0,(t-t0)/1000)); t0 = t; tick(dt); requestAnimationFrame(lauf); }); };
const BALKEN = '<div class="lade"><i id="balkenr" style="width:0"></i></div>';
function brauMoerser(z){
  const q = Q, ZIEL = 8; let n = 0, oben = true;
  const setze = (x,y) => $('stoe').setAttribute('transform', `translate(${x-30} ${y-124}) scale(.8)`);
  const stoss = () => { if(n >= ZIEL) return; n++; laut('brocken'); $('balkenr').style.width = n/ZIEL*100+'%'; const a = n/ZIEL; s.querySelectorAll('[data-g]').forEach((g,i) => g.setAttribute('transform', `translate(${106+i*22+Math.sin(n*3+i)*7} ${104+i%2*8+Math.cos(n*2+i)*3}) scale(${1-a*.8})`)); $('mehl').setAttribute('opacity', a); if(n === ZIEL) nachher(q, weiterArbeiten, 600); };
  const s = buehne(`Crush ${ZUTAT[z].n} in the mortar. Tap inside or pound up and down.`, teil('moerserp',0,0,300,220)+`<ellipse id="mehl" cx="150" cy="114" rx="80" ry="14" fill="${z === 'beere' ? '#8f3a6a' : '#f0e8f4'}" opacity="0"/>`+Array.from({length:5}, (_,i) => `<g data-g transform="translate(${106+i*22} ${104+i%2*8})">${teil(zbild(z),-17,-17,34,34)}</g>`).join('')+`<g id="stoe" class="weich">${teil('stoessel',0,0,76,160)}</g>`, {
    zug(_, p){ const y = Math.max(50, Math.min(112, p.y)); setze(Math.max(95, Math.min(205, p.x)), y); if(y > 98 && oben){ oben = false; stoss(); } else if(y < 82) oben = true; },
    auf(p){ oben = true; setze(Math.max(95, Math.min(205, p.x)), 70); },
    fix(){ while(n < ZIEL) stoss(); }
  }, BALKEN); setze(150,70);
}
function brauSchmelz(){
  const q = Q, ZIEL = 2.4; let an = false, hitze = 0, gut = 0, zeit = 0;
  const male = () => { const a = Math.min(1, gut/ZIEL); $('flamme').setAttribute('transform', `translate(120 214) scale(1 ${.35+hitze*.95})`); $('zeiger').setAttribute('transform', `translate(0 ${190-hitze*160})`); $('klumpen').setAttribute('transform', `translate(124 ${92+a*12}) scale(${1+a*.5} ${1-a*.85})`); $('pfuetze').setAttribute('rx', 20+a*46); $('pfuetze').setAttribute('ry', 5+a*11); $('balkenr').style.width = a*100+'%'; };
  buehne("Melt the resin. Hold your finger down to make the fire grow, and stay in the green zone.", '<g id="flamme"><path d="M-46 6Q-52 -24 -30 -44Q-26 -26 -16 -30Q-14 -56 4 -72Q6 -44 18 -38Q22 -50 32 -52Q52 -26 44 6Z" fill="#e8743a" stroke="#2c2140" stroke-width="3" stroke-linejoin="round"/><path d="M-22 6Q-24 -14 -8 -26Q-2 -14 6 -24Q22 -10 20 6Z" fill="#ffd36a"/></g>'
    + teil('pfanne',12,62,270,86)+'<ellipse id="pfuetze" cx="106" cy="104" rx="20" ry="5" fill="#e0953a"/>'+`<g id="klumpen">${teil('harz',-46,-34,58,58)}</g>`
    + '<rect x="268" y="26" width="18" height="168" rx="9" fill="#fff" stroke="#2c2140" stroke-width="3"/><rect x="270" y="62" width="14" height="50" fill="#8fc46e"/><g id="zeiger"><path d="M262 0l-14 -9v18Z" fill="#b93f52" stroke="#2c2140" stroke-width="2.4"/><path d="M266 0h22" stroke="#b93f52" stroke-width="4"/></g>', {
    ab(){ an = true; }, auf(){ an = false; }, fix(){ gut = ZIEL; hitze = .65; male(); nachher(q, weiterArbeiten, 500); }
  }, BALKEN);
  brauLauf(q, dt => { zeit += dt; hitze = Math.max(0, Math.min(1, hitze+(an ? .62 : -.5)*dt)); if(hitze > .49 && hitze < .8){ gut += dt; if(zeit > .45){ zeit = 0; laut('blubb'); } } male(); if(gut >= ZIEL) nachher(q, weiterArbeiten, 500); });
}
function brauTropf(z){
  const q = Q, ZIEL = 5, f = z === 'quell' ? '#6fc3d8' : '#bfe6ff'; let n = 0, zeit = 0, tropfen = [];
  const px = () => 150+Math.sin(zeit*1.9)*112, treffer = () => { n++; laut('quelle', n%5); $('balkenr').style.width = n/ZIEL*100+'%'; if(n >= ZIEL) nachher(q, weiterArbeiten, 600); };
  buehne(`Drip ${ZUTAT[z].n} into the pot. Tap when the little bottle is above the opening.`, `<g transform="translate(45 69) scale(.7)">${teil('topf',0,0,300,230)}<ellipse cx="150" cy="94" rx="90" ry="30" fill="#7bd6c8"/></g><g id="troepf"></g><g id="flasche">${teil(zbild(z),-26,-4,52,54)}</g>`, {
    ab(){ if(tropfen.length < 3) tropfen.push({x:px(), y:54, v:40}); }, fix(){ while(n < ZIEL) treffer(); }
  }, BALKEN);
  brauLauf(q, dt => { zeit += dt; $('flasche').setAttribute('transform', `translate(${px()} 0)`);
    tropfen = tropfen.filter(t => { t.v += 420*dt; t.y += t.v*dt; if(t.y < 136) return true; if(Math.abs(t.x-150) < 62) treffer(); else laut('leer'); return false; });
    $('troepf').innerHTML = tropfen.map(t => `<path d="M${t.x} ${t.y-11}q9 11 0 17q-9 -6 0 -17Z" fill="${f}" stroke="#2c2140" stroke-width="2"/>`).join(''); });
}
// Jede Art von Zutat bringt ihren Handgriff mit, gerührt wird immer
function handgriffe(zutaten){
  const z = Object.keys(zutaten), erste = s => z.find(x => ZUTAT[x].schritt === s), S = [];
  if(erste('pilz')) S.push(brauPilz); for(const [s,f] of [['kraut',brauKraut],['moerser',brauMoerser],['schmelz',brauSchmelz],['tropf',brauTropf]]) if(erste(s)) S.push(() => f(erste(s)));
  return S;
}
const schritteFuer = k => [...handgriffe(TRANK[k].z), ...(k === 'trank' ? [brauTopf] : []), brauRuehren];
function brauRuehren(){
  const q = Q, ganz = Math.PI*6; let summe = 0, w = -.6, fertig = false;
  const winkel = p => Math.atan2((p.y-94)*3, p.x-150);
  const male = () => {
    const a = Math.min(1, summe/ganz), x = 150+Math.cos(w)*62, y = 94+Math.sin(w)*18;
    $('loeffel').setAttribute('transform', `translate(${x} ${y})`); $('sud').setAttribute('opacity', a); $('balkenr').style.width = a*100+'%';
    s.querySelectorAll('[data-t]').forEach((t,i) => { const v = i*.785+w*.9, r = i%2 ? .9 : .5; t.setAttribute('transform', `translate(${150+Math.cos(v)*74*r} ${94+Math.sin(v)*22*r})`); t.setAttribute('opacity', 1-a*.9); });
  };
  const dreh = d => { laut('ruehr'); w += d; summe += Math.abs(d); male(); if(summe >= ganz && !fertig){ fertig = true; nachher(q, weiterArbeiten, 600); } };
  const s = buehne(TRANK[q.id].futter ? "Stir in circles until everything is well mixed." : "Stir in circles until the potion glows.", teil('topf',0,0,300,230) + '<ellipse cx="150" cy="94" rx="90" ry="30" fill="#7bd6c8"/><ellipse id="sud" cx="150" cy="94" rx="90" ry="30" fill="'+TRANK[q.id].farbe+'" opacity="0"/>'
    + Array.from({length:8}, (_,i) => `<g data-t>${i%2 ? '<circle r="6" fill="#d6c7f5" stroke="#2c2140" stroke-width="1.6"/>' : '<rect x="-6" y="-5" width="12" height="10" rx="1.5" fill="#f7ecd4" stroke="#2c2140" stroke-width="1.6"/>'}</g>`).join('')
    + '<g id="loeffel" fill="none" stroke-linecap="round"><path d="M0 0L26 -68" stroke="#2c2140" stroke-width="13"/><path d="M0 0L26 -68" stroke="#b5703f" stroke-width="8"/><ellipse rx="15" ry="5" stroke="#fff3df" stroke-width="2" opacity=".7"/></g>', {
    zug(a, p){ if(fertig || Math.hypot(p.x-150,(p.y-94)*3) < 15) return; const d = winkel(p)-winkel(a); dreh(Math.atan2(Math.sin(d),Math.cos(d))); },
    fix(){ q.still = true; (function rund(){ if(Q !== q || fertig) return; dreh(.22); requestAnimationFrame(rund); })(); }
  }, '<div class="lade"><i id="balkenr" style="width:0"></i></div>');
  male();
}
// Teig hin und her walken: Jeder Richtungswechsel zählt, die Splitter verteilen sich, und der Klumpen wird rund und glatt
function teigKneten(){
  const q = Q, ZIEL = 10; let n = 0, richtung = 0, weg = 0;
  const male = (x=0) => { const a = n/ZIEL, b = 92-a*16+Math.abs(x)*.25, h = 40+a*14-Math.abs(x)*.12, z = (1-a)*11, P = Array.from({length:16}, (_,i) => { const w = i*Math.PI/8, r = 1+(i%2 ? 1 : -1)*z/90; return [150+x*.45+Math.cos(w)*b*r, 128+Math.sin(w)*h*r]; });
    $('teig').setAttribute('d', `M${P.map((p,i) => { const m = P[(i+1)%16]; return `${i ? '' : `${(P[15][0]+p[0])/2} ${(P[15][1]+p[1])/2}`}Q${p[0]} ${p[1]} ${(p[0]+m[0])/2} ${(p[1]+m[1])/2}`; }).join('')}Z`); $('teig').setAttribute('fill', `color-mix(in srgb,#7fe0b0 ${a*100}%,#b98a5c)`);
    s.querySelectorAll('[data-s]').forEach((g,i) => { const w = i*2.4+n*.9, r = .25+(i%4)*.18; g.setAttribute('transform', `translate(${150+x*.45+Math.cos(w)*b*r} ${128+Math.sin(w)*h*r}) rotate(${w*50}) scale(${1-a*.45})`); }); $('balkenr').style.width = a*100+'%'; };
  const druck = () => { if(n >= ZIEL) return; n++; laut('ruehr'); if(n === ZIEL){ male(); laut('plumps'); nachher(q, weiterArbeiten, 700); } };
  const s = buehne("Knead the dough. Push it firmly back and forth.", teil('brett',0,4,300,222)+'<path id="teig" stroke="#2c2140" stroke-width="3.4" stroke-linejoin="round"/>'+Array.from({length:9}, (_,i) => `<g data-s><path d="M0 -8L5 0L0 8L-5 0Z" fill="${['#8fd8ff','#d6b8ff','#8dffc0'][i%3]}" stroke="#2c2140" stroke-width="1.6"/></g>`).join(''), {
    zug(a, p){ const d = p.x-a.x; if(!d || n >= ZIEL) return; const r = Math.sign(d); if(r !== richtung){ richtung = r; weg = 0; } const vor = weg; weg += Math.abs(d); if(vor < 45 && weg >= 45) druck(); if(n < ZIEL) male(Math.max(-70, Math.min(70, p.x-150))); },
    auf(){ if(n < ZIEL) male(); },
    fix(){ q.still = true; (function rund(i){ if(Q !== q || n >= ZIEL) return; druck(); if(n < ZIEL) male(i%2 ? 50 : -50); setTimeout(() => rund(i+1), 130); })(0); }
  }, BALKEN); male();
}
/* Nähen und Schnitzen: Rinde abschälen, dann die Zutaten mit Nadel und Faden befestigen */
const stabBild = id => `<g transform="translate(280 78) rotate(90)"><image href="${stueckUri('stab',id)}" width="76.5" height="260"/></g>`;
const stielBild = id => `<clipPath id="nurstiel"><rect x="0" y="0" width="209" height="230"/></clipPath><g clip-path="url(#nurstiel)">${stabBild(id)}</g>`;
function naehSchnitzen(){
  const q = Q, rinde = Array.from({length:6}, (_,i) => ({x:30+i*29, rest:2, zug:0})); let zugNr = 0, richtung = 0;
  const schaele = i => {
    laut('schael');
    const r = rinde[i], el = s.querySelector(`[data-r="${i}"]`); r.rest--;
    if(r.rest) el.querySelector('path').setAttribute('fill','#c99a68');
    else { el.style.transform = `translate(${(i%3-1)*10}px,64px)`; el.style.opacity = 0; }
    if(rinde.every(x => !x.rest)) nachher(q, weiterArbeiten, 700);
  };
  const s = buehne("Peel the bark off the branch. Swipe along it twice.", teil('brett',0,4,300,222) + stielBild(q.id)
    + rinde.map((r,i) => `<g class="weich" data-r="${i}"><path d="M${r.x} 105q14 -5 29 0l-1 14l1 14q-15 5 -29 0l1 -14Z" fill="#6d4a35" stroke="#2c2140" stroke-width="2.4" stroke-linejoin="round"/><path d="M${r.x+7} 113h12M${r.x+11} 125h11" stroke="#4a3040" stroke-width="2" stroke-linecap="round"/></g>`).join('') + MESSER(), {
    ab(){ zugNr++; richtung = 0; },
    zug(a, p){
      messerAn(p); const d = Math.sign(p.x-a.x);
      if(d && d !== richtung){ if(richtung) zugNr++; richtung = d; }
      if(Math.abs((a.y+p.y)/2-119) > 30) return;
      rinde.forEach((r,i) => { if(r.rest && r.zug !== zugNr && Math.max(a.x,p.x) >= r.x && Math.min(a.x,p.x) <= r.x+29){ r.zug = zugNr; schaele(i); } });
    },
    fix(){ rinde.forEach((r,i) => { while(r.rest) schaele(i); }); }
  });
}
// Nahtpunkte in den Maßen der Hexenzeichnung; z ist die Vergrößerung auf dem Brett
const NAHT = {
  kopf:  {z:3,   p:[[27,46],[25,34],[29,22],[39,13],[50,10],[61,13],[71,22],[75,34],[74,46]]},
  kleid: {z:2.9, p:[[24,104],[27,88],[33,74],[42,64],[50,60],[60,64],[69,74],[76,88],[79,104]]},
  hals:  {z:3.7, p:[[31,66],[36,72],[43,77],[50,79],[57,77],[64,72],[69,66]]}
};
function naehNaht(){
  const q = Q, id = q.id, k = KLEID[id] || TIERKLEID[id], stab = k.s === 'stab'; let P, stueck, n = 0;
  if(!KLEID[id]){
    P = Array.from({length:9}, (_,i) => ({x:150-Math.cos(i*Math.PI/4.5)*92, y:116-Math.sin(i*Math.PI/4.5)*74})); stueck = `<image href="${kostuemUri(id)}" x="80" y="48" width="140" height="136"/>`;
  } else if(stab){
    P = Array.from({length:8}, (_,i) => ({x:232-Math.cos(i*Math.PI/4)*42, y:119-Math.sin(i*Math.PI/4)*46})); stueck = stabBild(id);
  } else {
    const N = NAHT[k.s], [x,y,w,h] = ZUSCHNITT[k.s], X = 150-w*N.z/2, Y = 115-h*N.z/2;
    P = N.p.map(([a,b]) => ({x:X+(a-x)*N.z, y:Y+(b-y)*N.z})); stueck = `<image href="${stueckUri(k.s,id)}" x="${X}" y="${Y}" width="${w*N.z}" height="${h*N.z}"/>`;
  }
  const sorten = Object.keys(k.z);
  const zutat = (p,i) => `<g data-n="${i}" transform="translate(${p.x} ${p.y})"><g class="weich">${sorten[i%sorten.length] === 'kraut' ? teil('bluete',-14,-14,28,28) : sorten[i%sorten.length] !== 'pilz' ? teil(zbild(sorten[i%sorten.length]),-15,-15,30,30) : '<rect x="-10" y="-9" width="20" height="18" rx="3" fill="#f7ecd4" stroke="#2c2140" stroke-width="2.2"/><path d="M-10 -3V-6Q-10 -9 -7 -9H7Q10 -9 10 -6V-3Z" fill="#b5703f" stroke="#2c2140" stroke-width="2"/>'}</g></g>`;
  const nadelAn = p => { $('nadel').setAttribute('transform',`translate(${p.x} ${p.y})`); $('faden').setAttribute('d', n && n < P.length ? `M${P[n-1].x} ${P[n-1].y}L${p.x} ${p.y}` : ''); };
  const zeigeZiel = () => { const m = $('naechste'); if(n < P.length) m.setAttribute('transform',`translate(${P[n].x} ${P[n].y})`); else m.setAttribute('visibility','hidden'); };
  const stich = () => {
    laut('stich');
    const g = s.querySelector(`[data-n="${n}"] .weich`); g.style.transform = 'scale(.45)'; n++;
    $('naht').setAttribute('d', P.slice(0,n).map((p,i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(''));
    $('stueck').setAttribute('opacity', .35+.65*n/P.length); zeigeZiel();
    if(n === P.length) nachher(q, weiterArbeiten);
  };
  const s = buehne(stab ? "Tie the ingredients to the staff. Lead the needle from one to the next." : "Sew in the ingredients. Lead the needle from one to the next.", teil('brett',0,4,300,222) + (stab ? stielBild(id) : '') + `<g id="stueck" opacity=".35">${stueck}</g>`
    + '<path id="naht" fill="none" stroke="#fff3df" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round" stroke-linejoin="round"/><path id="faden" fill="none" stroke="#fff3df" stroke-width="2.5"/>'
    + P.map(zutat).join('') + '<circle id="naechste" r="19" fill="none" stroke="#ffd36a" stroke-width="4"/>'
    + '<g id="nadel" fill="none" stroke-linecap="round"><path d="M0 0L27 -36" stroke="#2c2140" stroke-width="7"/><path d="M0 0L27 -36" stroke="#dfe8f0" stroke-width="3.5"/><path d="M22 -29L25 -33" stroke="#2c2140" stroke-width="1.8"/></g>', {
    zug(a, p){
      const L = (p.x-a.x)**2 + (p.y-a.y)**2;
      const nah = z => { const t = L ? Math.max(0,Math.min(1,((z.x-a.x)*(p.x-a.x)+(z.y-a.y)*(p.y-a.y))/L)) : 0; return Math.hypot(z.x-a.x-t*(p.x-a.x), z.y-a.y-t*(p.y-a.y)) < 20; };
      while(n < P.length && nah(P[n])) stich();
      nadelAn(p);
    },
    fix(){ while(n < P.length) stich(); nadelAn(P.at(-1)); }
  });
  zeigeZiel(); nadelAn(P[0]);
}
function naehFertig(){
  const id = Q.id, k = KLEID[id], stab = k.s === 'stab'; Q = null;
  if(st.schrank.includes(id) || !kannNaehen(id)) return schrank();
  for(const z in k.z) st.ing[z] -= k.z[z]; if(k.zt) st.zauber[id] = id; st.schrank.push(id); st.kleid[k.s] = id; zieheAn(); sichern(); klang();
  fenster(`<div class="blatt"><h2>${k.n}</h2>${bild('hexe')}<p>${stab ? "Carving finished! It sits well in the hand." : "Sewing finished! It fits like a glove."}</p>${k.zt ? `<p>You learn the spell <b>${k.zn}</b>. ${k.zt}</p><p>In the wardrobe you can attach it to any other piece.</p>` : ''}<div class="reihe"><button class="w" data-a="schrank">To the wardrobe</button><button class="haupt w" data-a="zu">Done</button></div></div>`, teich);
}
function brauFertig(){
  const k = Q.id, n = Q.n || 1, T = TRANK[k]; Q = null; if(!kannBrauen(k,n)) return kessel();
  for(const z in T.z) st.ing[z] -= T.z[z]*n; (T.von || []).forEach(v => gibTrank(v,-n)); gibTrank(k,n); sichern(); klang();
  fenster(`<div class="blatt"><h2>${T.n}</h2>${bild('t_'+k)}<p>${n > 1 ? `${n} portions at once! ` : T.futter ? "All mixed! " : "Brewed and ready! "}${T.txt}</p><p>You now have ${hat(k)} of them.</p><div class="reihe"><button class="w" data-a="kessel">To the cauldron</button>${kannBrauen(k) ? `<button class="haupt w" data-a="braue" data-id="${k}">Brew another one</button>` : "<button class=\"haupt w\" data-a=\"zu\">Done</button>"}</div></div>`);
}

/* ---------- Elster ---------- */
let handel = null, imDungeon = false;
// Würfelt einmal pro Spieltag, was die Elster dabeihat. Ein ungeöffnetes Geschenk bleibt liegen.
const elsterWaren = () => WECHSELND.filter(offenW);
function elsterHeute(){
  if(st.elster?.tag !== HEUTE()){ const alt = st.elster?.geschenk; const F = st.futter && st.futter.tag !== HEUTE() ? st.futter.k : null;
    if(F){ st.futter = null; if(F === 'honig') st.ruf = rufPlus(st.ruf, 8); }
    st.elster = elsterTag(HEUTE(), st.ruf, elsterWaren(), F && TRANK[F].futter); if(F) st.elster.satt = F; if(alt) st.elster.geschenk = alt; sichern(); }
  return st.elster;
}
const rufLeiste = () => `<div class="ruf" role="img" aria-label="Standing with the magpie: ${RUFSTUFE(st.ruf)}, ${st.ruf}"><i style="left:${50+st.ruf*.46}%">${bild('feder')}</i></div><p class="rufwort">Standing: <b>${RUFSTUFE(st.ruf)}</b> (${st.ruf > 0 ? '+' : ''}${String(st.ruf).replace('-','−')})</p>`;
const SATT = {deko:"Delicious seeds! I packed nothing but pretty things for you in return.", zutat:"Those dumplings! Look what I gathered in the forest.", boden:"That feed had bite! Today I’m hauling soil for you.", koeder:"Crunchy! I saved some creepy-crawlies for you.", rezept:"That cake turned my beak all blue. Here, something to read!", glitzer:"It is still glittering in my belly! Today there are only fine things.", honig:"So sweet! Oh, let’s forget that old quarrel."};
const immerDa = () => imDungeon ? ['trank', ...GRUND] : [...GRUND, ...(stuecke() < 5 ? ['land'] : []), ...(istDezember() ? ['schneefrosch','geschenke'] : [])]; // Heiltränke verkauft sie nur unterwegs, Land nur daheim
const schlaeft = () => nacht() && elsterHeute().art !== 'weg'; // nachts wird nicht gehandelt
function laden(text){
  handel = null; if(nacht() && st.filin && !imDungeon) return uhu(); const E = elsterHeute(), zu = imDungeon ? weiterGehen : teich, team = imDungeon ? "<p><button data-a=\"umstellen\">Change team</button></p>" : '';
  if(E.art === 'weg') return fenster(kopf("At the Magpie’s") + `<div class="blatt">${bild('feder')}<p>There is only a single feather here. The magpie isn’t coming today.</p><p>Perhaps she is still offended. I’m sure things will look different tomorrow morning.</p></div>${rufLeiste()}${team}`, zu);
  if(schlaeft()) return fenster(kopf("At the Magpie’s") + `<div class="blatt">${bild('elsterschlaf')}<p>She has tucked in her head and is snoring softly. She holds on to her basket very tightly.</p><p>She will be awake again with new wares at sunrise, in about ${mal(Math.ceil((1-uhr(spielzeit()).p)*SPIELTAG/6e4),"minute","minutes")}.</p></div>${rufLeiste()}${team}`, zu);
  const f = wuensche().filter(wunschOk).length, rot = E.art === 'rot';
  const zeile = (k, n) => `<button class="ware s${WARE[k].stufe || 1}" data-a="ware" data-id="${k}" ${(WARE[k].rezept ? !kennt(WARE[k].rezept) : offenW(k)) && n !== 0 ? '' : 'disabled'}>${bild(k)}<span>${WARE[k].n}${WARE[k].stufe ? `<em>${WARE[k].stufe > 2 ? "special" : "rare"}</em>` : ''}<small>${n === 0 ? "Sold out" : WARE[k].txt + (n > 1 ? ` ${n} left.` : '')}</small></span><b>${preis(k).toLocaleString('en-GB')}</b></button>`;
  fenster(kopf("At the Magpie’s") + `<div class="vogel ${rot ? 'rot' : ''}">${bild(rot ? 'elsterrot' : 'elster')}<p role="status">${text || (E.satt && !rot ? SATT[TRANK[E.satt].futter] : rot ? "I never forget. Today everything costs more. Much more."  : blutHeute() ? "The moon will turn red tonight. I’m staying in my nest, and you look after yourself, all right?" : st.ruf < 0 ? "Oh, you again. Well, have a look then." : st.ruf >= 50 ? "There you are! I packed the good things for you." : "Is something glittering in your bag? Then come closer!")} You have ${st.staub.toLocaleString('en-GB')} magic dust.</p></div>${rufLeiste()}
  ${E.geschenk ? `<button class="praesent" id="praesent" data-a="auspacken" aria-label="Open the magpie’s present">${bild('geschenk')}<span>For you! Tap to open.</span></button>` : ''}
  <p><button class="${f?'haupt':''}" data-a="wunschliste">The magpie’s wishes${f ? ` (${f} can be fulfilled)` : ''}</button></p>${imDungeon ? '' : fallKnopf()}${team}
  <h3>On offer today</h3><div class="liste">${E.ware.filter(w => w.k !== 'land').map(w => zeile(w.k, w.n)).join('')}</div>
  ${schwStand()}<h3>Always in stock</h3><div class="liste">${immerDa().map(k => zeile(k)).join('')}</div>`, zu);
}
// Der Inhalt gehört dir schon beim Antippen, die Animation ist nur Schau
async function auspacken(){
  if(schlaeft()) return laden(); const E = st.elster, k = E?.geschenk, B = $('praesent'); if(!k || !B) return;
  E.geschenk = null; let was, text;
  if(k === 'knochen'){ was = 'knochen'; text = neuerKnochen(); } else { was = k; st.lager[k] = (st.lager[k]||0)+1; text = `<b>${WARE[k].n}</b>! ${WARE[k].txt} You will find it under “Decorate”.`; }
  sichern(); laut('schael'); B.disabled = true; B.classList.add('auf'); await warte(850); if(!B.isConnected) return;
  laut('gold'); B.insertAdjacentHTML('beforeend', Array.from({length:14}, (_,i) => `<i style="--w:${i*25.7}deg;--f:${['#ffd36a','#b99be6','#f29ab0','#7bd6c8'][i%4]}"></i>`).join('')); B.classList.add('platz'); await warte(420); if(!B.isConnected) return;
  const d = document.createElement('div'); d.className = "blatt inhalt"; d.innerHTML = `${bild(was)}<p role="status">${text}</p>`; B.replaceWith(d);
}
// Drei Wünsche ohne Zeitlimit; jeder fünfte erfüllte bringt einen Magiekristall
const INGN = {kraut:"Moonwort", pilz:"Forest Mushrooms"};
function wuensche(){
  const da = st.wuensche = st.wuensche.filter(w => w && (INGN[w.k] || FROSCH[w.k] || WARE[w.k])), schon = w => da.some(x => x.t === w.t && x.k === w.k);
  while(da.length < 3) da.push(neuerWunsch(schon));
  return da;
}
function neuerWunsch(schon){
  const alle = [{t:'ing',k:'kraut',n:8,s:30}, {t:'ing',k:'pilz',n:6,s:30}, ...st.frogs.filter(id => stern(id) < 3 && !eigeneSterne(id)).map(k => ({t:'stern', k, n:stern(k)+1, s:stern(k) > 1 ? 120 : 50})),
    ...VERSCHENKT.filter(k => !hatDeko(k)).map(k => ({t:'deko', k, s:WARE[k].p+15}))].filter(w => !schon(w));
  const w = alle.length ? zufall(alle) : {t:'ing', k:'kraut', n:12, s:45};
  if(w.t !== 'deko' && Math.random() < .25){ w.d = zufall(VERSCHENKT); delete w.s; }
  return w;
}
const wunschOk = w => w.t === 'ing' ? st.ing[w.k] >= w.n : w.t === 'stern' ? stern(w.k) >= w.n : hatDeko(w.k);
const wunschText = w => w.t === 'ing' ? `Bring me ${w.n} ${INGN[w.k]}.` : w.t === 'stern' ? `Show me in the bestiary: ${FROSCH[w.k].n} with ${w.n} stars.` : `Put this up at your pond: ${WARE[w.k].n}.`;
function wunschliste(text=''){
  if(schlaeft()) return laden();
  const n = 5 - st.erfuellt % 5;
  fenster(kopf("The Magpie’s Wishes") + `<div class="vogel">${bild('elster')}<p role="status">${text || "I might have a few wishes. Take your time!"}</p></div><p>${n === 1 ? "The next wish you fulfil brings" : `Fulfil ${n} more wishes for`} ${n === 1 ? "a" : "a"} magic crystal.</p>
  <div class="liste">${wuensche().map((w,i) => `<div class="aufgabe"><span>${wunschText(w)}<small>${w.t === 'ing' ? `You have ${st.ing[w.k]}. ` : ''}Reward: ${w.d ? WARE[w.d].n : w.s+" magic dust"}</small></span><span class="paar"><button class="haupt" data-a="erfuelle" data-id="${i}" ${wunschOk(w)?'':'disabled'}>Fulfil</button><button data-a="tausche" data-id="${i}">Swap</button></span></div>`).join('')}</div><button data-a="laden">To the shop</button>`, imDungeon ? weiterGehen : teich);
}
function erfuelle(i){
  if(schlaeft()) return laden(); const w = st.wuensche[i]; if(!w || !wunschOk(w)) return;
  if(w.t === 'ing') st.ing[w.k] -= w.n; if(w.d) st.lager[w.d] = (st.lager[w.d]||0)+1; else st.staub += w.s;
  st.erfuellt++; const k = st.erfuellt % 5 === 0; if(k) st.kristall++;
  st.ruf = rufPlus(st.ruf, traegt('kokoschnik') ? 5 : 3); st.wuensche.splice(i,1); wuensche(); sichern(); klang(); wunschliste(k ? "You are a treasure! Here, a real magic crystal." : "How wonderful! This is for you.");
}
function tausche(i){ const alt = st.wuensche[i]; if(!alt) return; st.wuensche[i] = neuerWunsch(w => st.wuensche.some(x => x.t === w.t && x.k === w.k)); sichern(); wunschliste("All right, something else then."); }
const preis = k => Math.ceil((k === 'land' ? LANDPREIS[stuecke()-1] : WARE[k].p) * (st.elster?.art === 'rot' ? 1.6 : 1));
function verhandlung(k){
  if(schlaeft()) return laden();
  if(!immerDa().includes(k) && !st.elster.ware.some(w => w.k === k && w.n)) return laden();
  const p = preis(k); let h = st.hag[k];
  if(!h || h.tag !== HEUTE()) h = st.hag[k] = {tag:HEUTE(), rest:3, min:Math.ceil(p*(.7+Math.random()*.15))};
  const da = st.elster.ware.find(w => w.k === k && w.n), max = k === 'land' || WARE[k].rezept ? 1 : immerDa().includes(k) ? 20 : da.n;
  handel = {k, p, n:1, max, h, g:0, sagt:h.rest ? `The notch shows the usual price: ${p}. What will you put on the scales?` : `Full price only for the rest of today, ${p} dust.`};
  waage();
}
function waage(){
  const {k,n,max,g,sagt} = handel, p = handel.p*n, w = Math.max(-13, Math.min(13, (g-p)/p*13)), dy = Math.sin(w*Math.PI/180)*95;
  fenster(kopf(WARE[k].n) + `<div class="vogel ${st.elster.art}">${bild(st.elster.art === 'rot' ? 'elsterrot' : 'elster')}<p role="status">${sagt}</p></div>${rufLeiste()}
  <svg id="waage" viewBox="0 0 300 170" role="img" aria-label="Scales: ${g} dust offered, ${p} is usual"><g stroke="#2c2140" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M112 164q38-14 76 0Z" fill="#c99a48"/><path d="M146 154V38h8V154Z" fill="#c99a48"/><path d="M128 18a40 40 0 0 1 44 0" fill="none"/><path d="M150 7v8" stroke="#b93f52" stroke-width="5"/>
  <g id="balken" style="transform:rotate(${w}deg)"><path d="M52 40Q150 28 248 40L248 45Q150 36 52 45Z" fill="#e2b75e"/><path d="M150 36V16"/></g>
  <g class="pan" style="transform:translateY(${-dy}px)"><path d="M55 44L25 112M55 44L85 112" fill="none" stroke-width="2"/><image href="${bildUri(k)}" x="31" y="66" width="48" height="46"/><path d="M18 112H92Q84 132 55 132Q26 132 18 112Z" fill="#e2b75e"/></g>
  <g class="pan" style="transform:translateY(${dy}px)"><path d="M245 44L215 112M245 44L275 112" fill="none" stroke-width="2"/>${g ? `<path d="M${245-Math.min(30,8+g*.7)} 112Q245 ${108-Math.min(74,g*1.5)} ${245+Math.min(30,8+g*.7)} 112Z" fill="#b99be6"/>` : ''}<path d="M208 112H282Q274 132 245 132Q216 132 208 112Z" fill="#e2b75e"/></g></g></svg>
  ${max > 1 ? `<div class="stueck"><button data-a="stueck" data-id="-1" aria-label="Less" ${n > 1 ? '' : 'disabled'}>−</button><b role="status">${n} pcs</b><button data-a="stueck" data-id="1" aria-label="More" ${n < max ? '' : 'disabled'}>+</button><span>usual: ${p.toLocaleString('en-GB')} dust</span></div>` : ''}
  <div class="gebot">${g} magic dust</div><div class="drei">${(p >= 200 ? [['20',"Handful +20"],['100',"Sack +100"],['1000',"Crate +1,000"],['-20','−20'],['-100','−100']] : [['1',"Pinch +1"],['5',"Spoon +5"],['20',"Handful +20"],['-1','−1'],['-5','−5']]).map(([n,t]) => `<button data-a="leg" data-id="${n}">${t}</button>`).join('')}<button data-a="leer">Clear</button></div>
  <div class="reihe"><button data-a="laden">Back</button><button class="haupt w" data-a="biete" ${g?'':'disabled'}>Offer</button></div><p>In your bag: ${st.staub - g}</p>`, imDungeon ? weiterGehen : teich);
}
function anbieten(){
  if(schlaeft()) return laden(); const {k,n,g} = handel, h = handel.h, p = handel.p*n; if(!g || g > st.staub) return;
  const E = st.elster, hn = {rest:h.rest, min:h.min*n}, e = biete(hn, p, g, E.trink), posten = E.ware.find(w => w.k === k), neu = rufPlus(st.ruf, e.ruf), diff = neu-st.ruf, dazu = diff ? ` (standing ${diff > 0 ? '+' : '−'}${Math.abs(diff)})` : '';
  if(posten?.n < n) return laden(); h.rest = hn.rest;
  st.ruf = neu; if(e.laune === 'trinkgeld') E.trink += e.ruf;
  if(e.ok){
    st.staub -= g; if(k === 'land') return neuesLand(); if(k === 'trank'){ st.trank += n; const P = st.run.pack ??= gepackt(); P.trank = (P.trank||0)+n; } else if(WARE[k].rezept) st.rezepte.push(WARE[k].rezept); else if(WARE[k].zutat) st.ing[WARE[k].zutat] += 3*n; else st.lager[k] = (st.lager[k]||0)+n;
    handel.g = 0; handel.n = 1; handel.sagt = {trinkgeld:"Oh, how generous! I shall remember that.", fair:"A good deal. Anything else?", handel:"Fine, you rascal. Wrapped up!"}[e.laune] + dazu;
    delete st.hag[k]; st.hag[k] = {tag:h.tag, rest:h.rest, min:h.min};
    if(posten){ posten.n -= n; if(posten.n < 1){ sichern(); return laden(handel.sagt); } if(handel.max < 20) handel.max = posten.n; }
  } else handel.sagt = e.laune === 'gegen' ? `She pushes some dust back to you and taps the scales: nothing below ${e.gegen}. You have ${h.rest === 1 ? "one try" : h.rest+" tries"} left.` : `She fluffs up her feathers. Full price only for the rest of today, ${p} dust!`;
  if(!e.ok) handel.sagt += dazu;
  sichern(); waage();
}

function neuesLand(){
  const n = stuecke(); st.grid.push(...Array(STUECK).fill('.')); st.hind.push(...verwildert(n)); delete st.hag.land; sichern(); klang();
  fenster(`<div class="blatt"><h2>Your land has grown!</h2>${bild('land')}<p>The magpie hands you the deed. ${LAGE[n] > 0 ? "To the right" : "To the left"} lie 56 new tiles, still full of weeds, stones and tree stumps. Tap an obstacle to clear it away with the right frog.</p><button class="haupt" data-a="zu">Look</button></div>`, () => { teich(); gleite(LAGE[n]*7); });
}

/* ---------- Wegekarte ---------- */
const PUNKT = {retten:['k_retten',"Rescue"], muhmen:['k_muhmen',"Hut"], irrlicht:['k_irrlicht',"Will-o’-the-Wisp"], kampf:['k_kampf',"Fight"], wiese:['k_wiese',"Meadow"], haendler:['elster',"Magpie"], truhe:['k_truhe',"Chest"], frosch:['k_frosch',"Frog"], boss:['k_boss',"Old Fox"], rast:['k_rast',"Rest"], schatz:['schatz',"Treasure"]};
// Finstere Rieseneiche: st.finster ist 1, sobald man sie entdeckt hat, und 2 nach dem ersten Sieg über den Schattenwolf
const imFinstern = () => !!st.run?.finster, inTiefmoor = () => !!st.run?.tiefm, inKrone = () => st.run?.ort === 'krone', beuteMal = () => imFinstern() || inTiefmoor() || st.run?.doppelt ? 2 : 1;
const imBau = () => st.run?.ort === 'bau', inWild = () => ['wild','tief'].includes(st.run?.ort), inMoor = () => st.run?.ort === 'moor', tobt = () => [1,2,4].includes(st.moor.phase), wahn = () => tobt() || st.run?.irre ? 4 : wahnStufe(st.moor.macht), stuetz = () => STUETZ[st.run?.stuetz]; // solange Ritual oder Portal toben, bleibt der Wahnsinn ganz oben
const rastHeilt = () => ast(st.baum,'quelle',2) ? 15 : 10;
const hpVon = id => Math.min(hpMax(id), st.run.hp[id] ?? hpMax(id));
// Im Moor zeigt der Nebel nur den nächsten Schritt; eine Laterne reicht eine Etappe weiter
const weitsicht = () => (st.run.licht ? 1 : 0) + traegt('nebelmantel');
const sicht = e => { const r = st.run, w = r.e+Math.max(0, weitsicht()-!!r.tiefm); return !inMoor() || r.klar || e <= w ? 'klar' : e === w+1 ? 'frage' : 'weg'; };
const FLUESTERN = [[], ["Did you hear that too?","Something blinks in the reeds."], ["The birches are looking at you. Have they always done that?","Someone whispers your name. They pronounce it wrong."], ["Don’t go home. You are already there.","The mist has teeth. No. Yes.","It was looking at you the whole time."], ["IT HAS GROWN SO BIG. THANKS TO YOU.","Count the frogs. Count them again.","The sky blinked."]];
function karte(){
  if(st.run.wahl) return tuerWahl();
  const krone = inKrone(), flu = inFluss(), tm = inTiefmoor(), r = st.run, W = $('weg'), n = r.karte.length, bau = imBau(), moor = inMoor(), fin = imFinstern(), w = moor && !tm ? wahn() : 0, dunkel = tm || nacht(); Musik.wahn(tm ? 1 : w); zeige('karte');
  $('karte').className = moor ? 'moor w'+w+(tm ? ' hoch' : '') : krone ? 'krone' : flu ? 'fluss' : bau ? 'bau' : fin ? 'finster' : ''; $('karte').style.setProperty('--moor', moor ? `url("${r.portal ? jenseits() : moorbild(tm ? 1 : w,dunkel)}")` : krone || flu ? `url("${szene(krone ? 9 : 11)}")` : 'none'); $('klettern').hidden = !kannKlettern(r) || moor && !r.klar;
  $('kartentitel').textContent = moor ? moorName() : krone ? "Treetop" : flu ? "Hidden River" : bau ? "Badger’s Den" : fin ? "Dark Oak" : "Hollow Oak";
  $('kartentext').textContent = klettert(r) ? "You are sitting on his back. He climbs wherever you point." : flu ? r.e === n-2 ? "The reeds ahead of you are perfectly still. Too still." : r.e < 0 ? "The water glows. Follow it downstream." : zufall(["Something small swims ahead and waits for you.","There are tracks on the bank. A shoe on the left, a webbed foot on the right.","The further you go, the quieter the river becomes."]) : krone ? r.e === n-2 ? st.fall.siege ? "Something glitters at the very top. Nobody is guarding it." : "Something beats its wings above you. The moon vanishes behind it." : "This high up, the whole tree sways. The clouds lie below you." : tm ? r.e === n-2 ? "Something is clattering. It sounds like two planks. Or like a very long beak." : r.klar ? "You see through the mist as if it were glass." : weitsicht() > 1 ? "Together, lantern and cloak push the mist a little to one side." : "The mist here is so thick that it clings to you. A lantern alone is not enough." : moor ? r.e === n-2 && (r.portal || stuetz()) ? r.portal ? "High above you, antlers creak. Something turns its head." : stuetz().ruf : w && Math.random() < .25+w*.15 ? zufall(FLUESTERN[w]) : r.e === n-2 ? "Someone is standing in the water on one leg. Quite still." : r.klar ? "You see through the mist as if it were glass." : traegt('nebelmantel') ? "Your cloak is made of mist itself. It lets you see through." : r.licht ? "Your lantern eats its way a little through the mist." : "The mist swallows everything. With a lantern from your storage you would see further."
    : r.e < 0 ? bau ? "It is dark, but your lantern is warm. Choose your path." : fin ? "The bark is ice-cold. Somewhere deep below, something is breathing." : "Choose your way up. The signs show what awaits you." : r.e === n-2 ? bau ? "Two red eyes glow in the darkness." : fin ? "There is hissing and growling ahead. The Old Fox is no longer himself." : "Something rustles ahead. The Old Fox is waiting." : `Stage ${r.e+2} of ${n}. Where to next?`;
  const x = (e,i) => r.karte[e].length === 1 ? 50 : r.karte[e].length === 2 ? 27+i*46 : 14+i*36, y = e => flu ? 11+e*19 : krone ? 90-e*18 : fin || tm ? 95-e*88/(n-1) : n > 4 ? 91-e*15.8 : 88-e*25;
  let s = '', b = '';
  r.karte.forEach((eb,e) => { const S = sicht(e); if(S === 'weg') return; eb.forEach((typ,i) => {
    if(r.karte[e+1] && sicht(e+1) !== 'weg') r.karte[e+1].forEach((_,j) => { if(verbunden(r.karte,e,i,j)) s += `<line x1="${x(e,i)}%" y1="${y(e)}%" x2="${x(e+1,j)}%" y2="${y(e+1)}%" stroke="${r.weg[e]===i && r.weg[e+1]===j ? '#ffd36a' : moor ? '#e6ece0' : '#a991cf'}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`; });
    const offen = e === r.e+1 && (e === 0 || klettert(r) || verbunden(r.karte,r.e,r.weg[r.e],i)), war = r.weg[e] === i, [p, name] = S === 'frage' || moor && e <= r.e && !war ? ['k_nebel',"Mist"] : flu && typ === 'kampf' ? ['k_fisch',"Fish"] : typ === 'boss' ? krone ? ['k_schwest','? ? ?'] : flu ? ['k_hecht',"Old Pike"] : tm ? ['k_storch',"The Stork"] : moor ? r.portal ? ['k_portal',"The Thousand-Gaze"] : stuetz() ? [stuetz().boss, GEGNER[stuetz().boss].n] : ['k_reiher',"Grey Heron"] : bau ? ['k_dachs',"The Badger"] : fin ? ['wutfuchs',"Raging Fox"] : PUNKT.boss : typ === 'haendler' && schlaeft() ? ['elsterschlaf',"asleep"] : PUNKT[typ];
    b += `<button data-a="punkt" data-id="${i}" class="${typ==='boss' && S === 'klar'?'boss':''} ${war?'war':offen?'offen':'fern'}" ${offen?'':'disabled'} style="left:${x(e,i)}%;top:${y(e)}%">${bild(p)}${name}</button>`;
  }); });
  const blinzler = w ? Array.from({length:[0,2,4,7,11][w]}, (_,i) => `<img class="blinz" src="${bildUri('wauge')}" alt="" style="left:${(i*37+8)%92}%;top:${(i*53+11)%88}%;width:${20+i*7%18+w*3}px;animation-delay:${-i*1.3}s">`).join('') : '';
  W.innerHTML = `<div class="lang">${blinzler}<svg aria-hidden="true">${s}</svg>${b}</div>`; if(fin || tm) W.scrollTop = W.scrollHeight*(y(Math.min(n-1, r.e+1))/100)-W.clientHeight*.62;
  $('kteam').innerHTML = teamLeiste();
}
/* ---------- Wildnis ---------- */
const teamLeiste = () => st.team.map(id => `<div>${froschBild(id)}${leben(hpVon(id),hpMax(id))}${hpVon(id)} / ${hpMax(id)}</div>`).join('');
const WUCHS_B = {tanne:1.9, strauch:1.05, farn:.95, fliegenpilz:.7}; let wildSchau = null, wildBoden = '', wildBilder = [];
function wildnis(){
  if(st.wild?.tag !== HEUTE()){ st.wild = wildNeu(HEUTE()); sichern(); }
  else if(!st.wild.eben){ wildStreu(st.wild); sichern(); } // heute schon gewachsen, aber noch ungleich verteilt
  st.wild.hind.forEach(h => delete h.drin);
  zeige('wild'); const R = $('wrahmen'), F = $('wfeld'), n = WILDBREIT, X = st.wild;
  $('wild').classList.remove('tief'); if($('wkopf').dataset.art !== 'wald'){ $('wkopf').dataset.art = 'wald'; $('wkopf').innerHTML = himmelBau()+`<div id="wufer">${horizont(waldrand)}</div>`; }
  lochBusch(X);
  horizontBreite($('wkopf')); tageslicht();
  $('wteam').innerHTML = teamLeiste(); const da = X.hind.filter(h => h.a !== 'bau').length;
  $('wzeile').textContent = da ? `${mal(da,"obstacle","obstacles")} left before morning` : "All cleared. By tomorrow morning it will have grown back.";
  const z = Math.floor(Math.min(R.clientWidth/7, (R.clientHeight-parseFloat(getComputedStyle(R).paddingTop))/8.25)), /* Baumspitzen ragen über den Rahmen in den Himmel */ ort = (c, b=1, dy=0) => `left:${Math.max(0, Math.min(n*7-b, spalte(c,n)+(1-b)/2))*z}px;top:${(zeile(c)+dy)*z}px;width:${b*z}px;`;
  if(wildBoden !== X.boden){ wildBoden = X.boden; const g = [...X.boden]; wildBilder = LAGE.slice(0,n).map((_,i) => `url("${boden(i,g)}")`); }
  F.style.cssText = `width:${z*7*n}px;height:${z*8}px;margin-top:${z*.25}px;background-size:${z*7}px 100%;background-repeat:no-repeat;background-position:${LAGE.slice(0,n).map(x => `${(x-links(n))*7*z}px 0`).join(',')};background-image:${wildBilder.join(',')}`;
  F.innerHTML = '<div class="dickicht"></div><div class="nacht"></div>'
    + X.wuchs.map(([a,c]) => `<img class="wuchs" src="${bildUri(a)}" alt="" draggable="false" style="${ort(c, WUCHS_B[a], a === 'tanne' ? -1.45 : a === 'fliegenpilz' ? .2 : -.05)}z-index:${zeile(c)+1}">`).join('')
    + X.hind.map(x => `<button class="hind ${x.a === 'bau' ? 'bau' : ''}" data-a="hind" data-id="${x.c}" aria-label="${x.a === 'bau' ? "Badger’s Den" : HINDERNIS[x.a].n}" style="${ort(x.c,1.08,-.14)}z-index:${zeile(x.c)+2}">${bild('h_'+x.a)}${x.loch ? "<img class=\"fetzen\" src=\""+bildUri('mantelfetzen')+'" alt="">' : ''}${x.a === 'bau' ? '<i></i><i></i>' : ''}</button>`).join('');
  if(irrlichtDa()) F.insertAdjacentHTML('beforeend', `<button id="irrlicht" data-a="irrlicht" aria-label="A floating light" style="${irrOrt(z)}">${bild('irrlicht')}</button>`);
  if(fremdDa()) F.insertAdjacentHTML('beforeend', `<button id="fremder" data-a="fremderflieht" aria-label="A cloaked stranger" style="${fremdOrt(z)}">${bild('fremder')}</button>`);
  if(!st.tiere.da.hund){ const c = hundPlatz(X); F.insertAdjacentHTML('beforeend', `<button class="hind" id="hundgast" data-a="gast" data-id="hund" aria-label="A dog with a thorn in its paw" style="${ort(c,1,-.1)}z-index:${zeile(c)+3}"><img src="${tierBild('hund')}" alt=""></button>`); }
  if(H().loch){ const [x,y] = FREMDWEG[3]; F.insertAdjacentHTML('beforeend', `<button class="hind" data-a="hinunter" aria-label="The deep hole to the Crystal Cave" style="left:${(x-.2)*z}px;top:${(y-.15)*z}px;width:${z*1.4}px;z-index:${y+2}">${bild('loch')}</button>`); }
  R.scrollLeft = wildSchau ?? (F.offsetWidth-R.clientWidth)/2; waldzug();
}
/* ---------- Kristallhöhle ---------- */
const inTief = () => st.run?.ort === 'tief', gelaende = () => inTief() ? hoehle() : wildnis(), H = () => st.hoehle;
// Nach dem Sieg über den Tausendblick steht ein Fremder in der Wildnis. Beim dritten Tippen verschwindet er in einem Dornenbusch
const FREMDWEG = [[13,4],[5,2],[16,5],[9,3]], fremdDa = () => st.moor.blicke > 0 && !H().loch && H().fremd < 3;
const fremdOrt = z => { const [x,y] = FREMDWEG[H().fremd]; return `left:${x*z}px;top:${(y-.7)*z}px;width:${z*1.25}px`; };
function fremderFlieht(){
  const F = $('fremder'), R = $('wrahmen'); if(!F || !fremdDa() || F.classList.contains('rennt')) return; const n = ++H().fremd, z = $('wfeld').offsetWidth/(WILDBREIT*7), sanft = matchMedia("(prefers-reduced-motion:reduce)").matches ? 'auto' : 'smooth'; laut('wusch'); F.classList.add('rennt'); F.style.cssText = fremdOrt(z); R.scrollTo({left:FREMDWEG[n][0]*z-R.clientWidth/2, behavior:sanft});
  if(n < 3){ setTimeout(() => F.classList.remove('rennt'), 1250); sichern(); return notiz(["He flinches and runs away!","“Not now,” a voice pants. He runs back and forth."][n-1]); }
  sichern(); setTimeout(() => { if(bild1 !== 'wild' || inTief()) return; laut('ranken'); wildnis(); notiz("He jumps right into a thorn bush! A piece of cloth is caught on the brambles."); }, 1300);
}
// Solange das Loch nicht gefunden ist, wächst der besondere Busch jeden Tag wieder an derselben Stelle
function lochBusch(X){
  if(H().loch || H().fremd < 3 || X.hind.some(h => h.loch)) return; const [x,y] = FREMDWEG[3], c = feldNr(x,y,WILDBREIT);
  X.hind = X.hind.filter(h => h.c !== c); X.wuchs = X.wuchs.filter(w => Math.abs(spalte(w[1],WILDBREIT)-x) > 1 || zeile(w[1]) < y || zeile(w[1]) > y+2); X.hind.push({a:'dorn', c, loch:1}); sichern();
}
function lochGefunden(){
  H().loch = 2; sichern(); laut('grollen'); fenster(`<div class="blatt"><h2>A Deep Hole</h2>${bild('loch')}<p>Behind the thorns it drops steeply. A <b>blue shimmer</b> comes from below, and it sounds as if someone down there were humming very softly.</p><p>There is no trace of the stranger. Only a piece of his cloak still hangs in the brambles.</p><div class="reihe"><button class="w" data-a="zu">Later</button><button class="haupt w" data-a="hinunter">Climb down</button></div></div>`, teich);
}
function hinunter(){ const r = st.run; if(!H().loch) return; danach = null; if(dlg.open) dlg.close(); if(!inWild()) return; r.ort = 'tief'; wildSchau = 0; sichern(); laut('sturz'); hoehle(); }
function hinauf(){ if(!inTief()) return; st.run.ort = 'wild'; wildSchau = null; sichern(); wildnis(); }
function wildwahl(){
  fenster(kopf("Where to?") + `<div class="liste" style="clear:both"><button class="ware" data-a="wildziel" data-id="wild">${bild('wegweiser')}<span>Wilds<small>Tree stumps, stones, thorns and enchanted springs.</small></span></button><button class="ware dunkelwahl" data-a="wildziel" data-id="tief">${bild('loch')}<span>Crystal Cave<small>Geodes, old tracks and brittle walls. And a gate.</small></span></button>${st.fluss.da > 1 ? `<button class="ware dunkelwahl" data-a="zumfluss">${bild('flussort')}<span>Hidden River<small>Someone is swimming against the current down there.</small></span></button>` : ''}${st.fluss.akt === 3 ? `<button class="ware dunkelwahl" data-a="halle">${bild('flusstuer_auf')}<span>The Open Door<small>He is still in there.</small></span></button>` : ''}</div>`, teich);
}
function wildziel(z){ if(!st.siege || st.run || z === 'tief' && !H().loch) return; teamwahl(z === 'tief' ? "Into the Crystal Cave" : "Into the Wilds", () => { st.run = {ort:z, hp:{}, ladung:0, pack:gepackt()}; wildSchau = z === 'tief' ? 0 : null; sichern(); danach = null; dlg.close(); gelaende(); }); }
const TIEF_B = {stalag:1.15, kristallg:1.1, leuchtg:1}, SCHEIN = {kristallg:'#8fd0ff', leuchtg:'#8dffc0', geode:'#b98aff'};
function hoehle(){
  if(st.tief?.tag !== HEUTE()){ st.tief = tiefNeu(HEUTE()); sichern(); }
  zeige('wild'); const S = $('wild'), R = $('wrahmen'), F = $('wfeld'), n = WILDBREIT, X = st.tief, h = H(), kopfteil = $('wkopf'); S.classList.add('tief');
  if(kopfteil.dataset.art !== 'tief'){ kopfteil.dataset.art = 'tief'; kopfteil.innerHTML = `<div id="wufer"><div class="huegel" style="background-image:url(&quot;${hoehlenrand()}&quot;)"></div></div>`; }
  horizontBreite(kopfteil); $('wteam').innerHTML = teamLeiste();
  $('wzeile').textContent = h.licht > 2 ? "The gate is open. Something is moving behind it." : `Glowing crystals on the gate: ${h.licht} of 3`;
  const z = Math.floor(Math.min(R.clientWidth/7, (R.clientHeight-parseFloat(getComputedStyle(R).paddingTop))/8.25)), ort = (c, b=1, dy=0) => `left:${Math.max(0, Math.min(n*7-b, spalte(c,n)+(1-b)/2))*z}px;top:${(zeile(c)+dy)*z}px;width:${b*z}px;`, frei = (x, y, b) => `left:${x*z}px;top:${y*z}px;width:${b*z}px;`;
  const key = 'tief'+X.boden; if(wildBoden !== key){ wildBoden = key; const g = [...X.boden]; wildBilder = LAGE.slice(0,n).map((_,i) => `url("${boden(i,g,true)}")`); }
  F.style.cssText = `width:${z*7*n}px;height:${z*8}px;margin-top:${z*.25}px;background-size:${z*7}px 100%;background-repeat:no-repeat;background-position:${LAGE.slice(0,n).map(x => `${(x-links(n))*7*z}px 0`).join(',')};background-image:${wildBilder.join(',')}`;
  const [tx,ty] = TORPLATZ, [ex,ey] = EINSTIEG, licht = (c, f) => `<div class="schein" style="--licht:${f};${ort(c,2.4,-.8)}height:${z*2.4}px"></div>`;
  F.innerHTML = '<div class="nacht"></div>'+X.wuchs.filter(([a]) => SCHEIN[a]).map(([a,c]) => licht(c,SCHEIN[a])).join('')+X.hind.filter(q => SCHEIN[q.a]).map(q => licht(q.c,SCHEIN[q.a])).join('')
    + X.wuchs.map(([a,c]) => `<img class="wuchs" src="${bildUri(a)}" alt="" draggable="false" style="${ort(c, TIEF_B[a], a === 'stalag' ? -.6 : a === 'leuchtg' ? .1 : -.25)}z-index:${zeile(c)+1}">`).join('')
    + X.hind.map(q => `<button class="hind" data-a="hind" data-id="${q.c}" aria-label="${HINDERNIS[q.a].n}" style="${ort(q.c,1.12,-.14)}z-index:${zeile(q.c)+2}">${bild('h_'+q.a)}</button>`).join('')
    + `<button class="hind" data-a="hinauf" aria-label="Ladder back to the Wilds" style="${frei(ex+.1,ey-.4,1.4)}z-index:6">${bild('leiter')}</button><button class="hind tor ${h.licht > 2 ? 'auf' : ''}" data-a="tor" aria-label="The gate, ${h.licht} of 3 crystals are glowing" style="${frei(tx-.2,ty-.9,2.2)}z-index:5">${bild('tor'+(h.licht || ''))}</button>`
    + (st.fluss.da > 1 ? `<button class="hind" id="flussort" data-a="flussort" aria-label="The Hidden River" style="${frei(FLUSSPLATZ[0],FLUSSPLATZ[1]-.35,1.9)}z-index:2">${bild('flussort')}</button>` : '')
    + (h.samen ? '' : `<button class="hind" id="fremder" data-a="treffen" aria-label="The cloaked stranger" style="${frei(tx-1.9,ty+.1,1.3)}z-index:7">${bild('fremder')}</button>`);
  R.scrollLeft = wildSchau ?? 0; waldzug();
  if(!h.da && !dlg.open){ h.da = 1; sichern(); fenster(`<div class="blatt"><h2>The Crystal Cave</h2>${bild('buch15')}<p>Down here it is neither dark nor cold. Crystals grow out of the rock everywhere, and each one glows a little differently.</p><p>Right beside the ladder lies a <b>dusty book</b>. There are three different fingerprints on the cover. Not a single page is left inside.</p><p>Someone has torn out the pages. Perhaps they are still somewhere in this cave.</p>${weiterKnopf("Pocket it")}</div>`, teich); }
}
function treffen(){
  const h = H(); if(h.samen) return; laut('raune');
  fenster(`<div class="blatt"><h2>The cloaked stranger</h2>${bild('fremder2')}<p>This time he doesn’t run away. “I was watching,” says a hoarse voice. “Over there. When all the eyes closed.”</p><p><b>“You closed them. So you will have a use for this.”</b></p><p>He places a <b>seed</b> in your hand. The fingers beneath the sleeve are long and green, with thin skin stretched between them.</p><p>When you look up, he is gone.</p>${weiterKnopf("Pocket the seed")}</div>`, () => { h.samen = 1; sichern(); klang(); teich(); notiz("There is a patch of loose soil on the bank of your pond."); });
}
function pflanze(){ const h = H(); if(h.samen !== 1) return; h.samen = 2; h.saat = HEUTE(); sichern(); laut('plumps'); setTimeout(klang, 300); teich(); notiz("The seed is in the ground. A little shoot is already peeping out. Tomorrow there will be more to see."); }
function tor(){
  const h = H(); if(h.licht < 3) return fenster(kopf("A Locked Gate") + `<div class="blatt">${bild('tor'+(h.licht || ''))}<p>Three crystals sit above the gate. ${h.licht ? `${h.licht === 1 ? "One is glowing" : "Two are glowing"} already.` : "All three are dark."}</p><p>For every <b>geode</b> you bring light to, one of them lights up.</p></div>`);
  fenster(kopf("The Gate Is Open") + `<div class="blatt">${bild('tor3')}<p>Behind the gate lies a hall of crystal. ${h.siege ? "You never know beforehand who is waiting inside today." : "Something big is breathing in there. Or are those wings?"}</p><p>After the fight the crystals go dark again, however it ends.</p><button class="haupt" data-a="torkampf">Go inside</button></div>`);
}
function torkampf(){ if(!inTief() || H().licht < 3) return; danach = null; dlg.close(); kaempfe(tiefBoss()); }
const splitterPlus = () => +traegt('splitterstab');
// Ein Fund in der Höhle: Text zu Seiten, die dabei auftauchen
function seitenFund(chance){
  const h = H(), voll = !seiteOffen(h); if(sucheSeite(h, chance)) return `<p class="fund">${bild('buch15')} And there is an <b>old book page</b> tucked inside! ${st.filin ? "Professor Filin can decipher them at night." : "The writing is barely readable."}</p>`;
  if(voll && Math.random() < .15) return `<p>There used to be a page here. All that is left is glittering dust: ${finde('splitter',2)}.</p>`; return '';
}
function tiefSpiel(){ // nach einem Minispiel in der Höhle
  const w = Math.random();
  if(w < .32) return kaempfe(gruppeTief(tiefZone));
  if(w < .44){ const id = zufall(HOEHLENART), t = fange(id); sichern(); quak(id); return begegnung(id, `Someone is sitting between the crystals, blinking at you. ${t}`, teich); }
  if(w > .54) return; const s = zwischen(22,38), k = zufall(['splitter','leuchtmoos']); let fund = finde(k, zwischen(2,3)); if(H().boden && Math.random() < .4){ st.lager.k = (st.lager.k||0)+1; fund += " and 1 × Crystal Ground"; }
  st.staub += s; const kr = glueck(.06); sichern(); laut('gold'); fenster(`<div class="blatt"><h2>One of the Miners’ Chests</h2>${bild('k_truhe')}<p>Among old lamps lie ${s} magic dust, ${fund}.</p>${kr}${weiterKnopf("Pack it")}</div>`, teich);
}
let tiefZone = 0;
// Was Höhlengegner fallen lassen
function tiefBeute(){
  const T = [], tot = id => K.u.filter(x => x.id === id && !x.weg).length, wurf = (n, p) => Array.from({length:n}).filter(() => Math.random() < p).length, moos = wurf(tot('fleder'),.6)+wurf(tot('hspinne'),.7), sp = wurf(tot('maulwurf'),.8)+wurf(tot('assel'),.5)+5*tot('kassel');
  if(moos) T.push(finde('leuchtmoos', moos)); if(sp) T.push(finde('splitter', sp+splitterPlus())); if(tot('kassel') || Math.random() < .06) T.push(finde('perle',1)); return T;
}
const reihung = a => a.length > 1 ? a.slice(0,-1).join(', ')+" and "+a.at(-1) : a[0];
function tiefSieg(s, gluecks){
  const h = H(), wurm = K.u.some(x => x.id === 'kwurm'), selten = wurm ? 'schubin' : 'herrin', erster = !h[wurm ? 'wurm' : 'spiegel']; h.siege++; h[wurm ? 'wurm' : 'spiegel']++; h.licht = 0; st.kristall++; st.staub += 30;
  const f = reihung([finde('splitter',6+splitterPlus()), finde('leuchtmoos',3), finde('perle',2)]), seite = seitenFund(1), da = Math.random() < (.25+h.rang*.1)*glueckFrosch(); h.rang = da ? 0 : h.rang+1; const t = da ? fange(selten) : ''; st.run = null; besuchPruefen(true); sichern();
  fenster(`<div class="blatt"><h2>${wurm ? "The Crystal Worm Falls Silent" : "The Last Mirror Shatters"}</h2>${bild(wurm ? 'kwurm_bloss' : 'skoen')}<p>${wurm ? "Its crust trickles down like hail. Beneath it, it is soft and pink and looks almost relieved. It digs itself away." : "The Queen looks around without mirrors for the first time. Then she folds her wings and vanishes into the dark."}</p><p>Left behind are a <b>magic crystal</b>, ${s+30} magic dust, ${f}.</p>${seite}${gluecks}${erster && !da ? "<p>Deep in the hall you still hear footsteps. Whoever lives here doesn’t show themselves to everyone the first time.</p>" : ''}${weiterKnopf(da ? "Someone Else Is Here" : "Back to the pond")}</div>`, da ? () => begegnung(selten, `${wurm ? "A figure covered in soot climbs out of the worm’s tunnel. A light burns on its helmet. " : "A small figure with a crown steps out of the green stone. She looks you over for a long time. "}${t}`, teich) : teich);
}

// Nach drei Siegen über den Alten Fuchs zeigt nachts ein Irrlicht den Weg ins Nebelmoor
const IRRWEG = [[8,5],[4,2],[12,3],[16,6],[19,2]], irrlichtDa = () => nacht() && st.siege > 2 && !st.moor.pfad;
const irrOrt = z => { const [x,y] = IRRWEG[st.run.irr || 0]; return `left:${x*z}px;top:${(y-.3)*z}px;width:${z*1.15}px`; };
function irrlicht(){
  const L = $('irrlicht'), R = $('wrahmen'); if(!L || !irrlichtDa()) return; laut('irrlicht'); const n = st.run.irr = (st.run.irr || 0)+1;
  if(n < IRRWEG.length){ const z = $('wfeld').offsetWidth/(WILDBREIT*7); L.style.cssText = irrOrt(z); R.scrollTo({left:IRRWEG[n][0]*z-R.clientWidth/2, behavior:matchMedia("(prefers-reduced-motion:reduce)").matches ? 'auto' : 'smooth'}); return notiz(["The light draws back. It is waiting for you.","It dances on, deeper between the firs.","The ground turns soft. It smells of moor.","Up ahead, behind the birches …"][n-1]); }
  st.moor.pfad = 1; sichern(); klang();
  fenster(`<div class="blatt"><h2>The Path into the Misty Moor</h2>${bild('irrlicht')}<p>The will-o’-the-wisp floats above a walkway you have never seen before. Beyond it lies mist as thick as milk.</p><p>For a moment it is as if someone far inside were giggling. <b>From now on you can find the way on your own.</b></p><div class="reihe"><button class="w" data-a="zu">Later</button><button class="haupt w" data-a="moorweiter">Go on</button></div></div>`, teich);
}
const waldzug = () => { wildSchau = $('wrahmen').scrollLeft; $('wufer').style.transform = `translateX(${-wildSchau*.3}px)`; };
$('wrahmen').addEventListener('scroll', () => { if(bild1 === 'wild') waldzug(); });
// Nach einem Minispiel: zu Hause passiert nichts, in der Wildnis vielleicht doch
function nachSpiel(){
  teich(); if(!inWild()) return; if(inTief()) return dlg.open ? undefined : st.fluss.da === 1 ? flussGefunden() : tiefSpiel(); if(H().loch === 1) return lochGefunden();
  const dunkel = nacht(), e = wildEreignis(dunkel) || (dunkel && traegt('gluehumhang') && Math.random() < .2 ? 'frosch' : null); if(!e) return;
  if(e === 'kampf') return kaempfe(gruppeWild(dunkel, st.moor.macht));
  if(e === 'frosch'){ const id = dunkel && Math.random() < .08*glueckFrosch() ? seltener() : wilder('eiche'), t = fange(id); sichern(); quak(id); return begegnung(id, `There is a rustle in the bushes, and a frog peeps out. ${t}`, teich); }
  const s = Math.round((15+Math.random()*15)*(dunkel ? 1.5 : 1)); let fund;
  if(Math.random() < .5){ const n = 2+Math.floor(Math.random()*2); st.bretter += n; fund = `${n} planks`; }
  else { const k = zufall(Object.keys(WARE).filter(k => WARE[k].art === 'koeder' && !WARE[k].stufe && offenW(k))); st.lager[k] = (st.lager[k]||0)+1; fund = `1 × ${WARE[k].n}`; }
  st.staub += s; const kr = glueck(.05); sichern(); laut('gold');
  fenster(`<div class="blatt"><h2>A Forgotten Chest</h2>${bild('k_truhe')}<p>Under moss and leaves lie ${s} magic dust and ${fund}.</p>${kr}<button class="haupt" data-a="zu">Pack it</button></div>`, teich);
}
const weiterreisen = () => { if(amHaus()){ st.run = null; return teich(); } return inWild() ? gelaende() : inHalle() ? halleWeiter() : karte(); }; // vom Kampf am Haus bleibt nach dem Schließen nur, dass er noch dort hängt
function weiterGehen(){
  imDungeon = false; const r = st.run; if(inWild()){ sichern(); return gelaende(); }
  r.weg.push(r.ziel); r.e++; const dunst = r.tiefm && !r.nebel && [...FRIEDLICH,'irrlicht'].includes(r.karte[r.e][r.ziel]) && Math.random() < (st.fall.n === 3 && st.fall.an && !st.fall.da ? .8 : SPALT); if(dunst) r.nebel = 1; const spalt = r.finster && !r.tief && FRIEDLICH.includes(r.karte[r.e][r.ziel]) && Math.random() < SPALT; if(spalt) r.tief = 1; sichern(); karte();
  if(spalt){ laut('wumms'); spaltBlatt(); }
  if(dunst){ laut('nebling'); nebelBlatt(); }
}
// Im Tiefen Nebelmoor: freiwillig, höchstens einmal je Ausflug
function nebelBlatt(){
  fenster(`<div class="blatt"><h2>The Mist Looks Back</h2>${bild('dunst')}<p>It goes quiet. The mist in front of you draws together as if taking a breath, and it is <b>roughly your size</b>.</p><p>${st.moor.nebling ? "You know it. It knows you too." : "You don’t have to go any closer."}</p><div class="reihe"><button class="w" data-a="zu">Go on</button><button class="haupt w" data-a="nebelkampf">Go closer</button></div></div>`, karte);
}
function neblingSieg(s, gluecks){
  const M = st.moor, erster = !M.nebling, F = st.fall, knopf = F.n === 3 && F.an && !F.da; M.nebling++; st.kristall += 2; const f = finde('quell',3)+" and "+finde('faden',5); if(erster) st.lager.nebelkerze = (st.lager.nebelkerze||0)+1; if(knopf) F.da = 1; const b = bolotGlueck(.2); sichern();
  const weiter = () => b ? begegnung('bolot', `A mud hole bubbles where the Mistling stood. Two eyes rise out of it. ${b}`, karte) : karte();
  fenster(`<div class="blatt"><h2>Nothing but Mist</h2>${bild('dunst')}<p>The gaunt figure sinks to the ground. For a moment it looks like someone who has been alone for a very long time. Then there is nothing but mist.</p><p>Left behind are <b>two magic crystals</b>, ${s} magic dust, ${f}.</p>${erster ? "<p>In the middle of the mist stands a <b>candle with a blue flame</b>. You will find it under “Decorate”.</p>" : ''}${gluecks}${weiterKnopf()}</div>`, !knopf ? weiter : () => fenster(`<div class="blatt"><h2>A Second Button</h2>${bild('knopf2')}<p>A <b>silver button</b> lies in the moss. Exactly like the one from the badger’s den, only scratched.</p><p>Then it grows dark above you. Something big and tattered glides across the moor without a sound and vanishes into the <b>crown of the Great Oak</b>.</p>${weiterKnopf("The magpie has to know this")}</div>`, weiter));
}
const bolotGlueck = p => Math.random() < p*glueckFrosch() ? fange('bolot') : '';
function storchSieg(s, gluecks){
  const M = st.moor, erster = !st.signs.includes('salz'); M.storch++; st.kristall++; st.lager.m = (st.lager.m||0)+2; const z = finde('salz',3), kr = erster || Math.random() >= .25 ? '' : (st.kristall++, `<p class="fund">${bild('kristall')} There is a second <b>magic crystal</b> in the nest!</p>`); if(erster){ st.signs.push('salz'); st.zst.salz = 1; st.lager.salzstein = (st.lager.salzstein||0)+1; } const b = bolotGlueck(.12); st.run = null; besuchPruefen(true); sichern();
  fenster(`<div class="blatt"><h2>The Stork Clatters Off</h2>${bild('storch')}<p>He tidies his feathers as if nothing had happened and stalks off into the mist, deeply offended. Two field mice scurry after him.</p><p>In his nest are a <b>magic crystal</b>, ${s} magic dust, 2 × Moor and ${z}.</p>${kr}${erster ? "<p>Beneath it is a stone with a new sign: <b>salt</b>. In the tall grass, draw a full circle and then, without lifting your finger, a straight line right across it. Then things that only grow at night will grow by day too, and the other way round. You will find the salt stone in your storage.</p>" : ''}${gluecks}${weiterKnopf("Home to the pond")}</div>`, () => b ? begegnung('bolot', `Someone has followed you all the way. You can tell by the squelching. ${b}`, teich) : teich());
}
/* ---------- Baumkrone ---------- */
// Nach dem Sieg über den Fuchs: wahl steht im laufenden Ausflug, damit beim Schließen der App nichts verloren geht
const tuerDa = () => st.fall.n > 4 || st.fall.n === 4 && st.fall.an;
function zurTuer(r){ st.run = {ort:'krone', wahl:1, karte:karteKrone(st.fall.siege), e:-1, weg:[], hp:r.hp, ladung:r.ladung, pack:r.pack, ...(r.belebt && {belebt:true}), ...(r.finster && {doppelt:1})}; sichern(); tuerWahl(); }
function tuerWahl(){
  const F = st.fall; if(!F.tuer) return raetsel();
  fenster(`<div class="blatt"><h2>${F.siege ? "The Door to the Treetop" : "The Door Is Open"}</h2>${bild('astloch')}<p>${F.siege ? "The button gives you a friendly look. Nobody you would have to fear is waiting up there any more. Only those who have moved in since." : "Behind it, a staircase leads up inside the trunk. Cold air drifts down. It smells of old silver."}</p><p>Your team catches its breath, every frog heals ${rastHeilt()} life. Whatever you have with you comes along.</p>${st.run.doppelt ? "<p>You come from the darkness: up there you get <b>double loot</b>.</p>" : ''}<div class="reihe"><button class="w" data-a="tuerheim">Go home</button><button class="haupt w" data-a="hinauf2">Through the door</button></div></div>`, () => { if(st.run?.wahl) heim(); });
}
function hinauf2(){ const r = st.run; if(!r?.wahl || !st.fall.tuer) return; delete r.wahl; st.team.forEach(id => r.hp[id] = Math.min(hpMax(id), hpVon(id)+rastHeilt())); sichern(); danach = null; dlg.close(); laut('knarz'); karte(); }
function raetsel(text=''){
  const F = st.fall, oben = dlg.querySelector('.puzzle') ? dlg.scrollTop : 0; if(!F.stein){ F.stein = pMischen(); sichern(); } const z = pNachbarn(F.stein.indexOf(0));
  fenster(`<h2 class="mitte">A Hidden Door</h2><p role="status">${text || "A door is carved into the trunk behind the fox’s den. Eleven wooden stones sit loosely in the frame. Slide them until the picture is right."}</p><div class="puzzle" style="--b:url('${schnitzbild(0)}')">${F.stein.map((x,i) => x ? `<button data-a="stein" data-id="${i}" class="${z.includes(i) ? 'geht' : ''}" style="background-position:${(x-1)%3*50}% ${Math.floor((x-1)/3)*33.333}%" aria-label="Stone ${x}"></button>` : '<i></i>').join('')}<img class="ganz" src="${schnitzbild(0)}" alt="A magpie carved in wood" hidden></div>
  <div class="reihe"><button class="w" data-a="puzzlebild" aria-pressed="false">Show the picture</button><button class="w" data-a="wieselhilf">Ask the weasel</button></div><button data-a="tuerheim">Puzzle on another time</button>`, () => { if(st.run?.wahl) heim(); }); dlg.scrollTop = oben;
}
function stein(i){ const F = st.fall, N = F.stein && pSchieb(F.stein, +i); if(!N || !st.run?.wahl || F.tuer) return; F.stein = N; laut('brocken'); if(!pGeloest(N)){ sichern(); return raetsel(); }
  F.tuer = 1; F.stein = null; sichern(); setTimeout(klang,300);
  fenster(`<h2 class="mitte">The Button Fits</h2><img class="puzzlefertig" src="${schnitzbild(1)}" alt="The carved magpie with a silver button for an eye"><p>Only the eye was missing. You press the scratched <b>silver button</b> into place, and the wooden magpie blinks.</p><p>Something clicks. The door opens.</p>${weiterKnopf("Look inside")}`, tuerWahl);
}
function wieselhilf(){ const F = st.fall; if(!F.stein) return; let P = F.stein; for(let k=0;k<2 && !pGeloest(P);k++) P = pSchieb(P, pHilfe(P)); if(pGeloest(P)){ const l = P.indexOf(0), i = pNachbarn(l)[0]; F.stein = pSchieb(P, i); sichern(); laut('wiesel'); return raetsel("“You slide the last one yourself,” the weasel whispers."); } // der letzte Zug gehört dem Spieler
  F.stein = P; sichern(); laut('wiesel'); raetsel(zufall(["A little paw slides two stones. “I was never here,” the weasel whispers.","“This way round,” it whispers, “and then like so.”","The weasel tilts its head, slides twice and is gone again."])); }
function kronePunkt(typ, e){
  const r = st.run;
  if(typ === 'kampf') return kaempfe(gruppeKrone(e)); if(typ === 'boss') return kaempfe(['schwest']);
  if(typ === 'rast'){ st.team.forEach(id => r.hp[id] = Math.min(hpMax(id), hpVon(id)+rastHeilt()+5)); return fenster(`<div class="blatt"><h2>An Abandoned Nest</h2>${bild('k_rast')}<p>It is softly lined and far too big for a bird on its own. Your team takes a rest, every frog heals ${rastHeilt()+5} life.</p>${weiterKnopf()}</div>`, weiterGehen); }
  const m = beuteMal();
  if(typ === 'schatz'){ const s = 90*m, a = finde('quell',m), b = finde(zufall(['farn','perle']),m), kr = glueck(.3); st.staub += s; st.run = null; besuchPruefen(true); sichern(); laut('gold'); return fenster(`<div class="blatt"><h2>The Treasure Chamber</h2>${bild('truhe3')}<p>Spoons, rings, shards, buttons. Now that the sister lives downstairs again, the two of them leave up here whatever no longer fits in a basket. “Do help yourself,” she said.</p><p>You pocket ${s} magic dust, ${a} and ${b}.</p>${kr}${weiterKnopf("Home to the pond")}</div>`, teich); }
  const s = (20+Math.floor(Math.random()*13))*m, f = finde(zufall(['faden','quell','harz','beere']), 2*m); st.staub += s; laut('gold');
  fenster(`<div class="blatt"><h2>A Knothole Full of Silver</h2>${bild('truhe3')}<p>Someone collected things here and then forgot why. You find ${s} magic dust and ${f}.</p>${glueck(.1)}${weiterKnopf("Pack it")}</div>`, weiterGehen);
}
function schwesterSieg(s, gluecks){
  const F = st.fall; F.siege++; F.n = 5; F.an = F.da = 0; F.handel = 0; st.kristall += 5; st.lager.schwnest = (st.lager.schwnest||0)+1; st.run = null; besuchPruefen(true); sichern();
  fenster(`<div class="blatt"><h2>The Darkness Falls Away</h2>${bild('schwklein')}<p>Feather by feather, the black smoke leaves her. Spoons clatter to the floor, then rings, then shards. What remains is a small, very tired magpie.</p><p>“It whispered,” she says. “From inside the wood. It said that if I collected enough, she would come back.”</p><p>She doesn’t know where the voice came from. Only that it came <b>from below</b>.</p>${weiterKnopf("Take her home")}</div>`, () => fenster(`<div class="blatt"><h2>Two Magpies</h2>${bild('schwnest')}<p>For a long time the magpie says nothing at all. That has never happened before. Then she moves over a little in her nest.</p><p>“You have my spoon,” she says at last. “You have my button,” says the other.</p><p>As a thank-you you receive <b>five magic crystals</b>, ${s} magic dust and a <b>Sisters’ Nest</b> for your pond. Sometimes the two of them now sit at the stall together.</p>${gluecks}${weiterKnopf("How lovely!")}</div>`, teich));
}
/* Was der Elster gestohlen wurde: fünf Teile, jeder öffnet sich mit dem Ansehen und bleibt dann offen */
const fallOffen = () => st.fall.n < 5 && (st.fall.an || st.ruf >= FALLRUF[st.fall.n]), besessen = f => KATEGORIE[f].k.some(hatDeko);
const FALLTEXT = [
  {b:'elster', t:"“Something has been stolen from me. From <b>me!</b> A silver button. I have had it since … oh, since forever.” She plucks at a feather. “Everything that goes missing around here is dragged off to the <b>badger’s</b> den sooner or later. Have a look the next time you put him to sleep.”", w:"“Have you been to see the badger? He digs beneath old tree stumps. And he collects buttons, I am quite sure of it.”", k:'knopf', d:"She takes the button very carefully in the tip of her beak and says nothing for a while. “There is a black quill stuck in it,” she then mutters. “So the badger only found it.”"},
  {b:'elster', t:"“Someone was at my nest again last night. Small, quick, and it smelled of wet dog.” She moves closer. “Thieves like it creepy. Put up something from the <b>Creepy Things</b> category at your pond and stay awake at night. When a <b>shadow</b> darts through the garden, tap it. Three times, then it will stumble.”", w:() => besessen('unheim') ? "“Has it been yet? No? Then it will come another night. Thieves are patient.”" : "“You need something from <b>Creepy Things</b> at your pond. There are building plans in your workshop.”", k:'schwfeder', d:"“A weasel. And it was forced to do it?” You put the feather on the table. The magpie goes very quiet. “I … don’t know that one,” she says. It is the first time she has ever lied badly."},
  {b:'schwfeder', t:"“Ask the old owl up there if you really must know.” She looks past you as she says it. “<b>Professor Filin</b>. At night, when I am asleep. Then I don’t have to listen.”", w:"“Well? Did he talk? He never stops talking otherwise.”", k:'schwfeder', d:"“So he told you.” She polishes a spoon that has long been clean. “There were two of us. She was better at finding, I was better at selling. And then we fell out over a <b>button</b>. Over a button!”"},
  {b:'elster', t:"“I slept badly. I dreamed that she was calling me. From the mist.” She squeezes your hand with her claw. “Far beyond the old path lies a <b>deeper moor</b>. Someone lives there who pretends to be others. The <b>Mistling</b>. If anyone knows what became of her, it is that creature.”", w:() => st.moor.tief ? "“The Mistling shows itself in the <b>Deep Misty Moor</b> when things are peaceful. Go closer. It is only lonely. And very dangerous.”" : "“You can only reach the deeper moor once the blood-red <b>portal</b> is closed and the moor is at rest.”", k:'knopf2', d:"She lays the two buttons side by side. They go together like a pair of eyes. “In the treetop, you say? Above me?” Her voice trembles. “She was <b>above me</b> all this time?”"},
  {b:'knopf2', t:"“There is a way up. It begins behind the <b>fox’s den</b>, inside the trunk. We built it as children and locked the door with a puzzle.” She gives you back the scratched button. “You will need this. Drive away the Old Fox, in the Hollow Oak or the Dark Oak, and look for the door. And please … don’t hurt her unless you have to.”", w:"“Behind the fox’s den. The door with the magpie. Take potions with you, but keep an eye on them. She was always quick.”"}
];
function fallBlatt(){
  const F = st.fall, T = FALLTEXT[F.n]; if(schlaeft() || !T || !fallOffen()) return laden(); const wahl = x => typeof x === 'function' ? x() : x;
  if(F.da){ F.n++; F.an = F.da = F.nacht = F.tag = 0; sichern(); laut('gold'); return fenster(kopf("What Was Stolen from the Magpie") + `<div class="blatt">${bild(T.k)}<p>${T.d}</p><p><small>${F.n < 5 && st.ruf < FALLRUF[F.n] ? `She will tell you more once your standing reaches ${FALLRUF[F.n]}.` : "There is more to come."}</small></p>${weiterKnopf()}</div>`, laden); }
  const neu = !F.an; if(neu){ F.an = 1; if(F.n === 2) st.filin = Math.max(1, st.filin); sichern(); }
  fenster(kopf("What Was Stolen from the Magpie") + `<div class="blatt">${bild(neu ? T.b : 'elster')}<p>${neu ? T.t : wahl(T.w)}</p><p><small>Part ${F.n+1} of 5. There is no hurry.</small></p>${weiterKnopf(neu ? "I’ll take care of it" : "I’m on it")}</div>`, laden);
}
const fallKnopf = () => fallOffen() && elsterHeute().art !== 'rot' ? `<p><button class="${!st.fall.an || st.fall.da ? 'haupt' : ''}" data-a="fall">What Was Stolen from the Magpie</button></p>` : '';
// Filin erkennt die Feder, will eine Nacht nachdenken und erzählt in der nächsten
const filinFeder = () => st.fall.n === 2 && st.fall.an && !st.fall.da;
function federZeigen(){
  const F = st.fall; if(!nacht() || !filinFeder()) return; laut('eule');
  if(!F.tag){ F.tag = HEUTE()+1; sichern(); return uhu("He takes the feather, holds it up to the moon and puts it down again very quickly. “Hoo. This feather. I haven’t seen one of those in a long time. Give me <b>one night</b> to think.”"); }
  if(HEUTE() < F.tag) return uhu("“One night, I said. Some stories need sorting first.”");
  F.da = 1; sichern(); fenster(`<div class="blatt"><h2>Two Sisters</h2>${bild('schwnest')}<p>“<b>Two magpies</b> once lived in this tree,” says Filin. “Sisters. One found everything, the other sold everything. You could hear them arguing and laughing from dawn to dusk. Usually both.”</p><p>“One day they parted in anger. One of them flew out to find something so beautiful that the other would have to apologise. She flew into the moor.”</p><p>He cleans his spectacles. “Only her shadow came back. It sat up there for a whole night, counting spoons. Ask the magpie. But ask her <b>kindly</b>.”</p>${weiterKnopf()}</div>`, teich);
}
/* Ein Schatten huscht nachts durch den Garten. Dreimal getippt, stolpert er; verpasst, kommt er in einer anderen Nacht wieder */
let husch = null;
const huschBereit = () => st.fall.n === 1 && st.fall.an && !st.fall.da && nacht() && besessen('unheim') && st.fall.nacht !== HEUTE()+1 && !st.run && !husch;
function huschen(){
  st.fall.nacht = HEUTE()+1; sichern(); const R = $('feldrahmen'), B = document.createElement('button'); B.id = 'huscher'; B.dataset.a = 'husch'; B.setAttribute('aria-label',"A darting shadow"); B.innerHTML = bild('wiesel'); $('teich').append(B); husch = {n:0, zug:0}; laut('wusch'); notiz("Something is darting through the garden!");
  const lauf = () => { if(!husch) return; if(bild1 !== 'teich' || dlg.open || bauen || husch.zug++ > 17) return huschWeg(true); const x = 6+Math.random()*(R.clientWidth-76), y = R.offsetTop+20+Math.random()*(R.clientHeight-110); B.classList.toggle('rechts', x > (husch.x ?? x)); husch.x = x; B.style.left = x+'px'; B.style.top = y+'px'; husch.uhr = setTimeout(lauf, 1500); }; lauf();
}
function huschWeg(verpasst){ clearTimeout(husch?.uhr); husch = null; $('huscher')?.remove(); if(verpasst && bild1 === 'teich' && !dlg.open) notiz("The shadow is gone. It is sure to come back another night."); }
function huschTipp(){
  if(!husch) return; if(++husch.n < 3){ laut('wiesel'); clearTimeout(husch.uhr); const B = $('huscher'); B.classList.add('getippt'); setTimeout(() => B.classList.remove('getippt'),200); husch.uhr = setTimeout(() => { if(husch && $('huscher')){ $('huscher').style.left = 6+Math.random()*($('feldrahmen').clientWidth-76)+'px'; husch.uhr = setTimeout(() => huschWeg(true), 4000); } }, 60); return; }
  huschWeg(); st.fall.da = 1; sichern(); laut('plumps'); fenster(`<div class="blatt"><h2>A Weasel!</h2>${bild('wiesel')}<p>The shadow trips over its own feet and rolls to a stop at your boots. It is a small, trembling <b>weasel</b>.</p><p>“Don’t bewitch me! I didn’t want to. <b>She</b> made me do it. She said she would take my eyes otherwise. They are so nice and shiny, you see.”</p><p>Before you can ask who <b>she</b> is, it has vanished into the reeds. Where it lay, there is now a <b>black feather</b>.</p>${weiterKnopf("Pocket it")}</div>`, teich);
}
// Nach ihrer Rückkehr sitzt die Schwester an jedem vierten Tag mit am Stand und hat genau ein besonderes Stück dabei
const SCHWWARE = [{z:'farn', n:2, p:140}, {k:1, p:500}, {z:'perle', n:2, p:180}], schwDa = () => st.fall.siege && HEUTE()%4 === 2 && !imDungeon, schwWare = () => SCHWWARE[Math.floor(HEUTE()/4)%3];
const schwStand = () => { if(!schwDa()) return ''; const W = schwWare(), weg = st.fall.handel === HEUTE()+1; return `<h3>Her Sister Is Visiting</h3><button class="ware" data-a="schwkauf" ${weg || st.staub < W.p ? 'disabled' : ''}>${bild('schwklein')}<span>${W.k ? kristalle(W.k) : menge(W.z, W.n)}<small>${weg ? "“That is all I have today. I only collect what nobody misses now.”" : "“I found this. Really found it, I mean.”"}</small></span><b>${W.p}</b></button>`; };
function schwkauf(){ const W = schwWare(); if(!schwDa() || schlaeft() || st.fall.handel === HEUTE()+1 || st.staub < W.p) return; st.staub -= W.p; st.fall.handel = HEUTE()+1; if(W.k) st.kristall += W.k; else finde(W.z, W.n); sichern(); laut('gold'); laden("“Look at her sell! She gets that from me.”"); }
// Unter der Finsteren Rieseneiche: freiwillig, höchstens einmal je Ausflug
function spaltBlatt(){
  fenster(`<div class="blatt"><h2>The Ground Tears Open</h2>${bild('spalt')}<p>It was peaceful just a moment ago. Now a crack gapes in front of you, and violet haze rises from it. Deep below, something <b>very big</b> is moving.</p><p>${st.finster > 1 ? "You know who is waiting there." : "You don’t have to go down there."} If your team defeats it, the trip is over.</p><div class="reihe"><button class="w" data-a="zu">Walk past</button><button class="haupt w" data-a="hinab">Climb down</button></div></div>`, karte);
}
function hinab(){ if(!st.run?.finster) return; danach = null; dlg.close(); kaempfe(['wolf']); }
function wolfSieg(s, gluecks){
  const erster = st.finster < 2; st.finster = 2; st.kristall++; const f = finde('faden',6), extra = erster ? 'wolfsstein' : null, farn = erster ? '' : finde('farn',1); if(extra) st.lager[extra] = (st.lager[extra]||0)+1;
  const id = seltener(), t = fange(id); sichern();
  fenster(`<div class="blatt"><h2>The Shadow Wolf Dissolves</h2>${bild('wolf')}<p>His fur turns to smoke. For a moment there is only a tired, grey wolf. He nods to you and trots off into the darkness.</p><p>Left behind are a <b>magic crystal</b>, ${s} magic dust and ${f}${farn ? `, plus ${farn}` : ''}.</p>${extra ? "<p>On the ground lies a <b>stone with his face</b>. You will find it under “Decorate”.</p>" : ''}${gluecks}<p>And behind him sits someone who hasn’t dared to move all this time …</p><button class="haupt" data-a="zu">Who is there?</button></div>`, () => begegnung(id, t, karte));
}
/* Nach drei Siegen über den Graureiher */
function spuere(){
  laut('macht'); fenster(`<div class="blatt"><h2>Something Has Awoken</h2>${bild('finsterbaum')}<p>The ground trembles, and all the frogs fall silent. <b>Violet light</b> pours from the Hollow Oak.</p><p>“That wasn’t there before,” the witch whispers. “Something dark has nested down there. Now that the heron is gone, nobody is holding it back.”</p><p>Before you set off, you can now choose: the familiar Great Oak or the <b>dark</b> one.</p><button class="haupt" data-a="zu">I’m ready</button></div>`, () => { st.finster = Math.max(1, st.finster); sichern(); teich(); });
}
function eichenwahl(){
  fenster(kopf("Which Great Oak?") + `<div class="liste"><button class="ware" data-a="eiche" data-id="0">${bild('k_boss')}<span>Hollow Oak<small>Just as you know it. Good for training frogs and gathering herbs.</small></span></button>
  <button class="ware dunkelwahl" data-a="eiche" data-id="1">${bild('finsterbaum')}<span>Dark Oak<small>Ten stages and much stronger enemies. In return, double loot and rare frogs more often.</small></span></button></div>`, teich);
}
function eiche(f){ const fin = f === '1' && st.finster ? 1 : 0; if(st.run || st.tut < FERTIG) return; teamwahl("Set off", () => { st.run = {ort:'eiche', karte:fin ? karteFinster() : karteNeu(), e:-1, weg:[], hp:{}, ladung:0, pack:gepackt(), ...(fin && {finster:1})}; sichern(); danach = null; dlg.close(); karte(); }); }
function punkt(i){
  const r = st.run, e = r.e+1, typ = r.karte[e][i]; r.ziel = i; if(klettert(r)) r.klett = 2;
  if(inMoor()) return moorPunkt(typ, e);
  if(inKrone()) return kronePunkt(typ, e);
  if(inFluss()) return flussPunkt(typ, e);
  if(typ === 'kampf' || typ === 'boss') return kaempfe(typ === 'boss' ? imBau() ? ['dachs'] : r.finster ? ['wutjung','wutfuchs','wutjung'] : ['jung','fuchs','jung'] : imBau() ? gruppeBau(e) : r.finster ? gruppeFinster(e) : gruppe(e));
  if(typ === 'rast'){ st.team.forEach(id => r.hp[id] = Math.min(hpMax(id), hpVon(id)+rastHeilt())); return fenster(`<div class="blatt"><h2>A Cosy Nook</h2>${bild('k_rast')}<p>Someone has piled up blankets here, and the tea is still warm. Your team takes a rest, every frog heals ${rastHeilt()} life.</p><button class="haupt" data-a="zu">Continue</button></div>`, weiterGehen); }
  if(typ === 'truhe' && imBau()){ const s = 20+Math.floor(Math.random()*16); st.staub += s; st.bretter += 2; return fenster(`<div class="blatt"><h2>A Hiding Place</h2>${bild('k_truhe')}<p>Among stolen socks lie ${s} magic dust and 2 planks.</p>${glueck(.1)}<button class="haupt" data-a="zu">Pack it</button></div>`, weiterGehen); }
  if(typ === 'wiese') return wieseAuf();
  if(typ === 'haendler'){ imDungeon = true; return laden(); }
  if(typ === 'frosch'){ const id = eichenfrosch(); return begegnung(id, fange(id), weiterGehen); }
  const s = (15+Math.floor(Math.random()*11))*beuteMal(), mm = 2*beuteMal(), m = zufall(['w','f','f',...['s','r','m'].filter(offenW)]), dazu = r.finster ? finde(zufall(['quell','faden','harz','salz','beere']), 2) : ''; st.staub += s; st.lager[m] = (st.lager[m]||0)+mm;
  fenster(`<div class="blatt"><h2>An Old Chest</h2>${bild('k_truhe')}<p>Inside are ${s} magic dust and ${mm} × ${WARE[m].n} for your pond${dazu ? `, plus ${dazu}` : ''}.</p>${glueck(.1)}<button class="haupt" data-a="zu">Pack it</button></div>`, weiterGehen);
}
/* ---------- Nebelmoor ---------- */
const LATERNEN = ['laterne','kuerbis'], moorName = () => st.run.portal ? "Beyond the Portal" : inTiefmoor() ? "Deep Misty Moor" : stuetz()?.n || "Misty Moor";
// wohin: leer für den Weg zum Graureiher, 0 bis 2 für die Stützpunkte, 'portal'
function moorLos(hp={}, ladung=0, pack=gepackt(), wohin=''){ st.run = {ort:'moor', ...(wohin === 'portal' ? {portal:1} : wohin === 'tief' ? {tiefm:1} : wohin !== '' ? {stuetz:+wohin} : st.figur.muhme > 0 && {irre:1}), karte:wohin === 'portal' ? kartePortal() : wohin === 'tief' ? karteTiefmoor(nacht()) : wohin !== '' ? karteBau() : karteMoor(nacht()), e:-1, weg:[], hp, ladung, pack, licht:LATERNEN.some(k => st.lager[k] > 0), klar:false}; if(st.run.irre) st.figur.muhme--; sichern(); danach = null; dlg.close(); karte(); }
const weiterKnopf = (t="Continue") => `<button class="haupt" data-a="zu">${t}</button>`;
function moorPunkt(typ, e){
  const r = st.run, dunkel = nacht();
  if(typ === 'boss' && (r.portal || stuetz())) return kaempfe(r.portal ? ['tausend'] : stuetz().wer);
  if(r.tiefm && typ === 'boss') return kaempfe(['fmaus','storch','fmaus']);
  if(r.tiefm && typ === 'kampf') return kaempfe(gruppeTiefmoor(e));
  if(r.tiefm && typ === 'frosch'){ const w = Math.random(), id = w < .62 ? zufall(MOORART) : w < .8 ? 'glimm' : seltener(), t = fange(id); quak(id); return begegnung(id, t, weiterGehen); }
  if(typ === 'kampf' && r.portal) return kaempfe(zufall([['moorschatten','moorschatten'],['schatten','moorschatten','schatten']]));
  if(typ === 'boss') return kaempfe(dunkel ? ['irrlicht','reiher','irrlicht'] : ['egel','reiher','egel']);
  if(typ === 'kampf') return kaempfe(gruppeMoor(stuetz() ? 3 : e, dunkel));
  if(typ === 'muhmen') return muhmen();
  if(typ === 'rast'){ st.team.forEach(id => r.hp[id] = Math.min(hpMax(id), hpVon(id)+rastHeilt())); return fenster(`<div class="blatt"><h2>${r.portal ? "A Little Piece of Home" : "A Dry Spot"}</h2>${bild('k_rast')}<p>${r.portal ? "In the middle of all the red lies a patch of moss. It smells of your pond." : "The moss under a birch is warm and soft."} Your team takes a rest, every frog heals ${rastHeilt()} life.</p>${weiterKnopf()}</div>`, weiterGehen); }
  if(typ === 'frosch'){ const id = dunkel && Math.random() < .25*glueckFrosch() ? 'glimm' : zufall(['moor','moor','gelb','erd','teich','klein']), t = fange(id); quak(id); return begegnung(id, t, weiterGehen); }
  if(typ === 'irrlicht') return dunkel ? fenster(`<div class="blatt"><h2>A Will-o’-the-Wisp</h2>${bild('irrlicht')}<p>It dances above the black water and lures you off the walkway. Does it mean well?</p><div class="reihe"><button class="w" data-a="zu">Better not</button><button class="haupt w" data-a="irrfolge">Follow</button></div></div>`, weiterGehen)
    : fenster(`<div class="blatt"><h2>Nothing But Haze</h2>${bild('k_irrlicht')}<p>There was a light here just now. It has faded in the dawn.</p>${weiterKnopf()}</div>`, weiterGehen);
  const s = Math.round((25+Math.floor(Math.random()*21))*beuteMal()*irrMal()), k = zufall(['quell','faden','tau']); st.staub += s; let fund = finde(k, Math.ceil(zwischen(1,2)*beuteMal()*irrMal())); if(Math.random() < .35){ st.lager.m = (st.lager.m||0)+1; fund += " and 1 × Moor"; }
  laut('gold'); fenster(`<div class="blatt"><h2>A Sunken Chest</h2>${bild('k_truhe')}<p>You pull it out of the mud. Inside are ${s} magic dust, ${fund}.</p>${glueck(.1)}${weiterKnopf("Pack it")}</div>`, weiterGehen);
}
function irrfolge(){
  const r = st.run, e = r.e+1, was = irrlichtFolge(); laut('irrlicht');
  if(was === 'falle') return fenster(`<div class="blatt"><h2>Tricked!</h2>${bild('irrlicht')}<p>The light giggles and goes out. The water gurgles all around you, and you are not alone.</p>${weiterKnopf("Defend yourself")}</div>`, () => kaempfe(r.tiefm ? gruppeTiefmoor(e) : gruppeMoor(e, true)));
  if(was === 'weg'){ r.klar = true; return fenster(`<div class="blatt"><h2>A Good Guide</h2>${bild('irrlicht')}<p>It floats up a hill and shines brightly. For this trip you can <b>see through all the mist</b>.</p>${weiterKnopf("Thank you!")}</div>`, weiterGehen); }
  if(Math.random() < .2*glueckFrosch()){ const t = fange('glimm'); quak('glimm'); return begegnung('glimm', `The light settles on a stone. It wasn’t a will-o’-the-wisp at all, but a frog! ${t}`, weiterGehen); }
  const s = Math.round((30+Math.floor(Math.random()*21))*irrMal()); st.staub += s; laut('gold');
  fenster(`<div class="blatt"><h2>Something Glitters</h2>${bild('staub')}<p>Under the light lies a forgotten bag: ${s} magic dust and ${finde('quell',1)}.</p>${weiterKnopf("Pack it")}</div>`, weiterGehen);
}
/* Die Muhmen: drei gute Angebote. Was sie wirklich davon haben, verraten sie nicht. */
const MUHME = ["Aunty Rush","Aunty Mould","Aunty Murmur"];
const GRUSS = ["“Look, it’s our sister’s child! Come closer, we don’t bite. Mostly.”","“There it is again, our sister’s hard-working child.”","“We have been waiting for you. We like waiting.”","“You have given us so much. So much will grow from it.”","“Dear, dear sister’s child. We are almost done.”"];
const HINWEIS = ["Three empty little baskets stand outside the hut. Someone has lined them carefully with moss.","In the mud you see webbed footprints. They are as long as your arm.","A little moor frog stares at the hut. Then it leaps away, as far as it can.","Pictures of frogs hang on the wall, with numbers on them. You recognise one of the pictures.","Something is asleep behind the hut. Its snoring makes the water tremble.","A glowing bud floats in the Aunties’ cauldron. It looks like the one on your Pond Frog."];
const RAETSEL = [["“What has four legs in the morning, four at noon and six in the evening? Oh, you don’t know that one yet.”","“The moon is an egg. Don’t ask what hatches.”"],["“Small is only what isn’t big yet.”","“One drop and one more drop, and soon it is a pond.”"],["“Three drops you gave us. Do you sleep well, sister’s child?”","“The source doesn’t sing. It screams. You get used to it.”"],["“Two became one, and the one is hungry.”","“Why keep small what could be gigantic?”"],["“It knows your name. We taught it.”","“Don’t look up. Don’t look up. Don’t look …”"]];
const DANKE = {tausch:"Rush counts the ingredients again and nods contentedly.", moor:"Rush holds the threads up to the light. “Almost still alive,” she mutters.", rezept:"Mould strokes your frogs’ backs. Her fingers glow a little afterwards.", traenke:"Mould drips the altar water into a glass. Something is already moving in it.", blick:"Murmur drinks the drop and rolls her eyes. The mist grows as thin as glass.", kraft:"Murmur breathes in deeply. For a moment she croaks with your frog’s voice."};
const haeufigste = () => Object.keys(ZUTAT).sort((a,b) => st.ing[b]-st.ing[a])[0], neueRezepte = () => REZEPT.filter(k => !kennt(k) && (!TRANK[k].tief || st.hoehle.da)), STARK = ['gross','baer','rinde','queck'];
const geht = {tausch:() => st.ing[haeufigste()] >= 4, moor:() => st.ing.faden >= 2, rezept:() => neueRezepte().length > 0, traenke:() => true, blick:() => !st.run.klar, kraft:() => true};
function muhmen(text){
  const r = st.run, w = wahn(), M = st.moor, stroh = M.phase > 1, wer = i => stroh ? `${MUHME[i].slice(6)}’s scarecrow` : MUHME[i];
  if(M.phase === 1){ laut('knarz'); return fenster(kopf("The Crooked Hut") + `<img class="stube" src="${leereHuette()}" alt="The hut is empty, its windows glow red"><p>The door is open, and the cauldron is still bubbling. But nobody is there.</p><p>Singing comes from three directions. It is getting louder.</p>${weiterKnopf("Go on")}`, weiterGehen); }
  if(!r.muhmen){ r.muhmen = [Math.random() < .6 ? 'tausch' : 'moor', neueRezepte().length && Math.random() < .6 ? 'rezept' : 'traenke', Math.random() < .3 ? 'kraft' : 'blick']; r.hinweis = M.besuche % HINWEIS.length; r.raetsel = Math.floor(Math.random()*2); r.wach = Math.random() < .4 ? Math.floor(Math.random()*3) : 3; M.besuche++; sichern(); laut(stroh ? 'knarz' : 'muhmen'); }
  fenster(kopf("The Crooked Hut") + `<img class="stube" src="${stroh ? scheuchenBild(r.wach ?? 3) : muhmenBild(w)}" alt="${stroh ? "Three scarecrows in the Aunties’ clothes" : "Three old sisters in front of their hut"}"><p role="status">${text || (stroh ? "Outside the hut stand three scarecrows in the Aunties’ clothes. In front of each is a basket with a note on it. The prices are the old ones." : M.besuche === 1 ? "“A visitor! And what pretty frogs she has brought!” Three ancient sisters are sitting outside a crooked hut. “We are the Aunties, sister’s child. We have everything. Almost for free.”" : GRUSS[w])}</p>${blut() ? "<p class=\"warnung\"><b>Blood moon:</b> every deal counts double tonight. The moor is listening more closely than usual.</p>" : ''}
  <div class="liste">${r.muhmen.map((k,i) => k ? `<div class="aufgabe handel"><span><b>${wer(i)}</b><small>${stroh ? "In the basket:" : "Gives you"} ${HANDEL[k].nimm}.<br>${stroh ? "On the note:" : "Wants in return"} ${k === 'tausch' ? `4 ${ZUTAT[haeufigste()].n}` : HANDEL[k].gib}.</small></span><button data-a="handeln" data-id="${k}" ${geht[k]() ? '' : 'disabled'}>Agreed</button></div>` : `<div class="aufgabe"><span><b>${wer(i)}</b><small>${stroh ? "The basket is empty." : "“That was a good deal.”"}</small></span></div>`).join('')}</div>
  ${stroh ? `<p>${(r.wach ?? 3) < 3 ? "<b>Just a moment ago, one of them was looking somewhere else.</b>" : "They are only scarecrows. The wind is moving them. There is no wind."}</p>` : `<p>Murmur sways her head: <i>${RAETSEL[w][r.raetsel]}</i></p>`}<p>${stroh ? '' : w > 2 ? "The little baskets outside the hut are no longer empty. Something inside them is breathing." : HINWEIS[r.hinweis]}</p>${weiterKnopf("Go on")}`, weiterGehen);
}
function handeln(k){
  const r = st.run, i = r.muhmen?.indexOf(k); if(!(i >= 0) || !geht[k]()) return; let dazu = '';
  if(k === 'tausch'){ st.ing[haeufigste()] -= 4; const z = Math.random() < .08 ? 'farn' : zufall(['quell','faden']); dazu = ` You receive ${finde(z, z === 'farn' ? 1 : 2)}.`; }
  if(k === 'moor'){ st.ing.faden -= 2; st.lager.m = (st.lager.m||0)+3; dazu = " You receive 3 × Moor."; }
  if(k === 'rezept'){ const z = zufall(neueRezepte()); st.rezepte.push(z); dazu = ` New in your recipe book: <b>${TRANK[z].n}</b>.`; }
  if(k === 'traenke'){ const a = zufall(STARK), b = zufall(STARK.filter(x => x !== a)); gibTrank(a,1); gibTrank(b,1); const P = r.pack ??= gepackt(); P[a] = (P[a]||0)+1; P[b] = (P[b]||0)+1; dazu = ` You receive ${TRANK[a].n} and ${TRANK[b].n}.`; }
  if(k === 'blick') r.klar = true;
  if(k === 'kraft'){ st.kristall++; dazu = " You receive a <b>magic crystal</b>."; }
  if(k === 'rezept' || k === 'kraft') st.team.forEach(id => r.hp[id] = Math.max(1, hpVon(id)-10));
  const vor = wahn(), M = st.moor; M.macht += HANDEL[k].macht*glueckBlut(); M.log.push([k, HEUTE()]); r.muhmen[i] = null; sichern(); laut(M.phase > 1 ? 'knarz' : 'muhmen'); if(HANDEL[k].macht) setTimeout(() => laut('macht'),350);
  muhmen((M.phase > 1 ? "You put the price in the basket. When you look again, it is gone." : DANKE[k])+dazu+(wahn() > vor ? " <b>For a heartbeat, everything in the moor goes quiet.</b>" : ''));
}
// Drei Stützpunkte: Jede besiegte Muhme bleibt besiegt. Nach der dritten reißt das Portal auf
function muhmenSieg(s, gluecks){
  const M = st.moor, i = st.run.stuetz; M.tot |= 1<<i; M.letzte = i; st.kristall++; const z = finde(['faden','quell','tau'][i],3), n = muhmenTot(); if(n > 2) M.phase = 2; st.run = null; besuchPruefen(true); sichern();
  fenster(`<div class="blatt"><h2>${MUHME[i]} ${n > 2 ? "sinks to the ground" : "crumbles into straw"}</h2>${bild(STUETZ[i].boss)}<p>${n > 2 ? "The last pillar of light flickers. Their song breaks off in the middle of a word. Almost." : `${["“Too late, sister’s child,” she whispers.","“But it is boiling already,” she giggles.","“We will go on singing even without me,” she breathes."][i]} Her pillar of light goes out.`}</p><p>Left behind are a <b>magic crystal</b>, ${s} magic dust and ${z}.</p>${gluecks}${n > 2 ? '' : `<p>${n > 1 ? "One voice is still singing." : "Two voices are still singing."}</p>`}${weiterKnopf(n > 2 ? "It is over …" : "Continue")}</div>`, teich);
}
function blickSieg(s, gluecks){
  const M = st.moor, erster = !M.blicke; M.blicke++; M.phase = 3; M.macht = 0; st.staub += 80; const voll = stern('blick') > 5, extra = erster ? '' : `, plus ${finde('farn',1)}`; if(voll) st.kristall += 2; if(!st.schrank.includes('geweih')) st.schrank.push('geweih');
  const t = voll ? '' : fange('blick'); st.run = null; besuchPruefen(true); sichern();
  fenster(`<div class="blatt"><h2>All the Eyes Are Closing</h2>${bild('tausend0')}<p>One after another. Then the Thousand-Gaze collapses, as if it had never been more than branches and mist.</p><p>Left behind are ${s+80} magic dust${extra}${voll ? " and <b>two magic crystals</b>" : ''}.</p>${erster ? "<p>You pick up its <b>antlers</b>. They now hang in your wardrobe.</p>" : ''}${gluecks}${weiterKnopf(voll ? "Home, quickly" : "Something is moving there")}</div>`, voll ? teich : () => begegnung('blick', `${erster ? "A little frog is sitting beneath the branches. It wears a skull that is far too big for it and looks at you. With everything it has. " : ''}${t}`, teich));
}
function moorwahl(){
  const M = st.moor;
  if(!tobt()) return fenster(kopf("Where to in the Misty Moor?") + `<div class="liste" style="clear:both"><button class="ware" data-a="moorziel" data-id="">${bild('k_reiher')}<span>The old path<small>To the crooked hut and the Grey Heron.</small></span></button><button class="ware dunkelwahl" data-a="moorziel" data-id="tief">${bild('k_storch')}<span>Deep Misty Moor<small>Nine stages, thick mist and much stronger enemies. In return, double loot and frogs you won’t find anywhere else.</small></span></button></div>`, teich);
  fenster(kopf("Where to in the Misty Moor?") + `<p>${M.phase === 1 ? "Three pillars of light stand over the moor. An Aunty is singing at each one." : "A blood-red light pulses above the birches. As long as the portal is open, the moor won’t come to rest."}</p><div class="liste">
  ${M.phase === 1 ? STUETZ.map((S,i) => { const tot = M.tot >> i & 1; return `<button class="ware dunkelwahl" data-a="moorziel" data-id="${i}" ${tot ? 'disabled' : ''}>${bild(S.boss)}<span>${S.n}<small>${tot ? "Nobody sings here any more." : `${MUHME[i]} is waiting there.`}</small></span></button>`; }).join('') : `<button class="ware dunkelwahl" data-a="moorziel" data-id="portal">${bild('k_portal')}<span>Through the portal<small>The strongest enemy you know. Take potions with you.</small></span></button>`}
  <button class="ware" data-a="moorziel" data-id="">${bild('k_reiher')}<span>The old path<small>To the crooked hut and the Grey Heron.</small></span></button></div>`, teich);
}
/* Szenen am Teich, eine nach der anderen. Was schon gesehen ist, steht im Spielstand, damit beim Schließen der App nichts verloren geht. */
function szenen(){
  const M = st.moor;
  // Der Besuch der Muhmen kommt vor dem Ritual und auch dann, wenn noch ein Ausflug offen ist
  if(!st.spindel && st.zaehl.zucht > 1 && M.phase !== 1){
    const stroh = M.phase > 1; laut('muhmen'); fenster(`<h2 class="mitte">${stroh ? "Something is lying on the jetty" : "Mist Over the Pond"}</h2>${stroh ? `<div class="blatt">${bild('spindel')}</div><p>A spindle made of mist, and a little straw beside it. But nobody was here, surely?</p>` : `<img class="stube" src="${comicUri('besuch')}" alt="Three old sisters are standing in the mist on the bank"><p>“We have been watching …” “… how long you wait.” “The moor knows a <b>shorter way</b>, sister’s child.”</p><p>When the mist lifts, the Aunties are gone. A <b>mist spindle</b> lies on the jetty.</p>`}<p>With it, spawn hatches at once, for 2 shadow threads and 1 spring water. You will find it with the spawn.</p><button class="haupt" data-a="zu">Pocket it</button>`, () => { st.spindel = 1; sichern(); teich(); }); return true;
  }
  if(st.run) return false;
  if(st.fluss.akt === 4){ entscheidungsFilm(); return true; }
  if(M.phase === 2 && !M.film){ zeigFilm(portalFilm(M.letzte), () => { M.film = 1; sichern(); teich(); notiz("A blood-red portal stands open in the Misty Moor."); }); return true; }
  if(M.blicke && M.film < 2){ zeigFilm(sonnenFilm(), () => { M.film = 2; sichern(); teich(); notiz("The Misty Moor has come to rest. For now."); }); return true; }
  if(M.blicke && M.phase === 3 && !M.tief){ laut('klapper'); fenster(`<div class="blatt"><h2>Behind the Mist</h2>${bild('k_storch')}<p>Since the portal closed, the mist has drawn back a little. Beyond the old path lies a second one. It leads <b>downwards</b>.</p><p>Something is clattering down there. The frogs huddle closer together. “A stork,” says the witch. “Not a nice one.”</p><p>The way into the <b>Deep Misty Moor</b> is open to you as long as the moor is calm.</p>${weiterKnopf("Let’s take a look")}</div>`, () => { M.tief = 1; sichern(); teich(); }); return true; }
  if(!M.phase && M.macht >= WAHN[3]){
    laut('macht'); fenster(`<h2 class="mitte">Three Voices</h2><img class="stube" src="${comicUri('ritual')}" alt="Three pillars of light stand over the dark moor"><p>In the night all the frogs wake up at the same time. <b>Three pillars of light</b> stand over the moor, and singing comes from there.</p><p>“The Aunties,” the witch says quietly. “All those little deals. They have been collecting.”</p><p>They are singing in three places at once. When they finish, nobody wants to know what comes next. The way begins in the <b>Misty Moor</b>.</p><button class="haupt" data-a="zu">We have to stop them</button>`, () => { M.phase = 1; sichern(); teich(); }); return true;
  }
  if(M.phase === 3 && M.macht >= WAHN[3]){
    laut('macht'); fenster(`<div class="blatt"><h2>It Is Open Again</h2>${bild('k_portal')}<p>A red glow lies on the water. Somebody has put too much into the scarecrows’ baskets.</p><p>The <b>portal in the Misty Moor</b> is open again, and eyes are opening behind it.</p><button class="haupt" data-a="zu">Not again</button></div>`, () => { M.phase = 4; sichern(); teich(); }); return true;
  }
  if(blut() && !st.blut){ fenster(`<div class="blatt"><h2>Blood Moon</h2>${bild('blutmond')}<p>The moon hangs red over the hills. The frogs are very quiet, and the witch is counting on her fingers. “Thirteen,” she says. “Every thirteenth night.”</p><p><b>Rare frogs</b> appear twice as often, and <b>plants</b> grow much faster. If you cross two herbs in the raised bed, they will turn red today.</p><p>But beware of the <b>Aunties</b>: every deal in the moor counts double tonight.</p><button class="haupt" data-a="zu">A strange night</button></div>`, () => { st.blut = 1; sichern(); teich(); }); return true; }
  const h = H();
  if(h.samen === 2 && HEUTE() > h.saat){ laut('licht'); fenster(`<div class="blatt"><h2>Overnight</h2>${bild('baum1')}<p>A <b>witch’s tree</b> stands on the bank. Yesterday it was only a seedling.</p><p>Its buds are tightly closed. When the witch holds a magic crystal near them, they tremble a little.</p><button class="haupt" data-a="zu">Look at the tree</button></div>`, () => { h.samen = 3; sichern(); teich(); TAT.baum(); }); return true; }
  if(!st.filin && (funde() || Object.keys(FOSSIL).some(zahlK))){ laut('eule'); fenster(`<div class="blatt"><h2>Someone Lives Above the Magpie</h2>${bild('uhu')}<p>The magpie tugs at your sleeve. “You collect old things from the ground, don’t you? Right at the top of my tree lives someone who is crazy about them.”</p><p>“He talks a lot. But he pays well.”</p><p>An eagle owl with round spectacles leans down. “Hoo! Filin, <b>Professor Filin</b>. I am opening a museum! Or have I opened it already?”</p><p>He sleeps during the day. <b>At night</b> you will find him where the magpie usually sits.</p><button class="haupt" data-a="zu">Pleased to meet you!</button></div>`, () => { st.filin = 1; sichern(); teich(); }); return true; }
  if(h.gelesen >= SEITEN && !h.film){ zeigFilm(wahrFilm, () => { h.film = 1; sichern(); teich(); notiz("All the frogs are croaking at once. It sounds like home."); }); return true; }
  if(M.siege > 2 && !st.finster){ spuere(); return true; }
  if(!st.fluss.akt && st.fluss.strich > 1 && st.fluss.sicht >= SICHTUNGEN && nacht()){ zeigFilm(verwandlung(), () => { st.fluss.akt = 1; st.fluss.strich = 3; sichern(); teich(); if(!dlg.open) hausWache(); }); return true; }
  return false;
}
function moorSieg(s, gluecks){
  const M = st.moor, erster = !M.buch, dunkel = nacht(); M.siege++; M.buch = 1; const mm = 2*irrMal(); st.lager.m = (st.lager.m||0)+mm; const z = finde('quell',mm)+', '+finde('faden',mm), kr = glueck(.25), glimm = dunkel && Math.random() < .3*glueckFrosch() ? fange('glimm') : ''; st.run = null; besuchPruefen(true); sichern();
  const nest = `<div class="blatt"><h2>The Grey Heron Moves On</h2>${bild('reiher')}<p>He shakes his feathers and vanishes into the mist. In his nest are ${s} magic dust, ${mm} × Moor, ${z}.</p>${erster ? "<p>And something else is lying there: a webbed scale as big as your hat. <b>What was he eating here?</b></p>" : ''}${kr}${gluecks}${weiterKnopf()}</div>`;
  const ende = () => glimm ? begegnung('glimm', `A cool light follows you all the way home. ${glimm}`, teich) : teich();
  fenster(nest, !erster ? ende : () => fenster(`<div class="blatt"><h2>The Breeding Book</h2>${bild('zuchtbuch')}<p>On the way back the Aunties wave to you. “At last he won’t eat up our supplies any more!” Mould presses an old book into your hand. “Two such pretty frogs … have you ever thought about what could become of <b>both</b> of them?”</p><p>The last chapter has been torn out. “Oh, that was only nonsense,” she says, a little too quickly.</p>${weiterKnopf("Pocket it")}</div>`,
    () => fenster(`<div class="blatt"><h2>A Trail</h2>${bild('kristall')}<p>Just before the edge of the forest you stumble over an old stone. Carved into it is a source with light streaming out.</p><p>Three figures stand around it. One is wearing a straw hat.</p>${weiterKnopf("How odd …")}</div>`, ende)));
}
function zuchtbuch(){ fenster(kopf("The Breeding Book") + `<div class="blatt">${bild('zuchtbuch')}<p>The witch reads it every evening. She has crossed out many pages and written in the margin: <i>“Not like this!”</i></p><p>Below, in her own handwriting, are new rules: <i>The parents stay healthy. Nobody is forced. Breaks are compulsory.</i></p><p>At the very back is a note in someone else’s handwriting: <i>“Some say there are frogs that no pond has ever brought forth. In forty years I have not seen one. They must be very, very rare.”</i></p>${st.altar < 2 ? "<p>With a level 2 altar she can try it herself.</p>" : "<p><button class=\"haupt\" data-a=\"zucht\">To breeding</button></p>"}</div><button data-a="haus">Back to the parlour</button>`, teich); }
function heim(){ const wild = inWild(); st.run = null; wildSchau = null; besuchPruefen(!wild); sichern(); teich(); }

/* ---------- Kampf ---------- */
let K, dran, ziel, sperre = false, lauf = 0;
const gegnerBild = x => x.id === 'nebling' && !x.mager ? x.form ? x.form+(x.formS > 1 ? x.formS : '') : 'dunst' : x.id === 'tausend' ? 'tausend'+blickStufe(x) : x.unten && ['maulwurf','kwurm'].includes(x.id) ? x.id+'_tief' : x.id === 'kwurm' && x.kruste === 0 ? 'kwurm_bloss' : x.id === 'assel' && x.rund >= K.runde ? 'assel_rund' : x.id === 'stalker' ? 'er_'+(x.ort || 'wand') : x.id === 'hecht' && x.unten ? 'hecht_tief' : x.id;
const einheit = x => `<button class="einheit ${x.boss?'boss':''} ${x.hp?'':x.frosch?'ko':'tot'} ${dran===x?'dran':''} ${!x.frosch && ziel===x && x.hp ? 'ziel':''} ${x.form && !x.mager ? 'nform':''} ${x.halt > 0 ? 'halt':''}" id="e${x.i}" data-wer="${x.id}" ${x.ort ? `data-ort="${x.ort}"` : ''} ${x.frosch?'disabled':`data-a="ziel" data-id="${x.i}"`}>${x.gast ? bild('er_fels') : x.frosch ? froschBild(x.id) : x.bann ? `<img src="${bannUri(x.wer, x.stern)}" alt="">` : bild(gegnerBild(x))}${['wolf','tausend','schwest'].includes(x.id) && x.hp ? `<span class="schwaden" aria-hidden="true">${'<i></i>'.repeat(8)}</span>` : ''}${x.boss ? "<svg class=\"schild\" viewBox=\"0 0 24 26\" role=\"img\" aria-label=\"Immune to sleep and confusion\"><path d=\"M12 2Q17 5 22 5Q22 18 12 24Q2 18 2 5Q7 5 12 2Z\" fill=\"#a9e4ee\" stroke=\"#2c2140\" stroke-width=\"2.4\"/></svg>" : ''}${leben(x.hp,x.max)}${x.n}<br>${x.hp} / ${x.max}${x.hp ? zustand(x) : ''}</button>`;
/* Zustände im Kampf. s: Symbol, gut: hilft dem Träger, team: gilt für alle Frösche, da: wirkt gerade, z: Stärke oder Zahl, r: Runden oder Züge, die es noch hält */
const WIRKUNG = [
  {n:"close to the tadpole", s:'tropfen', gut:1, t:"This is how far away it still is. At 0 it snaps. Every hit of 8 damage or more drives it back. Healing or protecting your whole team works on the tadpole too.", da:x => x.fern !== undefined && K.quappe?.herz > 0, z:x => String(x.fern)},
  {n:"in the beak", s:'kette', gut:0, t:"The Stork is holding on. No turns, but nothing can hit it either.", da:x => x.halt > 0, r:x => x.halt},
  {n:"dazzled", s:'auge', gut:0, t:"The next attack may easily miss.", da:x => x.blend > 0 || x.blind},
  {n:"vulnerable", s:'ab', gut:0, t:"The Mistling has lost its shape and takes more damage.", da:x => x.dunst},
  {n:"linked", s:'kette', gut:0, t:"Part of the damage also hits the other linked enemy.", da:x => x.band >= K.runde && !x.frosch, r:x => x.band-K.runde+1},
  {n:"in the mud", s:'erde', gut:0, t:"Always goes last in the round.", da:x => x.schlamm >= K.runde, r:x => x.schlamm-K.runde+1},
  {n:"sinking", s:'erde', gut:0, t:"Takes damage before each turn, more every time.", da:x => x.sink > 0, r:x => x.sink},
  {n:"distracting", s:'auge', gut:1, t:"The Field Mouse takes the next hit for the Stork.", da:x => K.ablenk === x},
  {n:"covered in stings", s:'tropfen', gut:0, t:"Each wasp sting makes the next one worse.", da:x => x.stich > 0, z:x => x.stich},
  {n:"Rain Barrel", s:'tropfen', gut:1, t:"It collects the damage your team takes and spills over the strongest enemy on its next turn.", da:x => x.id === 'regen' && K.fass, z:x => K.fass && Math.ceil(K.fass.n*K.fass.teil)},
  {n:"thunder brewing", s:'blitz', gut:0, t:"Lightning will strike here soon. Every hit by your frogs makes it stronger.", da:x => K.donner?.auf === x, z:x => K.donner?.n, r:x => K.donner && K.donner.r-K.runde},
  {n:"knows a herb", s:'blatt', gut:1, t:"The next potion is stronger and does not cost a turn.", da:x => x.id === 'moosf' && K.kunde},
  {n:"in the stench", s:'wolke', gut:0, t:"Your team deals 2 less damage.", team:1, da:x => x.frosch && K.gestank >= K.runde, r:x => K.gestank-K.runde+1},
  {n:"motionless", s:'schild', gut:1, t:"Hits deal only half damage.", da:x => x.starr},
  {n:"unprotected", s:'ab', gut:0, t:"The crystal crust has shattered. Every hit now lands in full.", da:x => !x.frosch && x.id === 'kwurm' && !x.unten && x.kruste === 0},
  {n:"Crust", s:'schild', gut:1, t:"It stops two thirds of the damage. It shatters after this many hits.", da:x => !x.frosch && x.id === 'kwurm' && !x.unten && x.kruste !== 0, z:x => x.kruste ?? 4},
  {n:"curled up", s:'schild', gut:1, t:"Only a quarter of the damage gets through.", da:x => x.rund >= K.runde, r:x => x.rund-K.runde+1},
  {n:"deafened", s:'wirbel', gut:0, t:"The next normal attack misses half the time.", da:x => x.taub},
  {n:"dodges", s:'fluegel', gut:1, t:"Will still dodge this many hits.", da:x => x.flink > 0, z:x => x.flink},
  {n:"Golden Skin", s:'schild', gut:1, t:"This many hits deal only 1 damage.", da:x => x.gold > 0, z:x => x.gold},
  {n:"well supported", s:'schild', gut:1, t:"Every hit deals this much less damage.", team:1, da:x => x.frosch && K.stuetz >= K.runde, z:x => K.stuetzN, r:x => K.stuetz-K.runde+1},
  {n:"with echo", s:'stern', gut:1, t:"The next ability works twice.", team:1, da:x => x.frosch && K.echo},
  {n:"full of shards", s:'blitz', gut:1, t:"Attackers take this much damage themselves.", team:1, da:x => x.frosch && K.splitt >= K.runde, z:x => 4, r:x => K.splitt-K.runde+1},
  {n:"poisonous", s:'blatt', gut:1, t:"Attackers are poisoned.", team:1, da:x => x.frosch && K.warn >= K.runde, r:x => K.warn-K.runde+1},
  {n:"dogged by bad luck", s:'ab', gut:0, t:"Often misses. Bosses miss less often.", da:x => !x.frosch && x.pechAn >= K.runde, r:x => x.pechAn-K.runde+1},
  {n:"bad luck spell", s:'fluegel', gut:1, t:"All enemies miss more often. Bosses miss less often.", team:1, da:x => x.frosch && K.pechAn >= K.runde, r:x => K.pechAn-K.runde+1},
  {n:"Pond Chorus", s:'auf', gut:1, t:"Your team deals this much more damage.", team:1, da:x => x.frosch && K.chor >= K.runde, z:x => K.chorPlus, r:x => K.chor-K.runde+1},
  {n:"strong as a bear", s:'auf', gut:1, t:"Your team deals this much more damage.", team:1, da:x => x.frosch && K.baer >= K.runde, z:x => 2, r:x => K.baer-K.runde+1},
  {n:"thick bark", s:'schild', gut:1, t:"Every hit deals this much less damage.", team:1, da:x => x.frosch && K.rinde >= K.runde, z:x => 2, r:x => K.rinde-K.runde+1},
  {n:"asleep", s:'mond', gut:0, t:"Skips the next turn.", da:x => x.schlaf, r:x => +x.schlaf},
  {n:"confused", s:'wirbel', gut:0, t:"Attacks its own side next turn.", da:x => x.irr || x.wirr > 0},
  {n:"poisoned", s:'blatt', gut:0, t:"The poison hurts every round and goes through any protection.", da:x => x.gift > 0, z:x => x.frosch ? 3 : x.giftN || 4, r:x => x.gift},
  {n:"burning", s:'flamme', gut:0, t:"The fire hurts every round and goes through any protection.", da:x => x.brand > 0, z:x => x.brandN, r:x => x.brand},
  {n:"covered in burrs", s:'blatt', gut:0, t:"Takes extra damage from this many more hits.", da:x => x.klette > 0, z:x => x.klette},
  {n:"fragrant", s:'herz', gut:1, t:"Normal attacks heal the attacker by this much life.", team:1, da:x => x.frosch && K.duft >= K.runde, z:x => K.duftN, r:x => K.duft-K.runde+1},
  {n:"in the fairy ring", s:'herz', gut:1, t:"Whoever is hit then heals by this much life.", team:1, da:x => x.frosch && K.pilz >= K.runde, z:x => K.pilzN, r:x => K.pilz-K.runde+1},
  {n:"fights back", s:'blitz', gut:1, t:"Attackers take this much damage themselves.", team:1, da:x => x.frosch && K.zopf >= K.runde, z:x => K.zopfN, r:x => K.zopf-K.runde+1},
  {n:"guarded", s:'herz', gut:1, t:"The next deadly hit will not bring it down.", da:x => x.ei},
  {n:"Shield", s:'schild', gut:1, t:"Still absorbs this much damage.", da:x => x.schild > 0, z:x => x.schild},
  {n:"bleeding", s:'tropfen', gut:0, t:"Loses life every round, but never the last of it.", da:x => x.blut > 0, z:x => 3, r:x => x.blut},
  {n:"tied up", s:'kette', gut:0, t:"Cannot act.", da:x => x.fest > 0, r:x => x.fest},
  {n:"exposed", s:'ab', gut:0, t:"Every hit deals this much more damage.", da:x => x.offen >= K.runde, z:x => x.offenN, r:x => x.offen-K.runde+1},
  {n:"unbreakable", s:'herz', gut:1, t:"Cannot be knocked out while this lasts.", da:x => x.seele >= K.runde, r:x => x.seele-K.runde+1},
  {n:"in the storm", s:'fluegel', gut:1, t:"Every second enemy attack misses.", team:1, da:x => x.frosch && K.sturm >= K.runde, r:x => K.sturm-K.runde+1},
  {n:"in the air", s:'fluegel', gut:1, t:"Enemies prefer to attack the others.", da:x => x.unten && x.flug},
  {n:"dug in", s:'erde', gut:1, t:"Almost impossible to hit right now.", da:x => x.unten && !x.flug},
  {n:"team guard", s:'schild', gut:1, t:"Every hit deals this much less damage until the Common Toad’s next turn.", team:1, da:x => x.frosch && K.fell > 0, z:x => K.fell},
  {n:"half damage", s:'schild', gut:1, t:"Your team takes only half damage until the Fire-bellied Toad’s next turn.", team:1, da:x => x.frosch && K.schutz},
  {n:"weakened", s:'ab', gut:0, t:"Deals this much less damage.", da:x => x.schwach > 0, z:x => 2, r:x => x.schwach},
  {n:"fired up", s:'auf', gut:1, t:"Deals this much more damage.", da:x => x.bonus > 0, z:x => x.bonus},
  {n:"nimble", s:'fluegel', gut:1, t:"Dodges the next hit.", da:x => x.weicht},
  {n:"guards the team", s:'schild', gut:1, t:"Draws every attack.", da:x => x === K.wache},
  {n:"leads astray", s:'wirbel', gut:1, t:"Enemies often miss until the Leshy Frog’s next turn.", team:1, da:x => x.frosch && K.irrweg},
  {n:"furious", s:'flamme', gut:1, t:"Below half life and getting more dangerous.", da:x => x.wut}
];
const wirkt = x => x.hp > 0 ? WIRKUNG.filter(w => w.da(x)) : [], wzeichen = (w, x) => { const z = x && w.z?.(x); return `<span class="wirk ${w.gut ? 'gut' : 'schlecht'}" title="${w.n}" aria-label="${w.n}${z ? ' '+z : ''}">${wsym(w.s, w.gut ? '#8fe08a' : '#ff8f8f')}${z ? `<b>${z}</b>` : ''}</span>`; };
const zustand = x => { const a = wirkt(x); return a.length ? `<em>${a.map(w => wzeichen(w,x)).join('')}</em>` : ''; };
function effekte(){ // was gerade wirkt, Figur für Figur
  if(!K || bild1 !== 'kampf') return; const T = K.u.find(x => x.frosch && x.hp > 0), team = T ? WIRKUNG.filter(w => w.team && w.da(T)) : [], eigen = x => wirkt(x).filter(w => !(x.frosch && w.team)), a = [...(team.length ? [["Your whole team", T, team]] : []), ...K.u.filter(x => eigen(x).length).map(x => [x.n, x, eigen(x)])];
  fenster(kopf("Active effects") + (a.length ? a.map(([n,x,W]) => `<h3>${n}</h3><div class="wliste">${W.map(w => { const z = w.z?.(x), r = w.r?.(x); return `<div>${wzeichen(w)}<span><b>${w.n}${z ? ` ${z}` : ''}</b>${r > 0 ? ` <small>for ${mal(r,"round","rounds")}</small>` : ''}<br>${w.t}</span></div>`; }).join('')}</div>`).join('') : "<p>Nothing special is active right now. Green signs help, red ones harm.</p>") + "<button class=\"haupt\" data-a=\"zu\">Back to the fight</button>");
}
const wirkbuch = () => fenster(kopf("Status effects") + `<p>In a fight, the signs appear below each figure. Green ones help it, red ones harm it. The “Effects” button shows what is active and for how long.</p>${[["Helpful",1],["Harmful",0]].map(([t,g]) => `<h3>${t}</h3><div class="wliste">${WIRKUNG.filter(w => w.gut === g).map(w => `<div>${wzeichen(w)}<span><b>${w.n}</b><br>${w.t}</span></div>`).join('')}</div>`).join('')}<button data-a="buch">Back to the bestiary</button>`, bild1 === 'teich' ? teich : null);
function malKampf(){
  // Wolf und Raune bleiben zwischen denen, die sie herbeirufen
  // Zerbricht ein Spiegel zwischen zwei Zügen, muss er noch dastehen, bis die Meldung dazu gezeigt ist
  const G = K.u.filter(x => !x.frosch && (x.hp || !['trug','spiegel'].includes(x.id) || K.meldung.some(v => v.auf === x.i))); if(G.length === 3 && ['wolf','raune','skoen','stalker'].includes(G[0].id)) G.unshift(G.pop()); $('gegner').innerHTML = G.map(einheit).join(''); $('freunde').innerHTML = K.u.filter(x => x.frosch).map(einheit).join('');
  const q = K.quappe; $('quappe').hidden = !q; if(q){ $('quappe').className = q.herz ? '' : 'fort'; $('quappe').innerHTML = bild(q.b)+`<span role="img" aria-label="Hearts: ${q.herz} / 3">${[0,1,2].map(i => `<svg viewBox="0 0 24 22" class="${i < q.herz ? '' : 'leer'}"><path d="M12 20Q1 12 2.500 6.500Q5 1 12 6.500Q19 1 21.500 6.500Q23 12 12 20Z"/></svg>`).join('')}</span>${q.schild ? "<svg viewBox=\"0 0 24 26\" class=\"schutz\" role=\"img\" aria-label=\"Protected\"><path d=\"M12 2Q17 5 22 5Q22 18 12 24Q2 18 2 5Q7 5 12 2Z\"/></svg>" : ''}`; }
  $('runde').textContent = `Round ${Math.max(1,K.runde)}`; befehle();
}
function befehle(){
  const x = dran, an = x && x.frosch && !sperre, pause = x ? x.frei - K.runde : 0, ok = an && zielOk(K,x,ziel);
  $('befehl').innerHTML = `<div class="z"><button class="haupt" data-a="zug" data-id="angriff" ${an?'':'disabled'}>Attack<small>${an ? Math.max(1, x.k + plus(K) + (x.schub || 0))*(x.flug || 1) + " damage" : "wait …"}</small></button><button data-a="zug" data-id="kann" ${an && pause<=0 && ok?'':'disabled'}>${an ? x.fn : "Ability"}<small>${an ? pause>0 ? `${pause} ${pause===1?"round":"rounds"} to go` : ok ? x.ft+(x.id === 'spuk' && !x.neu && !x.dritt ? ` (${K.letzte.fn})` : '') : x.id === 'spuk' && !x.neu && !x.dritt && !K.letzte ? "Nobody has shown it anything yet." : x.dritt ? x.id === 'feuer' ? "The embers are already inside it. They only last once per fight." : x.kerze ? "The candle has burned down for this fight." : "Only helps once a frog is exhausted." : "Bosses are immune. Tap one of the companions." : "wait …"}</small></button></div>
  <div class="z">${KAMPFTRANK.some(k => k !== 'trank' && inTasche(k)) ? `<button data-a="tasche" ${an?'':'disabled'}>Potions (${KAMPFTRANK.reduce((n,k) => n+inTasche(k),0)})<small>Open the bag</small></button>` : `<button data-a="hexe" data-id="trank" ${an && inTasche('trank')?'':'disabled'}>Healing potion (${inTasche('trank')})<small>+${trankHeilt(st.baum)} for the weakest frog</small></button>`}<button data-a="hexe" data-id="${meinSkill()}" ${an && K.ladung>=VOLL?'':'disabled'}>${SKILL[meinSkill()].n}<small>${{mond:`${mondKraft(K)} damage to everyone`, blut:`${mondKraft(K,'blut')} damage to ${ziel?.n || "one enemy"}`}[meinSkill()] || SKILL[meinSkill()].t}</small><div class="lade"><i style="width:${K.ladung/VOLL*100}%"></i></div></button></div><small>When the witch helps, it only uses up the turn of the frog whose turn it is. ${SKILL[meinSkill()].n} has to be charged for that.</small>`;
}
// Klang je Fähigkeit, nach ihrem Namen im Kampf
const KANN = {"Nibble":'biss', "Spine Jab":'schnabel', "Follow the Sound":'biss', "Blind Bite":'biss', "Electric Shock":'licht', "Out of the Reeds":'erdwurf', "Tail Slap":'wasser', "Pike Bite":'biss', "Rooftop Leap":'sprung', "Long Tongue":'zunge', "Claw Swipe":'pranke', "Undertow":'wirbel', "Giant Maw":'schluck', "Snake Bite":'biss', "Ancient Bite":'pranke', "Empty Stare":'irr', "Distract":'wusch', "Tasty Morsel":'schluck', "Kick":'wucht', "Beak Catch":'schnabel', "Beak Strike":'schnabel', "Mist Strike":'wusch', "Red Gaze":'macht', "Bone Hand":'pranke', "Cold Breath":'sand', "Pinch":'biss', "Wasp Sting":'schnabel', "Shell Bash":'wucht', "Darkness":'macht', "Thieving Grab":'wusch', "Hail of Shards":'glas', "Black Wing":'fluegel', "Moss Cushion":'schild', "Herb Lore":'trank', "Rootwork":'wurzel', "Bond of Souls":'irr', "Harmony":'gesang', "Rain Barrel":'wasser', "Change of Weather":'wirbel', "Rolling Thunder":'grollen', "Tribute":'macht', "Clinging Mud":'stink', "Sinking":'wurzel',
  "Reed Trap":'wurzel', "Net Throw":'wusch', "Sickle Slash":'pranke', "The Aunties’ Potion":'trank', "Poison Brew":'gift', "Ultrasound":'fleder', "Night Bite":'biss', "Breakthrough":'erdwurf', "Shovel of Dirt":'sand', "Digging Claw":'pranke', "Cocoon":'schild', "Sticky Thread":'wusch', "Spider Bite":'biss', "Ball Roll":'wucht', "Ram":'wucht', "From the Depths":'erdwurf', "Rain of Shards":'bruch', "Crystal Teeth":'biss', "Glass Scream":'glas', "Dazzling Light":'licht', "Wings of Glass":'fluegel',
  "Spun Thread":'wusch', "Night Haunt":'irr', "Balls of Wool":'sprung', "Field of Grain":'gesang', "Midday Heat":'feuer', "Harvest Time":'sense', "Frosty Breath":'sand', "Icicle":'mond', "First Frost":'mond', "Sweet Song":'schlaf', "Song of Comfort":'gesang', "Morning Song":'gesang', "Heavy Gaze":'macht', "Turn to Stone":'wurzel', "Lift the Lids":'macht', "Horn Thrust":'pranke', "Earthquake":'erdwurf', "Father of All Animals":'gesang', "Golden Trail":'gold', "Coil":'wurzel', "Golden Skin":'gold', "Evil Eye":'irr', "Streak of Bad Luck":'irr', "Pure Chance":'wucht', "Roll Through":'wucht', "Fresh from the Oven":'heil', "Rolled Away":'wusch',
  "Invisible":'wusch', "Heart Light":'licht', "Prism":'licht', "Contact Poison":'gift', "Warning Colour":'gift', "Poison Cloud":'gift', "Puff Up":'schild', "Sticky Slime":'gift', "Rubber Belly":'schild', "Miner’s Lamp":'licht', "Rockfall":'erdwurf', "Support Beam":'schild', "Malachite Dress":'schild', "Crystal Spikes":'mond', "Heart of Stone":'schild', "Ladle Whack":'wucht', "Voices":'irr', "Murmuring":'muhmen', "Mist Needle":'schnabel', "A Thousand Gazes":'licht', "Stare":'macht', "Antler Thrust":'pranke', "Fixed Stare":'irr', "A Thousand Eyes":'schild', "Portal Rift":'feuer',
  "Tearing Bite":'biss', "Shadow Leap":'wusch', "Night Howl":'heulen',
  "Dragon Breath":'feuer', "Regrow":'heil', "Dragon Rage":'wucht', "Ember Feather":'feuer', "Feather Gleam":'licht', "Rebirth":'feuer', "Tidal Wave":'wasser', "Algae Cloak":'schild', "King of the Pond":'gesang', "Bony Grip":'pranke', "Soul Egg":'schild', "Ancient Curse":'irr', "Gust of Wind":'wirbel', "Whirl":'laubwirbel', "Eye of the Storm":'wirbel', "Steam Splash":'wasser', "Hot Steam":'sand', "Steam Bath":'gesang',
  "Water Lily Scent":'licht', "Burdock Leaf":'laubwirbel', "Lava Splash":'feuer', "Shell Rain":'mond', "Fairy Ring":'sand', "Whirlpool":'wasser', "Candlelight":'licht', "Judgement of the Woods":'wurzel', "Wandering Fire":'feuer', "Rainbow":'gesang', "Leaf Wings":'fluegel', "Oak Seed":'wurzel', "Garlic Braid":'stink', "Chain Lightning":'licht', "Lantern Egg":'schild', "Rain of Gold":'gold', "Northern Lights":'mond',
  "Dance of Lights":'licht', "Soul Light":'mond', "Wing Beat":'fluegel', "Beak Stab":'schnabel', "Pond Chorus":'gesang', "Lullaby":'schlaf', "Leaf Leap":'sprung', "Whirling Leaves":'laubwirbel', "Warning Belly":'schild', "Poison Trail":'gift', "Mighty Leap":'sprung', "Mud Wave":'wasser', "Winter Sleep":'schlaf', "Mushroom Spores":'sand', "Pond Song":'gesang', "Bewildering Song":'irr', "House Guard":'schild', "Hearth Fire":'feuer', "Wrong Turn":'irr', "Root Grip":'wurzel', "Double Hop":'sprung', "Splash":'wasser', "Long Jump":'sprung', "Rain of Leaps":'sprung', "Thick Skin":'schild', "Wandering Song":'gesang', "Stink Cloud":'stink', "Dig In":'sand', "Scurry":'wusch', "Tailwind":'laubwirbel', "Egg Guard":'schild', "Offspring":'sprung', "Startling Colours":'licht', "Puddle Bath":'wasser', "Blue Glow":'licht', "Moor Light":'licht',
  "Howl":'heulen', "Tail Whirl":'wirbel', "Bite":'biss', "Earth Throw":'erdwurf', "Paw Swipe":'pranke'};
const kampflied = () => Musik.ort(K.u.some(x => x.boss) ? 'boss' : 'kampf');
function kaempfe(g, retten){
  K = kampfNeu(st.team.map(id => ({...kaempfer(id), hp:hpVon(id)})), g, st.run.ladung, imFinstern() || inTiefmoor(), st.baum); K.rot = blut(); if(inHalle()) mitGast(K, st.run.er); if(retten){ const i = naechsteQuappe(); K.quappe = {herz:3, wer:i, b:quappenBild(i)}; } if(inKrone()) K.traenke = KAMPFTRANK.reduce((n,k) => n+inTasche(k), 0); lauf++; sperre = false; dran = null; ziel = lebt(K,false)[g.length === 3 && !retten ? 1 : 0];
  zeige('kampf'); kampflied(); $('ansage').textContent = amHaus() ? "The house creaks. Something with arms that are far too long turns its head towards you." : inHalle() ? {rwels:"A mouth like a barn door rises out of the water!", raal:"The rock shakes. Something is winding itself around it!", uralt:"All the water rises. It is not water. It is a back!"}[g.find(id => ['rwels','raal','uralt'].includes(id))] : inFluss() ? g[0] === 'hecht' ? "The reeds part. The Old Pike has seen the tadpole first!" : retten ? "A tadpole! And it is not alone." : "Shadows drift past below the surface!" : inKrone() ? g[0] === 'schwest' ? "The moon goes out. Two violet eyes look down at you." : "Something crawls and buzzes between the branches!" : g.includes('storch') ? "Something clatters. The mist parts, and two very long legs come to a stop in front of you." : g[0] === 'nebling' ? "The mist rises up and searches for a face." : inTief() ? {kwurm:"The whole hall shakes. A worm made of crystal drills its way out of the rock!", skoen:"Something moves in a hundred mirrors. They all show the same crown.", kassel:"A woodlouse made of crystal! Quick, before it runs away!"}[g.find(id => ['kwurm','skoen','kassel'].includes(id))] || "Something rustles between the crystals!" : K.u.some(x => x.boss) ? inMoor() ? st.run.portal ? "Something is rising between the trees. It doesn’t stop rising." : stuetz() ? ["“Pretty frogs,” says Rush. “We’ll keep those.”","“You are just in time,” says Mould. “There’s still no meat in it.”","“We knew you would come,” says Murmur. It comes from every direction."][st.run.stuetz] : "A grey shadow breaks away from the mist. The Grey Heron!" : g[0] === 'wolf' ? "A gigantic wolf emerges from the haze. His fur is made of shadow!" : imFinstern() ? K.u.some(x => x.boss) && "The Old Fox is foaming with rage. He is wounded and doesn’t recognise anyone any more!" : imBau() ? "The badger stares at you with glowing eyes." : "The Old Fox and his cubs block the way!" : inMoor() ? st.run.portal ? "The ground has eyes. And legs." : "Something surfaces from the black water!" : inWild() ? "Something leaps out of the bushes!" : imFinstern() ? "Violet eyes flash in the darkness!" : imBau() ? "Something is burrowing in the darkness!" : "Something is crawling in the undergrowth!";
  malKampf(); ortZeigen(); schritt();
}
// Hintergrund so schieben, dass die Gegner auf dem Boden stehen und nicht davor schweben
const ORT = [["Root Cave",'#385740'],["Inside the Trunk",'#6b4a3a'],["Fox’s Den",'#6a4231'],["Earth Tunnel",'#432c24'],["Badger’s Chamber",'#4e3529'],["Wilds",'#557d46'],["The Wilds at Night",'#243f31'],["Crystal Cave",'#302b52'],["Crystal Hall",'#302b52'],["Treetop",'#4a3444'],["Outside the Witch’s House",'#1f3a36'],["Hidden River",'#34305a'],["The Flooded Hall",'#2a1c4a']], UNTEN = ["Beneath the Roots",'#2a1c36'];
function ortZeigen(){
  const moor = inMoor(), e = st.run.e+1, tief = K.u.some(x => x.id === 'wolf'), fin = imFinstern(), tm = inTiefmoor(), n = tief ? 0 : amHaus() ? 10 : inFluss() ? 11 : inHalle() ? 12 : inKrone() ? 9 : inTief() ? K.u.some(x => x.boss) ? 8 : 7 : inWild() ? nacht() ? 6 : 5 : fin ? e < 3 ? 0 : e < 9 ? 1 : 2 : imBau() ? e < 3 ? 3 : 4 : e < 2 ? 0 : e < 5 ? 1 : 2, S = $('kampf'), f = Math.max(S.clientWidth/390, S.clientHeight/630), bilder = [...$('gegner').querySelectorAll('.einheit>img')];
  const fuss = Math.max(...bilder.map(b => b.getBoundingClientRect().bottom)) - S.getBoundingClientRect().top;
  S.style.backgroundColor = st.run.portal ? '#240510' : moor ? MOORFARBE[tm || nacht() ? 'nacht' : 'tag'][tm ? 1 : wahn()][5] : ORT[n][1]; S.style.backgroundImage = `url("${st.run.portal ? jenseits() : moor ? moorbild(tm ? 1 : wahn(), tm || nacht()) : szene(n)}")`; S.style.backgroundSize = `${390*f}px ${630*f}px`; S.style.backgroundPosition = `50% ${Math.min(0, fuss - 236*f)}px`; S.classList.toggle('dunkel', imBau()); S.classList.toggle('finster', fin); $('kampfort').textContent = moor ? moorName() : tief ? UNTEN[0] : ORT[n][0];
}
async function spiele(ev, x){
  sperre = true; befehle();
  if(x) $('e'+x.i).classList.add('vor');
  if(x && ev.some(v => v.t !== 'sagt' && v.t !== 'weg')){ if(x.gast) laut('brumm'); else if(x.frosch || x.bann) quak(x.wer || x.id, .6); else if(x.id !== 'dachs' && !ev.some(v => v.s === "Howl")) laut(x.id); }
  for(const v of ev){
    if(v.t === 'zeichne'){ malKampf(); continue; }
    if(v.t === 'quappe'){ malKampf(); laut(v.gut ? 'heil' : 'biss'); if(!v.gut) $('quappe').classList.add('wackel'); $('ansage').textContent = v.s; await warte(900); continue; }
    const u = K.u[v.auf], el = $('e'+v.auf); if(v.t !== 'sagt' && !el) continue;
    const zahl = (t,gut) => el.insertAdjacentHTML('beforeend', `<span class="zahl ${gut?'gut':''}">${t}</span>`);
    if(v.t === 'sagt'){ if(v.s.includes("poison")) laut('gift'); if(v.s.includes("growls")) laut('dachs'); if(v.s.includes("burn") || v.s.includes("wandering fire")) laut('feuer'); if(v.s.includes("It thunders")) laut('grollen'); if(v.s.includes("Rain Barrel") || v.s.includes("reeds")) laut('wasser'); if(v.s.includes("witch’s house")) laut('wumms'); if(v.s.includes("lantern egg") || v.s.includes("ashes")) laut('schild'); $('ansage').textContent = v.s; await warte(420); continue; }
    if(v.t === 'kann') laut(KANN[v.s]);
    if(v.t === 'treffer') laut(v.n > 9 ? 'wucht' : 'treffer');
    if(v.t === 'daneben') laut('wusch'); if(v.t === 'schild'){ laut('schild'); zahl("Shield!",1); }
    if(v.t === 'heil' && v.n) laut('heil');
    if(v.t === 'weg') laut(u.frosch ? 'schwach' : u.id === 'spiegel' ? 'bruch' : u.typ === 'beute' ? 'schluck' : 'weg');
    if(v.t === 'kann') $('ansage').textContent = `${u.n}: ${v.s}!`;
    if(v.t === 'treffer'){ el.classList.add('wackel'); zahl('−'+v.n); if(!ev.some(q => q.t === 'kann' || q.t === 'sagt') && x) $('ansage').textContent = `${x.n} hits ${u.n}.`; }
    if(v.t === 'daneben'){ zahl("Missed!",1); $('ansage').textContent = v.s || `${u.n} dodges!`; }
    if(v.t === 'heil' && v.n) zahl('+'+v.n,1);
    if(v.t === 'weg') $('ansage').textContent = u.frosch ? `${u.n} is exhausted.` : u.typ === 'beute' ? `Slurp! ${u.n} gets eaten.` : u.typ === 'schatten' ? "The shadow creature dissolves." : u.id === 'spiegel' ? "The mirror breaks." : `${u.n} slinks off.`; if(v.t === 'weg' && u.bann) $('ansage').textContent = `${u.n} blinks. Its eyes are clear again!`; if(v.t === 'weg' && u.gast) $('ansage').textContent = "He loses his grip!";
    if(v.t !== 'kann') await warte(v.t === 'weg' ? 520 : 330);
  }
  await warte(430); sperre = false;
}
async function schritt(){
  const mein = lauf;
  while(true){
    const x = naechster(K); dran = x; if(!ziel || !ziel.hp) ziel = lebt(K,false)[0];
    if(K.meldung.length){ malKampf(); await spiele(K.meldung.splice(0)); if(mein !== lauf) return; }
    if(!x) return kampfEnde();
    malKampf();
    if(x.gast){ await warte(280); await spiele(froschZug(K, x, 'angriff', zufall(lebt(K,false).filter(g => !g.unten)) || lebt(K,false)[0]), x); if(mein !== lauf) return; continue; } // er kämpft von allein mit
    if(x.frosch){ $('ansage').textContent = `${x.n}’s turn.`; return; }
    await warte(280); await spiele(gegnerZug(K,x), x); if(mein !== lauf) return; if(K.geklaut){ K.geklaut = 0; const k = zufall(KAMPFTRANK.filter(inTasche)); if(k){ gibTrank(k,-1); st.run.pack[k]--; sichern(); } }
  }
}
async function zug(art){ if(sperre || !dran?.frosch || (art === 'kann' && (dran.frei > K.runde || !zielOk(K,dran,ziel)))) return; const x = dran; await spiele(froschZug(K,x,art,ziel), x); schritt(); }
const nurBosse = () => lebt(K,false).every(g => g.boss);
function taschenBlatt(){
  fenster(kopf("Your Bag") + `<p>A potion uses up ${dran.n}’s turn.</p><div class="liste">${KAMPFTRANK.filter(inTasche).map(k => { const nutzlos = k === 'nebel' && nurBosse(); return `<button class="ware" data-a="wirf" data-id="${k}" ${nutzlos ? 'disabled' : ''}>${bild('t_'+k)}<span>${TRANK[k].n}<small>${nutzlos ? "Bosses are immune." : TRANK[k].txt.split(" Wakes")[0]}</small></span><b>×${inTasche(k)}</b></button>`; }).join('')}</div>`);
}
async function hexe(art){
  const T = TRANK[art]; if(!T) art = meinSkill(); if(sperre || !dran?.frosch || (T ? !inTasche(art) || art === 'nebel' && nurBosse() : K.ladung < VOLL)) return;
  laut(T ? 'trank' : {mond:'mond', kreis:'wurzel', blut:'mond', quell:'wasser'}[art]); if(art === 'blut') setTimeout(() => laut('wucht'),320); if(art === 'quell') setTimeout(() => laut('gesang'),250); if(T){ gibTrank(art,-1); st.run.pack[art]--; const nach = {echo:'gesang', splitt:'mond', moospanzer:'schild', baerenwut:'wucht', baer:'wucht', rinde:'schild', queck:'licht', nebel:'sand'}[art]; if(nach) setTimeout(() => laut(nach),380); }
  $('ansage').textContent = T ? {echo:"Suddenly everything sounds twice. The next ability works two times!", splitt:"Sharp shards float around your team.", moospanzer:"Thick moss heals and protects your team!", baerenwut:"Bear strength and quicksilver! Your team is itching to go.", baer:"The Bear Potion makes your team as strong as a bear!", rinde:"Tough bark protects your team.", queck:"It tingles! All abilities are ready again.", nebel:"Thick mist swallows the enemies."}[art] || `The witch throws a ${art === 'gross' ? "Big " : ''}Healing Potion.` : {mond:"Moonlight floods through the darkness!", kreis:"Roots grow out of the ground and close around your team!", blut:"The moon turns red!", quell:"Warm rain falls from a clear sky."}[art];
  if(T && !['trank','gross','moospanzer'].includes(art)) malKampf(); await spiele(hexenZug(K, art, ziel)); if(T && inKrone()) K.traenke--; if(K.nochmal){ K.nochmal = false; if(dran?.hp > 0) K.reihe.unshift(dran); } schritt();
}
function belebenFragen(){
  let ja = false;
  fenster(`<div class="blatt"><h2>Your Team Has Fallen</h2>${bild('kristall')}<p>The revival crystal glows in your hand. If you use it, your team gets back up with ${st.altar > 4 ? "its full" : "half its"} life. This works once per dungeon.</p><div class="reihe"><button class="w" data-a="zu">Give up</button><button class="haupt w" id="beleben">Use it</button></div></div>`, () => {
    if(!ja) return niederlage();
    st.run.belebt = true; sichern(); belebe(K, st.altar > 4); klang(); kampflied(); $('ansage').textContent = "Crystal light wakes your frogs!"; malKampf(); schritt();
  });
  $('beleben').onclick = () => { ja = true; dlg.close(); };
}
function niederlage(){
  const wo = st.run.ort;
  if(inTief() && K.u.some(x => x.boss)) H().licht = 0; // die Kristalle am Tor gehen nach jedem Kampf aus
  st.zaehl.schatten += K.u.filter(x => x.typ === 'schatten' && !x.hp).length;
  st.team.forEach(id => st.groggy[id] = Date.now() + ruhezeit(id, stern(id), st.altar)*(traegt('wermutschal') ? .75 : 1)*(ast(st.baum,'wurzel',8) ? .5 : 1)); st.run = null; besuchPruefen(true); sichern();
  fenster(`<div class="blatt"><h2>Your Team Is Exhausted</h2>${bild('hexe')}<p>You carry your frogs home. They recover at the altar for ${String((st.altar > 3 ? 5 : 10)*(traegt('wermutschal') ? .75 : 1)*(ast(st.baum,'wurzel',8) ? .5 : 1))} minutes, a healing potion wakes them at once. You keep all your loot.</p>${wo === 'halle' ? "<p>He is still clinging to the rock. He is holding on. Come back.</p>" : wo === 'haus' ? "<p>He lets you go. He is still clinging to the house, watching you leave.</p>" : ''}<button class="haupt" data-a="zu">To the pond</button></div>`, teich);
}
function kampfEnde(){
  dran = null; malKampf(); const r = st.run, boss = K.u.some(x => x.boss); Musik.ort('ende'); laut(ende(K) === 'niederlage' ? 'niederlage' : 'lohn');
  if(ende(K) === 'niederlage'){
    if(st.altar > 2 && !r.belebt && !lebt(K,true).some(x => !x.gast)) return belebenFragen();
    return niederlage();
  }
  r.ladung = K.ladung;
  const waerme = (st.team.includes('domowoi') && stern('domowoi') > 4 ? (stern('domowoi') > 5 ? 6 : 3) : 0) + (ast(st.baum,'quelle',3) ? 3 : 0) + (ast(st.baum,'quelle',6) ? 3 : 0);
  K.u.filter(x => x.frosch && !x.gast).forEach(x => r.hp[x.id] = Math.min(x.max, inWild() ? Math.max(1,x.hp)+waerme : Math.max(x.hp, Math.round(x.max*.3))+4+waerme)); // in der Wildnis gibt es keine Verschnaufpause
  st.zaehl.schatten += K.u.filter(x => x.typ === 'schatten').length; st.zaehl.kaempfe++;
  const neugier = (st.team.includes('teich') && stern('teich') > 4 && st.zaehl.kaempfe % (stern('teich') > 5 ? 2 : 4) === 0 ? 6 : 0) + (st.team.includes('polos') && stern('polos') > 4 ? (stern('polos')-4)*5 : 0);
  const faeden = K.u.filter(x => x.typ === 'schatten' && Math.random() < .6).length, schubin = st.team.includes('schubin') && Math.random() < (stern('schubin')-4)*.25 ? [`${finde('splitter',1)} from Shubin’s bag`] : [], reste = [...(faeden ? [finde('faden', faeden)] : []), ...(inTief() && !boss ? tiefBeute() : []), ...schubin], faden = reste.length ? `<p>Left behind: ${reihung(reste)}.</p>` : '', blatt = K.u.some(x => x.id === 'kassel' && !x.weg) ? seitenFund(.5) : '', weg = K.u.some(x => x.weg) ? "<p>The crystal woodlouse got away. Maybe next time.</p>" : '';
  let gluecks = ''; if(boss && st.wirkt.glueck){ delete st.wirkt.glueck; st.kristall++; gluecks = `<p class="fund">${bild('kristall')} Your Luck Potion works: an extra <b>magic crystal</b>!</p>`; }
  if(boss && ast(st.baum,'mond',8) && Math.random() < .25){ st.kristall++; gluecks += `<p class="fund">${bild('kristall')} The Blessing of the Moon leaves another <b>magic crystal</b>!</p>`; }
  const dieb = K.u.some(x => x.id === 'geist') ? 12 : 0; if(dieb) st.staub += dieb;
  const s = Math.round((boss ? inFluss() ? 50 : amHaus() ? 80 : inTiefmoor() ? 60 : inKrone() ? 75 : inMoor() ? 70 : 45 : 7 + K.u.filter(x => !x.frosch).length*2)*(inTief() || inWild() && nacht() ? 1.5 : beuteMal()*irrMal())) + neugier + K.staub + (ast(st.baum,'mond',6) ? 6 : 0); st.staub += s;
  if(inFluss()) return flussSieg(s, gluecks, faden, boss);
  if(!boss){
    const befreit = K.u.some(x => x.typ === 'schatten') && Math.random() < .3 ? inTiefmoor() && Math.random() < .5 ? zufall(MOORART) : eichenfrosch() : null; if(befreit && !tobt()) st.moor.macht = Math.max(0, st.moor.macht-1); // jede Rettung nimmt den Muhmen etwas weg
    return befreit ? begegnung(befreit, `A cursed frog hops out of the shadow! ${fange(befreit)} You also receive ${s} magic dust.${reste.length ? ` You also pick up: ${reihung(reste)}.` : ''}`, weiterGehen)
      : fenster(`<div class="blatt"><h2>You did it!</h2>${froschBild(st.team[0])}<p>You find ${s} magic dust.${inWild() ? '' : " Your frogs catch their breath for a moment."}</p>${dieb ? `<p>The swamp ghost drops its loot: ${dieb} extra magic dust.</p>` : ''}${faden}${blatt}${weg}<button class="haupt" data-a="zu">Continue</button></div>`, weiterGehen);
  }
  if(inTief()) return tiefSieg(s, gluecks);
  if(amHaus()) return hausSieg(s, gluecks);
  if(inHalle()) return halleSieg(s, gluecks);
  if(K.u.some(x => x.id === 'wolf')) return wolfSieg(s, gluecks);
  if(inKrone()) return schwesterSieg(s, gluecks);
  if(K.u.some(x => x.id === 'nebling')) return neblingSieg(s, gluecks);
  if(inTiefmoor()) return storchSieg(s, gluecks);
  if(inMoor()) return r.portal ? blickSieg(s, gluecks) : stuetz() ? muhmenSieg(s, gluecks) : moorSieg(s, gluecks);
  if(imBau()){
    st.hind = st.hind.filter(h => !h.drin); if(st.wild) st.wild.hind = st.wild.hind.filter(h => !h.drin); st.run = null; st.kristall++; st.zaehl.dachs++; st.staub += 15; const id = seltener('domowoi'), t = fange(id), F = st.fall, knopf = F.n === 0 && F.an && !F.da && (++F.versuch > 1 || Math.random() < .7); if(knopf) F.da = 1; besuchPruefen(true); sichern();
    return fenster(`<div class="blatt"><h2>The Badger Yawns</h2>${bild('dachsmuede')}<p>The red in his eyes fades. The strange magic had kept him awake for weeks. He curls up and gratefully pushes a <b>magic crystal</b> and 60 magic dust over to you.</p>${gluecks}${knopf ? `<p class="fund">${bild('knopf')} A <b>silver button</b> gleams among all the socks. The magpie will be delighted!</p>` : F.n === 0 && F.an && !F.da ? "<p>You don’t find the magpie’s button today. The den is big, maybe it will be on top next time.</p>" : ''}<p>Someone peeps out from behind him …</p><button class="haupt" data-a="zu">Who is there?</button></div>`, () => begegnung(id, t, teich));
  }
  const fin = imFinstern(); const lern = !st.signs.includes('stern'); if(lern){ st.signs.push('stern'); st.zst.stern = 1; st.lager.sternstein = 1; } st.siege++; if(fin) st.zaehl.wut++; const pfad = st.siege === 1 ? "<p>An overgrown path begins behind his den. From now on you can go from the pond into the <b>Wilds</b>.</p>" : st.siege >= 3 && !st.moor.pfad ? "<p>“You again,” he grumbles. “Why don’t you go into the Wilds at night? There is some <b>light</b> floating around there lately.”</p>" : '', kr = glueck(fin ? .25 : .1); st.lager.f = (st.lager.f||0)+2*beuteMal();
  st.run = null; besuchPruefen(true); sichern();
  fenster(`<div class="blatt"><h2>${fin ? "The Rage Fades" : "The Old Fox Slinks Off"}</h2>${bild('fuchs')}<p>${fin ? "The witch bandages his wounds. “Was I terrible?” the Old Fox asks quietly. " : ''}He leaves ${s} magic dust and ${fin ? 4 : 2} × Forest Floor behind.</p>${lern ? "<p>Under his bed you find a new sign: the <b>star</b>. Mow it into the tall grass in one stroke, and with a bit of luck the meadow gives up something rare. You will find the star stone in your storage.</p>" : ''}${pfad}${kr}${gluecks}${tuerDa() ? weiterKnopf(st.fall.tuer ? "To the door in the trunk" : "There is something behind the den …") : "<button class=\"haupt\" data-a=\"zu\">Home to the pond</button>"}</div>`, tuerDa() ? () => zurTuer(r) : teich);
}

/* ---------- Sensenwiese ---------- */
let W;
const STERN = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3L30.5 35L3.5 15H36.5L9.5 35Z" fill="none" stroke="#ffd36a" stroke-width="2.5"/></svg>', KREIS = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="15" fill="none" stroke="#ffd36a" stroke-width="2.5"/></svg>', SALZ = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 20a15 15 0 1 1 0 .1H35" fill="none" stroke="#ffd36a" stroke-width="2.5"/></svg>';
const wieseZeile = () => { $('wtext').className = ''; $('wtext').innerHTML = `Swipe to mow. A sign in the tall grass works magic: ${KREIS} +${st.zst.kreis*20}% loot${st.zst.stern ? ` ${STERN} ${st.zst.stern*20}% rare find` : ''}${st.zst.salz ? ` ${SALZ} day and night herbs` : ''}`; };
async function wieseAuf(unkraut=null){
  zeige('wiese'); $('wtitel').textContent = unkraut ? "Pull up weeds" : "Enchanted Meadow"; $('wspaeter').hidden = !unkraut; $('fundtext').textContent = "Found: 0 moonwort, 0 mushrooms";
  wieseZeile(); $('wbox').querySelector('.hinweis')?.remove();
  if(st.tut === 1) $('wtext').textContent = "Swipe the scythe over the tall grass to gather herbs and mushrooms.";
  if(unkraut) $('wtext').textContent = "Swipe, and the Tree Frog’s tongue snaps up the weeds, roots and all.";
  const c = $('gras'), g = $('glanz'), box = $('wbox'), b = box.clientWidth, h = box.clientHeight, dpr = Math.min(2, devicePixelRatio||1);
  [c,g].forEach(k => { k.width = b*dpr; k.height = h*dpr; k.getContext('2d').setTransform(dpr,0,0,dpr,0,0); });
  const img = await ladeBilder(['buschel','kraut','pilz','staub','goldkraut','goldpilz','goldstaub','h_unkraut',formName('laub'),'teich','sonne_z','tau','wermut','farn_z']);
  const ze = Math.floor((h-4)/22), halme = [];
  for(let y=0;y<=ze;y++) for(let x=0;x*20+(y%2)*10 < b-8;x++) halme.push({x:x*20+(y%2)*10-4+Math.random()*5, y:y*22+Math.random()*6, w:26+Math.random()*7, da:true});
  const besonders = st.tut < FERTIG ? [] : unkraut ? ['wermut','wermut'] : [...Array(!nacht() && traegt('strohhut') ? 4 : 3).fill(nacht() ? 'tau' : 'sonne'), ...(nacht() && Math.random() < (traegt('farnkranz') ? .1 : .05) ? ['farn'] : [])];
  const sachen = [...(unkraut ? ['kraut','kraut','kraut','pilz','pilz','staub'] : ['kraut','kraut','kraut','kraut','kraut','kraut','pilz','pilz','pilz','pilz','staub']), ...besonders].map(t => ({t, b:ZUTAT[t]?.p || t === 'farn' ? zbild(t) : null, gold:!besonders.includes(t) && Math.random() < (traegt('dornenstab') ? .16 : .1), x:35+Math.random()*(b-70), y:45+Math.random()*(h-90)}));
  W = {b,h,halme,sachen,img,ctx:c.getContext('2d'),gl:g.getContext('2d'),zug:null,hoch:0,punkte:0,zeichen:null,fund:{...ZLEER,staub:0},gold:[],fertig:false,unkraut,weite:unkraut && bonus('laub') ? 38 : 24}; if(st.tut === 1) W.gast = {x:b*.62, y:h*.5};
  if(unkraut) halme.forEach(q => q.k = Math.random() < .3); malWiese(); fundText(); if(unkraut) zunge(null);
  if(!unkraut && st.tut >= FERTIG && !st.lehre) lehre();
}
/* Beim ersten Mal: Eine leuchtende Spur malt den Kreis vor. Daneben wächst das Gras wieder nach, nach dem dritten Fehlversuch geht es einfach weiter. */
function lehre(){
  const V = W, {b,h,gl:g} = V, x = b/2, y = h*.52, r = Math.min(b,h)*.33, ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches; V.lehre = {n:0};
  $('wtext').textContent = "If you mow a sign in one stroke, it works magic. Trace the glowing trail!";
  (function malen(t){
    if(W !== V || !V.lehre) return; const a = ruhig ? 1 : Math.min(1, t%3400/2300), w0 = -Math.PI/2; g.clearRect(0,0,b,h); g.lineCap = 'round';
    g.setLineDash([3,13]); g.strokeStyle = '#fff6d0'; g.lineWidth = 5; g.beginPath(); g.arc(x,y,r,0,7); g.stroke(); g.setLineDash([]);
    if(!V.zug){ for(const [w,f] of [[20,'#ffd36a55'],[9,'#ffd36a'],[3,'#fffbe6']]){ g.strokeStyle = f; g.lineWidth = w; g.beginPath(); g.arc(x,y,r,w0,w0+a*Math.PI*2); g.stroke(); }
      const px = x+Math.cos(w0+a*Math.PI*2)*r, py = y+Math.sin(w0+a*Math.PI*2)*r; g.fillStyle = '#fff'; g.strokeStyle = '#2c2140'; g.lineWidth = 2.5; g.beginPath(); g.arc(px,py,11,0,7); g.fill(); g.stroke(); }
    requestAnimationFrame(malen);
  })(0);
}
function lehreEnde(gut){
  W.lehre = null; st.lehre = 1; sichern(); if(!gut) W.gl.clearRect(0,0,W.b,W.h); wieseZeile(); $('wtext').className = 'zeig';
  $('wbox').insertAdjacentHTML('beforeend', `<p class="hinweis" role="status">${gut ? "<b>The circle glows!</b> " : "You are sure to get it next time. "}Up here you can always see which signs you know and what they do.</p>`);
}
const fundText = () => $('fundtext').textContent = W.zeichen ? `${W.zeichen === 'salz' ? "The salt glitters. Day and night join hands!" : W.zeichen === 'kreis' ? `Circle: +${st.zst.kreis*20}% loot!` : "The star glows. What might it uncover?"}` : `Found: ${W.fund.kraut} moonwort, ${W.fund.pilz} mushrooms`;
// r ist der Ausschnitt [links, oben, rechts, unten], der sich geändert hat; ohne r wird alles gezeichnet
function malWiese(r){
  const {ctx,b,h,halme,sachen,img} = W, drin = (x,y,w,t) => !r || x < r[2] && x+w > r[0] && y < r[3] && y+t > r[1];
  ctx.save(); if(r){ ctx.beginPath(); ctx.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]); ctx.clip(); }
  ctx.fillStyle = '#8fae62'; ctx.fillRect(0,0,b,h); ctx.strokeStyle = '#7a9a52'; ctx.lineWidth = 2; ctx.beginPath();
  const nah = halme.filter(q => drin(q.x-10,q.y-34,44,42));
  nah.forEach(q => { if(!q.da){ ctx.moveTo(q.x+8,q.y+4); ctx.lineTo(q.x+6,q.y-3); ctx.moveTo(q.x+13,q.y+4); ctx.lineTo(q.x+16,q.y-2); } }); ctx.stroke();
  sachen.forEach(s => { if(!s.weg && drin(s.x-16,s.y-18,32,36)) ctx.drawImage(img[s.b || (s.gold ? 'gold' : '')+s.t], s.x-16, s.y-18, 32, 36); });
  if(W.gast && drin(W.gast.x-32,W.gast.y-34,64,59)) ctx.drawImage(img.teich, W.gast.x-32, W.gast.y-34, 64, 59);
  nah.forEach(q => { if(q.da) q.k ? ctx.drawImage(img.h_unkraut, q.x-10, q.y-34, 40, 40) : ctx.drawImage(img.buschel, q.x-4, q.y-24, q.w, 32); });
  ctx.restore();
}
const neuHier = (x,y,w,t) => { const r = W.dreck; W.dreck = r ? [Math.min(r[0],x),Math.min(r[1],y),Math.max(r[2],x+w),Math.max(r[3],y+t)] : [x,y,x+w,y+t]; };
let geplant = false;
const neuMalen = () => { if(!geplant){ geplant = true; requestAnimationFrame(() => { geplant = false; if(!W?.dreck) return; const [x,y,x2,y2] = W.dreck; W.dreck = null; malWiese([Math.floor(x),Math.floor(y),Math.ceil(x2),Math.ceil(y2)]); }); } };
const ort2 = e => { const r = $('gras').getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top}; };
// Goldene Zutaten zählen dreifach, aber nur von Hand geerntet
function ernte(s, vonSelbst){
  s.weg = true; neuHier(s.x-16,s.y-18,32,36); const gold = s.gold && !vonSelbst; W.fund[s.t] += gold ? 3 : 1; if(!vonSelbst) laut(gold ? 'gold' : 'fund'); if(!gold) return;
  W.gold.push(s.t); const el = document.createElement('span'); el.className = 'goldfund'; el.style.left = s.x+'px'; el.style.top = s.y+'px';
  el.innerHTML = bild('gold'+s.t)+'×3'; $('wbox').append(el); setTimeout(() => el.remove(), 1300);
}
// Der Laubfrosch sitzt unten, seine Zunge reicht bis zum Finger
function zunge(p){
  const {gl:g,b,h,img} = W, x = b/2, y = h-62; g.clearRect(0,0,b,h);
  if(p){ g.lineCap = 'round'; for(const [w,f] of [[13,'#2c2140'],[8,'#f08a9a']]){ g.strokeStyle = f; g.lineWidth = w; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo((x+p.x)/2+(p.x-x)*.15, (y+p.y)/2+24, p.x, p.y); g.stroke(); } g.fillStyle = '#f08a9a'; g.strokeStyle = '#2c2140'; g.lineWidth = 2.5; g.beginPath(); g.arc(p.x,p.y,11,0,7); g.fill(); g.stroke(); }
  maleFrosch(g, 'laub', x-52, h-98, 104, 96);
}
function maehe(a, z){
  const L = Math.hypot(z.x-a.x,z.y-a.y) || 1; let neuGem = 0;
  const nah = q => { const t = Math.max(0,Math.min(1,((q.x+8-a.x)*(z.x-a.x)+(q.y-8-a.y)*(z.y-a.y))/(L*L))); return Math.hypot(q.x+8-a.x-t*(z.x-a.x), q.y-8-a.y-t*(z.y-a.y)); };
  W.halme.forEach(q => { if(q.da && nah(q) < W.weite){ q.da = false; neuGem++; neuHier(q.x-10,q.y-34,44,42); } });
  W.sachen.forEach(s => { if(!s.weg && !W.halme.some(q => q.da && Math.hypot(q.x+8-s.x,q.y-10-s.y) < 13)){ ernte(s); fundText(); } });
  if(W.gast && !W.gast.weg && !W.halme.some(q => q.da && Math.hypot(q.x+8-W.gast.x,q.y-10-W.gast.y) < 22)){ W.gast.weg = true; $('wtext').textContent = "Hello? Someone is sitting in the grass!"; quak('teich'); }
  if(neuGem) laut(W.unkraut ? 'rupf' : 'sense');
  return neuGem;
}
$('gras').addEventListener('pointerdown', e => { if(!W || W.fertig) return; e.preventDefault(); try { $('gras').setPointerCapture(e.pointerId); } catch {} const p = ort2(e); W.zug = [p]; W.lauf = 0; W.vorher = W.halme.map(q => q.da); if(W.unkraut) laut('zunge'); maehe(p,p); if(W.unkraut) zunge(p); neuMalen(); });
$('gras').addEventListener('pointermove', e => { if(!W?.zug || W.fertig) return; for(const q of (e.getCoalescedEvents?.() || []).concat(e)){ const p = ort2(q), a = W.zug.at(-1); if(Math.hypot(p.x-a.x,p.y-a.y) < 4) continue; maehe(a,p); W.zug.push(p); } if(W.unkraut) zunge(W.zug.at(-1)); neuMalen(); });
const los = () => {
  if(!W?.zug) return; const z = W.zug; W.zug = null; if(W.unkraut) zunge(null);
  if(!W.lehre && $('wbox').querySelector('.hinweis') && z.length > 3){ $('wbox').querySelector('.hinweis').remove(); $('wtext').className = ''; }
  if(!W.zeichen && !W.unkraut){ // zählt nur, wenn der Zug überwiegend durch hohes Gras ging
    const hoch = z.filter(p => W.halme.some((q,i) => W.vorher[i] && Math.hypot(q.x+8-p.x,q.y-8-p.y) < 24)).length/z.length, s0 = hoch > .7 && zeichen(z), s = s0 === 'salz' && !st.signs.includes('salz') ? 'kreis' : s0; // wer das Salz noch nicht kennt, hat einen Kreis gezogen
    if(s && st.signs.includes(s)){ W.zeichen = s; fundText(); leuchten(z); klang(); if(W.lehre) return lehreEnde(true); }
    else if(W.lehre){
      if(z.length < 8) return; if(++W.lehre.n > 2) return lehreEnde(false);
      W.halme.forEach(q => q.da = true); W.sachen.forEach(q => q.weg = false); W.fund = {...ZLEER, staub:0}; W.gold = []; malWiese(); fundText(); $('wtext').textContent = "Almost! The grass is growing back. Trace the whole circle without lifting your finger."; return;
    }
  }
  if(W.halme.filter(q => q.da).length < W.halme.length*.06) wieseFertig();
};
$('gras').addEventListener('pointerup', los); $('gras').addEventListener('pointercancel', los);
function leuchten(z){
  const V = W, t0 = performance.now(), funken = Array.from({length:22}, () => ({...zufall(z), v:20+Math.random()*45, s:Math.random()*6}));
  (function malen(t){
    const a = Math.min(1,(t-t0)/1900), g = V.gl; g.clearRect(0,0,V.b,V.h); if(a >= 1 || W !== V) return; g.globalAlpha = Math.sin(a*Math.PI); g.lineJoin = g.lineCap = 'round';
    for(const [w,f] of [[26,'#ffd36a55'],[13,'#ffd36a'],[5,'#fffbe6']]){ g.strokeStyle = f; g.lineWidth = w; g.beginPath(); z.forEach((p,i) => i ? g.lineTo(p.x,p.y) : g.moveTo(p.x,p.y)); g.closePath(); g.stroke(); }
    g.fillStyle = '#fff3b0'; funken.forEach(f => { g.beginPath(); g.arc(f.x+Math.sin(a*8+f.s)*9, f.y-f.v*a*2, 3, 0, 7); g.fill(); }); g.globalAlpha = 1; requestAnimationFrame(malen);
  })(t0);
}
async function wieseFertig(vonSelbst=false){
  if(W.fertig) return; W.fertig = true; if(W.lehre){ W.lehre = null; W.gl.clearRect(0,0,W.b,W.h); } W.halme.forEach(q => q.da = false); W.sachen.forEach(s => { if(!s.weg) ernte(s, vonSelbst); }); malWiese();
  await warte(W.zeichen ? 1500 : W.gold.length ? 1100 : 500); klang();
  if(W.unkraut){
    const f = W.fund; st.ing.kraut += f.kraut; st.ing.pilz += f.pilz; st.staub += f.staub*8; const w = f.wermut ? finde('wermut', f.wermut) : ''; raeume(W.unkraut);
    return fenster(`<div class="blatt"><h2>All clean!</h2>${bild('laub')}<p>Hidden in the weeds were ${w ? w+', ' : ''}${f.kraut} moonwort, ${mal(f.pilz,"Forest Mushroom","Forest Mushrooms")} and ${f.staub*8} magic dust.</p>${W.gold.length ? `<p class="fund">${bild('gold'+W.gold[0])} Golden finds count three times!</p>` : ''}<button class="haupt" data-a="zu">Continue</button></div>`, nachSpiel);
  }
  if(st.tut === 1){
    st.ing.kraut += W.fund.kraut; st.ing.pilz += W.fund.pilz; st.staub += W.fund.staub*8; st.zaehl.wiesen++; fange('teich'); st.tut = 2; sichern();
    return fenster(`<div class="blatt"><h2>A Strange Frog</h2>${bild('teich')}<p>A Pond Frog is sitting between the stalks. A glowing bud blooms on its back.</p><p>“You do look odd,” the witch murmurs. “You aren’t in any of my books.”</p><p>She decides to take it with her and study it.</p><button class="haupt" data-a="zu">Take it along</button></div>`, tutorial);
  }
  const doppelt = (st.wirkt.ernte ? 2 : 1)*beuteMal(), m = W.zeichen === 'kreis' ? st.zst.kreis : 0, f = W.fund, k = ausbeute(f.kraut,m)*doppelt, p = ausbeute(f.pilz,m)*doppelt, s = ausbeute(f.staub*8,m)*doppelt, mehr = ['sonne','tau','farn'].filter(z => f[z]).map(z => finde(z, (z === 'farn' ? f[z] : ausbeute(f[z],m))*doppelt)), geerntet = st.wirkt.ernte; delete st.wirkt.ernte; st.zaehl.wiesen++; st.ing.kraut += k; st.ing.pilz += p; st.staub += s;
  let extra = (mehr.length ? `<p>Plus ${mehr.join(" and ")}.${f.farn ? " <b>A fern blossom!</b> They say it blooms on one single night only." : ''}</p>` : '')+(geerntet ? "<p>The Harvest Potion has doubled your loot.</p>" : '')+glueck(.05);
  if(W.zeichen === 'salz'){ const n = st.zst.salz, farn = n > 4 && !nacht() && Math.random() < .3; extra += `<p>The salt has fetched what usually only grows ${nacht() ? "by day" : "at night"}: <b>${finde(nacht() ? 'sonne' : 'tau', n*doppelt)}</b>${farn ? ` and ${finde('farn', doppelt)}` : ''}!</p>`; }
  if(W.zeichen === 'stern'){
    if(Math.random() < st.zst.stern*.2){ const d = zufall([...VERSCHENKT,'motte']); st.lager[d] = (st.lager[d]||0)+1; extra += `<p>The star has uncovered something rare: <b>${WARE[d].n}</b>!</p>`; }
    else extra += "<p>The star fades. This time there was nothing rare in the grass.</p>";
  }
  const fr = Math.random() < .25 ? eichenfrosch() : null; if(fr) extra += `<p>A frog hops out of the grass: ${fange(fr)}</p>`;
  fenster(`<div class="blatt"><h2>The Meadow Is Mown</h2>${fundBild(fr || 'kraut')}<p>${k} moonwort, ${p} forest mushrooms and ${s} magic dust${m ? `, ${m*20}% more thanks to the circle` : ''}.</p>${W.gold.length ? `<p class="fund">${bild('gold'+W.gold[0])} Picked by hand: <b>${mal(W.gold.length,"golden find","golden finds")}</b> at three times the amount!</p>` : ''}${extra}<button class="haupt" data-a="zu">Continue</button></div>`, weiterGehen);
}

/* ---------- Hexenhaus: Galerie und Werkstatt ---------- */
const TEILE = ["Skull", "Spine", "Front legs", "Hind legs"], knochen = id => TEILE.map((_,i) => !!st.knochen[id]?.[i]), zahlK = id => knochen(id).filter(Boolean).length;
function haus(){
  const voll = Object.keys(FOSSIL).filter(id => zahlK(id) === 4).length;
  fenster(kopf("In the Witch’s House") + `<img class="stube" src="${stube()}" alt="A cosy parlour with a stove, a workbench and picture frames"><div class="liste">
  <button class="ware" data-a="museum" data-id="0">${bild(st.filin ? 'uhuschlaf' : 'knochen')}<span>${st.filin ? "Museum" : "Gallery of Prehistoric Frogs"}<small>${st.filin ? "A ladder leads up into the treetop" : `${voll} of ${Object.keys(FOSSIL).length} skeletons complete`}</small></span></button>
  <button class="ware" data-a="werkstatt">${bild('holz')}<span>Workshop<small>Build decorations from planks</small></span><b>have ${st.bretter}</b></button>
  <button class="ware" data-a="schrank">${bild('hexe')}<span>Wardrobe<small>Change clothes, sew and carve</small></span></button>${tierArten().length ? `<button class="ware" data-a="tiere"><img src="${tierBild(st.tiere.wer, false, st.tiere.kost[st.tiere.wer])}" alt=""><span>Pets<small>Who keeps the witch company, and what they are called</small></span></button>` : ''}${besitzt('beet') || Object.keys(st.kbuch).length ? `<button class="ware" data-a="kraeuterbuch">${bild('silberfarn')}<span>Herb book<small>${Object.keys(PFLANZE).filter(kenntPflanze).length} of ${Object.keys(PFLANZE).length} ornamental plants discovered</small></span></button>` : ''}${st.moor.buch ? `<button class="ware" data-a="zuchtbuch">${bild('zuchtbuch')}<span>The Breeding Book<small>The last chapter is missing</small></span></button>` : ''}</div><p class="reihe">${[['musik',"Music"],['klang',"Sounds"]].map(([k,n]) => `<button data-a="stumm" data-id="${k}" aria-pressed="${!stumm[k]}">${n}: ${stumm[k] ? "off" : "on"}</button>`).join('')}</p>${echt ? '' : "<p class=\"reihe\"><button data-a=\"spielstand\">Back up your game</button><button data-a=\"probe\">Watch the intro</button></p><p class=\"reihe\">"+[['de',"Deutsch"],['en',"English"]].map(([k,n]) => `<button data-a="sprache" data-id="${k}" lang="${k}" aria-pressed="${k === window.SPRACHE}">${n}</button>`).join('')+'</p>'}`, teich);
}
function rahmen(id){
  const F = FOSSIL[id], n = zahlK(id), da = knochen(id);
  fenster(kopf(n ? F.n : "Unknown") + `<div class="blatt"><img class="bilderrahmen" src="${skelett(id,da)}" alt="Skeleton, ${n} of 4 parts">${n === 4 ? `<p><b>Lived ${F.wann}, ${F.wo}</b></p><p>${F.txt}</p>` : `<p>Still missing: ${TEILE.filter((_,i) => !da[i]).join(', ')}.</p><p>It only reveals its story once the skeleton is complete.</p>`}</div><button data-a="museum" data-id="0">Back to the museum</button>`, teich);
}
const kannBauen = k => !zuViele(k) && st.bretter >= WARE[k].bretter && zuchtReicht({s:WARE[k].staub || 0, z:WARE[k].mat || {}});
// Eine einmal offene Kategorie bleibt offen. Weihnachten gilt nur im Dezember
const KATZU = {spiel:() => st.bretter || st.siege, hexe:() => st.siege, unheim:() => st.moor.pfad, tief:() => st.hoehle.da, pflanzen:() => Object.keys(st.kbuch).length, andenken:() => false, weihnacht:() => istDezember()};
const katOffen = f => f === 'weihnacht' ? istDezember() : !!(st.kat[f] || !KATZU[f] || KATZU[f]() || KATEGORIE[f].k.some(besitzt));
function katPruefen(){ // meldet, was neu dazugekommen ist
  const erste = !Object.keys(st.kat).length, neu = Object.keys(KATEGORIE).filter(f => KATZU[f] && f !== 'weihnacht' && !st.kat[f] && katOffen(f)); neu.forEach(f => st.kat[f] = 1);
  return erste || !neu.length ? '' : `New ${neu.length > 1 ? "decoration categories" : "decoration category"}: ${reihung(neu.map(f => KATEGORIE[f].n))}`;
}
let werkKat = 'garten'; const baubar = f => KATEGORIE[f].k.filter(k => WARE[k].bretter), zuViele = k => WARE[k].max && besitzt(k) >= WARE[k].max;
function werkstatt(text='', f){
  const kats = Object.keys(KATEGORIE).filter(f => baubar(f).length && (f !== 'weihnacht' || istDezember())); if(kats.includes(f)) werkKat = f; if(!kats.includes(werkKat)) werkKat = 'garten';
  const auf = katOffen(werkKat), karte = k => WARE[k].tief && !st.hoehle.da ? WARE[k].umriss ? `<div class="ware umriss">${bild(k)}<span>Something special<small>${WARE[k].umriss}</small></span></div>` : '' : `<button class="ware" data-a="zimmere" data-id="${k}" ${kannBauen(k) ? '' : 'disabled'}>${bild(k)}<span>${WARE[k].n}<small>${zuViele(k) ? `More than ${WARE[k].max} ${WARE[k].max > 1 ? "aren’t available" : "isn’t needed"}.` : WARE[k].txt}${st.lager[k] ? ` ${st.lager[k]} in storage.` : ''}</small>${WARE[k].mat ? `<span class="zts">${zeigeZutaten(WARE[k].mat)}</span>` : ''}</span><b>${mal(WARE[k].bretter,"plank","planks")}${WARE[k].staub ? `<br>${WARE[k].staub} dust` : ''}</b></button>`;
  fenster(kopf("Workshop") + `<p role="status">${text || `You have ${mal(st.bretter,"plank","planks")}. You get more from tree stumps.`}</p><div class="kats">${kats.map(f => `<button data-a="werkkat" data-id="${f}" aria-pressed="${f === werkKat}" class="${katOffen(f) ? '' : 'zu'}">${katOffen(f) ? KATEGORIE[f].n : '? ? ?'}</button>`).join('')}</div>${st.klotz || Object.keys(FIGUR).some(k => figurAn(k) || besitzt(FIGUR[k].w)) ? `<button class="ware ${st.klotz ? 'haupt' : ''}" data-a="schnitzbank">${bild('klotz')}<span>Carving Bench<small>${figurZeit() || "Turn a block into a figurine with a special effect."}</small></span><b>${mal(st.klotz,"block","blocks")}</b></button>` : ''}${werkKat === 'weihnacht' ? "<p>These pieces are only available until 31 December. Whatever you build is yours to keep.</p>" : ''}<div class="liste">${auf ? baubar(werkKat).map(karte).join('') : `<p>You don’t know these building plans yet. ${KATEGORIE[werkKat].zu}</p>`}</div><button data-a="haus">Back to the parlour</button>`, teich);
}
/* ---------- Schnitzen ---------- Umriss mit dem Finger nachfahren. Je genauer, desto länger wirkt die Figur */
const figurZeit = () => Object.keys(FIGUR).filter(figurAn).map(k => k === 'muhme' ? "Aunty Figurine: ready for the next moor trip" : `${WARE[FIGUR[k].w].n}: still ${dauer(Math.ceil((st.figur[k]-Date.now())/6e4))}`).join(', ');
/* Was gerade wirkt, als kleine Uhren oben am Bildrand: Figuren und Blutmond laufen ab, Tränke und die Muhmenfigur gelten einmal */
const uhrzeit = ms => { const s = Math.max(0, Math.ceil(ms/1000)), z = n => String(n).padStart(2,'0'); return s >= 3600 ? `${Math.floor(s/3600)}:${z(Math.floor(s/60)%60)}:${z(s%60)}` : `${Math.floor(s/60)}:${z(s%60)}`; };
const wirktGerade = () => [
  ...(blut() ? [['blutmond', (1-uhr(spielzeit()).p)*SPIELTAG, "Blood Moon: Rare frogs turn up twice as often, and plants grow much faster. Every deal in the moor counts double."]] : []),
  ...Object.keys(FIGUR).filter(figurAn).map(k => [FIGUR[k].w, k === 'muhme' ? 0 : st.figur[k]-Date.now(), `${WARE[FIGUR[k].w].n}: ${FIGUR[k].t}`]),
  ...Object.keys(TRANK).filter(k => st.wirkt[k]).map(k => ['t_'+k, 0, `${TRANK[k].n}: ${TRANK[k].txt}`])];
let buffZeichen = '';
function buffs(){
  const B = $('buffs'), a = ['teich','wild','karte'].includes(bild1) && !bauen && st.tut >= FERTIG ? wirktGerade() : [], key = bild1+a.map(x => x[0]); B.hidden = !a.length;
  if(key !== buffZeichen){ buffZeichen = key; B.className = bild1; B.innerHTML = a.map(([b,ms],i) => `<button data-a="buff" data-id="${i}">${bild(b)}<b></b></button>`).join(''); }
  a.forEach(([,ms,t],i) => { const X = B.children[i], u = ms ? uhrzeit(ms) : '1×'; if(X.lastChild.textContent !== u) X.lastChild.textContent = u; X.setAttribute('aria-label', t); });
}
setInterval(buffs, 1000);
function schnitzbank(){
  fenster(kopf("Carving Bench") + `<p role="status">You have ${mal(st.klotz,"Carving Block","Carving Blocks")}. With luck, you will find one inside a tree stump.</p>${figurZeit() ? `<p><b>Active now.</b> ${figurZeit()}</p>` : ''}<div class="liste">${Object.entries(FIGUR).filter(([,F]) => !F.moor || st.moor.pfad).map(([k,F]) => `<button class="ware" data-a="schnitze" data-id="${k}" ${st.klotz ? '' : 'disabled'}>${bild(F.w)}<span>${WARE[F.w].n}<small>${F.t}${F.moor ? '' : " Lasts 40 to 60 minutes."}</small></span><b>1 block</b></button>`).join('')}</div><p>Afterwards, you can place the figurine by the pond as decoration.</p><button data-a="werkstatt">Back</button>`, teich);
}
async function schnitze(k){
  const F = FIGUR[k]; if(!F || st.klotz < 1 || F.moor && !st.moor.pfad) return; danach = null; dlg.close();
  const m = await mini({}, `Carve: ${WARE[F.w].n}`, "Trace the dashed line with your finger. Take your time and it will be more precise.", [F.w]); if(!m) return;
  const {b,hoch,g,I} = m, G = Math.min(b*.8, hoch*.78), x0 = (b-G)/2, y0 = (hoch-G)/2, E = document.createElementNS('http://www.w3.org/2000/svg','path'); E.setAttribute('d', F.d);
  const N = 140, L = E.getTotalLength(), P = Array.from({length:N}, (_,i) => { const q = E.getPointAtLength(L*i/N); return {x:x0+q.x/100*G, y:y0+q.y/100*G, da:0}; }), NAH = 24; let alt = null, gut = 0, weg = 0, still = 0, spaene = [], fertig = 0;
  m.stand = () => ({P, gut, weg, fertig});
  const linie = (von, bis, zu) => { g.moveTo(P[von].x, P[von].y); for(let i=von+1;i<=bis;i++) g.lineTo(P[i%N].x, P[i%N].y); if(zu) g.closePath(); };
  m.tick = dt => {
    const f = m.finger; still = Math.max(0, still-dt);
    if(f && !fertig){
      const a = alt || f, s = Math.max(1, Math.ceil(Math.hypot(f.x-a.x,f.y-a.y)/6)); // auch bei schnellen Zügen keine Lücken
      for(let i=1;i<=s;i++){ const x = a.x+(f.x-a.x)*i/s, y = a.y+(f.y-a.y)*i/s, d = P.map(q => Math.hypot(q.x-x,q.y-y)), nah = Math.min(...d), w = alt ? Math.hypot(f.x-a.x,f.y-a.y)/s : 0;
        if(nah < NAH) P.forEach((q,j) => { if(d[j] < NAH*.8) q.da = 1; }); weg += w; gut += w*(nah < 9 ? 1 : nah < NAH ? 1-(nah-9)/(NAH-9)*.7 : 0);
        if(w && nah < NAH && Math.random() < .5) spaene.push({x, y, vx:(Math.random()-.5)*160, vy:-60-Math.random()*120, t:.7, w:Math.random()*6}); }
      if(alt && Math.hypot(f.x-a.x,f.y-a.y) > 1 && !still){ still = .26; laut('schael'); }
    }
    alt = f && {...f}; const da = P.filter(q => q.da).length/N;
    if(!fertig && da > .97){ fertig = .001; klang(); $('mtext').textContent = "Done! The rest of the block falls away."; }
    if(fertig && (fertig += dt) > 1.7 && !m.aus){ m.aus = true; return figurFertig(k, weg ? gut/weg : 0); }
    spaene.forEach(q => { q.t -= dt; q.x += q.vx*dt; q.y += q.vy*dt; q.vy += 500*dt; }); spaene = spaene.filter(q => q.t > 0);
    g.fillStyle = '#4a3a63'; g.fillRect(0,0,b,hoch); g.fillStyle = '#7a5236'; g.fillRect(0,y0+G*.94,b,hoch); strich(g,'#2c2140',4,() => { g.moveTo(0,y0+G*.94); g.lineTo(b,y0+G*.94); });
    const k2 = Math.min(1, fertig*1.4), r = G*.06; g.save(); g.globalAlpha = 1-k2; g.translate(0, k2*k2*60); g.fillStyle = '#c99a68'; g.lineJoin = 'round'; strich(g,'#2c2140',5,() => { g.rect(x0-r,y0-r,G+2*r,G+2*r); g.fill(); });
    for(let i=0;i<7;i++) strich(g,'#a8784f',2.4,() => { const x = x0+G*(i+.5)/7; g.moveTo(x,y0-r+8); g.quadraticCurveTo(x+(i%2 ? 9 : -9),y0+G*.5,x,y0+G+r-8); });
    g.lineCap = 'round'; g.setLineDash([3,11]); strich(g,'#2c2140',5,() => linie(0,N,true)); g.setLineDash([]);
    for(const [w,c] of [[15,'#5f3f33'],[8,'#f0d2a4']]) strich(g,c,w,() => { for(let i=0;i<N;i++) if(P[i].da && P[(i+1)%N].da) linie(i,i+1); });
    g.restore(); if(k2){ g.globalAlpha = k2; g.drawImage(I[F.w], x0-G*.02, y0-G*.02, G*1.04, G*1.04*68/66); g.globalAlpha = 1; }
    g.fillStyle = '#f0d2a4'; spaene.forEach(q => { g.save(); g.translate(q.x,q.y); g.rotate(q.w+q.t*9); g.fillRect(-6,-2,12,4); g.restore(); });
    $('mstand').textContent = `${Math.min(100, Math.round(da/.97*100))} % carved${weg > 40 ? `, accuracy ${Math.round(gut/weg*100)} %` : ''}`;
  };
}
function figurFertig(k, genau){
  M = null; const F = FIGUR[k], min = 40+Math.round(20*Math.min(1, Math.max(0,genau))); if(st.klotz < 1) return teich(); st.klotz--; st.lager[F.w] = (st.lager[F.w]||0)+1;
  if(k === 'muhme') st.figur.muhme++; else st.figur[k] = Math.max(Date.now(), st.figur[k])+min*6e4; sichern(); if(k === 'muhme') laut('macht');
  fenster(`<div class="blatt"><h2>${WARE[F.w].n}</h2>${bild(F.w)}<p>${genau > .85 ? "Every cut is perfect. The witch proudly blows away the shavings." : genau > .6 ? "A little crooked, but carved with a lot of feeling." : "Rather lopsided. That is exactly what makes it special."}</p><p>${F.t}</p>${k === 'muhme' ? '' : `<p>It lasts for <b>${mal(min,"minute","minutes")}</b>.</p>`}<p>The figurine is now in your storage.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, teich);
}
function zimmere(k){ const n = WARE[k]?.bretter; if(!n || !kannBauen(k) || !katOffen(WARE[k].kat) || WARE[k].tief && !st.hoehle.da) return; st.bretter -= n; st.staub -= WARE[k].staub || 0; for(const z in WARE[k].mat) st.ing[z] -= WARE[k].mat[z]; st.lager[k] = (st.lager[k]||0)+1; sichern(); klang(); werkstatt(`${WARE[k].n} is finished and in your storage. You have ${mal(st.bretter,"plank","planks")} left.`); }

/* ---------- Professor Filin und sein Museum ---------- */
const funde = () => Object.values(st.fund).reduce((a,b) => a+b, 0), leseBar = () => H().seiten > H().gelesen && H().lese !== HEUTE()+1; // lese: Tag der letzten Seite + 1, damit 0 „noch nie“ heißt
const ABSCHNITT = [{n:"Skeletons", lohn:"3 magic crystals"}, {n:"Fossils", lohn:"the ammonite medallion", art:'fossil'}, {n:"Crystals", lohn:"3 magic crystals", art:'kristall'}];
const abschnittVoll = i => i ? fundArt(ABSCHNITT[i].art).every(k => st.museum[k]) : Object.keys(FOSSIL).every(id => zahlK(id) === 4);
const FILINWORT = [["“Hoo! A guest! Now where did I put my … ah, they are on my beak.”","“Welcome, welcome! Please don’t sit on the skeleton.”","“You are just in time. Or too late. Which century is it?”"],
  ["“That book … I have read it three times. I have slept badly ever since. During the day.”","“Science needs curiosity. But not only curiosity.”"],
  ["“I have put the pages in order. I wish I had put them in the wrong order.”","For a long time he says nothing. Then he straightens his spectacles."],
  ["“It has to be kept, you know. So that nobody can say they didn’t know.”","“Your frogs look happy. That isn’t in any of their reports.”"]];
const filinWort = () => zufall(FILINWORT[H().gelesen > 14 ? 3 : H().gelesen > 9 ? 2 : H().gelesen > 4 ? 1 : 0]);
function uhu(text=''){
  const n = funde(), h = H(), offen = h.seiten-h.gelesen;
  fenster(kopf("Professor Filin") + `<div class="vogel uhu">${bild('uhu')}<p role="status">${text || filinWort()}</p></div>
  <div class="liste"><button class="ware ${n ? 'haupt' : ''}" data-a="vorlegen" ${n ? '' : 'disabled'}>${bild(n ? Object.keys(st.fund).find(k => st.fund[k]) : 'knochen')}<span>Show your finds<small>${n ? "He identifies them and pays you in magic dust." : "He gladly takes bones, fossils and crystals."}</small></span><b>${n ? `have ${n}` : ''}</b></button>
  ${filinFeder() ? `<button class="ware haupt" data-a="federzeigen">${bild('schwfeder')}<span>Show the black feather<small>${st.fall.tag ? HEUTE() < st.fall.tag ? "He is still thinking. Come back the next night." : "He looks at you as if he had been waiting for you." : "Perhaps he knows who it belongs to."}</small></span></button>` : ''}
  ${h.seiten ? `<button class="ware ${leseBar() ? 'haupt' : ''}" data-a="entziffern" ${leseBar() ? '' : 'disabled'}>${bild('buch15')}<span>Decipher a book page<small>${leseBar() ? "He is already cleaning his spectacles." : offen ? "“One page per night. My eyes!”" : h.seiten < SEITEN ? "Some pages are still missing. They are hidden in the Crystal Cave." : "The book is complete."}</small></span><b>${offen ? `have ${offen}` : ''}</b></button>` : ''}
  ${h.gelesen ? `<button class="ware" data-a="berichte">${bild('buch15')}<span>Leaf through the book<small>${h.gelesen} of ${SEITEN} reports</small></span></button>` : ''}
  <button class="ware" data-a="museum" data-id="0">${bild('uhuschlaf')}<span>Walk through the museum<small>${Object.keys(st.museum).length + Object.keys(FOSSIL).reduce((s,id) => s+zahlK(id), 0)} of ${Object.keys(FUND).length + 4*Object.keys(FOSSIL).length} pieces</small></span></button></div>
  <p>The magpie is asleep further down the tree. She opens at sunrise, in about ${mal(Math.ceil((1-uhr(spielzeit()).p)*SPIELTAG/6e4),"minute","minutes")}.</p>`, teich);
}
// Alles auf einmal: Neues kommt ins Museum, Doppeltes kauft er
function vorlegen(){
  if(!nacht() || !st.filin || !funde()) return; const neu = [], doppelt = []; let s = 0;
  for(const [k,n] of Object.entries(st.fund)) for(let i=0;i<n;i++){
    if(k === 'knochen'){ const fehlt = Object.keys(FOSSIL).flatMap(id => knochen(id).map((da,i) => da ? null : [id,i]).filter(Boolean)); if(!fehlt.length){ s += 25; doppelt.push("a bone"); continue; } const [id,t] = zufall(fehlt), q = knochen(id); q[t] = true; st.knochen[id] = q; s += 30; neu.push(['knochen', `<b>${TEILE[t]}</b> of ${FOSSIL[id].n}`, zahlK(id) === 4 ? "The skeleton is complete!" : `${zahlK(id)} of 4 bones.`]); }
    else if(st.museum[k]){ s += Math.ceil(FUND[k].staub/2); doppelt.push(FUND[k].n); } else { st.museum[k] = 1; s += FUND[k].staub; neu.push([k, `<b>${FUND[k].n}</b>`, FUND[k].txt]); }
  }
  st.fund = {}; st.staub += s; let lohn = '';
  ABSCHNITT.forEach((A,i) => { if(st.voll >> i & 1 || !abschnittVoll(i)) return; st.voll |= 1<<i; if(i === 1) st.schrank.push('medaillon'); else st.kristall += 3; lohn += `<p class="fund">${i === 1 ? `<img src="${kleidUri('hals','medaillon')}" alt="">` : bild('kristall')} The “${A.n}” section is complete! He hands you <b>${A.lohn}</b>.${i === 1 ? " It now hangs in your wardrobe." : ''}</p>`; });
  sichern(); laut('eule'); klang();
  fenster(kopf("Professor Filin") + `<div class="vogel uhu">${bild('uhu')}<p role="status">${neu.length ? "“Let me see, let me see! Hoo, why, this is … wait, where is my magnifying glass?”" : "“I already have one of those. But it is a very pretty one!”"}</p></div>${neu.length ? `<div class="liste">${neu.map(([k,n,t]) => `<div class="rezept">${bild(k)}<div>${n}<small>${t}</small></div></div>`).join('')}</div>` : ''}${doppelt.length ? `<p>Duplicates: ${reihung(doppelt)}. He buys them from you.</p>` : ''}<p>He pays you <b>${s} magic dust</b> in total.</p>${lohn}<div class="reihe"><button class="w" data-a="laden">Back</button><button class="haupt w" data-a="museum" data-id="${neu[0] ? neu[0][0] === 'knochen' ? 0 : FUND[neu[0][0]].art === 'fossil' ? 1 : 2 : 0}">To the museum</button></div>`, teich);
}
// Ausstellungsstücke auf drei Brettern, in Prozent des 360 × 420 großen Bildes: [Mitte, Standhöhe]
const PLATZ = [[76,116],[166,116],[182,212],[282,212],[82,308],[176,308]];
function museum(i){
  i = st.filin ? Math.max(0, Math.min(2, +i || 0)) : 0; const dunkel = nacht(), A = ABSCHNITT[i], ids = i ? fundArt(A.art) : Object.keys(FOSSIL), hab = i ? ids.filter(k => st.museum[k]).length : ids.reduce((s,id) => s+zahlK(id), 0);
  fenster(kopf(st.filin ? "Museum" : "Gallery") + (st.filin ? `<div class="drei">${ABSCHNITT.map((a,j) => `<button data-a="museum" data-id="${j}" aria-pressed="${i === j}">${a.n}</button>`).join('')}</div>` : '') + `<div class="museum" data-nr="${i}"><img class="wand" src="${museumsbild(dunkel)}" alt="A room in a hollow treetop, its walls made of leaves">${ids.map((k,j) => { const [x,y] = PLATZ[j], da = i ? st.museum[k] : zahlK(k); return `<button data-a="${i ? 'exponat' : 'rahmen'}" data-id="${k}" class="${i ? '' : 'skelett'} ${da ? '' : 'fehlt'}" style="left:${x/3.6}%;bottom:${100-y/4.2}%" aria-label="${da ? i ? FUND[k].n : FOSSIL[k].n : "Not found yet"}"><img src="${i ? bildUri(k) : skelett(k,knochen(k))}" alt="">${da ? '' : '<b>?</b>'}</button>`; }).join('')}${st.filin ? `<img class="wache" src="${bildUri(dunkel ? 'uhu' : 'uhuschlaf')}" alt="${dunkel ? "Professor Filin" : "Professor Filin Is Asleep"}">` : ''}</div>
  <p>${i ? `${hab} of ${ids.length} pieces` : `${hab} of ${ids.length*4} bones`}${st.voll >> i & 1 ? ". This section is complete!" : st.filin ? `. Once everything is here, you get ${A.lohn}.` : ". Bones are hidden in old stones."}</p>${st.filin && !dunkel ? "<p>Professor Filin is asleep. He accepts new finds at night.</p>" : ''}<div class="reihe">${H().gelesen ? "<button data-a=\"berichte\">Read the book</button>" : ''}<button data-a="${dunkel && st.filin ? 'laden' : 'haus'}">${dunkel && st.filin ? "To Professor Filin" : "Back to the parlour"}</button></div>`, teich);
}
function exponat(k){ const F = FUND[k]; if(!F) return; const da = st.museum[k], i = F.art === 'fossil' ? 1 : 2; fenster(kopf(da ? F.n : "Unknown") + `<div class="blatt exponat ${da ? '' : 'fehlt'}">${bild(k)}<p>${da ? F.txt : i === 1 ? "Something like this might be hidden in a brittle wall in the Crystal Cave." : "Something like this might grow in a geode in the Crystal Cave."}</p></div><button data-a="museum" data-id="${i}">Back to the museum</button>`, teich); }
// Zur Seite wischen: nächste Abteilung oder nächster Bericht
let gewischt2 = null;
dlg.addEventListener('pointerdown', e => { const b = e.target.closest(".museum,.bericht"); gewischt2 = b && e.isPrimary ? {b, id:e.pointerId, x:e.clientX, y:e.clientY} : null; });
addEventListener('pointercancel', () => gewischt2 = null);
addEventListener('pointerup', e => { const w = gewischt2; gewischt2 = null; if(!w || e.pointerId !== w.id || !w.b.isConnected) return; const x = e.clientX-w.x; if(Math.abs(x) < 50 || Math.abs(x) < 1.6*Math.abs(e.clientY-w.y)) return; gehalten = Date.now(); const n = +w.b.dataset.nr+(x < 0 ? 1 : -1);
  if(w.b.classList.contains('museum')){ if(st.filin && n >= 0 && n < 3) museum(n); } else if(n > 0 && n <= H().gelesen) berichte(n); });
/* Die Forschungsberichte: ▒ ist ein Tintenfleck, ** steht für Unterstrichenes */
const KAPITEL = ["Curiosity","The Numbers","The Price"], BERICHT = [
  ["Where we found it","Rush","Beneath the slope of thorns, a cave ▒. The walls glow by themselves, blue and ▒. No fire, no warmth, only a ▒ like bees. Willow didn’t want to go in. The three of us did.","We will be back."],
  ["Snail on crystal","Mould","Placed a snail on the largest crystal for three ▒. Its shell now has twice as many ▒, it ought to be ancient. It eats and crawls like a ▒ animal.","It ages, but it doesn’t grow old."],
  ["A thought","Murmur","What a snail can do, we ▒ too. No more grey hair, no more counting ▒. Whoever understands the stone need not die. Willow ▒ that this is no reason. We think it is the only one.","three votes in favour, one ▒."],
  ["Choice of animals","Rush","Mice can’t stand the ▒. Birds ▒ after an hour. But frogs transform anyway: first egg, then ▒, then legs. Their bodies know how to become someone else.","forty frogs caught and ▒."],
  ["No. 1, tree frog","Mould","Two nights in the ▒ light. In the morning a leaf grows from its head. It is real, it has ▒ and shimmers in the dark. The frog seems ▒. We baked a cake.","It works!"],
  ["No. 12","Murmur","▒ doubled. No. 12 now has four eyes. It blinks with all of them, but never ▒. One of them ▒ me, even while the others are asleep.","We carry on."],
  ["No. 19, fire-bellied toad","Mould","The spots on its belly glow like ▒. The cage is charred. Water doesn’t help, it only ▒. Willow made it a bed of wet ▒. That was not in the plan.","usable. Future cages to be made of ▒."],
  ["No. 31","Rush","Sings the same ▒ notes every night. The other cages ▒. Murmur wants it to stop. We hung a cloth ▒. It goes on singing underneath.","Seal ears with wax. Ours."],
  ["Stock","Rush","Of forty frogs, ▒ are as hoped. Seven have become ▒. I have crossed out the remaining numbers. Whatever ▒ goes into the river at the end of the cave.","The water carries it away."],
  ["Note in the margin","different handwriting","It doesn’t carry it away. It carries it **on**. I ▒ the river. It rises as a source and feeds every ▒ in this forest. Down there swim ▒ that already have leaves growing on them. They are alive.","I won’t tell the others. W▒"],
  ["No. 40","Murmur","The last one. Small, ▒, unremarkable. Looked at us today as if it knew our ▒. There was an old deer skull in its cage, it sleeps ▒. Willow secretly brings it ▒.","It is the right one."],
  ["No. 40, second attempt","Mould","All crystals on ▒. It has been growing for three nights and won’t stop. The skull is now ▒ head. Until the evening I ▒ its eyes. Then I stopped.","It doesn’t bleed. It doesn’t ▒. It only looks at us."],
  ["No. 40","Handwriting barely recognisable","Door ▒. Lock not broken but **unlocked**. All ▒ empty. It didn’t flee, it tore a ▒ into the air and walked through. It was ▒ behind it.","Who had the key?"],
  ["Verdict","Rush, Mould, Murmur","Willow has ▒. She says she opened the cages because somebody had to. Whoever ▒ frogs like that shall be one herself. We placed her in the ▒. It half worked. Then she ran, with a ▒ in her hand.","We no longer speak her name."],
  ["Last entry","Rush","The cave is ▒. The river has taken shards of the crystals with it, they will turn up all over the ▒. Someday somebody will find them, take them for a ▒ and place them on an altar. Next to a ▒.","Then it will all begin again."]];
const KLECKS = ['M3 12Q2 4 10 5Q16 1 22 5Q30 2 36 7Q46 5 45 13Q47 20 38 20Q32 25 25 20Q18 24 12 20Q3 21 3 12Z','M2 13Q5 3 15 6Q22 0 28 6Q40 3 46 11Q48 19 38 19Q33 21 30 19Q24 27 18 20Q8 23 2 13Z','M4 11Q8 2 17 5Q27 3 33 6Q44 5 46 14Q42 22 33 19Q28 22 22 20Q14 25 10 19Q1 18 4 11Z'];
const klecks = n => { const w = 44+n*17%34; return `<svg class="klecks" viewBox="0 -3 49 34" preserveAspectRatio="none" style="width:${w}px" role="img" aria-label="illegible"><path d="${KLECKS[n%3]}" fill="#2b2338"/><path d="M${14+n*7%20} 18q1 7 -1 ${8+n%5}q-3 1 -3 -2q2 -4 1 -8Z" fill="#2b2338"/><circle cx="${n*11%48}" cy="${n%2 ? 27 : -1}" r="${1.4+n%3*.7}" fill="#2b2338"/><circle cx="${(n*23+9)%50}" cy="${n%2 ? 0 : 26}" r="1.1" fill="#2b2338"/><path d="M10 9Q18 6 27 9" stroke="#5a4f70" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`; };
function berichtBlatt(n){ let q = n*5; const t = s => s.replace(/\*\*(.+?)\*\*/g,'<u>$1</u>').replace(/▒([.,:!?]?)/g, (_,z) => `<span class="kl">${klecks(q++)}${z}</span>`), [titel,wer,text,e] = BERICHT[n-1];
  return `<div class="bericht k${Math.ceil(n/5)}" data-nr="${n}"><small>Chapter ${Math.ceil(n/5)}: ${KAPITEL[Math.ceil(n/5)-1]}</small><h3>${titel}</h3><small>${n === 10 || n === 13 ? wer : "Entered by "+wer}</small><p>${t(text)}</p><p><b>Result:</b> ${t(e)}</p><i class="rand"></i><b class="nr">${n}</b></div>`; }
function berichte(n){
  const da = H().gelesen; n = Math.max(1, Math.min(da, +n || da)); if(!da) return;
  fenster(kopf("The Dusty Book") + berichtBlatt(n) + `<div class="blattern2"><button data-a="berichte" data-id="${n-1}" ${n > 1 ? '' : 'disabled'} aria-label="Previous report">‹</button><span>${n} of ${SEITEN}</span><button data-a="berichte" data-id="${n+1}" ${n < da ? '' : 'disabled'} aria-label="Next report">›</button></div><button data-a="${nacht() && st.filin ? 'laden' : 'museum'}" data-id="0">Back</button>`, teich);
}
const LESEWORT = ["“Handwriting like crow’s feet. I am insulting nobody, I know crows.”","“Most interesting! And a little … well. Most interesting.”","“Three votes in favour. I should have liked to hear the fourth.”","“Forty frogs. They write it down like a shopping list.”","“Cake. They baked a cake.”","“Go on? Are you sure? … Good. I’ll hold the page, you hold the lamp.”","“Wet moss. So somebody in that house had a heart.”","He starts humming a tune without noticing and stops in fright.","“Crossed out,” he says. Then for a long time he says nothing more.","“This is a different hand. Quite different ink. Just look how it trembles.”","He reads the page twice. Then he puts it down very carefully.","Filin takes off his spectacles and cleans them. They weren’t dirty at all.","“Who had the key,” he murmurs. “I think we both know that.”","“Half,” he says quietly. “It half worked.”","He closes the book. “Tell me … what exactly is that glowing on your altar?”"];
function entziffern(){
  const h = H(); if(!nacht() || !st.filin || !leseBar()) return; const n = ++h.gelesen; h.lese = HEUTE()+1; sichern(); laut('schael'); if(n > 9) setTimeout(() => laut('macht'), 500);
  fenster(kopf(`Report ${n}`) + berichtBlatt(n) + `<div class="vogel uhu">${bild('uhu')}<p role="status">${LESEWORT[n-1]}</p></div>${weiterKnopf(n < SEITEN ? "One page per night" : "To the pond")}`, n < SEITEN ? () => { teich(); if(!dlg.open) uhu(); } : teich);
}
const wahrFilm = [['wahr0',"At home the witch stands before her altar for a long time.",'','mond','tief'],['wahr1',"She knows this glow. She had just never asked where it came from.",'','macht'],['wahr2',"“I did the same thing,” she whispers. “I put you on the stone.”"],['wahr3',"But nobody runs away. One after another they sit down beside her. There are no cages here. Everyone is here because they want to stay.",'','gesang','teich']];

/* ---------- Hochbeete, Zierpflanzen und Kräuterbuch ---------- */
let beetNr = -1, saat = [], beetGezeigt = '';
const beete = () => st.put.filter(d => d.id === 'beet'), beetReif = d => d.saat && beetStand(d.saat, !!st.moor.pfad).reif <= spielzeit();
// 0 leer, 1 Keim, 2 Staude, 3 reif
const beetStufe = d => { if(!d.saat) return 0; const {reif} = beetStand(d.saat, !!st.moor.pfad), j = spielzeit(); return j >= reif ? 3 : (j-d.saat.t)/(reif-d.saat.t) > .4 ? 2 : 1; };
const beetSchluessel = () => beete().map(beetStufe).join('');
const ernteBild = d => { const S = beetStand(d.saat, !!st.moor.pfad); return S.art || zbild(d.saat.a); };
function beetBau(d){
  const n = beetStufe(d), b = [null,'spross','staude'][n] || n && ernteBild(d);
  return `<button class="deko zst beet s${n}" data-c="${d.c}" data-a="${bauen?'':'beet'}" data-id="${d.c}" aria-label="Raised bed, ${["empty","something is sprouting","something is growing","ready to harvest"][n]}" style="${pos(d.c,.98,-.12)}height:${zelle}px;z-index:${zeile(d.c)+3}"><img src="${bildUri(ansicht(d).n)}" alt="">${n ? (n > 2 && !(d.saat.b && d.saat.b !== d.saat.a) ? [22,50,78] : n > 2 ? [50] : [26,72]).map(x => `<img class="saat" src="${bildUri(b)}" alt="" style="left:${d.s > 2 ? 50+(x-50)*.45 : x}%">`).join('') : ''}${n > 2 ? '<i class="punkt"></i>' : ''}</button>`;
}
const kenntPflanze = k => st.kbuch[k] || st.kbuch[k+'r'];
function beetTippen(c){ const d = st.put.find(x => x.id === 'beet' && x.c === +c); if(!d) return; beetNr = d.c; if(beetReif(d)) return ernteBeet(d); saat = []; beetBlatt(); }
function beetBlatt(text=''){
  const d = st.put.find(x => x.id === 'beet' && x.c === beetNr); if(!d) return teich();
  const zumBuch = "<button data-a=\"kraeuterbuch\">Herb book</button>", y = dlg.open ? dlg.scrollTop : 0;
  if(d.saat){
    const B = d.saat, S = beetStand(B, !!st.moor.pfad), min = Math.max(1, Math.ceil((S.reif-spielzeit())/6e4)), kreuz = B.b && B.b !== B.a;
    return fenster(kopf("Raised Bed") + `<div class="blatt">${bild(beetStufe(d) > 1 ? 'staude' : 'spross')}<p>${text || (kreuz ? `${ZUTAT[B.a].n} and ${ZUTAT[B.b].n} are growing around each other here. What might come of it?` : `<b>${ZUTAT[B.a].n}</b> is growing here. You will get ${S.n}.`)}</p><p>About <b>${mal(min,"minute","minutes")}</b> to go, even while the game is closed.</p>${blut() ? "<p>In the light of the blood moon everything grows much faster.</p>" : ''}${B.n ? "<p>The soil is well watered.</p>" : ''}</div><div class="reihe">${zumBuch}${B.n ? '' : "<button class=\"haupt w\" data-a=\"giessen\">Water it (saves 30 minutes)</button>"}</div>`, teich);
  }
  const [a, b] = saat, art = a && b && kreuzung(a,b), uebrig = k => st.ing[k]-saat.filter(x => x === k).length;
  fenster(kopf("Raised Bed") + `<p role="status">${!a ? "Two spots are free. Tap what you would like to plant." : !b ? `One ${ZUTAT[a].n === "Forest Mushrooms" ? "mushroom" : "herb"} on its own gives 3. With a second one of the same kind you get 6. Next to a <b>different</b> one, something entirely new grows.` : art ? kenntPflanze(art) ? `This will become: <b>${PFLANZE[art].n}</b>.` : "You have never planted these together. Something pretty is sure to grow!" : `That gives 6 × ${ZUTAT[a].n}.`}</p>
  <div class="beetplatz">${[0,1].map(i => saat[i] ? `<button data-a="saat" data-id="-${i}" aria-label="Take ${ZUTAT[saat[i]].n} out again">${bild(zbild(saat[i]))}</button>` : '<span></span>').join('')}</div>
  <div class="tasche">${BEETKRAUT.map(k => `<button data-a="saat" data-id="${k}" ${saat.length < 2 && uebrig(k) > 0 ? '' : 'disabled'}>${bild(zbild(k))}${ZUTAT[k].n}<small>have ${uebrig(k)}</small></button>`).join('')}</div>
  <p>Takes ${art ? '90' : '60'} minutes, ${art ? '60' : '30'} with watering.</p><div class="reihe">${zumBuch}<button class="haupt w" data-a="pflanzen" ${a ? '' : 'disabled'}>Plant</button></div>`, teich);
  dlg.scrollTop = y;
}
function saatWahl(x){ if(x[0] === '-') saat.splice(+x[1],1); else if(saat.length < 2 && BEETKRAUT.includes(x) && st.ing[x] > saat.filter(k => k === x).length) saat.push(x); laut('rupf'); beetBlatt(); }
function pflanzen(){
  const d = st.put.find(x => x.id === 'beet' && x.c === beetNr), [a, b] = saat; if(!d || d.saat || !a || saat.some(k => st.ing[k] < saat.filter(x => x === k).length)) return;
  saat.forEach(k => st.ing[k]--); d.saat = {a, ...(b && {b}), t:spielzeit()}; saat = []; sichern(); laut('plumps'); beetBlatt("Pressed down firmly! Now it only needs time.");
}
function giessen(){ const d = st.put.find(x => x.id === 'beet' && x.c === beetNr); if(!d?.saat || d.saat.n) return; d.saat.n = spielzeit(); sichern(); laut('wasser'); if(beetReif(d)){ dlg.close(); teich(); return notiz("That was just what it needed! The bed is ready to harvest."); } beetBlatt("The soil slurps audibly. That did it good."); }
function ernteBeet(d){
  const S = beetStand(d.saat, !!st.moor.pfad), k = d.saat.a; delete d.saat;
  if(!S.art){ const t = finde(k, S.n+ast(st.baum,'bluete',2)); sichern(); laut('rupf'); setTimeout(() => laut('fund'),180); teich(); return notiz(`Harvested: ${t}.`); }
  const neu = !st.kbuch[S.art], rot = !(S.art in PFLANZE), grund = rot ? S.art.slice(0,-1) : S.art; st.lager[S.art] = (st.lager[S.art]||0)+1; st.kbuch[S.art] = 1; sichern(); laut('rupf');
  if(!neu){ setTimeout(() => laut('fund'),180); teich(); return notiz(`${WARE[S.art].n} harvested. It is in your storage under “Decorate”.`); }
  setTimeout(() => laut(rot ? 'glitzer' : 'lohn'),200);
  fenster(`<div class="blatt"><h2>${WARE[S.art].n}</h2>${bild(S.art)}<p>${rot ? "The blood moon has transformed it. You won’t find a red like that anywhere else." : "Nothing like this has ever bloomed here! The witch writes it straight into her <b>herb book</b>."}</p><p>${rot ? WARE[S.art].txt : PFLANZE[grund].txt}</p><p>You will find it under “Decorate” and can put it up.</p><button class="haupt" data-a="zu">How lovely!</button></div>`, teich);
}
function kraeuterbuch(){
  const da = Object.keys(PFLANZE).filter(kenntPflanze).length, rot = Object.keys(PFLANZE).filter(k => st.kbuch[k+'r']).length;
  fenster(kopf("Herb book") + `<p>${da} of ${Object.keys(PFLANZE).length} ornamental plants discovered${rot ? `, ${rot} of them in blood moon red as well` : ''}. They grow when two different herbs share a raised bed.</p><div class="liste">${Object.keys(PFLANZE).map(k => { const P = PFLANZE[k], kennt = kenntPflanze(k); return `<div class="ware pflanze ${kennt ? '' : 'umriss'}">${bild(k)}<span>${kennt ? P.n : "Unknown"}<small>${kennt ? `${P.txt}<br>${P.p.map(z => ZUTAT[z].n).join(" and ")}` : P.tipp}</small></span>${st.moor.pfad || st.kbuch[k+'r'] ? `<img class="${st.kbuch[k+'r'] ? '' : 'leer'}" src="${bildUri(k+'r')}" alt="${st.kbuch[k+'r'] ? "Red variety found" : "Red variety still missing"}">` : ''}</div>`; }).join('')}</div>`, teich);
}

/* ---------- Haustiere ---------- */
const tierArten = () => Object.keys(TIER).filter(a => st.tiere.da[a]), tierRuht = () => nacht() && !blut();
const tierLinks = () => { const w = app.clientWidth, px = hexeOrt*w; return px+(hausOrt > hexeOrt && px > 36 ? -34 : 44); };
function gastOrt(){ const G = $('gast'); if(G) G.style.left = `calc(${hausOrt*100}% + ${hausOrt*app.clientWidth > 40 ? -34 : 88}px)`; }
// Wer sich noch nicht getraut hat: abends die Katze, am Tag der Rabe, wenn etwas glitzert
const gastDa = () => st.tut < FERTIG || st.frogs.length < 4 ? '' : nacht() ? st.tiere.da.katze ? '' : 'katze' : !st.tiere.da.rabe && st.put.some(d => LOCKT.includes(d.id)) ? 'rabe' : '';
function tierZeigen(){
  const T = st.tiere, X = $('tier'), G = $('gast'), a = T.wer, g = gastDa(); X.hidden = !a; $('schlaefer').innerHTML = tierArten().filter(x => x !== a).map(x => `<span class="${x}"><i>${bild('arm')}</i><img src="${tierBild(x, true, T.kost[x])}" alt=""></span>`).join('');
  if(a){ X.innerHTML = `<img src="${tierBild(a, tierRuht(), T.kost[a])}" alt="">${T.fund ? '<b>!</b>' : ''}${tierRuht() && !T.fund ? '<i>z z z</i>' : ''}`; X.dataset.art = a; X.setAttribute('aria-label', T.fund ? T.name[a]+" has something for you" : "Stroke "+T.name[a]); if(!X.classList.contains('geht')){ X.style.transition = 'none'; X.style.left = tierLinks()+'px'; } }
  G.hidden = !g; if(g){ G.dataset.a = 'gast'; G.dataset.id = g; G.setAttribute('aria-label', g === 'katze' ? "A strange cat" : "A strange raven"); G.innerHTML = `<img src="${tierBild(g)}" alt="">`; gastOrt(); }
}
function tierLauf(ms, links){ const X = $('tier'); if(!X || X.hidden || tierRuht()) return; X.classList.toggle('links', links); X.classList.add('geht'); X.style.transition = `left ${ms}ms linear .25s`; X.style.left = tierLinks()+'px'; }
// Jeden Morgen kann das Begleittier etwas gefunden haben; es wartet, bis man es abholt
function tierMorgen(){ const T = st.tiere; if(echt || !T.wer || nacht() || T.tag === HEUTE()) return; T.tag = HEUTE(); if(!T.fund){ const F = T.fund = tierFund(T.wer); if(F && ast(st.baum,'bluete',7)) for(const k of ['n','bretter','staub']) if(F[k]) F[k] *= 2; } sichern(); }
const herzen = X => { X.insertAdjacentHTML('beforeend', '<span class="herzen"><i></i><i></i><i></i></span>'); const h = X.lastElementChild; setTimeout(() => h.remove(), 1500); };
function tierTippen(){
  const T = st.tiere, a = T.wer, X = $('tier'), n = T.name[a]; if(!a) return; const F = T.fund;
  if(F){
    T.fund = null; let t; if(F.z) t = finde(F.z, F.n); else if(F.bretter){ st.bretter += F.bretter; t = mal(F.bretter,"plank","planks"); } else if(F.staub){ st.staub += F.staub; t = `${F.staub} magic dust`; } else { neuerKnochen(); t = "an ancient bone"; }
    sichern(); laut('fund'); laut(TIER[a].laut); teich(); herzen($('tier')); return notiz({katze:`${n} puts something at your feet: ${t}.`, hund:`${n} has dug something up: ${t}!`, rabe:`${n} dropped in on the magpie: ${t}. Shh!`}[a]);
  }
  laut(TIER[a].laut); herzen(X); if(tierRuht()) return notiz(`${n} is asleep. You stroke very gently.`);
  notiz(zufall({katze:[`${n} purrs and pretends nothing is happening.`,`${n} offers you a chin to scratch.`,`${n} blinks very slowly.`], hund:[`${n} wags so hard that the whole dog wobbles.`,`${n} puts a paw on your shoe.`,`${n} loves you very, very much.`], rabe:[`${n} tilts its head and goes “krrk”.`,`${n} tugs at your sleeve.`,`${n} checks whether you have anything shiny with you.`]}[a]));
}
// Der Hund sitzt auf einem freien Fleck und bleibt dort den ganzen Tag
function hundPlatz(X){
  const frei = c => c >= 0 && !X.hind.some(h => h.c === c) && !X.wuchs.some(([a,w]) => w === c || a === 'tanne' && spalte(w,WILDBREIT) === spalte(c,WILDBREIT) && zeile(w) >= zeile(c) && zeile(w) < zeile(c)+3);
  if(X.hund === undefined || !frei(X.hund)){ const n = WILDBREIT*STUECK; X.hund = Array.from({length:n}, (_,i) => (i*61+HEUTE()*17) % n).find(c => frei(c) && zeile(c) > 1 && zeile(c) < 7 && spalte(c,WILDBREIT) > 5 && spalte(c,WILDBREIT) < 16 && X.boden[c] === '.') ?? 10; }
  return X.hund;
}
function gastTippen(a){
  if(st.tiere.da[a]) return; const T = st.tiere, B = (t, knopf, geht) => `${t}<div class="reihe"><button class="w" data-a="zu">Later</button><button class="haupt w" data-a="aufnehmen" data-id="${a}" ${geht ? '' : 'disabled'}>${knopf}</button></div>`;
  laut(TIER[a].laut);
  fenster(`<div class="blatt"><h2>${{katze:"A Shadow with Eyes", hund:"A Whimper in the Ferns", rabe:"Someone Is Watching You"}[a]}</h2><img src="${tierBild(a)}" alt="">${a === 'katze' ? T.abend === HEUTE()+1 ? "<p>She washes herself thoroughly and doesn’t look over even once. The bowl is empty.</p><p>She will surely come back tomorrow evening.</p><button class=\"haupt\" data-a=\"zu\">Good night</button>" : B(["<p>A black cat is sitting next to the witch’s house. She looks hungry but would never admit it.</p>","<p>There she is again. This time she is sitting a little closer to the door.</p>","<p>She is waiting already. When she sees you, she stretches as if she were only here by chance.</p>"][Math.min(2,T.futter)]+`<div class="zts mitte">${zeigeZutaten({pilz:2})}</div>`, "Put out mushroom soup", st.ing.pilz >= 2)
    : a === 'hund' ? B(`<p>A small brown dog is sitting among the ferns. There is a <b>thorn</b> in his paw, and he doesn’t dare to step on it.</p><p>A healing potion would close the wound. You have ${mal(st.trank,"Healing Potion","healing potions")}.</p>`, "Pull out the thorn and give a potion", st.trank > 0)
    : B(`<p>A raven sits on the bank and doesn’t take his eyes off your glittering decorations. Then he looks at you. Then at the decorations again.</p><p>Perhaps he would take a handful of <b>magic dust</b> instead? You have ${st.staub.toLocaleString('en-GB')}.</p>`, "Hold out 30 dust", st.staub >= 30)}</div>`, teich);
}
function aufnehmen(a){
  const T = st.tiere; if(T.da[a]) return;
  if(a === 'katze'){ if(st.ing.pilz < 2 || T.abend === HEUTE()+1) return; st.ing.pilz -= 2; T.abend = HEUTE()+1; T.futter++; if(T.futter < 3){ sichern(); laut('schluck'); dlg.close(); teich(); return notiz(T.futter < 2 ? "She eats it all up and disappears without a word." : "She eats, and just once she brushes against your leg."); } }
  else if(a === 'hund'){ if(st.trank < 1) return; st.trank--; } else if(a === 'rabe'){ if(st.staub < 30) return; st.staub -= 30; } else return;
  T.da[a] = 1; T.name[a] = TIER[a].name; T.wer = a; T.tag = HEUTE(); sichern(); klang(); laut(TIER[a].laut); namenBlatt(a, true);
}
function namenBlatt(a, neu){
  fenster(`<div class="blatt"><h2>${neu ? {katze:"She Is Staying!", hund:"He won’t leave your side any more", rabe:"He Is Staying!"}[a] : "A New Name"}</h2><img src="${tierBild(a, false, st.tiere.kost[a])}" alt=""><p>${neu ? {katze:"On the third evening she simply strolls in through the door, as if she had always lived here.", hund:"He puts his paw down carefully, then once more, and then he runs around you three times.", rabe:"He takes the dust from your hand very gently. Then he settles on your hat."}[a]+' '+TIER[a].txt+'</p><p>' : ''}What is ${TIER[a].artikel} called?</p><input id="tiername" maxlength="14" autocomplete="off" spellcheck="false" aria-label="Name" value="${st.tiere.name[a]}"><button class="haupt" data-a="taufe" data-id="${a}">That is ${a === 'katze' ? "her" : "his"} name</button></div>`, teich);
}
function taufe(a){ if(!st.tiere.da[a]) return; if(!$('tiername')) return namenBlatt(a); st.tiere.name[a] = tierName($('tiername').value) || TIER[a].name; sichern(); laut(TIER[a].laut); dlg.close(); teich(); notiz(`Welcome, ${st.tiere.name[a]}!`); }
function begleite(a){ const T = st.tiere; if(!T.da[a] || T.wer === a) return; T.wer = a; T.tag = Math.max(T.tag, HEUTE()); sichern(); laut(TIER[a].laut); tiere(`${T.name[a]} is keeping you company now.`); } // der heutige Fund ist schon vergeben
function tiere(text=''){
  const T = st.tiere; fenster(kopf("Pets") + `<p role="status">${text || "One pet keeps the witch company, the others doze by the house."}</p><div class="liste">${Object.keys(TIER).map(a => T.da[a] ? `<div class="aufgabe tierkarte"><img src="${tierBild(a, false, T.kost[a])}" alt=""><span><b>${T.name[a]}</b><small>${TIER[a].txt}</small><span class="reihe"><button data-a="begleite" data-id="${a}" aria-pressed="${T.wer === a}">${T.wer === a ? "Keeps you company" : "Take it along"}</button><button data-a="tierschrank" data-id="${a}">Put on</button><button data-a="taufe" data-id="${a}">Rename</button></span></span></div>` : `<div class="aufgabe tierkarte umriss"><img src="${tierBild(a)}" alt=""><span><b>Not found yet</b><small>${{katze:"In the evenings something rustles next to the witch’s house.", hund:"Someone whimpers in the Wilds now and then.", rabe:"He likes everything that glitters. Put something like that up at the pond."}[a]}</small></span></div>`).join('')}</div><button data-a="haus">Back to the parlour</button>`, teich);
}
// Im Kleiderschrank hängen auch Kostüme. Einmal genäht, passen sie allen Tieren
let tierDran = '';
const schrankWer = wer => tierArten().length ? `<div class="kats"><button data-a="schrank" aria-pressed="${!wer}">Witch</button>${tierArten().map(a => `<button data-a="tierschrank" data-id="${a}" aria-pressed="${wer === a}">${st.tiere.name[a]}</button>`).join('')}</div>` : '';
const hatZ = z => Object.entries(z).every(([k,n]) => st.ing[k] >= n);
function tierSchrank(a){
  Q = null; if(st.tiere.da[a]) tierDran = a; a = st.tiere.da[tierDran] ? tierDran : tierArten()[0]; if(!a) return schrank(); tierDran = a; const T = st.tiere, y = dlg.open ? dlg.scrollTop : 0;
  fenster(kopf("Wardrobe") + schrankWer(a) + `<div class="blatt"><img src="${tierBild(a, false, T.kost[a])}" alt="${T.name[a]}"></div><p>There is one spot each on the head, neck and back.</p><div class="liste">${T.kost[a] ? "<button class=\"ware\" data-a=\"kostuem\" data-id=\"\"><span></span><span>No costume at all<small>Just as nature made them</small></span><b>Take off</b></button>" : ''}${Object.keys(TIERKLEID).filter(k => T.schrank.includes(k) || !TIERKLEID[k].wn || istDezember()).map(k => { const da = T.schrank.includes(k), an = T.kost[a]?.[TIERKLEID[k].s] === k; return `<button class="ware" data-a="kostuem" data-id="${k}" aria-pressed="${an}" ${da || hatZ(TIERKLEID[k].z) ? '' : 'disabled'}><img src="${kostuemUri(k)}" alt=""><span>${TIERKLEID[k].n}${da ? `<small>${TIERPLATZ[TIERKLEID[k].s]}, fits every pet</small>` : `<span class="zts">${zeigeZutaten(TIERKLEID[k].z)}</span>${TIERKLEID[k].wn ? "<small>Only until 31 December</small>" : ''}`}</span><b>${an ? "Take off" : da ? "Put on" : "Sew"}</b></button>`; }).join('')}</div>`, teich);
  dlg.scrollTop = y;
}
function kostuem(k){
  const T = st.tiere, a = tierDran; if(!T.da[a]) return;
  if(!k){ delete T.kost[a]; sichern(); return tierSchrank(a); } const K = TIERKLEID[k]; if(!K) return;
  if(!T.schrank.includes(k)){ if(!hatZ(K.z) || K.wn && !istDezember()) return; return beginne(`Sew ${K.n}`, 'tierschrank', [...handgriffe(K.z).slice(0,2), naehNaht], kostuemFertig, k); }
  const W = T.kost[a] ??= {}; if(W[K.s] === k) delete W[K.s]; else W[K.s] = k; if(!Object.keys(W).length) delete T.kost[a];
  sichern(); laut(TIER[a].laut); tierSchrank(a);
}
function kostuemFertig(){
  const k = Q.id, K = TIERKLEID[k], T = st.tiere, a = tierDran; Q = null; if(T.schrank.includes(k) || !hatZ(K.z)) return tierSchrank(a);
  for(const z in K.z) st.ing[z] -= K.z[z]; T.schrank.push(k); (T.kost[a] ??= {})[K.s] = k; sichern(); klang(); setTimeout(() => laut(TIER[a].laut), 500);
  fenster(`<div class="blatt"><h2>${K.n}</h2><img src="${tierBild(a,false,T.kost[a])}" alt=""><p>Finished! ${T.name[a]} turns around once and is visibly proud.</p><p>The costume fits all your pets.</p><div class="reihe"><button class="w" data-a="tierschrank">To the wardrobe</button><button class="haupt w" data-a="zu">Done</button></div></div>`, teich);
}

/* ---------- Teleskop, Sternschnuppen und Sternenbuch ---------- */
const nachtNr = () => HEUTE()+1, schauFrei = () => klar() && st.sterne.nacht !== nachtNr();
const bisKlar = () => { const {tag, p} = uhr(spielzeit()); let n = tag; while(!klarTag(n) || n === tag && p >= .5) n++; return Math.ceil(((n+.5)*SPIELTAG-spielzeit())/6e4); };
const dauer = min => min < 60 ? mal(min,"minute","minutes") : `${Math.floor(min/60)} h ${min%60} min`;
function teleskop(){
  const S = st.sterne, frei = schauFrei();
  fenster(kopf("Telescope") + `<div class="blatt">${bild(blut() ? 'blutmond' : 'teleskop')}<p>${frei ? "The sky is clear and full of stars. In less than two breaths something bright darts past." : klar() ? "You have already seen everything that falls tonight. The stars are standing still now." : blut() ? "The red moon outshines everything. Not a single star is showing tonight." : nacht() ? "Too many clouds. You see nothing but grey, and once, briefly, an owl." : "By day, what you mostly see through the telescope is the magpie’s tree. She waves."}</p>${frei ? '' : `<p>The next clear starry night begins in about ${dauer(bisKlar())}.</p>`}<p class="fund">${bild('sternstaub')} <b>${S.staub}</b> stardust</p></div><div class="reihe"><button class="w ${frei ? '' : 'haupt'}" data-a="sternbuch">Star book (${S.fertig} of ${STERNBILD.length})</button>${frei ? "<button class=\"haupt w\" data-a=\"schnuppen\">Catch shooting stars</button>" : ''}</div>`, teich);
}
const SCHAUZEIT = 50;
async function schnuppen(){
  if(!schauFrei()) return teleskop(); danach = null; dlg.close(); const nr = nachtNr(), gaeste = zufall2(st.frogs).slice(0,3); let punkte = 0, zahlG = 0;
  const ende = () => { if(m.aus) return; m.aus = true; M = null; st.sterne.nacht = nr; st.sterne.staub += punkte; sichern(); klang(); fenster(`<div class="blatt"><h2>${punkte ? "Got it!" : "A Quiet Sky"}</h2>${bild('sternstaub')}<p>${zahlG ? `You caught <b>${mal(zahlG,"Shooting Star","Shooting Stars")}</b>. That makes ${punkte} stardust.` : "This time they were all faster than you. It was lovely all the same."}</p><p>Your frogs have made a wish. They won’t tell what it is.</p><div class="reihe"><button class="w" data-a="zu">Good night</button><button class="haupt w" data-a="sternbuch">To the star book</button></div></div>`, teich); };
  const m = await mini(null, "Shooting Stars", "Swipe across the shooting stars before they burn out.", gaeste.map(id => formName(id)), () => ende()); if(!m) return;
  const {b,hoch,g} = m, sterne = Array.from({length:70}, () => [Math.random()*b, Math.random()*hoch*.84, .6+Math.random()*1.5, Math.random()*6]), fall = [], funken = []; let zeit = 0, naechste = .7, vor = null;
  const fang = s => { if(s.weg) return; s.weg = true; zahlG++; punkte += (s.gold ? 4 : 1)+ast(st.baum,'bluete',5); laut(s.gold ? 'gold' : 'stern'); $('mstand').textContent = `${punkte} stardust`; for(let i=0;i<(s.gold ? 18 : 9);i++) funken.push({x:s.x, y:s.y, vx:(Math.random()-.5)*190, vy:(Math.random()-.5)*190, t:.7, f:s.gold ? '#ffd36a' : '#cfe4ff'}); };
  const pruefe2 = (a, p) => fall.forEach(s => { const L = (p.x-a.x)**2+(p.y-a.y)**2, t = L ? Math.max(0,Math.min(1,((s.x-a.x)*(p.x-a.x)+(s.y-a.y)*(p.y-a.y))/L)) : 0; if(Math.hypot(s.x-a.x-t*(p.x-a.x), s.y-a.y-t*(p.y-a.y)) < 36) fang(s); });
  m.ab = p => { vor = p; pruefe2(p,p); }; m.stand = () => ({fall, zeit, punkte});
  m.tick = dt => {
    zeit += dt; if(m.finger){ if(vor) pruefe2(vor, m.finger); vor = m.finger; } else vor = null;
    if(zeit < SCHAUZEIT-1.5 && (naechste -= dt) <= 0){ naechste = .9+Math.random()*1.3; const r = Math.random() < .5 ? 1 : -1, v = 150+Math.random()*110; fall.push({x:r > 0 ? b*(-.05+Math.random()*.6) : b*(.45+Math.random()*.6), y:hoch*(-.02+Math.random()*.32), vx:r*v*.8, vy:v*.62, t:1.7+Math.random()*.7, gold:Math.random() < .14}); }
    const G = g.createLinearGradient(0,0,0,hoch); G.addColorStop(0,'#120f30'); G.addColorStop(.7,'#2b2a5e'); G.addColorStop(1,'#4a4680'); g.fillStyle = G; g.fillRect(0,0,b,hoch);
    g.save(); g.translate(b*.5,hoch*.4); g.rotate(-.75); const W = g.createLinearGradient(0,-hoch*.16,0,hoch*.16); W.addColorStop(0,'#b9a8ff00'); W.addColorStop(.5,'#b9a8ff38'); W.addColorStop(1,'#b9a8ff00'); g.fillStyle = W; g.fillRect(-hoch,-hoch*.16,hoch*2,hoch*.32); g.restore(); g.fillStyle = '#fff6d8';
    for(const [x,y,r,f] of sterne){ g.globalAlpha = .55+.4*Math.sin(zeit*1.4+f); g.beginPath(); g.arc(x,y,r,0,7); g.fill(); } g.globalAlpha = 1; g.lineCap = 'round';
    for(const s of fall){ s.t -= dt; s.x += s.vx*dt; s.y += s.vy*dt; if(s.weg || s.t <= 0) continue; const a = Math.min(1, s.t*2.2), f = s.gold ? '#ffd36a' : '#e4f0ff'; for(let i=0;i<6;i++){ g.globalAlpha = a*(.5-i*.075); strich(g,f,(s.gold ? 7 : 5)-i*.8,() => { g.moveTo(s.x-s.vx*i*.05,s.y-s.vy*i*.05); g.lineTo(s.x-s.vx*(i+1)*.05,s.y-s.vy*(i+1)*.05); }); }
      g.globalAlpha = a; g.fillStyle = f; const r = (s.gold ? 13 : 9)*(1+.15*Math.sin(zeit*14)); g.beginPath(); for(let i=0;i<10;i++){ const w = i*.6283+zeit*2, q = i%2 ? r*.45 : r; g.lineTo(s.x+Math.cos(w)*q, s.y+Math.sin(w)*q); } g.closePath(); g.fill(); }
    for(let i=fall.length;i--;) if(fall[i].weg || fall[i].t <= 0) fall.splice(i,1);
    for(let i=funken.length;i--;){ const q = funken[i]; if((q.t -= dt) <= 0){ funken.splice(i,1); continue; } q.x += q.vx*dt; q.y += q.vy*dt; g.globalAlpha = q.t/.7; g.fillStyle = q.f; g.beginPath(); g.arc(q.x,q.y,2.6,0,7); g.fill(); } g.globalAlpha = 1;
    if(m.finger){ g.globalAlpha = .35; strich(g,'#fff',3,() => g.arc(m.finger.x,m.finger.y,30,0,7)); g.globalAlpha = 1; }
    g.fillStyle = '#1f2b2c'; g.beginPath(); g.moveTo(0,hoch); g.lineTo(0,hoch*.93); g.quadraticCurveTo(b*.5,hoch*.86,b,hoch*.93); g.lineTo(b,hoch); g.fill();
    gaeste.forEach((id,i) => { const w = Math.min(74,b*.19), x = b*(gaeste.length > 1 ? .2+i*.6/(gaeste.length-1) : .5)-w/2; maleFrosch(g, id, x, hoch*.915-w*.8+Math.sin(zeit*1.6+i*2)*1.6, w, w*.92); });
    g.fillStyle = '#ffffff30'; g.fillRect(0,hoch-5,b,5); g.fillStyle = '#ffd36a'; g.fillRect(0,hoch-5,b*Math.max(0,1-zeit/SCHAUZEIT),5);
    if(zeit > SCHAUZEIT) ende();
  };
}
// Das Sternbild als Himmelsausschnitt: gezogene Linien leuchten, der nächste Stern blinkt
function sternSvg(i, linien, tippbar){
  const B = STERNBILD[i], P = B.p, einmal = P.map((q,j) => [q,j]).filter(([q],k) => P.findIndex(r => r[0] === q[0] && r[1] === q[1]) === k), ziel = tippbar ? P[linien+1] : null;
  return `<svg class="sternfeld" viewBox="0 0 100 100" role="img" aria-label="${B.n}, ${linien} of ${P.length-1} lines"><path d="M0 0H100V100H0Z" fill="#17143a"/>${Array.from({length:30}, (_,k) => `<circle cx="${k*37%100}" cy="${(k*k*3+k*17)%100}" r="${.3+k%3*.18}" fill="#fff" opacity=".5"/>`).join('')}${linien ? `<path d="M${P.slice(0,linien+1).map(q => q.join(' ')).join('L')}" fill="none" stroke="#cfe0ff" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${ziel ? `<path d="M${P[linien].join(' ')}L${ziel.join(' ')}" stroke="#ffd36a" stroke-width=".7" stroke-dasharray="1.6 2.2"/>` : ''}${einmal.map(([[x,y],j]) => { const dran = ziel && x === ziel[0] && y === ziel[1], an = j <= linien || !tippbar; return `<g ${tippbar ? `data-a="linie" data-id="${x},${y}" role="button" aria-label="Star${dran ? ", the next one" : ''}"` : ''} class="${dran ? 'dran' : ''}"><circle cx="${x}" cy="${y}" r="6.5" fill="transparent"/><circle cx="${x}" cy="${y}" r="${an || dran ? 2.1 : 1.5}" fill="${dran ? '#ffd36a' : an ? '#fff' : '#9aa0d8'}"/></g>`; }).join('')}</svg>`;
}
function sternbuch(text=''){
  const S = st.sterne, i = S.fertig, B = STERNBILD[i], y = dlg.open ? dlg.scrollTop : 0;
  fenster(kopf("Star Book") + `<p role="status">${text || (B ? `Connect the stars. Each line costs ${LINIE} stardust.` : "All the constellations are complete. The sky belongs to you a little now.")}</p>${B ? `${sternSvg(i, S.linie, true)}<p class="mitte">${bild('sternstaub')} <b>${S.staub}</b> stardust, ${mal(B.p.length-1-S.linie,"line","lines")} to go</p>` : ''}
  ${i ? `<h3>Your constellations</h3><div class="liste">${STERNBILD.slice(0,i).map((q,j) => `<div class="sternkarte">${sternSvg(j, q.p.length-1)}<div><b>${q.n}</b><small>${q.txt}</small></div></div>`).reverse().join('')}</div>` : ''}<button data-a="teleskop">Back to the telescope</button>`, teich);
  if(text) dlg.scrollTop = y;
}
function linie(q){
  const S = st.sterne, B = STERNBILD[S.fertig]; if(!B) return; const z = B.p[S.linie+1];
  if(q !== z.join(',')) return laut('leer'); if(S.staub < LINIE) return sternbuch("You don’t have enough stardust for that. More will fall in the next clear night.");
  S.staub -= LINIE; S.linie++; laut('stern');
  if(S.linie < B.p.length-1){ sichern(); return sternbuch("The line lights up. On to the next star!"); }
  S.fertig++; S.linie = 0; st.lager[B.lohn] = (st.lager[B.lohn]||0)+1; sichern(); laut('glitzer');
  fenster(`<div class="blatt"><h2>${B.n}</h2>${sternSvg(S.fertig-1, B.p.length-1)}<p>${B.txt}</p><p class="fund">${bild(B.lohn)} Something falls softly into the grass: <b>${WARE[B.lohn].n}</b>! You will find it under “Decorate”.</p><div class="reihe"><button class="w" data-a="sternbuch">To the star book</button><button class="haupt w" data-a="zu">Beautiful</button></div></div>`, teich);
}
setInterval(() => { if(bild1 === 'teich' && !dlg.open && !document.hidden && nacht() && hatDeko('reisig') && Math.random() < (blut() ? .6 : .2)) laut('klapper'); }, 4200);

/* ---------- Hindernisse wegräumen ---------- */
const bonus = id => { const g = gelernt(id); return g.stark || g.neu || g.dritt; }; // ein Ritual hilft auch im Minispiel
const raeume = h => { if(h.loch) H().loch = 1; if(st.tief) st.tief.hind = st.tief.hind.filter(x => x !== h); st.hind = st.hind.filter(x => x !== h); if(st.wild) st.wild.hind = st.wild.hind.filter(x => x !== h); sichern(); };
function raeumeAuf(c){
  const h = imWegSteht(c); if(!h) return;
  if(h.a === 'bau') return bauTuer(h);
  const D = HINDERNIS[h.a], F = FROSCH[D.f]; if(inTief()) tiefZone = zone(h.c);
  if(!st.frogs.includes(D.f)) return fenster(kopf(D.n) + `<div class="blatt">${bild('h_'+h.a)}<p>Only one particular frog can help here: <b>${F.n}</b>.</p><p>${F.wo}</p></div>`);
  ({unkraut:() => wieseAuf(h), fels:() => spielFels(h), stumpf:() => spielStumpf(h), dorn:() => spielDorn(h), quelle:() => spielQuelle(h), geode:() => spielGeode(h), gleis:() => spielLore(h), wand:() => spielWand(h)})[h.a]();
}
function bauTuer(h){
  const min = Math.max(1, Math.ceil((h.bis-Date.now())/6e4));
  fenster(kopf("A Badger’s Den") + `<div class="blatt">${bild('h_bau')}<p>A tunnel leads into the darkness beneath the tree stump. Deep inside glow two red eyes.</p><p>The badger is <b>very strong</b> and fights alone. The den stays open for another ${min} min.</p>${st.run && !inWild() ? "<p>You are still out in another dungeon.</p>" : `<button class="haupt" data-a="hinein" data-id="${h.c}">Go inside</button>`}</div>`);
}
function hinein(c){
  const h = imWegSteht(+c), wild = inWild(); if(!h || h.a !== 'bau' || st.run && !wild) return;
  const los = () => {
    if(!(wild ? st.wild : st).hind.includes(h) || h.bis < Date.now()){ dlg.close(); teich(); return notiz("The den has collapsed in the meantime."); }
    h.drin = true; st.run = {ort:'bau', karte:karteBau(), e:-1, weg:[], hp:wild ? st.run.hp : {}, ladung:wild ? st.run.ladung : 0, pack:wild ? st.run.pack : gepackt()}; sichern(); dlg.close(); karte(); };
  if(wild) los(); else teamwahl("Lantern on and off we go", los); // aus der Wildnis geht es mit dem Team hinein, das gerade dabei ist
}
function neuerKnochen(){ st.fund.knochen = (st.fund.knochen||0)+1; return st.filin ? "An ancient bone! Professor Filin will look at it at night." : "An ancient bone! But whose?"; }

/* Gemeinsamer Rahmen der Minispiele: Zeichenfläche, Zeit und Finger */
let M = null;
// Als fertige Pixel ablegen: Ein SVG mit Zitterfilter berechnet der Browser sonst bei jedem drawImage neu
const PIXEL = {};
// Eigener Frosch in x,y,b,h der Grundzeichnung; Sternformen ragen um ihren größeren Rahmen darüber hinaus
const maleFrosch = (g, id, x, y, b, h) => { const n = formName(id); if(stern(id) < 2) g.drawImage(PIXEL[n],x,y,b,h); else g.drawImage(PIXEL[n],x-.13*b,y-27/92*h,1.26*b,116/92*h); };
const ladeBilder = async a => { await Promise.all(a.map(async n => {
  if(PIXEL[n]) return; const i = new Image(), c = document.createElement('canvas'); i.src = bildUri(n); await i.decode().catch(() => {});
  c.width = i.width || 1; c.height = i.height || 1; if(i.width) c.getContext('2d').drawImage(i,0,0); PIXEL[n] = c; })); return PIXEL; };
async function mini(h, titel, text, bilder, skip){
  zeige('mini'); $('mtitel').textContent = titel; $('mtext').textContent = text; $('mstand').textContent = ''; $('mskip').hidden = !skip; $('mdom').hidden = true; $('mdom').innerHTML = '';
  const m = M = {h, skip, tick(){}}, I = await ladeBilder(bilder); if(M !== m) return null;
  const c = $('mc'), box = $('mbox'), dpr = Math.min(2, devicePixelRatio||1); m.b = box.clientWidth; m.hoch = box.clientHeight; m.dpr = dpr;
  c.width = m.b*dpr; c.height = m.hoch*dpr; m.g = c.getContext('2d'); m.g.setTransform(dpr,0,0,dpr,0,0); m.I = I;
  let t0 = performance.now();
  requestAnimationFrame(function lauf(t){ if(M !== m) return; const dt = Math.min(.04, Math.max(0,(t-t0)/1000)); t0 = t; m.tick(dt); requestAnimationFrame(lauf); });
  return m;
}
const mOrt = e => { const r = $('mc').getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top}; };
$('mc').addEventListener('pointerdown', e => { if(!M || !e.isPrimary) return; e.preventDefault(); try { $('mc').setPointerCapture(e.pointerId); } catch {} M.finger = mOrt(e); M.ab?.(M.finger); });
$('mc').addEventListener('pointermove', e => { if(M && e.isPrimary && (M.finger || e.pointerType === 'mouse')) { const p = mOrt(e); if(M.finger) M.finger = p; M.zeiger = p; } });
const mLos = () => { if(M) M.finger = null; }; $('mc').addEventListener('pointerup', mLos); $('mc').addEventListener('pointercancel', mLos);
function miniraus(){ M = null; teich(); }
function miniskip(){ const m = M; if(m?.skip && !m.aus) m.skip(); }
const DAZU = {fels:['salz',1,2,"Among the splinters you find",'salzkette'], dorn:['beere',2,3,"From the brambles you pick",'beerenkleid'], quelle:['quell',2,3,"You bottle:",'quellkleid']};
function gewonnen(h, titel, b, text){ M = null; const D = DAZU[h.a]; if(D) text += `</p><p>${D[3]} ${finde(D[0], zwischen(D[1],D[2])+traegt(D[4]))}.`; raeume(h); fenster(`<div class="blatt"><h2>${titel}</h2>${fundBild(b)}<p>${text}</p><button class="haupt" data-a="zu">Continue</button></div>`, nachSpiel); }
const strich = (g, f, w, d) => { g.strokeStyle = f; g.lineWidth = w; g.beginPath(); d(); g.stroke(); };

/* Stein: Die Rotbauchunke ätzt ihn mit einem Giftstrahl Schicht für Schicht weg */
async function spielFels(h){
  const gibKnochen = Math.random() < .33;
  const m = await mini(h, "Dissolve the Stone", "Hold the frog and drag it back and forth. Fossils won’t be harmed.", [formName('unke'),'knochen','staub'], () => { st.staub += 10; gewonnen(h, "The Stone Is Gone", 'staub', "You find 10 magic dust."); }); if(!m) return;
  const {b,hoch,g,I,dpr} = m, cx = b/2, R = Math.min(b*.36, hoch*.27), cy = R*1.15+14, z = 9, breit = bonus('unke') ? 27 : 17;
  const ecken = Array.from({length:14}, () => .86+Math.random()*.2), rad = w => { const q = (w/(Math.PI*2)*14+14)%14, i = Math.floor(q), t = q-i; return R*(ecken[i]*(1-t)+ecken[(i+1)%14]*t); };
  const fc = document.createElement('canvas'); fc.width = b*dpr; fc.height = hoch*dpr; const f = fc.getContext('2d'); f.scale(dpr,dpr); f.lineJoin = 'round';
  for(const [k,farbe] of [[1,'#a7a2b8'],[.76,'#8a849c'],[.5,'#655f78']]){ f.beginPath(); for(let i=0;i<=56;i++){ const w = i/56*Math.PI*2, r = rad(w)*k; f.lineTo(cx+Math.cos(w)*r, cy+Math.sin(w)*r); } f.fillStyle = farbe; f.fill(); f.strokeStyle = '#2c2140'; f.lineWidth = k === 1 ? 5 : 2.5; f.stroke(); }
  f.fillStyle = '#7fae58'; for(let i=0;i<9;i++){ const w = -2.6+i*.22, r = rad(w+Math.PI*2)*.95; f.beginPath(); f.ellipse(cx+Math.cos(w)*r, cy+Math.sin(w)*r, 13, 8, w+1.57, 0, 7); f.fill(); }
  strich(f,'#4b465c',2.5,() => { f.moveTo(cx-R*.5,cy-R*.3); f.lineTo(cx-R*.25,cy-R*.05); f.lineTo(cx-R*.4,cy+R*.2); f.moveTo(cx+R*.3,cy-R*.6); f.lineTo(cx+R*.42,cy-R*.2); });
  const zellen = []; for(let y=cy-R*1.1;y<cy+R*1.1;y+=z) for(let x=cx-R*1.1;x<cx+R*1.1;x+=z){ const d = Math.hypot(x-cx,y-cy), q = d/rad(Math.atan2(y-cy,x-cx)+Math.PI*2); if(q < 1.03) zellen.push({x, y, d, hp:q > .76 ? .07 : q > .5 ? .12 : .19}); }
  const ganz = zellen.length, kern = zellen.filter(c => c.d < R*.42); let fx = cx, tropfen = [], zeit = 0;
  m.tick = dt => {
    zeit += dt; const fy = hoch-54, an = m.finger && !m.aus; if(m.finger) fx += Math.max(-520*dt, Math.min(520*dt, m.finger.x-fx)); fx = Math.max(40, Math.min(b-40, fx));
    g.fillStyle = '#5d8a58'; g.fillRect(0,0,b,hoch); g.fillStyle = '#4d7649'; g.fillRect(0,hoch-34,b,34); g.fillStyle = '#6b4a3a'; g.beginPath(); g.ellipse(cx,cy,R*1.16,R*1.1,0,0,7); g.fill();
    g.globalAlpha = 1; const s = R*.62; g.drawImage(gibKnochen ? I.knochen : I.staub, cx-s/2, cy-s*.45, s, s*.95);
    let ziel = -10;
    if(an){
      laut('zisch'); let hit = null; for(const c of zellen) if(c.hp > 0 && Math.abs(c.x-fx) < z*.8 && (!hit || c.y > hit.y)) hit = c;
      if(hit){ ziel = hit.y; f.globalCompositeOperation = 'destination-out';
        for(const c of zellen) if(c.hp > 0 && Math.hypot(c.x-fx,c.y-hit.y) < breit){ c.hp -= dt; if(c.hp <= 0){ laut('brocken'); f.beginPath(); f.arc(c.x,c.y,z*1.05,0,7); f.fill(); } }
        f.globalCompositeOperation = 'source-over'; if(Math.random() < .5) tropfen.push({x:fx, y:hit.y, vx:(Math.random()-.5)*160, vy:-40-Math.random()*90, t:.6}); }
    }
    g.drawImage(fc,0,0,b,hoch);
    if(an){ g.lineCap = 'round'; for(const [w,c] of [[breit*.95,'#3f6b2f'],[breit*.68,'#a5e04a'],[breit*.26,'#eaffb0']]) strich(g,c,w,() => { g.moveTo(fx,fy-20); for(let y=fy-20;y>ziel;y-=14) g.lineTo(fx+Math.sin(y*.07+zeit*22)*2.6, y); g.lineTo(fx,ziel); }); }
    tropfen = tropfen.filter(p => (p.t -= dt) > 0); g.fillStyle = '#c9f27a'; tropfen.forEach(p => { p.vy += 420*dt; p.x += p.vx*dt; p.y += p.vy*dt; g.beginPath(); g.arc(p.x,p.y,4,0,7); g.fill(); });
    maleFrosch(g, 'unke', fx-52, fy-48+(an ? Math.sin(zeit*40)*1.5 : 0), 104, 96);
    const weg = zellen.filter(c => c.hp <= 0).length/ganz; $('mstand').textContent = `${Math.round(weg*100)}% dissolved`;
    if(!m.aus && weg > .6 && kern.filter(c => c.hp > 0).length <= kern.length*.06){
      m.aus = true; laut('bruch'); const s = 15+Math.floor(Math.random()*16); setTimeout(() => { if(M !== m) return; if(gibKnochen) gewonnen(h, "There is something in there!", 'knochen', neuerKnochen()); else { st.staub += s; gewonnen(h, "The Stone Is Gone", 'staub', `Inside it glitter ${s} magic dust.`); } klang(); }, 600);
    }
  };
}

/* Baumstumpf: Der Seefrosch hüpft auf brechenden Ästen hoch und nutzt den Sturz als Wucht */
function stumpfEnde(h, top, bau){
  M = null; const stufe = hoehenStufe(top), B = stumpfBeute(stufe), neu = Math.floor(top/METERPX) > METER(), alt = st.rekord; st.rekord = Math.max(st.rekord, Math.floor(top)); B.bretter += traegt('harzstab')+(ast(st.baum,'bluete',6) ? 2 : 0); st.bretter += B.bretter; st.staub += B.staub;
  const fund = [`${B.bretter} planks`, ...Object.entries(B.ing).map(([k,n]) => finde(k,n)), ...(B.staub ? [`${B.staub} magic dust`] : [])]; let extra = ''; if(B.deko){ const d = zufall(DEKOWARE.filter(k => WARE[k].stufe === 2)); st.lager[d] = (st.lager[d]||0)+1; extra = `<p class="fund">${bild(d)} Something was hanging at the very top: <b>${WARE[d].n}</b>!</p>`; }
  if(++st.klotzpech >= KLOTZPECH || Math.random() < KLOTZGLUECK){ st.klotzpech = 0; st.klotz++; extra += `<p class="fund">${bild('klotz')} Deep in the wood is a flawless <b>Carving Block</b>. Turn it into a figurine in the workshop.</p>`; }
  raeume(h); const wild = inWild(); if(bau) (wild ? st.wild : st).hind.push({a:'bau', c:h.c, bis:wild ? (HEUTE()+1)*SPIELTAG-st.versatz : Date.now()+STD}); sichern();
  fenster(`<div class="blatt"><h2>${bau ? "The Ground Gives Way!" : "The Stump Shatters"}</h2>${bild(bau ? 'h_bau' : 'holz')}${top ? `<p>Height: <b>${Math.floor(top/METERPX)} metres</b>${stufe ? `, ${HOEHENNAME[stufe-1]}` : ''}. ${neu ? alt ? "New record!" : "Your first record!" : `Your record: ${METER()} metres.`}</p>` : ''}<p>You collect: ${fund.slice(0,-1).join(', ')} and ${fund.at(-1)}.</p>${extra}${bau ? "<p>Beneath the roots lies a <b>badger’s den</b>. It stays open "+(wild ? "until morning" : "for an hour")+" if you dare to go in.</p>" : ''}<button class="haupt" data-a="zu">Continue</button></div>`, nachSpiel);
}
async function spielStumpf(h){
  const m = await mini(h, "Smash the Tree Stump", "Drag the frog left and right. Further up, falling leaves carry you, and rotten branches come crashing down.", [formName('see'),'h_stumpf','er_klebt'], () => stumpfEnde(h, 0, false)); if(!m) return;
  const {b,hoch,g,I} = m, G = 1700, V = 790, BODEN = 44, stamm = 30;
  let x = b/2, y = BODEN, vy = V, cam = 0, top = 0, rettung = bonus('see'), phase = 'hoch', wackel = 0, kraft = 0, nach = 0, zielX = b/2, hoechst = 120, seite = 1, aeste = [], brocken = [], naechster = 1.2, benommen = 0, luecke = 80, nachBlatt = true, stufe = 0, beute = 0, zeigBeute = 0, pilzWort = 0; const rekord = st.rekord;
  // Ab BLATTAB ersetzen langsam fallende Blätter manche Äste, ab BROCKENAB stürzen morsche Äste herab: immer öfter und immer schneller
  const BLATTAB = 1200, BROCKENAB = 1800, BLATTWEG = 300;
  const blaetter = () => { const lo = hoechst-luecke+20, mitte = b/2+(Math.random()-.5)*b*.3, v = 38+Math.min(45, hoechst/160); for(let i=0;i<3;i++) aeste.push({blatt:true, lo, hi:lo+BLATTWEG, y:lo+30+i*BLATTWEG/3, vor:0, v, mitte:mitte+(i-1)*b*.14, x:mitte, w:Math.max(24, 36-hoechst/500), ph:Math.random()*6, f:['#d98c3a','#c9653f','#e2b04a'][i], bruch:0}); hoechst = lo+BLATTWEG+30; };
  const wachse = () => { while(hoechst < cam+hoch*1.6){ if(hoechst > BLATTAB && !nachBlatt && Math.random() < Math.min(.6, .4+hoechst/20000)){ blaetter(); nachBlatt = true; continue; } nachBlatt = hoechst < BLATTAB; const s = Math.min(1, hoechst/6000); const pilz = hoechst > 700 && Math.random() < .1; aeste.push({y:hoechst, pilz, s:seite, len:b*(.46-.24*s)*(.86+Math.random()*.28), bruch:0}); if(Math.random() < .82) seite = -seite; luecke = 78+Math.min(72, hoechst/42)+Math.random()*10; hoechst += luecke; } aeste = aeste.filter(a => (a.blatt ? a.hi : a.y) > cam-120 || phase !== 'hoch'); };
  const Y = w => hoch-46-(w-cam);
  m.tick = dt => {
    const p = m.finger || m.zeiger; benommen = Math.max(0, benommen-dt); if(p && !benommen) zielX = p.x;
    aeste.forEach(a => { if(!a.blatt) return; a.vor = a.y; a.y -= a.v*dt; a.ph += dt*1.5; a.x = Math.max(stamm+a.w, Math.min(b-stamm-a.w, a.mitte+Math.sin(a.ph)*b*.13)); if(a.y < a.lo){ a.y += BLATTWEG; a.vor = a.y; a.bruch = 0; } });
    if(phase === 'hoch'){
      if(stufe < 1 && top > BLATTAB-200){ stufe = 1; $('mtext').textContent = "There are no branches here. Jump on the falling leaves!"; }
      if(stufe < 2 && top > BROCKENAB){ stufe = 2; $('mtext').textContent = "Watch out, rotten branches! The sign at the top shows where they will fall."; }
      wachse(); x += Math.max(-760*dt, Math.min(760*dt, (zielX-x)*14*dt)); x = Math.max(24, Math.min(b-24, x));
      const alt = y; vy -= G*dt; y += vy*dt;
      if(vy < 0) for(const a of aeste){ if(a.bruch || alt < (a.blatt ? a.vor : a.y) || y > a.y) continue; if(a.blatt){ if(Math.abs(x-a.x) > a.w+14) continue; y = a.y; vy = V; a.bruch = .001; laut('blatt'); break; } const l0 = a.s < 0 ? 0 : b-stamm-a.len, l1 = a.s < 0 ? stamm+a.len : b; if(x > l0-14 && x < l1+14){ y = a.y; vy = a.pilz ? V*1.65 : V; a.bruch = .001; laut(a.pilz ? 'sprung' : 'ast'); if(a.pilz && !pilzWort){ pilzWort = 1; $('mtext').textContent = "Wheee! Red bouncy mushrooms fling you extra high."; } break; } }
      if(alt > y && vy > 0) quak('see', .25); // nur beim Absprung
      if(y <= BODEN && cam < 60){ y = BODEN; vy = V; }
      top = Math.max(top, y); cam = Math.max(cam, y-hoch*.46);
      if(hoehenStufe(top) > beute){ beute = hoehenStufe(top); zeigBeute = 2; laut('gold'); }
      if(top > BROCKENAB && (naechster -= dt) <= 0){ const s = top-BROCKENAB; naechster = Math.max(.5, 2.6-s/3500)*(.8+Math.random()*.4); brocken.push({x:Math.max(stamm+34, Math.min(b-stamm-34, x+(Math.random()-.5)*b*.6)), y:0, warn:.75, v:300+Math.min(260, s/22), w:Math.random()*3, d:Math.random() < .5 ? -3 : 3}); laut('knarz'); }
      brocken.forEach(q => { if(q.warn > 0){ q.warn -= dt; q.y = cam+hoch+10; return; } q.y -= q.v*dt; q.w += q.d*dt;
        if(!q.traf && Math.abs(q.x-x) < 44 && Math.abs(q.y-y-34) < 34){ q.traf = true; laut('treffer2'); vy = Math.min(vy, -220); benommen = .35; } });
      brocken = brocken.filter(q => q.y > cam-80);
      if(y < cam-40){ brocken = []; if(rettung){ rettung = false; y = cam; vy = V*1.35; quak('see'); $('mtext').textContent = "Extra jump! That was close."; } else { phase = 'sturz'; laut('sturz'); vy = -300; kraft = Math.min(1, top/3600); $('mtext').textContent = "And now down with full force!"; } }
    } else if(phase === 'sturz'){
      vy = Math.max(-3200, vy-2600*dt); y += vy*dt; x += (b/2-x)*Math.min(1,dt*6); cam = Math.max(0, Math.min(cam, y-hoch*.4)); if(y <= BODEN){ y = BODEN; cam = 0; phase = 'platt'; laut('wumms'); wackel = .7; }
    } else { nach += dt; wackel = Math.max(0, wackel-dt); if(nach > 1.2 && !m.aus){ m.aus = true; klang(); return stumpfEnde(h, top, Math.random() < (inWild() ? .03 : .1)); } }
    aeste.forEach(a => { if(a.bruch) a.bruch += dt; });
    g.save(); if(wackel > 0) g.translate((Math.random()-.5)*26*kraft*wackel+(Math.random()-.5)*6*wackel, (Math.random()-.5)*22*kraft*wackel);
    const v = Math.min(1, cam/5000), hi = g.createLinearGradient(0,0,0,hoch); hi.addColorStop(0, `rgb(${96-50*v},${84-50*v},${140-60*v})`); hi.addColorStop(1, `rgb(${214-120*v},${150-80*v},${160-60*v})`); g.fillStyle = hi; g.fillRect(-20,-20,b+40,hoch+40);
    g.fillStyle = '#fff6d8'; for(let i=0;i<26;i++){ const sy = ((i*173+cam*.25)%(hoch+20)); g.globalAlpha = .15+.6*v; g.beginPath(); g.arc((i*97)%b, sy, 1.4+(i%3)*.5, 0, 7); g.fill(); } g.globalAlpha = 1;
    for(const s of [0,1]){ const x0 = s ? b-stamm : 0; g.fillStyle = '#7a5340'; g.fillRect(s ? x0 : -20, -20, stamm+20, hoch+40); strich(g,'#2c2140',4,() => { const k = s ? x0 : stamm; g.moveTo(k,-20); g.lineTo(k,hoch+20); }); strich(g,'#5f3f33',2.4,() => { for(let i=-1;i<9;i++){ const ty = i*90+(cam%90); g.moveTo(x0+9,ty); g.lineTo(x0+12,ty+34); g.moveTo(x0+20,ty+40); g.lineTo(x0+18,ty+70); } }); }
    if(lauertHier(m, 'stumpf')){ m.ery ??= METERPX*(52+Math.random()*30); const ey = Y(m.ery); if(ey > -60 && ey < hoch+60){ const P = I.er_klebt, w = 50, q = w*P.height/P.width; if(m.er === 1 && ey > 60){ m.er = 2; gesehen('stumpf'); } g.save(); g.translate(m.ery%2 < 1 ? stamm*.55 : b-stamm*.55, ey); g.globalAlpha = .8; g.drawImage(P, -w/2, -q/2, w, q); g.restore(); } }
    if(rekord > 200){ const ry = Y(rekord); if(ry > -20 && ry < hoch+20){ g.setLineDash([9,8]); strich(g,'#ffd36a',3,() => { g.moveTo(stamm,ry); g.lineTo(b-stamm,ry); }); g.setLineDash([]); g.fillStyle = '#ffd36a'; g.font = "16px \"Patrick Hand\",cursive"; g.textAlign = 'center'; g.fillText("Your record", b/2, ry-7); } }
    g.lineCap = 'round'; g.lineJoin = 'round'; aeste.forEach(a => { if(a.blatt){ const by = Y(a.y)+(a.bruch ? 500*a.bruch*a.bruch : 0), w = a.w+6; if(by > hoch+60 || by < -40) return;
      g.save(); g.globalAlpha = Math.max(0, Math.min(1, (a.hi-a.y)/30, (a.y-a.lo)/16+.3)); g.translate(a.x,by+5); g.rotate(Math.cos(a.ph)*.16+a.bruch*2); g.fillStyle = a.f; strich(g,'#2c2140',3,() => { g.moveTo(-w,0); g.quadraticCurveTo(-w*.3,-17,w,-3); g.quadraticCurveTo(w*.2,17,-w,0); g.fill(); }); strich(g,'#2c2140',1.8,() => { g.moveTo(-w-8,3); g.quadraticCurveTo(0,-2,w*.75,-2); g.moveTo(-w*.25,-1); g.lineTo(-w*.05,-7); g.moveTo(-w*.1,-1); g.lineTo(w*.15,6); }); g.restore(); return; }
      const ay = Y(a.y)+(a.bruch ? 500*a.bruch*a.bruch : 0), x0 = a.s < 0 ? stamm-4 : b-stamm+4, x1 = x0-a.s*a.len, k = a.bruch*1.4; if(ay > hoch+60 || ay < -40) return; g.save(); g.translate(x0,ay+6); g.rotate(-a.s*-k); g.translate(-x0,-ay-6);
      strich(g,'#2c2140',15,() => { g.moveTo(x0,ay+6); g.quadraticCurveTo((x0+x1)/2,ay+10,x1,ay+6); }); strich(g,'#a8784f',9.5,() => { g.moveTo(x0,ay+6); g.quadraticCurveTo((x0+x1)/2,ay+10,x1,ay+6); });
      g.fillStyle = '#8fbf4e'; g.strokeStyle = '#2c2140'; g.lineWidth = 2; for(const q of [.35,.72,1]){ g.beginPath(); g.ellipse(x0+(x1-x0)*q, ay-3, 9, 5, a.s*.5, 0, 7); g.fill(); g.stroke(); }
      if(a.pilz){ const mx = x0+(x1-x0)*.62, k = a.bruch ? .6 : 1; g.translate(mx,ay+2); g.scale(1,k); g.fillStyle = '#fff3df'; strich(g,'#2c2140',3,() => { g.moveTo(-8,2); g.lineTo(-6,-15); g.lineTo(6,-15); g.lineTo(8,2); g.closePath(); g.fill(); }); g.fillStyle = '#e0506a'; strich(g,'#2c2140',3,() => { g.moveTo(-30,-13); g.quadraticCurveTo(-26,-36,0,-36); g.quadraticCurveTo(26,-36,30,-13); g.quadraticCurveTo(0,-20,-30,-13); g.fill(); }); g.fillStyle = '#fff'; for(const [px,py,pr] of [[-14,-24,4],[2,-29,4.6],[16,-22,3.6]]){ g.beginPath(); g.arc(px,py,pr,0,7); g.fill(); } }
      g.restore(); });
    if(Y(0) < hoch+60){ g.fillStyle = '#5d8a58'; g.fillRect(-20,Y(0),b+40,120); const w = 118, sy = Y(BODEN)-10, k = phase === 'platt' ? Math.min(1,nach*3) : 0;
      if(k){ for(const s of [-1,1]){ g.save(); g.beginPath(); g.rect(s < 0 ? 0 : b/2, 0, b/2, hoch+40); g.translate(s*k*34, k*8); g.beginPath(); g.rect(s < 0 ? b/2-w : b/2, sy-20, w, 160); g.clip(); g.drawImage(I.h_stumpf, b/2-w/2, sy-32, w, w*.94); g.restore(); } } else g.drawImage(I.h_stumpf, b/2-w/2, sy-32, w, w*.94); }
    brocken.forEach(q => { if(q.warn > 0){ g.save(); g.translate(q.x,30+Math.sin(q.warn*24)*3); g.fillStyle = '#ffd36a'; strich(g,'#2c2140',3,() => { g.moveTo(-17,-14); g.lineTo(17,-14); g.lineTo(0,16); g.closePath(); g.fill(); }); strich(g,'#b93f52',4,() => { g.moveTo(0,-9); g.lineTo(0,0); g.moveTo(0,6); g.lineTo(0,6.5); }); g.restore(); return; }
      g.save(); g.translate(q.x,Y(q.y)); g.rotate(q.w); for(const [w,f] of [[17,'#2c2140'],[11,'#5f3f4f']]) strich(g,f,w,() => { g.moveTo(-28,3); g.quadraticCurveTo(0,-5,28,2); }); for(const [w,f] of [[9,'#2c2140'],[4,'#5f3f4f']]) strich(g,f,w,() => { g.moveTo(-8,-2); g.lineTo(-15,-17); g.moveTo(9,0); g.lineTo(17,15); }); g.restore(); });
    const d = phase === 'platt' ? .7+Math.min(.3,nach) : 1; g.save(); g.translate(x, Y(y)); if(benommen > 0) g.rotate(Math.sin(benommen*36)*.22); if(phase === 'sturz') g.scale(.88,1.14); maleFrosch(g, 'see', -43/d, -76*d, 86/d, 78*d); g.restore();
    g.restore(); $('mstand').textContent = `Height: ${Math.floor(top/METERPX)} m${rekord ? `, record ${Math.floor(rekord/METERPX)} m` : ''}`;
    if((zeigBeute -= dt) > 0){ const t = HOEHENNAME[beute-1]; g.save(); g.globalAlpha = Math.min(1, zeigBeute*2); g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = '#2c2140'; g.fillStyle = '#ffd36a'; [[t[0].toUpperCase()+t.slice(1),30,.26],["Better loot from here on!",19,.31]].forEach(([w,q,y]) => { g.font = `${q}px "Caveat Brush",cursive`; g.strokeText(w,b/2,hoch*y); g.fillText(w,b/2,hoch*y); }); g.restore(); }
  };
  m.stand = () => ({x,y,vy,cam,top,phase,aeste,brocken}); // für die automatische Prüfung
}

/* Dornenbusch: Der Grasfrosch zupft die Dornen mit der Zunge ab, darin steckt immer ein Frosch */
async function spielDorn(h){
  const ende = selten => { const da = Object.keys(FROSCH).filter(id => FROSCH[id].sel !== "rare" && !FROSCH[id].nur && (st.frogs.includes(id) || platz(st.grid,st.frogs,FROSCH[id].h) > 0)), id = selten ? seltener() : zufall(da); gewonnen(h, `Found: ${FROSCH[id].n}!`, id, fange(id)); sichern(); };
  const m = await mini(h, "Thorn Bush", "Tap the thorns and the Common Frog plucks them off. Thick thorns take two tries.", [formName('gras'),'k_frosch'], () => ende(false)); if(!m) return;
  const {b,hoch,g,I} = m, H = hoch-120, ranken = Array.from({length:5}, (_,i) => { const y = 50+i*(H-70)/4, q = i%2 ? -1 : 1; return [[q > 0 ? -20 : b+20, y+20],[b*(.5-q*.2), y-60-Math.random()*30],[b*(.5+q*.2), y+80],[q > 0 ? b+20 : -20, y-10]]; });
  const auf = (r,t) => { const u = 1-t; return [0,1].map(k => u*u*u*r[0][k]+3*u*u*t*r[1][k]+3*u*t*t*r[2][k]+t*t*t*r[3][k]); };
  const dornen = ranken.flatMap((r,i) => [.16,.38,.6,.82].map((t,j) => ({i, t:t+(Math.random()-.5)*.08, s:j%2 ? 1 : -1, hp:(i*4+j)%6 === 2 ? 2 : 1}))); let zunge = null, zeit = 0, fall = 0;
  const ort = d => { const [x,y] = auf(ranken[d.i],d.t), [x2,y2] = auf(ranken[d.i],d.t+.02), l = Math.hypot(x2-x,y2-y) || 1, sw = Math.sin(zeit*1.3+d.i*1.7)*5; return {x:x-(y2-y)/l*d.s*17, y:y+(x2-x)/l*d.s*17+sw, bx:x, by:y+sw, nx:(x2-x)/l, ny:(y2-y)/l}; };
  m.offen = () => dornen.filter(d => d.hp > 0).map(ort); // für die automatische Prüfung
  m.ab = p => {
    if(m.aus || zunge) return; laut('zunge'); const nah = dornen.filter(d => d.hp > 0).map(d => ({d, o:ort(d)})).map(z => ({...z, w:Math.hypot(z.o.x-p.x,z.o.y-p.y)})).sort((a,b) => a.w-b.w); zunge = {x:p.x, y:p.y, t:0, weg:nah[0]?.w < 34 ? (bonus('gras') ? nah.filter(z => z === nah[0] || Math.hypot(z.o.x-nah[0].o.x,z.o.y-nah[0].o.y) < 80) : [nah[0]]).map(z => z.d) : []};
  };
  m.tick = dt => {
    zeit += dt; g.fillStyle = '#4f7350'; g.fillRect(0,0,b,hoch); g.fillStyle = '#3f6042'; for(let i=0;i<22;i++){ g.beginPath(); g.ellipse((i*83)%b, (i*127)%H, 60, 38, i, 0, 7); g.fill(); } g.fillStyle = '#5d8a58'; g.fillRect(0,hoch-60,b,60);
    g.globalAlpha = .5+.5*Math.min(1,fall); g.drawImage(I.k_frosch, b/2-38, H/2-34, 76, 76); g.globalAlpha = 1;
    if(!dornen.some(d => d.hp > 0)){ fall += dt; if(fall > 1 && !m.aus){ m.aus = true; klang(); return ende(Math.random() < .3*glueckFrosch()); } }
    g.lineCap = 'round'; ranken.forEach((r,i) => { const sw = Math.sin(zeit*1.3+i*1.7)*5+fall*fall*hoch*1.2; for(const [w,c] of [[19,'#2c2140'],[13,'#6b4a5a'],[4,'#8f6a7a']]) strich(g,c,w,() => { g.moveTo(r[0][0],r[0][1]+sw); g.bezierCurveTo(r[1][0],r[1][1]+sw,r[2][0],r[2][1]+sw,r[3][0],r[3][1]+sw); }); });
    dornen.forEach(d => { if(d.hp < 1) return; const o = ort(d), w = d.hp > 1 ? 13 : 9; g.beginPath(); g.moveTo(o.bx-o.nx*w,o.by-o.ny*w); g.lineTo(o.x+(o.x-o.bx)*(d.hp > 1 ? .75 : .45), o.y+(o.y-o.by)*(d.hp > 1 ? .75 : .45)); g.lineTo(o.bx+o.nx*w,o.by+o.ny*w); g.closePath(); g.fillStyle = d.hp > 1 ? '#e8a08a' : '#f0dcc8'; g.fill(); g.strokeStyle = '#2c2140'; g.lineWidth = 2.6; g.lineJoin = 'round'; g.stroke(); });
    const fx = b/2-22, fy = hoch-42;
    if(zunge){ const vor = zunge.t < .12; zunge.t += dt; if(vor && zunge.t >= .12){ laut(!zunge.weg.length ? 'leer' : zunge.weg.some(d => d.hp > 1) ? 'dick' : 'dorn'); zunge.weg.forEach(d => d.hp--); if(!dornen.some(d => d.hp > 0)) laut('ranken'); } const q = zunge.t < .12 ? zunge.t/.12 : Math.max(0,1-(zunge.t-.12)/.14), x = fx+(zunge.x-fx)*q, y = fy+(zunge.y-fy)*q; for(const [w,c] of [[13,'#2c2140'],[8,'#f08a9a']]) strich(g,c,w,() => { g.moveTo(fx,fy); g.lineTo(x,y); }); if(zunge.t > .26) zunge = null; }
    maleFrosch(g, 'gras', b/2-54, hoch-102, 108, 99); $('mstand').textContent = `${mal(dornen.filter(d => d.hp > 0).length,"thorn","thorns")} left`;
  };
}

/* Verwunschene Quelle: Der Rusalka-Frosch singt nach, was die Quelle vorsingt. Hier nur mit Symbolen. */
const TON = ['<path d="M25 6Q42 28 40 36Q37 46 25 46Q13 46 10 36Q8 28 25 6Z" fill="#6fc3d8"/>','<path d="M32 6A20 20 0 1 0 44 34A16 16 0 0 1 32 6Z" fill="#ffd36a"/>','<path d="M25 5L31 19L46 20L34 30L38 45L25 37L12 45L16 30L4 20L19 19Z" fill="#f29ab0"/>','<path d="M8 42Q6 12 42 8Q44 42 8 42ZM8 42L30 20" fill="#8fbf4e"/>','<path d="M25 44L6 24Q8 8 25 8Q42 8 44 24ZM25 44V10M25 44L14 12M25 44L36 12" fill="#b99be6"/>'].map(d => `<svg viewBox="0 0 50 50" aria-hidden="true"><g stroke="#2c2140" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${d}</g></svg>`);
const TONNAME = ["Drop","Moon","star","Leaf","Shell"];
async function spielQuelle(h){
  const m = await mini(h, "Enchanted Spring", "Remember the tune and sing it back. Three rounds, mistakes don’t matter.", [formName('rusalka')], null); if(!m) return; Musik.ort('quelle'); // hier singt nur die Quelle
  const D = $('mdom'), kurz = bonus('rusalka') ? 1 : 0; D.hidden = false; let runde = 0, lied = [], n = 0, hoeren = true;
  D.innerHTML = `<div id="ton"></div><div class="brunnen">${bild('h_quelle')}<img class="rus${stern('rusalka') > 1 ? ' form' : ''}" src="${bildUri(formName('rusalka'))}" alt=""></div><div class="toene">${TON.map((s,i) => `<button data-a="sym" data-id="${i}" aria-label="${TONNAME[i]}">${s}</button>`).join('')}</div>`;
  const sage = t => $('mstand').textContent = t, knopf = i => D.querySelector(`.toene [data-id="${i}"]`);
  const zeig = async (i, ms) => { laut('quelle', i); $('ton').innerHTML = TON[i]; knopf(i).classList.add('an'); await warte(ms); if(M !== m) return; $('ton').innerHTML = ''; knopf(i).classList.remove('an'); await warte(170); };
  const vorsingen = async () => { hoeren = true; sage(`Round ${runde+1} of 3: listen …`); await warte(600); for(const i of lied){ if(M !== m) return; await zeig(i, 620); } if(M !== m) return; hoeren = false; n = 0; sage(`Round ${runde+1} of 3: your turn!`); };
  const neue = () => { lied = Array.from({length:3+runde-kurz}, () => Math.floor(Math.random()*5)); return vorsingen(); };
  m.lied = () => hoeren ? null : lied[n]; // für die automatische Prüfung
  m.sym = async i => {
    if(hoeren || m.aus) return;
    if(i !== lied[n]){ hoeren = true; laut('falsch'); sage("Not quite. The spring sings it once more."); await warte(1100); if(M === m) vorsingen(); return; }
    n++; const fertig = n === lied.length; if(fertig) hoeren = true; await zeig(i, 220); if(M !== m || !fertig) return;
    if(++runde < 3){ sage("Beautiful!"); await warte(700); if(M === m) neue(); return; }
    m.aus = true; klang(); if(Math.random() >= .5*glueckFrosch()){ st.kristall++; gewonnen(h, "The Spring Hums Contentedly", 'kristall', "A <b>magic crystal</b> rises from the water. Then the spring quietly runs dry."); }
    else { const id = seltener(); gewonnen(h, `Surfaced: ${FROSCH[id].n}!`, id, fange(id)); sichern(); }
  };
  neue();
}

/* Geode: Die Geburtshelferkröte hält das Licht, drehbare Kristalle lenken es weiter. 0 ist /, 1 ist \ */
const spiegeln2 = ([x,y], o) => o ? [y,x] : [-y,-x], RB = 6, RH = 7;
function lichtWeg(R){ // verfolgt den Strahl und meldet Strecken und erreichte Geoden
  const S = [], an = new Set(), offen = [[0,R.y0,1,0,0]]; let schutz = 0;
  while(offen.length && schutz++ < 60){ let [x,y,dx,dy,f] = offen.pop(); const von = [x,y]; let ende = null;
    while(true){ x += dx; y += dy; if(x < 0 || y < 0 || x >= RB || y >= RH){ ende = [x-dx*.45,y-dy*.45]; break; } const q = R.z[x+','+y]; if(!q) continue; ende = [x,y];
      if(q.t === 'geode'){ if(!q.f || q.f === f) an.add(x+','+y); } else if(q.t === 'spiegel'){ const [a,b] = spiegeln2([dx,dy], q.o); offen.push([x,y,a,b,f]); } else if(q.t === 'prisma' && !q.besucht){ q.besucht = 1; offen.push([x,y,dy,dx,1],[x,y,-dy,-dx,2]); } break; }
    S.push([...von,...ende,f]); }
  Object.values(R.z).forEach(q => delete q.besucht); return {S, an, fertig:Object.entries(R.z).every(([k,q]) => q.t !== 'geode' || an.has(k))};
}
function lichtRaetsel(n){ // n: schon gelöste Geoden, danach richtet sich die Schwierigkeit
  const [sp, falsch, steine, prisma] = n < 2 ? [2,0,1,0] : n < 5 ? [3,1,2,0] : n < 9 ? [4,2,3,0] : [3,2,3,1], w = k => Math.floor(Math.random()*k);
  for(;;){
    const z = {}, benutzt = new Set(), y0 = 1+w(RH-2), R = {z, y0}; let x = 0, y = y0, d = [1,0], ok = true; benutzt.add(x+','+y);
    const geh = () => { const l = 1+w(4); for(let i=0;i<l;i++){ x += d[0]; y += d[1]; const k = x+','+y; if(x < 0 || y < 0 || x >= RB || y >= RH || benutzt.has(k)) return ok = false; benutzt.add(k); } return true; };
    for(let i=0;i<sp && ok;i++){ if(!geh()) break; const o = w(2); z[x+','+y] = {t:'spiegel', o, weg:1}; d = spiegeln2(d,o); }
    if(ok && geh()){ if(!prisma) z[x+','+y] = {t:'geode'}; else { z[x+','+y] = {t:'prisma'}; const p = [x,y], e = d; for(const [f,q] of [[1,[e[1],e[0]]],[2,[-e[1],-e[0]]]]){ if(!ok) break; [x,y] = p; d = q; if(geh()) z[x+','+y] = {t:'geode', f}; } } }
    if(!ok) continue; const frei = []; for(let a=1;a<RB;a++) for(let b=0;b<RH;b++) if(!benutzt.has(a+','+b)) frei.push(a+','+b); frei.sort(() => Math.random()-.5); if(frei.length < falsch+steine) continue;
    for(let i=0;i<falsch;i++) z[frei.pop()] = {t:'spiegel', o:w(2)}; for(let i=0;i<steine;i++) z[frei.pop()] = {t:'stein'};
    if(!lichtWeg(R).fertig) continue; const M2 = Object.values(z).filter(q => q.weg).sort(() => Math.random()-.5); M2.forEach(q => q.soll = q.o); R.noetig = Math.ceil(sp/2)+w(sp-Math.ceil(sp/2)+1); M2.slice(0,R.noetig).forEach(q => q.o ^= 1);
    if(!lichtWeg(R).fertig) return R;
  }
}
async function spielGeode(h){
  const G = H(), ende = (turns, R) => { const gut = turns !== null && turns <= R.noetig+1, erste = !G.boden, T = [finde('splitter', zwischen(2,3)+(gut ? 2 : 0)+splitterPlus())], s = zwischen(12,20); st.staub += s; T.push(`${s} magic dust`); if(Math.random() < (gut ? .16 : .08)) T.push(finde('perle',1)); G.licht = Math.min(3, G.licht+1); G.geoden++;
    let extra = ''; if(erste){ G.boden = 1; st.lager.k = (st.lager.k||0)+2; extra += `<p class="fund">${bild('k')} Plus <b>2 × Crystal Ground</b>! Cave frogs feel at home on it. The magpie sells more of it from now on.</p>`; }
    let fund = null; if(Math.random() < .35){ fund = losen(fundArt('kristall'), k => FUND[k].w); extra += fundText2(fund); } extra += seitenFund();
    gewonnen(h, turns === null ? "The Geode Opens" : gut ? "The whole room sparkles!" : "The Geode Glows", fund || 'splitter', `${gut ? "Done with only a few turns! " : ''}You find ${reihung(T)}.</p>${extra}<p>${G.licht > 2 ? "The <b>third crystal</b> on the gate is glowing. It is open." : `${G.licht} of 3 crystals on the gate are glowing now.`}`); klang(); };
  const R = lichtRaetsel(G.geoden), m = await mini(h, "Sealed Geode", R.z && Object.values(R.z).some(q => q.t === 'prisma') ? "Tap the crystals to turn them. The rainbow crystal splits the light, and every geode needs its own colour." : "Tap the crystals to turn them until the light hits the geode. Take your time.", [formName('geburt'),'h_geode','stalag'], () => ende(null, R)); if(!m) return;
  const {b,hoch,g,I} = m, z = Math.min((b-16)/RB, (hoch-28)/RH), ox = (b-z*RB)/2, oy = (hoch-z*RH)/2, X = x => ox+(x+.5)*z, Y = y => oy+(y+.5)*z, helm = traegt('grubenhelm'), blitz = bonus('geburt') ? 2.2 : 0; let zeit = 0, turns = 0, W2 = lichtWeg(R), aus = 0;
  const FARBE = ['#fff3b0','#7fe8ff','#ff9ad8'], falsch = () => Object.entries(R.z).find(([,q]) => q.weg && q.o !== q.soll)?.[0]; let erster = falsch(); Object.values(R.z).forEach(q => { if(q.t === 'spiegel') q.w = q.o ? 45 : -45; });
  m.ab = p => { if(m.aus) return; const k = Math.floor((p.x-ox)/z)+','+Math.floor((p.y-oy)/z), q = R.z[k]; if(q?.t !== 'spiegel') return; q.o ^= 1; turns++; laut('stich'); W2 = lichtWeg(R); if(W2.fertig){ m.aus = true; laut('licht'); setTimeout(() => laut('gold'), 350); } $('mstand').textContent = `${mal(turns,"turn","turns")}`; };
  m.stand = () => ({R, X, Y, falsch, fertig:W2.fertig});
  m.tick = dt => {
    zeit += dt; g.fillStyle = '#1d1a3c'; g.fillRect(0,0,b,hoch); g.fillStyle = '#2b2852'; for(let i=0;i<14;i++){ g.beginPath(); g.ellipse((i*97)%b,(i*149)%hoch,70,46,i,0,7); g.fill(); }
    for(let x=0;x<RB;x++) for(let y=0;y<RH;y++){ g.fillStyle = (x+y)%2 ? '#36326a' : '#3d3974'; g.beginPath(); g.roundRect(ox+x*z+2,oy+y*z+2,z-4,z-4,9); g.fill(); }
    g.lineCap = 'round'; const pul = .8+.2*Math.sin(zeit*5); for(const [w,a] of [[15,.16],[8,.35],[3.4,1]]){ g.globalAlpha = a*pul; W2.S.forEach(([x,y,x2,y2,f]) => strich(g,FARBE[f],w,() => { g.moveTo(X(x),Y(y)); g.lineTo(X(x2),Y(y2)); })); } g.globalAlpha = 1;
    for(const [k,q] of Object.entries(R.z)){ const [x,y] = k.split(',').map(Number), cx = X(x), cy = Y(y);
      if(q.t === 'stein'){ g.drawImage(I.stalag, cx-z*.34, cy-z*.44, z*.68, z*.86); continue; }
      if(q.t === 'geode'){ const an = W2.an.has(k); if(an || q.f){ g.globalAlpha = an ? .5+.2*Math.sin(zeit*6) : .3; g.fillStyle = FARBE[q.f || 0]; g.beginPath(); g.arc(cx,cy,z*(an ? .62 : .48),0,7); g.fill(); g.globalAlpha = 1; } g.drawImage(I.h_geode, cx-z*.44, cy-z*.42, z*.88, z*.85); continue; }
      g.save(); g.translate(cx,cy);
      if(q.t === 'prisma'){ g.rotate(zeit*.3); ['#ff9ad8','#ffe08a','#7fe8ff'].forEach((f,i) => { g.rotate(2.094); g.fillStyle = f; strich(g,'#2c2140',2.6,() => { g.moveTo(0,0); g.lineTo(z*.3,-z*.17); g.lineTo(z*.3,z*.17); g.closePath(); g.fill(); }); }); g.restore(); continue; }
      const ziel = q.o ? 45 : -45; q.w += (ziel-q.w)*Math.min(1,dt*14); const glueht = helm && k === falsch(), hilft = k === erster && zeit < blitz;
      if(glueht || hilft){ g.globalAlpha = .35+.3*Math.sin(zeit*8); g.fillStyle = glueht ? '#ff7a5a' : '#ffe58a'; g.beginPath(); g.arc(0,0,z*.47,0,7); g.fill(); g.globalAlpha = 1; }
      g.rotate(q.w*Math.PI/180); g.fillStyle = '#a9e4ff'; strich(g,'#2c2140',2.8,() => { g.moveTo(-z*.4,0); g.lineTo(-z*.3,-z*.12); g.lineTo(z*.3,-z*.12); g.lineTo(z*.4,0); g.lineTo(z*.3,z*.12); g.lineTo(-z*.3,z*.12); g.closePath(); g.fill(); }); strich(g,'#ffffffcc',2.4,() => { g.moveTo(-z*.27,-z*.04); g.lineTo(z*.27,-z*.04); }); g.restore(); }
    maleFrosch(g, 'geburt', X(0)-z*.46, Y(R.y0)-z*.44, z*.92, z*.85);
    if(m.aus && (aus += dt) > 1.1 && !m.weg){ m.weg = 1; ende(turns, R); }
  };
}
const fundText2 = k => { st.fund[k] = (st.fund[k]||0)+1; return `<p class="fund">${bild(k)} <b>${k === 'knochen' ? "An Old Bone" : FUND[k].n}</b>! ${st.filin ? "Show it to Professor Filin." : "You have never seen anything like it."}</p>`; };

/* Altes Gleis: Der Springfrosch fährt Lore. Nach oben wischen springt, nach unten duckt sich, es wird immer schneller */
function loreEnde(h, meter, perlen){
  const G = H(), neu = meter > G.lore, alt = G.lore; G.lore = Math.max(G.lore, meter); const T = [finde('splitter', 1+Math.min(9, Math.floor(perlen/3))+splitterPlus())], s = 8+Math.min(60, Math.floor(meter/9)); st.staub += s; T.push(`${s} magic dust`); if(meter >= 150) T.push(finde('leuchtmoos', zwischen(1,2))); if(meter >= 500 || meter >= 300 && Math.random() < .35) T.push(finde('perle',1));
  gewonnen(h, meter ? "End of the line!" : "The Track Is Clear", 'klore', `${meter ? `You made it <b>${meter} metres</b>. ${neu ? alt ? "New record!" : "Your first record!" : `Your record: ${G.lore} metres.`}</p><p>` : ''}In the cart are ${reihung(T)}.`); klang();
}
async function spielLore(h){
  const m = await mini(h, "Old Tracks", "Swipe up: jump. Swipe down: duck.", [formName('spring'),'splitter','klore','er_lauert'], () => loreEnde(h,0,0)); if(!m) return;
  const {b,hoch,g,I} = m, gl = hoch*.7, cx = b*.27, doppelt = bonus('spring') ? 2 : 1, rekord = H().lore; let y = 0, vy = 0, duck = 0, dist = 0, v = 205, zeit = 0, naechst = 420, dinge = [], punkte = 0, spruenge = 0, wisch = null, schutz = traegt('kristallmantel') ? 1 : 0, heil = 0, sturz = 0, ruettel = 0, schub = 0, flug = 0, gezeigt = 0;
  const spring = () => { if(m.aus || spruenge >= doppelt) return; spruenge++; vy = 640; duck = 0; quak('spring', .3); laut('sprung'); }, ducke = () => { if(m.aus) return; duck = .62; if(y > 0) vy = -900; laut('wusch'); };
  m.ab = p => { wisch = {y:p.y, zu:0}; };
  m.stand = () => ({y, dinge, dist, v, cx, spring, ducke, punkte, duck, schub});
  // Leuchtende Gleise, Rampe, Schlucht: Mit Schwung trägt der Flug von allein hinüber, sonst rettet ein Sprung in der Luft
  const RAMPE = 78, HOCH = 42, schlucht = () => {
    const x = b+110, r = x+v*.75+90, w = Math.min(520, v*1.02), mitte = r+16+w/2; dinge.push({art:'turbo', x, w:130}, {art:'rampe', x:r, w:0}, {art:'luecke', x:mitte, w});
    for(let i=0;i<7;i++) { const t = (i+.7)/7.6*.98; dinge.push({art:'splitter', x:r+t*v*1.45, h:HOCH+800*t-875*t*t+28}); } // genau auf der Flugbahn naechst = r-x+w+v*1.15+170;
    if(!gezeigt){ gezeigt = 1; $('mtext').textContent = "The tracks are glowing! Build up speed, there is a ramp coming."; }
  };
  const neu = () => { if(dist > 1100 && Math.random() < .24) return schlucht(); const s = Math.min(1, dist/12000), art = zufall(dist < 1600 ? ['stein','stein','balken'] : ['stein','balken','luecke','stein','balken']), x = b+90; dinge.push({art, x, w:art === 'luecke' ? 74+s*46 : 30}); if(Math.random() < .75) for(let i=0;i<4;i++) dinge.push({art:'splitter', x:x-54+i*36, h:art === 'balken' ? 16 : 74+Math.sin((i+.5)/4*Math.PI)*42}); naechst = v*(1.02-.2*s)+110+Math.random()*190; };
  m.tick = dt => {
    zeit += dt; const T0 = m.finger; if(wisch){ if(T0){ const d = T0.y-wisch.y; if(!wisch.zu && Math.abs(d) > 22){ wisch.zu = 1; d < 0 ? spring() : ducke(); } } else { if(!wisch.zu) wisch.y < hoch*.5 ? spring() : ducke(); wisch = null; } }
    if(!m.aus){
      v = Math.min(560, 205+dist*.021); schub = Math.max(0, schub-dt); const eil = v*(schub ? 1.45 : 1); dist += eil*dt; naechst -= eil*dt; if(naechst < 0) neu(); dinge.forEach(d => d.x -= eil*dt); dinge = dinge.filter(d => d.x > -120-d.w && !d.weg || d.art === 'splitter' && d.x > -40 && !d.weg); duck = Math.max(0, duck-dt); heil = Math.max(0, heil-dt);
      const loch = dinge.some(d => d.art === 'luecke' && Math.abs(d.x-cx) < d.w/2-8), vor = y; vy -= 1750*dt; y += vy*dt; if(y <= 0 && !(loch && !heil)){ if(vor > 0) laut('ast'); y = 0; vy = 0; spruenge = 0; flug = 0; }
      for(const d of dinge){ if(d.art === 'turbo' && !d.an && Math.abs(d.x-cx) < d.w/2 && y < 14){ d.an = 1; schub = 2.1; laut('wusch'); } if(d.art === 'rampe' && !d.los){ const u = (cx-d.x+RAMPE)/RAMPE; if(u > 0 && y <= u*HOCH+2){ y = Math.min(1,u)*HOCH; vy = 0; duck = 0; } if(u >= 1){ d.los = 1; if(y <= HOCH+2){ y = HOCH; vy = 800; spruenge = 0; flug = 1; quak('spring', .4); laut('sprung'); } } } }
      const hoehe = duck ? 34 : 66; let knall = loch && y < -6 && !heil; for(const d of dinge){ const dx = Math.abs(d.x-cx); if(d.art === 'splitter'){ if(dx < 30 && d.h > y-8 && d.h < y+hoehe+12){ d.weg = 1; punkte++; laut('fund'); } } else if(!heil && (d.art === 'stein' && dx < 33 && y < 24 || d.art === 'balken' && dx < 32 && y+hoehe > 44)) knall = true; }
      if(knall){ laut('wumms'); if(schutz){ schutz = 0; heil = 1.5; y = Math.max(0,y); vy = 420; ruettel = .4; $('mtext').textContent = "The Crystal Cloak absorbs the crash!"; } else { m.aus = true; vy = 380; ruettel = .7; } }
    } else { sturz += dt; vy -= 1500*dt; y += vy*dt; if(sturz > 1.15 && !m.weg){ m.weg = 1; return loreEnde(h, Math.floor(dist/40), punkte); } }
    ruettel = Math.max(0, ruettel-dt); g.save(); if(ruettel) g.translate((Math.random()-.5)*20*ruettel,(Math.random()-.5)*16*ruettel);
    g.fillStyle = '#1a1838'; g.fillRect(-20,-20,b+40,hoch+40);
    for(const [tief,f,n,gr] of [[.18,'#26234a',7,1.3],[.4,'#322e5e',6,1]]){ g.fillStyle = f; for(let i=0;i<n;i++){ const w = b/(n-2), x = ((i*w*1.1-dist*tief)%(w*n*1.1)+w*n*1.1)%(w*n*1.1)-w; g.beginPath(); g.moveTo(x-w*.5,-10); g.lineTo(x,hoch*(.2+i%3*.07)*gr); g.lineTo(x+w*.5,-10); g.fill(); g.beginPath(); g.moveTo(x+w*.1,gl+30); g.lineTo(x+w*.55,gl-hoch*(.1+i%3*.06)*gr); g.lineTo(x+w,gl+30); g.fill(); } }
    if(lauertHier(m, 'gleis') && dist > 900){ m.erd ??= dist; const ex = b+40-(dist-m.erd)*.24, P = I.er_lauert, w = 30; if(m.er === 1 && ex < b*.8){ m.er = 2; gesehen('gleis'); } if(ex > -60){ g.fillStyle = '#322e5e'; g.beginPath(); g.moveTo(ex-44,gl+20); g.lineTo(ex-22,gl-62); g.lineTo(ex+20,gl-64); g.lineTo(ex+46,gl+20); g.fill(); g.globalAlpha = .95; g.drawImage(P, ex-w/2, gl-62-w*.95, w, w*P.height/P.width); g.globalAlpha = 1; } }
    for(let i=0;i<9;i++){ const x = ((i*151-dist*.4)%(b+160)+b+160)%(b+160)-80, q = 34+i%4*14, f = ['#8fd8ff','#d6b8ff','#9ff0d0'][i%3]; g.globalAlpha = .16; g.fillStyle = f; g.beginPath(); g.arc(x,gl-q*.4,q,0,7); g.fill(); g.globalAlpha = .85; strich(g,'#2c2140',2.4,() => { g.moveTo(x-q*.16,gl+4); g.lineTo(x-q*.16,gl-q*.7); g.lineTo(x,gl-q); g.lineTo(x+q*.16,gl-q*.7); g.lineTo(x+q*.16,gl+4); g.fill(); }); g.globalAlpha = 1; }
    g.fillStyle = '#3a3658'; g.fillRect(-20,gl+10,b+40,hoch); g.fillStyle = '#2e2a4a'; g.fillRect(-20,gl+48,b+40,hoch);
    const lo = dinge.filter(d => d.art === 'luecke'); lo.forEach(d => { g.fillStyle = '#0d0b1e'; g.fillRect(d.x-d.w/2,gl-2,d.w,hoch); });
    const imLoch = x => lo.some(d => Math.abs(x-d.x) < d.w/2); g.lineCap = 'round'; for(let i=-1;i<b/34+2;i++){ const x = i*34-dist%34; if(!imLoch(x)) strich(g,'#6b4a3a',8,() => { g.moveTo(x-5,gl+16); g.lineTo(x+5,gl+6); }); }
    let x0 = -20; [...lo.sort((a,b) => a.x-b.x), {x:b+400, w:0}].forEach(d => { const x1 = d.x-d.w/2; for(const [w,f] of [[9,'#2c2140'],[4.6,'#c0bcd2']]) strich(g,f,w,() => { g.moveTo(x0,gl+3); g.lineTo(Math.min(b+20,x1),gl+3); }); x0 = d.x+d.w/2; });
    if(schub && !m.aus) strich(g,'#a9e4ff88',3,() => { for(let i=0;i<7;i++){ const q = gl-20-i*hoch*.075, x = (i*97+zeit*1500)%(b+160)-80; g.moveTo(b-x,q); g.lineTo(b-x+70,q); } });
    dinge.forEach(d => { if(d.art === 'turbo'){ g.globalAlpha = .3+.2*Math.sin(zeit*9); g.fillStyle = '#8dffe8'; g.fillRect(d.x-d.w/2,gl-10,d.w,22); g.globalAlpha = 1; for(let i=0;i<4;i++) for(const [w,f] of [[8,'#2c2140'],[4.4,'#8dffe8']]) strich(g,f,w,() => { const x = d.x-d.w/2+16+i*30; g.moveTo(x,gl-9); g.lineTo(x+12,gl+2); g.lineTo(x,gl+13); }); }
      if(d.art === 'rampe'){ g.fillStyle = '#a8784f'; strich(g,'#2c2140',4,() => { g.moveTo(d.x-RAMPE,gl+4); g.lineTo(d.x+10,gl-HOCH); g.lineTo(d.x+10,gl+14); g.lineTo(d.x-RAMPE,gl+14); g.closePath(); g.fill(); }); strich(g,'#ffd36a',4,() => { for(const q of [.35,.6,.85]){ const x = d.x-RAMPE+(RAMPE+10)*q, y0 = gl+2-HOCH*q; g.moveTo(x-7,y0+9); g.lineTo(x+4,y0+3); } }); } });
    dinge.forEach(d => { if(d.art === 'splitter') g.drawImage(I.splitter, d.x-13, gl-d.h-14+Math.sin(zeit*5+d.x*.02)*3, 26, 27); if(d.art === 'stein'){ g.fillStyle = '#8f8aa0'; strich(g,'#2c2140',3.4,() => { g.moveTo(d.x-21,gl+2); g.quadraticCurveTo(d.x-20,gl-26,d.x-3,gl-29); g.quadraticCurveTo(d.x+20,gl-26,d.x+21,gl+2); g.closePath(); g.fill(); }); strich(g,'#c4bfd2',3,() => { g.moveTo(d.x-10,gl-18); g.lineTo(d.x-2,gl-22); }); }
      if(d.art === 'balken'){ for(const s of [-1,1]) for(const [w,f] of [[15,'#2c2140'],[9,'#6b4a3a']]) strich(g,f,w,() => { g.moveTo(d.x+s*30,gl-200); g.lineTo(d.x+s*30,gl-56); }); for(const [w,f] of [[25,'#2c2140'],[18,'#a8784f']]) strich(g,f,w,() => { g.moveTo(d.x-38,gl-58); g.lineTo(d.x+38,gl-58); }); strich(g,'#7a5236',2.4,() => { g.moveTo(d.x-26,gl-60); g.lineTo(d.x+22,gl-57); }); } });
    const st2 = duck && !m.aus ? .62 : 1; if(!(heil && Math.floor(zeit*12)%2)){ g.save(); g.translate(cx,gl+4-y); if(m.aus) g.rotate(sturz*5); else g.rotate(Math.max(-.22,Math.min(.22,-vy/2600))); maleFrosch(g,'spring',-27,(-76)*st2,54,50); g.drawImage(I.klore,-34,-42*Math.max(.8,st2),68,46*Math.max(.8,st2)); g.restore(); }
    g.restore(); $('mstand').textContent = `${Math.floor(dist/40)} m${rekord ? `, record ${rekord} m` : ''}, ${mal(punkte,"shard","shards")}`;
  };
}

/* Brüchige Wand: Die Knoblauchkröte gräbt. Scharren trifft ein Feld, Wühlen viele, aber die Wand bekommt Risse */
const WB = 7, WH = 8;
function wandBau(){
  const T = Array.from({length:WB*WH}, () => 1+Math.floor(Math.random()*2)); for(let i=0;i<5;i++){ const x = Math.floor(Math.random()*WB), y = Math.floor(Math.random()*WH); for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]) if(x+a < WB && y+b < WH) T[(y+b)*WB+x+a] = Math.min(3, T[(y+b)*WB+x+a]+1); }
  const D = [], voll = Array(WB*WH).fill(false), lege = (k, w, h) => { for(let i=0;i<60;i++){ const x = Math.floor(Math.random()*(WB-w+1)), y = Math.floor(Math.random()*(WH-h+1)), F = []; for(let a=0;a<w;a++) for(let b=0;b<h;b++) F.push((y+b)*WB+x+a); if(F.some(f => voll[f])) continue; F.forEach(f => voll[f] = true); D.push({k, x, y, w, h, F}); return; } };
  if(H().gelesen >= FLUSSNOTIZ && !st.fluss.da && (st.fluss.pech >= FLUSSPECH || Math.random() < .25)) lege('spalt',2,3); // zuerst, damit sicher Platz ist
  const knochenFehlt = Object.keys(FOSSIL).some(id => zahlK(id) < 4); if(Math.random() < .7){ const k = losen(fundArt('fossil'), k => FUND[k].w); lege(k, FUND[k].b, FUND[k].h); } if(knochenFehlt && Math.random() < .45) lege('knochen',2,2);
  for(let i=0;i<1+Math.floor(Math.random()*2);i++) lege('splitter',1,1); lege('leuchtmoos',1,1); if(Math.random() < .12) lege('perle',1,1); return {T, D};
}
async function spielWand(h){
  const G = H(), W3 = wandBau(), {T, D} = W3, m = await mini(h, "Brittle Wall", "Tap the wall. Scraping is careful, burrowing digs more but causes cracks.", [formName('knob'),...new Set(D.map(d => d.k))], () => { D.splice(0, D.length, ...D.filter(d => d.w*d.h < 2)); T.fill(0); ende("The Wall Is Gone"); }); if(!m) return;
  const wasser = D.some(d => d.k === 'spalt'), {b,hoch,g,I} = m, unten = 118, z = Math.min((b-14)/WB, (hoch-unten-12)/WH), ox = (b-z*WB)/2, oy = 6, HALT = bonus('knob') ? 38 : 28; let risse = 0, wild = false, zeit = 0, ruettel = 0, fall = 0, brocken = [], hieb = null; const frei = d => d.F.every(f => !T[f]);
  const knopf = i => [ox+i*(z*WB+8)/3, hoch-unten+64, (z*WB-16)/3, 46];
  function ende(titel){ const F = st.fluss, offen = D.some(d => d.k === 'spalt' && frei(d)); D.splice(0, D.length, ...D.filter(d => d.k !== 'spalt')); if(offen) F.da = 1; else if(G.gelesen >= FLUSSNOTIZ && !F.da) F.pech = wasser ? FLUSSPECH : F.pech+1; const da = D.filter(frei), M2 = {}; let extra = '', fund = null; da.forEach(d => { if(FUND[d.k] || d.k === 'knochen'){ extra += fundText2(d.k); fund ??= d.k; } else M2[d.k] = (M2[d.k]||0)+1; }); if(M2.splitter) M2.splitter += splitterPlus(); const s = zwischen(6,14); st.staub += s; const L = [...Object.entries(M2).map(([k,n]) => finde(k,n)), `${s} magic dust`]; if(da.length) extra += seitenFund();
    gewonnen(h, titel, fund || (M2.perle ? 'perle' : M2.splitter ? 'splitter' : M2.leuchtmoos ? 'leuchtmoos' : 'staub'), `You collect: ${reihung(L)}.</p>${extra}<p>${D.length-da.length ? `${mal(D.length-da.length,"find was","finds were")} still in the wall.` : "Nothing was left behind."}${wasser && !offen ? " Behind the wall you can hear rushing water." : ''}`); klang(); }
  const grabe = (x, y, n) => { const f = y*WB+x; if(x < 0 || y < 0 || x >= WB || y >= WH || !T[f]) return; T[f] = Math.max(0, T[f]-n); for(let i=0;i<4;i++) brocken.push({x:ox+(x+.5)*z, y:oy+(y+.5)*z, vx:(Math.random()-.5)*220, vy:-60-Math.random()*140, t:.7}); };
  m.stand = () => ({T, D, frei, get risse(){ return risse; }, HALT, ort:f => ({x:ox+(f%WB+.5)*z, y:oy+(Math.floor(f/WB)+.5)*z}), knopf:i => { const [x,y,w,q] = knopf(i); return {x:x+w/2, y:y+q/2}; }});
  m.ab = p => {
    if(m.aus) return; for(let i=0;i<3;i++){ const [x,y,w,q] = knopf(i); if(p.x >= x && p.x <= x+w && p.y >= y-6 && p.y <= y+q+6){ if(i < 2){ wild = i === 1; laut('blatt'); } else { m.aus = true; m.fertig = "Enough digging"; } return; } }
    const x = Math.floor((p.x-ox)/z), y = Math.floor((p.y-oy)/z); if(x < 0 || y < 0 || x >= WB || y >= WH) return; const vorher = D.filter(frei).length; hieb = {x:p.x, y:p.y, t:0};
    if(wild){ grabe(x,y,2); for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1]]) grabe(x+a,y+c,2); for(const [a,c] of [[1,1],[-1,1],[1,-1],[-1,-1]]) grabe(x+a,y+c,1); risse += 4; ruettel = .3; laut('erdwurf'); } else { if(!T[y*WB+x]) return; grabe(x,y,1); risse += 1; ruettel = .08; laut('brocken'); }
    if(D.filter(frei).length > vorher) setTimeout(() => laut('gold'), 120); if(risse >= HALT){ m.aus = true; m.sturz = 1; laut('bruch'); setTimeout(() => laut('wumms'), 200); ruettel = .9; } else if(D.every(frei)){ m.aus = true; m.fertig = "Everything uncovered!"; }
  };
  const ERDE = [null,['#8a6a4e','#a07e5e'],['#7a5f6a','#92747e'],['#6a6680','#827e98']];
  m.tick = dt => {
    zeit += dt; ruettel = Math.max(0, ruettel-dt); g.save(); if(ruettel) g.translate((Math.random()-.5)*22*ruettel,(Math.random()-.5)*18*ruettel); g.fillStyle = '#241f3e'; g.fillRect(-20,-20,b+40,hoch+40); g.fillStyle = '#4a3a34'; g.fillRect(ox,oy,z*WB,z*WH); g.fillStyle = '#3c2f2c'; for(let i=0;i<30;i++){ g.beginPath(); g.ellipse(ox+(i*61)%(z*WB),oy+(i*97)%(z*WH),9,5,i,0,7); g.fill(); }
    D.forEach(d => { const an = frei(d); if(an){ g.globalAlpha = .3+.14*Math.sin(zeit*5); g.fillStyle = '#ffe58a'; g.beginPath(); g.ellipse(ox+(d.x+d.w/2)*z, oy+(d.y+d.h/2)*z, d.w*z*.56, d.h*z*.56, 0, 0, 7); g.fill(); g.globalAlpha = 1; } const P = I[d.k], q = Math.min(d.w*z*.92/P.width, d.h*z*.92/P.height); g.drawImage(P, ox+(d.x+d.w/2)*z-P.width*q/2, oy+(d.y+d.h/2)*z-P.height*q/2, P.width*q, P.height*q); });
    const w = m.sturz ? fall*fall*hoch*1.5 : 0; T.forEach((n,f) => { if(!n) return; const x = f%WB, y = Math.floor(f/WB), X = ox+x*z, Y = oy+y*z+w*(1+(f*7%5)*.16), [f1,f2] = ERDE[n]; g.fillStyle = '#3c2f2c'; g.fillRect(X-.5,Y-.5,z+1,z+1); /* sonst schimmern Funde durch die runden Ecken */ g.fillStyle = f1; g.beginPath(); g.roundRect(X+.6,Y+.6,z-1.2,z-1.2,n > 2 ? 5 : 9); g.fill(); g.strokeStyle = '#2c2140'; g.lineWidth = 2; g.stroke(); strich(g,f2,3,() => { g.moveTo(X+z*.2,Y+z*(.28+f%3*.07)); g.quadraticCurveTo(X+z*.45,Y+z*.16,X+z*.7,Y+z*(.26+f%2*.08)); }); if(n > 1) strich(g,'#00000038',2,() => { g.moveTo(X+z*.3,Y+z*.6); g.lineTo(X+z*.5,Y+z*.5); g.lineTo(X+z*.66,Y+z*.68); }); });
    const a = risse/HALT; g.save(); g.beginPath(); g.rect(ox,oy,z*WB,z*WH); g.clip(); g.globalAlpha = .85; for(let i=0;i<Math.floor(a*14);i++){ const x0 = ox+(i*89%100)/100*z*WB, y0 = oy+(i*57%100)/100*z*WH; strich(g,'#17112a',2.8,() => { g.moveTo(x0,y0); for(let q=1;q<5;q++) g.lineTo(x0+Math.sin(i*3+q*1.7)*z*.4*q*.7, y0+q*z*.26); }); } g.restore();
    brocken = brocken.filter(q => (q.t -= dt) > 0); g.fillStyle = '#a07e5e'; brocken.forEach(q => { q.vy += 620*dt; q.x += q.vx*dt; q.y += q.vy*dt; g.fillRect(q.x-3,q.y-3,6,6); });
    if(hieb && (hieb.t += dt) < .16) strich(g,'#fff3df',3.4,() => { for(const s of [-9,0,9]){ g.moveTo(hieb.x+s-5,hieb.y-15); g.lineTo(hieb.x+s+5,hieb.y+15); } });
    const by = hoch-unten+8; g.fillStyle = '#2c2140'; g.beginPath(); g.roundRect(ox+62,by+14,z*WB-62,20,10); g.fill(); g.fillStyle = a > .7 ? '#b93f52' : a > .4 ? '#e2a83a' : '#7fae58'; g.beginPath(); g.roundRect(ox+65,by+17,Math.max(14,(z*WB-68)*(1-a)),14,7); g.fill(); g.fillStyle = '#fff'; g.font = "14px \"Patrick Hand\",cursive"; g.textAlign = 'center'; g.fillText(a < 1 ? "How long the wall will hold" : "The wall is breaking!", ox+62+(z*WB-62)/2, by+29);
    maleFrosch(g,'knob',ox-2,by-4+(hieb && hieb.t < .16 ? -5 : 0),62,57);
    ["Scrape","Burrow","Stop"].forEach((t,i) => { const [x,y,w2,q] = knopf(i), an = i < 2 && wild === (i === 1); g.fillStyle = an ? '#ffd36a' : '#f4ecf8'; g.beginPath(); g.roundRect(x,y,w2,q,13); g.fill(); g.strokeStyle = '#2c2140'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#2c2140'; g.font = "19px \"Patrick Hand\",cursive"; g.fillText(t,x+w2/2,y+q/2+6); });
    g.restore(); $('mstand').textContent = `${D.filter(frei).length} of ${D.length} finds uncovered`;
    if(m.aus && (fall += dt) > (m.sturz ? 1.2 : .7) && !m.weg){ m.weg = 1; ende(m.sturz ? "The wall is collapsing!" : m.fertig); }
  };
}

/* ---------- Einleitung ----------
   st.tut: 0 Geschichte, 1 erste Wiese, 2 Altar-Comic, 3 Waldboden legen, 4 Köder aufstellen, 5 Abschied der Elster, FERTIG freies Spiel */
const GESCHICHTE = [
  ['licht', "One night a strange glow drifted through the forest. Nobody knew where it came from."],
  ['wandel', "In the morning everything was a little different. Leaves shimmered, mushrooms hummed, and the pool flickered."],
  ['hexe', "The witch felt it at once, right at the tip of her nose. “Herbs first,” she said. “Then riddles.”"],
  ['los', "So she took her scythe and set off, just like every morning."]
];
// Spätere Bildergeschichten: [Bild, Text, bewegte Ebene, Ton]. Bewegt werden nur ganze Ebenen, die Zeichnungen selbst bleiben stehen
const AUGEN = [[37.5,47.5,17],[62.5,47.5,17],[14,20,10],[86,24,11],[24,70,9],[78,72,10],[50,14,9],[8,48,8],[92,50,8],[36,86,8],[64,88,9],[50,68,12],[20,38,6],[80,40,6],[32,24,6],[68,22,7]];
const portalFilm = i => [
  ['fall'+i, "“It is over,” the witch whispers.", '<i class="kerzlicht"></i>', 'zisch', 'moor'],
  ['laecheln'+i, "One single word was still missing."],
  ['rot', "And she speaks it.", `<img class="ueber vergeht" src="${comicUri('ritual')}" alt="">`, 'macht'],
  ['riss', "The mist tears like old cloth.", `<img class="ueber reisst" src="${comicUri('spalte')}" alt="">`, 'grollen'],
  ['portal', "Beyond it there is no moor any more.", '<i class="puls"></i>', 'wumms'],
  ['dunkel', '', AUGEN.map(([x,y,b],n) => `<img class="oeffnet" src="${bildUri('rauge')}" alt="" style="left:${x-b/2}%;top:${y}%;width:${b}%;animation-delay:${n ? 1.6+n*.22 : 0.7}s">`).join(''), 'grollen']
];
const sonnenFilm = () => [['zerfall', "No gaze, no way. The portal collapses.", '<i class="puls"></i>', 'bruch'], ['sonne', "And for the first time, the sun rises over the moor.", `<img class="ueber vergeht" src="${comicUri('zerfall')}" alt="">`, 'mond', 'tag']];
let film = null;
function zeigFilm(bilder, ende){ film = {bilder, ende, i:0}; filmBild(); }
function filmBild(){
  const [n, t, dazu='', ton, lied] = film.bilder[film.i]; zeige('comic'); if(lied) Musik.ort(lied); if(ton) laut(ton);
  $('cbilder').className = ''; $('cbilder').innerHTML = `<figure><div class="rahmenbild"><img src="${comicUri(n)}" alt="">${dazu}</div><figcaption>${t || '&nbsp;'}</figcaption></figure>`; $('cweiter').textContent = "Continue"; $('cweg').textContent = "Skip";
}
function filmWeiter(alles){ if(!alles && ++film.i < film.bilder.length) return filmBild(); const {ende} = film; film = null; ende(); }
const ALTARBAU = [['saegen',"At home she saws all through the night."],['autsch',"She hammers. Mostly on the altar."],['tragen',"At sunrise she carries it to the pool."],['altar',"The altar lights up, and the frog moves in."]];
const TUTZEILE = {3:"Open “Decorate” and lay 2 tiles of forest floor.", 4:"Tap the altar in the pond and put the jar of flies on it."};
let seite = 0;
function tutorial(){
  if(st.tut === 0){ seite = 0; return comic(); }
  if(st.tut === 1) return wieseAuf();
  if(st.tut === 2) return comic();
  teich();
}
function comic(){
  zeige('comic'); $('cweg').textContent = "Skip intro"; const alt = st.tut === 2, [n,t] = GESCHICHTE[seite] || [];
  $('cbilder').className = alt ? 'vier' : ''; $('cbilder').innerHTML = alt ? ALTARBAU.map(([n,t],i) => `<figure style="animation-delay:${i*.9}s"><img src="${comicUri(n)}" alt=""><figcaption>${t}</figcaption></figure>`).join('') : `<figure><img src="${comicUri(n)}" alt=""><figcaption>${t}</figcaption></figure>`;
  $('cweiter').textContent = alt ? "To the pond" : seite === GESCHICHTE.length-1 ? "Gather Herbs" : "Continue";
}
function comicWeiter(){
  if(st.tut === 0 && ++seite < GESCHICHTE.length) return comic();
  if(st.tut === 0) st.tut = 1; else if(st.tut === 2){ st.tut = 3; st.lager.f = (st.lager.f||0)+2; }
  sichern(); if(st.tut === 1) return tutorial(); teich();
  fenster(`<div class="blatt"><h2>A Visit from the Magpie</h2>${bild('elster')}<p>“How prettily this glitters! I deal in everything a witch needs. And you clearly need more frogs.”</p><p>She gives you <b>2 tiles of forest floor</b>. Every species needs its own habitat, always two tiles.</p><button class="haupt" data-a="zu">Thank you!</button></div>`, teich);
}
// Läuft bei jedem Blick auf den Teich und prüft, ob die aktuelle Aufgabe geschafft ist
function tutSchritt(){
  if(st.tut === 3 && platz(st.grid,st.frogs,'f') > 0){
    st.tut = 4; st.lager.fliege = (st.lager.fliege||0)+1; const t = fange('laub'); sichern();
    return begegnung('laub', `The leaves are barely down when something rustles. ${t}`, () => { teich(); fenster(`<div class="blatt"><h2>The Magpie Is Amazed</h2>${bild('fliege')}<p>“That was quick! Here, a <b>jar of flies</b>. Put it on the altar and they will come all by themselves.”</p><p>A bait usually takes 30 minutes. This time the magpie helps things along a little.</p><button class="haupt" data-a="zu">Try it out</button></div>`, teich); });
  }
  if(st.tut === 5){
    st.tut = FERTIG; st.naechst = Date.now()+STD/3; sichern();
    fenster(`<div class="blatt"><h2>Your Adventure Begins</h2>${bild('unke')}<p>Three frogs, and each one is odd in its own way. This magic must come from somewhere.</p><p>In the <b>Hollow Oak</b> you will find trails, ingredients and new frogs. Weeds, stumps and an old stone still clutter your land. Tap them, some frogs can clear them away.</p><button class="haupt" data-a="zu">Let’s go</button></div>`, teich);
  }
}
function tutWeg(){ // Einleitung überspringen: gleicher Stand wie nach dem letzten Schritt
  if(st.tut >= FERTIG) return; ['teich','unke','laub'].forEach(id => { if(id === 'laub' && platz(st.grid,st.frogs,'f') < 1) [39,40].forEach(c => { if(st.grid[c] === '.') st.grid[c] = 'f'; }); if(!st.frogs.includes(id)) fange(id); });
  if(st.tut === 3 && st.lager.f >= 2) st.lager.f -= 2;
  st.tut = 5; W = null; sichern(); teich();
}
function probe(){ if(echt) return; sichern(); echt = st; st = neu(); st.t = 1; ort = {}; schau = 0; bauen = false; danach = null; dlg.close(); zieheAn(); tutorial(); }
function probeEnde(){ if(!echt) return; st = echt; echt = null; ort = {}; schau = 0; bauen = false; werkzeug = gewaehlt = null; W = null; zieheAn(); teich(); notiz("Back at your own pond."); }

/* ---------- Spielstand sichern und umziehen ---------- */
const MARKE = 'FROSCH1:';
const summe = t => { let h = 7; for(let i=0;i<t.length;i++) h = (h*31+t.charCodeAt(i)) >>> 0; return h.toString(36); };
const alsCode = () => { const t = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(st)))); return MARKE+summe(t)+':'+t; };
function ausCode(c){ // null, wenn etwas fehlt oder verändert wurde
  const m = c.replace(/\s+/g,'').match(/FROSCH1:([0-9a-z]+):([A-Za-z0-9+/=]+)/); if(!m || summe(m[2]) !== m[1]) return null;
  try { return pruefe(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[2]), z => z.charCodeAt(0))))); } catch { return null; }
}
const datum = t => new Date(t).toLocaleString('en-GB', {day:'numeric', month:'long', hour:'2-digit', minute:'2-digit'});
const kurz = x => `${x.frogs.length} frog species, ${x.staub.toLocaleString('en-GB')} magic dust, from ${datum(x.t)}`;
let neuerStand = null;
function spielstand(text=''){
  let alt = []; try { alt = Geraet ? JSON.parse(Geraet.sicherungen()) : []; } catch {}
  let vor = null; try { vor = pruefe(JSON.parse(localStorage.getItem(VORHER))); } catch {}
  fenster(kopf("Saved game") + (text ? `<p role="status"><b>${text}</b></p>` : '') + `<p>Your game saves itself. Here you can also back it up or take it to another device.</p>
  <h3>Take it along</h3><p class="reihe"><button class="haupt" data-a="standkopieren">Copy code</button>${Geraet ? "<button data-a=\"standdatei\">Save as a file</button>" : ''}</p>
  <h3>Import</h3><textarea id="standcode" rows="3" aria-label="Paste code" placeholder="Paste the code here" autocomplete="off" spellcheck="false"></textarea><p class="reihe"><button data-a="standlesen">Check code</button>${Geraet ? "<button data-a=\"standoeffnen\">Open a file</button>" : ''}</p>
  ${vor || alt.length ? `<h3>Older saves</h3><div class="liste">${vor ? "<button data-a=\"standalt\" data-id=\"vorher\">Game before the last import</button>" : ''}${alt.map(a => `<button data-a="standalt" data-id="${+a.nr}">Backup from ${datum(+a.zeit)}</button>`).join('')}</div>` : ''}`, teich);
}
async function standkopieren(){
  const c = alsCode(); let ok = false; try { if(Geraet) ok = Geraet.kopiere(c); else { await navigator.clipboard.writeText(c); ok = true; } } catch {}
  if(ok) return spielstand("Code copied! Paste it on the other device.");
  $('standcode').value = c; $('standcode').select(); notiz("Please copy the selected code by hand.");
}
function standFragen(x){
  if(!x) return spielstand("This isn’t a complete saved game. Nothing was changed.");
  neuerStand = x;
  fenster(kopf("Load this game?") + `<p><b>New:</b> ${kurz(x)}</p><p><b>Now:</b> ${kurz(st)}</p><p>Your current game is kept under “Older saves”.</p><div class="reihe"><button class="w" data-a="spielstand">Cancel</button><button class="haupt w" data-a="standladen">Load</button></div>`, teich);
}
function standladen(){
  if(!neuerStand) return; try { localStorage.setItem(VORHER, JSON.stringify(st)); } catch { return spielstand("The current game could not be backed up. Nothing was changed."); }
  try { Geraet?.sicherungAnlegen(); } catch {}
  st = neuerStand; neuerStand = null; ort = {}; schau = 0; sichern(); danach = null; dlg.close(); teich(); notiz("Game loaded.");
}
function standalt(id){ let t = null; try { t = id === 'vorher' ? localStorage.getItem(VORHER) : Geraet.sicherung(+id); standFragen(pruefe(JSON.parse(t))); } catch { standFragen(null); } }
window.vomGeraet = (art, t) => art === 'gesichert' ? spielstand(t ? "File saved." : "The file could not be saved.") : standFragen(ausCode(t || '')); // Antwort der App auf Datei-Dialoge
window.zurueck = () => { if(dlg.open){ if(imDungeon && !st.team.length) return true; dlg.close(); return true; } if(bild1 === 'mini'){ miniraus(); return true; } if(bauen){ TAT.baufertig(); return true; } return false; }; // Zurück-Taste

/* ---------- Eingaben ---------- */
/* ---------- Der verborgene Fluss und der ohne Nummer ----------
   st.fluss.da: 1 Spalt freigelegt, 2 bekannt; nr: gerettete Durchgestrichene als Bits; strich: 1 wächst im Becken (seit Spieltag t), 2 Becken leer, 3 Becken weggeräumt
   sicht/tag/wo: wie oft, wann zuletzt (+1) und wo er zugesehen hat
   akt: 0 nichts, 1 er hängt am Haus, 2 geflohen (spur: besuchte Orte), 3 Tür offen, 4 gerettet, Entscheidung offen, 5 lebt bei der Hexe, 6 ist frei */
const inFluss = () => st.run?.ort === 'fluss', inHalle = () => st.run?.ort === 'halle', amHaus = () => st.run?.ort === 'haus';
const zahlNr = () => VERLOREN.filter((_,i) => st.fluss.nr >> i & 1).length, erDa = () => st.fluss.akt === 5, erName = () => st.fluss.name || "Dash";
const blatt = (titel, b, text, knopf="Continue") => `<div class="blatt"><h2>${titel}</h2>${b ? bild(b) : ''}${text}${knopf ? weiterKnopf(knopf) : ''}</div>`;
const wahl = (a, t, spaeter="Later") => `<div class="reihe"><button class="w" data-a="zu">${spaeter}</button><button class="haupt w" data-a="${a}">${t}</button></div>`;
function flussGefunden(){
  st.fluss.da = 2; sichern(); laut('wasser');
  fenster(blatt("A damp crack", 'spalt', `<p>There is no rock behind the brittle wall. Cold air drifts towards you, and it smells of rain.</p><p>The crack is just wide enough. Behind it <b>a river is rushing</b>, and small lights are moving in the water.</p>${wahl('zumfluss', "Squeeze through")}`, ''), teich);
}
// Vom Teich aus wählt man ein Team, aus der Höhle geht es mit dem weiter, was man dabeihat
function zumFluss(){
  if(st.fluss.da < 2) return; const los = (hp={}, ladung=0, pack=gepackt()) => { st.run = {ort:'fluss', karte:karteFluss(), e:-1, weg:[], hp, ladung, pack}; sichern(); danach = null; dlg.close(); laut('wasser'); karte(); };
  if(inTief()) return los(st.run.hp, st.run.ladung, st.run.pack); if(!st.run) teamwahl("To the river", () => los());
}
function flussOrt(){ if(!inTief()) return; laut('wasser'); fenster(kopf("The Hidden River") + `<div class="blatt">${bild('flussort')}<p>${zahlNr() < VERLOREN.length ? "Small lights drift in the water. Some of them are swimming against the current." : "The water glows calmly. Ten small lights know you by name."}</p><button class="haupt" data-a="zumfluss">Follow the river</button>${st.fluss.akt === 3 ? "<button class=\"haupt\" data-a=\"halle\">To the open door</button>" : ''}</div>`); }
function flussPunkt(typ, e){
  const r = st.run;
  if(typ === 'kampf') return kaempfe(gruppeFluss(e)); if(typ === 'retten' || typ === 'boss') return kaempfe(typ === 'boss' ? ['hecht'] : gruppeFluss(e), 1);
  if(typ === 'rast'){ st.team.forEach(id => r.hp[id] = Math.min(hpMax(id), hpVon(id)+rastHeilt())); return fenster(blatt("A warm stone", 'k_rast', `<p>The water has worn it smooth. Your team lies down on it and lets its legs dangle. Each frog heals ${rastHeilt()} life.</p>${abdruckSatz()}`), weiterGehen); }
  const s = zwischen(24,40), f = finde(zufall(['perle','leuchtmoos','splitter']), 2); st.staub += s; laut('gold'); fenster(blatt("Washed ashore", 'k_truhe', `<p>A chest is wedged between two stones. Inside are ${s} magic dust and ${f}.</p>${glueck(.1)}${abdruckSatz()}`, "Pack it"), weiterGehen);
}
const abdruckSatz = () => Math.random() < .5 ? "<p>There are tracks in the mud beside it. A shoe on the left. A webbed foot on the right.</p>" : '';
// Wer als Nächstes gerettet wird: nach der fünften die ohne Nummer, danach die übrigen
const naechsteQuappe = () => st.fluss.strich ? VERLOREN.findIndex((_,i) => !(st.fluss.nr >> i & 1)) : zahlNr() > 4 ? -2 : VERLOREN.findIndex((_,i) => !(st.fluss.nr >> i & 1)); // -1: alle gerettet
const quappenBild = i => i === -2 ? 'quappe_strich' : 'quappe_'+(VERLOREN[i] || zufall(VERLOREN)).q;
const nummer = i => `<s class="nr">No. ${VERLOREN[i].nr}</s>`;
function flussSieg(s, gluecks, dazu, boss){
  const F = st.fluss, q = K.quappe, i = q?.wer, ziel = boss ? hechtBlatt : weiterGehen; if(boss){ F.siege++; F.tuer = 1; }
  if(!q) return fenster(blatt("The water grows calm", 'k_fisch', `<p>The fish vanish into the current. You find ${s} magic dust.</p>${dazu}`), ziel);
  if(q.herz < 1){ sichern(); laut('plumps'); return fenster(blatt("Gone under", q.b, `<p>The tadpole got a terrible fright and has vanished into the deep. It is not hurt. You will find it again next time.</p><p>The fish leave ${s} magic dust behind.</p>${dazu}${gluecks}`), ziel); }
  const extra = i === -2 ? 0 : i < 0 ? 20 : 40; st.staub += extra; laut('fund');
  if(i === -2){
    F.strich = 1; F.t = HEUTE(); sichern();
    return fenster(blatt("One without a number", 'quappe_strich', `<p>It was swimming all alone, far away from the others. A small sign still hangs from its tail.</p><p>There is <b>no number</b> on it. Just a thick, black line.</p>`, "Turn the sign over"), () => fenster(blatt("Just a line", 'strichschild', `<p>There is nothing on the back either. As if someone had pressed so hard that the quill broke.</p><p>The witch pockets the sign. She puts the tadpole in her hat, along with a little water. “This one is coming home with me.”</p><p>You also find ${s} magic dust.</p>${dazu}${gluecks}`, "Take it home"), ziel));
  }
  if(i < 0){ sichern(); return fenster(blatt("Swam too far again", q.b, `<p>You know this one! It waves its tail and swims back to the others as if nothing had happened.</p><p>You receive ${s+extra} magic dust.</p>${dazu}${gluecks}`), ziel); }
  F.nr |= 1 << i; const alle = zahlNr() === VERLOREN.length && !F.lohn; if(alle){ F.lohn = 1; st.kristall += 5; st.lager.flussbecken = (st.lager.flussbecken||0)+1; } sichern();
  fenster(blatt("Rescued!", q.b, `<p>${nummer(i)}</p><p>${VERLOREN[i].t}</p><p>The number appears in one of the reports. It was <b>crossed out</b>. Whoever it was did not throw it away. They hid it here.</p><p>You receive ${s+extra} magic dust. (${zahlNr()} of ${VERLOREN.length} rescued)</p>${dazu}${gluecks}`), !alle ? ziel : () => { klang(); fenster(blatt("All ten", 'flussbecken', "<p>They swim in circles around your feet, all ten of them, and the water becomes so bright that you squeeze your eyes shut.</p><p>When you open them again, <b>five magic crystals</b> are lying in the gravel. And a <b>Glowing River Basin</b> for your pond, so that they can visit you.</p>"), ziel); });
}
function hechtBlatt(){
  const F = st.fluss, erster = F.siege < 2; st.kristall++; st.run = null; besuchPruefen(true); sichern(); laut('knarz');
  fenster(blatt(erster ? "The end of the river" : "The Old Pike goes under", erster || F.akt > 2 ? F.akt > 2 ? 'flusstuer_auf' : 'flusstuer' : 'hecht', erster ? "<p>The Old Pike drops a <b>magic crystal</b> and sinks back into the reeds. Behind him the river simply ends.</p><p>There is a <b>door</b>. It has no lock and no handle, only a hollow. The hollow is shaped like a crystal.</p><p>You try every crystal you have. None of them fits.</p>" : `<p>He had another <b>magic crystal</b> in his belly. ${F.akt > 2 ? "The door behind him stands open, and nobody closes it." : "The door behind him is still shut."}</p>`, "Back to the pond"), teich);
}
/* Das Becken am Ufer: Drei Spieltage lang wächst sie, dann ist sie fort */
const wuchsTag = () => Math.max(0, Math.min(WACHSTAGE, HEUTE()-st.fluss.t));
function becken(){
  const F = st.fluss; if(F.strich === 2){ F.strich = 3; sichern(); laut('plumps'); return fenster(blatt("The basin is empty", 'becken3', "<p>The water is still moving.</p><p>The witch looks into it for a long time. Then she puts the basin away and leaves the garden door open a crack.</p>", "Hm."), teich); }
  fenster(kopf("The basin") + `<div class="blatt">${bild('becken'+wuchsTag())}<p>${["It swims right at the bottom, where it is darkest. The food is gone every time, though.","It has grown legs. They are rather long legs. Whenever you look away, it looks at you.","It hardly fits inside any more. Last night the water glowed, and the other frogs did not croak."][Math.min(2, wuchsTag())]}</p></div>`, teich);
}
/* Er sieht zu, gut versteckt: nur draußen, höchstens einmal je Spieltag und nie zweimal hintereinander am selben Ort. Am Baumstumpf und auf den Gleisen gehört er zur gezeichneten Landschaft */
const LAUERSTIL = {fels:'right:-24px;top:-3%;rotate:-34deg', dorn:'left:4%;bottom:11%', quelle:'left:35%;top:49%;scale:1 -1', geode:'left:1%;bottom:-3px', wiese:'right:7%;top:1%', wild:'right:13%', tief:'left:17%;top:-7px'}, LAUERORT = [...Object.keys(LAUERSTIL), 'stumpf', 'gleis'];
const lauerfrei = o => { const F = st.fluss; return LAUERORT.includes(o) && F.strich > 1 && !F.akt && F.sicht < SICHTUNGEN && F.tag !== HEUTE()+1 && LAUERORT.indexOf(o)+1 !== F.wo && !echt; };
const gesehen = o => { const F = st.fluss; F.sicht++; F.tag = HEUTE()+1; F.wo = LAUERORT.indexOf(o)+1; sichern(); };
const lauertHier = (m, o) => m.er ??= lauerfrei(o) && Math.random() < .5 ? 1 : 0; // wird einmal je Minispiel ausgewürfelt; 2: war schon zu sehen
function lauer(sicher){
  const o = bild1 === 'mini' ? M?.h?.a : bild1 === 'wild' && inTief() ? 'tief' : bild1; if(!LAUERSTIL[o] || !lauerfrei(o) || document.hidden || dlg.open || $('lauer') || !sicher && Math.random() > .3) return;
  gesehen(o); const n = st.fluss.sicht, w = {geode:26, wild:26+n*2, tief:44+n*2}[o] || 42+n*3, wo = o === 'wiese' ? $('gras').parentElement : $(bild1 === 'mini' ? 'mbox' : bild1), dazu = o === 'wild' ? `;top:${121-w*.8}px` : '';
  wo.insertAdjacentHTML('beforeend', `<button id="lauer" class="${o}" data-a="lauer" aria-label="Two violet eyes" style="${LAUERSTIL[o]}${dazu};width:${w}px">${bild(o === 'tief' ? 'er_klebt' : 'er_lauert')}</button>`);
  const X = $('lauer'); setTimeout(() => X.classList.add('weg'), 3400); setTimeout(() => X.remove(), 4400);
}
setInterval(lauer, 6000);
/* Die Nacht, in der er sich verwandelt */
const verwandlung = () => [['v_altar',"In the middle of the night, someone is sitting on the altar.",'','mond','tief'],['v_augen',"You know those eyes. They have been watching you all along.",'','raune'],['v_bricht',"Something cracks. He grows bigger. And longer. And it does not stop.",'','bruch'],['v_spur',"Wet hands climb up the side of the house.",'','plumps'],['v_laterne',"“You?” says the witch. She still has the sign in her pocket.",'','knarz'],['v_haus',"There is a crystal in his chest. He clings to your house as if it were the only thing that had ever been his.",'','stalker']];
function hausWache(){ fenster(blatt("He is clinging to your house", 'er_wand', `<p>The house creaks and pulls in its head. Violet light flickers in the windows.</p><p>He has done something to your frogs. Two of them are looking at you, and their eyes are empty.</p>${wahl('hauskampf', "Defend the house", "Not yet")}`, ''), teich); }
function hausKampf(){
  if(st.fluss.akt !== 1 || st.run) return; teamwahl("Defend the house", () => {
    const da = st.frogs.filter(id => !st.team.includes(id)).sort(() => Math.random()-.5), arm = [...da.filter(id => FROSCH[id].sel === "rare" || FROSCH[id].nur), ...da].slice(0,2).map(id => gebannt(mitK(id,'a'), st.baum));
    st.run = {ort:'haus', hp:{}, ladung:0, pack:gepackt()}; sichern(); danach = null; dlg.close(); kaempfe(arm.length > 1 ? [arm[0],'stalker',arm[1]] : [...arm,'stalker']);
  });
}
function hausSieg(s, gluecks){
  const F = st.fluss, frei = K.u.filter(x => x.bann); F.akt = 2; F.spur = 0; st.kristall += 3; st.run = null; besuchPruefen(true); sichern(); laut('weg');
  fenster(blatt("He lets go", 'er_muede', `<p>He falls off the house, lies there for a moment and looks at you all. Then he runs. Not to the forest. <b>Down below.</b></p>${frei.length ? `<p>The eyes of ${reihung(frei.map(x => x.n))} are clear again. By the time they are home, nobody remembers what happened.</p>` : ''}<p>Three <b>magic crystals</b> are stuck in the floorboards, along with ${s} magic dust.</p>${gluecks}<p>A <b>wet trail</b> leads through the garden.</p>${wahl('spur', "Follow the trail")}`, ''), teich);
}
/* Die Spur: fünf stille Orte, an jedem tippt man die Abdrücke nacheinander an. Der Ort wird gespeichert */
const SPUR = [[6,"Through the Wilds","The prints are still wet. Everything is quiet, even the crickets."],[7,"Down the hole","He did not climb. He jumped."],[7,"Through the Crystal Cave","The crystals he passed have gone dark."],[11,"Along the river","The tadpoles are all swimming the same way. They are showing you where to go."],[11,"To the very end","The steps get shorter here. He was walking, not running any more."]], SCHRITT = [[24,86],[42,74],[27,61],[47,49],[33,37],[52,27]];
let tritt = 0;
function spur(){ if(st.fluss.akt !== 2 || st.run) return; danach = null; if(dlg.open) dlg.close(); if(st.fluss.spur >= SPUR.length) return offeneTuer(); tritt = 0; zeige('spur'); Musik.ort('tief'); malSpur(); }
function malSpur(){
  const [n, titel, text] = SPUR[st.fluss.spur], um = st.fluss.spur % 2; $('spurtitel').textContent = titel; $('spurtext').textContent = text; $('spurbild').style.backgroundImage = `url("${szene(n)}")`;
  $('spurbild').innerHTML = SCHRITT.slice(0, tritt+1).map(([x,y],i) => `<button class="${i < tritt ? 'war' : ''}" data-a="tritt" data-id="${i}" ${i < tritt ? 'disabled' : ''} aria-label="Wet print" style="left:${um ? 88-x : x}%;top:${y}%;--s:${1.15-i*.11};--w:${(i%2 ? 24 : -14)*(um ? -1 : 1)}deg">${bild('abdruck')}</button>`).join('');
}
function trittAuf(i){ if(bild1 !== 'spur' || +i !== tritt) return; laut('plumps'); if(++tritt < SCHRITT.length) return malSpur(); st.fluss.spur++; sichern(); spur(); }
function offeneTuer(){
  const F = st.fluss; F.akt = 3; F.ankh = 1; sichern(); laut('knarz');
  fenster(blatt("He left it open", 'flusstuer_auf', "<p>The door at the end of the river stands open. In the hollow sits the crystal from his chest. He <b>took it out himself</b>.</p><p>You pull it out. The door does not move.</p>", "Pocket the crystal"), () => { laut('raune'); fenster(blatt("The Ankh Crystal", 'ankhkristall', `<p>It is warm. Far below, much deeper than the river, a voice says:</p><p><b>“Leave it open.”</b></p><p>Then you hear a splash. A big one. And after that, someone holding on.</p>${wahl('halle', "Go inside")}`, ''), teich); });
}
/* Hinter der Tür: Er klammert sich an einen Felsen, und dein Team hält drei Runden lang die Riesenfische fern */
function zurHalle(){ if(st.fluss.akt !== 3 || st.run && !inTief()) return; const los = r => { st.run = {ort:'halle', welle:0, er:ERLEBEN, hp:r.hp || {}, ladung:r.ladung || 0, pack:r.pack || gepackt()}; sichern(); halleWeiter(); }; st.run ? los(st.run) : teamwahl("Through the door", () => los({})); }
function halleWeiter(){
  const w = st.run.welle, da = [["The Flooded Hall",'rwels',"<p>Behind the door the water reaches up to the ceiling. A rock juts out in the middle, and he is clinging to it. He is hurt.</p><p>Something <b>gigantic</b> is circling. Next to these fish, even he looks small.</p><p>When he recognizes you, he flinches. Then he looks at the water. Then back at you.</p>"],["It is getting tight",'raal',"<p>The catfish is gone. He looks at your frogs as if he could not count how many there are.</p><p>Something long and smooth winds itself around the rock.</p>"],["The oldest of them all",'uralt',"<p>The water goes still. An eye opens below you. It is bigger than the door.</p><p>He stands up on his hind legs. This time he stands <b>in front of</b> your frogs.</p>"]][w];
  laut(da[1]); fenster(blatt(da[0], w === 2 ? 'uralt' : 'er_fels', `${da[2]}${w ? '' : "<p>Protect him. Everything that helps your team helps him too.</p>"}${wahl('hallekampf', "Protect him!", "Retreat")}`, ''), () => { st.run = null; sichern(); teich(); });
}
function halleKampf(){ if(!inHalle()) return; danach = null; dlg.close(); kaempfe(HALLE[st.run.welle]); }
function halleSieg(s, gluecks){
  const r = st.run, F = st.fluss; r.er = Math.min(ERLEBEN, K.u.find(x => x.gast).hp+35); st.team.forEach(id => r.hp[id] = Math.min(hpMax(id), hpVon(id)+rastHeilt())); r.welle++;
  if(r.welle < HALLE.length){ sichern(); return fenster(blatt("A moment of rest", 'er_fels', `<p>${["The catfish turns away and takes the current with it. Your frogs and he gasp for air.","The eel slides off the rock and disappears. He rubs his ribs and shifts aside a little to make room for your frogs."][r.welle-1]}</p><p>You fish ${s} magic dust out of the water.</p>${gluecks}`), halleWeiter); }
  F.akt = 4; st.kristall += 5; st.run = null; besuchPruefen(true); sichern(); entscheidungsFilm();
}
/* Die Entscheidung. Sie lässt sich nicht wegklicken, und wer das Spiel vorher schließt, bekommt sie beim nächsten Mal wieder */
const entscheidungsFilm = () => zeigFilm([['e_tiefe',"The eye closes. Something very old sinks back into the deep.",'','uralt','tief'],['e_finger',"His fingers are still holding on to the rock. They are trembling.",'','plumps'],['e_froesche',"Your frogs sit down beside him. Nobody says a word.",'','gesang'],['e_beugt',"Then he bends down. He could simply swallow you.",'','knarz'],['e_augen',"The evil glow runs out of his eyes. The violet stays. It has always been his own.",'','wasser','mond']], entscheidung);
function entscheidung(){
  fenster(`<h2 class="mitte">An old sign</h2><img class="stube" src="${comicUri('e_schild')}" alt="The witch holds a sign with a thick line on it"><p>The witch takes the small sign out of her pocket. No number. Just a line.</p><p>“You belong to nobody,” she tells him. “Not you. Not any of you.” He looks at her. He waits.</p><div class="reihe"><button class="haupt w" data-a="entscheide" data-id="5">Come home with us</button><button class="haupt w" data-a="entscheide" data-id="6">You are free</button></div>`, entscheidung);
}
function entscheide(a){
  const F = st.fluss; if(F.akt !== 4) return; F.akt = +a === 5 ? 5 : 6; sichern(); danach = null; dlg.close();
  if(erDa()) return zeigFilm([['e_kopf',"He lays his head down beside her hand, very carefully. He does not know how this works. She shows him.",'','mond','ende'],['e_name',"She wipes the line off the sign. Now there is room for a name.",'','licht']], () => { teich(); erNamen(() => zeigFilm([['e_ritt',`“${erName()},” says the witch. Then the sun comes up.`,'','lohn','tag']], () => { teich(); notiz(`${erName()} curls up around the witch’s house and falls asleep at once.`); })); });
  zeigFilm([['e_wurf',"The sign flies far out and goes under. Nobody will ever hang it around anyone’s neck again.",'','plumps','mond'],['e_winkt',"On the shore he turns around one more time.",'','gesang','tag']], () => { F.gabe = HEUTE()+1; sichern(); teich(); notiz("There is now a small shelter on the shore. In case he ever comes to visit."); });
}
function erNamen(weiter){ // weiter: nach der Rettung folgt noch ein Bild
  const neu = typeof weiter === 'function'; fenster(`<div class="blatt"><h2>${neu ? "What is your name?" : "A New Name"}</h2>${bild('er_wach')}<p>${neu ? "He tilts his head. He has never thought about it before." : "He answers to any name, as long as you say it kindly."}</p><input id="tiername" maxlength="14" value="${neu ? '' : erName()}" placeholder="Dash" aria-label="Name"><button class="haupt" data-a="zu">That is his name</button></div>`, () => { st.fluss.name = tierName($('tiername')?.value) || erName(); sichern(); laut('brumm'); neu ? weiter() : (teich(), reittier()); });
}
/* Zu Hause: Er schläft um das Hexenhaus gerollt, nachts in seiner Hütte, und trottet hinterher, wenn das Haus spazieren geht */
let erUnterwegs = false, erKette = Promise.resolve();
const HUTTENORT = .015, erImHaus = () => st.fluss.hutte > 0 && nacht(), erPlatz = () => erImHaus() ? HUTTENORT*app.clientWidth-8 : hausOrt*app.clientWidth-16;
const erBild = (n, zusatz='') => { const E = $('reit'); E.dataset.bild = n; E.innerHTML = bild(n)+zusatz; };
function erZeigen(){
  const F = st.fluss, B = $('becken'), U = $('hutte'), E = $('reit'), Kl = $('klammer'); if(F.strich === 1 && wuchsTag() >= WACHSTAGE){ F.strich = 2; sichern(); }
  B.hidden = F.strich !== 1 && F.strich !== 2; if(!B.hidden){ B.innerHTML = bild('becken'+wuchsTag()); B.setAttribute('aria-label', "Basin on the shore"); }
  Kl.hidden = F.akt !== 1; if(!Kl.hidden) Kl.innerHTML = bild('er_wand'); $('haus').classList.toggle('befallen', F.akt === 1);
  U.hidden = !(erDa() && F.hutte || F.akt === 6); if(!U.hidden){ U.innerHTML = bild(erDa() ? 'hutte'+F.hutte : 'unterschlupf')+(erDa() && nacht() && !erUnterwegs ? '<i>z z z</i>' : ''); U.setAttribute('aria-label', erDa() ? "His hut" : "A small shelter"); }
  if(erUnterwegs) return; const da = F.akt === 6 && F.gabe !== HEUTE()+1 && HEUTE()%2 < 1 && !nacht(); E.hidden = !(F.akt === 2 || erDa() && !erImHaus() || da); E.className = F.akt === 2 ? 'spur' : erDa() ? '' : 'gast'; if(E.hidden) return;
  E.style.transition = 'none'; if(F.akt === 2){ erBild('abdruck'); E.style.left = '40%'; E.setAttribute('aria-label', "A wet trail"); }
  else if(erDa()){ erBild('er_schlaf','<i>z z z</i>'); E.style.left = erPlatz()+'px'; E.setAttribute('aria-label', `${erName()} is sleeping by the house`); }
  else { erBild('er_wach'); E.style.left = '2%'; E.setAttribute('aria-label', "He is visiting"); }
}
async function erGeht(ziel, ms, n){ const E = $('reit'), von = parseFloat(E.style.left) || 0; erBild(n); E.classList.add('geht'); E.classList.toggle('rechts', ziel > von); E.style.transition = `left ${ms}ms linear`; void E.offsetWidth; E.style.left = ziel+'px'; await warte(ms); E.classList.remove('geht'); }
// Steht das Haus auf, wacht er auf, gähnt und kommt langsam nach. Aufgeholt wird erst, wenn es sich wieder setzt
function erFolgt(px){
  if(!erDa()) return; if(!erUnterwegs){ erUnterwegs = true; const E = $('reit'); E.style.transition = 'none'; E.style.left = erPlatz()+'px'; E.hidden = false; E.classList.remove('rechts'); erBild('er_muede'); erKette = warte(1500); }
  erKette = erKette.then(() => warte(700)).then(() => erGeht(px-16, Math.max(1300, Math.abs(px-16-(parseFloat($('reit').style.left) || 0))*36), 'er_muede'));
}
const erSchlaeft = () => { if(erUnterwegs) erKette = erKette.then(async () => { if(erImHaus()) await erGeht(erPlatz(), Math.max(1300, Math.abs(erPlatz()-(parseFloat($('reit').style.left) || 0))*36), 'er_muede'); await warte(900); erUnterwegs = false; $('reit').classList.remove('rechts'); if(bild1 === 'teich') erZeigen(); }); };
async function ausritt(ziel){ // er holt die Hexe ab, trägt sie ein Stück und legt sich wieder hin
  const X = $('hexenbild'), E = $('reit'), w = app.clientWidth; erUnterwegs = true; erBild('er_wach'); await warte(700);
  await erGeht(hexeOrt*w-26, Math.max(900, Math.abs(hexeOrt*w-26-parseFloat(E.style.left))*20), 'er_lauf'); X.style.visibility = 'hidden'; E.classList.add('ritt'); laut('brumm');
  const ms = Math.max(1200, Math.abs(ziel-hexeOrt)*w*19), L = ziel < hexeOrt; hexeOrt = ziel; tierLauf(ms, L); await erGeht(ziel*w-26, ms, 'ritt');
  X.style.transition = 'none'; X.style.left = ziel*100+'%'; X.classList.toggle('links', L); X.style.visibility = ''; $('tier')?.classList.remove('geht'); E.classList.remove('ritt'); await erGeht(erPlatz(), Math.max(900, Math.abs(erPlatz()-parseFloat(E.style.left))*26), 'er_lauf');
  erUnterwegs = false; E.classList.remove('rechts'); if(bild1 === 'teich') erZeigen();
}
function erTippen(){
  const F = st.fluss; if(F.akt === 1) return hausWache(); if(F.akt === 2) return st.run ? notiz("A wet trail. Come home from your outing first.") : fenster(blatt("A wet trail", 'abdruck', `<p>Long fingers, spread wide. They lead through the garden and into the Wilds.</p>${wahl('spur', "Follow the trail")}`, ''), teich);
  if(erDa()){ laut('brumm'); herzen($('reit')); return reittier(); }
  if(F.akt === 6){ const f = finde(zufall(['perle','leuchtmoos','splitter','quell']), zwischen(2,4)); F.gabe = HEUTE()+1; sichern(); laut('fund'); fenster(blatt("He is visiting", 'er_wach', `<p>He sits on the shore and pretends to be here by chance. At your feet lies: ${f}.</p><p>Then he looks over at the witch’s house. For quite a long time.</p>${wahl('mitkommen', "Would you like to stay?", "See you soon!")}`, ''), teich); }
}
function mitkommen(){ const F = st.fluss; if(F.akt !== 6) return; F.akt = 5; sichern(); danach = null; dlg.close(); teich(); erNamen(() => { klang(); teich(); notiz(`${erName()} curls up around the witch’s house. He was only waiting for you to ask.`); }); }
const hutteTippen = () => erDa() ? hutte() : fenster(kopf("A small shelter") + `<div class="blatt">${bild('unterschlupf')}<p>The grass inside is pressed flat. Someone sleeps here sometimes.</p><p>He drops by now and then during the day.</p></div>`, teich);
const SATTELWARE = {rot:{n:"Red Saddle"}, moos:{n:"Moss Saddle", s:150, z:{leuchtmoos:4}}, nacht:{n:"Night Saddle", s:300, z:{faden:4}}};
const kosten = W => [W.b && mal(W.b,"plank","planks"), W.s && `${W.s} magic dust`, ...Object.entries(W.z || {}).map(([k,n]) => menge(k,n))].filter(Boolean).join(', '), leistbar = W => st.bretter >= (W.b||0) && zuchtReicht({s:W.s||0, z:W.z||{}}), zahleW = W => { st.bretter -= W.b||0; st.staub -= W.s||0; for(const z in W.z) st.ing[z] -= W.z[z]; };
function reittier(text=''){
  const F = st.fluss; if(!erDa()) return; fenster(kopf(erName()) + `<div class="blatt">${bild('ritt')}<p role="status">${text || zufall(["He sleeps a lot. He has some catching up to do.","When the house goes for a walk, he wakes up and trots along behind.","He does not like small fish. Or big ones.","Sometimes the frogs sit on his back. Then he keeps very still."])}</p><p>He does not fight. But he can <b>climb</b>: once per outing he takes you to a place on the map that no path leads to.</p></div>
  <h3>Saddle</h3><div class="drei moebel">${Object.entries(SATTELWARE).map(([k,W]) => { const da = F.sattel.includes(k); return `<button data-a="sattel" data-id="${k}" aria-pressed="${F.sitzt === k}" ${da || leistbar(W) ? '' : 'disabled'}>${W.n}<small>${da ? F.sitzt === k ? "wearing it" : "put it on" : kosten(W)}</small></button>`; }).join('')}</div><p class="reihe"><button class="haupt" data-a="hutte">${F.hutte ? "His hut" : "Build a hut"}</button><button data-a="ername">Rename</button></p>`, teich);
}
function sattel(k){ const F = st.fluss, W = SATTELWARE[k]; if(!W || !erDa()) return; const neu = !F.sattel.includes(k); if(neu){ if(!leistbar(W)) return; zahleW(W); F.sattel.push(k); laut('stich'); } F.sitzt = k; sattelAn(); sichern(); reittier(neu ? "He turns around once to get a look at it." : ''); }
function sattelAn(){ sattelFarbe = st.fluss.sitzt; delete uri.ritt; delete uri.er_lauf; }
const hatMoebel = k => MOEBELWARE[k].b === undefined ? k !== 'schloss' || st.fluss.lohn > 0 : st.fluss.hab.includes(k);
function hutte(text=''){
  const F = st.fluss, n = F.hutte, N = HUTTE[n+1]; if(!erDa()) return;
  fenster(kopf(n ? HUTTE[n].n : "A hut for "+erName()) + (n ? `<img class="stube" src="${raumUri(n, F.moebel, nacht())}" alt="The inside of his hut">` : `<div class="blatt">${bild('hutte1')}</div>`) + `<p role="status">${text || (n ? nacht() ? "He is asleep. Only his feet are running a little." : "He shows you everything. Twice." : "So far he has been sleeping next to the witch’s house. He has never had a roof of his own.")}</p>
  ${N ? `<button class="${leistbar(N) ? 'haupt' : ''}" data-a="hutteplus" ${leistbar(N) ? '' : 'disabled'}>${n ? "Extend" : "Build"}: ${N.n}<small>${kosten(N)}</small></button>` : ''}
  ${n ? Object.entries(MOEBELPLATZ).map(([p,t]) => `<h3>${t}</h3><div class="drei moebel bilder">${Object.entries(MOEBELWARE).filter(([,W]) => W.p === p).map(([k,W]) => { const da = hatMoebel(k), an = F.moebel[p] === k; return `<button data-a="moebel" data-id="${k}" aria-pressed="${an}" ${da || W.b !== undefined && leistbar(W) ? '' : 'disabled'}><img src="${moebelUri(p,k)}" alt="">${W.n}<small>${da ? an ? "put away" : "set up" : W.b === undefined ? "still missing" : kosten(W)}</small></button>`; }).join('')}</div>`).join('') : ''}<p><button data-a="reittier">To ${erName()}</button></p>`, teich);
}
function huttePlus(){ const F = st.fluss, N = HUTTE[F.hutte+1]; if(!erDa() || !N || !leistbar(N)) return; zahleW(N); F.hutte++; sichern(); laut('ast'); setTimeout(klang, 300); hutte(['',"He lies down in it straight away. Four posts and a roof, and all of it belongs to him.","He knocks on the wall. It knocks back, that is how thick it is.","Now he has windows. He looks out, goes out and looks in."][F.hutte]); }
function moebel(k){ const F = st.fluss, W = MOEBELWARE[k], y = dlg.scrollTop; if(!W || !erDa() || !F.hutte) return; if(!hatMoebel(k)){ if(W.b === undefined || !leistbar(W)) return; zahleW(W); F.hab.push(k); laut('ast'); } else laut('blatt'); if(F.moebel[W.p] === k) delete F.moebel[W.p]; else F.moebel[W.p] = k; sichern(); hutte(); dlg.scrollTop = y; }
// Klettern: einmal je Ausflug sind auf der nächsten Etappe alle Orte offen
const klettert = r => r.klett === 1, kannKlettern = r => erDa() && !r.klett && r.e >= 0 && r.karte[r.e+1]?.some((_,i) => !verbunden(r.karte, r.e, r.weg[r.e], i));
function klettern(){ const r = st.run; if(!r?.karte || !kannKlettern(r)) return; r.klett = 1; sichern(); laut('brumm'); karte(); }
/* Die Verlorenen: wer aus dem Fluss gerettet wurde */
function verlorene(i){
  const F = st.fluss; if(i !== undefined && F.nr >> i & 1) return fenster(kopf("Rescued") + `<div class="blatt">${bild('quappe_'+VERLOREN[i].q)}<p>${nummer(+i)}</p><p>${VERLOREN[i].t}</p></div><button data-a="verlorene">Back</button>`, bild1 === 'teich' ? teich : null);
  const er = F.strich > 1 ? `<div class="einer">${F.akt < 4 ? "<span class=\"schlitze\" role=\"img\" aria-label=\"Two violet slits\"><i></i><i></i></span>" : bild('er_wach')}<p>${F.akt < 4 ? '' : erDa() ? `${erName()} has a name now.` : "He is free."}</p></div>` : '';
  fenster(kopf("The Lost Ones") + `<p>${zahlNr()} of ${VERLOREN.length} rescued from the river.</p><div class="buch">${VERLOREN.map((V,j) => F.nr >> j & 1 ? `<button data-a="verlorene" data-id="${j}">${bild('quappe_'+V.q)}${nummer(j)}</button>` : `<button class="neu" disabled>${bild('quappe_'+V.q)}Unknown</button>`).join('')}</div>${er}${F.ankh ? `<p class="fund">${bild('ankhkristall')} The Ankh Crystal. It is still warm. At night the witch puts it under her pillow and does not know why.</p>` : ''}<button data-a="buch">Back to the bestiary</button>`, bild1 === 'teich' ? teich : null);
}

const TAT = {baum:() => { if(H().samen === 1) return pflanze(); if(H().samen < 3) return notiz("A little seedling. Tomorrow there will be more to see."); knospe = null; hexenbaum(); }, knospe(z){ const [a,i] = z.split(':'); knospe = [a,+i]; const y = dlg.scrollTop; hexenbaum(); dlg.scrollTop = y; }, wachse, skill,
 
  sprache(l){ if(l === window.SPRACHE) return; if(gestartet) sichern(); try { localStorage.setItem('froschteich-sprache', l); } catch {} location.reload(); },
  stumm(k){ stumm[k] = !stumm[k]; try { localStorage.setItem('froschteich-stumm', JSON.stringify(stumm)); } catch {} if(k === 'musik') Musik.stumm(stumm.musik); else klang(); haus(); },
  start(){ gestartet = true; gesichert = abdruck(); besuchPruefen(); if(st.tut < 3) return tutorial(); if(st.run) weiterreisen(); else teich();
    if(st.neuigkeit === 20){ delete st.neuigkeit; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('spalt')}<p>Deep below the Wilds, <b>something is rushing</b>. ${st.hoehle.gelesen >= FLUSSNOTIZ ? "Keep an eye on the brittle walls in the Crystal Cave. One of them is damp." : `Those who know enough of the old notes know where to dig. ${st.filin ? "Professor Filin deciphers them at night." : ''}`}</p><p>Some things were crossed out so that nobody would find them.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, teich); }
    else if(st.neuigkeit === 19){ st.neuigkeit = 20; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('froschfigur')}<p>Tree stumps sometimes hold a <b>Carving Block</b>. Carve it into figurines that bring luck for a while.</p><p><b>Fences</b> now stand on the edges of tiles, and you can turn decorations in <b>four directions</b>. Pets can wear up to <b>three costume pieces</b> at once.</p><p>There are <b>ramps</b> on the old tracks, and <b>bouncy mushrooms</b> grow on the tree stumps. And in a fight, the <b>Effects</b> button explains what is active.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, () => TAT.start()); }
    else if(st.neuigkeit === 18){ st.neuigkeit = 19; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('schwfeder')}<p>Something was stolen from the <b>magpie</b>. If she likes you, she will tell you about it.</p><p>${st.moor.blicke ? "A path has opened in the <b>Misty Moor</b> that leads much deeper. Something is clattering down there." : "People say that beyond the Misty Moor lies an even <b>deeper moor</b>. The way opens once the blood-red portal is closed."}</p><p>And the game now speaks <b>German and English</b>. You can switch on the title screen and in the witch’s house.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, () => TAT.start()); }
    else if(st.neuigkeit === 17){ st.neuigkeit = 18; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('kristall')}<p>At last, something to do for your <b>magic crystals</b>:</p><p>The <b>witch’s tree</b> has grown. Every branch has new buds, and at the very top there is a branch for your home.</p><p>At the altar you can build <b>more breeding pools</b>. If you add crystals to a batch of spawn, the right pair is sure to bring forth a bred frog.</p><p>And you now knead the <b>cave bait</b> yourself.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, () => TAT.start()); }
    else if(st.neuigkeit === 16){ st.neuigkeit = 17; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2><img src="${tierBild('katze')}" alt=""><p>Things are getting cosy: the <b>workshop</b> has lots of new decorations, now sorted by theme. Some themes only open up as the story goes on.</p><p>You can grow herbs in <b>raised beds</b>. Plant two different ones together and something new will grow.</p><p>Three <b>pets</b> are looking for a home. Look around the witch’s house in the evening, keep your eyes open in the Wilds, and put up something that glitters.</p>${istDezember() ? "<p>Until 31 December there are also <b>Christmas decorations</b> in the workshop and at the magpie’s.</p>" : ''}<p>And every thirteenth night the moon turns … well, you’ll see.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, () => TAT.start()); }
    else if(st.neuigkeit === 15){ st.neuigkeit = 16; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('buch15')}<p><b>Breeding:</b> two different species now always have offspring. It strengthens one of the two species, and you can see their breeding level in the bestiary. There are also said to be <b>new rare crosses</b>.</p><p><b>Cauldron:</b> you can upgrade it and brew several potions at once.</p><p><b>Bones</b> have found a buyer lately, someone who is only awake at night.</p><p>${st.moor.blicke ? "And a cloaked stranger has been seen in the <b>Wilds</b>. He seems to be waiting for you." : "Rumour has it that something glows deep beneath the Wilds. Only those who have defeated the Thousand-Gaze know the way."}</p>${st.hoehle.samen ? '' : "<p>The <b>witch’s tree</b> now has to be planted first. Nobody has found the seed for it yet.</p>"}<button class="haupt" data-a="zu">Lovely!</button></div>`, () => TAT.start()); }
    else if(st.neuigkeit === 14){ st.neuigkeit = 15; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('baum2')}<p>There is now a <b>witch’s tree</b>. You make it blossom with magic crystals: it strengthens all your frogs and gives you new witch skills.</p><p>Also, <b>every star</b> now gives 3 life.</p><p>While decorating you can tap <b>ground</b> you have laid and pack it up. Frogs without a home wait at the pond until you build them a new one.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, () => TAT.start()); } // gleich weiter zu 15: ohne Samen gibt es den Baum noch nicht
    else if(st.neuigkeit === 13){ st.neuigkeit = 14; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('tasche')}<p>Many new <b>research goals</b> are waiting in the bestiary. Once you complete one, the next step appears, and at the end there is something special.</p><p>Every metre up the <b>tree stump</b> pays off now: the higher you get, the better the loot.</p><p>You can use potions and bird food straight from your <b>bag</b>.</p><p>And something is going on in the Misty Moor. The Aunties have gone so quiet.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, teich); }
    else if(st.neuigkeit === 12){ st.neuigkeit = 13; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('laich2')}<p>You can now <b>breed</b> frogs at the altar. If it works, the whole species grows stronger, in five levels. ${st.moor.buch ? "You already have the breeding book." : "For that you first need the breeding book."}</p><p>And keep your eyes open: very rarely a frog turns up in a <b>glittering</b> colour.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, teich); }
    else if(st.neuigkeit === 11){ st.neuigkeit = 12; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2><img src="${kleidUri('kopf','kokoschnik')}" alt=""><p><b>Twelve new pieces</b> are waiting in the wardrobe. Each one teaches you a <b>spell</b> that you can attach to any other piece of clothing. That way you can wear whatever you like.</p><p>Sewing now needs the right ingredients from all over the forest. Whatever already hangs in your wardrobe remains yours.</p><p>Your frogs are also discovering their <b>decorations</b>: they swing, live in the cottage and dance in front of the music box. Tap an item to call a frog.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, teich); }
    else if(st.neuigkeit === 10){ st.neuigkeit = 11; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('tasche')}<p>From <b>4 stars</b> on, every species learns a third ability at the altar. From <b>5 stars</b> on, you can strengthen one of your choice once more.</p><p>Tap your <b>bag</b> at the top left to see everything you own. In the bestiary you can swipe from frog to frog, and at the magpie’s you can buy several pieces at once.</p><p>The first tap on the <b>altar</b> now collects the dust, the next one opens it. In the cauldron, <b>smudged pages</b> are waiting that become readable as you experiment.</p><button class="haupt" data-a="zu">Lovely!</button></div>`, teich); }
    else if(st.neuigkeit === 9){ st.neuigkeit = 10; const id = [...st.frogs].sort((a,b) => stern(b)-stern(a))[0] || 'teich'; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${froschBild(id)}<p>With every <b>star</b> the whole species now transforms. You see its new form at the pond, in fights and in the minigames.</p><p>In the bestiary you can look at all the forms so far. From three stars on, there is a torn sketch of the final form.</p><button class="haupt" data-a="zu">Continue</button></div>`, teich); }
    else if(st.neuigkeit === 8){ st.neuigkeit = 9; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('irrlicht')}<p>Deep in the forest lies the <b>Misty Moor</b>. The Grey Heron is waiting there, and three old sisters make tempting offers.</p><p>People say that a light floats in the Wilds at night, and that it knows the way. But it only shows itself to those who have already beaten the Old Fox <b>three times</b>${st.siege > 2 ? ". <b>You have done it!</b>" : ` (${st.siege} of 3 so far)`}.</p><p>A lantern in your storage helps against the mist.</p><button class="haupt" data-a="zu">Lovely!</button></div>`); }
    else if(st.neuigkeit === 7){ st.neuigkeit = 8; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('vogelhaus')}<p>The magpie loves <b>bird food</b>. Depending on the kind, she brings more decorations, ingredients, ground, baits or recipes the next morning.</p><p>You can get the seven food recipes from her or by experimenting in the witch’s cauldron.</p><p>${st.put.some(d => d.id === 'vogelhaus') || st.lager.vogelhaus ? "You already have a <b>bird house</b>. Put it up at the pond and tap it." : "For that you need a <b>bird house</b>. It is made in the workshop and costs 20 planks and 250 magic dust."}</p><button class="haupt" data-a="zu">Lovely!</button></div>`); }
    else if(st.neuigkeit === 6){ st.neuigkeit = 7; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('t_queck')}<p>There are <b>nine new ingredients</b> in the forest. Almost every obstacle has its own, and some grow only by day or only at night.</p><p>There is now a recipe book in the <b>witch’s cauldron</b>. The magpie brings recipes, or you throw in two or three ingredients and try for yourself.</p><p>You can take <b>up to three potions</b> into the dungeon and the Wilds. You pack them when you choose your team.</p><button class="haupt" data-a="zu">Lovely!</button></div>`); }
    else if(st.neuigkeit === 5){ st.neuigkeit = 6; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('wegweiser')}<p>Behind the Great Oak the <b>Wilds</b> begin: a large area full of tree stumps, stones, thorns and weeds that grows over again every morning.</p><p>Take three frogs with you. After every obstacle something may happen: a fight, a chest or a new frog. <b>At night</b> there is more going on there.</p><p>${st.siege ? "The way is open to you, you will find it at the bottom next to the Great Oak." : "The way opens once you have defeated the Old Fox in the Great Oak."}</p><button class="haupt" data-a="zu">Lovely!</button></div>`); }
    else if(st.neuigkeit === 4){ st.neuigkeit = 5; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('sonne')}<p>At the pond, <b>day and night</b> now take turns, 15 minutes each. At night mushrooms and lanterns glow.</p><p>The <b>magpie</b> comes every morning with five new wares. She remembers how you trade: tips and fulfilled wishes raise your standing, haggling lowers it.</p><p>If she thinks highly of you, you get rarer things and sometimes a present. If you annoy her, you will see her with red eyes.</p><button class="haupt" data-a="zu">Lovely!</button></div>`); }
    else if(st.neuigkeit === 3){ st.neuigkeit = 4; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('erd')}<p>There are <b>eight new frog species</b> to discover. Three of them live in water and on forest floor, they come to visit or sit in the Great Oak.</p><p>The magpie now also sells <b>sand, rock and moor</b> once you have researched enough species, and baits to go with them.</p><p>New players now see an introduction. In the witch’s house you can watch it as a trial, your pond stays untouched.</p><button class="haupt" data-a="zu">Lovely!</button></div>`); }
    else if(st.neuigkeit === 2){ st.neuigkeit = 4; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('land')}<p>The magpie now sells <b>land deeds</b>. Each one makes your land 56 tiles wider, and you move around it by swiping.</p><p>Obstacles are waiting on new land. A particular frog clears each one away in a little game, and some of them hide something.</p><p>Tap the <b>witch’s house</b>: inside you will find a workshop and a gallery of prehistoric frogs.</p><button class="haupt" data-a="zu">Lovely!</button></div>`); }
    else if(st.neuigkeit){ st.neuigkeit = 4; sichern(); fenster(`<div class="blatt"><h2>News at the Pond</h2>${bild('kristall')}<p>The altar has awoken: with <b>magic crystals</b> you strengthen or change abilities, and <b>baits</b> attract new frogs.</p><p>Duplicate frogs now give their species <b>stars</b>. Research goals are waiting in the bestiary, and the magpie has wishes.</p><p>Signs now have levels and start at level 1. ${st.lager.sternstein ? "The circle stone and the star stone" : "The circle stone"} for upgrading ${st.lager.sternstein ? "are" : "is"} in your storage under “Decorate” or already stand${st.lager.sternstein ? '' : 's'} at the pond. Your herbs and mushrooms have doubled, because recipes now need twice as many.</p><button class="haupt" data-a="zu">Lovely!</button></div>`); }
  },
  beet:beetTippen, saat:saatWahl, pflanzen, giessen, kraeuterbuch:() => kraeuterbuch(), werkkat:f => werkstatt('', f), baukat(f){ bauKat = f; werkzeug = null; schale(); }, tier:tierTippen, gast:gastTippen, aufnehmen, taufe, tiere:() => tiere(), begleite, tierschrank:a => tierSchrank(a), kostuem, teleskop:() => teleskop(), schnuppen, sternbuch:() => sternbuch(), linie,
  comicweiter:() => film ? filmWeiter() : comicWeiter(), tutweg:() => film ? filmWeiter(true) : tutWeg(), probe:() => probe(), probeende:() => probeEnde(),
  zumfluss:zumFluss, flussort:flussOrt, becken, lauer(){ $('lauer')?.remove(); }, hauskampf:hausKampf, spur, zumteich:() => teich(), tritt:trittAuf, halle:zurHalle, hallekampf:halleKampf, entscheide, er:erTippen, mitkommen, huttetippen:hutteTippen, reittier:() => reittier(), sattel, ername:() => erNamen(), hutte:() => hutte(), hutteplus:huttePlus, moebel, klettern, verlorene,
  buff(i){ const x = wirktGerade()[i]; if(x) notiz(x[2]); },
  zu(){ dlg.close(); }, bauen(){ bauen = true; teich(); }, baufertig(){ bauen = false; werkzeug = gewaehlt = zaunWahl = null; teich(); },
  raster(){ st.raster = !st.raster; sichern(); teich(); }, nimm(id){ werkzeug = werkzeug === id ? null : id; gewaehlt = null; teich(); }, feld(i){ baue(+i); },
  schnitzbank, schnitze, werkstatt:() => werkstatt(), effekte, wirkbuch,
  spiegeln(){ const d = st.put.find(x => x.c === gewaehlt), z = zaunWahl;
    if(z){ const ring = [0,3,2,1], i = ring.indexOf(z.r), r = [1,2,3].map(n => ring[(i+n)%4]).find(r => !zaunAn(z.c, r)); if(r === undefined) return; z.r = r; } else if(d) d.s = weiter(d); else return;
    sichern(); teich(); },
  einpacken,
  spielstand:() => spielstand(), standkopieren, standdatei(){ Geraet.speichereDatei(alsCode()); }, standoeffnen(){ Geraet.oeffneDatei(); }, standlesen(){ standFragen(ausCode($('standcode').value)); }, standladen, standalt,
  haus, museum, exponat, berichte, vorlegen, entziffern, fremderflieht:fremderFlieht, hinunter, hinauf, treffen, tor, torkampf, wildziel, rahmen, werkstatt, zimmere, hind:c => raeumeAuf(+c), hinein, wartet, zumaltar:() => gleite(0), miniraus, miniskip, sym:i => M?.sym?.(+i), wspaeter(){ W.fertig = true; teich(); },
  buch, steck, ziele:() => ziele(), abholen, ritual, ritualfrosch:id => ritualFrosch(id), lerne, wechsle, ausbauen, altarblatt:() => altarBlatt(), koederwahl, koeder, nachsehen, zstein:z => zstein(z), zauf, wunschliste:() => wunschliste(), erfuelle, tausche, auspacken, schrank, kleid:kleidWahl, zauberwahl, heften, kessel:() => kessel(), altar:altarAuf, laden:() => laden(), ware:verhandlung, biete:anbieten,
  stueck(d){ handel.n = Math.max(1, Math.min(handel.max, handel.n + +d)); waage(); }, blaettern:id => steck(id, ausTeam), inventar:() => inventar(),
  leg(n){ handel.g = Math.max(0, Math.min(st.staub, handel.g + +n)); waage(); }, leer(){ handel.g = 0; waage(); },
  braue(x){ const [k, m] = x.split(':'), n = +m || 1; if(!kannBrauen(k,n)) return; beginne(`${TRANK[k].futter ? "Mix " : "Brew "}${n > 1 ? n+' × ' : ''}${TRANK[k].n}`, 'kessel', schritteFuer(k), brauFertig, k); if(Q) Q.n = n; }, kesselbau, hkoeder, trinke:k => trinke(k), vogelhaus, fuettere, packe, mischen(){ mix = []; mischen(); }, weitermix(k){ mix = lesbar(k); mischen(); }, probiere, trinkehier:k => trinke(k, inventar),
  mixe(k){ mix = mix.includes(k) ? mix.filter(x => x !== k) : mix.length < 3 ? [...mix, k] : mix; mischen(); },
  tasche(){ if(!sperre && dran?.frosch) taschenBlatt(); }, wirf(k){ dlg.close(); hexe(k); }, braufix(){ if(Q && !Q.still) Q.fix(); },
  wecken(){ if(!st.trank) return; st.trank--; st.groggy = {}; sichern(); if(ausTeam && dlg.querySelector('[data-a=teamzurueck]')) return teamZurueck(); dlg.close(); teich(); notiz("Your frogs are fit again!"); },
  zucht(k){ if(!BK.includes(k)) return beckenBlatt(); bk = k; zucht(); }, beckenbau, kristallei, elter:elternwahl, paar:paarwahl, brueten, schluepfen, rufe, glanz(id){ if(!(id in st.glitzer)) return; st.glitzer[id] = !st.glitzer[id]; sichern(); steck(id, ausTeam); }, form(n){ (dlg.querySelector('.blatt>.glitz') || dlg.querySelector('.blatt>img')).outerHTML = froschBild(n.slice(0,-1), +n.slice(-1)); dlg.querySelectorAll(".formen button").forEach(b => b.setAttribute('aria-pressed', b.dataset.id === n)); },
  besuch(){ const id = st.besuch; if(!id) return; quak(id); const t = fange(id); st.besuch = null; sichern(); begegnung(id, t, teich); },
  aufbruch(){ if(st.tut < FERTIG) return; if(st.run) return weiterreisen(); st.finster ? eichenwahl() : eiche('0'); }, eiche, hinab,
  wildnis(){ if(!st.siege || st.run) return; if(H().loch) return wildwahl(); teamwahl("Into the Wilds", () => { st.run = {ort:'wild', hp:{}, ladung:0, pack:gepackt()}; wildSchau = null; sichern(); dlg.close(); wildnis(); }); },
  moor(){ if(!st.moor.pfad || st.run) return; if(tobt() || st.moor.tief) return moorwahl(); teamwahl("Into the Misty Moor", () => moorLos()); }, moorziel(z){ const M = st.moor; if(!M.pfad || st.run || z === 'portal' && ![2,4].includes(M.phase) || z === 'tief' && (!M.tief || tobt()) || '012'.includes(z) && z !== '' && (M.phase !== 1 || M.tot >> z & 1)) return; teamwahl(z === 'portal' ? "Through the portal" : z === 'tief' ? "Into the Deep Misty Moor" : z === '' ? "Into the Misty Moor" : `To “${STUETZ[z].n}”`, () => moorLos(undefined, undefined, undefined, z)); }, spinnen, nebelkampf(){ if(!inTiefmoor()) return; danach = null; dlg.close(); kaempfe(['nebling']); }, hinauf2, tuerheim(){ if(!st.run?.wahl) return; danach = null; dlg.close(); heim(); }, stein, wieselhilf, puzzlebild(){ const g = dlg.querySelector('.ganz'), b = dlg.querySelector('[data-a=puzzlebild]'); g.hidden = !g.hidden; b.setAttribute('aria-pressed', !g.hidden); }, fall:fallBlatt, federzeigen:federZeigen, husch:huschTipp, schwkauf, moorweiter(){ const r = st.run; if(st.moor.pfad && inWild()) moorLos(r.hp, r.ladung, r.pack); }, irrlicht, irrfolge, handeln, zuchtbuch,
  teamzurueck:() => teamZurueck(),
  team(id){ if(!wach(id)) return; quak(id, .6); if(st.team.includes(id)) st.team = st.team.filter(x => x !== id); else if(st.team.length < 3) st.team.push(id); else return; teamwahl(teamZu.knopf, teamZu.weiter); },
  teamlos(){ if(st.team.length) teamZu.weiter(); }, umstellen(){ teamwahl("Back to the magpie", () => { sichern(); laden(); }); },
  punkt(i){ punkt(+i); }, heim, ziel(i){ if(!sperre && K.u[i].hp){ ziel = K.u[i]; malKampf(); } }, zug, hexe, restmaehen(){ if(W && !W.fertig) wieseFertig(true); }
};
// Das Teamfenster beim Händler wird sonst ohne Frosch oder ohne Weiterweg geschlossen.
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if(!b || b.disabled || !b.dataset.a) return;
  if(b.dataset.a === 'zu' && imDungeon && !st.team.length) return;
  TAT[b.dataset.a](b.dataset.id);
});
dlg.addEventListener('cancel', e => { if(imDungeon && !st.team.length) e.preventDefault(); });
addEventListener('resize', () => { if(bild1 === 'teich' || bild1 === 'wild') teich(); });
document.addEventListener('visibilitychange', () => { if(!document.hidden && bild1 === 'teich' && !dlg.open && !bauen){ besuchPruefen(); teich(); } });

$('titel').style.backgroundImage = `url("${kulisse()}")`;
$('tbild').innerHTML = [['huette','left:29%;bottom:54px;width:180px'],['hexe','left:4%;bottom:26px;width:104px'],['laub','right:4%;bottom:14px;width:100px'],['unke','left:34%;bottom:0;width:92px']].map(([n,s]) => bild(n).replace('<img',`<img style="${s}"`)).join('');
const bereit = () => { zieheAn(); $('tbild').children[1].src = bildUri('hexe'); const k = $('startknopf'); k.disabled = false; k.textContent = st.t ? "Continue playing" : "Play"; };
if(window.claude?.use){ const v = verbinden().catch(() => {}); Promise.race([v, warte(10000)]).then(bereit); } else bereit();
})();
