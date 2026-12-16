
/* ============================================================
   LISTA DE INVITACIONES — Invitaciones Digitales Perú
   Aquí agregas, cambias o quitas invitaciones. No toques app.js.
   ============================================================

   Cada invitación es un bloque { ... } separado por coma.
   Para agregar una: copia un bloque completo, pégalo al final
   (antes del "];") y cambia sus datos.

   CAMPOS
   id          Nombre corto único, sin espacios ni tildes. Ej: "unicornio-5"
   titulo      { es: "...", en: "..." }
   descripcion { es: "...", en: "..." }
   categorias  Una o más de: "infantil", "adultos", "babyshower",
               "bautizos", "bodas", "aniversarios", "otras"
   tematica    Tema o personaje. Texto simple ("Unicornios") o
               { es: "Unicornios", en: "Unicorns" }
   edad        Número (5) o texto ("50+"). Pon "" si no corresponde.
   palabras    Lista de palabras clave para el buscador, en español
               y/o inglés. Ej: ["unicornio", "arcoíris", "unicorn"]
   miniatura   Nombre de la imagen subida junto a estos archivos
               (ej: "mini-unicornio.jpg") o un enlace https://...
               Si es un video de YouTube y lo dejas "", se usa la
               miniatura de YouTube automáticamente.
   video       Enlace de YouTube (recomendado), Vimeo o un .mp4.
               NO uses enlaces de Google Drive: no se reproducen bien.
   formato     "vertical" (9:16, lo más común en Canva),
               "horizontal" (16:9) o "cuadrado" (1:1).

   Los bloques con  ejemplo: true  son ficticios y muestran la
   etiqueta "Ejemplo". Bórralos cuando agregues los tuyos.
*/
const INVITACIONES = [
  {
    id: "ejemplo-unicornio",
    ejemplo: true,
    titulo: { es: "Unicornios mágicos", en: "Magical unicorns" },
    descripcion: {
      es: "Invitación de ejemplo para un cumpleaños infantil. Aquí se mostrará tu video.",
      en: "Sample invitation for a kids' birthday. Your video will appear here."
    },
    categorias: ["infantil"],
    tematica: { es: "Unicornios", en: "Unicorns" },
    edad: 5,
    palabras: ["unicornio", "arcoíris", "princesa", "rosado", "unicorn", "rainbow", "girl", "niña"],
    miniatura: "",
    video: "",
    formato: "vertical"
  },
  {
    id: "ejemplo-superheroe",
    ejemplo: true,
    titulo: { es: "Superhéroe valiente", en: "Brave superhero" },
    descripcion: {
      es: "Invitación de ejemplo con temática de superhéroes. Aquí se mostrará tu video.",
      en: "Sample invitation with a superhero theme. Your video will appear here."
    },
    categorias: ["infantil"],
    tematica: { es: "Superhéroes", en: "Superheroes" },
    edad: 7,
    palabras: ["héroe", "capa", "acción", "niño", "hero", "cape", "action", "boy"],
    miniatura: "",
    video: "",
    formato: "vertical"
  },
  {
    id: "ejemplo-treinta",
    ejemplo: true,
    titulo: { es: "Fiesta de 30 años", en: "30th birthday party" },
    descripcion: {
      es: "Invitación de ejemplo para un cumpleaños de adulto. Aquí se mostrará tu video.",
      en: "Sample invitation for an adult birthday. Your video will appear here."
    },
    categorias: ["adultos"],
    tematica: { es: "Dorado y negro", en: "Gold and black" },
    edad: 30,
    palabras: ["elegante", "fiesta", "dorado", "adulto", "elegant", "party", "gold"],
    miniatura: "",
    video: "",
    formato: "vertical"
  },
  {
    id: "ejemplo-babyshower",
    ejemplo: true,
    titulo: { es: "Osito en las nubes", en: "Little bear on the clouds" },
    descripcion: {
      es: "Invitación de ejemplo para un baby shower. Aquí se mostrará tu video.",
      en: "Sample invitation for a baby shower. Your video will appear here."
    },
    categorias: ["babyshower"],
    tematica: { es: "Osito", en: "Teddy bear" },
    edad: "",
    palabras: ["bebé", "oso", "nubes", "celeste", "baby", "bear", "clouds", "boy"],
    miniatura: "",
    video: "",
    formato: "vertical"
  },
  {
    id: "ejemplo-bautizo",
    ejemplo: true,
    titulo: { es: "Ángeles y nubes", en: "Angels and clouds" },
    descripcion: {
      es: "Invitación de ejemplo para un bautizo. Aquí se mostrará tu video.",
      en: "Sample invitation for a baptism. Your video will appear here."
    },
    categorias: ["bautizos"],
    tematica: { es: "Ángeles", en: "Angels" },
    edad: "",
    palabras: ["bautismo", "ángel", "cielo", "blanco", "baptism", "christening", "angel", "heaven"],
    miniatura: "",
    video: "",
    formato: "vertical"
  },
  {
    id: "ejemplo-boda-plata",
    ejemplo: true,
    titulo: { es: "Bodas de plata", en: "Silver wedding anniversary" },
    descripcion: {
      es: "Invitación de ejemplo que pertenece a dos categorías: bodas y aniversarios.",
      en: "Sample invitation that belongs to two categories: weddings and anniversaries."
    },
    categorias: ["bodas", "aniversarios"],
    tematica: { es: "Plateado elegante", en: "Elegant silver" },
    edad: "25",
    palabras: ["boda", "plata", "25 años", "matrimonio", "wedding", "silver", "marriage", "anniversary"],
    miniatura: "",
    video: "",
    formato: "vertical"
  },
  {
    id: "ejemplo-graduacion",
    ejemplo: true,
    titulo: { es: "Fiesta de graduación", en: "Graduation party" },
    descripcion: {
      es: "Invitación de ejemplo para otra celebración. Aquí se mostrará tu video.",
      en: "Sample invitation for another celebration. Your video will appear here."
    },
    categorias: ["otras"],
    tematica: { es: "Graduación", en: "Graduation" },
    edad: "",
    palabras: ["graduado", "birrete", "promoción", "colegio", "universidad", "graduate", "cap", "school", "university"],
    miniatura: "",
    video: "",
    formato: "vertical"
  }
];
