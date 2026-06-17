import { dbConnect } from '@/lib/mongodb';
import Newsletter from '@/models/NewsletterSubscriber';
export const dynamic = 'force-dynamic';
export default async function NewsletterPage() {
  let items: any[] = [];
  try { await dbConnect(); items = await Newsletter.find({}).sort({ createdAt: -1 }).lean(); } catch {}
  return (
    <div>
      <h1 className="h-display text-4xl mb-6">Newsletter subscribers ({items.length})</h1>
      <div className="card !p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink/5 text-left"><tr><th className="p-3">Email</th><th className="p-3">Consent</th><th className="p-3">Source</th><th className="p-3">Subscribed</th></tr></thead>
          <tbody>
            {items.map((s: any) => (
              <tr key={s._id} className="border-t border-ink/5">
                <td className="p-3">{s.email}</td><td className="p-3">{s.consent ? 'Yes' : 'No'}</td>
                <td className="p-3">{s.source}</td><td className="p-3">{new Date(s.subscribedAt).toLocaleString()}</td>
              </tr>
            ))}
            {items.length === 0 && <tr><td className="p-6 text-ink/50" colSpan={4}>No subscribers yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
