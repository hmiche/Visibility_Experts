'use client';
import { useEffect, useState } from 'react';
import StatusBadge from '@/components/admin/StatusBadge';
const STATUSES = ['', 'pending_payment','paid','completed','canceled'];
export default function BookingsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [status, setStatus] = useState('');
  const [editing, setEditing] = useState<any>(null);
  const load = async () => {
    const res = await fetch(`/api/bookings${status?`?status=${status}`:''}`); const j = await res.json(); setItems(j.items || []);
  };
  useEffect(() => { load(); }, [status]);
  const update = async (patch: any) => {
    await fetch('/api/bookings', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(patch) });
    setEditing(null); load();
  };
  return (
    <div>
      <h1 className="h-display text-4xl mb-6">Bookings</h1>
      <div className="mb-4 flex gap-2">{STATUSES.map(s => (
        <button key={s||'all'} onClick={() => setStatus(s)} className={`text-xs px-3 py-1 rounded-full ${status===s ? 'bg-ink text-white' : 'bg-white border border-ink/10'}`}>{s || 'all'}</button>
      ))}</div>
      <div className="card overflow-x-auto !p-0">
        <table className="w-full text-sm">
          <thead className="bg-ink/5 text-left"><tr>
            <th className="p-3">Client</th><th className="p-3">Package</th><th className="p-3">When</th><th className="p-3">Status</th><th className="p-3"></th>
          </tr></thead>
          <tbody>
            {items.map(b => (
              <tr key={b._id} className="border-t border-ink/5">
                <td className="p-3"><div className="font-medium">{b.fullName}</div><div className="text-ink/60 text-xs">{b.email}</div></td>
                <td className="p-3">{b.packageType}</td>
                <td className="p-3">{b.preferredDate} {b.preferredTime}</td>
                <td className="p-3"><StatusBadge status={b.status}/></td>
                <td className="p-3 text-right"><button className="text-accent text-xs" onClick={() => setEditing(b)}>Manage</button></td>
              </tr>
            ))}
            {items.length === 0 && <tr><td className="p-6 text-ink/50" colSpan={5}>No bookings.</td></tr>}
          </tbody>
        </table>
      </div>
      {editing && (
        <div className="fixed inset-0 bg-ink/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full">
            <h3 className="font-serif text-2xl">{editing.fullName}</h3>
            <p className="text-sm text-ink/60 mb-4">{editing.email} · {editing.websiteUrl}</p>
            <p className="text-sm mb-4 bg-cream rounded-lg p-3">{editing.mainProblem}</p>
            <label className="text-sm font-medium">Meeting link</label>
            <input id="ml" defaultValue={editing.meetingLink||''} className="w-full border rounded-lg px-3 py-2 mt-1 mb-3" />
            <label className="text-sm font-medium">Status</label>
            <select id="st" defaultValue={editing.status} className="w-full border rounded-lg px-3 py-2 mt-1 mb-3">
              {['pending_payment','paid','completed','canceled'].map(s=> <option key={s}>{s}</option>)}
            </select>
            <label className="text-sm font-medium">Notes</label>
            <textarea id="nt" defaultValue={editing.notes||''} className="w-full border rounded-lg px-3 py-2 mt-1 mb-4" />
            <div className="flex gap-2 justify-end">
              <button onClick={() => setEditing(null)} className="btn-secondary text-sm">Cancel</button>
              <button onClick={() => update({ id: editing._id,
                meetingLink: (document.getElementById('ml') as HTMLInputElement).value,
                status: (document.getElementById('st') as HTMLSelectElement).value,
                notes: (document.getElementById('nt') as HTMLTextAreaElement).value })} className="btn-primary text-sm">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
