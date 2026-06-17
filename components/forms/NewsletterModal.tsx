'use client';
import { useState } from 'react';
import { Gift, X } from 'lucide-react';

export default function NewsletterModal({ email, onSubscribe, onSkip }: {
  email: string; onSubscribe: (consent: boolean) => void; onSkip: () => void;
}) {
  const [val, setVal] = useState(email);
  const [consent, setConsent] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    setLoading(true);
    try {
      await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: val, consent, source: 'booking_modal' }) });
    } catch {}
    onSubscribe(consent);
  };

  return (
    <div className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 relative">
        <button onClick={onSkip} className="absolute top-4 right-4 p-2 text-ink/40 hover:text-ink"><X size={20} /></button>
        <div className="w-14 h-14 rounded-2xl bg-accent-soft text-accent flex items-center justify-center mb-5"><Gift size={26} /></div>
        <h3 className="h-display text-2xl">Free SEO checklist <span className="accent-blue">before your call.</span></h3>
        <p className="mt-3 text-sm text-ink/70">Join our newsletter and we'll email you our 47-point SEO audit checklist to prepare for your consultation.</p>
        <input value={val} onChange={(e) => setVal(e.target.value)} type="email" className="mt-5 w-full rounded-xl border border-ink/15 px-4 py-3 text-sm" />
        <label className="mt-3 flex items-start gap-2 text-xs text-ink/60">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
          I agree to receive SEO tips and updates. Unsubscribe anytime.
        </label>
        <div className="mt-6 flex flex-col gap-2">
          <button onClick={handleSubscribe} disabled={loading} className="btn-primary w-full">{loading ? 'Saving…' : 'Subscribe & continue'}</button>
          <button onClick={onSkip} className="text-sm text-ink/60 hover:text-ink py-2">No thanks, continue to payment</button>
        </div>
      </div>
    </div>
  );
}
