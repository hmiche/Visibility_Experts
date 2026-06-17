import { dbConnect } from '@/lib/mongodb';
import Booking from '@/models/Booking';
import BlogPost from '@/models/BlogPost';
import Newsletter from '@/models/NewsletterSubscriber';

export const dynamic = 'force-dynamic';

export default async function AdminHome() {
  let stats = { total: 0, paid: 0, pending: 0, posts: 0, subs: 0 };
  try {
    await dbConnect();
    const [total, paid, pending, posts, subs] = await Promise.all([
      Booking.countDocuments({}), Booking.countDocuments({ status: 'paid' }),
      Booking.countDocuments({ status: 'pending_payment' }),
      BlogPost.countDocuments({}), Newsletter.countDocuments({}),
    ]);
    stats = { total, paid, pending, posts, subs };
  } catch {}
  const cards = [
    { l: 'Total bookings', n: stats.total },
    { l: 'Paid', n: stats.paid },
    { l: 'Pending payment', n: stats.pending },
    { l: 'Blog posts', n: stats.posts },
    { l: 'Newsletter subscribers', n: stats.subs },
  ];
  return (
    <div>
      <h1 className="h-display text-4xl mb-8">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(c => (
          <div key={c.l} className="card"><div className="text-sm text-ink/60">{c.l}</div><div className="h-display text-4xl mt-2">{c.n}</div></div>
        ))}
      </div>
    </div>
  );
}
