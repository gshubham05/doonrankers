import Link from 'next/link';

export default function CTABanner() {
  return (
    <section style={{ background:'linear-gradient(135deg,#1E6BFF,#0047CC)', padding:'60px 24px', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:-60, right:'10%', width:250, height:250, borderRadius:'50%', background:'rgba(255,255,255,.05)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:-80, left:'5%', width:300, height:300, borderRadius:'50%', background:'rgba(0,201,167,.08)', pointerEvents:'none' }} />
      <div style={{ maxWidth:760, margin:'0 auto', textAlign:'center', position:'relative', zIndex:1 }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(245,166,35,.2)', color:'#FFD07A', padding:'8px 16px', borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:13, marginBottom:20, border:'1px solid rgba(245,166,35,.25)' }}>🎓 Limited Seats Available</div>
        <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(26px,5vw,46px)', color:'#fff', marginBottom:14, lineHeight:1.1 }}>
          Book Your <span style={{ background:'linear-gradient(135deg,#F5A623,#FFD07A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Free Demo Class</span> Today
        </h2>
        <p style={{ color:'rgba(255,255,255,.8)', fontSize:'clamp(15px,2vw,18px)', marginBottom:34, lineHeight:1.6 }}>
          Experience the DoonAcademy difference. <strong style={{ color:'#fff' }}>No commitment. No fees.</strong> Just one powerful class that could change your child academic future.
        </p>
        <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
          <Link href="/free-demo" style={{ padding:'16px 40px', background:'#fff', color:'#1E6BFF', borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:16, textDecoration:'none', boxShadow:'0 8px 30px rgba(0,0,0,.2)' }}>🎓 Book Free Demo Now</Link>
          <a href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20book%20a%20free%20demo%20class." target="_blank" rel="noreferrer" className="btn-green">💬 Chat on WhatsApp</a>
        </div>
        <div style={{ display:'flex', justifyContent:'center', gap:24, marginTop:26, flexWrap:'wrap' }}>
          {['✅ 100% Free','⚡ Instant Confirmation','📱 Online or Offline'].map(t => (
            <span key={t} style={{ fontSize:13, color:'rgba(255,255,255,.7)', fontWeight:500 }}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
