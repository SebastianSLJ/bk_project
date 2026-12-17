# Auditoría SEO de Buke (Fase 0)

Fecha: 17 de diciembre de 2026. Se auditó la rama `dev` con los cambios locales sin commit (logo del footer y foto nueva de mascota). No se modificó ningún archivo del sitio.

## Resumen

- La base es buena: sitio estático, menú en HTML real, casi sin JavaScript y textos `alt` descriptivos.
- Falta casi toda la capa técnica de SEO: canonical, Open Graph, datos estructurados, sitemap, robots.txt, favicon y página 404.
- El botón "Domicilios" no lleva a ninguna parte, y es una de las tres acciones que más importan.
- El sitio anterior tiene 39 URLs en su sitemap, con títulos optimizados en octubre de 2026. Sin redirecciones, 38 de ellas darían error 404.
- El correo `@panaderiabuke.com` puede dejar de funcionar al cambiar el DNS a Vercel (problema C4).
- Hay datos del negocio que no coinciden entre el sitio nuevo y el anterior: WhatsApp, referencia de llegada y coordenadas.

## 1. Inventario

| Elemento | Detalle |
|---|---|
| Stack | Astro 5.18.2, Tailwind 4 (`@tailwindcss/vite`), TypeScript. Sin integraciones de Astro |
| Páginas | `/` (`src/pages/index.astro`) y `/menu` (`src/pages/menu.astro`) |
| `<head>` | Solo en `src/layouts/Layout.astro:10-22`, con props `title` y `description` sin tipar |
| Encabezado | Duplicado en `index.astro:99-143` y en `menu.astro`, cada uno con su menú desplegable |
| Componentes | Footer, PetFriendly, BouquetsCatalogo, ProductCard, WhatsAppButton |
| Configuración | `astro.config.mjs` sin `site`. No existen `vercel.json`, README ni CLAUDE.md |
| Despliegue | Vercel, estático |

## 2. Metadatos y encabezados

| | `/` | `/menu` |
|---|---|---|
| Title | Bukë \| Panadería, café y repostería en Chía | Menú \| Bukë, artesanos del pan |
| Description | Pan de masa madre, café y repostería hechos cada día. Reserva tu mesa o pide para llevar. | Explora el menú de Bukë: panadería artesanal, desayunos, almuerzos, café y postres. |
| Canonical | No | No |
| h1 | Uno: "Sabores Artesanales, Para Disfrutar Todos los Días." | Uno: "Nuestro Menú" |
| h2 / h3 | 6 / 12, orden correcto | 5 / 213, orden correcto |
| Open Graph / Twitter | No | No |
| `lang` | `es` | `es` |
| Robots | No | No |
| Datos estructurados | No | No |

Ninguno de los dos h1 dice qué es el negocio ni dónde queda. La descripción de la home promete "masa madre", pero ningún producto del menú la menciona: hay que confirmar que sea cierto.

## 3. Imágenes y video

- **Video:** no hay.
- **Formato:** todas se sirven en WebP, con ancho, alto y `alt`. En `/menu`, 88 imágenes tienen `alt` vacío: son el dibujo provisional y es correcto.
- **Sin tamaños adaptados (`widths`/`sizes`):** logo del encabezado, las tres fotos del hero y las tres de celebraciones. El celular descarga la imagen completa.

| Imagen | Peso servido | Dónde |
|---|---|---|
| Fachada (hero) | 207 KB | `index.astro:195` |
| Panaderos (hero) | 113 KB | `index.astro:194` |
| Croissants (hero) | 65 KB | `index.astro:196` |
| Celebraciones (tres fotos) | 241, 331 y 310 KB | `index.astro:320-328` |
| Logo, 1016 px para mostrarlo a 80 px | 33 KB | `index.astro:139` y `menu.astro` |

