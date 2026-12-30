import type { APIRoute } from 'astro';
import { PAGE_META } from '@/lib/seo';

// Harta paginilor pentru Google. Are alt nume decât sitemap.xml, pentru că
// adresa aceea e răspunsă de Wix înainte să ajungă la site.
export const GET: APIRoute = ({ url }) => {
  const isLocal = ['localhost', '127.0.0.1'].includes(url.hostname);
  const origin = isLocal ? url.origin : `https://${url.host}`;
  const urls = Object.keys(PAGE_META).map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
