// Nur in der Browservariante: Offline-Betrieb und Hinweis zum Home-Bildschirm. Das Spiel selbst weiß davon nichts.
navigator.serviceWorker?.register('sw.js', {updateViaCache:'none'}).catch(() => {});
navigator.storage?.persist?.().catch(() => {});
if(window.SPRACHE === 'en') document.querySelector('meta[name=apple-mobile-web-app-title]')?.setAttribute('content', 'Frog Pond');
// Safari und das Symbol auf dem Home-Bildschirm haben getrennte Spielstände. Darum kommt der Hinweis vor dem ersten Spielen.
if(/iPhone|iPad|iPod/.test(navigator.userAgent) && !navigator.standalone && !matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches){
  const d = document.createElement('dialog'); d.setAttribute('aria-labelledby','heimtitel');
  d.innerHTML = window.SPRACHE === 'en' ? `<h2 id="heimtitel">Add it to your Home Screen first</h2>
  <p>That way the game runs like an app: full screen and even without internet.</p>
  <ol style="padding-left:1.3em;text-align:left"><li>Open this page in <b>Safari</b>.</li><li>Tap <b>Share</b> (the box with an arrow). If you can’t see it, tap the three dots first.</li><li>Choose <b>Add to Home Screen</b> and then <b>Add</b>.</li><li>From now on, always start the game from its <b>icon</b>.</li></ol>
  <p>Here in the browser you would have a separate saved game, which your iPhone may delete after a break.</p>
  <p><button>Play here anyway</button></p>`
  : `<h2 id="heimtitel">Erst auf den Home-Bildschirm</h2>
  <p>So läuft das Spiel wie eine App: im Vollbild und auch ohne Internet.</p>
  <ol style="padding-left:1.3em;text-align:left"><li>Öffne diese Seite in <b>Safari</b>.</li><li>Tippe auf <b>Teilen</b> (Kästchen mit Pfeil). Falls du es nicht siehst, tippe erst auf die drei Punkte.</li><li>Wähle <b>Zum Home-Bildschirm</b> und dann <b>Hinzufügen</b>.</li><li>Starte das Spiel ab jetzt immer über das <b>Symbol</b>.</li></ol>
  <p>Hier im Browser hättest du einen eigenen, getrennten Spielstand, den dein iPhone nach einer Pause löschen kann.</p>
  <p><button>Trotzdem hier spielen</button></p>`;
  d.querySelector('button').onclick = () => { d.close(); d.remove(); };
  document.body.append(d); d.showModal();
}
