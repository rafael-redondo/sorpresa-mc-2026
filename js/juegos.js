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
  }
};
