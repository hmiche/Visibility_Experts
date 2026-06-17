import Link from 'next/link';
export default function CTA() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="rounded-3xl bg-ink text-white px-8 md:px-16 py-20 text-center">
          <h2 className="h-display text-4xl md:text-6xl">Ready to <span className="accent-blue">rank?</span></h2>
          <p className="mt-6 text-white/70 max-w-xl mx-auto">Book a session and walk away with a clear, prioritised plan to grow your organic traffic.</p>
          <div className="mt-10"><Link href="/book" className="btn-primary">Book a consultation</Link></div>
        </div>
      </div>
    </section>
  );
}
