import Link from 'next/link';
import { Check } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
type Props = {
  tier: '30min'|'1hour'|'2hours';
  name: string;
  duration: string;
  priceCents: number;
  bullets: string[];
  featured?: boolean;
  onBook?: (tier: '30min'|'1hour'|'2hours') => void;
};
export default function PricingCard({ tier, name, duration, priceCents, bullets, featured, onBook }: Props) {
  return (
    <div className={`card flex flex-col ${featured ? 'border-ink bg-ink text-white' : ''}`}>
      <div className="flex items-baseline justify-between">
        <h3 className="h-display text-2xl">{name}</h3>
        {featured && <span className="text-xs px-2 py-1 bg-accent text-white rounded-full">Popular</span>}
      </div>
      <p className={`mt-1 text-sm ${featured ? 'text-white/60' : 'text-ink/60'}`}>{duration}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-sans font-bold text-4xl tracking-tight">{formatPrice(priceCents)}</span>
        <span className={`text-sm ${featured ? 'text-white/60' : 'text-ink/60'}`}>/ session</span>
      </div>
      <ul className="mt-6 space-y-3 text-sm flex-1">
        {bullets.map(b => (
          <li key={b} className="flex gap-2"><Check size={18} className={featured ? 'text-accent-soft' : 'text-accent'} /><span>{b}</span></li>
        ))}
      </ul>
      {onBook ? (
        <button onClick={() => onBook(tier)} className={`mt-8 text-center w-full ${featured ? 'btn-primary' : 'btn-dark'}`}>Book now</button>
      ) : (
        <Link href={`/book?package=${tier}`} className={`mt-8 text-center ${featured ? 'btn-primary' : 'btn-dark'}`}>Book now</Link>
      )}
    </div>
  );
}
