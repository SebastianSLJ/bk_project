# Reporte SEO de Buke

Fecha: 17 de diciembre de 2026. Rama: `seo/optimizacion`, sin push ni despliegue.

## Resumen

- El sitio pasó de 2 a 7 páginas indexables, más una página 404.
- El rendimiento móvil de la home subió de 75 a 98, y el contenido principal aparece en 2,4 s en lugar de 5,6 s.
- "Domicilios" ahora abre WhatsApp. Antes no llevaba a ninguna parte.
- Las 39 URLs del sitemap anterior tienen destino: 4 se conservan y 35 redirigen con 301.
- **Para publicar** hay que definir una variable en Vercel y proteger el correo del dominio. Los pasos están en `SEO_PENDIENTES.md`.

## Métricas

Lighthouse 12.8.2 en móvil, con Edge 159, sobre el build de producción servido en el equipo local. Son tres corridas por página y se reporta la mediana. Son datos de laboratorio, no de visitantes reales.

### Antes y después

| Métrica | Objetivo | Home antes | Home después | Menú antes | Menú después |
|---|---|---|---|---|---|
| Performance | ≥ 90 | 75 | **98** | 85 | **99** |
| Accesibilidad | ≥ 95 | 96 | **100** | 96 | **100** |
| Best Practices | ≥ 95 | 96 | **100** | 96 | **100** |
| SEO | 100 | 100 | **100** | 100 | **100** |
| LCP | ≤ 2,5 s | 5,6 s | **2,4 s** | 3,5 s | **2,1 s** |
| CLS | ≤ 0,1 | 0,045 | **0** | 0,001 | **0** |
| TBT | ≤ 200 ms | 0 ms | 26 ms | 0 ms | 18 ms |
| Peso de la carga | – | 988 KB | **388 KB** | 466 KB | **407 KB** |

### Páginas nuevas

