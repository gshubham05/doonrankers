import LeadForm from '@/components/forms/LeadForm';
import { TESTIMONIALS } from '@/lib/constants';

export const metadata = {
  title: 'Book Free Demo Class | CBSE ICSE IB Coaching Dehradun | DoonAcademy',
  description: "Book your FREE demo class at DoonAcademy Dehradun. No commitment, no fees. Experience expert CBSE, ICSE & IB coaching for Class 6–12. Limited seats!",
  alternates: { canonical: 'https://www.doonacademy.in/free-demo' },
};

export default function FreeDemoPage() {
  return (
    <div style={{ background:'#F8FAFF', minHeight:'100vh', paddingTop:90 }}>
      <section style={{ background:'radial-gradient(ellipse at 20% 50%,rgba(30,107,255,.08) 0%,transparent 55%),#F8FAFF', padding:'60px 24px 80px' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 440px', gap:52, alignItems:'start' }} className="demo-grid">
            <div>
              <div className="badge" style={{ marginBottom:18 }}>🎓 100% Free · No Commitment</div>
              <h1 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(28px,4vw,52px)', color:'#0A1628', lineHeight:1.1, marginBottom:18 }}>
                Book Your{" "}
                <span style={{ background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Free Demo</span>{" "}
                Class Today
              </h1>
              <p style={{ fontSize:17, color:'#475569', lineHeight:1.7, marginBottom:28 }}>
                Get a taste of DoonAcademy's premium coaching — completely free. Our expert faculty will personally teach you in a batch of max 12 students. No hidden charges. No obligation.
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:34 }}>
                {['Meet your dedicated subject expert','Understand our teaching methodology','See how we achieve 90%+ board results','Get a personalised study plan overview','Interact with current students and ask freely'].map(item => (
                  <div key={item} style={{ display:'flex', alignItems:'center', gap:12, fontSize:15, color:'#334155' }}>
                    <div style={{ width:22, height:22, borderRadius:'50%', background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5" strokeLinecap="round"/></svg>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14 }}>
                {[{n:'2,400+',l:'Students Enrolled'},{n:'92%',l:'Score Above 90%'},{n:'4.9★',l:'Google Rating'}].map(s => (
                  <div key={s.l} style={{ padding:16, background:'#fff', borderRadius:14, border:'1px solid #E2E8F0', textAlign:'center', boxShadow:'0 2px 12px rgba(30,107,255,.06)' }}>
                    <div style={{ fontFamily:'Sora', fontWeight:800, fontSize:22, color:'#1E6BFF' }}>{s.n}</div>
                    <div style={{ fontSize:11, color:'#64748B', marginTop:3 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position:'sticky', top:90 }}>
              <LeadForm title="Book My FREE Demo Class" />
            </div>
          </div>
        </div>
      </section>

      {/* Demo structure */}
      <section className="section" style={{ background:'#fff' }}>
        <div className="container">
          <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(22px,3vw,36px)', color:'#0A1628', textAlign:'center', marginBottom:12 }}>What to Expect in Your Free Demo</h2>
          <p style={{ textAlign:'center', color:'#64748B', marginBottom:44, fontSize:16 }}>A structured 60-minute session designed to impress and inform.</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:22, maxWidth:800, margin:'0 auto' }} className="exp-grid">
            {[{t:'0–10 min',title:'Introduction & Icebreaker',desc:'Meet your teacher and fellow students. Warm-up to gauge current understanding.',icon:'👋'},{t:'10–35 min',title:'Core Teaching Session',desc:'Experience our visual, concept-first teaching on a key chapter from your syllabus.',icon:'📖'},{t:'35–50 min',title:'Interactive Q&A',desc:'Ask doubts freely. Our faculty encourages every question — no question is too small.',icon:'🙋'},{t:'50–60 min',title:'Strategy & Counseling',desc:'Personalised board exam strategy and course recommendation from our counselor.',icon:'🎯'}].map(s => (
              <div key={s.title} style={{ padding:24, borderRadius:18, background:'#F8FAFF', border:'1px solid #E2E8F0', display:'flex', gap:16 }}>
                <div style={{ fontSize:30, flexShrink:0 }}>{s.icon}</div>
                <div>
                  <div style={{ fontSize:10, fontWeight:700, color:'#1E6BFF', fontFamily:'Sora', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:4 }}>{s.t}</div>
                  <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:15, color:'#0A1628', marginBottom:6 }}>{s.title}</div>
                  <div style={{ fontSize:13, color:'#64748B', lineHeight:1.6 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background:'#F8FAFF' }}>
        <div className="container">
          <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(22px,3vw,34px)', color:'#0A1628', textAlign:'center', marginBottom:36 }}>They Started with a Free Demo Too</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:22 }} className="demo-tests">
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
      <style>{`@media(max-width:900px){.demo-grid{grid-template-columns:1fr!important}.exp-grid{grid-template-columns:1fr!important}.demo-tests{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
