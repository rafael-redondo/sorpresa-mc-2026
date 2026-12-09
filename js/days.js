/* ==========================================================
   CONTENIDO DE LOS 31 DÍAS
   ----------------------------------------------------------
   Cada día puede tener:
     icono, titulo, texto (lista de párrafos), foto, pie (texto bajo la foto),
     video, lista (viñetas), vale {titulo, detalle}, cancion {titulo, url},
     juego {tipo, ...}, importante (true = puerta dorada), efecto ("fuegos"),
     personalizar ("nota para ti": el script revisar.js la lista)

   En los textos puedes usar {ella} y {yo}.
   Para poner foto, video o audio en un lugar exacto del texto, agrega en la lista
   de texto un objeto { media: "foto" }, { media: "video" } o { media: "audio" }.
   Campos de medios: foto, pie, video, audio, audioEtq (rótulo sobre el reproductor).

   Tipos de juego:
     rasca       -> tarjeta de rascar         { oculto }
     completar   -> completar frase tocando   { pasos: [{ pregunta?, frase con ___, correctas, opciones, bien, mal }] }
     memoria     -> parejas de memoria        { fotos: ["memoria/m1.jpg", ...] }  o  { parejas: [emojis] }
     memory      -> parejas de memoria        { parejas: [emojis] }
     quiz        -> preguntas                 { preguntas: [{q, opciones, correcta, mal}] }
     code        -> adivinanza / clave        { pregunta, respuestas: [...], pista }
     letras      -> ordenar letras            { palabra, pista }
     slide       -> rompecabezas deslizante   { n: 3, foto }
     corazones   -> atrapar corazones         { meta, tiempo }
     simon       -> repetir la secuencia      { largo }
     cifrado     -> mensaje con números       { frase }
     sopa        -> sopa de letras            { filas, columnas, palabras: [{p, n}] }
   Extras de carta: boleto {destino, pasajera, acompanante, fecha, nota}
                    sobres [{cuando, icono, texto: [párrafos]}]
   ========================================================== */
