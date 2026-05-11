import { NextResponse } from 'next/server';
import { signToken, validateCredentials } from '@/lib/auth';

export async function POST(req) {
  const { username, password } = await req.json();
  if (!validateCredentials(username, password)) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }
  const token = await signToken({ username, role: 'admin' });
  const res = NextResponse.json({ success: true });
  res.cookies.set('admin_token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 86400, path: '/' });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete('admin_token');
  return res;
}
