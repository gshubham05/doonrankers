import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || 'doon-academy-secret-key-change-in-production-2025'
);

export async function signToken(payload) {
  return new SignJWT(payload).setProtectedHeader({ alg:'HS256' }).setIssuedAt().setExpirationTime('24h').sign(SECRET);
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload;
  } catch { return null; }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_token')?.value;
  if (!token) return null;
  return verifyToken(token);
}

export function validateCredentials(username, password) {
  return username === (process.env.ADMIN_USERNAME || 'admin') && password === (process.env.ADMIN_PASSWORD || 'DoonAdmin@2025');
}
