export default function Stats() {
  const stats = [
    { n: '1,200+', l: 'consultations delivered' },
    { n: '92%', l: 'clients rebook within 6 months' },
    { n: '38', l: 'industries served' },
    { n: '4.9/5', l: 'average session rating' },
  ];
  return (
    <section className="bg-ink text-white">
      <div className="container-x py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map(s => (
          <div key={s.l}><div className="h-display text-4xl md:text-5xl">{s.n}</div><div className="mt-2 text-xs uppercase tracking-widest text-white/60">{s.l}</div></div>
        ))}
      </div>
    </section>
  );
}