- **Elemento LCP de la home:** es el párrafo del hero (`index.astro:154`), no una foto. Se retrasa sobre todo por Google Fonts y el CSS.
- **Elemento LCP de `/menu`:** es la foto del primer producto, que hoy carga con `lazy` (`ProductCard.astro:29`).
- **Prioridades:** dos fotos visibles del hero cargan con `lazy`, mientras la primera foto de mascotas, mucho más abajo, carga con `eager` (`PetFriendly.astro:72`).
- **Fotos por llegar:** 65 de 117 productos no tienen foto.
- **Originales sin uso en el repositorio:** `src/images/BukeFavorites/` (unos 43 MB), `favorites_soup.jpeg` (8 MB), `hero-cafe.jpg`, `hero-croissant.jpg`, `hero-main.jpg` y `47C.png`. No afectan al sitio publicado.

## 4. Fuentes

Dos familias desde Google Fonts: Bricolage Grotesque (variable, 500 a 800) y DM Sans (400, 500 y 700). Usan `display=swap`, pero la hoja de estilos externa bloquea el primer render (`Layout.astro:18`). Pesan unos 112 KB en la home y no tienen `preload`.

## 5. JavaScript y animaciones

- No hay frameworks ni hidratación. Son unos 5 KB de scripts en la home y 1,4 KB en `/menu`. El TBT medido es 0 ms.
- El carrusel de mascotas anima con `transform` y se detiene cuando no está a la vista.
- `prefers-reduced-motion` se respeta en la cinta superior, el carrusel, los ramos y el botón de WhatsApp.
- `BouquetsCatalogo.astro` envía al navegador un comentario HTML técnico largo, repetido en cada ramo.
- `/menu` pesa 333 KB en HTML (26 KB comprimido) porque cada producto se repite en todas sus categorías: 117 productos generan 206 tarjetas.

## 6. Datos del negocio

| Dato | Sitio nuevo | Sitio anterior | Estado |
|---|---|---|---|
| Nombre | Bukë, Bukë Chía | Panadería Bukë; en el schema, "Bukë - Artesanos del Pan" | Decidir |
| Dirección | Km 2, Chía, Cundinamarca | Kilómetro 2 vía Chía – Cajicá | Compatibles; la anterior es más completa |
| Referencia | 200 m antes del C.C. Fontanar | 50 m después del puente peatonal de Tres Esquinas, costado oriental | **Distintas** |
| Coordenadas | 4.880111, -74.037445 | 4.8805974, -74.0375361 | **A unos 55 m** |
| Teléfono | No aparece | 321 985 1910 | Falta en el nuevo |
| WhatsApp | 321 985 1910 | 316 455 8816 | **Distintos** |
| Horario | L-J 7-7, V-S 7-8, D y festivos 7-7 | Igual | Consistente |
| Facebook | `#` (`footer.ts:75`) | facebook.com/panaderiabuke | Recuperable |
| Instagram | `#` (`footer.ts:76`) | instagram.com/panaderiabuke | Recuperable |
| TikTok | `#` (`footer.ts:77`) | No aparece | Falta |
| Correo | Vacío | No aparece | Falta |

Un directorio externo, Wanderlog, muestra el negocio como "Buke - Artisan Bread", Km 2, Chía, +57 321 9851910 y el mismo horario. Es un indicio, no reemplaza revisar el perfil de Google.

En el código, la dirección y el horario están escritos dos veces: en `index.astro:71-82` y en `footer.ts:82-93`. La copia del footer no se muestra en ninguna parte.

## 7. Menú

- Es texto HTML indexable. Sale de `data-source/productos.csv`, que un script convierte en `src/data/productos.json`.
- Hay 117 productos con precio, entre $3.100 y $35.000. 21 no tienen descripción.

| Categoría | Productos |
|---|---|
| Panadería | 35 |
| Desayuno | 62 |
| Tarde | 64 |
| Bebidas | 43 |
| Repostería | 2 |

