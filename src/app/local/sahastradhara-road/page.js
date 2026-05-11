import Link from 'next/link';
import LeadForm from '@/components/forms/LeadForm';

export const metadata = {
  title: 'Best Coaching Institute near Sahastradhara Road, Dehradun | CBSE ICSE IB | DoonAcademy',
  description: 'Top coaching institute near Sahastradhara Road Dehradun. Expert CBSE, ICSE & IB coaching for Class 6–12. Small batches, 90%+ results, free demo. Serving students near Sahastradhara Road.',
  alternates: { canonical: 'https://www.doonacademy.in/local/sahastradhara-road' },
};

export default function LocalPage() {
  return (
    <div style={{ background:'#F8FAFF', minHeight:'100vh', paddingTop:90 }}>
      <section style={{ background:'radial-gradient(ellipse at 20% 50%,rgba(30,107,255,.08) 0%,transparent 55%),#F8FAFF', padding:'58px 24px 76px' }}>
        <div className="container">
          <nav style={{ display:'flex', gap:8, fontSize:13, color:'#94A3B8', marginBottom:22 }}>
            <Link href="/" style={{ color:'#94A3B8', textDecoration:'none' }}>Home</Link>
            <span>›</span>
            <span style={{ color:'#1E6BFF', fontWeight:600 }}>Coaching near Sahastradhara Road</span>
          </nav>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 400px', gap:48, alignItems:'start' }} className="local-grid">
            <div>
              <div className="badge" style={{ marginBottom:18 }}>📍 Serving Students near Sahastradhara Road</div>
              <h1 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(26px,4vw,50px)', color:'#0A1628', lineHeight:1.1, marginBottom:18 }}>
                Best Coaching Institute <span style={{ color:'#1E6BFF' }}>near Sahastradhara Road</span>, Dehradun
              </h1>
              <p style={{ fontSize:17, color:'#475569', lineHeight:1.7, marginBottom:28 }}>
                DoonAcademy is the most trusted coaching institute for students near Sahastradhara Road, Dehradun. We offer expert CBSE, ICSE & IB coaching for Class 6–12, with both online and offline options. Students from Sahastradhara Road can easily reach our Rajpur Road centre in under 10 minutes.
              </p>
              <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
                <Link href="/free-demo" className="btn-blue">🎓 Book Free Demo</Link>
                <Link href="/about" className="btn-outline">Learn More</Link>
              </div>
            </div>
            <div><LeadForm title="Book Free Demo near Sahastradhara Road" /></div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background:'#fff' }}>
        <div className="container" style={{ maxWidth:860 }}>
          <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(22px,3vw,34px)', color:'#0A1628', textAlign:'center', marginBottom:36 }}>
            Why Students from Sahastradhara Road Choose DoonAcademy
          </h2>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }} className="l-ben">
            {['Only 5–10 minutes from Sahastradhara Road by auto/car','Online classes for students preferring home learning','Morning, afternoon & evening batches around school hours','Dedicated Sahastradhara Road students WhatsApp group for doubt-clearing','Flexible batch timings — never miss a session','Transparent weekly reports sent directly to parents'].map((b,i) => (
              <div key={i} style={{ display:'flex', gap:12, padding:'14px 16px', background:'#F8FAFF', borderRadius:12, border:'1px solid #E2E8F0' }}>
                <div style={{ width:22, height:22, borderRadius:'50%', background:'#1E6BFF', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                </div>
                <span style={{ fontSize:14, color:'#334155' }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background:'#F8FAFF' }}>
        <div className="container" style={{ maxWidth:960 }}>
          <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(22px,3vw,34px)', color:'#0A1628', textAlign:'center', marginBottom:36 }}>Courses for Sahastradhara Road Students</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:18 }} className="l-courses">
            {[{board:'cbse',name:'CBSE',icon:'📘',color:'#1E6BFF',bg:'#EBF2FF'},{board:'icse',name:'ICSE',icon:'📗',color:'#E07B00',bg:'#FFF4E6'},{board:'ib',name:'IB',icon:'📙',color:'#009980',bg:'#E6FFF9'}].map(c => (
              <Link key={c.board} href={`/${c.board}/class-10`} style={{ padding:22, borderRadius:18, background:c.bg, border:`1.5px solid ${c.color}20`, textDecoration:'none', display:'block' }}>
                <div style={{ fontSize:34, marginBottom:10 }}>{c.icon}</div>
                <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:17, color:'#0A1628', marginBottom:6 }}>{c.name} Coaching</div>
                <p style={{ fontSize:13, color:'#475569', lineHeight:1.6, marginBottom:10 }}>{c.name} coaching for Class 6–12 near Sahastradhara Road</p>
                <span style={{ color:c.color, fontWeight:600, fontSize:13 }}>Explore {c.name} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding:'0 24px 56px' }}>
        <div className="container" style={{ maxWidth:860 }}>
          <h3 style={{ fontFamily:'Sora', fontWeight:600, fontSize:15, color:'#64748B', marginBottom:14 }}>Also Serving Students From:</h3>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
            <Link href="/local/rajpur-road" style={{padding:"8px 16px",background:"#EBF2FF",color:"#1E6BFF",borderRadius:50,fontSize:13,fontWeight:600,fontFamily:"Sora,sans-serif",textDecoration:"none"}}>Rajpur Road</Link> <Link href="/local/ballupur" style={{padding:"8px 16px",background:"#EBF2FF",color:"#1E6BFF",borderRadius:50,fontSize:13,fontWeight:600,fontFamily:"Sora,sans-serif",textDecoration:"none"}}>Ballupur</Link> <Link href="/local/clement-town" style={{padding:"8px 16px",background:"#EBF2FF",color:"#1E6BFF",borderRadius:50,fontSize:13,fontWeight:600,fontFamily:"Sora,sans-serif",textDecoration:"none"}}>Clement Town</Link> <Link href="/local/premnagar" style={{padding:"8px 16px",background:"#EBF2FF",color:"#1E6BFF",borderRadius:50,fontSize:13,fontWeight:600,fontFamily:"Sora,sans-serif",textDecoration:"none"}}>Premnagar</Link> <Link href="/local/race-course" style={{padding:"8px 16px",background:"#EBF2FF",color:"#1E6BFF",borderRadius:50,fontSize:13,fontWeight:600,fontFamily:"Sora,sans-serif",textDecoration:"none"}}>Race Course</Link>
          </div>
        </div>
      </section>
      <style>{`@media(max-width:900px){.local-grid{grid-template-columns:1fr!important}.l-ben{grid-template-columns:1fr!important}.l-courses{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
