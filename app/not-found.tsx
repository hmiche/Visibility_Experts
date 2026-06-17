import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-xl text-center">
        <h1 className="h-display text-6xl">404<span className="accent-blue">.</span></h1>
        <p className="mt-4 text-ink/70">We couldn't find that page.</p>
        <Link href="/" className="btn-primary mt-8">Back home</Link>
      </div>
    </section>
  );
}