- Las cinco categorías comparten una sola URL y se alternan con `#`. Google no posiciona cada `#` por separado, así que "Desayunos" no tiene página propia.
- **Repostería solo tiene dos productos.** El sitio anterior listaba once, entre ellos cheesecake, tiramisú y pies. El cheesecake aparece como favorito en la home, pero no está en el menú.
- **Precio por revisar:** "Sánduche de jamón y queso" cuesta $32.600 y el de pavo, cerdo ahumado o roast beef, $19.500. Podría ser un error en el CSV.

## 8. Sitio anterior (panaderiabuke.com)

- WordPress con Rank Math, en Colombia Hosting. El dominio sin `www` redirige con 301 a **`https://www.panaderiabuke.com`**, que es la versión canónica de todas las páginas.
- `robots.txt` permite rastrear. El sitemap es `/sitemap_index.xml`. No hay entradas de blog.
- `/menu` y `/ubicacion` no existen allá (404).
- Las páginas internas con `http://www` responden 200 sin pasar a https. Vercel lo corrige por defecto.
- Otras páginas (`/about/`, `/contact/`, `/services/`, las de reservas) responden 200 con `noindex`. No necesitan redirección.

### Las 39 URLs del sitemap

Todas responden 200, son indexables y tienen canonical a sí mismas.

| URL | Title (sin el sufijo de marca) | Actualizada |
|---|---|---|
| `/` | Pan artesanal y desayunos en Chía – Cajicá | 2026 |
| `/contactenos/` | Contacto y domicilios | 2026 |
| `/acerca-de/` | Nosotros | 2026 |
| `/pan-artesanal/` | Pan artesanal en Chía – Cajicá | 2026 |
| `/desayunos/` | Desayunos todo el día en Chía | 2026 |
| `/almuerzos/` | Almuerzos en Chía – Cajicá | 2026 |
| `/resposteria/` (sic) | Repostería artesanal en Chía | 2026 |
| `/cafe-amor-perfecto/` | Café en Chía – Cajicá | 2026 |
| `/masas/` | Masas para pizza y pandebono | 2026 |
| `/delicatessen/` | Delicatessen y productos de la región | 2026 |
| `/mermeladas/`, `/miel/`, `/conservas/`, `/granola/`, `/chocolate/`, `/salsas-picantes/`, `/quesos/`, `/huevos-pastoreo/` | Una página por producto de delicatessen | 2026 |
| `/huevos/`, `/vinos/`, `/vinos-2/`, `/accesorios-vinos/`, `/quiches-de-siay/`, `/quesos-del-vecchio/`, `/miel-del-bosque-seco/`, `/dulces-fruttelo/`, `/conservas-del-patio/`, `/aceites-pimienta/` | Páginas antiguas de producto | 2019 |
| `/te-negro/`, `/te-verde/`, `/te-blanco/`, `/te-rojo/`, `/te-frio/`, `/te-el-alma/`, `/infusion-de-te/`, `/roobios/`, `/accesorios-para-te/`, `/otras-bebidas/`, `/cafete-y-otras-bebidas/` | Páginas antiguas de té y bebidas | 2019 |

No hay acceso a Search Console, así que no se sabe cuáles reciben visitas. Ese dato ordenaría las prioridades de la migración.

## 9. Línea base

- `npm run build`: sin errores, 2 páginas.
- `npx astro check`: **25 errores que ya existían.** 19 vienen de un `<div>` sin cerrar en `Footer.astro:45`, 4 de tipos en `menu.astro` y 2 de fotos con extensión `.JPG` en `petfriendly.ts`.

Lighthouse 12.8.2 en móvil, sobre `astro preview` con el build de producción. No hay Chrome instalado, así que se usó Edge 159. Son tres corridas por página y se reporta la mediana.

| Página | Performance | Accesibilidad | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 75 (74-78) | 96 | 96 | 100 | 5,6 s (5,0-5,8) | 0,045 | 0 ms |
| `/menu/` | 85 (85-92) | 96 | 96 | 100 | 3,5 s (3,2-3,6) | 0,001 | 0 ms |

Archivos: `lighthouse-antes.json` (home) y `lighthouse-antes-menu.json`.