| Página | Performance | Accesibilidad | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/desayunos/` | 100 | 100 | 100 | 100 | 1,5 s | 0 | 0 ms |
| `/almuerzos/` | 100 | 100 | 100 | 100 | 1,7 s | 0 | 0 ms |
| `/pan-artesanal/` | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms |
| `/ubicacion/` | 100 | 100 | 100 | 100 | 1,7 s | 0 | 0 ms |
| `/pet-friendly/` | 100 | 100 | 100 | 100 | 1,9 s | 0 | 0 ms |

- Se cumplen todos los objetivos. El LCP de la home es el más ajustado: 2,35 s frente a un límite de 2,5 s.
- El "después" se midió en modo producción. En staging la nota de SEO baja a propósito, porque las páginas llevan `noindex`.
- `/desayunos/` es liviana en parte porque todos sus platos muestran el dibujo provisional. Con fotos reales pesará más.
- Archivos: `lighthouse-antes.json`, `lighthouse-antes-menu.json`, `lighthouse-despues.json` y `lighthouse-despues-menu.json`.

## Qué cambió y por qué

| Bloque | Cambio | Para qué |
|---|---|---|
| Datos del negocio | Dirección, teléfono, horario y redes salen de `src/data/negocio.ts` | Que sean idénticos en todo el sitio |
| Configuración | Dominio con `www`, sitemap, robots.txt y barra final en las URLs | Una sola dirección por página |
| Control de indexación | `PUBLIC_ALLOW_INDEXING` y cabecera `noindex` en `*.vercel.app` | Que el staging no compita con el sitio real |
| `<head>` | Título y descripción únicos, canonical, Open Graph, favicons, `es-CO` | Resultados claros en Google y vista previa al compartir |
| Datos estructurados | Negocio, sitio web, rutas de navegación y menú con 117 productos | Que Google entienda qué es Buke, dónde está y qué vende |
| Páginas nuevas | Desayunos, almuerzos, pan artesanal, ubicación, pet friendly y 404 | Una página para cada búsqueda |
| Imágenes | AVIF y WebP en varios tamaños | El celular descarga solo lo que necesita |
| Fuentes | Alojadas en el sitio y precargadas: 77 KB en lugar de 112 KB | Texto visible más rápido y sin saltos |
| Mapa | Se pide al acercarse a él | Ahorra unos 450 KB a quien no llega hasta ahí |
| Migración | 35 redirecciones en `vercel.json` | Conservar lo que Google ya conoce |

También se corrigió:

- Tres textos alternativos describían comida, pero las fotos muestran personas.
- El nombre "Bukë" estaba escrito con dos codificaciones distintas. Ahora es una sola.
- Los 25 errores de `astro check` quedaron en cero, incluido un `<div>` sin cerrar en el footer.
- La home ya no promete "masa madre", porque el menú no lo respalda.

### Cambios visibles

- **Aprobados (D1 a D7):** línea "Panadería y café en Chía" sobre el título, "Menú de Bukë", textos secundarios un poco más oscuros, enlaces a las páginas nuevas, teléfono visible, TikTok oculto y página 404.
- **Pequeños ajustes que no estaban en esa lista:**
  - El footer dice "Km 2, Chía, Cundinamarca" en lugar de "Chía, Colombia".
  - "Viernes y Sábado" pasa a "Viernes y sábado", y lo mismo en los demás días.
  - "200mts antes de C.C Fontanar" pasa a "200 m antes del C.C. Fontanar".
  - El espacio del mapa muestra un fondo crema mientras carga.
  - En la home, los botones Panadería, Desayuno y Almuerzo llevan a sus páginas nuevas.

## Verificación

| Revisión | Resultado |
|---|---|
| `npm run build` y `npx astro check` | Sin errores ni advertencias |
| Título, descripción, h1, canonical, `og:image` e idioma | Correctos y únicos en las 8 páginas |
| Enlaces internos e imágenes | Ninguno roto; todas con `alt`, ancho y alto |
| JSON-LD | Válido. Los 117 productos coinciden en nombre y precio con lo visible |
| Redirecciones | 39 de 39 URLs antiguas llegan a una página que existe, con un salto como máximo |
| Modos de publicación | Staging bloquea a Google; producción lo permite; sin la variable, el despliegue se detiene |
| Aspecto | Capturas comparadas con el staging en celular y escritorio |

Cada build repite las revisiones principales con `scripts/verificar-seo.mjs` y se detiene si algo falla.

**Lo que no se pudo probar:** las redirecciones y cabeceras se comprobaron con el conversor de rutas de Vercel en el equipo local, no en un despliegue real. Los datos estructurados tampoco se han pasado por la Prueba de resultados enriquecidos de Google, que necesita una URL pública o pegar el código.

## Decisiones

- **`www` como dominio principal:** es la versión canónica del sitio anterior.
- **`/desayunos/`, `/almuerzos/` y `/pan-artesanal/` conservan su URL anterior:** no dependen de una redirección.
- **321 985 1910 para todo:** es el número que aparece en el sitio nuevo, en el anterior y en un directorio externo. El 316 455 8816 solo aparece en el sitio anterior.
- **Los platos de `/almuerzos/`** salen de la categoría "Tarde", sin desayunos ni postres. La lista de exclusiones está en `src/utils/menu.ts`.
- **Los festivos** solo aparecen en el texto visible. En Google se configuran como horarios especiales en el perfil del negocio.
- **Fuera por ahora:** `/domicilios/`, `/vacantes/`, `/reposteria/`, `/cafe/` y `/nosotros/`, por falta de información real.
- **Única dependencia nueva:** `@astrojs/sitemap`, oficial de Astro.

## Riesgos

| Riesgo | Qué hacer |
|---|---|
| El correo del dominio deja de funcionar al cambiar el DNS | Ajustar el MX antes, como se explica en `SEO_PENDIENTES.md` |
| Cambiar la variable de indexación sin volver a desplegar | El cambio solo se aplica en un despliegue nuevo |
| Variaciones de posición tras la migración | Vigilar Search Console entre 4 y 6 semanas |
| Google trata como error las redirecciones de delicatessen | Es posible, porque el menú no incluye esos productos. No afecta al resto |
| Teléfono, referencia o mapa incorrectos | Confirmarlos antes de publicar |
| La vista previa al compartir no muestra imagen en staging | La imagen apunta al dominio real. Funcionará cuando `www` esté en Vercel |

## Para revisar después

- "Reservar", en la sección de celebraciones, lleva a la ubicación. El otro botón "Reservar" abre WhatsApp. Convendría que ambos hicieran lo mismo.
- Hay unos 51 MB de fotos originales sin uso en `src/images/`. No afectan al sitio, solo al tamaño del repositorio.
- El logo `LogoBukeBeige.png` quedó sin agregar al repositorio porque ninguna página lo usa.
