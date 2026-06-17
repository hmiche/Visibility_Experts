import type { MetadataRoute } from 'next';
import { dbConnect } from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';
import { SITE } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;
  let posts: any[] = [];
  try { await dbConnect(); posts = await BlogPost.find({ status: 'published' }).lean(); } catch {}
  return [
    { url: `${base}/`, priority: 1.0, changeFrequency: 'weekly' },
    { url: `${base}/book`, priority: 0.9 },
    { url: `${base}/blog`, priority: 0.8 },
    ...posts.map((p: any) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
