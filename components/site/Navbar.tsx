'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-ink/5">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight">visibility<span className="accent-blue">.</span></Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-ink/80">
          <Link href="/book" className="hover:text-ink">Book a call</Link>
          <Link href="/blog" className="hover:text-ink">Blog</Link>
          <Link href="/#process" className="hover:text-ink">How it works</Link>
          <Link href="/#faq" className="hover:text-ink">FAQ</Link>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link href="/book" className="btn-primary text-sm">Book a consultation</Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-ink/5 px-6 py-4 space-y-3 bg-white">
          <Link href="/book" className="block">Book a call</Link>
          <Link href="/blog" className="block">Blog</Link>
          <Link href="/#faq" className="block">FAQ</Link>
          <Link href="/book" className="btn-primary w-full">Book a consultation</Link>
        </div>
      )}
    </header>
  );
}
