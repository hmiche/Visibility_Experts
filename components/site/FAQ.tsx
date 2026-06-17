'use client';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
const faqs = [
  { q: 'How are the calls delivered?', a: 'Via Google Meet. You\'ll get the link by email after payment.' },
  { q: 'Do you offer refunds?', a: 'Yes. If you find the session unhelpful within 7 days, email us for a full refund.' },
  { q: 'Can I book for my agency / multiple sites?', a: 'Absolutely. Pick the Deep Dive and we\'ll cover up to 3 properties in one session.' },
  { q: 'Will I get a recording?', a: 'Yes — every session is recorded and the link is shared right after.' },
  { q: 'Do you implement changes too?', a: 'These calls are strategic. We can refer you to trusted implementation partners if needed.' },
];
export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section bg-cream">
      <div className="container-x max-w-3xl">
        <h2 className="h-display text-4xl md:text-5xl text-center">Frequently <span className="accent-blue">asked.</span></h2>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="card !p-0 overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between text-left px-6 py-5">
                <span className="font-semibold">{f.q}</span>{open === i ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              {open === i && <div className="px-6 pb-6 text-ink/70">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }) }} />
    </section>
  );
}
