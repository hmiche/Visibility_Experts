'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async (e: any) => {
    e.preventDefault(); setLoading(true); setErr('');
    const res = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    const json = await res.json();
    if (json.ok) router.push('/admin'); else setErr(json.error || 'Failed');
    setLoading(false);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream p-6">
      <form onSubmit={submit} className="bg-white rounded-2xl p-8 w-full max-w-sm border border-ink/10">
        <h1 className="h-display text-3xl mb-6">Admin <span className="accent-blue">login.</span></h1>
        <label className="text-sm font-medium">Email</label>
        <input className="w-full border rounded-xl px-3 py-2 mt-1 mb-4" value={email} onChange={(e)=>setEmail(e.target.value)} type="email" required />
        <label className="text-sm font-medium">Password</label>
        <input className="w-full border rounded-xl px-3 py-2 mt-1 mb-4" value={password} onChange={(e)=>setPassword(e.target.value)} type="password" required />
        {err && <p className="text-sm text-red-600 mb-3">{err}</p>}
        <button disabled={loading} className="btn-primary w-full">{loading ? '...' : 'Sign in'}</button>
      </form>
    </div>
  );
}
