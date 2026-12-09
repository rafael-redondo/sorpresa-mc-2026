/* ==========================================================
   MINIJUEGOS: rascar, completar, memoria, corazones, letras, cifrado, sopa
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
  },

  /* ---------- Atrapa corazones (Día 6) ----------
     o.meta = corazones a tocar, o.tiempo = segundos                      */
  corazones: {
    instrucciones: "Toca los corazones antes de que se acabe el tiempo",
    iniciar: function (caja, o, ctx) {
      var meta = o.meta || 12, tiempo = o.tiempo || 25;
      var raf = null, vivo = false, atrapados = 0, restante = tiempo, ultimo = 0, siguiente = 0, lista = [];

      var info = document.createElement('div'); info.className = 'cor-info';
      var cuenta = document.createElement('span'), reloj = document.createElement('span');
      info.appendChild(cuenta); info.appendChild(reloj);
      var campo = document.createElement('div'); campo.className = 'cor-campo';
      var velo = document.createElement('div'); velo.className = 'cor-velo';
      var msg = document.createElement('p'); msg.className = 'cor-msg';
      var boton = document.createElement('button'); boton.type = 'button'; boton.className = 'btn';
      velo.appendChild(msg); velo.appendChild(boton); campo.appendChild(velo);
      caja.appendChild(info); caja.appendChild(campo);

      function pintar() {
        cuenta.textContent = '❤️ ' + atrapados + ' de ' + meta;
        reloj.textContent = '⏱ ' + Math.ceil(Math.max(0, restante)) + ' s';
      }
      function vaciar() { lista.forEach(function (h) { h.el.remove(); }); lista = []; }
      function parar() { vivo = false; if (raf) cancelAnimationFrame(raf); raf = null; }

      function nuevo() {
        var e = document.createElement('button');
        e.type = 'button'; e.className = 'cor-h'; e.textContent = ['❤️', '💖', '💗', '💕'][Math.floor(Math.random() * 4)];
        e.setAttribute('aria-label', 'Corazón');
        var h = { el: e, x: 6 + Math.random() * (campo.clientWidth - 58), y: -48, v: 85 + Math.random() * 60, vivo: true };
        e.style.left = h.x + 'px';
        e.addEventListener('pointerdown', function (ev) {
          ev.preventDefault();
          if (!vivo || !h.vivo) return;
          h.vivo = false; e.classList.add('pop'); atrapados++; pintar();
          if (window.Sonido) window.Sonido.tono(520 + atrapados * 45, 0.18);
          setTimeout(function () { e.remove(); }, 220);
          if (atrapados >= meta) ganar();
        });
        campo.appendChild(e); lista.push(h);
      }

      function paso(ts) {
        if (!vivo) return;
        var dt = Math.min(ts - (ultimo || ts), 80); ultimo = ts;
        restante -= dt / 1000;
        siguiente -= dt;
        if (siguiente <= 0) { nuevo(); siguiente = 520 + Math.random() * 280; }
        var alto = campo.clientHeight;
        lista = lista.filter(function (h) {
          h.y += h.v * dt / 1000;
          if (h.y > alto + 10) { h.el.remove(); return false; }
          if (h.vivo) h.el.style.transform = 'translateY(' + (-h.y) + 'px)';
          return h.vivo || true;
        });
        pintar();
        if (restante <= 0) return perder();
        raf = requestAnimationFrame(paso);
      }

      function empezar() {
        vaciar(); atrapados = 0; restante = tiempo; ultimo = 0; siguiente = 0;
        velo.hidden = true; vivo = true; pintar();
        raf = requestAnimationFrame(paso);
      }
      function perder() {
        parar(); vaciar();
        ctx.fail();
        msg.textContent = 'Casi, mi vida: ' + atrapados + ' de ' + meta + '. ¡Otra vez!';
        boton.textContent = 'Intentar otra vez';
        velo.hidden = false;
      }
      function ganar() {
        parar();
        setTimeout(vaciar, 250);
        msg.textContent = '¡Los atrapaste todos! 💖'; boton.hidden = true; velo.hidden = false;
        ctx.win();
      }

      msg.textContent = 'Suben corazones. Tócalos antes de que escapen.';
      boton.textContent = '¡Empezar!';
      boton.addEventListener('click', empezar);
      pintar();
      return function () { parar(); };
    }
  },

  /* ---------- Ordenar letras (Día 8) ----------
     o.palabra = "ABRAZOS"                                                 */
  letras: {
    instrucciones: "Toca las letras en orden para formar la palabra",
    iniciar: function (caja, o, ctx) {
      var palabra = String(o.palabra || '').toUpperCase(), L = palabra.split(''), pos = 0, timers = [];
      var mezcla = L.slice();
      for (var k = 0; k < 20; k++) {
        for (var i = mezcla.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1)), x = mezcla[i]; mezcla[i] = mezcla[j]; mezcla[j] = x;
        }
        if (mezcla.join('') !== palabra) break;
      }
      var fila = document.createElement('div'); fila.className = 'let-fila';
      var huecos = L.map(function () { var h = document.createElement('span'); h.className = 'let-hueco'; fila.appendChild(h); return h; });
      var banco = document.createElement('div'); banco.className = 'let-banco';
      var msg = document.createElement('p'); msg.className = 'comp-msg'; msg.setAttribute('aria-live', 'polite');
      caja.appendChild(fila); caja.appendChild(msg); caja.appendChild(banco);

      mezcla.forEach(function (ch) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'let-ficha'; b.textContent = ch;
        b.addEventListener('click', function () {
          if (b.disabled || pos >= L.length) return;
          if (ch === L[pos]) {
            huecos[pos].textContent = ch; huecos[pos].classList.add('lleno');
            b.disabled = true; b.classList.add('usada'); pos++;
            if (window.Sonido) window.Sonido.tono(440 + pos * 70, 0.22);
            msg.className = 'comp-msg'; msg.textContent = '';
            if (pos === L.length) {
              fila.classList.add('ok'); msg.className = 'comp-msg bien'; msg.textContent = '¡' + palabra + '! 🤗';
              timers.push(setTimeout(function () { ctx.win(); }, 1000));
            }
          } else {
            b.classList.remove('sacude'); void b.offsetWidth; b.classList.add('sacude');
            msg.className = 'comp-msg mal'; msg.textContent = 'Esa no va ahí todavía 😏';
            ctx.fail();
          }
        });
        banco.appendChild(b);
      });
      return function () { timers.forEach(clearTimeout); };
    }
  },

  /* ---------- Mensaje secreto con números (Día 5) ----------
     o.frase = "vivo y muero por ti"  (A=1, B=2 … Z=26, sin ñ)             */
  cifrado: {
    instrucciones: "Descifra el mensaje secreto",
    iniciar: function (caja, o, ctx) {
      var abc = 'abcdefghijklmnopqrstuvwxyz', timers = [];
      function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, ''); }
      var objetivo = norm(o.frase);

      var tabla = document.createElement('div'); tabla.className = 'cif-tabla';
      abc.split('').forEach(function (ch, i) {
        var c = document.createElement('div'); c.className = 'cif-cel';
        var a = document.createElement('b'); a.textContent = ch.toUpperCase();
        var n = document.createElement('i'); n.textContent = i + 1;
        c.appendChild(a); c.appendChild(n); tabla.appendChild(c);
      });

      var codigo = document.createElement('div'); codigo.className = 'cif-codigo';
      String(o.frase).split(' ').forEach(function (pal) {
        var w = document.createElement('div'); w.className = 'cif-pal';
        pal.split('').forEach(function (ch) {
          var idx = abc.indexOf(norm(ch));
          if (idx < 0) return;
          var s = document.createElement('span'); s.textContent = idx + 1; w.appendChild(s);
        });
        codigo.appendChild(w);
      });

      var entrada = document.createElement('input');
      entrada.type = 'text'; entrada.className = 'cif-entrada'; entrada.placeholder = 'Escribe aquí el mensaje';
      entrada.autocomplete = 'off'; entrada.autocapitalize = 'none'; entrada.spellcheck = false;
      entrada.setAttribute('aria-label', 'Mensaje descifrado');
      var msg = document.createElement('p'); msg.className = 'comp-msg'; msg.setAttribute('aria-live', 'polite');
      var boton = document.createElement('button'); boton.type = 'button'; boton.className = 'btn'; boton.textContent = 'Comprobar';

      function revisar() {
        if (!norm(entrada.value)) { msg.className = 'comp-msg mal'; msg.textContent = 'Escribe primero lo que descifraste 😉'; return; }
        if (norm(entrada.value) === objetivo) {
          entrada.disabled = true; boton.disabled = true; entrada.classList.add('ok');
          entrada.value = o.frase; msg.className = 'comp-msg bien'; msg.textContent = '¡Lo descifraste! 😍';
          timers.push(setTimeout(function () { ctx.win(); }, 800));
        } else {
          entrada.classList.remove('sacude'); void entrada.offsetWidth; entrada.classList.add('sacude');
          msg.className = 'comp-msg mal'; msg.textContent = 'Mmm, esa no es 😏 Revisa la tabla e inténtalo otra vez.';
          ctx.fail();
        }
      }
      boton.addEventListener('click', revisar);
      entrada.addEventListener('keydown', function (e) { if (e.key === 'Enter') revisar(); });

      var cont = document.createElement('div'); cont.className = 'cif';
      cont.appendChild(tabla); cont.appendChild(codigo); cont.appendChild(entrada); cont.appendChild(msg); cont.appendChild(boton);
      caja.appendChild(cont);
      return function () { timers.forEach(clearTimeout); };
    }
  }