- El SEO de 100 solo indica que se cumplen revisiones básicas. Lighthouse no exige canonical, schema ni sitemap.
- Son datos de laboratorio, no de visitantes reales.

## 10. Problemas priorizados

### Crítico

| # | Problema | Dónde |
|---|---|---|
| C1 | "Domicilios" apunta a `#` en el hero y en el encabezado. El del encabezado, además, se anuncia como "Ver menú" a lectores de pantalla | `index.astro:86`, `index.astro:141` |
| C2 | No hay redirecciones para las 38 URLs internas del sitio anterior | Falta `vercel.json` |
| C3 | El WhatsApp no coincide con el del sitio anterior, y un comentario del código lo llama "placeholder" | `contacto.ts:3`, `footer.ts:85` |
| C4 | El correo del dominio se recibe en el mismo servidor del sitio actual (el registro MX apunta a `panaderiabuke.com`). Si el dominio pasa a Vercel sin ajustar el MX, se dejan de recibir correos | DNS |

### Alto

| # | Problema | Dónde |
|---|---|---|
| A1 | Sin canonical ni `site`. `/menu` y `/menu/` responden 200 con el mismo contenido | `Layout.astro:10`, `astro.config.mjs` |
| A2 | El staging es indexable: no envía `noindex` y no tiene robots.txt | `Layout.astro`, Vercel |
| A3 | Sin datos estructurados. El sitio anterior sí los tiene | `Layout.astro` |
| A4 | Sin Open Graph: al compartir por WhatsApp no sale imagen | `Layout.astro` |
| A5 | Sin sitemap ni robots.txt | `astro.config.mjs` |
| A6 | Los h1 no dicen qué es Buke ni dónde está | `index.astro:149`, `menu.astro:139` |
| A7 | Desayunos, almuerzos y pan artesanal pierden la página propia que hoy tienen | Arquitectura |
| A8 | LCP de 5,6 s en la home por fuentes externas e imágenes sin adaptar | `Layout.astro:18`, `index.astro:194-196` |
| A9 | Enlaces a redes en `#` | `footer.ts:75-77` |
| A10 | Referencia de llegada y coordenadas distintas a las del sitio anterior | `index.astro:74`, `contacto.ts:6` |

### Medio

| # | Problema | Dónde |
|---|---|---|
| M1 | Sin página 404 propia: Vercel muestra texto plano | Falta `src/pages/404.astro` |
| M2 | Sin favicon: causa el error de consola que baja Best Practices | `public/` |
| M3 | Contraste insuficiente en textos secundarios: entre 2,3 y 4,3, cuando el mínimo es 4,5 | `text-ink/50`, `/70`, `/75`, `/80` y `text-clay` sobre el fondo crema |
| M4 | `<div>` sin cerrar en el footer | `Footer.astro:45` |
| M5 | "Masa madre" sin respaldo en el menú | `index.astro:98` |
| M6 | Repostería casi vacía y 21 productos sin descripción | `productos.csv` |
| M7 | La foto principal de `/menu` carga con `lazy` | `ProductCard.astro:29` |
| M8 | El teléfono no aparece en el sitio | `footer.ts:85` |
| M9 | "Reservar" en celebraciones lleva a la sección de ubicación, no a WhatsApp | `index.astro:297` |

### Bajo

| # | Problema | Dónde |
|---|---|---|
| B1 | `lang="es"` en lugar de `es-CO` | `Layout.astro:9` |
| B2 | El logo de la home apunta a `#` en lugar de `/` | `index.astro:138` |
| B3 | Comentarios técnicos enviados al navegador | `BouquetsCatalogo.astro` |
| B4 | Encabezado duplicado en dos páginas | `index.astro:99`, `menu.astro` |
| B5 | CSS sin uso (`.hero-arch-img`) | `index.astro:201-211` |
| B6 | Dominio temporal de pruebas en la configuración | `astro.config.mjs:7` |

El mapa de Google no es un problema: ya carga de forma diferida (`index.astro:380`) y no generó ninguna petición en la carga inicial medida.
