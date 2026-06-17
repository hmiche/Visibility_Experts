import Hero from '@/components/site/Hero';
import Benefits from '@/components/site/Benefits';
import Process from '@/components/site/Process';
import Pricing from '@/components/site/Pricing';
import Stats from '@/components/site/Stats';
import Testimonials from '@/components/site/Testimonials';
import FAQ from '@/components/site/FAQ';
import BlogPreview from '@/components/site/BlogPreview';
import CTA from '@/components/site/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Benefits />
      <Process />
      <Pricing />
      <Testimonials />
      <FAQ />
      <BlogPreview />
      <CTA />
    </>
  );
}
