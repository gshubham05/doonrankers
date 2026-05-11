'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const NAV = [
  { label:'Dashboard', href:'/admin/dashboard', icon:'🏠' },
  { label:'New Post',   href:'/admin/blog/new',  icon:'✏️' },
  { label:'Published',  href:'/admin/dashboard?tab=published', icon:'✅' },
  { label:'Drafts',     href:'/admin/dashboard?tab=drafts', icon:'📋' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    router.push('/admin/login');
  }

  return (
    <aside style={{ width:230, background:'linear-gradient(180deg,#0A1628,#112240)', height:'100vh', position:'sticky', top:0, display:'flex', flexDirection:'column', flexShrink:0 }}>
      {/* Logo */}
      <div style={{ padding:'22px 18px', borderBottom:'1px solid rgba(255,255,255,.07)' }}>
        <Link href="/admin/dashboard" style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora,sans-serif', fontWeight:800, color:'#fff', fontSize:17 }}>D</div>
          <div>
            <div style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:14, color:'#fff' }}>DoonAcademy</div>
            <div style={{ fontSize:9, color:'#475569', letterSpacing:'0.6px', textTransform:'uppercase' }}>ADMIN PANEL</div>
          </div>
        </Link>
      </div>
      {/* Nav */}
      <nav style={{ flex:1, padding:'14px 10px', display:'flex', flexDirection:'column', gap:3 }}>
        <div style={{ fontSize:9, color:'#475569', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase', padding:'6px 8px 3px', marginBottom:3 }}>CONTENT</div>
        {NAV.map(item => {
          const active = pathname === item.href.split('?')[0] && !item.href.includes('?');
          return (
            <Link key={item.href} href={item.href} style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 11px', borderRadius:9, textDecoration:'none', background: active?'rgba(30,107,255,.2)':'transparent', border: active?'1px solid rgba(30,107,255,.3)':'1px solid transparent', color: active?'#4D8FFF':'#94A3B8', fontFamily:'DM Sans,sans-serif', fontSize:14, fontWeight: active?600:400, transition:'all .15s' }}>
              <span style={{ fontSize:15 }}>{item.icon}</span>{item.label}
            </Link>
          );
        })}
        <div style={{ fontSize:9, color:'#475569', fontWeight:700, letterSpacing:'1px', textTransform:'uppercase', padding:'14px 8px 3px', marginTop:6 }}>SITE</div>
        <Link href="/" target="_blank" style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 11px', borderRadius:9, textDecoration:'none', color:'#94A3B8', fontSize:13 }}><span>🌐</span> View Website ↗</Link>
        <Link href="/blog" target="_blank" style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 11px', borderRadius:9, textDecoration:'none', color:'#94A3B8', fontSize:13 }}><span>📰</span> View Blog ↗</Link>
      </nav>
      {/* User + logout */}
      <div style={{ padding:'14px 10px', borderTop:'1px solid rgba(255,255,255,.07)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
          <div style={{ width:32, height:32, borderRadius:'50%', background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:700, color:'#fff', fontFamily:'Sora' }}>A</div>
          <div>
            <div style={{ fontSize:12, fontWeight:600, color:'#fff' }}>Admin</div>
            <div style={{ fontSize:10, color:'#475569' }}>Content Manager</div>
          </div>
        </div>
        <button onClick={logout} style={{ width:'100%', padding:'8px 11px', background:'rgba(239,68,68,.12)', color:'#F87171', border:'1px solid rgba(239,68,68,.2)', borderRadius:9, fontFamily:'DM Sans,sans-serif', fontSize:13, fontWeight:600, cursor:'pointer' }}>🚪 Sign Out</button>
      </div>
    </aside>
  );
}
