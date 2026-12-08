import type { MetadataRoute } from 'next';
import { content } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

// Eksport statyczny: plik generowany raz przy budowaniu.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...content.pl.projects.items.map((p) => ({
      url: `${SITE_URL}/projekty/${p.slug}`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    {
      url: `${SITE_URL}/polityka-prywatnosci`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
