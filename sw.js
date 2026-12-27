// Ein Update wird erst vollständig geladen und gilt ab dem nächsten Start. So mischen sich nie alte und neue Dateien.
const TOPF = 'froschteich-9ca2826e93', DATEIEN = ["./", "bilder.js", "bilder_en.js", "caveat-brush.woff2", "iphone.js", "laut.js", "manifest.webmanifest", "musik.js", "patrick-hand.woff2", "regeln.js", "regeln_en.js", "schrift.css", "spiel.js", "spiel_en.js", "symbol-180.png", "symbol-192.png", "symbol-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(TOPF).then(c => c.addAll(DATEIEN.map(d => new Request(d, {cache:'reload'}))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('froschteich-') && n !== TOPF).map(n => caches.delete(n))))));
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(TOPF).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch:true})).then(r => r || fetch(e.request)));
});
