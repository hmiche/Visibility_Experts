import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { dbConnect } from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';
import { format } from 'date-fns';
import readingTime from 'reading-time';
import { absoluteUrl } from '@/lib/seo';

export const revalidate = 60;

async function getPost(slug: string) {
  try { await dbConnect(); return await BlogPost.findOne({ slug, status: 'published' }).lean<any>(); } catch { return null; }
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: 'Not found', robots: { index: false } };
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article', title: post.title, description: post.excerpt, url: absoluteUrl(`/blog/${post.slug}`),
      images: post.featuredImage ? [post.featuredImage] : [],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images: post.featuredImage ? [post.featuredImage] : [] },
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();
  const minutes = Math.max(1, Math.round(readingTime(post.content).minutes));
  let related: any[] = [];
  try { await dbConnect(); related = await BlogPost.find({ status: 'published', category: post.category, slug: { $ne: post.slug } }).limit(3).lean(); } catch {}
  return (
    <article className="section">
      <div className="container-x max-w-3xl">
        <Link href="/blog" className="text-sm accent-blue">← All articles</Link>
        <span className="tag mt-6">{post.category}</span>
        <h1 className="mt-5 h-display text-4xl md:text-6xl">{post.title}</h1>
        <p className="mt-5 text-ink/60 text-sm">{post.author} · {post.publishedAt ? format(new Date(post.publishedAt), 'MMM d, yyyy') : ''} · {minutes} min read</p>
        {post.featuredImage && (<img src={post.featuredImage} alt={post.title} className="mt-8 rounded-2xl w-full" />)}
        <div className="prose-blog mt-10" dangerouslySetInnerHTML={{ __html: renderContent(post.content) }} />
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="h-display text-2xl mb-6">Related reads</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {related.map((r: any) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="card hover:border-ink/30">
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="mt-2 text-xs text-ink/60">{r.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context':'https://schema.org','@type':'BlogPosting', headline: post.title, description: post.excerpt,
          datePublished: post.publishedAt, author: { '@type':'Person', name: post.author },
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`), image: post.featuredImage || undefined,
        }) }} />
      </div>
    </article>
  );
}

function renderContent(md: string) {
  // Lightweight markdown-ish: paragraphs + ## headings + lists
  const html = md
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^\- (.*$)/gim, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/gims, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
  return `<p>${html}</p>`;
}