,

  /* ---------- Sopa de letras (Día 9) ----------
     o.palabras = [{ p: "PALABRA", n: "nota que sale al encontrarla" }]
     Se arrastra el dedo, o se toca la primera y la última letra.           */
  sopa: {
    instrucciones: "Encuentra los apodos escondidos",
    iniciar: function (caja, o, ctx) {
      var FIL = o.filas || 12, COL = o.columnas || 10, timers = [];
      var palabras = (o.palabras || []).map(function (w, i) {
        return { p: String(w.p).toUpperCase(), n: w.n || '', hecha: false, celdas: [], color: 'hsl(' + Math.round(i * 360 / (o.palabras.length || 1) + 8) + ' 68% 46%)' };
      });
      var total = palabras.length, halladas = 0;
      var DIRS = [[0, 1], [1, 0], [1, 1]], RELLENO = 'AAAEEEIIOOUULLNNRRSSTCDMPBGHVYZ';

      function generar() {
        for (var intento = 0; intento < 80; intento++) {
          var g = [], r, c, i;
          for (r = 0; r < FIL; r++) { g.push([]); for (c = 0; c < COL; c++) g[r].push(''); }
          var orden = palabras.slice().sort(function (a, b) { return b.p.length - a.p.length; }), ok = true;
          for (var k = 0; k < orden.length && ok; k++) {
            var w = orden[k], puesta = false;
            for (var t = 0; t < 300 && !puesta; t++) {
              var d = DIRS[Math.floor(Math.random() * 3)];
              var r0 = Math.floor(Math.random() * FIL), c0 = Math.floor(Math.random() * COL);
              if (r0 + d[0] * (w.p.length - 1) >= FIL || c0 + d[1] * (w.p.length - 1) >= COL) continue;
              var cabe = true;
              for (i = 0; i < w.p.length; i++) { var x = g[r0 + d[0] * i][c0 + d[1] * i]; if (x !== '' && x !== w.p[i]) { cabe = false; break; } }
              if (!cabe) continue;
              w.celdas = [];
              for (i = 0; i < w.p.length; i++) { g[r0 + d[0] * i][c0 + d[1] * i] = w.p[i]; w.celdas.push([r0 + d[0] * i, c0 + d[1] * i]); }
              puesta = true;
            }
            if (!puesta) ok = false;
          }
          if (!ok) continue;
          for (r = 0; r < FIL; r++) for (c = 0; c < COL; c++) if (g[r][c] === '') g[r][c] = RELLENO[Math.floor(Math.random() * RELLENO.length)];
          return g;
        }
        return null;
      }
      var grid = generar();
      if (!grid) { timers.push(setTimeout(function () { ctx.win(); }, 50)); return function () { timers.forEach(clearTimeout); }; }

      function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
      var raiz = el('div', 'sopa');
      var cab = el('div', 'sopa-cab');
      var anillo = el('div', 'sopa-anillo');
      anillo.innerHTML = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle class="fondo" cx="22" cy="22" r="18"/><circle class="prog" cx="22" cy="22" r="18"/></svg>';
      var cuenta = el('span', 'sopa-cuenta', '0'); anillo.appendChild(cuenta);
      var rotulo = el('div', 'sopa-rotulo');
      var rotTit = el('b', '', 'Apodos encontrados'), rotNum = el('span', '', '0 de ' + total);
      rotulo.appendChild(rotTit); rotulo.appendChild(rotNum);
      var btnPista = el('button', 'sopa-pista', '💡 Pista'); btnPista.type = 'button';
      cab.appendChild(anillo); cab.appendChild(rotulo); cab.appendChild(btnPista);
      var nota = el('div', 'sopa-nota', 'Arrastra el dedo sobre las letras, o toca la primera y la última 👆');
      nota.setAttribute('aria-live', 'polite');
      var tablero = el('div', 'sopa-grid'); tablero.style.setProperty('--cols', COL);
      var lista = el('div', 'sopa-lista');
      raiz.appendChild(cab); raiz.appendChild(nota); raiz.appendChild(tablero); raiz.appendChild(lista);
      caja.appendChild(raiz);

      var cel = [];
      for (var r = 0; r < FIL; r++) {
        cel.push([]);
        for (var c = 0; c < COL; c++) {
          var e = el('div', 'sopa-c', grid[r][c]); e.dataset.r = r; e.dataset.c = c;
          tablero.appendChild(e); cel[r].push(e);
        }
      }
      var chips = palabras.map(function (w) { var ch = el('span', 'sopa-chip', w.p); lista.appendChild(ch); return ch; });

      function ponerNota(w) {
        nota.textContent = '';
        nota.appendChild(el('b', '', w.p + ': ')); nota.appendChild(document.createTextNode(w.n));
        nota.classList.remove('nueva'); void nota.offsetWidth; nota.classList.add('nueva');
      }
      function progreso() {
        anillo.querySelector('.prog').style.strokeDashoffset = 113.1 * (1 - halladas / total);
        cuenta.textContent = halladas; rotNum.textContent = halladas + ' de ' + total;
      }

      /* ----- selección ----- */
      var inicio = null, ancla = null, sel = [], arrastrando = false, movido = false;
      function celdaEn(x, y) { var e = document.elementFromPoint(x, y); return e && e.classList && e.classList.contains('sopa-c') ? e : null; }
      function pos(e) { return [+e.dataset.r, +e.dataset.c]; }
      function linea(a, b) {
        var dr = b[0] - a[0], dc = b[1] - a[1];
        if (!dr && !dc) return [a];
        var paso = Math.round(Math.atan2(dr, dc) / (Math.PI / 4)), ang = paso * Math.PI / 4;
        var sr = Math.round(Math.sin(ang)), sc = Math.round(Math.cos(ang)), len = Math.max(Math.abs(dr), Math.abs(dc)), out = [];
        for (var i = 0; i <= len; i++) {
          var rr = a[0] + sr * i, cc = a[1] + sc * i;
          if (rr < 0 || rr >= FIL || cc < 0 || cc >= COL) break;
          out.push([rr, cc]);
        }
        return out;
      }
      function pintarSel(cells) {
        sel.forEach(function (p) { cel[p[0]][p[1]].classList.remove('sel'); });
        sel = cells || [];
        sel.forEach(function (p) { cel[p[0]][p[1]].classList.add('sel'); });
      }
      function evaluar(cells) {
        var letras = cells.map(function (p) { return grid[p[0]][p[1]]; }).join(''), rev = letras.split('').reverse().join('');
        var w = null;
        for (var i = 0; i < palabras.length; i++) if (!palabras[i].hecha && (palabras[i].p === letras || palabras[i].p === rev)) { w = palabras[i]; break; }
        if (w) return acierto(w, cells);
        var marcadas = cells.slice();
        marcadas.forEach(function (p) { cel[p[0]][p[1]].classList.add('mal'); });
        timers.push(setTimeout(function () { marcadas.forEach(function (p) { cel[p[0]][p[1]].classList.remove('mal'); }); }, 420));
        pintarSel([]);
        ctx.fail();
      }
      function acierto(w, cells) {
        w.hecha = true; halladas++;
        pintarSel([]);
        cells.forEach(function (p, i) {
          var ce = cel[p[0]][p[1]];
          ce.style.setProperty('--col', w.color); ce.style.animationDelay = (i * 45) + 'ms';
          ce.classList.add('hallada');
        });
        var ch = chips[palabras.indexOf(w)]; ch.style.setProperty('--col', w.color); ch.classList.add('hecha');
        ponerNota(w); progreso();
        if (window.Sonido) window.Sonido.tono(392 + halladas * 58, 0.3);
        try { if (navigator.vibrate) navigator.vibrate(18); } catch (x) {}
        if (halladas === total) {
          rotTit.textContent = '¡Las encontraste todas!';
          nota.textContent = '¡Todos mis apodos para ti, mi vida! 💖';
          timers.push(setTimeout(function () { ctx.win(); }, 1100));
        }
      }

      tablero.addEventListener('pointerdown', function (e) {
        var ce = celdaEn(e.clientX, e.clientY); if (!ce) return;
        e.preventDefault();
        try { tablero.setPointerCapture(e.pointerId); } catch (x) {}
        arrastrando = true; movido = false; inicio = pos(ce);
        pintarSel([inicio]);
        if (window.Sonido) window.Sonido.clic();
      });
      tablero.addEventListener('pointermove', function (e) {
        if (!arrastrando) return;
        var ce = celdaEn(e.clientX, e.clientY); if (!ce) return;
        var p = pos(ce);
        if (p[0] === inicio[0] && p[1] === inicio[1] && !movido) return;
        movido = true; ancla = null;
        pintarSel(linea(inicio, p));
      });
      function soltar(e) {
        if (!arrastrando) return;
        arrastrando = false;
        var cells = sel.slice();
        if (movido) { evaluar(cells); return; }
        // toque simple: primera letra, luego la última
        if (!ancla) { ancla = inicio; pintarSel([inicio]); return; }
        if (ancla[0] === inicio[0] && ancla[1] === inicio[1]) { ancla = null; pintarSel([]); return; }
        var l = linea(ancla, inicio); ancla = null; evaluar(l);
      }
      tablero.addEventListener('pointerup', soltar);
      tablero.addEventListener('pointercancel', function () { arrastrando = false; ancla = null; pintarSel([]); });

      btnPista.addEventListener('click', function () {
        var w = palabras.filter(function (x) { return !x.hecha; })[0]; if (!w) return;
        var ce = cel[w.celdas[0][0]][w.celdas[0][1]];
        ce.classList.remove('pista'); void ce.offsetWidth; ce.classList.add('pista');
        timers.push(setTimeout(function () { ce.classList.remove('pista'); }, 2600));
        nota.textContent = 'Mira la letra que está brillando ✨ ahí empieza un apodo.';
        if (window.Sonido) window.Sonido.clic();
      });

      progreso();
      return function () { timers.forEach(clearTimeout); };
    }
  }

};
