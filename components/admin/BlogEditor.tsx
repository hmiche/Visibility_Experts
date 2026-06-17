'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function BlogEditor({ initial, id }: { initial?: any; id?: string }) {
  const router = useRouter();
  const [f, setF] = useState({
    title: initial?.title || '', slug: initial?.slug || '', excerpt: initial?.excerpt || '',
    content: initial?.content || '', metaTitle: initial?.metaTitle || '', metaDescription: initial?.metaDescription || '',
    featuredImage: initial?.featuredImage || '', category: initial?.category || 'Technical SEO',
    tags: (initial?.tags || []).join(', '), author: initial?.author || 'WebsiteSEOPro',
    status: initial?.status || 'draft',
  });
  const [loading, setLoading] = useState(false);
  const save = async (status?: 'draft'|'published') => {
    setLoading(true);
    const body = { ...f, status: status || f.status, tags: f.tags.split(',').map((t: string)=>t.trim()).filter(Boolean) };
    const res = await fetch('/api/blog', { method: id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(id ? { id, ...body } : body) });
    setLoading(false);
    if (res.ok) router.push('/admin/blog'); else alert('Save failed');
  };
  const set = (k: string, v: any) => setF((p: any) => ({ ...p, [k]: v }));
  return (
    <div className="space-y-4 max-w-3xl">
      <Row label="Title"><input className="inp" value={f.title} onChange={e=>set('title', e.target.value)} /></Row>
      <Row label="Slug"><input className="inp" value={f.slug} onChange={e=>set('slug', e.target.value)} placeholder="seo-friendly-url" /></Row>
      <Row label="Category"><input className="inp" value={f.category} onChange={e=>set('category', e.target.value)} /></Row>
      <Row label="Tags (comma separated)"><input className="inp" value={f.tags} onChange={e=>set('tags', e.target.value)} /></Row>
      <Row label="Featured image URL"><input className="inp" value={f.featuredImage} onChange={e=>set('featuredImage', e.target.value)} /></Row>
      <Row label="Excerpt"><textarea className="inp" rows={2} value={f.excerpt} onChange={e=>set('excerpt', e.target.value)} /></Row>
      <Row label="Content (Markdown-ish: ## H2, ### H3, - lists)"><textarea className="inp font-mono text-sm" rows={18} value={f.content} onChange={e=>set('content', e.target.value)} /></Row>
      <Row label="Meta title (SEO)"><input className="inp" value={f.metaTitle} onChange={e=>set('metaTitle', e.target.value)} /></Row>
      <Row label="Meta description (SEO)"><textarea className="inp" rows={2} value={f.metaDescription} onChange={e=>set('metaDescription', e.target.value)} /></Row>
      <div className="flex gap-2 pt-4">
        <button disabled={loading} onClick={() => save('draft')} className="btn-secondary">Save draft</button>
        <button disabled={loading} onClick={() => save('published')} className="btn-primary">Publish</button>
      </div>
      <style jsx>{`.inp { width:100%; border:1px solid rgba(10,10,10,0.15); border-radius: 12px; padding: 10px 14px; }`}</style>
    </div>
  );
}
function Row({ label, children }: any) { return <div><label className="block text-sm font-medium mb-1">{label}</label>{children}</div>; }
