// Prepara las fotos del menú: assets-originales/menu/<Categoria>/<foto> -> src/assets/menu/<categoria>/<id>.webp
// Encuadre uniforme: detecta el contorno de cada producto, lo escala para que quepa en la misma caja (CAJA_W x CAJA_H
// del lienzo 4:3 de ProductCard) y lo centra; lo que falte de foto se rellena con blanco, que ProductCard funde con el crema.
// Lee también subcarpetas (Bebidas/Bebidas/foto.png cuenta como Bebidas).
// Uso: npm run menu   (prepara las fotos y luego regenera productos.json)
//
// El nombre de salida es el id del producto (el nombre en kebab-case, igual que en productos.json):
//   "Pan de Yuca.png" -> pan-de-yuca.webp. Si el nombre de la foto no coincide con el del CSV, agrégalo a ALIAS.
// csv-to-json enlaza solo cada producto con src/assets/menu/*/<id>.webp; las fotos sin producto se avisan.
// src/assets/menu/ se genera completo en cada corrida: no edites a mano lo que hay ahí.
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, extname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = resolve(root, 'assets-originales/menu');
const OUT_DIR = resolve(root, 'src/assets/menu');

const OUT_W = 1200;
const OUT_H = 900; // 4:3, igual que la tarjeta del menú
const QUALITY = 92; // alta: Astro la vuelve a comprimir al generar cada tamaño (ver ProductCard)
// Tamaño del producto (sin contar la sombra), en fracción del lienzo. Todos ocupan la misma área aparente
// (raíz de ancho x alto = AREA x alto del lienzo), así un pan redondo y un croissant alargado se ven del mismo tamaño;
// la caja CAJA_W x CAJA_H es el máximo, y es la que manda en productos muy alargados (baguettes, botellas).
// Súbelos para productos más grandes en la tarjeta.
const AREA = 0.55;
const CAJA_W = 0.76;
const CAJA_H = 0.68;
// Más que esto, la foto original tiene poca resolución para el tamaño de la tarjeta y se avisa.
const MAX_AMPLIACION = 1.8;
const EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.tif', '.tiff']);

// Nombre de la foto (en kebab-case, sin extensión) -> id del producto en productos.json.
// null = ignorar esa foto (ej. una versión alternativa que no se usa).
const ALIAS = {
  'briohce-de-yogurt': 'pan-de-yogurt-en-molde',
  'croissant-almendra': 'croissant-de-almendra',
  'croissant-mantequilla-original': 'croissant-de-mantequilla',
  'mini-baguette-frances': 'pan-baguette-pequeno',
  'palitos-de-queso': 'palito-de-queso',
  'pan-baguette-grande': 'pan-baguette',
  'pan-baguette-tomate': 'pan-baguette-de-tomate',
  'pan-baguette-tomate-pequeno': 'pan-baguette-de-tomate-pequeno',
  'pan-brioche-tradicional': 'pan-brioche-de-molde',
  'pan-de-arandanos-grande': 'pan-de-arandanos',
  'pan-de-avena': 'pan-de-avena-pequeno',
  'pan-de-bono': 'pandebono',
  'pan-de-granja': null,
  'pan-de-granja-2-0': 'pan-de-granja',
  'pan-de-linaza-grande': 'pan-de-linaza',
  'pan-de-sandwich': 'pan-sandwich',
  'pan-de-semillas-grande': 'pan-de-semillas-y-cereales',
  'pan-de-semillas-pequeno': 'pan-de-semillas-y-cereales-pequeno',
  'pasabocas': 'pasaboca',
  'rollo-de-canela': null,
  'rollo-de-canela-2-0': 'rollo-de-canela',
  'roscon': 'roscones',
  // Bebidas
  'agua': 'agua-manantial',
  'aloe-vera-liche': 'aloe-vera-liche-natural-y-zero',
  'gaseosa-300ml-1-0': 'gaseosa-300ml',
  'ginger-ale': null,
  'gingeer-ale-1-0': 'ginger-ale',
  'kombucha': null,
  'kombucha-1-0': 'kombucha',
  'pony-malta-330ml': 'pony-malta',
};

