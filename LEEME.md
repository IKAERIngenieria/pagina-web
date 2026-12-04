# Sitio web de la empresa

Sitio estático listo para publicarse en **GitHub Pages** con dominio propio.

## Qué archivo editar

**Solo `js/config.js`.** Ahí van el nombre, teléfono, WhatsApp, dirección, formularios, servicios, galería y datos del aviso de privacidad. Esos datos se reflejan en las tres páginas.

Lo único fuera de `config.js` que conviene cambiar a mano es el `<title>` y la `<meta name="description">` de `index.html`, porque son lo que Google lee primero.

| Archivo | Para qué es |
|---|---|
| `index.html` | Página de inicio: portada, nosotros, servicios, galería y contacto con formulario |
| `quejas.html` | Página con el formulario de quejas |
| `aviso-privacidad.html` | Aviso de privacidad integral (plantilla) |
| `js/config.js` | **Todos los datos de la empresa** |
| `js/sitio.js` | Lógica del sitio (no hace falta tocarlo) |
| `css/estilos.css` | Colores y diseño |
| `img/` | Logo, foto de portada y favicon |
| `img/galeria/` | Fotos y planos de la galería |
| `404.html` | Página de error para ligas rotas |
| `.nojekyll` | Le dice a GitHub que publique los archivos tal cual (no lo borres) |

## Modo claro y oscuro

El sitio tiene los dos modos. La primera vez se muestra según la configuración del dispositivo del visitante (si su celular o computadora está en modo oscuro, el sitio también). El botón de luna/sol del encabezado cambia de modo, y la elección se recuerda en las tres páginas.

Los colores de cada modo están al inicio de `css/estilos.css`: el bloque `:root` es el modo claro y `:root[data-tema="oscuro"]` el oscuro.

## Formularios de Microsoft Forms

**Dónde se ve:** el formulario de contacto aparece en la página de inicio, sección **Contacto**, en el recuadro **"Envíanos un mensaje"** (columna derecha, junto a teléfono, WhatsApp y dirección). El de quejas aparece en `quejas.html`.

**Dónde se pega:** el código NO se pega en los `.html`, sino en `js/config.js`.

Nota: Microsoft Forms no tiene modo oscuro en formularios incrustados, así que el formulario siempre se ve con fondo blanco, también en modo oscuro.

1. Abre el formulario en Microsoft Forms → **Recopilar respuestas**.
2. En **¿Quién puede responder?**, elige **Cualquier persona puede responder**. Si no lo haces, el formulario incrustado pedirá iniciar sesión con una cuenta de la organización.
3. Haz clic en el ícono **Insertar** `</>` y copia el código.
4. Pégalo en `config.js`, en `formularioContacto` o en `formularioQuejas`, **entre comillas sencillas** `'...'`.

Mientras el campo esté vacío, el sitio muestra un recuadro amarillo que dice «Formulario pendiente de configurar».

## Galería (fotos y planos)

1. Sube las imágenes a `img/galeria/` (en GitHub: entra a la carpeta → **Add file → Upload files**).
2. Agrega una línea por imagen en la lista `galeria` de `config.js`:
   ```js
   { archivo: "img/galeria/puente-norte.jpg", titulo: "Puente vehicular, 2025" },
   ```
3. Se aceptan JPG, PNG, WEBP y también **PDF** (aparecen como tarjeta «PDF» y se abren en otra pestaña).
4. Borra las 3 imágenes `ejemplo-*.svg` y sus líneas en `config.js`.

Recomendaciones:
- Reduce cada imagen a unos 1600 px de ancho y menos de 500 KB. Las fotos de celular de 5 MB hacen lento el sitio.
- Usa nombres sin espacios ni acentos: `puente-norte.jpg`, no `Puente Norte (1).JPG`. GitHub distingue mayúsculas de minúsculas.
- **Ojo con los planos:** todo lo que subas será público. Quita cuadros de datos, nombres de clientes, coordenadas o cualquier cosa cubierta por acuerdos de confidencialidad.

## Logo y portada

- Logo: súbelo como `img/logo.png` (o `.svg`) y escribe `logo: "img/logo.png"` en `config.js`. Mientras no haya logo, se muestra el nombre en texto.
- Foto de portada: súbela como `img/portada.jpg` y escribe `portada: "img/portada.jpg"`. Se le pone encima una capa oscura para que el texto blanco se lea.

---

## Publicar en GitHub Pages (paso a paso)

### 1. Crear el repositorio
1. En GitHub: **New repository**.
2. Ponle un nombre (por ejemplo `sitio-web`).
3. Visibilidad: **Public**. En una cuenta gratuita, GitHub Pages solo funciona con repositorios públicos; para publicar desde un repositorio privado se necesita un plan de pago.
4. Créalo **sin** README.

### 2. Subir los archivos
1. En el repositorio vacío: **uploading an existing file**.
2. Arrastra **el contenido** de esta carpeta (los archivos y carpetas, no la carpeta que los contiene). `index.html` debe quedar en la raíz.
3. El archivo `.nojekyll` está oculto en Windows y macOS. Si no se sube, no pasa nada grave, pero si quieres subirlo, actívalo con «Mostrar archivos ocultos» o créalo en GitHub con **Add file → Create new file** y nómbralo `.nojekyll` (vacío).
4. **Commit changes**.

### 3. Activar GitHub Pages
1. **Settings → Pages**.
2. En **Source**: *Deploy from a branch*. Branch: `main`, carpeta `/ (root)` → **Save**.
3. En 1–2 minutos queda en `https://TU-USUARIO.github.io/sitio-web/`. Revisa que se vea bien antes de conectar el dominio.

### 4. Conectar el dominio
Hazlo **en este orden** (GitHub recomienda configurar primero el dominio en GitHub y después el DNS, para evitar que alguien más lo use):

1. **Settings → Pages → Custom domain**: escribe `tudominio.com` → **Save**. GitHub creará solo un archivo `CNAME` en el repositorio; no lo borres.
2. En el panel del sitio donde compraron el dominio (sección DNS / Zona DNS), borra los registros A o CNAME de «estacionamiento» que trae por defecto y crea estos:

| Tipo | Host / Nombre | Valor |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `TU-USUARIO.github.io` |

   Opcional (IPv6), registros AAAA en `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

3. Espera. El cambio de DNS puede tardar desde minutos hasta 24 horas.
4. Cuando GitHub marque el dominio como verificado, activa **Enforce HTTPS** en la misma pantalla (el certificado puede tardar un rato en generarse).

### 5. (Recomendado) Verificar el dominio
En **Settings de tu cuenta u organización → Pages → Add a domain**, GitHub te da un registro TXT para agregar en el DNS. Esto evita que otra cuenta de GitHub pueda apropiarse de tu dominio o subdominios.

## Para hacer cambios después
Edita el archivo en GitHub (ícono del lápiz), guarda con **Commit changes** y espera 1–2 minutos. Si no ves el cambio, recarga con `Ctrl + F5`.
