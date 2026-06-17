import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
export const metadata = { title: 'Payment successful', robots: { index: false } };
export default function Success() {
  return (
    <section className="section">
      <div className="container-x max-w-xl text-center">
        <div className="w-16 h-16 rounded-full bg-accent-soft text-accent flex items-center justify-center mx-auto"><CheckCircle2 size={32} /></div>
        <h1 className="h-display text-4xl md:text-5xl mt-6">You're <span className="accent-blue">booked.</span></h1>
        <p className="mt-5 text-ink/70">A confirmation email is on the way. We'll send your video meeting link shortly before the call.</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn-secondary">Back home</Link><Link href="/blog" className="btn-primary">Read the blog</Link></div>
      </div>
    </section>
  );
}
