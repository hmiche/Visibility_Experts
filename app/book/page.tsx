import type { Metadata } from 'next';
import BookPageClient from '@/components/site/BookPageClient';

export const metadata: Metadata = {
  title: 'Book an SEO consultation',
  description: 'Book a 30-minute, 1-hour, or 2-hour SEO consulting video call with a senior strategist.',
  alternates: { canonical: '/book' },
};

export default function BookPage({ searchParams }: { searchParams: { package?: '30min'|'1hour'|'2hours' } }) {
  const pkg = searchParams.package && ['30min','1hour','2hours'].includes(searchParams.package) ? searchParams.package : undefined;
  return <BookPageClient initialPackage={pkg} />;
}
