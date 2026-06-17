import { ShieldCheck, Search, FileText, MapPin, ShoppingBag, BarChart3 } from 'lucide-react';
const items = [
  { icon: ShieldCheck, title: 'Technical SEO audits', desc: 'Crawlability, Core Web Vitals, indexation, schema and site architecture diagnosed in detail.' },
  { icon: Search, title: 'Keyword research strategy', desc: 'Find high-intent keywords your competitors miss and turn them into ranking pages.' },
  { icon: FileText, title: 'Content strategy', desc: 'Topical maps, content clusters, and editorial plans that compound organic growth.' },
  { icon: MapPin, title: 'Local SEO', desc: 'Google Business Profile, citations, and local pack rankings for service-area businesses.' },
  { icon: ShoppingBag, title: 'E-commerce SEO', desc: 'Category & product page optimisation, faceted navigation, and merchandising.' },
  { icon: BarChart3, title: 'Search Console analysis', desc: 'Diagnose drops, fix manual actions, and turn impressions into clicks.' },
];
export default function Benefits() {
  return (
    <section className="section bg-cream">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="h-display text-4xl md:text-5xl">What we'll cover <span className="accent-blue">together.</span></h2>
          <p className="mt-4 text-ink/70">Pick a session length and bring your toughest question. You'll leave with an action plan.</p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card">
              <div className="w-12 h-12 rounded-xl bg-accent-soft text-accent flex items-center justify-center"><Icon size={22} /></div>
              <h3 className="mt-5 font-semibold text-lg">{title}</h3>
              <p className="mt-2 text-sm text-ink/70 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
