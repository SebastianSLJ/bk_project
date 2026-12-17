# Plan SEO de Buke (Fase 1)

Fecha: 17 de diciembre de 2026. Estado: **aprobado e implementado** el 17 de diciembre de 2026, salvo `/domicilios/`, que sigue en espera. Se aprobó `www` como dominio principal y WhatsApp como destino de "Domicilios". El resultado está en `SEO_REPORT.md` y lo que falta, en `SEO_PENDIENTES.md`.

## Recomendación

Pasar de 2 a 7 páginas, más `/domicilios/` cuando haya información real del servicio. `/desayunos/`, `/almuerzos/` y `/pan-artesanal/` conservan la URL exacta que ya tienen en el sitio anterior, así que no necesitan redirección.

## 1. Estructura de URLs

### Opciones

| Opción | Páginas | A favor | En contra |
|---|---|---|---|
| A. Dejarlo como está | `/`, `/menu/` | Ningún trabajo de diseño | Se pierden las páginas de desayunos, almuerzos y pan que hoy existen |
| **B. Recomendada** | A + `/desayunos/`, `/almuerzos/`, `/pan-artesanal/`, `/ubicacion/`, `/pet-friendly/` | Una página por intención, con contenido que ya existe | Hay que mantener unos pocos textos de introducción |
| C. Todo en la home | `/` | Simple | Una sola página compite por todo |

### Páginas de la opción B

| URL | Qué busca la persona | Qué se reutiliza | Costo de diseño |
|---|---|---|---|
| `/` | Conocer el negocio; panadería o café en Chía | Todo lo actual | Una línea nueva sobre el título (D1) |
| `/menu/` | Ver carta y precios | Todo lo actual | Ninguno |
| `/desayunos/` | Dónde desayunar en Chía | Encabezado de `/menu` y tarjetas de producto, sin los panes que ya están en `/pan-artesanal/` | Bajo: un párrafo nuevo |
| `/almuerzos/` | Dónde almorzar en Chía | Igual, con los platos fuertes de "Tarde" | Bajo |
| `/pan-artesanal/` | Comprar pan artesanal | Igual, con la categoría Panadería | Bajo |
| `/ubicacion/` | Llegar, horario, parqueadero, teléfono | Sección "Encuéntranos" | Bajo |
| `/pet-friendly/` | A dónde ir con la mascota | Sección de mascotas con su carrusel | Bajo: necesita 2 o 3 datos más |
| `/domicilios/` | Pedir a domicilio | Botones y estilos actuales | **En espera:** falta zona, horario, costo y pedido mínimo |

No son páginas "doorway": cada una muestra productos o información distintos y ninguna repite contenido cambiando el barrio.

### Páginas que no recomiendo ahora

- **`/vacantes/`:** no hay vacantes ni textos en el proyecto.
- **`/reposteria/`:** solo hay dos productos. Vale la pena cuando el menú incluya las tortas y postres reales.
- **`/cafe/`:** la home y el menú cubren esa búsqueda por ahora.
- **`/nosotros/`:** falta la historia verificada del negocio. La del sitio anterior tiene datos viejos, como "más de seis años".

### Formato de las URLs

Con barra final (`/menu/`). Es lo que usa el sitio anterior y lo que Astro genera.

## 2. Palabras clave y metadatos

Las palabras clave son **hipótesis por validar** en Search Console o Keyword Planner. No tengo volúmenes de búsqueda. Las marcadas con ✓ aparecen en el autocompletado de Google para Colombia, lo que indica que la gente las escribe, pero no cuánto.

| Página | Principal | Secundarias |
|---|---|---|
| `/` | panadería en Chía ✓ | café en Chía ✓, panadería buke horario ✓, buke chía ✓, buke artesanos del pan ✓, brunch chía ✓ |
| `/menu/` | buke chía menú ✓ | buke panadería menú ✓ |
| `/desayunos/` | desayunos en Chía ✓ | desayunos chía cajicá ✓, brunch chía cajicá ✓ |
| `/almuerzos/` | almuerzos chía ✓ | almuerzos caseros chía ✓ |
| `/pan-artesanal/` | pan artesanal chía ✓ | panadería artesanal cajicá ✓ |
| `/ubicacion/` | buke chía horario ✓ | teléfono buke chía ✓, panadería cerca a fontanar ✓ |
| `/pet-friendly/` | pet friendly chía ✓ | restaurantes pet friendly chía ✓, lugares pet friendly chía ✓ |
| `/domicilios/` | desayunos en chía a domicilio ✓ | desayunos chía domicilios ✓ |

Lo que muestra el autocompletado:

- **"Chía Cajicá" es muy frecuente.** Conviene mencionar "vía Chía – Cajicá" donde describa la ubicación real.
- **"Panadería domicilio chía" no devolvió sugerencias.** "Domicilios chía" mezcla licores, pollo y supermercados. El enfoque más claro es "desayunos a domicilio".
- **Tortas y postres tienen muchas variantes** ("tortas en chía a domicilio", "mejores postres en chía"). Es una oportunidad si se completa el menú de repostería.
- **"Desayunos sorpresa" es otro producto.** Solo conviene usarlo si Buke lo vende.

