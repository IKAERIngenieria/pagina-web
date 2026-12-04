/* Lógica del sitio. Normalmente NO necesitas editar este archivo:
   los datos se cambian en js/config.js */
(function () {
  "use strict";
  var S = window.SITIO || {};

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function vacio(v) { return v === undefined || v === null || String(v).trim() === ""; }
  function el(tag, attrs, texto) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (texto !== undefined) e.textContent = texto;
    return e;
  }
  // Acepta un <iframe ...> completo o solo la URL, y devuelve la URL.
  function extraerSrc(valor) {
    if (vacio(valor)) return "";
    var m = String(valor).match(/src\s*=\s*["']([^"']+)["']/i);
    return (m ? m[1] : String(valor)).trim().replace(/&amp;/g, "&");
  }
  function esSegura(url) { return /^https:\/\//i.test(url); }

  /* ---------- Textos simples ---------- */
  $$("[data-campo]").forEach(function (nodo) {
    var v = S[nodo.getAttribute("data-campo")];
    if (!vacio(v)) nodo.textContent = v;
  });
  $$("[data-anio]").forEach(function (n) { n.textContent = new Date().getFullYear(); });

  /* ---------- Título de la pestaña ---------- */
  if (!vacio(S.nombre)) {
    var sufijo = document.body.getAttribute("data-pagina");
    document.title = sufijo ? sufijo + " | " + S.nombre : S.nombre;
  }

  /* ---------- Logo o nombre ---------- */
  $$("[data-logo]").forEach(function (cont) {
    cont.textContent = "";
    if (!vacio(S.logo)) {
      cont.appendChild(el("img", { src: S.logo, alt: S.nombre || "Logo" }));
    } else {
      cont.appendChild(el("span", { "class": "marca-texto" }, S.nombre || ""));
    }
  });

  /* ---------- Portada con foto ---------- */
  var panel = $("[data-portada-panel]");
  if (panel && !vacio(S.portada)) {
    panel.textContent = "";
    panel.appendChild(el("img", { src: S.portada, alt: S.portadaTexto || "" }));
  }

  /* ---------- Modo claro / oscuro ---------- */
  var raiz = document.documentElement;
  $$(".tema-boton").forEach(function (b) {
    function etiqueta() {
      var oscuro = raiz.getAttribute("data-tema") === "oscuro";
      b.setAttribute("aria-label", oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      b.setAttribute("aria-pressed", oscuro ? "true" : "false");
    }
    etiqueta();
    b.addEventListener("click", function () {
      var nuevo = raiz.getAttribute("data-tema") === "oscuro" ? "claro" : "oscuro";
      raiz.setAttribute("data-tema", nuevo);
      try { localStorage.setItem("tema", nuevo); } catch (e) {}
      etiqueta();
    });
  });

  /* ---------- Teléfono, correo, WhatsApp, mapa ---------- */
  var telLimpio = String(S.telefono || "").replace(/[^\d+]/g, "");
  $$("[data-link='telefono']").forEach(function (a) {
    if (telLimpio) a.href = "tel:" + telLimpio; else a.hidden = true;
  });
  $$("[data-link='correo']").forEach(function (a) {
    if (!vacio(S.correo)) a.href = "mailto:" + S.correo; else a.hidden = true;
  });
  $$("[data-link='correo-privacidad']").forEach(function (a) {
    var c = vacio(S.correoPrivacidad) ? S.correo : S.correoPrivacidad;
    if (!vacio(c)) { a.href = "mailto:" + c; a.textContent = c; } else a.hidden = true;
  });
  var wa = String(S.whatsapp || "").replace(/\D/g, "");
  var waUrl = wa ? "https://wa.me/" + wa + (vacio(S.whatsappMensaje) ? "" : "?text=" + encodeURIComponent(S.whatsappMensaje)) : "";
  $$("[data-link='whatsapp']").forEach(function (a) {
    if (waUrl) a.href = waUrl; else a.hidden = true;
  });
  $$("[data-link='mapa']").forEach(function (a) {
    if (!vacio(S.mapa)) a.href = S.mapa; else a.hidden = true;
  });
  var contMapa = $("[data-mapa-incrustado]");
  if (contMapa) {
    var srcMapa = extraerSrc(S.mapaIncrustado);
    if (srcMapa && esSegura(srcMapa)) {
      contMapa.appendChild(el("iframe", {
        src: srcMapa, title: "Ubicación en el mapa", loading: "lazy",
        referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: ""
      }));
    } else {
      contMapa.hidden = true;
    }
  }

  /* ---------- Formularios de Microsoft Forms ---------- */
  $$("[data-formulario]").forEach(function (cont) {
    var clave = cont.getAttribute("data-formulario");
    var src = extraerSrc(S[clave]);
    if (src && esSegura(src)) {
      if (!/[?&]embed=true/i.test(src)) src += (src.indexOf("?") > -1 ? "&" : "?") + "embed=true";
      cont.appendChild(el("iframe", {
        src: src, title: cont.getAttribute("data-titulo") || "Formulario",
        loading: "lazy", allowfullscreen: ""
      }));
    } else {
      var aviso = el("div", { "class": "aviso-config" });
      aviso.appendChild(el("strong", null, "Formulario pendiente de configurar. "));
      aviso.appendChild(document.createTextNode(
        "Pega el código de inserción de Microsoft Forms en js/config.js, en el campo «" + clave + "»."));
      cont.appendChild(aviso);
    }
  });

  /* ---------- Servicios ---------- */
  var secServicios = $("#servicios");
  if (secServicios) {
    var lista = Array.isArray(S.servicios) ? S.servicios : [];
    if (!lista.length) {
      secServicios.hidden = true;
      $$("a[href='#servicios']").forEach(function (a) { a.parentNode.hidden = true; });
    } else {
      var grid = $(".tarjetas", secServicios);
      var ICONOS = {
        carretera: "M4 21l4-18M20 21l-4-18M12 4v3M12 11v3M12 18v3",
        topografia: "M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8",
        derecho: "M5 21V4M5 4h11l-2 4l2 4H5",
        agua: "M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z",
        hoja: "M5 19c0-8 6-14 15-14c0 9-6 15-14 15M5 19l7-7",
        tren: "M7 3h10a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM5 10h14M8 21l2-4M16 21l-2-4"
      };
      var NS = "http://www.w3.org/2000/svg";
      lista.forEach(function (s) {
        var t = el("article", { "class": "tarjeta" });
        if (ICONOS[s.icono]) {
          var caja = el("span", { "class": "tarjeta-icono", "aria-hidden": "true" });
          var svg = document.createElementNS(NS, "svg");
          svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "none");
          svg.setAttribute("stroke", "currentColor"); svg.setAttribute("stroke-width", "1.8");
          svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round");
          var path = document.createElementNS(NS, "path");
          path.setAttribute("d", ICONOS[s.icono]);
          svg.appendChild(path); caja.appendChild(svg); t.appendChild(caja);
        }
        t.appendChild(el("h3", null, s.titulo || ""));
        t.appendChild(el("p", null, s.texto || ""));
        grid.appendChild(t);
      });
    }
  }

  /* ---------- Galería ---------- */
  var secGaleria = $("#galeria");
  if (secGaleria) {
    var fotos = Array.isArray(S.galeria) ? S.galeria.filter(function (g) { return g && !vacio(g.archivo); }) : [];
    if (!fotos.length) {
      secGaleria.hidden = true;
      $$("a[href='#galeria']").forEach(function (a) { a.parentNode.hidden = true; });
    } else {
      var rejilla = $(".galeria", secGaleria);
      var visor = $("#visor");
      fotos.forEach(function (g) {
        var esPdf = /\.pdf(\?|$)/i.test(g.archivo);
        var fig = el("figure", { "class": "galeria-item" });
        var boton = el("a", { href: g.archivo, "class": "galeria-enlace" });
        if (esPdf) {
          boton.setAttribute("target", "_blank");
          boton.setAttribute("rel", "noopener");
          var icono = el("div", { "class": "galeria-pdf" });
          icono.appendChild(el("span", null, "PDF"));
          boton.appendChild(icono);
        } else {
          boton.appendChild(el("img", { src: g.archivo, alt: g.titulo || "", loading: "lazy" }));
          boton.addEventListener("click", function (ev) {
            if (!visor || typeof visor.showModal !== "function") return; // abre la imagen normal
            ev.preventDefault();
            $("img", visor).src = g.archivo;
            $("img", visor).alt = g.titulo || "";
            $(".visor-titulo", visor).textContent = g.titulo || "";
            $(".visor-completo", visor).href = g.archivo;
            visor.showModal();
          });
        }
        fig.appendChild(boton);
        if (!vacio(g.titulo)) fig.appendChild(el("figcaption", null, g.titulo));
        rejilla.appendChild(fig);
      });
      if (visor) {
        $(".visor-cerrar", visor).addEventListener("click", function () { visor.close(); });
        visor.addEventListener("click", function (ev) { if (ev.target === visor) visor.close(); });
      }
    }
  }

  /* ---------- Redes sociales ---------- */
  $$("[data-redes]").forEach(function (cont) {
    var redes = S.redes || {};
    var nombres = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn" };
    var hay = false;
    Object.keys(nombres).forEach(function (k) {
      if (!vacio(redes[k])) {
        hay = true;
        cont.appendChild(el("a", { href: redes[k], target: "_blank", rel: "noopener" }, nombres[k]));
      }
    });
    if (!hay) cont.hidden = true;
  });

  /* ---------- Menú en celular ---------- */
  var btnMenu = $(".menu-boton");
  var nav = $("#menu");
  if (btnMenu && nav) {
    btnMenu.addEventListener("click", function () {
      var abierto = nav.classList.toggle("abierto");
      btnMenu.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("abierto");
        btnMenu.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
