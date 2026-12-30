/* ============================================================
   LISTA DE INVITACIONES — Invitaciones Digitales
   Aquí agregas, cambias o quitas invitaciones. No toques app.js.
   ============================================================

   Cada invitación es un bloque { ... } separado por coma.
   Para agregar una: copia un bloque completo, pégalo al final
   (antes del "];") y cambia sus datos.

   CAMPOS
   id          Nombre corto único, sin espacios ni tildes.
   titulo      { es: "...", en: "..." }
   descripcion { es: `...`, en: `...` }  (entre acentos graves ` `,
               así se respetan los saltos de línea y los emojis)
   categorias  Una o más de: "infantil", "adultos", "babyshower",
               "bautizos", "bodas", "aniversarios", "otras"
   tematica    Tema o personaje. { es: "...", en: "..." }
   edad        Número (5) o texto ("50+"). Pon "" si no corresponde.
   palabras    Palabras clave para el buscador, en español y/o inglés.
   miniatura   Nombre de la imagen subida junto a estos archivos
               (ej: "mini-cars.jpg") o un enlace https://...
               Si es un video de YouTube y lo dejas "", se usa la
               miniatura de YouTube automáticamente.
   video       Enlace de YouTube (recomendado), Vimeo o un .mp4.
               NO uses enlaces de Google Drive. Déjalo "" si aún
               no tienes el video.
   formato     "vertical" (9:16), "horizontal" (16:9) o "cuadrado".
*/
const INVITACIONES = [
  {
       {
    id: "mario-bros",
    titulo: {
      es: "Video Invitación Digital 3D - Super Mario Bros",
      en: "3D Digital Video Invitation - Super Mario Bros"
    },
    descripcion: {
      es: `¡Inicia la mejor aventura de cumpleaños al estilo Super Mario Bros! 🍄🎮 Sorprende a todos tus invitados con una invitación animada y llena de acción, lista para enviar por WhatsApp.
🎬 ¿QUÉ INCLUYE TU VIDEO INVITACIÓN?
✅ Animación en alta calidad (Full HD) con los personajes favoritos.
✅ Personalización completa: nombre, edad, fecha, hora y dirección.
✅ Música y efectos de sonido originales del videojuego.
✅ Entrega rápida el mismo día en formato listo para compartir.
📲 ¿CÓMO HACER TU PEDIDO?
1️⃣ Toca el botón verde "Pedir una invitación así por WhatsApp".
2️⃣ Envíanos el nombre, edad y los datos de tu fiesta.
3️⃣ Reserva con el 50% (vía Yape, Plin o Pago SIP) y recibe tu video hoy mismo.
⚡ ¡Escríbenos ahora y separa tu invitación!`,
      en: `Start the best birthday adventure Super Mario Bros style! 🍄🎮 Surprise all your guests with an animated, action-packed invitation, ready to send by WhatsApp.
🎬 WHAT'S INCLUDED IN YOUR VIDEO INVITATION?
✅ High-quality animation (Full HD) with the favorite characters.
✅ Full personalization: name, age, date, time and address.
✅ Original music and sound effects from the video game.
✅ Fast same-day delivery in a ready-to-share format.
📲 HOW TO PLACE YOUR ORDER?
1️⃣ Tap the green button "Ask for an invitation like this on WhatsApp".
2️⃣ Send us the name, age and your party details.
3️⃣ Reserve with 50% (via Yape, Plin or Pago SIP) and get your video today.
⚡ Write to us now and reserve your invitation!`
    },
    categorias: ["infantil"],
    tematica: { es: "Super Mario Bros, videojuegos", en: "Super Mario Bros, video games" },
    edad: "",
    palabras: ["mario", "mario bros", "super mario", "videojuegos", "video games", "gamer", "nintendo", "3d", "niño", "boy"],
    miniatura: "",
    video: "https://youtube.com/shorts/FAgIXVg4Au4?si=SqPioCE3_sjRGDea",
    formato: "vertical"
  },
    id: "sonic-mario",
    titulo: {
      es: "Invitación Digital 3D Sonic y Mario Bros - Video Animado ⚡🍄",
      en: "3D Digital Invitation Sonic and Mario Bros - Animated Video ⚡🍄"
    },
    descripcion: {
      es: `⚡ ¡ENTREGA AL MOMENTO! ⚡
¡La dupla más épica de los videojuegos llega al cumple de tu peque! 🔵⚡🍄🔴 Sorprende a todos tus invitados con esta increíble video-invitación digital en 3D de Sonic y Mario Bros, lista el mismo día.
✨ ¿Qué incluye tu video-invitación?
✅ Personalización completa: Nombre del cumpleañero(a), edad, fecha, hora y dirección del evento.
✅ Animación en alta calidad (Full HD) con música original y efectos de sonido súper dinámicos de ambos personajes.
✅ Formato ideal para enviar por WhatsApp de manera ilimitada a todos tus invitados.
⏱️ Tiempo de entrega: ¡Al momento! (Una vez enviados los datos y confirmado el adelanto).
💳 Formas de pago: Yape o Plin (50% de adelanto para iniciar y 50% al entregar el video final).
📲 ¿Listo para pedirla? Toca el botón verde "Pedir una invitación así por WhatsApp" y envíanos el nombre y la edad de tu peque para entregártela hoy mismo. 🎂🎉`,
      en: `⚡ INSTANT DELIVERY! ⚡
The most epic duo in video games comes to your little one's birthday! 🔵⚡🍄🔴 Surprise all your guests with this amazing 3D digital video invitation of Sonic and Mario Bros, ready the same day.
✨ What's included in your video invitation?
✅ Full personalization: birthday boy's/girl's name, age, date, time and address of the event.
✅ High-quality animation (Full HD) with original music and super dynamic sound effects from both characters.
✅ Ideal format to send by WhatsApp, unlimited, to all your guests.
⏱️ Delivery time: Instant! (Once the details are sent and the deposit is confirmed).
💳 Payment methods: Yape or Plin (50% deposit to start and 50% upon delivery of the final video).
📲 Ready to order? Tap the green button "Ask for an invitation like this on WhatsApp" and send us your little one's name and age so we can deliver it today. 🎂🎉`
    },
    categorias: ["infantil"],
    tematica: { es: "Sonic y Mario Bros, videojuegos", en: "Sonic and Mario Bros, video games" },
    edad: "",
    palabras: ["sonic", "mario", "mario bros", "videojuegos", "video games", "gamer", "nintendo", "sega", "3d", "niño", "boy"],
    miniatura: "",
    video: "https://youtube.com/shorts/N13eSSdfCqI?feature=share",
    formato: "vertical"
  },
  {
    id: "michael-jackson",
    titulo: {
      es: "Video Invitación Michael Jackson 🕺✨ (Personalizada)",
      en: "Michael Jackson Video Invitation 🕺✨ (Custom)"
    },
    descripcion: {
      es: `Sorprende a tus invitados con una invitación única al ritmo del Rey del Pop! 🎶✨ Ideal para enviar fácil por WhatsApp, Instagram y Facebook.
🎬 ¿QUÉ INCLUYE TU VIDEO INVITACIÓN?
✅ Diseño animado en alta calidad (Full HD).
✅ Foto del cumpleañero(a) integrada en el diseño.
✅ Personalización con nombre, edad, fecha, hora y dirección.
✅ Música original de Michael Jackson sincronizada.
✅ Entrega rápida el mismo día en formato listo para compartir.
📲 ¿CÓMO HACER TU PEDIDO?
1️⃣ Toca el botón verde "Pedir una invitación así por WhatsApp".
2️⃣ Envíanos la foto y los datos de tu fiesta.
3️⃣ Reserva con el 50% (Yape o Plin) y recibe tu video hoy mismo.
⚡ ¡Escríbenos ahora y separa tu diseño!`,
      en: `Surprise your guests with a one-of-a-kind invitation set to the rhythm of the King of Pop! 🎶✨ Easy to send by WhatsApp, Instagram and Facebook.
🎬 WHAT'S INCLUDED IN YOUR VIDEO INVITATION?
✅ High-quality animated design (Full HD).
✅ Birthday boy's/girl's photo integrated into the design.
✅ Personalized with name, age, date, time and address.
✅ Original Michael Jackson music, synchronized.
✅ Fast same-day delivery in a ready-to-share format.
📲 HOW TO PLACE YOUR ORDER?
1️⃣ Tap the green button "Ask for an invitation like this on WhatsApp".
2️⃣ Send us the photo and your party details.
3️⃣ Reserve with 50% (Yape or Plin) and get your video today.
⚡ Write to us now and reserve your design!`
    },
    categorias: ["infantil", "adultos"],
    tematica: { es: "Michael Jackson, Rey del Pop", en: "Michael Jackson, King of Pop" },
    edad: "",
    palabras: ["michael jackson", "mj", "rey del pop", "king of pop", "música", "music", "baile", "dance", "pop"],
    miniatura: "",
    video: "https://youtube.com/shorts/6sau5xSIjcM?si=9aegolKydszyNagv",
    formato: "vertical"
  },
  {
    id: "marvel-vengadores",
    titulo: {
      es: "Video Invitación Digital 3D - Marvel Vengadores (Iron Man y Hulk)",
      en: "3D Digital Video Invitation - Marvel Avengers (Iron Man and Hulk)"
    },
    descripcion: {
      es: `¡Reúne a todos los superhéroes para una misión épica con esta increíble video invitación digital en 3D de Marvel: Iron Man, Hulk y Los Vengadores! 🛡️⚡ Ideal para los pequeños fans de la acción y las aventuras heroicas.
¿Qué incluye?
✅ Animación en 3D personalizada con Iron Man, Hulk y Los Vengadores.
✅ Nombre y edad del cumpleañero.
✅ Fecha, hora y dirección exacta del evento.
✅ Música épica de superhéroes y efectos especiales de acción.
✅ Video en alta calidad listo para enviar fácil por WhatsApp.
✅ Entrega rápida.
📲 ¡Escríbenos aquí para ver la muestra en video y pedir la tuya hoy mismo!`,
      en: `Gather all the superheroes for an epic mission with this amazing 3D digital video invitation of Marvel: Iron Man, Hulk and The Avengers! 🛡️⚡ Ideal for little fans of action and heroic adventures.
What's included?
✅ Custom 3D animation with Iron Man, Hulk and The Avengers.
✅ Birthday boy's name and age.
✅ Exact date, time and address of the event.
✅ Epic superhero music and action special effects.
✅ High-quality video, ready to send easily by WhatsApp.
✅ Fast delivery.
📲 Write to us here to see the video sample and order yours today!`
    },
    categorias: ["infantil"],
    tematica: { es: "Marvel, Vengadores", en: "Marvel, Avengers" },
    edad: "",
    palabras: ["marvel", "vengadores", "avengers", "iron man", "hulk", "superheroes", "superhéroes", "3d", "niño", "boy"],
    miniatura: "mini-marvel.jpg",
    video: "https://youtube.com/shorts/k15qnl9qN64?si=lI70NcuAMTcOVo2Y",
    formato: "vertical"
  },
  {
    id: "rayo-mcqueen-cars",
    titulo: {
      es: "Video Invitación Digital 3D - Rayo McQueen (Cars)",
      en: "3D Digital Video Invitation - Lightning McQueen (Cars)"
    },
    descripcion: {
      es: `¡Enciende los motores y prepárate para una fiesta a toda velocidad con esta increíble video invitación digital en 3D del Rayo McQueen! 🏎️🏁 Perfecta para los pequeños fans de Cars y las carreras.
¿Qué incluye?
✅ Animación en 3D personalizada con el Rayo McQueen y efectos de pista.
✅ Nombre y edad del cumpleañero.
✅ Fecha, hora y dirección exacta de la fiesta.
✅ Música divertida y sonidos de motores de carrera.
✅ Video en alta calidad listo para enviar fácil por WhatsApp.
✅ Entrega rápida.
📲 ¡Escríbenos aquí para ver la muestra en video y pedir la tuya hoy mismo!`,
      en: `Start your engines and get ready for a full-speed party with this amazing 3D digital video invitation of Lightning McQueen! 🏎️🏁 Perfect for little fans of Cars and racing.
What's included?
✅ Custom 3D animation with Lightning McQueen and track effects.
✅ Birthday boy's name and age.
✅ Exact date, time and address of the party.
✅ Fun music and race engine sounds.
✅ High-quality video, ready to send easily by WhatsApp.
✅ Fast delivery.
📲 Write to us here to see the video sample and order yours today!`
    },
    categorias: ["infantil"],
    tematica: { es: "Cars, Rayo McQueen", en: "Cars, Lightning McQueen" },
    edad: "",
    palabras: ["cars", "rayo mcqueen", "lightning mcqueen", "carros", "autos", "carreras", "racing", "3d", "niño", "boy"],
    miniatura: "mini-cars.jpg",
    video: "https://youtube.com/shorts/N2ZB01P7MDI?si=aJZcGvcxEmW5AhH-",
    formato: "vertical"
  },
  {
    id: "dragon-ball-goku",
    titulo: {
      es: "Invitación Dragón Ball Gokú",
      en: "Dragon Ball Goku Invitation"
    },
    descripcion: {
      es: `¡Eleva tu ki al máximo y celebra una fiesta épica con esta increíble video invitación digital en 3D de Goku Saiyajin! 🔥🐉 Perfecta para los verdaderos fans de Dragon Ball.
¿Qué incluye?
✅ Animación en 3D con efectos de poder y Goku Saiyajin.
✅ Nombre y edad del cumpleañero(a).
✅ Fecha, hora y dirección exacta de la fiesta.
✅ Música épica y efectos de sonido originales.
✅ Video en alta calidad listo para enviar fácil por WhatsApp.
✅ Entrega rápida.
📲 ¡Escríbenos aquí para ver la muestra en video y pedir la tuya hoy mismo!`,
      en: `Raise your ki to the max and celebrate an epic party with this amazing 3D digital video invitation of Saiyan Goku! 🔥🐉 Perfect for true Dragon Ball fans.
What's included?
✅ 3D animation with power effects and Saiyan Goku.
✅ Birthday boy's/girl's name and age.
✅ Exact date, time and address of the party.
✅ Epic music and original sound effects.
✅ High-quality video, ready to send easily by WhatsApp.
✅ Fast delivery.
📲 Write to us here to see the video sample and order yours today!`
    },
    categorias: ["infantil"],
    tematica: { es: "Dragon Ball, Goku", en: "Dragon Ball, Goku" },
    edad: "",
    palabras: ["dragon ball", "dragón ball", "goku", "gokú", "saiyajin", "saiyan", "anime", "3d"],
    miniatura: "mini-dragonball.jpg",
    video: "https://youtube.com/shorts/-jPomhFE6-0?feature=share",
    formato: "vertical"
  },
  {
    id: "guerreras-kpop",
    titulo: {
      es: "Invitación Guerreras K-POP",
      en: "K-POP Warriors Invitation"
    },
    descripcion: {
      es: `¡Brilla en el escenario y celebra un cumpleaños lleno de acción, ritmo y estilo con esta increíble video invitación digital en 3D de las Guerreras K-Pop! 🎤⚡ Ideal para las verdaderas fans de la música y la aventura.
¿Qué incluye?
✅ Animación en 3D personalizada con las Guerreras K-Pop.
✅ Nombre y edad de la cumpleañera.
✅ Fecha, hora y dirección exacta del evento.
✅ Música de fondo llena de energía y efectos especiales.
✅ Video en alta calidad listo para compartir fácil por WhatsApp.
✅ Entrega rápida.
📲 ¡Escríbenos aquí para ver la muestra en video y pedir la tuya hoy mismo!`,
      en: `Shine on stage and celebrate a birthday full of action, rhythm and style with this amazing 3D digital video invitation of the K-Pop Warriors! 🎤⚡ Ideal for true fans of music and adventure.
What's included?
✅ Custom 3D animation with the K-Pop Warriors.
✅ Birthday girl's name and age.
✅ Exact date, time and address of the event.
✅ Energetic background music and special effects.
✅ High-quality video, ready to share easily by WhatsApp.
✅ Fast delivery.
📲 Write to us here to see the video sample and order yours today!`
    },
    categorias: ["infantil"],
    tematica: { es: "Guerreras K-Pop", en: "K-Pop Warriors" },
    edad: "",
    palabras: ["kpop", "k-pop", "guerreras", "warriors", "música", "music", "cantantes", "niña", "girl", "3d"],
    miniatura: "mini-kpop.jpg",
    video: "https://youtube.com/shorts/Nbui5ndU1D0?si=qY6cOZMgGphS3APi",
    formato: "vertical"
  },
  {
    id: "saja-boys",
    titulo: {
      es: "Video Invitación Digital 3D - Saja Boys",
      en: "3D Digital Video Invitation - Saja Boys"
    },
    descripcion: {
      es: `¡Sorprende a todos los fans del K-Pop con esta increíble video invitación digital en 3D temática Saja Boys! 🎤✨ Ideal para cumpleaños llenos de música, ritmo y estilo.
¿Qué incluye?
✅ Animación en 3D personalizada con los personajes de Saja Boys.
✅ Nombre y edad del cumpleañero(a).
✅ Fecha, hora y dirección exacta del evento.
✅ Música de fondo temática de alta calidad.
✅ Formato de video listo para enviar fácil por WhatsApp.
✅ Entrega rápida.
📲 ¡Escríbenos aquí para ver la muestra en video y hacer tu pedido hoy mismo!`,
      en: `Surprise all the K-Pop fans with this amazing 3D digital video invitation with a Saja Boys theme! 🎤✨ Ideal for birthdays full of music, rhythm and style.
What's included?
✅ Custom 3D animation with the Saja Boys characters.
✅ Birthday boy's/girl's name and age.
✅ Exact date, time and address of the event.
✅ High-quality themed background music.
✅ Video format ready to send easily by WhatsApp.
✅ Fast delivery.
📲 Write to us here to see the video sample and place your order today!`
    },
    categorias: ["infantil"],
    tematica: { es: "Saja Boys, K-Pop", en: "Saja Boys, K-Pop" },
    edad: "",
    palabras: ["saja boys", "sajaboys", "kpop", "k-pop", "música", "music", "3d"],
    miniatura: "mini-sajaboys.jpg",
    video: "https://youtube.com/shorts/ZOdb8_CJq5c?si=HjEEpqMCEKLaVCp9",
    formato: "vertical"
  },
  {
    id: "spidey-amigos",
    titulo: {
      es: "Video Invitación Digital 3D - Spidey y sus Amigos",
      en: "3D Digital Video Invitation - Spidey and His Amazing Friends"
    },
    descripcion: {
      es: `¡Lanza telarañas de diversión y celebra una fiesta llena de aventuras con esta increíble video invitación digital en 3D de Spidey y sus sorprendentes amigos! 🕷️🕸️ Ideal para los más pequeños fans del equipo arácnido.
¿Qué incluye?
✅ Animación en 3D personalizada con Spidey, Spin y Ghost-Spider.
✅ Nombre y edad del cumpleañero(a).
✅ Fecha, hora y dirección exacta del evento.
✅ Música alegre y efectos de sonido divertidos de la serie.
✅ Video en alta calidad listo para enviar fácil por WhatsApp.
✅ Entrega rápida.
📲 ¡Escríbenos aquí para ver la muestra en video y pedir la tuya hoy mismo!`,
      en: `Shoot webs of fun and celebrate an adventure-filled party with this amazing 3D digital video invitation of Spidey and his amazing friends! 🕷️🕸️ Ideal for the youngest fans of the spider team.
What's included?
✅ Custom 3D animation with Spidey, Spin and Ghost-Spider.
✅ Birthday boy's/girl's name and age.
✅ Exact date, time and address of the event.
✅ Cheerful music and fun sound effects from the series.
✅ High-quality video, ready to send easily by WhatsApp.
✅ Fast delivery.
📲 Write to us here to see the video sample and order yours today!`
    },
    categorias: ["infantil"],
    tematica: { es: "Spidey y sus amigos", en: "Spidey and his friends" },
    edad: "",
    palabras: ["spidey", "spiderman", "spider-man", "araña", "spin", "ghost-spider", "telaraña", "3d"],
    miniatura: "mini-spidey.jpg",
    video: "https://youtube.com/shorts/-RYkuabwGCQ?si=CikOOHAZbngGgD_R",
    formato: "vertical"
  },
  {
    id: "diseno-personalizado",
    titulo: {
      es: "✨ Diseño Personalizado Nuevo (Temática a pedido)",
      en: "✨ New Custom Design (Theme on request)"
    },
    descripcion: {
      es: `¿No encuentras tu temática en el catálogo? Creamos tu video invitación 3D desde cero con los personajes y canción que elijas.`,
      en: `Can't find your theme in the catalog? We create your 3D video invitation from scratch with the characters and song you choose.`
    },
    categorias: ["otras"],
    tematica: { es: "A pedido, 100% personalizado", en: "On request, 100% custom" },
    edad: "",
    palabras: ["personalizado", "a pedido", "custom", "temática", "tema", "theme", "3d", "diseño", "design", "cualquier"],
    miniatura: "mini-personalizado.jpg",
    video: "",
    formato: "vertical"
  }
];
