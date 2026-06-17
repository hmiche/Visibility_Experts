import './globals.css';
import type { Metadata } from 'next';
import { SITE } from '@/lib/seo';
import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Expert SEO Consulting`, template: `%s — ${SITE.name}` },
  description: SITE.description,
  openGraph: { type: 'website', siteName: SITE.name, url: SITE.url, title: SITE.name, description: SITE.description },
  twitter: { card: 'summary_large_image', site: SITE.twitter },
  alternates: { canonical: SITE.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ProfessionalService',
          name: SITE.name, url: SITE.url, description: SITE.description,
          areaServed: 'Worldwide', serviceType: 'SEO Consulting',
        }) }} />
      </body>
    </html>
  );
}
