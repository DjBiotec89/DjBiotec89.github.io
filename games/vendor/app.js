/* Gemeinsam für die Spiele, wird im Kopf vor allem anderen geladen. Einbau: site/teilen-werkstatt/tags.py
   data-hoehe  iPhone, vom Home-Bildschirm gestartet, hochkant: iOS legt die Seite unter die Statusleiste, meldet sie aber
               um genau diese Leiste zu kurz. Unten bliebe ein Streifen leer. Hier bekommt das Spiel die ganze Höhe.
   data-voll   Android im Browser: beim ersten Tippen auf Vollbild gehen (das iPhone kann das nur über den Home-Bildschirm). */
(function () {
  var me = document.currentScript, H = document.documentElement, W = window
  var app = navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches
  if (W.self !== W.top) return

  if (me.hasAttribute('data-hoehe') && navigator.standalone === true && /iPhone/.test(navigator.userAgent)) {
    var d = Object.getOwnPropertyDescriptor(W, 'innerHeight'), full = 0
    var echt = function () { return d && d.get ? d.get.call(W) : H.clientHeight }
    if (d && d.get) Object.defineProperty(W, 'innerHeight', { configurable: true, get: function () { return full && W.innerWidth < echt() ? full : echt() }, set: function () {} })
    var setzen = function (neu) {
      if (neu === full) return
      full = neu
      var s = document.getElementById('app-hoehe')
      if (!s) { s = document.createElement('style'); s.id = 'app-hoehe'; (document.head || H).appendChild(s) }
      // der Körper wird zum Rahmen für alle fest platzierten Ebenen, damit auch sie bis ganz unten reichen
      s.textContent = full ? 'html,body{height:' + full + 'px!important}body{position:relative!important;inset:auto!important;transform:translate(0,0)}' : ''
      W.dispatchEvent(new Event('resize'))
    }
    var pruefen = function () {
      var hoch = W.innerWidth < echt()
      // Steht die Korrektur, wird hochkant nicht mehr nachgemessen: Sie ändert selbst, was iOS meldet. Würde sie deswegen
      // wieder zurückgenommen, spränge das Bild endlos hin und her (Flackern vom 26. bis 28.12.2026).
      if (full && hoch) return
      if (!hoch) return setzen(0)
      var p = document.createElement('div'); p.style.cssText = 'position:fixed;visibility:hidden;height:env(safe-area-inset-top,0px)'
      H.appendChild(p); var oben = p.offsetHeight; H.removeChild(p)
      var ganz = Math.max(screen.width, screen.height)
      if (oben > 20 && Math.abs(ganz - echt() - oben) < 4) setzen(ganz)
    }
    pruefen()
    addEventListener('load', pruefen)
    // nach dem Drehen meldet iOS Grösse und Ränder verzögert, darum zweimal nachsehen; das eigene resize von oben zählt nicht
    var a = 0, b = 0, spaeter = function () { clearTimeout(a); clearTimeout(b); a = setTimeout(pruefen, 60); b = setTimeout(pruefen, 500) }
    addEventListener('orientationchange', spaeter)
    addEventListener('resize', function (e) { if (e.isTrusted) spaeter() })
  }

  if (me.hasAttribute('data-voll') && !app && /Android/.test(navigator.userAgent) && H.requestFullscreen) {
    var los = function () {
      removeEventListener('pointerup', los, true)
      if (!document.fullscreenElement) try { H.requestFullscreen({ navigationUI: 'hide' }).catch(function () {}) } catch (e) {}
    }
    addEventListener('pointerup', los, true)
  }
})()