window.DAYS = {

1: {
  icono: "🎄",
  titulo: "Y así empieza todo",
  foto: "foto-01.jpg",
  pie: "Nuestra primera foto juntos",
  texto: [
    "Hola amorcito mío, te lo prometí y aquí está. Esto es algo que te hago con mucho amor y demasiada paciencia y cariño, bienvenida al día uno amor de mi vida.",
    "¿A qué te recuerda este primer día, amor? Como si no nos hubiéramos conocido un primero de enero... Recuerdo el día uno que te conocí como si fuera ayer y no sabes ni te imaginas cómo me lleno de sentimiento cuando estamos juntos y recordamos ese día, cuando recordamos cómo se sintió todo desde ese mágico primero de enero hasta hoy primero de diciembre, donde con el favor de Dios ya llevamos seis meses de novios y once meses exactos de conocernos.",
    "Te amo con mi vida, Mary Carmen, y estoy seguro de que nadie te amará como yo, y sé que lo tienes claro desde el día uno. ¡Bienvenidaaaa al mejor calendario, amor, porque te lo hace tu novio!"
  ],
  juego: {
    tipo: "rasca",
    oculto: "31 días de sorpresas, solo para ti",
    texto: "Rasca la tarjeta plateada para descubrir tu primera sorpresa"
  }
},

2: {
  icono: "💌",
  titulo: "Razón #1",
  foto: "foto-02.jpg",
  pie: "La niña consentida del novio",
  video: "video-02.mp4",
  audio: "audio-02.mp3",
  audioEtq: "🎧 Un audio para ti",
  texto: [
    "Claro que eres tú, mi cachetona. La niña consentida del novio, mi pechiche, y lo vas a ser siempre, que te quede clarito.",
    "Bienvenida al día dos, amorcito mío. Hoy quiero empezar a contarte, de a poquito, por qué te amo tanto, y te lo voy a decir en razones porque si te las digo todas de una me quedo sin días en el calendario, jajaja.",
    "Razón número uno: amor, la razón principal de por qué te amo tanto eres tú, tú, y por cómo se han dado las cosas. Has sido y serás mi casualidad más hermosa y preciosa. Contigo todo ha sido y es diferente, y amo eso. Me detengo porque esta apenas es la razón uno, mi reina.",
    "Aquí te dejo una foto y un video de nosotros, de esos momentos que me hacen sonreír solo de acordarme. Y más abajo te dejé un audio, para que me escuches con mi propia voz. Póntelo tranquila, amor, y con audífonos si puedes.",
    { media: "foto" },
    { media: "video" },
    { media: "audio" },
    "Te amo con mi vida, Mary Carmen, y gracias por ser mi niña consentida. Esto apenas empieza, con el favor de Dios todavía nos faltan muchísimos días bonitos."
  ],
  juego: {
    tipo: "completar",
    texto: "Completa la pregunta y respóndela para abrir el día 2",
    pista: "Piensa en cómo te digo siempre 😏",
    pasos: [
      {
        frase: "¿Quién es la ___ ___ del novio?",
        correctas: ["niña", "consentida"],
        opciones: ["niña", "consentida", "bonita", "princesa"],
        bien: "¡Eso! 😍",
        mal: "Mmm, esas no son 😏 Intenta otra vez."
      },
      {
        pregunta: "¿Quién es la niña consentida del novio?",
        frase: "Respuesta: ___",
        correctas: ["mi cachetona"],
        opciones: ["mi solecito", "mi princesita", "mi pechiche", "mi cachetona"],
        tachar: true,
        bien: "¡Esa eres tú! 😍",
        mal: "Esa también eres tú 😏 pero no es la que busco."
      }
    ]
  }
},

3: {
  icono: "💞",
  titulo: "Razón #2",
  texto: [
    "¡Mira qué buena memoria tienes, mi vida! Y eso que todos esos recuerdos son nuestros.",
    "Segunda razón, mi vida: te amo demasiado por todo lo que haces por mí, por todos los vacíos de los que me has sacado. Para mí eres una ayuda grandísima, y yo no sé qué sería de mí sin ti, no sabes cuánto te amo y te aprecio todo el esfuerzo y todo lo que haces por mí. No soy ni sería nada ni nadie sin ti, yo me muero si no te tengo. Amo cómo te preocupas por mí y cómo me cuidas siempre.",
    "Te amo, Mary Carmen. Nos vemos mañana, mi solecito."
  ],
  juego: {
    tipo: "memoria",
    texto: "Encuentra las 6 parejas de fotos para abrir el día 3",
    fotos: ["memoria/m1.jpg", "memoria/m2.jpg", "memoria/m3.jpg", "memoria/m4.jpg", "memoria/m5.jpg", "memoria/m6.jpg"]
  }
},

4: {
  icono: "🏖️",
  titulo: "Una ida a la playa",
  texto: [
    "Amor, te debo una ida a la playa, y yo no me olvido de mis deudas contigo. Disfruto demasiado estar contigo, y sé que la pasaríamos muy bien en un lugar así: tú, yo y el mar, sin afán. Así que guarda este boleto, mi solecito, que te lo voy a cumplir."
  ],
  boleto: {
    destino: "Playa de Santa Verónica 🏖️",
    pasajera: "Mary Carmen",
    acompanante: "{yo}",
    fecha: "Por definir",
    nota: "Boleto para reclamar esta salida. Ya es tuyo."
  }
},

5: {
  icono: "🌟",
  titulo: "Razón #3",
  texto: [
    "Lo descifraste, mi vida. Y sí: te lo digo siempre, siempre, y es literal. Vivo y muero por ti.",
    "Amor de mi vida, esta es la tercera razón de por qué te amo tanto: te amo tanto por lo que eres, esa excelente mujer con ese corazón tan bueno y bondadoso que eres. Eres un sol, por eso eres mi solecito."
  ],
  juego: {
    tipo: "cifrado",
    frase: "vivo y muero por ti",
    texto: "Cada número es una letra. Usa la tabla y descubre el mensaje secreto.",
    pista: "Es lo que siempre te digo, y empieza con la letra V."
  }
},

6: {
  icono: "❤️",
  titulo: "Razón #4",
  texto: [
    "¡Qué buenos reflejos, mi vida!",
    "Amorcito, bienvenida a la razón #4 de por qué te amo tanto. Esta razón es por lo mucho que disfruto hablar contigo y lo mucho que conectamos. Amo pasar horas solamente hablando de cosas contigo; contigo cualquier tema se va extenso. No sabes cuánto disfruto compartir contigo, mi princesita."
  ],
  juego: { tipo: "corazones", meta: 12, tiempo: 25, texto: "Toca 12 corazones antes de que se acabe el tiempo", pista: "¡Tócalos rápido, que suben volando!" }
},

7: {
  icono: "💌",
  titulo: "Ábrela cuando…",
  texto: [
    "Hoy no hay reto. Te dejé cuatro sobres cerrados para que los abras justo cuando los necesites. Ábrelos en el orden que quieras, y vuelve a abrirlos las veces que quieras."
  ],
  sobres: [
    {
      cuando: "me extrañes",
      icono: "🫶",
      texto: [
        "Amorcito, cuando me extrañes acuérdate de que tu noviecito siempre te va a estar esperando para que llegues corriendo a sus brazos cuando te haga falta, y de que el sentimiento aquí siempre será igual, mi princesita hermosa, mi niña consentida, pechiche del novio."
      ]
    },
    {
      cuando: "tengas un mal día",
      icono: "🌧️",
      texto: [
        "¡Cachetesss! Cuando tengas un mal día lee esto, para que sepas y recuerdes con este mensaje la excelente mujer que eres.",
        "Te amo, mi mujerón. Tienes un corazón que no se ve dos veces en el mundo. Con tu apoyo todo se puede, y eres más fuerte de lo que crees."
      ]
    },
    {
      cuando: "no puedas dormir",
      icono: "🌙",
      texto: [
        "Amor de mi vidota, cuando no puedas dormir puedes leer esto. ¿Cómo estás? ¿Cómo te va, mi solecito? ¿Te hace falta un abracito de mi rey hermoso para dormir?",
        "Cómo te amo, mami. Quisiera brindarte mi calor, mis abrazos y mi compañía para que pases una noche tranquila y en paz, mi princesita hermosa."
      ]
    },
    {
      cuando: "estés enojada conmigo",
      icono: "🕊️",
      texto: [
        "Hola, amorcito, este es para cuando estés enojada conmigo. Amorcito, recuerda que yo también soy persona y cometo errores; recuerda que yo tampoco soy perfecto, pero tienes un hombre que siempre intenta ser mejor por ti.",
        "No te guardes nada y siempre dime todo. Este hombre por ti lo da todo y hace todo. No dudes del amor tan grande que te tengo, porque sin ti no soy nada. Ponte en mi lugar en cada situación también, mami.",
        "Te amo."
      ]
    }
  ]
},

8: {
  icono: "🤗",
  titulo: "Razón #5",
  texto: [
    "¡Abrazos! Sabía que lo ibas a armar, mi solecito.",
    "Soy feliz siempre que voy a tu casa a verte, abrazarte, besarte, pechicharte… simplemente soy feliz estando con mi mujer, y no sabes cómo me mata eso.",
    "Amorcito, la razón #5 de por qué te amo tanto es el lugar que tienes en mí. Todo eso que haces por mí, que sé que nunca habías hecho por alguien: gracias por hacerlo, gracias por atreverte y gracias por confiar, mi consentida. Siempre te pagaré eso."
  ],
  juego: { tipo: "letras", palabra: "ABRAZOS", texto: "Ordena las letras para descubrir qué te quiero dar hoy", pista: "Es lo que más quiero darte (y que me des) ahorita." }
},

9: {
  icono: "💌",
  titulo: "Una mini carta",
  texto: [
    "Buenos días, amor de mi vida. Esta mini carta es para expresarte un poquito de lo que me haces sentir, mi princesita: ese amor tan inmenso que está en mí gracias a ti. Tú, que me has enseñado a amar con esa intensidad con que tú me amas a mí. Eres y serás inolvidable para mí por eso y por muchísimas cosas más.",
    "Disfruto de tu compañía como sé que tú lo haces de la mía. Eres mi mejor amistad y mi persona de más confianza, eres mi vida y eres mi apoyo. Mami, no sabes lo feliz que soy de tenerte a mi lado, y espero que siga siendo así.",
    "Terminando 2026 y pronto empezaremos 2027 juntos. Estoy esperando con ansias ese primero de enero en el que se cumple un año de conocernos. Cómo me llena de nostalgia que el tiempo haya pasado tan rápido: antes ni me respondías, y ahora eres mi princesita consentida.",
    "Mami, te amo demasiado, en serio. Quiero que seas mi mujer en un futuro; tú y yo vamos a casarnos. No quiero que te vayas de mi vida."
  ],
  juego: {
    tipo: "sopa",
    texto: "Escondí tus apodos en las letras. Arrastra el dedo sobre cada uno, o toca la primera letra y luego la última.",
    filas: 12,
    columnas: 10,
    palabras: [
      { p: "PECHICHE", n: "La niña consentida del novio. O sea, tú. 😏" },
      { p: "CACHETONA", n: "Por esos cachetes que me encantan. 🥰" },
      { p: "SOLECITO", n: "Porque eres un sol y me alumbras el día. ☀️" },
      { p: "PRINCESITA", n: "Mi princesita hermosa, como siempre te digo. 👑" },
      { p: "CONSENTIDA", n: "Y la voy a consentir toda la vida. 💕" },
      { p: "MUJERON", n: "Toda una mujer, y más fuerte de lo que crees. 💪" },
      { p: "DORMILONA", n: "La que duerme y no hay quien la despierte, jajaja. 😴" },
      { p: "JUANCHA", n: "Así te dice tu cuñado, y a mí me da mucha risa. 😂" },
      { p: "MARYMARY", n: "Así te digo yo. ❤️" }
    ]
  }
},

10: {
  icono: "🎬",
  titulo: "Noche de cine",
  texto: [
    "Esta semana ya merece un descanso. Así que hoy te dejo algo para que lo uses cuando quieras."
  ],
  vale: {
    titulo: "Vale por una noche de películas",
    detalle: "Con cobija, palomitas y tú eliges la película. Sin quejas… bueno, con pocas quejas 😅."
  }
},

11: {
  icono: "🤔",
  titulo: "¿Cuánto me conoces?",
  texto: [
    "Pasaste el examen con honores. No era difícil, pero igual quería ver si sabías las respuestas importantes.",
    "Spoiler: en todas las preguntas la respuesta correcta eras tú."
  ],
  juego: {
    tipo: "quiz",
    texto: "Responde bien las tres preguntas para abrir la puerta",
    pista: "Piensa en quién es la persona que más quiero.",
    preguntas: [
      { q: "¿Quién es la persona más linda del universo?", opciones: ["El algoritmo de TikTok", "Tú", "Mi almohada", "El repartidor"], correcta: 1, mal: "Esa no… piensa en alguien con ojos bonitos 😏" },
      { q: "¿A quién quiero ver apenas despierto?", opciones: ["Al despertador", "Al café", "A ti", "Al grupo de WhatsApp"], correcta: 2, mal: "Casi, pero el café viene de segundo 😌" },
      { q: "¿Cuánto te quiero?", opciones: ["Poquito", "Normal", "Más que a la comida (y eso es mucho)", "No sé"], correcta: 2, mal: "Uy, esa me ofende. Intenta otra vez 🙈" }
    ]
  },
  personalizar: "Cambia las preguntas por cosas que solo ustedes dos saben (lugar donde se conocieron, comida favorita, etc.)"
},

12: {
  icono: "🌙",
  titulo: "Razón #6",
  foto: "foto-12.jpg",
  pie: "Mi lugar tranquilo",
  texto: [
    "Razón #6: contigo todo es más tranquilo. Eres mi lugar seguro, la persona con la que el ruido del mundo baja de volumen.",
    "Después de un día largo, saber que existes ya es un descanso."
  ]
},

13: {
  icono: "🧩",
  titulo: "Armando nuestra historia",
  importante: true,
  foto: "foto-13.jpg",
  pie: "Pedacito a pedacito",
  texto: [
    "Si llegaste hasta acá es porque eres perseverante, y eso también me encanta de ti.",
    "Esta foto es de mis favoritas. Quise que la armaras tú, pieza por pieza, porque así me gusta imaginar nuestra historia: pedacito a pedacito, con paciencia y con cariño, hasta formar algo muy bonito.",
    "Gracias por ser parte de mi mundo, {ella}. Cada día contigo cuenta."
  ],
  juego: { tipo: "slide", n: 3, foto: "foto-13.jpg", texto: "Desliza las piezas hasta armar la foto" },
  personalizar: "Pon una foto clara de ustedes como foto-13.jpg (con cara y bien iluminada para el rompecabezas)"
},

14: {
  icono: "🔮",
  titulo: "Lo que sueño contigo",
  foto: "foto-14.jpg",
  pie: "Hacia dónde vamos",
  texto: [
    "A veces me quedo pensando en el futuro, y siempre aparece usted en la película. Estas son algunas de las cosas que sueño:"
  ],
  lista: [
    "Viajar juntos y perdernos en lugares nuevos",
    "Cocinar algo, que nos quede horrible y reírnos igual",
    "Tener tardes de domingo sin afán",
    "Seguir creciendo uno al lado del otro"
  ],
  personalizar: "Cambia la lista por sueños concretos de ustedes (un viaje, un lugar, una meta)"
},

15: {
  icono: "🍽️",
  titulo: "Una cita para ti",
  texto: [
    "Ya vamos por la mitad del calendario y te quiero invitar a algo especial.",
    "Y como toda cita necesita su música, abajo te dejo una canción que me recuerda a ti."
  ],
  vale: {
    titulo: "Vale por una cena especial",
    detalle: "El lugar lo elijo yo, la sorpresa también. Tú solo pon la sonrisa y las ganas."
  },
  cancion: { titulo: "Escribe aquí el nombre de la canción", url: "" },
  personalizar: "Pon el nombre de una canción de ustedes y un link (YouTube/Spotify) en cancion.url. Si dejas url vacío, no se muestra"
},

16: {
  icono: "🎵",
  titulo: "Simón dice",
  texto: [
    "¡Qué buen oído y qué buena memoria! Ya sabía yo que eras de las que no se dejan ganar.",
    "Razón #7: cómo conviertes cualquier plan, hasta el más simple, en el mejor plan."
  ],
  juego: { tipo: "simon", largo: 5, texto: "Mira la secuencia de luces y repítela en el mismo orden", pista: "Concéntrate en el orden, no en la velocidad." }
},

17: {
  icono: "🫶",
  titulo: "Las cosas pequeñas",
  texto: [
    "Dicen que el amor está en los detalles. Estas son algunas de las cosas pequeñas que más me gustan de ti:"
  ],
  lista: [
    "Cómo dices mi nombre",
    "Que me cuentes tu día con todos los detalles",
    "Tus mensajes cuando menos los espero",
    "Esa forma tuya de hacerme reír aunque esté de mal humor",
    "Que me hagas sentir que no tengo que aparentar nada"
  ],
  personalizar: "Cambia o agrega detalles reales de ella (frases que dice, manías lindas, costumbres)"
},

18: {
  icono: "🗝️",
  titulo: "La llave del corazón",
  importante: true,
  texto: [
    "Ya casi llegamos a la parte más linda del mes, y esta puerta necesitaba una llave especial.",
    "Lo que acabas de adivinar es justo lo que siento por ti, y cada día crece un poquito más.",
    "Gracias por hacerme sentir así, {ella}."
  ],
  juego: {
    tipo: "code",
    pregunta: "Cuanto más doy, más tengo. No me puedes ver, pero sí sentir. Me puedes regalar, pero nunca perder. ¿Qué soy?",
    respuestas: ["amor", "el amor", "cariño", "te amo", "te quiero"],
    pista: "Empieza con A y es lo que siento por ti.",
    texto: "Resuelve el acertijo para abrir la puerta"
  },
  personalizar: "Puedes cambiar el acertijo por una fecha o dato de ustedes (ej: respuestas: [\"1402\", \"14/02\"])"
},

19: {
  icono: "📷",
  titulo: "Mi favorita",
  foto: "foto-19.jpg",
  pie: "Mi foto favorita de ti",
  texto: [
    "Tengo muchas fotos tuyas, pero esta es la que más me gusta. Sales tal cual eres: hermosa sin esfuerzo.",
    "Solo quería que lo supieras."
  ],
  personalizar: "Pon la foto favorita de ella como foto-19.jpg"
},

20: {
  icono: "💆",
  titulo: "Un descanso para ti",
  texto: [
    "Se nota que estas semanas han sido de mucho movimiento. Mereces parar, respirar y consentirte un rato."
  ],
  vale: {
    titulo: "Vale por un masaje de 20 minutos",
    detalle: "Sin relojes ni excusas. Tú solo relájate y yo me encargo de lo demás."
  }
},

21: {
  icono: "🎅",
  titulo: "Memoria navideña",
  texto: [
    "La Navidad ya está a la vuelta de la esquina y me da una alegría enorme pasarla contigo en mi corazón.",
    "Razón #8: tu forma de hacerme sentir que soy suficiente. Contigo no tengo que fingir nada."
  ],
  juego: { tipo: "memory", parejas: ["🎄", "🎅", "🤶", "⛄", "🎁", "🔔", "🦌", "🍪"], texto: "Esta vez con más Navidad. ¡Encuentra las parejas!" }
},

22: {
  icono: "🌠",
  titulo: "Mi deseo de Navidad",
  foto: "foto-22.jpg",
  pie: "Mi mejor deseo",
  texto: [
    "Si pudiera pedirle algo a la Navidad, no pediría cosas. Pediría tiempo contigo, risas, abrazos y muchas más aventuras juntos.",
    "Ya tengo lo más importante: a ti. Lo demás es un extra."
  ]
},

23: {
  icono: "🔤",
  titulo: "Ordena las letras (otra vez)",
  texto: [
    "Una palabra corta que dice mucho. Es lo que quiero hacer siempre: planes, risas, silencios… todo.",
    "Mañana es Nochebuena y quiero llegar a ella con el corazón lleno de ti."
  ],
  juego: { tipo: "letras", palabra: "CONTIGO", texto: "Ordena las letras para descubrir la palabra", pista: "Es con quién quiero estar siempre." }
},

24: {
  icono: "🕯️",
  titulo: "Nochebuena",
  importante: true,
  foto: "foto-24.jpg",
  pie: "Nuestra Nochebuena",
  texto: [
    "Hoy es Nochebuena, y quiero que sepas que lo mejor que me pasó este año fuiste tú.",
    "Armaste esta foto pieza por pieza, y así es como me gusta pensar nuestro tiempo: cada momento es una pieza que encaja.",
    "Ojalá esta noche estés rodeada de gente que te quiere, que te cuide y te haga reír. Y aunque estemos en lugares distintos, sabes que estoy contigo.",
    "Feliz Nochebuena, {ella}. Te quiero muchísimo."
  ],
  juego: { tipo: "slide", n: 3, foto: "foto-24.jpg", texto: "Arma la foto de Nochebuena" },
  efecto: "confeti",
  personalizar: "Pon una foto especial de ustedes como foto-24.jpg"
},

25: {
  icono: "🎁",
  titulo: "¡Feliz Navidad!",
  importante: true,
  foto: "foto-25.jpg",
  pie: "Feliz Navidad ❤️",
  texto: [
    "Hoy es el día grande y quiero que lo sientas. Que sientas lo mucho que te quiero, lo agradecido que estoy por ti y lo feliz que me haces.",
    "No hay regalo que se compare con tenerte en mi vida, pero igual quiero que tengas algo mío en este día tan especial.",
    "Feliz Navidad, {ella}. Gracias por llenar este año de cosas bonitas."
  ],
  juego: {
    tipo: "code",
    pregunta: "Completa la frase para abrir tu regalo de Navidad: «Feliz Navidad, mi ____»",
    respuestas: ["amor", "vida", "cielo", "reina", "princesa", "bebe", "corazon", "mi amor", "mi vida"],
    pista: "Así te digo muchas veces. Empieza con A.",
    texto: "Una frase para abrir tu regalo"
  },
  vale: {
    titulo: "Vale por un regalo sorpresa de Navidad",
    detalle: "Te lo entrego en persona o ya viene en camino. Escribe aquí de qué se trata si quieres que lo sepa de una vez."
  },
  efecto: "confeti",
  personalizar: "Cambia el vale por tu regalo real (o por una promesa concreta). Pon foto-25.jpg"
},

26: {
  icono: "💘",
  titulo: "Corazones, versión difícil",
  texto: [
    "Pasaste la versión fácil. Ahora una más difícil, porque sé que puedes.",
    "Y recuerda: la cantidad de corazones que tengo para ti es infinita."
  ],
  juego: { tipo: "corazones", meta: 18, tiempo: 25, texto: "Esta vez, 18 corazones", pista: "Concéntrate y toca con ambos dedos si hace falta." }
},

27: {
  icono: "🎯",
  titulo: "Nivel experto",
  texto: [
    "Bueno, eso último ya fue de nivel experto. Pero es que mereces lo mejor.",
    "Te quiero mucho, y cada día más."
  ],
  juego: {
    tipo: "quiz",
    texto: "Tres preguntas más para cerrar el año",
    pista: "Las respuestas están en lo que siento por ti.",
    preguntas: [
      { q: "Mi plan perfecto contigo sería…", opciones: ["Hacer fila en el banco", "Pizza, película y cobija", "Limpiar la casa", "Estudiar toda la noche"], correcta: 1, mal: "Ni de fundas, ese no es el plan 😂" },
      { q: "¿Qué es lo que más me gusta de ti?", opciones: ["Tu sonrisa", "Tu forma de ser", "Tus abrazos", "Todo lo anterior y más"], correcta: 3, mal: "Está bien, pero hay una opción más completa 😉" },
      { q: "¿Quién tiene más suerte en esta relación?", opciones: ["Tú", "Yo", "El Wi-Fi", "Los dos, pero yo más"], correcta: 1, mal: "No, yo soy el afortunado, y lo sabes 😌" }
    ]
  },
  personalizar: "Cambia las preguntas por cosas reales de ustedes"
},

28: {
  icono: "🎞️",
  titulo: "Un recuerdo en movimiento",
  foto: "foto-28.jpg",
  video: "video-28.mp4",
  pie: "Nosotros, en movimiento",
  texto: [
    "Hay momentos que las fotos no alcanzan a capturar. Por eso quise guardar este.",
    "Cada vez que lo veo me acuerdo de lo afortunado que soy."
  ],
  personalizar: "Pon video-28.mp4 en la carpeta fotos/ (opcional; si no existe, no se muestra) y/o foto-28.jpg"
},

29: {
  icono: "📖",
  titulo: "Este año contigo",
  foto: "foto-29.jpg",
  pie: "Un año lleno de cosas bonitas",
  texto: [
    "El año ya se está acabando y quiero mirar atrás un momento. Tuvimos días buenos, días difíciles y días en los que solo había que abrazarse y seguir.",
    "Lo que me llevo de todo esto es que contigo, hasta lo difícil es más fácil de llevar.",
    "Gracias por cada risa, cada conversación y cada momento. Ojalá el próximo año sea todavía mejor para los dos."
  ],
  personalizar: "Agrega un recuerdo concreto del año (algo que vivieron o superaron juntos)"
},

30: {
  icono: "🌌",
  titulo: "Ya casi llegamos",
  texto: [
    "Mañana se abre la última puerta del calendario. No quiero pensar mucho en eso porque me da nostalgia, pero también me emociona.",
    "Hoy te dejo algo para que lo uses cuando quieras."
  ],
  vale: {
    titulo: "Vale por un día completo juntos",
    detalle: "Sin planes, sin afán, sin pantallas de por medio. Solo tú y yo."
  },
  juego: { tipo: "rasca", oculto: "🌟 Mañana: la última sorpresa", texto: "Rasca la tarjeta y descubre qué viene mañana" }
},

31: {
  icono: "🎆",
  titulo: "La última puerta",
  importante: true,
  foto: "foto-31.jpg",
  pie: "Hasta el último día del año, contigo",
  efecto: "fuegos",
  texto: [
    "Llegamos al final del calendario, {ella}. Treinta y un días de mensajes, juegos, recuerdos y sorpresas, todos hechos para decirte lo mucho que significas para mí.",
    "Este año me enseñó que lo más bonito no está en lo grande, sino en lo cotidiano: un mensaje, una llamada, una risa compartida. Y tú llenas todo eso de color.",
    "Gracias por cada día, por cada abrazo y por quedarte a mi lado. Gracias por ser mi mejor decisión.",
    "Para el año que viene te prometo seguir cuidándote, escucharte, apoyarte en lo que quieras lograr y hacerte reír todo lo que pueda. Y ojalá que también sigamos creando recuerdos bonitos juntos.",
    "Feliz Año Nuevo, mi vida. Te quiero muchísimo."
  ],
  juego: {
    tipo: "code",
    pregunta: "Para abrir la última puerta, escribe lo que más me gusta decirte.",
    respuestas: ["te quiero", "te amo", "te adoro", "te quiero mucho", "te amo mucho"],
    pista: "Son dos palabras y las digo muchas veces.",
    texto: "Una última clave para cerrar el calendario"
  },
  personalizar: "Esta es la carta final: cámbiala a tu estilo, agrega recuerdos reales y una promesa tuya. Pon foto-31.jpg"
}

};
