'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import PricingCard from '@/components/site/PricingCard';
import BookingForm from '@/components/forms/BookingForm';
import { PACKAGES } from '@/lib/validators';
import { X } from 'lucide-react';

export default function BookPageClient({ initialPackage }: { initialPackage?: '30min' | '1hour' | '2hours' }) {
  const [selectedPackage, setSelectedPackage] = useState<'30min' | '1hour' | '2hours' | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  // If initialPackage changes or is passed via URL query search param, open the modal
  useEffect(() => {
    const pkgParam = searchParams.get('package');
    const validPackages = ['30min', '1hour', '2hours'];
    if (pkgParam && validPackages.includes(pkgParam)) {
      setSelectedPackage(pkgParam as '30min' | '1hour' | '2hours');
      setIsModalOpen(true);
    } else if (initialPackage && validPackages.includes(initialPackage)) {
      setSelectedPackage(initialPackage);
      setIsModalOpen(true);
    }
  }, [initialPackage, searchParams]);

  const handleOpenModal = (tier: '30min' | '1hour' | '2hours') => {
    setSelectedPackage(tier);
    setIsModalOpen(true);
    // Update the URL query params without reloading/scroll so it's bookmarkable
    router.replace(`/book?package=${tier}`, { scroll: false });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPackage(null);
    // Clear search query param
    router.replace('/book', { scroll: false });
  };

  return (
    <>
      <section className="section pt-16">
        <div className="container-x text-center max-w-3xl mx-auto">
          <h1 className="h-display text-5xl md:text-6xl">Book your <span className="accent-blue">SEO call.</span></h1>
          <p className="mt-5 text-ink/70">Three session lengths. Pay once. Walk away with a real plan.</p>
        </div>
        <div className="container-x mt-14 grid md:grid-cols-3 gap-6">
          <PricingCard
            tier="30min"
            name={PACKAGES['30min'].name}
            duration={PACKAGES['30min'].duration}
            priceCents={PACKAGES['30min'].priceCents}
            bullets={['One focused SEO question', 'Live screen-share review', 'Action checklist by email', 'Recording included']}
            onBook={handleOpenModal}
          />
          <PricingCard
            tier="1hour"
            name={PACKAGES['1hour'].name}
            duration={PACKAGES['1hour'].duration}
            priceCents={PACKAGES['1hour'].priceCents}
            bullets={['Full strategy walk-through', 'Keyword & competitor review', 'Prioritised 90-day plan', 'Recording + notes']}
            featured
            onBook={handleOpenModal}
          />
          <PricingCard
            tier="2hours"
            name={PACKAGES['2hours'].name}
            duration={PACKAGES['2hours'].duration}
            priceCents={PACKAGES['2hours'].priceCents}
            bullets={['Full technical audit', 'Content & backlink strategy', 'Search Console deep dive', 'Custom roadmap document']}
            onBook={handleOpenModal}
          />
        </div>
      </section>

      {/* Booking Form Modal */}
      {isModalOpen && selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-200">
          {/* Backdrop Click */}
          <div className="absolute inset-0" onClick={handleCloseModal}></div>

          {/* Modal Content */}
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-ink/10 flex flex-col p-6 md:p-10 z-10 transition-all transform scale-100 animate-modal-in">
            <button
              onClick={handleCloseModal}
              className="absolute right-6 top-6 text-ink/40 hover:text-ink/90 transition-colors p-2 rounded-full hover:bg-ink/5"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-8 pr-6 pl-6">
              <h2 className="h-display text-3xl md:text-4xl">Tell us about <span className="accent-blue">your site.</span></h2>
              <p className="mt-3 text-ink/70 text-sm">Takes 60 seconds. We'll review before our call.</p>
            </div>

            <BookingForm initialPackage={selectedPackage} />
          </div>
        </div>
      )}

      {/* Inline styles for modal animation */}
      <style jsx global>{`
        @keyframes modalIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-modal-in {
          animation: modalIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        body:has(.fixed) {
          overflow: hidden;
        }
      `}</style>
    </>
  );
}
