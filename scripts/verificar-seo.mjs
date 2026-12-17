// Revisa dist/ después de cada build y lo detiene si algo de SEO quedó mal.
// Se ejecuta solo, como integración en astro.config.mjs.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const decodificar = (s) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const uno = (html, re) => {
  const m = html.match(re);
  return m ? decodificar(m[1]).trim() : undefined;
};
const meta = (html, atributo, nombre) => uno(html, new RegExp(`<meta ${atributo}="${nombre}" content="([^"]*)"`));

export function verificar(dist, { site, indexable }) {
  const errores = [];
  const paginas = readdirSync(dist, { recursive: true })
    .map((f) => String(f).replaceAll('\\', '/'))
    .filter((f) => f.endsWith('.html'))
    .map((archivo) => ({
      archivo,
      ruta: `/${archivo.replace(/index\.html$/, '')}`,
      html: readFileSync(join(dist, archivo), 'utf8').replace(/<!--[\s\S]*?-->/g, ''),
    }));
  const porRuta = new Map(paginas.map((p) => [p.ruta, p]));
  const vistos = { title: new Map(), description: new Map() };

  for (const { archivo, ruta, html } of paginas) {
    const error = (mensaje) => errores.push(`${archivo}: ${mensaje}`);
    const es404 = archivo === '404.html';

    if (!/<html lang="es-CO"/.test(html)) error('falta lang="es-CO"');

    const textos = { title: uno(html, /<title>([^<]*)<\/title>/), description: meta(html, 'name', 'description') };
    for (const [campo, texto] of Object.entries(textos)) {
      if (!texto) error(`falta ${campo}`);
      else if (vistos[campo].has(texto)) error(`${campo} repetido con ${vistos[campo].get(texto)}`);
      else vistos[campo].set(texto, archivo);
    }

    const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
    if (h1 !== 1) error(`tiene ${h1} h1 y debe tener uno`);

    const noindex = /noindex/.test(meta(html, 'name', 'robots') ?? '');
    if (noindex !== (es404 || !indexable)) error(noindex ? 'tiene noindex y debería ser indexable' : 'debería tener noindex');

    if (!es404) {
      const canonical = uno(html, /<link rel="canonical" href="([^"]*)"/);
      const esperado = new URL(ruta, site).href;
      if (canonical !== esperado) error(`canonical ${canonical}, se esperaba ${esperado}`);
    }

    const og = meta(html, 'property', 'og:image');
    if (!og?.startsWith(site)) error('og:image no es absoluta');
    else if (!existsSync(join(dist, new URL(og).pathname))) error(`og:image no existe: ${og}`);

    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const dato = JSON.parse(json);
        if (dato['@context'] !== 'https://schema.org') error('JSON-LD sin @context');
      } catch (e) {
        error(`JSON-LD inválido: ${e.message}`);
      }
    }

    for (const [img] of html.matchAll(/<img\s[^>]*>/g)) {
      for (const atributo of ['alt', 'width', 'height']) {
        if (!new RegExp(`\\s${atributo}(=|\\s|>)`).test(img)) error(`imagen sin ${atributo}: ${img.slice(0, 100)}`);
      }
    }

    for (const [, href] of html.matchAll(/<a\s[^>]*href="([^"]*)"/g)) {
      if (/^(https?:|tel:|mailto:)/.test(href)) continue;
      const url = new URL(decodificar(href), new URL(ruta, site));
      const destino = porRuta.get(url.pathname);
      const ancla = decodeURIComponent(url.hash.slice(1));
      if (!destino) error(`enlace roto: ${href}`);
      else if (ancla && !destino.html.includes(`id="${ancla}"`)) error(`ancla inexistente: ${href}`);
    }
  }

  const robots = join(dist, 'robots.txt');
  if (!existsSync(robots)) errores.push('falta robots.txt');
  else if (/^Disallow: \/$/m.test(readFileSync(robots, 'utf8')) === indexable) errores.push('robots.txt no coincide con PUBLIC_ALLOW_INDEXING');
  if (!existsSync(join(dist, 'sitemap-index.xml'))) errores.push('falta sitemap-index.xml');

  return { errores, paginas: paginas.length };
}

export default function verificarSeo() {
  let site;
  return {
    name: 'verificar-seo',
    hooks: {
      'astro:config:done': ({ config }) => {
        site = config.site;
      },
      'astro:build:done': ({ dir, logger }) => {
        const valor = process.env.PUBLIC_ALLOW_INDEXING ?? loadEnv('production', process.cwd(), 'PUBLIC_').PUBLIC_ALLOW_INDEXING;
        // En Vercel el valor debe ser explícito: así nadie publica el dominio real con noindex por olvido.
        if (process.env.VERCEL_ENV === 'production' && !['true', 'false'].includes(valor)) {
          throw new Error('Define PUBLIC_ALLOW_INDEXING en Vercel: "false" para staging o "true" para el dominio real.');
        }
        const indexable = valor === 'true';
        const { errores, paginas } = verificar(fileURLToPath(dir), { site, indexable });
        if (errores.length) throw new Error(`Revisión SEO con ${errores.length} problemas:\n  ${errores.join('\n  ')}`);
        logger.info(`${paginas} páginas revisadas. Modo: ${indexable ? 'indexable' : 'noindex'}.`);
      },
    },
  };
}
