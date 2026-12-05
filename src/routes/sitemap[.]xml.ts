import { createFileRoute } from '@tanstack/react-router';
import { readCatalog } from '@/lib/music/catalog';
import { sitemapXml } from '@/lib/music/sitemap';
import type { HomeData } from '@/lib/music/home';

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const home = await readCatalog<HomeData>('home.json');
        const xml = sitemapXml(new URL(request.url).origin, home);
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        });
      },
    },
  },
});
