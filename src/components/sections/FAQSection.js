'use client';
import { useState } from 'react';
import { FAQS } from '@/lib/constants';

export default function FAQSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" style={{ background:'#F8FAFF' }}>
      <div className="container">
        <div style={{ maxWidth:780, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:44 }}>
            <div className="badge" style={{ marginBottom:14 }}>❓ Frequently Asked Questions</div>
            <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(24px,4vw,38px)', color:'#0A1628', marginBottom:12 }}>
              Everything You Need to <span style={{ background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Know</span>
            </h2>
            <p style={{ color:'#64748B', fontSize:16 }}>Got more questions? <a href="/contact" style={{ color:'#1E6BFF', fontWeight:600, textDecoration:'none' }}>Contact us directly</a>.</p>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderRadius:16, border:`1.5px solid ${open===i?'#1E6BFF':'#E2E8F0'}`, background:'#fff', overflow:'hidden', boxShadow: open===i?'0 4px 20px rgba(30,107,255,.08)':'none', transition:'border-color .2s' }}>
                <button onClick={() => setOpen(open===i?null:i)} style={{ width:'100%', padding:'20px 24px', background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, textAlign:'left' }}>
                  <span style={{ fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:15, color: open===i?'#1E6BFF':'#0A1628', lineHeight:1.4 }}>{faq.q}</span>
                  <div style={{ width:28, height:28, borderRadius:'50%', background: open===i?'#1E6BFF':'#F1F5F9', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'all .3s' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={open===i?'#fff':'#64748B'} strokeWidth="2.5" style={{ transition:'transform .3s', transform: open===i?'rotate(45deg)':'rotate(0)' }}><path d="M12 5v14M5 12h14"/></svg>
                  </div>
                </button>
                {open===i && (
                  <div style={{ padding:'0 24px 20px', color:'#475569', fontSize:15, lineHeight:1.7, borderTop:'1px solid #EBF2FF', paddingTop:14 }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop:36, padding:'26px 30px', borderRadius:20, background:'linear-gradient(135deg,#EBF2FF,#F0F9FF)', border:'1px solid rgba(30,107,255,.12)', textAlign:'center' }}>
            <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:17, color:'#0A1628', marginBottom:8 }}>Still have questions? 🤔</div>
            <p style={{ color:'#64748B', fontSize:14, marginBottom:16 }}>Our counselors are available 9 AM – 8 PM, 7 days a week.</p>
            <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
              <a href="tel:+919876543210" className="btn-blue" style={{ padding:'11px 24px', fontSize:14 }}>📞 Call Us</a>
              <a href="/contact" className="btn-outline" style={{ padding:'10px 24px', fontSize:14 }}>Send a Message</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
