/* =====================================================================
   CONFIGURACIÓN DEL SITIO
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para cambiar los datos.
   Todo lo que pongas aquí se refleja en las tres páginas
   (inicio, quejas y aviso de privacidad).

   Reglas rápidas:
   - Respeta las comillas "..." y las comas al final de cada línea.
   - Si un campo no se usa, déjalo vacío: ""
   - Después de editar, sube el archivo a GitHub y espera 1–2 minutos.
   ===================================================================== */

window.SITIO = {

  /* ---------- Identidad ---------- */
  nombre: "IKAER Ingeniería",

  /* ---------- Portada ---------- */
  etiqueta: "Ingeniería civil · Morelia, Michoacán",           // Texto pequeño arriba del título
  titular: "Proyectos carreteros.",
  eslogan: "Estudios y proyecto ejecutivo para infraestructura de transporte en México.",
  descripcion:
    "15 años de experiencia",

  // Logo: sube la imagen a la carpeta img/ y pon aquí su ruta, p. ej. "img/logo.png".
  // Si lo dejas vacío, se muestra el nombre de la empresa en texto.
  logo: ""img/logo.png"",

  // Foto para el recuadro derecho de la portada (opcional), p. ej. "img/portada.jpg".
  // Si está vacío, se muestra la ilustración del camino.
  portada: "",
  portadaTexto: "",   // Descripción breve de la foto, para personas con lector de pantalla

  /* ---------- Contacto ---------- */
  telefono: "443 000 0000",            // Como quieres que se vea
  // WhatsApp: solo números, con 52 + 10 dígitos. Sin +, espacios ni guiones.
  whatsapp: "520000000000",
  whatsappMensaje: "Hola, me gustaría recibir información.",
  correo: "contacto@tudominio.com",
  direccion: "Calle y número, Colonia, C.P. 00000, Ciudad, Estado",
  horario: "Lunes a viernes de 9:00 a 18:00 h",

  // Liga de Google Maps (botón "Ver en el mapa"). En Google Maps: Compartir → Copiar vínculo.
  mapa: "",
  // Mapa incrustado (opcional). En Google Maps: Compartir → Insertar un mapa → copia
  // TODO el código <iframe ...> y pégalo aquí entre comillas sencillas '...'.
  mapaIncrustado: '',

  /* ---------- Formularios de Microsoft Forms ----------
     formularioContacto → aparece en la página de inicio, sección "Contacto",
                          en el recuadro "Envíanos un mensaje" (columna derecha).
     formularioQuejas   → aparece en quejas.html.
     En Microsoft Forms: Recopilar respuestas → Insertar (ícono </>) → Copiar.
     Puedes pegar el código <iframe ...> completo o solo la dirección
     https://forms.office.com/... — el sitio entiende ambos.
     Usa comillas sencillas '...' porque el código trae comillas dobles. */
  formularioContacto: '<iframe width="640px" height="480px" src="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Q0WTBp_kmE2NgRDx5pOxjLrpY2YQqCFJibRWwI59VmZUNDVKMk03NjRYNDdSRlI4S1RKMVg1NUcxUi4u&embed=true" frameborder="0" marginwidth="0" marginheight="0" style="border: none; max-width:100%; max-height:100vh" allowfullscreen webkitallowfullscreen mozallowfullscreen msallowfullscreen> </iframe>',
  formularioQuejas: '',

  /* ---------- Servicios ----------
     Si no quieres esta sección, deja la lista vacía:  servicios: [],
     Íconos disponibles: carretera, topografia, derecho, agua, hoja, tren (o "" sin ícono) */
  servicios: [
    { icono: "carretera",  titulo: "Proyecto carretero",     texto: "Proyecto geométrico, secciones y volúmenes para construcción y modernización de carreteras." },
    { icono: "topografia", titulo: "Topografía",             texto: "Levantamientos, nivelación y apoyo en campo para estudios y obra." },
    { icono: "derecho",    titulo: "Derecho de vía",         texto: "Apoyo técnico en la liberación y adquisición de derecho de vía." },
    { icono: "agua",       titulo: "Hidrología y drenaje",   texto: "Análisis hidrológico y diseño de obras de drenaje carretero." },
    { icono: "hoja",       titulo: "Impacto ambiental",      texto: "Elaboración y seguimiento de Manifestaciones de Impacto Ambiental (MIA)." },
    { icono: "tren",       titulo: "Proyectos ferroviarios", texto: "Estudios y diseño para tramos de vía férrea." },
  ],

  /* ---------- Galería de fotos y planos ----------
     1. Sube las imágenes a la carpeta img/galeria/
     2. Agrega una línea por imagen. También acepta PDF (p. ej. un plano).
     Recomendado: JPG o WEBP de máximo 1600 px de ancho y menos de 500 KB.
     Si no quieres galería, deja la lista vacía:  galeria: [],  */
  galeria: [
    { archivo: "img/galeria/ejemplo-1.svg", titulo: "Ejemplo de foto de obra" },
    { archivo: "img/galeria/ejemplo-2.svg", titulo: "Ejemplo de plano" },
    { archivo: "img/galeria/ejemplo-3.svg", titulo: "Ejemplo de proyecto" },
  ],

  /* ---------- Redes sociales (opcional; vacío = no se muestra) ---------- */
  redes: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  /* ---------- Aviso de privacidad ---------- */
  razonSocial: "Razón Social, S.A. de C.V.",
  correoPrivacidad: "privacidad@tudominio.com",
  avisoFecha: "3 de diciembre de 2026",
};
