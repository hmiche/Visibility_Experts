import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="bg-ink text-white/80 mt-24">
      <div className="container-x py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="font-serif text-2xl text-white font-bold">WebsiteSEO<span className="accent-blue">Pro</span></div>
          <p className="mt-3 text-sm text-white/60 max-w-xs">Expert SEO consulting. Rank higher, attract qualified traffic, and grow predictably.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/book">30-min Quick Call</Link></li>
            <li><Link href="/book">1-hour Strategy</Link></li>
            <li><Link href="/book">2-hour Deep Dive</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/blog">SEO Blog</Link></li>
            <li><Link href="/blog/category/Technical-SEO">Technical SEO</Link></li>
            <li><Link href="/blog/category/Local-SEO">Local SEO</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/#faq">FAQ</Link></li>
            <li><Link href="/admin/login">Admin</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">© {new Date().getFullYear()} WebsiteSEOPro.</div>
    </footer>
  );
}
