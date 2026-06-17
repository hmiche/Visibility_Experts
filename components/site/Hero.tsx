import Link from 'next/link';
export default function Hero() {
  return (
    <section className="section pt-16 md:pt-24">
      <div className="container-x text-center max-w-4xl mx-auto">
        <span className="tag mb-6">SEO consulting · 1-on-1 video calls</span>
        <h1 className="h-display text-5xl md:text-7xl">
          Expert SEO consulting <br />
          <span className="accent-blue">to help you rank higher</span> <br />
          and grow faster<span className="accent-blue">.</span>
        </h1>
        <p className="mt-8 text-lg text-ink/70 max-w-2xl mx-auto">
          Book a 30-minute, 1-hour, or 2-hour video consultation with a senior SEO strategist. Walk away with a clear, prioritized plan to grow organic traffic.
        </p>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <Link href="/book" className="btn-primary">Book a consultation</Link>
          <Link href="/blog" className="btn-secondary">Read SEO blog</Link>
        </div>
        <p className="mt-6 text-sm text-ink/50">No subscriptions · Pay per session · Money-back if unhelpful</p>
      </div>
    </section>
  );
}
