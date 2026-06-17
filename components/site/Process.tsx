const steps = [
  { n: '01', t: 'Choose your package', d: 'Pick the session length that matches what you need: quick answer, full strategy, or deep dive.' },
  { n: '02', t: 'Pick a time', d: 'Tell us your website, business and preferred time slot in a 60-second form.' },
  { n: '03', t: 'Pay securely', d: 'Checkout through Stripe. Cards, Apple Pay & Google Pay supported.' },
  { n: '04', t: 'Join the video call', d: 'Get the Google Meet link by email and join with your screen ready to share.' },
];
export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="h-display text-4xl md:text-5xl">How it <span className="accent-blue">works.</span></h2>
          <p className="mt-4 text-ink/70">From booking to action plan in under a week.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="card">
              <div className="accent-blue font-serif text-3xl">{s.n}</div>
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-ink/70">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
