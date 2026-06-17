import PricingCard from './PricingCard';
import { PACKAGES } from '@/lib/validators';
export default function Pricing() {
  return (
    <section id="pricing" className="section bg-cream">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="h-display text-4xl md:text-5xl">Pick your <span className="accent-blue">session.</span></h2>
          <p className="mt-4 text-ink/70">Transparent, one-off pricing. No retainers, no surprises.</p>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          <PricingCard tier="30min" name={PACKAGES['30min'].name} duration={PACKAGES['30min'].duration} priceCents={PACKAGES['30min'].priceCents}
            bullets={['One focused SEO question','Live screen-share review','Action checklist by email','Recording included']} />
          <PricingCard tier="1hour" name={PACKAGES['1hour'].name} duration={PACKAGES['1hour'].duration} priceCents={PACKAGES['1hour'].priceCents}
            bullets={['Full strategy walk-through','Keyword & competitor review','Prioritised 90-day plan','Recording + notes']} featured />
          <PricingCard tier="2hours" name={PACKAGES['2hours'].name} duration={PACKAGES['2hours'].duration} priceCents={PACKAGES['2hours'].priceCents}
            bullets={['Full technical audit','Content & backlink strategy','Search Console deep dive','Custom roadmap document']} />
        </div>
      </div>
    </section>
  );
}
