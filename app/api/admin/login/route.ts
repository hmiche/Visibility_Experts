import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { createAdminSession, destroyAdminSession } from '@/lib/auth';

export async function POST(req: Request) {
  const { email, password } = await req.json();
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return NextResponse.json({ error: 'Admin not configured' }, { status: 500 });
  // Accept plaintext compare for simplicity; supports hashed too
  const ok = email === ADMIN_EMAIL && (
    password === ADMIN_PASSWORD ||
    (ADMIN_PASSWORD.startsWith('$2') && bcrypt.compareSync(password, ADMIN_PASSWORD))
  );
  if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  await createAdminSession(email);
  return NextResponse.json({ ok: true });
}

export async function DELETE() { destroyAdminSession(); return NextResponse.json({ ok: true }); }
