import type { APIRoute } from 'astro';
import { routes, homes, absolute, SITE_LANGS, type Alternates } from '../i18n/site';
import { features, featurePath } from '../content/features';
import { guides, guidePath } from '../content/guides';

/**
 * XML sitemap generated from the route table, so every page (and only real pages) is listed,
 * with its FR/EN alternates. /app/ is the tool itself and is listed once.
 */
const PRIORITY: Record<string, number> = { home: 1, features: 0.9, howItWorks: 0.8, faq: 0.8, tutorial: 0.8, guides: 0.7 };

export const GET: APIRoute = () => {
  const entries: { alt: Alternates; priority: number }[] = [
    ...Object.entries(routes).map(([key, alt]) => ({ alt: key === 'home' ? homes : alt, priority: PRIORITY[key] ?? 0.5 })),
    ...features.map((f) => ({ alt: { fr: featurePath(f, 'fr'), en: featurePath(f, 'en') }, priority: 0.8 })),
    ...guides.map((g) => ({ alt: { fr: guidePath(g, 'fr'), en: guidePath(g, 'en') }, priority: 0.7 })),
  ];

  const urls = entries.flatMap(({ alt, priority }) => {
    const langs = SITE_LANGS.filter((l) => alt[l]);
    const links = langs.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absolute(alt[l]!)}"/>`).join('\n');
    return langs.map(
      (lang) => `  <url>
    <loc>${absolute(alt[lang]!)}</loc>
${links}
    <xhtml:link rel="alternate" hreflang="x-default" href="${absolute(alt.fr)}"/>
    <priority>${priority.toFixed(1)}</priority>
  </url>`,
    );
  });
  urls.push(`  <url>
    <loc>${absolute('/app/')}</loc>
    <priority>0.9</priority>
  </url>`);

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
