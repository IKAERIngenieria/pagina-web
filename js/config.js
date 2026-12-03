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
  nombre: "Nombre de la Empresa",
  eslogan: "Frase corta que describa lo que hace la empresa",
  descripcion:
    "Uno o dos párrafos sobre la empresa: qué hace, desde cuándo, a quién atiende y qué la distingue.",

  // Logo: sube la imagen a la carpeta img/ y pon aquí su ruta, p. ej. "img/logo.png".
  // Si lo dejas vacío, se muestra el nombre de la empresa en texto.
  logo: "",

  // Foto de fondo para la portada (opcional), p. ej. "img/portada.jpg".
  // Si está vacío, se usa un degradado con los colores de la empresa.
  portada: "",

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
     En Microsoft Forms: Recopilar respuestas → Insertar (ícono </>) → Copiar.
     Puedes pegar el código <iframe ...> completo o solo la dirección
     https://forms.office.com/... — el sitio entiende ambos.
     Usa comillas sencillas '...' porque el código trae comillas dobles. */
  formularioContacto: '',
  formularioQuejas: '',

  /* ---------- Servicios (opcional) ----------
     Si no quieres esta sección, deja la lista vacía:  servicios: [],  */
  servicios: [
    { titulo: "Servicio 1", texto: "Descripción breve del servicio." },
    { titulo: "Servicio 2", texto: "Descripción breve del servicio." },
    { titulo: "Servicio 3", texto: "Descripción breve del servicio." },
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
