'use client';
import { useState } from 'react';
import { TESTIMONIALS } from '@/lib/constants';

const COLORS = ['#1E6BFF','#E07B00','#009980','#7C3AED','#DC2626','#0891B2'];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  return (
    <section className="section" style={{ background:'#fff' }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div className="badge" style={{ marginBottom:14 }}>💬 Student & Parent Reviews</div>
          <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(26px,4vw,42px)', color:'#0A1628', marginBottom:12 }}>
            What Our Students & <span style={{ background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Parents Say</span>
          </h2>
        </div>
        {/* Google rating strip */}
        <div style={{ display:'flex', justifyContent:'center', marginBottom:36 }}>
          <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 24px', background:'#F8FAFF', borderRadius:50, border:'1px solid #E2E8F0' }}>
            <GoogleLogo />
            <div>
              <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:15, color:'#0A1628' }}>4.9 out of 5</div>
              <div style={{ fontSize:12, color:'#64748B' }}>Based on 312 Google Reviews</div>
            </div>
            <div style={{ color:'#F5A623', fontSize:18, letterSpacing:2 }}>★★★★★</div>
          </div>
        </div>
        {/* Featured */}
        <div style={{ background:'linear-gradient(135deg,#EBF2FF,#F8FAFF)', borderRadius:24, padding:'36px 44px', marginBottom:28, border:'1px solid rgba(30,107,255,.1)', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:-20, right:40, fontSize:120, color:'rgba(30,107,255,.05)', fontFamily:'Georgia,serif', lineHeight:1 }}>"</div>
          <div style={{ maxWidth:700, position:'relative' }}>
            <p style={{ fontSize:'clamp(16px,2.5vw,20px)', color:'#334155', lineHeight:1.7, marginBottom:22, fontStyle:'italic' }}>
              &ldquo;{TESTIMONIALS[active].text}&rdquo;
            </p>
            <div style={{ display:'flex', alignItems:'center', gap:14 }}>
              <div style={{ width:52, height:52, borderRadius:'50%', background:`linear-gradient(135deg,${COLORS[active]},${COLORS[active]}88)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora', fontWeight:700, color:'#fff', fontSize:18, flexShrink:0 }}>{TESTIMONIALS[active].avatar}</div>
              <div>
                <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:16, color:'#0A1628' }}>{TESTIMONIALS[active].name}</div>
                <div style={{ fontSize:13, color:'#64748B' }}>{TESTIMONIALS[active].role}</div>
                <div style={{ color:'#F5A623', fontSize:14, marginTop:2 }}>{'★'.repeat(TESTIMONIALS[active].stars)}</div>
              </div>
            </div>
          </div>
        </div>
        {/* Selector tabs */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:10 }} className="test-tabs">
          {TESTIMONIALS.map((t,i) => (
            <button key={t.name} onClick={() => setActive(i)} style={{ padding:'12px 10px', borderRadius:14, border:`2px solid ${i===active?COLORS[i]:'#E2E8F0'}`, background: i===active?COLORS[i]+'10':'#fff', cursor:'pointer', textAlign:'center' }}>
              <div style={{ width:34, height:34, borderRadius:'50%', background:`linear-gradient(135deg,${COLORS[i]},${COLORS[i]}88)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora', fontWeight:700, color:'#fff', fontSize:12, margin:'0 auto 6px' }}>{t.avatar}</div>
              <div style={{ fontFamily:'Sora', fontWeight:600, fontSize:11, color:'#0A1628' }}>{t.name.split(' ')[0]}</div>
            </button>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.test-tabs{grid-template-columns:repeat(3,1fr)!important}}@media(max-width:480px){.test-tabs{grid-template-columns:repeat(2,1fr)!important}}`}</style>
    </section>
  );
}

function GoogleLogo() {
  return <svg width="22" height="22" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.34-8.16 2.34-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>;
}
