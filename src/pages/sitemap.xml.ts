import type { APIRoute } from 'astro';
import { THEMES } from '../data/themes';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() || 'https://tautjanji.id').replace(/\/$/, '');
  const routes = [
    '/',
    '/pesan',
    '/alat-tamu',
    ...THEMES.map((t) => `/demo/${t.slug}`),
  ];

  const lastmod = new Date().toISOString().split('T')[0];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
