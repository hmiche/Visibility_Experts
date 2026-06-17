import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
const SECRET = new TextEncoder().encode(process.env.ADMIN_JWT_SECRET || 'dev-secret-change-me');
const COOKIE = 've_admin';

export async function createAdminSession(email: string) {
  const token = await new SignJWT({ email, role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime('7d').sign(SECRET);
  cookies().set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 });
}
export async function getAdminSession() {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  try { const { payload } = await jwtVerify(token, SECRET); return payload as { email: string; role: string }; }
  catch { return null; }
}
export function destroyAdminSession() { cookies().delete(COOKIE); }
