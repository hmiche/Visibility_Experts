import Link from 'next/link';
export const metadata = { title: 'Payment canceled', robots: { index: false } };
export default function Cancel() {
  return (
    <section className="section">
      <div className="container-x max-w-xl text-center">
        <h1 className="h-display text-4xl md:text-5xl">Payment <span className="accent-blue">canceled.</span></h1>
        <p className="mt-5 text-ink/70">No worries — your booking wasn't completed. You can try again any time.</p>
        <div className="mt-8"><Link href="/book" className="btn-primary">Back to booking</Link></div>
      </div>
    </section>
  );
}
