import { MetadataRoute } from 'next';
import { db } from '@/lib/db';

// Force dynamic generation so every newly published post, category, or tag
// appears immediately in /sitemap.xml for Google Search Console.
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ubaidblogs.site';
  const { posts } = db.getPosts({ status: 'published', limit: 1000 });
  const categories = db.getCategories();

  // Collect all unique XML-safe tag slugs from published posts
  const tagSlugs = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags || []) {
      const slug = tag
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
      if (slug) tagSlugs.add(slug);
    }
  }

  const latestPostDate = posts.length > 0
    ? new Date(posts[0].updatedAt || posts[0].publishedAt)
    : new Date();

  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: latestPostDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: latestPostDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  // Category routes
  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: latestPostDate,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Tag routes
  const tagRoutes: MetadataRoute.Sitemap = Array.from(tagSlugs).map((slug) => ({
    url: `${baseUrl}/tag/${slug}`,
    lastModified: latestPostDate,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  // Post routes
  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/post/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...tagRoutes, ...postRoutes];
}
