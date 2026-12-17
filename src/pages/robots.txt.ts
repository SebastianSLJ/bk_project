import type { APIRoute } from 'astro';
import { indexable } from '../data/indexacion';

export const GET: APIRoute = ({ site }) => {
  const lineas = indexable
    ? ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('sitemap-index.xml', site)}`]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(`${lineas.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
