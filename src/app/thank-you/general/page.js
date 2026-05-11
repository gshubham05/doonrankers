'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { TESTIMONIALS } from '@/lib/constants';

export default function ThankYouPage() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.gtag?.('event', 'conversion', { send_to: 'AW-CONVERSION_ID/LABEL', value: 1, currency: 'INR' });
      window.gtag?.('event', 'generate_lead', { board: 'general', value: 1, currency: 'INR' });
      window.fbq?.('track', 'Lead', { content_category: 'GENERAL', value: 1, currency: 'INR' });
      window.fbq?.('track', 'CompleteRegistration');
      window.dataLayer?.push({ event: 'demo_booked', board: 'general', page: 'thank_you' });
    }
  }, []);

  return (
    <div style={{ background:'#F8FAFF', minHeight:'100vh', paddingTop:90 }}>
      {/* Success Hero */}
      <section style={{ background:'linear-gradient(135deg,#0A1628,#112240)', padding:'60px 24px 80px', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'10%', right:'10%', width:300, height:300, borderRadius:'50%', background:`radial-gradient(circle,$#1E6BFF15 0%,transparent 70%)`, pointerEvents:'none' }} />
        <div style={{ maxWidth:660, margin:'0 auto', position:'relative', zIndex:1 }}>
          <div style={{ width:76, height:76, borderRadius:'50%', background:'linear-gradient(135deg,#25D366,#128C7E)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 22px', boxShadow:'0 8px 30px rgba(37,211,102,.4)' }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(37,211,102,.15)', color:'#25D366', padding:'8px 16px', borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:13, marginBottom:18, border:'1px solid rgba(37,211,102,.2)' }}>✅ Request Submitted Successfully</div>
          <h1 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(26px,4vw,44px)', color:'#fff', marginBottom:14, lineHeight:1.1 }}>
            Thank You! Your Free Demo{" "}
            <span style={{ background:'linear-gradient(135deg,#F5A623,#FFD07A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>is Confirmed</span>
          </h1>
          <p style={{ color:'rgba(255,255,255,.8)', fontSize:'clamp(15px,2vw,18px)', lineHeight:1.6, marginBottom:8 }}>
            Our academic counselor will contact you within <strong style={{ color:'#fff' }}>30 minutes</strong> to confirm your your course demo class slot.
          </p>
          <p style={{ color:'#64748B', fontSize:14, marginBottom:34 }}>📞 Expect a call from <strong style={{ color:'rgba(255,255,255,.7)' }}>+91-9837218345</strong></p>
          <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
            <a href="https://wa.me/919837218345?text=Hi!%20I%20just%20booked%20a%20free%20demo.%20Please%20confirm%20my%20slot." target="_blank" rel="noreferrer"
              style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'15px 34px', background:'linear-gradient(135deg,#25D366,#128C7E)', color:'#fff', borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:15, textDecoration:'none', boxShadow:'0 8px 30px rgba(37,211,102,.4)' }}>
              💬 Chat on WhatsApp Now
            </a>
            <Link href="/" style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'15px 34px', background:'rgba(255,255,255,.1)', color:'#fff', borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:15, textDecoration:'none', border:'1px solid rgba(255,255,255,.15)' }}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="section" style={{ background:'#fff' }}>
        <div className="container" style={{ maxWidth:760 }}>
          <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(22px,3vw,34px)', color:'#0A1628', textAlign:'center', marginBottom:40 }}>What Happens Next? 📋</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
            {[{step:'📞',title:'Counselor Calls You',desc:'Our academic counselor will call within 30 minutes to understand your your child needs.',color:'#1E6BFF'},{step:'📅',title:'Schedule Your Demo',desc:'We will schedule a free demo at a time convenient for you — morning, afternoon, or evening.',color:'#F5A623'},{step:'🎓',title:'Attend the Demo',desc:'Experience our teaching methodology and see why 92% of our students score above 90%.',color:'#00C9A7'},{step:'🚀',title:'Join & Transform',desc:'Enroll, receive your personalised study plan, and begin your journey to excellence.',color:'#7C3AED'}].map((s,i) => (
              <div key={s.step} style={{ display:'flex', gap:22, paddingBottom: i<3?30:0, position:'relative' }}>
                {i<3 && <div style={{ position:'absolute', left:22, top:50, bottom:0, width:2, background:'linear-gradient(180deg,#E2E8F0,transparent)' }} />}
                <div style={{ width:46, height:46, borderRadius:'50%', background:`${s.color}15`, border:`2px solid ${s.color}`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0, position:'relative', zIndex:1 }}>{s.step}</div>
                <div style={{ paddingTop:8 }}>
                  <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:16, color:'#0A1628', marginBottom:5 }}>{s.title}</div>
                  <p style={{ fontSize:14, color:'#64748B', lineHeight:1.6 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success stories */}
      <section className="section" style={{ background:'#F8FAFF' }}>
        <div className="container">
          <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(22px,3vw,34px)', color:'#0A1628', textAlign:'center', marginBottom:36 }}>Students Who Started With a Free Demo</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:22 }} className="ty-grid">
            {TESTIMONIALS.slice(0,3).map(t => (
              <div key={t.name} className="card" style={{ padding:24 }}>
                <div style={{ color:'#F5A623', fontSize:15, marginBottom:10 }}>★★★★★</div>
                <p style={{ fontSize:14, color:'#475569', lineHeight:1.7, marginBottom:14, fontStyle:'italic' }}>&ldquo;{t.text}&rdquo;</p>
                <div style={{ fontFamily:'Sora', fontWeight:600, fontSize:13, color:'#0A1628' }}>{t.name}</div>
                <div style={{ fontSize:12, color:'#94A3B8' }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secondary CTAs */}
      <section style={{ padding:'44px 24px', background:'#fff' }}>
        <div className="container" style={{ maxWidth:880 }}>
          <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:20, color:'#0A1628', textAlign:'center', marginBottom:28 }}>While You Wait — Explore More</h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:18 }} className="cta-3">
            {[{icon:'📘',t:'CBSE Courses',d:'Explore Class 6–12 CBSE coaching',h:'/cbse/class-10',c:'#1E6BFF',bg:'#EBF2FF'},{icon:'📗',t:'ICSE Courses',d:'Explore Class 6–12 ICSE coaching',h:'/icse/class-10',c:'#E07B00',bg:'#FFF4E6'},{icon:'📙',t:'IB Courses',d:'Explore Class 6–12 IB coaching',h:'/ib/class-10',c:'#009980',bg:'#E6FFF9'}].map(c => (
              <Link key={c.t} href={c.h} style={{ padding:22, borderRadius:16, background:c.bg, border:`1.5px solid ${c.c}20`, textDecoration:'none', display:'flex', flexDirection:'column', gap:8 }}>
                <span style={{ fontSize:32 }}>{c.icon}</span>
                <span style={{ fontFamily:'Sora', fontWeight:700, fontSize:15, color:'#0A1628' }}>{c.t}</span>
                <span style={{ fontSize:13, color:'#64748B' }}>{c.d}</span>
                <span style={{ color:c.c, fontWeight:600, fontSize:13 }}>Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <style>{`@media(max-width:768px){.ty-grid{grid-template-columns:1fr!important}.cta-3{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
