import type { Metadata } from 'next';
import Link from 'next/link';
import { dbConnect } from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';
import { format } from 'date-fns';

export const revalidate = 60;
export const metadata: Metadata = {
  title: 'SEO Blog — strategies, audits & rankings',
  description: 'Practical SEO articles: technical audits, keyword research, content strategy and local SEO.',
  alternates: { canonical: '/blog' },
};

export default async function BlogIndex() {
  let posts: any[] = [];
  try { await dbConnect(); posts = await BlogPost.find({ status: 'published' }).sort({ publishedAt: -1 }).lean(); } catch {}
  return (
    <section className="section">
      <div className="container-x">
        <div className="max-w-3xl">
          <span className="tag">SEO Blog</span>
          <h1 className="mt-5 h-display text-5xl md:text-6xl">Insights to help you <span className="accent-blue">rank.</span></h1>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {posts.length === 0 && <p className="text-ink/60">No posts yet. Admins can publish from /admin/blog.</p>}
          {posts.map((p: any) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card hover:border-ink/30">
              <span className="tag">{p.category}</span>
              <h2 className="mt-4 font-serif text-2xl font-bold leading-tight">{p.title}</h2>
              <p className="mt-3 text-sm text-ink/70">{p.excerpt}</p>
              <p className="mt-4 text-xs text-ink/50">{p.publishedAt ? format(new Date(p.publishedAt), 'MMM d, yyyy') : ''}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
