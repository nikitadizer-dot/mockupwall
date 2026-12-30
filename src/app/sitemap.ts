import type { MetadataRoute } from 'next'
import { programmaticPages, pagePath } from '@/data/programmatic'
import { blogPosts } from '@/data/blog'

export const dynamic = 'force-static'

// Date of the last substantive change to static pages. Update it with the content, not on every build.
const PAGES_UPDATED = new Date('2026-12-30')
const SITE_URL = 'https://mockupwall.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy/`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms/`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...programmaticPages.map((page) => ({
      url: `${SITE_URL}${pagePath(page)}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/tools/wall-art-size-calculator/`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/blog/`,
      lastModified: PAGES_UPDATED,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    },
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
