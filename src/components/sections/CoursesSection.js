import Link from 'next/link';
import { CLASSES } from '@/lib/constants';

const courses = [
  { board:'cbse', name:'CBSE', icon:'📘', color:'#1E6BFF', bg:'#EBF2FF', badge:'Most Popular', desc:'Central Board coaching for Classes 6–12. Complete NCERT-based syllabus coverage with board exam strategy.', features:['All NCERT Subjects','Sample Paper Practice','Previous Year Papers','Board Exam Strategy'], students:'1,200+ students', rating:'4.9' },
  { board:'icse', name:'ICSE', icon:'📗', color:'#E07B00', bg:'#FFF4E6', badge:'High Demand', desc:'ICSE coaching with in-depth subject mastery. Perfect for analytical learners aiming for high scores.', features:['Detailed Theory + Application','Literature & Language Focus','Science Lab Concepts','Commerce & Humanities'], students:'800+ students', rating:'4.8' },
  { board:'ib',   name:'IB',   icon:'📙', color:'#009980', bg:'#E6FFF9', badge:'Global Standard', desc:'IB coaching for MYP & Diploma Programme. Expert mentorship for IB unique assessment style.', features:['MYP & DP Support','Extended Essay Help','TOK Guidance','CAS Documentation'], students:'400+ students', rating:'4.9' },
];

export default function CoursesSection() {
  return (
    <section className="section" style={{ background:'#F8FAFF' }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div className="badge" style={{ marginBottom:16 }}>📚 Our Coaching Programs</div>
          <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(26px,4vw,42px)', color:'#0A1628', marginBottom:14 }}>
            Expert Coaching for Every{" "}
            <span style={{ background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Board & Class</span>
          </h2>
          <p style={{ color:'#64748B', fontSize:17, maxWidth:580, margin:'0 auto' }}>Specialised coaching for CBSE, ICSE and IB students from Class 6 to 12 in Dehradun.</p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:28 }} className="courses-grid">
          {courses.map(c => (
            <div key={c.board} className="card" style={{ borderRadius:24, background:`linear-gradient(135deg,${c.bg},#fff)`, border:`1.5px solid ${c.color}20`, overflow:'hidden', display:'flex', flexDirection:'column' }}>
              <div style={{ padding:'28px 28px 20px' }}>
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:16 }}>
                  <div style={{ fontSize:44 }}>{c.icon}</div>
                  <span style={{ background:c.color, color:'#fff', padding:'5px 12px', borderRadius:50, fontSize:11, fontWeight:700, fontFamily:'Sora,sans-serif' }}>{c.badge}</span>
                </div>
                <h3 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:24, color:'#0A1628', marginBottom:8 }}>{c.name} <span style={{ color:c.color }}>Coaching</span></h3>
                <p style={{ fontSize:14, color:'#475569', lineHeight:1.6, marginBottom:14 }}>{c.desc}</p>
                <div style={{ color:'#F5A623', fontSize:14, marginBottom:14 }}>★★★★★ <span style={{ color:'#0A1628', fontWeight:600 }}>{c.rating}</span> <span style={{ color:'#94A3B8' }}>· {c.students}</span></div>
                {c.features.map(f => (
                  <div key={f} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'#334155', marginBottom:6 }}>
                    <div style={{ width:18, height:18, borderRadius:'50%', background:`${c.color}20`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={c.color} strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                    </div>
                    {f}
                  </div>
                ))}
              </div>
              <div style={{ padding:'14px 28px', borderTop:`1px solid ${c.color}15`, background:'rgba(255,255,255,.5)' }}>
                <div style={{ fontSize:11, fontWeight:700, color:'#64748B', fontFamily:'Sora', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:8 }}>Available Classes</div>
                <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                  {CLASSES.map(cl => (
                    <Link key={cl} href={`/${c.board}/class-${cl}`} style={{ padding:'4px 10px', background:`${c.color}15`, color:c.color, borderRadius:6, fontSize:12, fontWeight:700, fontFamily:'Sora', textDecoration:'none', border:`1px solid ${c.color}25` }}>{cl}th</Link>
                  ))}
                </div>
              </div>
              <div style={{ padding:'14px 28px 22px' }}>
                <Link href={`/${c.board}/class-10`} style={{ display:'block', textAlign:'center', padding:13, background:`linear-gradient(135deg,${c.color},${c.color}CC)`, color:'#fff', borderRadius:12, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:15, textDecoration:'none' }}>Explore {c.name} Courses →</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:900px){.courses-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}