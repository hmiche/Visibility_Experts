import type { Metadata } from 'next';
import Link from 'next/link';
import { dbConnect } from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';

export const revalidate = 60;
export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const cat = decodeURIComponent(params.category).replace(/-/g, ' ');
  return { title: `${cat} — SEO articles`, alternates: { canonical: `/blog/category/${params.category}` } };
}
export default async function CategoryPage({ params }: { params: { category: string } }) {
  const cat = decodeURIComponent(params.category).replace(/-/g, ' ');
  let posts: any[] = [];
  try { await dbConnect(); posts = await BlogPost.find({ status: 'published', category: new RegExp(`^${cat}$`, 'i') }).sort({ publishedAt: -1 }).lean(); } catch {}
  return (
    <section className="section">
      <div className="container-x">
        <h1 className="h-display text-5xl">Category: <span className="accent-blue">{cat}</span></h1>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {posts.map((p: any) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card hover:border-ink/30">
              <h2 className="font-serif text-2xl font-bold">{p.title}</h2>
              <p className="mt-2 text-sm text-ink/70">{p.excerpt}</p>
            </Link>
          ))}
          {posts.length === 0 && <p className="text-ink/60">No posts in this category yet.</p>}
        </div>
      </div>
    </section>
  );
}
