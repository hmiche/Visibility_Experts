import Link from 'next/link';
import { dbConnect } from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';
import { format } from 'date-fns';

export default async function BlogPreview() {
  let posts: any[] = [];
  try {
    await dbConnect();
    posts = await BlogPost.find({ status: 'published' }).sort({ publishedAt: -1 }).limit(3).lean();
  } catch { posts = []; }
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex items-end justify-between mb-12">
          <h2 className="h-display text-4xl md:text-5xl">From the <span className="accent-blue">blog.</span></h2>
          <Link href="/blog" className="text-sm font-medium accent-blue hover:underline">All posts →</Link>
        </div>
        {posts.length === 0 ? (
          <p className="text-ink/60">Blog posts will appear here once published from the admin dashboard.</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card hover:border-ink/30 transition-colors">
                <span className="tag">{p.category}</span>
                <h3 className="mt-4 font-serif text-2xl font-bold leading-tight">{p.title}</h3>
                <p className="mt-3 text-sm text-ink/70">{p.excerpt}</p>
                <p className="mt-4 text-xs text-ink/50">{p.publishedAt ? format(new Date(p.publishedAt), 'MMM d, yyyy') : ''}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
