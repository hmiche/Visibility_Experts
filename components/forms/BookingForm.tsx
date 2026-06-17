'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bookingSchema, type BookingInput, PACKAGES } from '@/lib/validators';
import NewsletterModal from './NewsletterModal';

export default function BookingForm({ initialPackage }: { initialPackage?: '30min'|'1hour'|'2hours' }) {
  const { register, handleSubmit, formState: { errors }, getValues } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { packageType: initialPackage || '1hour' },
  });
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<BookingInput | null>(null);

  const onSubmit = (data: BookingInput) => {
    setFormData(data);
    setShowModal(true);
  };

  const proceedToCheckout = async (subscribe: { email?: string; consent: boolean } | null) => {
    if (!formData) return;
    setSubmitting(true);
    const payload = { ...formData, subscribeNewsletter: !!subscribe, newsletterConsent: !!subscribe?.consent };
    try {
      const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const json = await res.json();
      if (json.url) window.location.href = json.url;
      else alert(json.error || 'Could not start checkout');
    } catch (e) { alert('Network error'); }
    finally { setSubmitting(false); }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          <Field label="Full name" error={errors.fullName?.message}>
            <input {...register('fullName')} className="input" placeholder="Jane Doe" />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input {...register('email')} type="email" className="input" placeholder="jane@company.com" />
          </Field>
          <Field label="Website URL" error={errors.websiteUrl?.message}>
            <input {...register('websiteUrl')} className="input" placeholder="https://" />
          </Field>
          <Field label="Business type" error={errors.businessType?.message}>
            <input {...register('businessType')} className="input" placeholder="SaaS / E-commerce / Agency..." />
          </Field>
          <Field label="Preferred date" error={errors.preferredDate?.message}>
            <input {...register('preferredDate')} type="date" className="input" />
          </Field>
          <Field label="Preferred time" error={errors.preferredTime?.message}>
            <input {...register('preferredTime')} type="time" className="input" />
          </Field>
          <Field label="Package" error={errors.packageType?.message}>
            <select {...register('packageType')} className="input">
              {Object.entries(PACKAGES).map(([k, v]) => <option key={k} value={k}>{v.name} — {v.duration}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Main SEO problem you want to solve" error={errors.mainProblem?.message}>
          <textarea {...register('mainProblem')} rows={5} className="input" placeholder="Tell us about your current SEO challenges..." />
        </Field>
        <button type="submit" disabled={submitting} className="btn-primary w-full md:w-auto">
          {submitting ? 'Loading…' : 'Continue to payment'}
        </button>
      </form>

      {showModal && formData && (
        <NewsletterModal
          email={formData.email}
          onSubscribe={(consent) => proceedToCheckout({ email: formData.email, consent })}
          onSkip={() => proceedToCheckout(null)}
        />
      )}

      <style jsx>{`
        .input { width: 100%; border: 1px solid rgba(10,10,10,0.15); border-radius: 12px; padding: 12px 14px; font-size: 14px; background:white; outline:none; }
        .input:focus { border-color: #2B4BFF; box-shadow: 0 0 0 3px rgba(43,75,255,0.12); }
      `}</style>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-ink mb-1.5">{label}</label>
      {children}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
