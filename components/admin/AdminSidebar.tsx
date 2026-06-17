'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Calendar, FileText, Mail, LogOut } from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const items = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
    { href: '/admin/blog', label: 'Blog', icon: FileText },
    { href: '/admin/newsletter', label: 'Newsletter', icon: Mail },
  ];
  const logout = async () => { await fetch('/api/admin/login', { method: 'DELETE' }); router.push('/admin/login'); };
  return (
    <aside className="w-60 bg-ink text-white/80 min-h-screen p-6 flex flex-col">
      <Link href="/admin" className="font-serif text-2xl font-bold text-white mb-10">visibility<span className="accent-blue">.</span></Link>
      <nav className="space-y-1 flex-1">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/admin' && pathname.startsWith(href));
          return (
            <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${active ? 'bg-white/10 text-white' : 'hover:bg-white/5'}`}>
              <Icon size={18} />{label}
            </Link>
          );
        })}
      </nav>
      <button onClick={logout} className="flex items-center gap-2 text-sm text-white/60 hover:text-white"><LogOut size={16}/> Sign out</button>
    </aside>
  );
}
