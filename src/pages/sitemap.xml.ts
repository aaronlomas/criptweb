import type { APIRoute } from 'astro';

const ROUTE_PAIRS: Array<{ es: string; en: string }> = [
  { es: '/', en: '/en/' },
  { es: '/privacidad/', en: '/en/privacy/' },
  { es: '/terminos/', en: '/en/terms/' },
  { es: '/seguridad/', en: '/en/security/' },
  { es: '/whitepaper/', en: '/en/whitepaper/' },
];

/* Genera sitemap XML estatico con rutas bilingues y documentos */
export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() ?? 'https://cript-web.vercel.app').replace(/\/$/, '');
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = ROUTE_PAIRS.flatMap(({ es, en }) => [
    `  <url>
    <loc>${baseUrl}${es}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}${es}" />
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${es}" />
  </url>`,
    `  <url>
    <loc>${baseUrl}${en}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="es" href="${baseUrl}${es}" />
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${es}" />
  </url>`,
  ]).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
