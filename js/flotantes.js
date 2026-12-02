/* ==========================================================
   FOTOS FLOTANTES: polaroids que suben despacio por el fondo
   Las fotos se listan en CONFIG.fotosFlotantes (carpeta fotos/flotantes/)
   ========================================================== */
(function () {
  'use strict';

  var C = window.CONFIG;
  var lista = (C.fotosFlotantes || []).slice();
  if (!lista.length) return;

  var capa = document.getElementById('flotantes');
  if (!capa) return;

  if (C.fotosFlotantesDelante !== false) capa.classList.add('delante');

  var reducir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cargadas = [];
  var pendientes = lista.length;
  var activas = 0;

  function rango(a, b) { return a + Math.random() * (b - a); }
  function maxActivas() {
    var w = window.innerWidth;
    var base = w < 600 ? 3 : (w < 1000 ? 5 : 7);
    return Math.min(base, cargadas.length);
  }

  var turno = 0;
  function siguiente() {
    var f = cargadas[turno % cargadas.length]; turno++;
    return f;
  }

  function lanzar() {
    if (!cargadas.length || activas >= maxActivas() || document.hidden) return;
    var url = siguiente();
    var w = window.innerWidth;
    var tam = w < 600 ? rango(76, 100) : rango(100, 150);
    var dur = rango(38, 62);

    var p = document.createElement('div');
    p.className = 'flota';
    p.style.width = tam + 'px';
    p.style.left = rango(2, Math.max(3, 96 - (tam / w * 100))) + '%';
    p.style.setProperty('--rot', rango(-9, 9).toFixed(1) + 'deg');
    p.style.setProperty('--bal', rango(-28, 28).toFixed(0) + 'px');
    p.style.setProperty('--op', rango(0.32, 0.5).toFixed(2));
    p.style.animationDuration = dur + 's';

    var im = new Image();
    im.src = url; im.alt = '';
    p.appendChild(im);
    capa.appendChild(p);
    activas++;

    p.addEventListener('animationend', function () {
      p.remove(); activas--;
    });
  }

  function arrancar() {
    if (!cargadas.length) return;
    if (reducir) {
      // Sin movimiento: unas pocas fotos fijas y suaves
      var n = Math.min(cargadas.length, window.innerWidth < 600 ? 3 : 5);
      for (var i = 0; i < n; i++) {
        var p = document.createElement('div');
        p.className = 'flota fija';
        p.style.width = (window.innerWidth < 600 ? 80 : 120) + 'px';
        p.style.left = (8 + i * (84 / n)) + '%';
        p.style.top = rango(8, 70) + '%';
        p.style.setProperty('--rot', rango(-8, 8).toFixed(1) + 'deg');
        var im = new Image(); im.src = cargadas[i]; im.alt = '';
        p.appendChild(im); capa.appendChild(p);
      }
      return;
    }
    // Lanzar escalonadas para que no salgan todas juntas
    var k = maxActivas();
    for (var j = 0; j < k; j++) {
      (function (j) {
        setTimeout(function () {
          lanzar();
          var p = capa.lastElementChild;
          // las primeras arrancan ya a mitad de camino, para que el fondo no se vea vacío
          if (p && j > 0) p.style.animationDelay = '-' + rango(6, 28).toFixed(1) + 's';
        }, j * 700);
      })(j);
    }
    setInterval(lanzar, 5500);
  }

  // Solo se usan las fotos que realmente existen
  lista.forEach(function (nombre) {
    var url = 'fotos/flotantes/' + nombre;
    var im = new Image();
    im.onload = function () { cargadas.push(url); fin(); };
    im.onerror = function () { fin(); };
    im.src = url;
  });
  function fin() { if (--pendientes === 0) arrancar(); }
})();
