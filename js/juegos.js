/* ==========================================================
   MINIJUEGOS: tarjeta de rascar (Día 1)
   ========================================================== */
window.JUEGOS = {
  rasca: {
    instrucciones: "Rasca la tarjeta con tu dedo o el mouse",
    iniciar: function (caja, o, ctx) {
      var wrap = document.createElement('div');
      wrap.style.cssText = 'position:relative;width:100%;max-width:300px;height:150px;margin:12px auto;border-radius:14px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.22);user-select:none;-webkit-user-select:none;background:linear-gradient(135deg,#fff3cf,#ffe3a3);display:flex;align-items:center;justify-content:center;padding:16px;text-align:center;';

      var msg = document.createElement('div');
      msg.style.cssText = 'font-family:"Dancing Script",cursive;font-size:1.65rem;font-weight:700;color:#8f1f35;line-height:1.2;';
      msg.textContent = o.oculto || '31 días de sorpresas, solo para ti';
      wrap.appendChild(msg);

      var canvas = document.createElement('canvas');
      canvas.width = 300;
      canvas.height = 150;
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;cursor:pointer;touch-action:none;transition:opacity .6s;';
      wrap.appendChild(canvas);
      caja.appendChild(wrap);

      var c = canvas.getContext('2d');
      var grad = c.createLinearGradient(0, 0, 300, 150);
      grad.addColorStop(0, '#cfd4da');
      grad.addColorStop(0.5, '#adb5bd');
      grad.addColorStop(1, '#dee2e6');
      c.fillStyle = grad;
      c.fillRect(0, 0, 300, 150);

      c.fillStyle = '#495057';
      c.font = 'bold 18px Nunito, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('✨ Rasca aquí ✨', 150, 75);

      var rascando = false, ganado = false, trazos = 0;

      function pos(e) {
        var r = canvas.getBoundingClientRect();
        var clientX = e.touches ? e.touches[0].clientX : e.clientX;
        var clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          x: (clientX - r.left) * (300 / r.width),
          y: (clientY - r.top) * (150 / r.height)
        };
      }

      function rascar(e) {
        if (!rascando || ganado) return;
        e.preventDefault();
        var p = pos(e);
        c.globalCompositeOperation = 'destination-out';
        c.beginPath();
        c.arc(p.x, p.y, 24, 0, Math.PI * 2);
        c.fill();
        trazos++;
        if (trazos % 12 === 0) verificar();
      }

      function verificar() {
        var data = c.getImageData(0, 0, 300, 150).data;
        var transparentes = 0;
        for (var i = 3; i < data.length; i += 16) {
          if (data[i] < 128) transparentes++;
        }
        if (transparentes / (data.length / 16) > 0.45) {
          ganado = true;
          canvas.style.opacity = '0';
          setTimeout(function () { ctx.win(); }, 650);
        }
      }

      canvas.addEventListener('pointerdown', function (e) { rascando = true; rascar(e); });
      window.addEventListener('pointermove', rascar);
      window.addEventListener('pointerup', function () { rascando = false; });

      return function () { window.removeEventListener('pointermove', rascar); };
    }
  },

  /* ---------- Completar frase (se responde TOCANDO las opciones) ----------
     o.pasos = [{ pregunta?, frase: "¿Quién es la ___ ___ del novio?",
                  correctas: [...], opciones: [...], bien, mal, tachar? }]      */
  completar: {
    instrucciones: "Toca las palabras para completar",
    iniciar: function (caja, o, ctx) {
      var pasos = o.pasos || [], paso = 0, timers = [], bloqueado = false;

      function esperar(fn, ms) { timers.push(setTimeout(fn, ms)); }
      function mezclar(a) {
        a = a.slice();
        for (var i = a.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x;
        }
        return a;
      }

      function dibujar() {
        var p = pasos[paso];
        caja.innerHTML = '';
        bloqueado = false;
        var wrap = document.createElement('div'); wrap.className = 'comp';

        if (p.pregunta) {
          var q = document.createElement('p'); q.className = 'comp-pregunta'; q.textContent = p.pregunta;
          wrap.appendChild(q);
        }
        var frase = document.createElement('p'); frase.className = 'comp-frase';
        var partes = p.frase.split('___'), huecos = [], llenos = [];
        partes.forEach(function (txt, i) {
          if (txt) frase.appendChild(document.createTextNode(txt));
          if (i < partes.length - 1) {
            var h = document.createElement('button');
            h.type = 'button'; h.className = 'comp-hueco';
            h.setAttribute('aria-label', 'Espacio ' + (i + 1));
            h.addEventListener('click', function () { quitar(i); });
            frase.appendChild(h); huecos.push(h);
          }
        });
        wrap.appendChild(frase);

        var msg = document.createElement('p'); msg.className = 'comp-msg'; msg.setAttribute('aria-live', 'polite');
        wrap.appendChild(msg);
        var banco = document.createElement('div'); banco.className = 'comp-banco';
        wrap.appendChild(banco);
        caja.appendChild(wrap);

        mezclar(p.opciones).forEach(function (txt) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'comp-chip'; b.textContent = txt;
          b.addEventListener('click', function () { poner(b); });
          banco.appendChild(b);
        });

        function poner(chip) {
          if (bloqueado || chip.disabled) return;
          var i = -1;
          for (var k = 0; k < huecos.length; k++) { if (!llenos[k]) { i = k; break; } }
          if (i < 0) return;
          llenos[i] = chip;
          huecos[i].textContent = chip.textContent; huecos[i].classList.add('lleno');
          chip.disabled = true; chip.classList.add('usada');
          if (window.Sonido) window.Sonido.clic();
          var completo = true;
          for (var m = 0; m < huecos.length; m++) { if (!llenos[m]) completo = false; }
          if (completo) revisar();
        }
        function quitar(i) {
          if (bloqueado || !llenos[i]) return;
          var chip = llenos[i]; llenos[i] = null;
          huecos[i].textContent = ''; huecos[i].classList.remove('lleno');
          chip.disabled = false; chip.classList.remove('usada');
        }
        function revisar() {
          bloqueado = true;
          var bien = true;
          for (var i = 0; i < huecos.length; i++) {
            if (llenos[i].textContent !== p.correctas[i]) bien = false;
          }
          if (bien) {
            msg.textContent = p.bien || '¡Eso! 😍'; msg.className = 'comp-msg bien';
            huecos.forEach(function (h) { h.classList.add('ok'); });
            if (window.Sonido) window.Sonido.tono(988, 0.45);
            esperar(function () {
              if (paso < pasos.length - 1) { paso++; dibujar(); } else { ctx.win(); }
            }, 1000);
          } else {
            ctx.fail();
            msg.textContent = p.mal || 'Esa no es 😏 Intenta otra vez.'; msg.className = 'comp-msg mal';
            huecos.forEach(function (h) { h.classList.remove('mal'); void h.offsetWidth; h.classList.add('mal'); });
            esperar(function () {
              for (var i = 0; i < huecos.length; i++) {
                var chip = llenos[i];
                var erronea = chip.textContent !== p.correctas[i];
                llenos[i] = null;
                huecos[i].textContent = ''; huecos[i].classList.remove('lleno', 'mal');
                if (p.tachar && erronea) { chip.classList.add('tachada'); chip.classList.remove('usada'); }
                else { chip.disabled = false; chip.classList.remove('usada'); }
              }
              msg.textContent = ''; msg.className = 'comp-msg';
              bloqueado = false;
            }, 1500);
          }
        }
      }

      dibujar();
      return function () { timers.forEach(clearTimeout); };
    }
  },

  /* ---------- Memoria: parejas de fotos (o de emojis) ----------
     o.fotos = ["memoria/m1.jpg", ...]  (rutas dentro de fotos/)
     o.parejas = ["❤️", "🎅", ...]       (alternativa con emojis)              */
  memoria: {
    instrucciones: "Encuentra las parejas",
    iniciar: function (caja, o, ctx) {
      var items = [], timers = [];
      if (o.fotos) {
        o.fotos.forEach(function (f) {
          var url = 'fotos/' + f; new Image().src = url;
          items.push({ img: url });
        });
      } else {
        (o.parejas || []).forEach(function (e) { items.push({ txt: e }); });
      }
      var total = items.length;
      var cartas = [];
      items.forEach(function (it, i) { cartas.push({ par: i, it: it }); cartas.push({ par: i, it: it }); });
      for (var i = cartas.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1)), x = cartas[i]; cartas[i] = cartas[j]; cartas[j] = x;
      }

      var info = document.createElement('p'); info.className = 'mem-info';
      var tablero = document.createElement('div'); tablero.className = 'mem-tablero';
      tablero.style.setProperty('--cols', cartas.length <= 12 ? 3 : 4);
      caja.appendChild(info); caja.appendChild(tablero);

      var aciertos = 0, abiertas = [], bloqueo = false;
      function actualizarInfo() { info.textContent = 'Parejas: ' + aciertos + ' de ' + total; }
      actualizarInfo();

      function esperar(fn, ms) { timers.push(setTimeout(fn, ms)); }

      cartas.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'mem-carta'; b.dataset.par = c.par;
        b.setAttribute('aria-label', 'Carta');
        var int = document.createElement('div'); int.className = 'mem-int';
        var dorso = document.createElement('div'); dorso.className = 'mem-dorso'; dorso.textContent = '❤️';
        var frente = document.createElement('div'); frente.className = 'mem-frente';
        if (c.it.img) {
          var im = document.createElement('img'); im.src = c.it.img; im.alt = ''; im.draggable = false;
          frente.appendChild(im);
        } else { frente.textContent = c.it.txt; }
        int.appendChild(dorso); int.appendChild(frente); b.appendChild(int);
        b.addEventListener('click', function () { tocar(b, c); });
        tablero.appendChild(b); c.el = b;
      });

      function tocar(b, c) {
        if (bloqueo || b.classList.contains('volteada') || b.classList.contains('hecha')) return;
        b.classList.add('volteada');
        if (window.Sonido) window.Sonido.clic();
        abiertas.push(c);
        if (abiertas.length < 2) return;
        bloqueo = true;
        var a = abiertas[0], z = abiertas[1];
        abiertas = [];
        if (a.par === z.par) {
          a.el.classList.add('hecha'); z.el.classList.add('hecha');
          aciertos++; actualizarInfo();
          if (window.Sonido) window.Sonido.tono(988, 0.4);
          bloqueo = false;
          if (aciertos === total) esperar(function () { ctx.win(); }, 900);
        } else {
          esperar(function () {
            a.el.classList.remove('volteada'); z.el.classList.remove('volteada');
            bloqueo = false;
          }, 900);
        }
      }

      return function () { timers.forEach(clearTimeout); };
    }
  }
};
