# Pendientes SEO de Buke

Actualizado: 17 de diciembre de 2026.

- **Lista A:** datos, cambios y fotos que faltan. Casi todos los datos se cambian en `src/data/negocio.ts`, y con eso se actualiza todo el sitio.
- **Lista B:** acciones fuera del código, en el orden en que conviene hacerlas.

## A. Datos, cambios y fotos que faltan

### Por confirmar (ya están publicados en el sitio nuevo)

| Dato | Qué hay hoy | Por qué hay duda | A quién pedirlo |
|---|---|---|---|
| Teléfono y WhatsApp | 321 985 1910 para todo | El sitio anterior publica también el 316 455 8816, como WhatsApp y domicilios. Si sigue activo, hay clientes que lo usan | Administración |
| Nombre oficial | "Bukë - Artesanos del Pan" en los datos para Google | Debe ser idéntico al del perfil de Google Business | Quien administre el perfil |
| Referencia de llegada | 200 m antes del C.C. Fontanar | El sitio anterior dice 50 m después del puente peatonal de Tres Esquinas, costado oriental | Administración |
| Punto en el mapa | 4.880111, -74.037445 | El sitio anterior marca un punto a unos 55 m | Administración, comparando con el perfil de Google |
| Precio del sánduche de jamón y queso | $32.600 | El de pavo, cerdo ahumado o roast beef cuesta $19.500 | Cocina o administración |
| Foto de niños con uniforme | Sección de celebraciones | Si son niños reales, se necesita autorización de sus acudientes | Marketing |

### Faltantes (no aparecen en el sitio)

| Dato | Para qué | A quién pedirlo |
|---|---|---|
| Zona, horario, costo y pedido mínimo de domicilios | Crear `/domicilios/` | Administración |
| Dirección completa, por ejemplo "Km 2 vía Chía – Cajicá" | Completar la dirección. "Chía Cajicá" es una combinación frecuente en las búsquedas | Administración |
| URL de TikTok | Mostrar el ícono, hoy oculto | Marketing |
| Correo de contacto | Footer y ubicación | Administración |
| Lista real de tortas y postres, con precio | El menú solo tiene 2 productos y la home promociona cheesecakes que no están en él. Permitiría crear `/reposteria/` | Cocina |
| Descripción de 21 productos, casi todos bebidas | Menú más completo | Marketing |
| Si el pan es de masa madre | Retiré esa frase de la descripción de la home porque el menú no la respalda | Cocina |
| Si todavía se vende delicatessen (mermeladas, miel, quesos, vinos) | Definir a dónde llevan 19 direcciones antiguas, que hoy van al menú | Administración |
| Condiciones para mascotas: zonas permitidas, correa, tamaño | Completar `/pet-friendly/` | Administración |
| Logo en formato vectorial (SVG) | Ícono nítido en cualquier tamaño | Quien diseñó el logo |

### Cambios que faltan en el sitio

No se han hecho. Los tres primeros necesitan una decisión.

| Cambio | Situación actual | Dónde se hace |
|---|---|---|
| Unificar los botones "Reservar" | El de celebraciones, en la home, baja a la ubicación. El de ubicación abre WhatsApp. Propuesta: que ambos abran WhatsApp | `src/pages/index.astro` |
| Retirar fotos originales sin uso | Unos 51 MB: carpeta `BukeFavorites`, `favorites_soup.jpeg`, las tres `hero-*.jpg` y `Pets/Contraluz - Comodin.jpg`. No afectan la velocidad del sitio. Hay que guardar una copia antes | `src/images/` |
| Definir si se usa `LogoBukeBeige.png` | Está solo en el equipo local, fuera del repositorio. El footer usa la versión recortada | `src/images/` |
| Quitar el permiso del túnel de pruebas | Sigue autorizado `red-mole-10.loca.lt`. Solo afecta al servidor de desarrollo | `astro.config.mjs` |
| Revisar las alertas de `npm audit` | El 17 de diciembre había 12: 2 críticas, 5 altas, 4 moderadas y 1 baja. No se han analizado ni corregido | `package.json` |
| Probar las redirecciones y cabeceras en Vercel | Solo se comprobaron en el equipo local | Sección B, paso 3 |
| Validar los datos estructurados | Falta pasarlos por la Prueba de resultados enriquecidos de Google | Con el sitio publicado |

### Guía para las fotos (marketing)

Faltan fotos de 65 de los 117 productos. Las de desayunos y almuerzos son las más urgentes, porque esas páginas hoy muestran dibujos provisionales.

| Uso | Forma | Tamaño mínimo | Peso del archivo final |
|---|---|---|---|
| Producto del menú | Horizontal 4:3, fondo blanco | 1200 × 900 px | Hasta 120 KB |
| Favoritos de la home | Vertical 9:16 | 1200 × 2133 px | Hasta 300 KB |
| Hero y ambiente | Vertical u horizontal | 1600 px en el lado largo | Hasta 400 KB |
| Compartir en redes | Horizontal | 1200 × 630 px | Hasta 200 KB |

