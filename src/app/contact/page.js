import { SITE } from '@/lib/constants';

export const metadata = {
  title: 'Contact DoonAcademy | Coaching Institute Dehradun | Call or WhatsApp',
  description: "Contact DoonAcademy – Dehradun's best coaching institute. Visit us at Rajpur Road, call +91-9876543210, or WhatsApp for instant response. Book free demo today!",
  alternates: { canonical: 'https://www.doonacademy.in/contact' },
};

const BATCH_TIMES = [
  { day:'Monday – Friday', times:['7:00 AM – 9:00 AM','2:00 PM – 4:00 PM','5:00 PM – 7:00 PM','7:00 PM – 9:00 PM'] },
  { day:'Saturday', times:['7:00 AM – 9:00 AM','10:00 AM – 12:00 PM','2:00 PM – 4:00 PM','5:00 PM – 7:00 PM'] },
  { day:'Sunday', times:['Doubt sessions only','10:00 AM – 12:00 PM','Online support available','Office: 10 AM – 2 PM'] },
];

export default function ContactPage() {
  return (
    <div style={{ background:'#F8FAFF', minHeight:'100vh', paddingTop:90 }}>
      <section style={{ background:'radial-gradient(ellipse at 30% 50%,rgba(30,107,255,.08) 0%,transparent 55%),#F8FAFF', padding:'52px 24px', textAlign:'center' }}>
        <div className="badge" style={{ marginBottom:16 }}>📞 Get In Touch</div>
        <h1 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(28px,4vw,48px)', color:'#0A1628', marginBottom:14 }}>
          We'd Love to{" "}
          <span style={{ background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Hear From You</span>
        </h1>
        <p style={{ color:'#64748B', fontSize:17, maxWidth:460, margin:'0 auto' }}>Questions about admissions, courses, or demo classes? We are here 7 days a week, 9 AM to 8 PM.</p>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:40 }} className="contact-grid">
            <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
              {/* WhatsApp card */}
              <div style={{ padding:26, borderRadius:20, background:'linear-gradient(135deg,rgba(37,211,102,.1),rgba(18,140,126,.07))', border:'1.5px solid rgba(37,211,102,.2)' }}>
                <div style={{ display:'flex', gap:14 }}>
                  <div style={{ width:48, height:48, borderRadius:14, background:'linear-gradient(135deg,#25D366,#128C7E)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.558 4.135 1.535 5.875L0 24l6.302-1.513A11.962 11.962 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.797 9.797 0 01-5.014-1.374l-.358-.214-3.742.897.929-3.642-.236-.374A9.803 9.803 0 012.196 12c0-5.407 4.397-9.804 9.804-9.804 5.406 0 9.804 4.397 9.804 9.804 0 5.406-4.398 9.804-9.804 9.804z"/></svg>
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:15, color:'#0A1628', marginBottom:4 }}>WhatsApp (Instant Response)</div>
                    <div style={{ fontSize:13, color:'#64748B', marginBottom:14 }}>Reply within 5 minutes during business hours</div>
                    <a href="https://wa.me/919876543210?text=Hi%20DoonAcademy!%20I%20have%20a%20question." target="_blank" rel="noreferrer" style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'9px 18px', background:'#25D366', color:'#fff', borderRadius:50, fontSize:13, fontWeight:600, fontFamily:'Sora', textDecoration:'none' }}>Chat Now →</a>
                  </div>
                </div>
              </div>
              {/* Contact info */}
              {[{icon:'📞',title:'Call Us',content:SITE.phone,sub:'Mon–Sun, 9 AM – 8 PM',href:`tel:${SITE.phone}`},{icon:'📧',title:'Email Us',content:SITE.email,sub:'Reply within 4 hours',href:`mailto:${SITE.email}`},{icon:'📍',title:'Visit Us',content:SITE.address,sub:'Mon–Sat, 8 AM – 8 PM',href:'https://maps.google.com'}].map(c => (
                <a key={c.title} href={c.href} target={c.href.startsWith('http')?'_blank':undefined} rel={c.href.startsWith('http')?'noreferrer':undefined}
                  style={{ padding:'20px 22px', borderRadius:16, background:'#fff', border:'1px solid #E2E8F0', textDecoration:'none', display:'flex', gap:14, alignItems:'flex-start', boxShadow:'0 2px 12px rgba(30,107,255,.05)' }}>
                  <div style={{ width:40, height:40, borderRadius:12, background:'#EBF2FF', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontFamily:'Sora', fontWeight:600, fontSize:12, color:'#64748B', marginBottom:2 }}>{c.title}</div>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:14, color:'#0A1628', marginBottom:2 }}>{c.content}</div>
                    <div style={{ fontSize:12, color:'#94A3B8' }}>{c.sub}</div>
                  </div>
                </a>
              ))}
              {/* Map */}
              <div style={{ borderRadius:16, overflow:'hidden', border:'1px solid #E2E8F0', height:200 }}>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13777.8!2d78.0322!3d30.3165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDoonAcademy!5e0!3m2!1sen!2sin!4v1234567890" width="100%" height="200" style={{ border:0 }} allowFullScreen loading="lazy" title="DoonAcademy Location" />
              </div>
            </div>
            {/* Right form */}
            <div style={{ background:'#fff', borderRadius:24, padding:34, border:'1px solid #E2E8F0', boxShadow:'0 8px 40px rgba(30,107,255,.08)' }}>
              <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:22, color:'#0A1628', marginBottom:6 }}>Send Us a Message</h2>
              <p style={{ color:'#64748B', fontSize:14, marginBottom:26 }}>Fill in the form and we will get back to you within 2 hours.</p>
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                {[{l:'Full Name',p:'Your name',t:'text'},{l:'Phone Number',p:'+91 98765 43210',t:'tel'},{l:'Email Address',p:'your@email.com',t:'email'}].map(f => (
                  <div key={f.l}>
                    <label style={{ fontSize:13, fontWeight:600, color:'#334155', fontFamily:'Sora', display:'block', marginBottom:6 }}>{f.l}</label>
                    <input type={f.t} placeholder={f.p} className="form-input" />
                  </div>
                ))}
                <div>
                  <label style={{ fontSize:13, fontWeight:600, color:'#334155', fontFamily:'Sora', display:'block', marginBottom:6 }}>Your Query</label>
                  <textarea placeholder="Tell us about your child class, board, subjects, and requirements..." rows={5} className="form-input" style={{ resize:'vertical' }} />
                </div>
                <a href="https://wa.me/919876543210?text=Hi%20DoonAcademy!%20I%20have%20a%20query%20about%20coaching.%20Please%20get%20back%20to%20me." target="_blank" rel="noreferrer" className="btn-blue" style={{ justifyContent:'center', fontSize:15, padding:14 }}>📨 Send via WhatsApp</a>
                <p style={{ textAlign:'center', fontSize:12, color:'#94A3B8' }}>🔒 Your information is completely secure</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Batch timings */}
      <section style={{ padding:'0 24px 60px' }}>
        <div className="container">
          <div style={{ padding:'28px 36px', borderRadius:20, background:'linear-gradient(135deg,#0A1628,#112240)', display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }} className="times-grid">
            {BATCH_TIMES.map(bt => (
              <div key={bt.day}>
                <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:14, color:'#4D8FFF', marginBottom:12 }}>{bt.day}</div>
                {bt.times.map(t => <div key={t} style={{ fontSize:13, color:'#94A3B8', marginBottom:6 }}>• {t}</div>)}
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`@media(max-width:900px){.contact-grid{grid-template-columns:1fr!important}.times-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
