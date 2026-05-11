'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true); setError('');
    const res = await fetch('/api/admin/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (res.ok) { router.push('/admin/dashboard'); } else { setError('Invalid username or password.'); }
    setLoading(false);
  }

  const inp = { width:'100%', padding:'12px 16px', border:'1.5px solid #E2E8F0', borderRadius:10, fontFamily:'DM Sans,sans-serif', fontSize:15, outline:'none', boxSizing:'border-box', transition:'border .2s, box-shadow .2s' };

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'linear-gradient(135deg,#0A1628,#112240)', padding:24, position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:'10%', right:'15%', width:280, height:280, borderRadius:'50%', background:'radial-gradient(circle,rgba(30,107,255,.1) 0%,transparent 70%)', pointerEvents:'none' }} />
      <div style={{ width:'100%', maxWidth:400, background:'#fff', borderRadius:24, padding:'38px 34px', boxShadow:'0 24px 80px rgba(0,0,0,.3)', position:'relative', zIndex:1 }}>
        <div style={{ textAlign:'center', marginBottom:30 }}>
          <div style={{ width:54, height:54, borderRadius:14, background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', fontSize:24, fontWeight:800, color:'#fff', fontFamily:'Sora,sans-serif' }}>D</div>
          <h1 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:20, color:'#0A1628', marginBottom:4 }}>DoonAcademy Admin</h1>
          <p style={{ fontSize:13, color:'#64748B' }}>Sign in to manage your blog</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <div>
              <label style={{ fontSize:13, fontWeight:600, color:'#334155', fontFamily:'Sora,sans-serif', display:'block', marginBottom:5 }}>Username</label>
              <input type="text" placeholder="admin" value={form.username} onChange={e => setForm({...form, username:e.target.value})} required style={inp} onFocus={e => { e.target.style.borderColor='#1E6BFF'; e.target.style.boxShadow='0 0 0 3px rgba(30,107,255,.12)'; }} onBlur={e => { e.target.style.borderColor='#E2E8F0'; e.target.style.boxShadow=''; }} />
            </div>
            <div>
              <label style={{ fontSize:13, fontWeight:600, color:'#334155', fontFamily:'Sora,sans-serif', display:'block', marginBottom:5 }}>Password</label>
              <input type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({...form, password:e.target.value})} required style={inp} onFocus={e => { e.target.style.borderColor='#1E6BFF'; e.target.style.boxShadow='0 0 0 3px rgba(30,107,255,.12)'; }} onBlur={e => { e.target.style.borderColor='#E2E8F0'; e.target.style.boxShadow=''; }} />
            </div>
            {error && <div style={{ padding:'11px 14px', background:'#FEF2F2', border:'1px solid #FECACA', borderRadius:9, color:'#DC2626', fontSize:13 }}>⚠️ {error}</div>}
            <button type="submit" disabled={loading} style={{ padding:'14px', background: loading?'#94A3B8':'linear-gradient(135deg,#1E6BFF,#0047CC)', color:'#fff', border:'none', borderRadius:12, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:15, cursor: loading?'not-allowed':'pointer', boxShadow: loading?'none':'0 4px 16px rgba(30,107,255,.35)', marginTop:4 }}>
              {loading ? 'Signing in…' : 'Sign In →'}
            </button>
          </div>
        </form>
        <div style={{ marginTop:22, padding:'12px 14px', background:'#F8FAFF', borderRadius:9, border:'1px solid #E2E8F0' }}>
          <div style={{ fontSize:11, color:'#94A3B8', marginBottom:3, fontWeight:600 }}>Default credentials</div>
          <div style={{ fontSize:11, color:'#94A3B8', fontFamily:'monospace' }}>Username: admin &nbsp; Password: DoonAdmin@2025</div>
          <div style={{ fontSize:10, color:'#CBD5E1', marginTop:4 }}>Change via ADMIN_USERNAME & ADMIN_PASSWORD env vars</div>
        </div>
      </div>
    </div>
  );
}