const fold = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const slugify = (s) => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** Nivel del fondo: percentil 10 del mínimo por canal en el borde exterior (van de blanco puro a gris claro degradado). */
async function nivelFondo(path) {
  const { data, info } = await sharp(path).rotate().flatten({ background: '#ffffff' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const hist = new Array(256).fill(0);
  let total = 0;
  const muestra = (x, y) => { const o = (y * width + x) * 3; hist[Math.min(data[o], data[o + 1], data[o + 2])]++; total++; };
  for (let x = 0; x < width; x++) { muestra(x, 0); muestra(x, height - 1); }
  for (let y = 1; y < height - 1; y++) { muestra(0, y); muestra(width - 1, y); }
  let acc = 0;
  for (let v = 0; v < 256; v++) { acc += hist[v]; if (acc >= total * 0.1) return { width, height, bg: v }; }
  return { width, height, bg: 255 };
}

/**
 * Recuadro del producto sin su sombra. Se buscan bordes nítidos (gradiente Sobel) en una versión reducida: el producto
 * tiene contornos marcados, incluso las botellas transparentes y los vasos blancos, y la sombra es un degradado suave.
 * Se descarta el 0,5 % de los bordes en cada extremo para ignorar ruido y migas sueltas.
 */
async function recuadroProducto(path, width) {
  const SW = 640;
  const { data, info } = await sharp(path).rotate().flatten({ background: '#ffffff' }).greyscale().resize(SW).blur(1).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const cols = new Array(w).fill(0);
  const rows = new Array(h).fill(0);
  let total = 0;
  const g = (x, y) => data[y * w + x];
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const gx = g(x + 1, y - 1) + 2 * g(x + 1, y) + g(x + 1, y + 1) - g(x - 1, y - 1) - 2 * g(x - 1, y) - g(x - 1, y + 1);
      const gy = g(x - 1, y + 1) + 2 * g(x, y + 1) + g(x + 1, y + 1) - g(x - 1, y - 1) - 2 * g(x, y - 1) - g(x + 1, y - 1);
      if (Math.abs(gx) + Math.abs(gy) > 60) { cols[x]++; rows[y]++; total++; }
    }
  }
  if (total < 50) return null;
  const extremos = (arr) => {
    const corte = total * 0.005;
    let acc = 0, a = 0, b = arr.length - 1;
    for (let i = 0; i < arr.length; i++) { acc += arr[i]; if (acc > corte) { a = i; break; } }
    acc = 0;
    for (let i = arr.length - 1; i >= 0; i--) { acc += arr[i]; if (acc > corte) { b = i; break; } }
    return [a, b];
  };
  const k = width / w;
  const [x0, x1] = extremos(cols);
  const [y0, y1] = extremos(rows);
  return { left: x0 * k, top: y0 * k, right: (x1 + 1) * k, bottom: (y1 + 1) * k };
}

if (!existsSync(SRC_DIR)) {
  console.error(`No existe ${SRC_DIR}`);
  process.exit(1);
}

rmSync(OUT_DIR, { recursive: true, force: true });

const errors = [];
const warnings = [];
const usados = new Map(); // id -> foto de origen
let count = 0;

// Todas las fotos dentro de la carpeta de la categoría, incluidas subcarpetas (ej. Bebidas/Bebidas/).
const fotos = (dir, rel = '') =>
  readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((d) => (d.isDirectory() ? fotos(resolve(dir, d.name), `${rel}${d.name}/`) : [{ dir, file: d.name, rel: rel + d.name }]));

