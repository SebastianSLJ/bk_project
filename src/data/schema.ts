// Datos estructurados (schema.org). Todo sale de negocio.ts y del menú: aquí no se escriben datos a mano.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import logo from '../images/45.png';
import pan from '../images/favorites/pan-granja.jpg';
import panChocolate from '../images/favorites/pan-de-chocolate.jpg';
import { mapsUrl, negocio } from './negocio';
import { productosDe, productosDisponibles } from '../utils/menu';
import { categorias } from './categorias.mjs';

const pesos = (n: number) => `$${n.toLocaleString('es-CO')}`;

export async function negocioSchema(site: URL) {
  const url = (ruta: string) => new URL(ruta, site).href;
  const precios = (await productosDisponibles()).map((p) => p.precio);
  const imagen = async (src: ImageMetadata, width: number, format: 'png' | 'jpg') => url((await getImage({ src, width, format })).src);

  return {
    '@type': ['Bakery', 'CafeOrCoffeeShop'],
    '@id': url('/#negocio'),
    name: negocio.nombre,
    alternateName: negocio.nombresAlternos,
    url: url('/'),
    logo: await imagen(logo, 600, 'png'),
    image: [await imagen(pan, 1200, 'jpg'), await imagen(panChocolate, 1200, 'jpg')],
    telephone: `+${negocio.telefono}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: negocio.direccion.calle,
      addressLocality: negocio.direccion.municipio,
      addressRegion: negocio.direccion.departamento,
      addressCountry: negocio.direccion.pais,
    },
    geo: { '@type': 'GeoCoordinates', latitude: negocio.coordenadas.lat, longitude: negocio.coordenadas.lng },
    hasMap: mapsUrl,
    openingHoursSpecification: negocio.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias.map((d) => `https://schema.org/${d}`),
      opens: h.abre,
      closes: h.cierra,
    })),
    priceRange: `${pesos(Math.min(...precios))} - ${pesos(Math.max(...precios))}`,
    servesCuisine: ['Panadería artesanal', 'Café', 'Colombiana'],
    hasMenu: url('/menu/'),
    sameAs: Object.values(negocio.redes).filter(Boolean),
  };
}

export const sitioSchema = (site: URL) => ({
  '@type': 'WebSite',
  '@id': new URL('/#sitio', site).href,
  url: site.href,
  name: negocio.marca,
  alternateName: [negocio.nombre, ...negocio.nombresAlternos.filter((n) => n !== negocio.marca)],
  inLanguage: 'es-CO',
  publisher: { '@id': new URL('/#negocio', site).href },
});

/** Migas de pan: Inicio > página actual. */
export const migasSchema = (nombre: string, ruta: string, site: URL) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: new URL('/', site).href },
    { '@type': 'ListItem', position: 2, name: nombre, item: new URL(ruta, site).href },
  ],
});

/** Carta completa. Un producto que está en varias categorías solo se describe en la más específica (la de menos productos). */
export async function menuSchema(site: URL) {
  const grupos = await Promise.all(categorias.map(async (c) => ({ ...c, productos: await productosDe(c.id) })));
  const seccionDe = new Map<string, string>();
  for (const g of [...grupos].sort((a, b) => a.productos.length - b.productos.length)) {
    for (const p of g.productos) if (!seccionDe.has(p.id)) seccionDe.set(p.id, g.id);
  }
  const secciones: Record<string, unknown>[] = [];
  for (const c of grupos) {
    const items = c.productos.filter((p) => seccionDe.get(p.id) === c.id);
    if (items.length === 0) continue;
    secciones.push({
      '@type': 'MenuSection',
      name: c.label,
      hasMenuItem: items.map((p) => ({
        '@type': 'MenuItem',
        name: p.nombre,
        ...(p.descripcion ? { description: p.descripcion } : {}),
        offers: { '@type': 'Offer', price: p.precio, priceCurrency: 'COP' },
      })),
    });
  }
  return {
    '@type': 'Menu',
    '@id': new URL('/menu/#carta', site).href,
    name: `Menú de ${negocio.marca}`,
    url: new URL('/menu/', site).href,
    inLanguage: 'es-CO',
    hasMenuSection: secciones,
  };
}
