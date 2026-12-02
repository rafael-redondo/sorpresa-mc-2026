/* ==========================================================
   EFECTOS: nieve, confeti, fuegos artificiales, sonidos y música
   ========================================================== */
(function () {
  'use strict';

  var reducir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Canvas ---------------- */
  var cnNieve = document.getElementById('nieve');
  var cnFx = document.getElementById('fuegos');
  var cxN = cnNieve.getContext('2d');
  var cxF = cnFx.getContext('2d');
  var W = 0, H = 0;

  function ajustar() {
    var r = window.devicePixelRatio || 1;
    W = window.innerWidth; H = window.innerHeight;
    [cnNieve, cnFx].forEach(function (c) {
      c.width = W * r; c.height = H * r;
      c.style.width = W + 'px'; c.style.height = H + 'px';
    });
    cxN.setTransform(r, 0, 0, r, 0, 0);
    cxF.setTransform(r, 0, 0, r, 0, 0);
  }
  ajustar();
  window.addEventListener('resize', ajustar);

  /* ---------------- Nieve ---------------- */
  var copos = [];
  var nCopos = reducir ? 25 : (W < 600 ? 55 : 95);
  for (var i = 0; i < nCopos; i++) {
    copos.push({
      x: Math.random() * W, y: Math.random() * H,
      r: 1 + Math.random() * 2.6,
      v: 0.4 + Math.random() * 1.1,
      f: Math.random() * Math.PI * 2,
      a: 0.35 + Math.random() * 0.55
    });
  }

  function dibujarNieve() {
    cxN.clearRect(0, 0, W, H);
    cxN.fillStyle = '#fff';
    for (var i = 0; i < copos.length; i++) {
      var c = copos[i];
      c.y += c.v; c.f += 0.012; c.x += Math.sin(c.f) * 0.5;
      if (c.y > H + 5) { c.y = -5; c.x = Math.random() * W; }
      if (c.x > W + 5) c.x = -5;
      if (c.x < -5) c.x = W + 5;
      cxN.globalAlpha = c.a;
      cxN.beginPath();
      cxN.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      cxN.fill();
    }
    cxN.globalAlpha = 1;
  }

  /* ---------------- Partículas (confeti y fuegos) ---------------- */
  var parts = [];
  var colores = ['#f4c978', '#d94b4b', '#3aa76d', '#5aa9e6', '#ffffff', '#ff8fab', '#ffd166'];
  var timerFuegos = null;

  function rango(a, b) { return a + Math.random() * (b - a); }

  function estallido(x, y) {
    var color = colores[Math.floor(Math.random() * colores.length)];
    var n = reducir ? 25 : 70;
    for (var i = 0; i < n; i++) {
      var ang = (Math.PI * 2 * i) / n + Math.random() * 0.2;
      var vel = rango(1.8, 5.2);
      parts.push({ t: 'c', x: x, y: y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel,
                   g: 0.05, d: 0.985, vida: 0, max: rango(55, 95), c: color, s: 2.2 });
    }
  }

  function confeti() {
    var n = reducir ? 40 : 150;
    for (var i = 0; i < n; i++) {
      var izq = i % 2 === 0;
      parts.push({
        t: 'r', x: izq ? 0 : W, y: H * 0.55,
        vx: (izq ? 1 : -1) * rango(4, 12), vy: -rango(8, 17),
        g: 0.32, d: 0.985, vida: 0, max: rango(110, 190),
        c: colores[Math.floor(Math.random() * colores.length)],
        w: rango(5, 10), h: rango(3, 6), rot: Math.random() * 6, vr: rango(-0.3, 0.3)
      });
    }
  }

  function fuegos(ms) {
    if (timerFuegos) clearInterval(timerFuegos);
    var fin = Date.now() + (ms || 8000);
    function uno() { estallido(rango(W * 0.12, W * 0.88), rango(H * 0.12, H * 0.5)); }
    uno();
    timerFuegos = setInterval(function () {
      if (Date.now() > fin) { clearInterval(timerFuegos); timerFuegos = null; return; }
      uno();
      if (Math.random() < 0.5) uno();
    }, 420);
  }

  function dibujarParticulas() {
    cxF.clearRect(0, 0, W, H);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.vida++;
      p.vx *= p.d; p.vy = p.vy * p.d + p.g;
      p.x += p.vx; p.y += p.vy;
      if (p.vida > p.max || p.y > H + 30) { parts.splice(i, 1); continue; }
      var a = 1 - p.vida / p.max;
      cxF.globalAlpha = a < 0 ? 0 : a;
      cxF.fillStyle = p.c;
      if (p.t === 'c') {
        cxF.beginPath(); cxF.arc(p.x, p.y, p.s, 0, Math.PI * 2); cxF.fill();
      } else {
        p.rot += p.vr;
        cxF.save(); cxF.translate(p.x, p.y); cxF.rotate(p.rot);
        cxF.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        cxF.restore();
      }
    }
    cxF.globalAlpha = 1;
  }

  function bucle() {
    if (!document.hidden) { dibujarNieve(); dibujarParticulas(); }
    requestAnimationFrame(bucle);
  }
  requestAnimationFrame(bucle);

  /* ---------------- Imágenes de respaldo ---------------- */
  function respaldo(texto) {
    var c = document.createElement('canvas');
    c.width = 600; c.height = 600;
    var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 600, 600);
    g.addColorStop(0, '#b03a5b'); g.addColorStop(0.5, '#6b2d5c'); g.addColorStop(1, '#1d4e7a');
    x.fillStyle = g; x.fillRect(0, 0, 600, 600);
    x.fillStyle = 'rgba(255,255,255,.16)';
    x.font = '46px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (var yy = 40; yy < 600; yy += 90) {
      for (var xx = ((yy / 90) % 2) ? 40 : 85; xx < 600; xx += 90) x.fillText('❤', xx, yy);
    }
    x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 12;
    x.font = '120px serif'; x.fillText('📷', 300, 260);
    x.font = 'bold 34px sans-serif'; x.fillText(texto || 'Aquí va nuestra foto', 300, 400);
    return c.toDataURL('image/jpeg', 0.85);
  }

  /* ---------------- Sonido ---------------- */
  var ac = null, master = null;
  var musicaOn = false, audioEl = null, usandoGenerativa = false, timerMusica = null, paso = 0;

  function ctx() {
    if (!ac) {
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        ac = new AC();
        master = ac.createGain(); master.gain.value = 0.55; master.connect(ac.destination);
      } catch (e) { ac = null; }
    }
    if (ac && ac.state === 'suspended') { ac.resume(); }
    return ac;
  }

  function campana(f, t, dur, vol) {
    var a = ctx(); if (!a) return;
    var o1 = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain();
    o1.type = 'sine'; o1.frequency.value = f;
    o2.type = 'sine'; o2.frequency.value = f * 2.01;
    var g2 = a.createGain(); g2.gain.value = 0.28;
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  function notas(lista, sep, dur, vol) {
    var a = ctx(); if (!a) return;
    var t = a.currentTime + 0.02;
    lista.forEach(function (f, i) { campana(f, t + i * sep, dur, vol); });
  }

  function iniciarGenerativa() {
    if (usandoGenerativa) return;
    usandoGenerativa = true;
    var prog = [
      [130.81, 261.63, 329.63, 392.0],   // Do
      [110.0, 220.0, 261.63, 329.63],    // La menor
      [87.31, 174.61, 220.0, 261.63],    // Fa
      [98.0, 196.0, 246.94, 293.66]      // Sol
    ];
    var patron = [0, 1, 2, 3, 2, 1, 2, 3];
    timerMusica = setInterval(function () {
      if (!musicaOn || document.hidden) return;
      var a = ctx(); if (!a) return;
      var acorde = prog[Math.floor(paso / 8) % prog.length];
      var f = acorde[patron[paso % 8]];
      var t = a.currentTime + 0.02;
      campana(f * (paso % 8 === 0 ? 1 : 2), t, 1.8, paso % 8 === 0 ? 0.05 : 0.035);
      if (Math.random() < 0.16) campana(acorde[3] * 4, t + 0.22, 1.1, 0.012);
      paso++;
    }, 520);
  }

  function musica(activar) {
    musicaOn = !!activar;
    if (musicaOn) {
      ctx();
      if (!audioEl) {
        audioEl = new Audio('musica/cancion.mp3');
        audioEl.loop = true; audioEl.volume = 0.35;
        audioEl.addEventListener('error', function () { audioEl = null; if (musicaOn) iniciarGenerativa(); });
      }
      var pr = audioEl && audioEl.play && audioEl.play();
      if (pr && pr.catch) pr.catch(function () { if (musicaOn && !usandoGenerativa) { audioEl = null; iniciarGenerativa(); } });
    } else if (audioEl) {
      audioEl.pause();
    }
  }

  var Sonido = {
    musica: musica,
    activa: function () { return musicaOn; },
    clic: function () { notas([880], 0, 0.18, 0.05); },
    abrir: function () { notas([523.25, 659.25, 783.99, 1046.5], 0.11, 1.2, 0.07); },
    ganar: function () { notas([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.09, 1.0, 0.07); },
    error: function () { notas([196, 164.81], 0.12, 0.35, 0.05); },
    tono: function (f, d) { notas([f], 0, d || 0.35, 0.09); }
  };

  window.Sonido = Sonido;
  window.Efectos = { confeti: confeti, fuegos: fuegos, respaldo: respaldo };
})();
