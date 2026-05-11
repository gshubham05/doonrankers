import { FEATURES } from '@/lib/constants';
import Link from 'next/link';

export default function WhyChooseUs() {
  return (
    <section className="section" style={{ background:'#fff' }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div className="badge" style={{ marginBottom:16 }}>🏆 Why 2,400+ Families Trust Us</div>
          <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(26px,4vw,42px)', color:'#0A1628', marginBottom:14 }}>
            Dehradun's Most Result-Oriented{' '}
            <span style={{ background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Coaching System</span>
          </h2>
          <p style={{ color:'#64748B', fontSize:17, maxWidth:560, margin:'0 auto' }}>Everything designed with one mission — your child academic success.</p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:22 }} className="feat-grid">
          {FEATURES.map((f,i) => (
            <div key={f.title} className="card" style={{ padding:'26px 22px', position:'relative', overflow:'hidden', background: i%3===0?'linear-gradient(135deg,#EBF2FF,#F8FAFF)':'#fff' }}>
              <div style={{ position:'absolute', top:0, left:0, width:4, height:'100%', background: i%3===0?'linear-gradient(180deg,#1E6BFF,#00C9A7)':i%3===1?'linear-gradient(180deg,#F5A623,#FF8C42)':'linear-gradient(180deg,#00C9A7,#1E6BFF)', borderRadius:'4px 0 0 4px' }} />
              <div style={{ fontSize:34, marginBottom:12 }}>{f.icon}</div>
              <h3 style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:15, color:'#0A1628', marginBottom:8 }}>{f.title}</h3>
              <p style={{ fontSize:13, color:'#64748B', lineHeight:1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop:40, padding:'30px 36px', borderRadius:20, background:'linear-gradient(135deg,#0A1628,#112240)', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:20 }}>
          <div>
            <div style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:20, color:'#fff', marginBottom:4 }}>Ready to see the difference? 🚀</div>
            <div style={{ color:'#94A3B8', fontSize:14 }}>Join 2,400+ students who transformed their academics at DoonAcademy</div>
          </div>
          <Link href="/free-demo" className="btn-blue" style={{ whiteSpace:'nowrap' }}>Book Free Demo Class →</Link>
        </div>
      </div>
      <style>{`@media(max-width:1024px){.feat-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:600px){.feat-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}