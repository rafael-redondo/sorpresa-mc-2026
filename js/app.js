/* ==========================================================
   LÓGICA PRINCIPAL: portada, puertas, bloqueo por fecha, cartas
   ========================================================== */
(function () {
  'use strict';

  var C = window.CONFIG, D = window.DAYS, S = window.Sonido, FX = window.Efectos;
  var J = window.JUEGOS || {};   // los minijuegos se conectan aquí (juegos.js)
  var $ = function (s) { return document.querySelector(s); };

  var params = new URLSearchParams(location.search);
  var prueba = !!C.claveDePrueba && params.get('probar') === C.claveDePrueba;
  var diaSim = (prueba && params.get('dia') !== null) ? parseInt(params.get('dia'), 10) : null;
  var KEY = 'adviento-' + C.anio + (prueba ? '-prueba' : '');

  /* ---------------- Progreso guardado ---------------- */
  var vacio = function () { return { abiertos: {}, resueltos: {}, fallos: {}, visitas: 0, visto: 0, musica: null }; };
  var st = (function () {
    try {
      var j = JSON.parse(localStorage.getItem(KEY));
      if (j && typeof j === 'object') return Object.assign(vacio(), j);
    } catch (e) {}
    return vacio();
  })();
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  /* ---------------- Tiempo ---------------- */
  var offset = null;  // hora del servidor - hora del dispositivo (solo si está publicada)

  function desbloqueo(d) {
    return Date.UTC(C.anio, C.mes - 1, d, C.horaDesbloqueo - C.zonaHoraria, 0, 0, 0);
  }
  function ahora() {
    if (diaSim !== null) return desbloqueo(diaSim) + 3600e3;
    var dev = Date.now();
    if (offset !== null) return dev + offset;
    return Math.max(dev, st.visto || 0);   // sin servidor: al menos evita retroceder el reloj
  }
  function sincronizar() {
    if (location.protocol === 'file:' || diaSim !== null) return Promise.resolve();
    var t0 = Date.now();
    return fetch(location.pathname + '?t=' + t0, { method: 'HEAD', cache: 'no-store' })
      .then(function (r) {
        var t1 = Date.now(), h = r.headers.get('Date');
        if (!h) return;
        var srv = new Date(h).getTime();
        if (!isNaN(srv)) offset = srv + (t1 - t0) / 2 - t1;
      }).catch(function () {});
  }

  function duracion(ms) {
    var m = Math.max(1, Math.ceil(ms / 60000));
    var d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mi = m % 60;
    if (d > 0) return d + (d === 1 ? ' día' : ' días') + (h ? ' y ' + h + ' h' : '');
    if (h > 0) return h + ' h ' + mi + ' min';
    return mi + ' min';
  }
  function cuentaReg(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return p(h) + ':' + p(m) + ':' + p(x);
  }

  /* ---------------- Utilidades ---------------- */
  function t(s) { return String(s || '').replace(/\{ella\}/g, C.ella).replace(/\{yo\}/g, C.yo); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  var avisoT = null;
  function aviso(txt) {
    var a = $('#aviso'); a.textContent = txt; a.classList.add('ver');
    clearTimeout(avisoT); avisoT = setTimeout(function () { a.classList.remove('ver'); }, 3200);
  }
  function sacudir(n) { n.classList.remove('sacude'); void n.offsetWidth; n.classList.add('sacude'); }

  /* ---------------- Cuadrícula de puertas ---------------- */
  function estado(d) {
    if (ahora() < desbloqueo(d)) return 'bloqueada';
    return st.abiertos[d] ? 'abierta' : 'lista';
  }
  function info(d) { return D[d] || { icono: '💌', titulo: 'Sorpresa', texto: ['Pronto habrá algo aquí 💕'] }; }

  function construir() {
    var g = $('#puertas'); g.innerHTML = '';
    for (var d = C.diaInicio; d <= C.diaFin; d++) {
      (function (d) {
        var b = el('button', 'puerta');
        b.type = 'button'; b.dataset.dia = d;
        if (info(d).importante) b.classList.add('importante');
        b.appendChild(el('span', 'p-num', d));
        b.appendChild(el('span', 'p-ico'));
        b.addEventListener('click', function () { abrirPuerta(d, b); });
        g.appendChild(b);
      })(d);
    }
    actualizar();
  }

  var listasPrev = -1;
  function actualizar() {
    var total = C.diaFin - C.diaInicio + 1, abiertas = 0, listas = 0, hoy = -1;
    var puertas = document.querySelectorAll('.puerta');
    for (var i = 0; i < puertas.length; i++) {
      var b = puertas[i], d = +b.dataset.dia, e = estado(d);
      if (e !== 'bloqueada') { listas++; hoy = d; }
      if (e === 'abierta') abiertas++;
      b.classList.toggle('bloqueada', e === 'bloqueada');
      b.classList.toggle('abierta', e === 'abierta');
      b.classList.toggle('lista', e === 'lista');
      b.querySelector('.p-ico').textContent = e === 'bloqueada' ? '🔒' : (e === 'abierta' ? info(d).icono : '🎁');
      b.setAttribute('aria-label', 'Día ' + d + (e === 'bloqueada' ? ', bloqueada' : (e === 'abierta' ? ', abierta' : ', lista para abrir')));
    }
    $('#barra').style.width = (abiertas / total * 100) + '%';
    $('#prog-txt').textContent = abiertas + ' de ' + total + ' puertas abiertas';
    if (listasPrev !== -1 && listas > listasPrev && hoy > 0) {
      aviso('¡Se abrió la puerta del día ' + hoy + '! 🎁');
      S.abrir();
    }
    listasPrev = listas;
    cuenta();
  }

  function cuenta() {
    var n = ahora(), sig = null;
    for (var d = C.diaInicio; d <= C.diaFin; d++) { if (desbloqueo(d) > n) { sig = d; break; } }
    var c = $('#cuenta');
    if (sig === null) c.textContent = 'Ya están todas las puertas abiertas ❤️';
    else c.textContent = 'La puerta del día ' + sig + ' se abre en ' + cuentaReg(desbloqueo(sig) - n);
  }

  function abrirPuerta(d, boton) {
    if (estado(d) === 'bloqueada') {
      sacudir(boton); S.error();
      aviso('Todavía no 😉 Esta puerta se abre en ' + duracion(desbloqueo(d) - ahora()) + '.');
      return;
    }
    S.clic();
    mostrar(d);
  }

  /* ---------------- Modal ---------------- */
  var limpiezaJuego = null, ultimoBoton = null;

  function mostrar(d) {
    ultimoBoton = document.querySelector('.puerta[data-dia="' + d + '"]');
    limpiar();
    $('#modal').hidden = false;
    document.body.classList.add('modal-abierto');
    $('.modal-panel').scrollTop = 0;
    var inf = info(d);
    if (inf.juego && J[inf.juego.tipo] && !st.resueltos[d]) juego(d, inf);
    else carta(d, inf);
  }

  function limpiar() {
    if (typeof limpiezaJuego === 'function') { try { limpiezaJuego(); } catch (e) {} }
    limpiezaJuego = null;
    var ms = $('#modal-cont').querySelectorAll('video, audio');
    for (var i = 0; i < ms.length; i++) ms[i].pause();
    $('#modal-cont').innerHTML = '';
  }
  function cerrar() {
    limpiar();
    $('#modal').hidden = true;
    document.body.classList.remove('modal-abierto');
    if (ultimoBoton) ultimoBoton.focus({ preventScroll: true });
  }

  /* ---------------- Fotos ---------------- */
  function cargarFoto(nombre) {
    return new Promise(function (res) {
      if (!nombre) return res(FX.respaldo('Nuestra foto'));
      var url = 'fotos/' + nombre, im = new Image();
      im.onload = function () { res(url); };
      im.onerror = function () { res(FX.respaldo(nombre)); };
      im.src = url;
    });
  }

  /* ---------------- Pantalla de reto ---------------- */
  function juego(d, inf) {
    var cont = $('#modal-cont'), o = Object.assign({ foto: inf.foto }, inf.juego);
    var def = J[o.tipo];
    var cabeza = el('div', 'reto-cab');
    cabeza.appendChild(el('div', 'reto-sello', 'Día ' + d));
    cabeza.appendChild(el('h2', 'reto-titulo', '🧩 Un reto antes de abrir'));
    cabeza.appendChild(el('p', 'reto-texto', t(o.texto || def.instrucciones || '')));
    var caja = el('div', 'juego-caja');
    var ayuda = el('div', 'reto-ayuda');
    cont.append(cabeza, caja, ayuda);

    var hecho = false, skipTimer = null, pistaBtn = null, saltarBtn = null;

    function revisarAyudas() {
      var f = st.fallos[d] || 0;
      if (o.pista && !pistaBtn && f >= C.pistaDespuesDeIntentos) {
        pistaBtn = el('button', 'btn-suave', '💡 Pista');
        pistaBtn.type = 'button';
        pistaBtn.onclick = function () {
          pistaBtn.replaceWith(el('p', 'pista-txt', '💡 ' + t(o.pista)));
        };
        ayuda.appendChild(pistaBtn);
      }
      if (C.saltarDespuesDeIntentos > 0 && f >= C.saltarDespuesDeIntentos) ofrecerSalto();
    }
    function ofrecerSalto() {
      if (saltarBtn) return;
      saltarBtn = el('button', 'btn-suave', 'Saltar este reto 😅');
      saltarBtn.type = 'button';
      var seguro = false;
      saltarBtn.onclick = function () {
        if (!seguro) { seguro = true; saltarBtn.textContent = '¿Segura? Toca otra vez'; return; }
        finalizar(true);
      };
      ayuda.appendChild(saltarBtn);
    }
    function finalizar(saltado) {
      if (hecho) return; hecho = true;
      clearTimeout(skipTimer);
      st.resueltos[d] = true; guardar();
      if (!saltado) { S.ganar(); FX.confeti(); }
      setTimeout(function () { limpiar(); carta(d, inf); }, saltado ? 100 : 900);
    }

    var ctx = {
      dia: d, foto: cargarFoto,
      win: function () { finalizar(false); },
      fail: function () { st.fallos[d] = (st.fallos[d] || 0) + 1; guardar(); S.error(); revisarAyudas(); }
    };

    if (C.saltarDespuesDeSegundos > 0) skipTimer = setTimeout(ofrecerSalto, C.saltarDespuesDeSegundos * 1000);
    if (prueba) {
      var atajo = el('button', 'btn-suave', '[prueba] Resolver ya'); atajo.type = 'button';
      atajo.onclick = function () { finalizar(false); };
      ayuda.appendChild(atajo);
    }
    revisarAyudas();

    var limp = def.iniciar(caja, o, ctx);
    limpiezaJuego = function () { clearTimeout(skipTimer); if (typeof limp === 'function') limp(); };
  }

  /* ---------------- Audio/video y música de fondo ----------------
     Cuando suena un audio o un video, la música de fondo se pausa sola
     y vuelve cuando termina o cuando se cierra la carta. */
  var musicaPausadaPorMedio = false;
  function medioActivo() {
    var ms = document.querySelectorAll('#modal-cont video, #modal-cont audio');
    for (var i = 0; i < ms.length; i++) { if (!ms[i].paused && !ms[i].ended) return true; }
    return false;
  }
  function alReproducirMedio() {
    if (S.activa()) { S.musica(false); musicaPausadaPorMedio = true; }
  }
  function alPararMedio() {
    setTimeout(function () {
      if (musicaPausadaPorMedio && !medioActivo()) { musicaPausadaPorMedio = false; S.musica(true); }
    }, 50);
  }
  function enlazarMedio(m) {
    m.addEventListener('play', alReproducirMedio);
    m.addEventListener('pause', alPararMedio);
    m.addEventListener('ended', alPararMedio);
  }

  /* ---------------- Carta (el contenido del día) ---------------- */
  function carta(d, inf) {
    var cont = $('#modal-cont'), c = el('article', 'carta');
    c.appendChild(el('div', 'carta-sello', 'Día ' + d + ' de diciembre'));
    c.appendChild(el('div', 'carta-icono', inf.icono || '💌'));
    c.appendChild(el('h2', 'carta-titulo', t(inf.titulo)));

    // En el texto se puede colocar un medio en un lugar exacto con
    // { media: "foto" }, { media: "video" } o { media: "audio" }.
    var colocados = {};
    (inf.texto || []).forEach(function (p) { if (p && typeof p === 'object' && p.media) colocados[p.media] = true; });

    function bloqueFoto() {
      var pol = el('figure', 'polaroid'), im = new Image();
      im.alt = inf.pie || 'Foto nuestra';
      im.addEventListener('error', function () {
        if (prueba) im.src = FX.respaldo(inf.foto); else pol.remove();
      }, { once: true });
      im.src = 'fotos/' + inf.foto;
      pol.appendChild(im);
      if (inf.pie) pol.appendChild(el('figcaption', '', t(inf.pie)));
      return pol;
    }
    function bloqueVideo() {
      var vd = document.createElement('video');
      vd.className = 'carta-video'; vd.controls = true; vd.playsInline = true; vd.preload = 'metadata';
      vd.addEventListener('error', function () { if (!prueba) vd.remove(); }, { once: true });
      vd.src = 'fotos/' + inf.video;
      enlazarMedio(vd);
      return vd;
    }
    function bloqueAudio() {
      var caja = el('div', 'audio-caja');
      caja.appendChild(el('div', 'audio-etq', t(inf.audioEtq || '🎧 Un audio para ti')));
      var au = document.createElement('audio');
      au.controls = true; au.preload = 'metadata';
      au.addEventListener('error', function () { if (!prueba) caja.remove(); }, { once: true });
      au.src = 'fotos/' + inf.audio;
      enlazarMedio(au);
      caja.appendChild(au);
      return caja;
    }
    function bloque(tipo) {
      if (tipo === 'foto' && inf.foto) return bloqueFoto();
      if (tipo === 'video' && inf.video) return bloqueVideo();
      if (tipo === 'audio' && inf.audio) return bloqueAudio();
      return null;
    }

    // Si el texto no los coloca: foto y video arriba, audio debajo del texto.
    if (!colocados.foto) { var bf = bloque('foto'); if (bf) c.appendChild(bf); }
    if (!colocados.video) { var bv = bloque('video'); if (bv) c.appendChild(bv); }

    var tx = el('div', 'carta-texto'), nPar = 0;
    (inf.texto || []).forEach(function (p) {
      if (p && typeof p === 'object') {
        var b = bloque(p.media);
        if (b) tx.appendChild(b);
        return;
      }
      var pe = el('p', 'rev', t(p)); pe.style.animationDelay = (0.15 + nPar * 0.25) + 's'; nPar++; tx.appendChild(pe);
    });
    c.appendChild(tx);
    if (!colocados.audio) { var ba = bloque('audio'); if (ba) c.appendChild(ba); }

    if (inf.lista && inf.lista.length) {
      var ul = el('ul', 'carta-lista');
      inf.lista.forEach(function (x) { ul.appendChild(el('li', '', t(x))); });
      c.appendChild(ul);
    }
    if (inf.vale) {
      var v = el('div', 'vale');
      v.appendChild(el('div', 'vale-etq', '🎟️ VALE'));
      v.appendChild(el('div', 'vale-tit', t(inf.vale.titulo)));
      v.appendChild(el('div', 'vale-det', t(inf.vale.detalle)));
      v.appendChild(el('div', 'vale-firma', 'Firmado: ' + C.yo));
      c.appendChild(v);
    }
    if (inf.boleto) {
      var bo = inf.boleto, bol = el('div', 'boleto');
      var cabB = el('div', 'bol-cab');
      cabB.appendChild(el('span', '', 'Boleto de viaje'));
      cabB.appendChild(el('span', 'bol-avion', '✈️'));
      bol.appendChild(cabB);
      var cuerpoB = el('div', 'bol-cuerpo');
      var dest = el('div', 'bol-dato bol-dest');
      dest.appendChild(el('small', '', 'Destino'));
      dest.appendChild(el('strong', '', t(bo.destino)));
      cuerpoB.appendChild(dest);
      var filaB = el('div', 'bol-fila');
      [['Pasajera', bo.pasajera], ['Acompañante', bo.acompanante], ['Fecha', bo.fecha]].forEach(function (par) {
        var dt = el('div', 'bol-dato');
        dt.appendChild(el('small', '', par[0]));
        dt.appendChild(el('b', '', t(par[1])));
        filaB.appendChild(dt);
      });
      cuerpoB.appendChild(filaB);
      bol.appendChild(cuerpoB);
      var talon = el('div', 'bol-talon');
      talon.appendChild(el('span', 'bol-barras'));
      talon.appendChild(el('p', '', t(bo.nota)));
      bol.appendChild(talon);
      c.appendChild(bol);
    }
    if (inf.sobres && inf.sobres.length) {
      var sobres = el('div', 'sobres');
      inf.sobres.forEach(function (sb) {
        var tarj = el('div', 'sobre');
        var btn = el('button', 'sobre-btn');
        btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
        var ico = el('span', 'sobre-ico', '✉️');
        var tit = el('span', 'sobre-tit');
        tit.appendChild(el('small', '', 'Ábrela cuando…'));
        tit.appendChild(el('span', 'sobre-cuando', t(sb.cuando)));
        btn.appendChild(ico); btn.appendChild(tit);
        var hoja = el('div', 'sobre-hoja');
        var dentro = el('div', 'sobre-dentro');
        (sb.texto || []).forEach(function (p) { dentro.appendChild(el('p', '', t(p))); });
        hoja.appendChild(dentro);
        btn.addEventListener('click', function () {
          var abre = !tarj.classList.contains('abierto');
          tarj.classList.toggle('abierto', abre);
          btn.setAttribute('aria-expanded', abre ? 'true' : 'false');
          ico.textContent = abre ? (sb.icono || '💌') : (tarj.classList.contains('leido') ? '💌' : '✉️');
          if (abre) { tarj.classList.add('leido'); S.abrir(); } else { ico.textContent = '💌'; S.clic(); }
        });
        tarj.appendChild(btn); tarj.appendChild(hoja);
        sobres.appendChild(tarj);
      });
      c.appendChild(sobres);
    }
    if (inf.cancion && inf.cancion.url) {
      var a = el('a', 'btn cancion', '🎵 ' + t(inf.cancion.titulo));
      a.href = inf.cancion.url; a.target = '_blank'; a.rel = 'noopener';
      c.appendChild(a);
    }
    var firma = el('p', 'carta-firma');
    firma.append('Con todo mi amor,', document.createElement('br'), el('span', '', C.yo));
    c.appendChild(firma);
    var fin = el('button', 'btn', 'Cerrar'); fin.type = 'button'; fin.onclick = cerrar;
    c.appendChild(fin);
    cont.appendChild(c);

    if (!st.abiertos[d]) {
      st.abiertos[d] = Date.now(); guardar();
      S.abrir();
      if (inf.efecto === 'fuegos') FX.fuegos(9000); else FX.confeti();
      actualizar();
    }
  }

  /* ---------------- Arranque ---------------- */
  function entrar() {
    $('#portada').classList.add('fuera');
    $('#app').hidden = false;
    st.visitas++; guardar();
    var bm = $('#btn-musica'); bm.hidden = false;
    var quiere = st.musica === null ? C.musica : st.musica;
    S.musica(quiere); bm.textContent = quiere ? '🔊' : '🔇';
    construir();
    if (prueba && params.get('abrir')) setTimeout(function () { mostrar(parseInt(params.get('abrir'), 10)); }, 300);
  }

  function iniciar() {
    document.title = 'Para ' + C.nombre + ' 🎄';
    $('#p-nombre').textContent = C.nombre;
    $('#c-nombre').textContent = C.nombre;
    $('#f-yo').textContent = C.yo;
    $('#p-titulo').textContent = C.portada.titulo;
    $('#p-sub').textContent = st.visitas > 0 ? C.portada.subtituloRegreso : C.portada.subtitulo;
    $('#entrar').textContent = C.portada.boton;

    $('#entrar').addEventListener('click', function () { sincronizar().then(entrar); });
    $('#cerrar').addEventListener('click', cerrar);
    $('.modal-fondo').addEventListener('click', cerrar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#modal').hidden) cerrar(); });
    $('#btn-musica').addEventListener('click', function () {
      // Si la música estaba pausada solo porque suena un audio, tocar el botón significa silenciarla.
      var on = musicaPausadaPorMedio ? false : !S.activa();
      musicaPausadaPorMedio = false; st.musica = on; guardar(); S.musica(on);
      this.textContent = on ? '🔊' : '🔇';
    });

    if (prueba && params.has('auto')) setTimeout(function () { $('#entrar').click(); }, 100);
    if (prueba) {
      var b = el('div', 'banner-prueba');
      b.append('MODO PRUEBA' + (diaSim !== null ? ' · simulando el día ' + diaSim : '') + ' ');
      var r = el('button', '', 'Reiniciar progreso'); r.type = 'button';
      r.onclick = function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); };
      b.appendChild(r); document.body.appendChild(b);
    }

    setInterval(function () {
      if ($('#app').hidden) return;
      var n = ahora(), cambio = false;
      for (var d = C.diaInicio; d <= C.diaFin; d++) {
        var b = document.querySelector('.puerta[data-dia="' + d + '"]');
        if (b && b.classList.contains('bloqueada') && n >= desbloqueo(d)) { cambio = true; break; }
      }
      if (cambio) actualizar(); else cuenta();
      if (offset === null && diaSim === null && !prueba) {
        var v = Math.max(st.visto || 0, Date.now());
        if (v - (st.visto || 0) > 30000) { st.visto = v; guardar(); }
      }
    }, 1000);
  }

  iniciar();
})();