for (const carpeta of readdirSync(SRC_DIR, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const categoria = slugify(carpeta.name);
  for (const { dir, file, rel: sub } of fotos(resolve(SRC_DIR, carpeta.name))) {
    const ext = extname(file).toLowerCase();
    const rel = `${carpeta.name}/${sub}`;
    if (!EXTS.has(ext)) {
      if (!file.startsWith('.') && file !== 'desktop.ini') warnings.push(`  ${rel}: formato no soportado (${ext || 'sin extensión'}), se omite`);
      continue;
    }
    const slug = slugify(basename(file, extname(file)));
    const id = slug in ALIAS ? ALIAS[slug] : slug;
    if (id === null) continue;
    if (usados.has(id)) {
      errors.push(`  ${rel} y ${usados.get(id)} generan el mismo archivo "${id}.webp" (usa ALIAS con null para ignorar una)`);
      continue;
    }
    usados.set(id, rel);

    try {
      const src = resolve(dir, file);
      const { width, height, bg } = await nivelFondo(src);
      if (bg < 200) warnings.push(`  ${rel}: el fondo es oscuro (${bg}); revisa el resultado`);
      const p = (await recuadroProducto(src, width)) ?? { left: 0, top: 0, right: width, bottom: height };
      const pw = p.right - p.left;
      const ph = p.bottom - p.top;

      // Escala para que el producto ocupe la caja, y ventana de la foto original que cubre el lienzo con el producto al centro.
      const escala = Math.min((OUT_H * AREA) / Math.sqrt(pw * ph), (OUT_W * CAJA_W) / pw, (OUT_H * CAJA_H) / ph);
      if (escala > MAX_AMPLIACION) warnings.push(`  ${rel}: el producto es pequeño en la foto original (se amplía ${escala.toFixed(1)}x); puede verse menos nítido`);
      const vx = (p.left + p.right) / 2 - OUT_W / 2 / escala;
      const vy = (p.top + p.bottom) / 2 - OUT_H / 2 / escala;
      // Parte de la ventana que existe en la foto; el resto del lienzo queda en blanco.
      const ix0 = Math.max(0, Math.floor(vx));
      const iy0 = Math.max(0, Math.floor(vy));
      const ix1 = Math.min(width, Math.ceil(vx + OUT_W / escala));
      const iy1 = Math.min(height, Math.ceil(vy + OUT_H / escala));
      const left = Math.max(0, Math.round((ix0 - vx) * escala));
      const top = Math.max(0, Math.round((iy0 - vy) * escala));
      const rw = Math.min(OUT_W - left, Math.round((ix1 - ix0) * escala));
      const rh = Math.min(OUT_H - top, Math.round((iy1 - iy0) * escala));

      const recorte = await sharp(src)
        .rotate()
        .flatten({ background: '#ffffff' })
        .extract({ left: ix0, top: iy0, width: ix1 - ix0, height: iy1 - iy0 })
        // Lleva el fondo a blanco puro (algunas fotos lo traen gris claro, ~237–246) para que no se note el borde de la
        // foto sobre el relleno blanco ni, en la página, un recuadro más oscuro sobre el crema (mix-blend-multiply).
        .linear(255 / (Math.max(bg, 235) - 3), 0)
        .resize(rw, rh, { kernel: 'lanczos3', fit: 'fill' })
        .toBuffer();

      const outDir = resolve(OUT_DIR, categoria);
      mkdirSync(outDir, { recursive: true });
      await sharp({ create: { width: OUT_W, height: OUT_H, channels: 3, background: '#ffffff' } })
        .composite([{ input: recorte, left, top }])
        .webp({ quality: QUALITY })
        .toFile(resolve(outDir, `${id}.webp`));
      count++;
    } catch (e) {
      errors.push(`  ${rel}: ${e.message}`);
    }
  }
}

if (warnings.length) console.warn(`⚠ ${warnings.length} aviso(s):\n${warnings.join('\n')}`);
if (errors.length) {
  console.error(`✖ ${errors.length} error(es):\n${errors.join('\n')}`);
  process.exit(1);
}
console.log(`✔ ${count} fotos -> ${OUT_DIR}`);
