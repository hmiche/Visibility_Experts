import AdminSidebar from '@/components/admin/AdminSidebar';
import { headers } from 'next/headers';
export const metadata = { title: 'Admin', robots: { index: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const h = headers();
  const path = h.get('x-pathname') || '';
  const isLogin = path.endsWith('/admin/login');
  if (isLogin) return <>{children}</>;
  return (
    <div className="flex bg-cream min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-8">{children}</div>
    </div>
  );
}