### Title, description y h1

Los títulos tienen hasta 51 caracteres y las descripciones, entre 141 y 152.

| Página | Title | Meta description | h1 |
|---|---|---|---|
| `/` | Panadería y café en Chía \| Bukë, artesanos del pan | Pan artesanal recién horneado, desayunos, almuerzos, café y repostería en Chía. Ven con tu mascota, parquea gratis o pide a domicilio por WhatsApp. | Ver D1 |
| `/menu/` | Menú de Bukë con precios \| Panadería y café en Chía | Consulta el menú de Bukë con precios: panadería artesanal, desayunos, almuerzos, café y postres. Visítanos en Chía o pide a domicilio por WhatsApp. | Menú de Bukë |
| `/desayunos/` | Desayunos en Chía, caseros y recién hechos \| Bukë | Huevos rancheros, calentado, caldo de costilla, changua, tamales y pancakes con pan recién horneado. Desayuna en Bukë, en Chía, desde las 7:00 a.m. | Desayunos en Chía |
| `/almuerzos/` | Almuerzos caseros en Chía \| Bukë | Lasaña casera, cremas, quiche, hamburguesa, choripán y sánduches para almorzar en Chía sin afán. Mira los platos y precios de Bukë y ven cuando quieras. | Almuerzos en Chía |
| `/pan-artesanal/` | Pan artesanal en Chía, horneado a diario \| Bukë | Pan de granja, baguette, croissant de almendra, pandebono, almojábana y más de 30 productos de panadería artesanal, horneados a diario en Bukë, Chía. | Pan artesanal en Chía |
| `/ubicacion/` | Cómo llegar a Bukë en Chía: horarios y parqueadero | Estamos en el Km 2, Chía, Cundinamarca, cerca del C.C. Fontanar. Abrimos todos los días desde las 7:00 a.m. y tenemos parqueadero gratis. Mira el mapa. | Cómo llegar a Bukë |
| `/pet-friendly/` | Café y panadería pet friendly en Chía \| Bukë | Ven con tu mascota a Bukë: terraza al aire libre, agua y snacks especiales para consentirla mientras disfrutas un desayuno o un café en Chía. | Café pet friendly en Chía |
| `/domicilios/` (en espera) | Domicilios de panadería y desayunos en Chía \| Bukë | Pide pan artesanal, desayunos, almuerzos y café a domicilio en Chía. Escríbenos por WhatsApp y llevamos tus favoritos de Bukë hasta tu casa u oficina. | Domicilios en Chía |

## 3. Nombre de marca

| Uso | Propuesta |
|---|---|
| Títulos y textos | **Bukë** |
| `name` en datos estructurados | El nombre exacto del perfil de Google. Los indicios apuntan a **"Bukë - Artesanos del Pan"** |
| `alternateName` | Buke, Panadería Bukë, Panadería Buke |

El nombre probable sale del schema y del mapa del sitio anterior, y de un directorio externo que lo muestra como "Buke - Artisan Bread". Hay que confirmarlo en el perfil.

## 4. Redirecciones 301

De las 39 URLs del sitemap anterior, 4 se conservan y 35 se redirigen.

| URL anterior | Destino | Por qué |
|---|---|---|
| `/`, `/desayunos/`, `/almuerzos/`, `/pan-artesanal/` | Sin cambio | Misma intención en la misma URL |
| `/contactenos/` | `/ubicacion/` | Dirección, horario y teléfono |
| `/acerca-de/` | `/` | Habla del negocio y no hay página equivalente |
| `/resposteria/` | `/menu/#reposteria` | Categoría equivalente. Pasaría a `/reposteria/` si se crea |
| `/cafe-amor-perfecto/`, `/cafete-y-otras-bebidas/`, `/otras-bebidas/` | `/menu/#bebidas` | Café y bebidas están en esa categoría |
| `/te-negro/`, `/te-verde/`, `/te-blanco/`, `/te-rojo/`, `/te-frio/`, `/te-el-alma/`, `/infusion-de-te/`, `/roobios/` | `/menu/#bebidas` | El menú actual ofrece té e infusiones |
| `/masas/` | `/pan-artesanal/` | Incluye la masa para pizza |
| `/quiches-de-siay/` | `/almuerzos/` | Incluye el quiche |
| `/delicatessen/`, `/mermeladas/`, `/miel/`, `/miel-del-bosque-seco/`, `/conservas/`, `/conservas-del-patio/`, `/dulces-fruttelo/`, `/granola/`, `/chocolate/`, `/salsas-picantes/`, `/aceites-pimienta/`, `/quesos/`, `/quesos-del-vecchio/`, `/huevos/`, `/huevos-pastoreo/`, `/vinos/`, `/vinos-2/`, `/accesorios-vinos/`, `/accesorios-para-te/` | `/menu/` | Es la página más cercana. Depende de si aún se venden (pregunta 6) |

