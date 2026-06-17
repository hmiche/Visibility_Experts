'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import StatusBadge from '@/components/admin/StatusBadge';
export default function AdminBlogList() {
  const [items, setItems] = useState<any[]>([]);
  const load = async () => { const r = await fetch('/api/blog'); const j = await r.json(); setItems(j.items || []); };
  useEffect(() => { load(); }, []);
  const del = async (id: string) => { if (!confirm('Delete?')) return;
    await fetch('/api/blog', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) }); load();
  };
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="h-display text-4xl">Blog posts</h1>
        <Link href="/admin/blog/new" className="btn-primary text-sm">New post</Link>
      </div>
      <div className="card !p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink/5 text-left"><tr><th className="p-3">Title</th><th className="p-3">Category</th><th className="p-3">Status</th><th className="p-3"></th></tr></thead>
          <tbody>
            {items.map(p => (
              <tr key={p._id} className="border-t border-ink/5">
                <td className="p-3 font-medium">{p.title}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3"><StatusBadge status={p.status}/></td>
                <td className="p-3 text-right space-x-3">
                  <Link href={`/admin/blog/edit/${p._id}`} className="text-accent text-xs">Edit</Link>
                  <button onClick={() => del(p._id)} className="text-red-600 text-xs">Delete</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td className="p-6 text-ink/50" colSpan={4}>No posts yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
