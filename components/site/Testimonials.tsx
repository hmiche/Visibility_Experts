const items = [
  { q: 'In one hour we mapped out a content plan that doubled our organic traffic in 4 months.', a: 'Sarah Chen', r: 'Founder, TechCorp' },
  { q: 'The technical audit alone paid for itself ten times over. Clear, prioritised, no fluff.', a: 'Marc Lefèvre', r: 'CMO, Atelier' },
  { q: 'Finally an SEO conversation that doesn\u2019t talk down to me. Actionable from minute one.', a: 'Priya Shah', r: 'Owner, Bloom Studio' },
];
export default function Testimonials() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="h-display text-4xl md:text-5xl">Operators who got their <span className="accent-blue">rankings back.</span></h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {items.map(t => (
            <figure key={t.a} className="card">
              <blockquote className="text-ink/80 leading-relaxed">"{t.q}"</blockquote>
              <figcaption className="mt-6 text-sm"><div className="font-semibold">{t.a}</div><div className="text-ink/60">{t.r}</div></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