- Google ignora la parte `#bebidas`, pero sirve para que la persona llegue a la pestaña correcta.
- Google puede tratar las redirecciones de delicatessen como "página no encontrada", porque el menú no menciona esos productos. No perjudica al resto del sitio.
- Irán en `vercel.json` con `"statusCode": 301`. La opción `permanent` de Vercel devuelve 308, que Google trata igual.
- Si se aprueba la opción A, los destinos que son páginas nuevas pasan a la pestaña del menú o a la sección de la home que corresponda.

## 5. Cambios visibles que necesitan aprobación

| # | Cambio | Propuesta que menos altera el diseño |
|---|---|---|
| D1 | h1 de la home | Conservar el título grande y agregar encima, dentro del mismo h1, una línea pequeña: "Panadería y café en Chía". Usa el estilo que ya tiene la línea "¡Nuestro arte es provocar!" de `/menu` |
| D2 | h1 del menú | Cambiar "Nuestro Menú" por "Menú de Bukë", con el mismo estilo |
| D3 | Contraste | Oscurecer levemente los textos secundarios: `ink/50` a `ink/80` pasan a `ink/85`, y el terracota de textos pequeños pasa de `#a85f43` a `#964f35` |
| D4 | Enlaces a las páginas nuevas | Agregarlos en el footer, en el menú desplegable y como un enlace de texto en las secciones relacionadas |
| D5 | Teléfono | Mostrarlo en el footer y en la ubicación. El espacio del footer ya existe, pero está vacío |
| D6 | Redes sin enlace real | Ocultar TikTok hasta tener su URL |
| D7 | Página 404 | Nueva, con el mismo encabezado, footer y estilos |

**Mapa:** recomiendo dejarlo como está. Ya es diferido y no pesa en la carga inicial. Cambiarlo por una imagen con clic alteraría el diseño sin una mejora medible en esa carga.

## 6. Riesgos

| Riesgo | Cómo se controla |
|---|---|
| **El correo del dominio deja de funcionar** al pasar el DNS a Vercel | Antes del cambio: crear `mail.panaderiabuke.com` hacia el servidor actual, apuntar ahí el MX y mantener activo el hosting mientras se use ese correo |
| Baja temporal de posiciones tras la migración | Conservar `www` y las URLs principales, aplicar los 301 y vigilar Search Console entre 4 y 6 semanas |
| Publicar con `noindex` por accidente | El build de producción fallará si encuentra `noindex` en páginas indexables o si la variable no está definida |
| Se apaga WordPress y se pierden textos o fotos | Hacer una copia completa antes de cambiar el DNS |
| Rich results de menú | Google no garantiza un resultado especial para `Menu`. Sirve para describir el negocio, sin prometer más |

## 7. Decisiones pendientes

### Bloquean la Fase 2

1. **¿Apruebas la opción B y los cambios D1 a D7?**
2. **¿Dominio principal con `www`?** Recomiendo `www.panaderiabuke.com`, porque es la versión que Google ya tiene indexada. Sin `www` también funcionaría, redirigiendo hacia ella.
3. **¿Cuál es el WhatsApp correcto?** 321 985 1910 (sitio nuevo) o 316 455 8816 (sitio anterior). ¿Y qué número se usa para llamadas?
4. **¿A dónde lleva "Domicilios"?** Propongo WhatsApp con el mensaje que ya existe, salvo que haya Rappi u otra plataforma.
5. **Cambios locales sin commit** (logo del footer y foto de mascota): ¿los guardas tú en `dev` o los incluyo en un commit separado de esta rama? Voy a editar `Footer.astro`, que ya tiene cambios tuyos.

### No bloquean, pero cambian el resultado

6. ¿Todavía venden delicatessen (mermeladas, miel, quesos, vinos)?
7. ¿Cuál es el nombre exacto en el perfil de Google, y qué punto marca el mapa?
8. ¿Cuál es la referencia de llegada correcta: 200 m antes de Fontanar o 50 m después del puente de Tres Esquinas?
9. ¿El pan es de masa madre? Si no hay confirmación, retiro esa frase de la descripción.
10. ¿El sánduche de jamón y queso cuesta $32.600?
11. ¿Se usan correos `@panaderiabuke.com`?
12. Domicilios: zona, horario, costo y pedido mínimo.
13. URL de TikTok y correo de contacto.
14. Acceso a Search Console del sitio anterior, para saber qué páginas reciben visitas.

### Fuentes tipográficas

Las alojaré en el proyecto como archivos `.woff2`, sin instalar dependencias. Son las mismas fuentes, así que el sitio se ve igual. La única dependencia nueva es `@astrojs/sitemap`, que es oficial.
