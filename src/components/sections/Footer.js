import Link from 'next/link';
import { SITE, CLASSES, LOCAL_AREAS } from '@/lib/constants';

export default function Footer() {
  const yr = new Date().getFullYear();
  const boards = [
    { key:'cbse', label:'CBSE', color:'#4D8FFF' },
    { key:'icse', label:'ICSE', color:'#F5A623' },
    { key:'ib',   label:'IB',   color:'#00C9A7' },
  ];
  return (
    <footer style={{ background:'#0A1628', color:'#fff' }}>
      <div className="container" style={{ padding:'56px 24px 40px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:44 }} className="ft-grid">
          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
              <img src="/logo.png" alt="DoonRankers" style={{ height:64, width:'auto', objectFit:'contain', filter:'brightness(1)' }} />
            </div>
            <p style={{ fontSize:14, color:'#94A3B8', lineHeight:1.8, marginBottom:18, maxWidth:280 }}>
              Dehradun most trusted coaching institute for CBSE, ICSE and IB students from Class 6 to 12. Expert faculty, small batches, 90%+ results since 2019.
            </p>
            {[{ic:'📍',t:SITE.address},{ic:'📞',t:SITE.phone},{ic:'📧',t:SITE.email}].map(c => (
              <div key={c.t} style={{ display:'flex', gap:8, fontSize:13, color:'#94A3B8', marginBottom:8 }}><span>{c.ic}</span><span>{c.t}</span></div>
            ))}
            <div style={{ display:'flex', gap:10, marginTop:18 }}>
              {[{h:SITE.instagram,l:'📸'},{h:SITE.youtube,l:'▶️'},{h:SITE.facebook,l:'👍'},{h:'https://wa.me/919837218345',l:'💬'}].map(s => (
                <a key={s.l} href={s.h} target="_blank" rel="noreferrer" style={{ width:36, height:36, borderRadius:10, background:'rgba(255,255,255,.07)', border:'1px solid rgba(255,255,255,.1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:15, textDecoration:'none' }}>{s.l}</a>
              ))}
            </div>
          </div>
          {/* Quick links */}
          <div>
            <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:13, color:'#fff', marginBottom:18, textTransform:'uppercase', letterSpacing:'1px' }}>Quick Links</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:9 }}>
              {[{l:'Home',h:'/'},{l:'About Us',h:'/about'},{l:'Free Demo',h:'/free-demo'},{l:'Results',h:'/#results'},{l:'Blog',h:'/blog'},{l:'Contact',h:'/contact'},...LOCAL_AREAS.map(a => ({l:`Coaching near ${a.name}`,h:`/local/${a.slug}`}))].map(lk => (
                <Link key={lk.h} href={lk.h} style={{ fontSize:13, color:'#94A3B8', textDecoration:'none' }}>→ {lk.l}</Link>
              ))}
            </div>
          </div>
          {/* CBSE + ICSE links */}
          <div>
            <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:13, color:'#4D8FFF', marginBottom:14, textTransform:'uppercase', letterSpacing:'1px' }}>CBSE Courses</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:7, marginBottom:22 }}>
              {CLASSES.map(c => <Link key={c} href={`/cbse/class-${c}`} style={{ fontSize:13, color:'#94A3B8', textDecoration:'none' }}>CBSE Class {c}</Link>)}
            </div>
            <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:13, color:'#F5A623', marginBottom:14, textTransform:'uppercase', letterSpacing:'1px' }}>ICSE Courses</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
              {CLASSES.map(c => <Link key={c} href={`/icse/class-${c}`} style={{ fontSize:13, color:'#94A3B8', textDecoration:'none' }}>ICSE Class {c}</Link>)}
            </div>
          </div>
          {/* IB + WhatsApp */}
          <div>
            <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:13, color:'#00C9A7', marginBottom:14, textTransform:'uppercase', letterSpacing:'1px' }}>IB Courses</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:7, marginBottom:24 }}>
              {CLASSES.map(c => <Link key={c} href={`/ib/class-${c}`} style={{ fontSize:13, color:'#94A3B8', textDecoration:'none' }}>IB Class {c}</Link>)}
            </div>
            <div style={{ padding:18, background:'rgba(37,211,102,.1)', borderRadius:14, border:'1px solid rgba(37,211,102,.2)' }}>
              <div style={{ fontFamily:'Sora', fontWeight:600, fontSize:13, color:'#fff', marginBottom:6 }}>💬 Quick Connect</div>
              <p style={{ fontSize:12, color:'#94A3B8', marginBottom:12, lineHeight:1.6 }}>Get instant answers about admissions and demo classes.</p>
              <a href="https://wa.me/919837218345" target="_blank" rel="noreferrer" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, padding:'9px', background:'#25D366', color:'#fff', borderRadius:10, fontSize:13, fontWeight:600, fontFamily:'Sora', textDecoration:'none' }}>WhatsApp Now</a>
            </div>
          </div>
        </div>
      </div>
      <div style={{ borderTop:'1px solid rgba(255,255,255,.07)', padding:'18px 24px' }}>
        <div className="container" style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:10 }}>
          <div style={{ fontSize:13, color:'#64748B' }}>© {yr} DoonAcademy. All rights reserved. | Best Coaching Institute in Dehradun</div>
          <div style={{ display:'flex', gap:20 }}>
            {[{l:'Privacy Policy',h:'/privacy'},{l:'Terms',h:'/terms'},{l:'Sitemap',h:'/sitemap.xml'}].map(l => (
              <Link key={l.h} href={l.h} style={{ fontSize:13, color:'#64748B', textDecoration:'none' }}>{l.l}</Link>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:1024px){.ft-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:600px){.ft-grid{grid-template-columns:1fr!important}}`}</style>
    </footer>
  );
}