- **Nombre del archivo:** en minúsculas, sin tildes ni espacios, y que diga qué se ve. Por ejemplo, `caldo-de-costilla-buke.webp`, no `IMG_3088.jpg`.
- **Fotos del menú:** conserva el nombre del producto. Se guardan en `assets-originales/menu/` y se procesan con `npm run menu`.
- **Texto alternativo:** una frase que describa lo que se ve. Por ejemplo, "Caldo de costilla servido con pan y cilantro". No hace falta repetir "Buke" ni "Chía" en todas.
- **Fotos reales del local:** son las que más ayudan en el sitio y en Google. Conviene reemplazar las provisionales del hero y de celebraciones.

## B. Acciones fuera del código

### 1. Antes de publicar la rama

1. En Vercel, entra a Settings → Environment Variables.
2. Crea `PUBLIC_ALLOW_INDEXING` con el valor `false` para Production y Preview.

Sin esa variable, el despliegue de producción se detiene a propósito y sigue en línea la versión anterior.

### 2. Proteger el correo (antes de tocar el dominio)

El correo `@panaderiabuke.com` llega hoy al mismo servidor del sitio anterior. Si se usa:

1. En el DNS, crea un registro A `mail` hacia `190.8.176.126`.
2. Cambia el registro MX de `panaderiabuke.com` a `mail.panaderiabuke.com`.
3. Espera a que se propague. Luego envía y recibe un correo de prueba.
4. Conserva el hosting actual mientras se use ese correo.

Confirma los pasos con Colombia Hosting, que administra el DNS y el correo.

### 3. Día del cambio de dominio

1. Haz una copia completa del WordPress: archivos y base de datos.
2. En Vercel, agrega `www.panaderiabuke.com` como dominio principal y `panaderiabuke.com` con redirección hacia él.
3. En el DNS, crea los registros que indique Vercel. No cambies los de correo.
4. Cambia `PUBLIC_ALLOW_INDEXING` a `true` en Production y **vuelve a desplegar**. La variable solo se aplica al construir el sitio.
5. Comprueba:
   - `www.panaderiabuke.com/robots.txt` dice `Allow: /`.
   - `www.panaderiabuke.com/contactenos/` lleva a `/ubicacion/`.
   - `bk-project-chi.vercel.app` envía la cabecera `X-Robots-Tag: noindex`.

### 4. Google Search Console

1. Crea una propiedad de tipo **Dominio** para `panaderiabuke.com` y verifícala con un registro TXT en el DNS.
2. Si la agencia anterior ya tiene una, pide acceso de propietario. Hazlo antes del cambio y descarga el informe de rendimiento de los últimos 16 meses: dice qué páginas y búsquedas traen visitas hoy.
3. El día del cambio, envía `https://www.panaderiabuke.com/sitemap-index.xml`.
4. Con "Inspección de URLs", solicita la indexación de la home, `/menu/`, `/desayunos/`, `/almuerzos/`, `/pan-artesanal/`, `/ubicacion/` y `/pet-friendly/`.
5. Revisa cada semana, durante 4 a 6 semanas, los informes de páginas indexadas, errores 404 y redirecciones. Es normal ver variaciones al principio.

### 5. Google Business Profile

Es lo que más influye en el mapa y en las búsquedas cercanas.

- **Nombre:** idéntico al del sitio. No agregues palabras como "panadería en Chía" si no son parte del nombre real.
- **Categoría principal:** Panadería. **Secundarias:** Cafetería y Restaurante de desayunos, si describen el negocio.
- **Dirección, teléfono y horario:** iguales a los del sitio. Agrega horarios especiales para festivos y fin de año.
- **Sitio web:** `https://www.panaderiabuke.com/`. **Menú:** `https://www.panaderiabuke.com/menu/`.
- **Pedidos y reservas:** el enlace de WhatsApp del sitio, donde el perfil lo permita.
- **Atributos:** mascotas, terraza, parqueadero gratis, domicilios. Marca solo los que sean ciertos.
- **Descripción:** hasta 750 caracteres, con lo que se ofrece y la zona.
- **Fotos:** reales, de fachada, interior, productos y equipo. Sube algunas nuevas cada mes.
- **Publicaciones:** una por semana o cada quince días, con novedades o productos de temporada.
- **Reseñas:** pídelas con el enlace directo del perfil, por ejemplo con un código QR en la caja. No ofrezcas descuentos a cambio, porque Google lo prohíbe. Responde todas, también las negativas.

### 6. Otros perfiles

- **Bing Webmaster Tools:** permite importar la propiedad desde Search Console.
- **Apple Business Connect:** reclama el negocio para aparecer bien en Apple Maps.
- **Instagram, Facebook, TripAdvisor, Wanderlog, Rappi y otros donde esté Buke:** usa el mismo nombre, dirección, teléfono y enlace al sitio.

### 7. Qué conservar del sitio anterior

- **Textos:** las páginas de desayunos, pan artesanal y "Nosotros" tienen contenido propio que puede servir. Guarda una copia.
- **Fotos reales:** la galería del local y del equipo.
- **Cuándo apagarlo:** cuando el dominio ya apunte a Vercel, las redirecciones funcionen y el correo esté a salvo. Conserva la copia al menos 6 meses.
- **Redirecciones:** déjalas activas como mínimo un año. No cuestan nada, así que lo mejor es no quitarlas.
