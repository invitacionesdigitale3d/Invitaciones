/* Invitaciones Digitales — lógica de la página.
   Para agregar invitaciones edita invitaciones.js.
   Para cambiar el número de WhatsApp edita config.js. */
(function () {
  "use strict";

  /* ---------- Categorías ---------- */
  var CATEGORIAS = [
    { id: "infantil",     es: "Cumpleaños infantiles",   en: "Kids' birthdays",      icono: "🎈" },
    { id: "adultos",      es: "Cumpleaños para adultos", en: "Adult birthdays",      icono: "🥳" },
    { id: "babyshower",   es: "Baby shower",             en: "Baby shower",          icono: "🍼" },
    { id: "bautizos",     es: "Bautizos",                en: "Baptisms",             icono: "🕊️" },
    { id: "bodas",        es: "Bodas",                   en: "Weddings",             icono: "💍" },
    { id: "aniversarios", es: "Aniversarios",            en: "Anniversaries",        icono: "🥂" },
    { id: "otras",        es: "Otras celebraciones",     en: "Other celebrations",   icono: "🎉" }
  ];

  /* ---------- Textos de la interfaz ---------- */
  var TEXTOS = {
    es: {
      marca: "Invitaciones Digitales",
      frase: "Invitaciones digitales personalizadas para celebrar tus momentos especiales",
      whatsapp: "Consultar por WhatsApp",
      saltar: "Ir al catálogo",
      buscarEtiqueta: "Buscar invitaciones",
      buscarPlaceholder: "Buscar por nombre o temática…",
      categoriasEtiqueta: "Categorías",
      todas: "Todas",
      ver: "Ver video",
      contador: function (n) { return n === 1 ? "1 invitación" : n + " invitaciones"; },
      sinResultados: "No encontramos invitaciones con esa búsqueda. Prueba con otra palabra o elige otra categoría.",
      verTodas: "Ver todas las invitaciones",
      vacio: "Aún no hay invitaciones en el catálogo. Agrega la primera en el archivo invitaciones.js.",
      ejemplo: "Ejemplo",
      ejemploNota: "Esta es una invitación de ejemplo. Aquí se verá tu video cuando lo agregues.",
      volver: "Volver al catálogo",
      pausar: "Pausar",
      reanudar: "Reanudar",
      reproducir: "Reproducir",
      pedir: "Pedir una invitación así por WhatsApp",
      sinVideo: "Esta invitación todavía no tiene video.",
      videoInvalido: "No se pudo cargar este video. Revisa el enlace en invitaciones.js.",
      videoDrive: "Los enlaces de Google Drive no se reproducen bien aquí. Sube el video a YouTube y usa ese enlace.",
      numeroPendiente: "Falta configurar el número de WhatsApp en el archivo config.js.",
      edad: function (e) { return /^\d+$/.test(String(e)) ? e + " años" : String(e); },
      pie: function (anio) { return "© " + anio + " Invitaciones Digitales"; },
      waGeneral: "Hola, quisiera consultar por una invitación digital",
      waInvitacion: function (t) { return "Hola, quisiera consultar por la invitación digital «" + t + "»"; },
      videoDe: function (t) { return "Video de la invitación " + t; }
    },
    en: {
      marca: "Digital Invitations",
      frase: "Personalized digital invitations for your special moments",
      whatsapp: "Contact on WhatsApp",
      saltar: "Skip to catalog",
      buscarEtiqueta: "Search invitations",
      buscarPlaceholder: "Search by name or theme…",
      categoriasEtiqueta: "Categories",
      todas: "All",
      ver: "Watch video",
      contador: function (n) { return n === 1 ? "1 invitation" : n + " invitations"; },
      sinResultados: "We couldn't find invitations for that search. Try another word or pick another category.",
      verTodas: "See all invitations",
      vacio: "There are no invitations in the catalog yet. Add the first one in the invitaciones.js file.",
      ejemplo: "Example",
      ejemploNota: "This is a sample invitation. Your video will appear here once you add it.",
      volver: "Back to catalog",
      pausar: "Pause",
      reanudar: "Resume",
      reproducir: "Play",
      pedir: "Ask for an invitation like this on WhatsApp",
      sinVideo: "This invitation doesn't have a video yet.",
      videoInvalido: "This video could not be loaded. Check the link in invitaciones.js.",
      videoDrive: "Google Drive links don't play well here. Upload the video to YouTube and use that link.",
      numeroPendiente: "The WhatsApp number still needs to be set in the config.js file.",
      edad: function (e) { return /^\d+$/.test(String(e)) ? e + " years old" : String(e); },
      pie: function (anio) { return "© " + anio + " Digital Invitations"; },
      waGeneral: "Hello, I’d like to ask about a digital invitation",
      waInvitacion: function (t) { return "Hello, I’d like to ask about the digital invitation “" + t + "”"; },
      videoDe: function (t) { return "Video of the invitation " + t; }
    }
  };

  var LISTA = (typeof INVITACIONES !== "undefined" && Array.isArray(INVITACIONES)) ? INVITACIONES : [];
  var estado = { lang: "es", consulta: "", categoria: "todas" };
  var rep = null;            // reproductor abierto (o null)
  var usoHistorial = false;

  function $(id) { return document.getElementById(id); }
  function qsa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function t(clave) {
    var v = TEXTOS[estado.lang][clave];
    if (typeof v === "function") return v.apply(null, Array.prototype.slice.call(arguments, 1));
    return v;
  }
  function tr(valor) {
    if (valor === null || valor === undefined) return "";
    if (typeof valor === "string" || typeof valor === "number") return String(valor);
    return valor[estado.lang] || valor.es || valor.en || "";
  }
  function ambos(valor) {
    if (valor === null || valor === undefined) return "";
    if (typeof valor === "string" || typeof valor === "number") return String(valor);
    return (valor.es || "") + " " + (valor.en || "");
  }
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function categoriaPorId(id) {
    for (var i = 0; i < CATEGORIAS.length; i++) if (CATEGORIAS[i].id === id) return CATEGORIAS[i];
    return null;
  }
  function tiene(v) { return v !== undefined && v !== null && String(v).trim() !== ""; }
  function textoPrecio(inv) {
    if (!tiene(inv.precio)) return "";
    return typeof inv.precio === "number" ? "S/ " + inv.precio.toFixed(2) : String(inv.precio).trim();
  }

  /* ---------- Texto de búsqueda de cada invitación ---------- */
  LISTA.forEach(function (inv) {
    var cats = (inv.categorias || []).map(function (id) {
      var c = categoriaPorId(id);
      if (!c) { console.warn("Categoría desconocida en '" + inv.id + "': " + id); return id; }
      return c.es + " " + c.en;
    });
    var edad = tiene(inv.edad) ? [inv.edad, TEXTOS.es.edad(inv.edad), TEXTOS.en.edad(inv.edad)] : [];
    inv._pajar = norm([
      ambos(inv.titulo), ambos(inv.descripcion), ambos(inv.tematica),
      (inv.palabras || []).join(" "), cats.join(" "), edad.join(" ")
    ].join(" "));
  });

  /* ---------- Video: reconocer el tipo de enlace ---------- */
  function analizarVideo(url) {
    if (!tiene(url)) return { tipo: "ninguno" };
    url = String(url).trim();
    if (/drive\.google\.com|docs\.google\.com/i.test(url)) return { tipo: "drive" };
    var m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
    if (m) return { tipo: "youtube", id: m[1] };
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-z0-9]+))?/i);
    if (m) return { tipo: "vimeo", id: m[1], hash: m[2] || "" };
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) return { tipo: "mp4", url: url };
    return { tipo: "invalido" };
  }

  function urlMiniatura(inv) {
    if (tiene(inv.miniatura)) return String(inv.miniatura).trim();
    var v = analizarVideo(inv.video);
    if (v.tipo === "youtube") return "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg";
    return "";
  }

  /* ---------- WhatsApp ---------- */
  function numeroWhatsApp() {
    var bruto = (typeof CONFIG !== "undefined" && CONFIG) ? String(CONFIG.NUMERO_WHATSAPP || "") : "";
    var n = bruto.replace(/[\s+\-().]/g, "");
    return /^\d{8,15}$/.test(n) ? n : null;
  }
  function prepararWA(enlace, texto) {
    var n = numeroWhatsApp();
    if (n) {
      enlace.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(texto);
      enlace.target = "_blank";
      enlace.setAttribute("data-pendiente", "");
    } else {
      enlace.href = "#";
      enlace.removeAttribute("target");
      enlace.setAttribute("data-pendiente", "1");
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a.btn-wa") : null;
    if (a && a.getAttribute("data-pendiente") === "1") {
      e.preventDefault();
      avisar(t("numeroPendiente"));
    }
  });

  var temporizadorAviso = null;
  function avisar(texto) {
    var el = $("aviso");
    el.textContent = texto;
    el.hidden = false;
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(function () { el.hidden = true; }, 6000);
  }

  /* ---------- Categorías y lista ---------- */
  function renderCategorias() {
    var cont = $("categorias");
    cont.textContent = "";
    var items = [{ id: "todas", etiqueta: t("todas") }].concat(CATEGORIAS.map(function (c) {
      return { id: c.id, etiqueta: c[estado.lang] };
    }));
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = it.etiqueta;
      b.setAttribute("aria-pressed", String(estado.categoria === it.id));
      b.addEventListener("click", function () {
        estado.categoria = it.id;
        renderCategorias();
        renderLista();
      });
      cont.appendChild(b);
    });
  }

  function filtrar() {
    var palabras = norm(estado.consulta).split(/\s+/).filter(Boolean);
    return LISTA.filter(function (inv) {
      if (estado.categoria !== "todas" && (inv.categorias || []).indexOf(estado.categoria) === -1) return false;
      return palabras.every(function (p) { return inv._pajar.indexOf(p) !== -1; });
    });
  }

  function mostrarMensaje(texto, conBoton) {
    var m = $("mensaje");
    m.textContent = "";
    var p = document.createElement("p");
    p.textContent = texto;
    m.appendChild(p);
    if (conBoton) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn-texto";
      b.textContent = t("verTodas");
      b.addEventListener("click", function () {
        estado.consulta = "";
        estado.categoria = "todas";
        $("buscador").value = "";
        renderCategorias();
        renderLista();
      });
      m.appendChild(b);
    }
    m.hidden = false;
  }

  function renderLista() {
    var cont = $("lista");
    cont.textContent = "";
    var res = filtrar();
    $("contador").textContent = LISTA.length ? t("contador", res.length) : "";
    if (!LISTA.length) { mostrarMensaje(t("vacio"), false); return; }
    if (!res.length) { mostrarMensaje(t("sinResultados"), true); return; }
    $("mensaje").hidden = true;
    res.forEach(function (inv, i) { cont.appendChild(crearTarjeta(inv, i)); });
  }

  function crearTarjeta(inv, indice) {
    var titulo = tr(inv.titulo);
    var tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    var mini = document.createElement("button");
    mini.type = "button";
    mini.className = "mini";
    mini.setAttribute("aria-label", t("ver") + ": " + titulo);

    var imgCont = document.createElement("div");
    imgCont.className = "mini-img";
    var primera = categoriaPorId((inv.categorias || [])[0]);
    var ph = document.createElement("div");
    ph.className = "ph ph-" + (indice % 6);
    ph.textContent = primera ? primera.icono : "🎉";
    imgCont.appendChild(ph);
    var url = urlMiniatura(inv);
    if (url) {
      var img = new Image();
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = function () { img.remove(); };
      img.src = url;
      imgCont.appendChild(img);
    }
    mini.appendChild(imgCont);
    if (inv.ejemplo) {
      var et = document.createElement("span");
      et.className = "etiqueta-ejemplo";
      et.textContent = t("ejemplo");
      mini.appendChild(et);
    }
    var jugar = document.createElement("span");
    jugar.className = "jugar";
    jugar.setAttribute("aria-hidden", "true");
    mini.appendChild(jugar);
    mini.addEventListener("click", function () { abrirReproductor(inv, mini); });
    tarjeta.appendChild(mini);

    var cuerpo = document.createElement("div");
    cuerpo.className = "tarjeta-cuerpo";

    var cats = document.createElement("div");
    cats.className = "cats";
    (inv.categorias || []).forEach(function (id) {
      var c = categoriaPorId(id);
      if (!c) return;
      var s = document.createElement("span");
      s.className = "cat";
      s.textContent = c[estado.lang];
      cats.appendChild(s);
    });
    cuerpo.appendChild(cats);

    var h = document.createElement("h3");
    h.textContent = titulo;
    cuerpo.appendChild(h);

    var partes = [];
    if (tiene(tr(inv.tematica))) partes.push(tr(inv.tematica));
    if (tiene(inv.edad)) partes.push(t("edad", inv.edad));
    if (partes.length) {
      var meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = partes.join(", ");
      cuerpo.appendChild(meta);
    }

    var precio = textoPrecio(inv);
    if (precio) {
      var pr = document.createElement("p");
      pr.className = "precio";
      pr.textContent = precio;
      cuerpo.appendChild(pr);
    }

    var d = tr(inv.descripcion);
    if (d) {
      var desc = document.createElement("p");
      desc.className = "desc";
      desc.textContent = d;
      cuerpo.appendChild(desc);
    }

    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "btn-ver";
    boton.textContent = t("ver");
    boton.setAttribute("aria-label", t("ver") + ": " + titulo);
    boton.addEventListener("click", function () { abrirReproductor(inv, boton); });
    cuerpo.appendChild(boton);

    tarjeta.appendChild(cuerpo);
    return tarjeta;
  }

  /* ---------- Reproductor ---------- */
  function abrirReproductor(inv, quienAbrio) {
    if (rep) return;
    var marco = $("rep-marco");
    marco.textContent = "";
    var formato = inv.formato === "horizontal" || inv.formato === "cuadrado" ? inv.formato : "vertical";
    marco.className = "rep-marco " + formato;

    var v = analizarVideo(inv.video);
    rep = { inv: inv, tipo: v.tipo, abrio: quienAbrio, reproduciendo: false, iframe: null, media: null, mensajeClave: null };

    if (v.tipo === "youtube") {
      var p = new URLSearchParams({ autoplay: "1", playsinline: "1", rel: "0", modestbranding: "1", enablejsapi: "1" });
      if (/^https?:$/.test(location.protocol)) p.set("origin", location.origin);
      crearIframe(marco, "https://www.youtube-nocookie.com/embed/" + v.id + "?" + p.toString());
    } else if (v.tipo === "vimeo") {
      var q = "autoplay=1&playsinline=1" + (v.hash ? "&h=" + encodeURIComponent(v.hash) : "");
      crearIframe(marco, "https://player.vimeo.com/video/" + v.id + "?" + q);
    } else if (v.tipo === "mp4") {
      var video = document.createElement("video");
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.src = v.url;
      video.addEventListener("play", function () { definirEstado(true); });
      video.addEventListener("pause", function () { definirEstado(false); });
      video.addEventListener("ended", function () { definirEstado(false); });
      video.addEventListener("error", function () { mostrarVacio("videoInvalido"); });
      marco.appendChild(video);
      rep.media = video;
    } else {
      var clave = v.tipo === "drive" ? "videoDrive" : v.tipo === "invalido" ? "videoInvalido" : (inv.ejemplo ? "ejemploNota" : "sinVideo");
      mostrarVacio(clave);
    }

    $("reproductor").hidden = false;
    $("pagina").inert = true;
    document.body.classList.add("bloqueado");
    try { history.pushState({ reproductor: 1 }, ""); usoHistorial = true; } catch (e) { usoHistorial = false; }
    refrescarReproductor();
    $("rep-volver").focus();
  }

  function crearIframe(marco, src) {
    var f = document.createElement("iframe");
    f.title = t("videoDe", tr(rep.inv.titulo));
    f.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
    f.setAttribute("allowfullscreen", "");
    f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    f.addEventListener("load", function () {
      if (!rep || rep.iframe !== f) return;
      suscribirEstado();
    });
    f.src = src;
    marco.appendChild(f);
    rep.iframe = f;
    rep.reproduciendo = true; // se inicia al tocar la tarjeta
  }

  function mostrarVacio(clave) {
    var marco = $("rep-marco");
    marco.textContent = "";
    var d = document.createElement("div");
    d.className = "rep-vacio";
    d.textContent = t(clave);
    marco.appendChild(d);
    rep.mensajeClave = clave;
    rep.iframe = null;
    rep.media = null;
    rep.reproduciendo = false;
    refrescarReproductor();
  }

  function enviar(mensaje) {
    if (rep && rep.iframe && rep.iframe.contentWindow) {
      rep.iframe.contentWindow.postMessage(typeof mensaje === "string" ? mensaje : JSON.stringify(mensaje), "*");
    }
  }
  function suscribirEstado() {
    if (rep.tipo === "youtube") {
      enviar({ event: "listening", id: 1, channel: "widget" });
    } else if (rep.tipo === "vimeo") {
      ["play", "pause", "ended"].forEach(function (ev) { enviar({ method: "addEventListener", value: ev }); });
    }
  }

  window.addEventListener("message", function (e) {
    if (!rep || !rep.iframe || e.source !== rep.iframe.contentWindow) return;
    var d = e.data;
    if (typeof d === "string") { try { d = JSON.parse(d); } catch (x) { return; } }
    if (!d || typeof d !== "object") return;
    if (rep.tipo === "youtube") {
      var s = null;
      if (d.event === "onStateChange") s = d.info;
      else if (d.event === "infoDelivery" && d.info && typeof d.info.playerState === "number") s = d.info.playerState;
      if (s === 1) definirEstado(true);
      else if (s === 2 || s === 0) definirEstado(false);
    } else if (rep.tipo === "vimeo") {
      if (d.event === "play") definirEstado(true);
      else if (d.event === "pause" || d.event === "ended") definirEstado(false);
    }
  });

  function definirEstado(reproduciendo) {
    if (!rep) return;
    rep.reproduciendo = reproduciendo;
    refrescarBotonPausa();
  }

  function refrescarBotonPausa() {
    var b = $("rep-pausa");
    if (!rep) return;
    var hayControl = !!(rep.iframe || rep.media);
    b.hidden = !hayControl;
    b.textContent = (rep.reproduciendo ? "❚❚ " + t("pausar") : "▶ " + t(rep.yaPauso ? "reanudar" : "reproducir"));
  }

  function alternar() {
    if (!rep) return;
    if (rep.media) {
      if (rep.media.paused) rep.media.play(); else rep.media.pause();
      return;
    }
    if (!rep.iframe) return;
    var pausar = rep.reproduciendo;
    if (rep.tipo === "youtube") {
      enviar({ event: "command", func: pausar ? "pauseVideo" : "playVideo", args: [] });
    } else if (rep.tipo === "vimeo") {
      enviar({ method: pausar ? "pause" : "play" });
    }
    if (pausar) rep.yaPauso = true;
    definirEstado(!pausar);
  }

  function refrescarReproductor() {
    if (!rep) return;
    $("rep-titulo").textContent = tr(rep.inv.titulo);
    var nota = $("rep-nota");
    if (rep.inv.ejemplo && rep.mensajeClave !== "ejemploNota") {
      nota.textContent = t("ejemploNota");
      nota.hidden = false;
    } else {
      nota.hidden = true;
    }
    if (rep.mensajeClave) {
      var vacio = document.querySelector("#rep-marco .rep-vacio");
      if (vacio) vacio.textContent = t(rep.mensajeClave);
    }
    if (rep.iframe) rep.iframe.title = t("videoDe", tr(rep.inv.titulo));
    var info = $("rep-info");
    if (info) {
      var precioRep = textoPrecio(rep.inv);
      var descRep = tr(rep.inv.descripcion);
      $("rep-precio").textContent = precioRep;
      $("rep-precio").hidden = !precioRep;
      $("rep-desc").textContent = descRep;
      info.hidden = !(precioRep || descRep);
    }
    prepararWA($("rep-wa"), t("waInvitacion", tr(rep.inv.titulo)));
    refrescarBotonPausa();
  }

  function destruir() {
    if (!rep) return;
    var abrio = rep.abrio;
    $("rep-marco").textContent = ""; // al quitar el video, se detiene
    $("reproductor").hidden = true;
    $("pagina").inert = false;
    document.body.classList.remove("bloqueado");
    rep = null;
    usoHistorial = false;
    if (abrio && document.body.contains(abrio)) abrio.focus();
  }

  function cerrarReproductor() {
    if (!rep) return;
    if (usoHistorial) { history.back(); } else { destruir(); }
  }

  window.addEventListener("popstate", function () { if (rep) destruir(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && rep) cerrarReproductor(); });
  $("rep-volver").addEventListener("click", cerrarReproductor);
  $("rep-pausa").addEventListener("click", alternar);

  /* ---------- Idioma ---------- */
  function aplicarIdioma(lang) {
    estado.lang = lang;
    document.documentElement.lang = lang;
    document.title = t("marca");
    qsa("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    qsa("[data-i18n-placeholder]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-placeholder")); });
    qsa("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    qsa("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    $("pie-texto").textContent = t("pie", new Date().getFullYear());
    prepararWA($("wa-principal"), t("waGeneral"));
    renderCategorias();
    renderLista();
    refrescarReproductor();
  }

  qsa("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { aplicarIdioma(b.getAttribute("data-lang")); });
  });
  $("buscador").addEventListener("input", function (e) {
    estado.consulta = e.target.value;
    renderLista();
  });

  aplicarIdioma("es");
})();
