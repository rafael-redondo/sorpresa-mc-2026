/* ==========================================================
   CONFIGURACIÓN GENERAL  —  aquí cambias lo básico
   ========================================================== */
window.CONFIG = {

  // Cómo le dices a ella (sale en la portada y en los mensajes como {ella})
  nombre: "Mary Carmen",   // sale en la portada
  ella: "mi solecito",     // apodo cariñoso: reemplaza {ella} en los mensajes

  // Tu nombre (sale en la firma de las cartas como {yo})
  yo: "Rafael",

  // Fechas del calendario
  anio: 2026,
  mes: 12,          // 12 = diciembre
  diaInicio: 1,
  diaFin: 31,

  // Zona horaria: Colombia es UTC-5 todo el año (no tiene horario de verano)
  zonaHoraria: -5,
  // Hora a la que se abre cada puerta (0 = medianoche)
  horaDesbloqueo: 0,

  // ---- MODO PRUEBA (solo para ti) ----
  // Abre la página con:  index.html?probar=CLAVE&dia=15
  // y verás el calendario como si hoy fuera el día 15.
  // Agrega  &abrir=7  para abrir directo la puerta 7.
  // Si quieres que nadie lo use, cambia la clave por algo que solo tú sepas.
  claveDePrueba: "rafael-prueba",

  // ---- AYUDAS EN LOS RETOS (para que no se frustre) ----
  pistaDespuesDeIntentos: 2,     // a los 2 fallos aparece el botón de pista
  saltarDespuesDeIntentos: 10,   // a los 10 fallos aparece "saltar reto" (0 = nunca)
  saltarDespuesDeSegundos: 300,  // o tras 5 minutos en el mismo reto (0 = nunca)

  // ---- FOTOS QUE FLOTAN POR EL FONDO ----
  // Pon las fotos en la carpeta fotos/flotantes/ y escribe aquí sus nombres.
  // Ejemplo: ["f01.jpg", "f02.jpg", "f03.jpg"]
  // (La foto-01.jpg del día 1 NO va aquí: esa solo sale en su carta.)
  fotosFlotantes: ["f01.jpg", "f02.jpg", "f03.jpg", "f04.jpg", "f05.jpg", "f06.jpg", "f07.jpg"],
  // true = las fotos pasan por delante de las puertas (se ven mucho más, algo transparentes)
  // false = pasan por detrás (solo se asoman entre las puertas)
  fotosFlotantesDelante: true,

  // Música suave de fondo (si no hay musica/cancion.mp3 usa campanitas generadas)
  musica: true,

  // Textos de la portada
  portada: {
    titulo: "Calendario de Adviento",
    subtitulo: "31 días · 31 sorpresas · hecho solo para ti",
    subtituloRegreso: "Qué bueno verte de nuevo ❤️",
    boton: "Abrir mi calendario"
  }
};
