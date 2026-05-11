import Link from 'next/link';

export const metadata = {
  title: 'About DoonAcademy | Best Coaching Institute in Dehradun Since 2019',
  description: "Learn about DoonAcademy - the most trusted CBSE, ICSE & IB coaching institute in Dehradun. 5+ years, 2,400+ students, 92%+ board results. Expert faculty, small batches.",
  alternates: { canonical: 'https://www.doonacademy.in/about' },
};

const TIMELINE = [
  { year:'2019', text:'Founded with 3 faculty & 40 students at Rajpur Road, Dehradun', color:'#1E6BFF' },
  { year:'2020', text:'Launched online classes — served 200+ students across Uttarakhand during COVID', color:'#F5A623' },
  { year:'2021', text:'Expanded to IB coaching — first institute in Dehradun to specialise in IB DP', color:'#00C9A7' },
  { year:'2022', text:'1,000+ students milestone. Moved to larger campus. Added Commerce stream.', color:'#7C3AED' },
  { year:'2023', text:'Rated #1 coaching on Google with 200+ five-star reviews', color:'#DC2626' },
  { year:'2024', text:'2,400+ students. 92% board exam above 90% achievement rate', color:'#0891B2' },
];

const VALUES = [
  { icon:'🎯', title:'Results First', desc:'Every decision guided by one question: will this improve student outcomes?' },
  { icon:'❤️', title:'Genuine Care', desc:'We treat every student like our own child — their success is our responsibility.' },
  { icon:'🔬', title:'Constant Innovation', desc:'We continuously update our pedagogy to match evolving board exam patterns.' },
  { icon:'🤝', title:'Parent Partnership', desc:'Parents are partners. Weekly reports keep everyone aligned and informed.' },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop:90 }}>
      {/* Hero */}
      <section className="section" style={{ background:'radial-gradient(ellipse at 20% 50%,rgba(30,107,255,.08) 0%,transparent 55%),#F8FAFF' }}>
        <div className="container" style={{ textAlign:'center' }}>
          <div className="badge" style={{ marginBottom:18 }}>🏫 About DoonAcademy</div>
          <h1 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(28px,4vw,52px)', color:'#0A1628', lineHeight:1.1, marginBottom:18 }}>
            Dehradun's Most Trusted{" "}
            <span style={{ background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Coaching Institute</span>
          </h1>
          <p style={{ fontSize:18, color:'#475569', lineHeight:1.7, maxWidth:660, margin:'0 auto 40px' }}>
            Founded in 2019 with one mission — to give every student in Dehradun access to world-class education. Today, we have transformed the academic journey of 2,400+ students.
          </p>
          <div style={{ display:'flex', justifyContent:'center', gap:18, flexWrap:'wrap' }}>
            {[{n:'2,400+',l:'Students Taught'},{n:'92%',l:'Score 90%+'},{n:'5+',l:'Years Experience'},{n:'4.9★',l:'Google Rating'}].map(s => (
              <div key={s.l} style={{ padding:'18px 26px', background:'#fff', borderRadius:16, border:'1px solid #E2E8F0', textAlign:'center', boxShadow:'0 4px 20px rgba(30,107,255,.08)' }}>
                <div style={{ fontFamily:'Sora', fontWeight:800, fontSize:26, background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>{s.n}</div>
                <div style={{ fontSize:12, color:'#64748B', marginTop:3 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Timeline */}
      <section className="section" style={{ background:'#fff' }}>
        <div className="container">
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:52, alignItems:'start' }} className="story-grid">
            <div>
              <div className="badge" style={{ marginBottom:16 }}>📖 Our Story</div>
              <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(22px,3vw,36px)', color:'#0A1628', marginBottom:20, lineHeight:1.2 }}>Born from a Gap in Dehradun Education System</h2>
              {["In 2019, our founder Dr. Rajesh Kumar noticed that while Dehradun had many coaching institutes, very few offered truly personalised attention for students who needed more than rote learning.",
                "The idea: create an institute where every student gets the quality of private tutoring, but in a collaborative small-batch environment that builds confidence.",
                "Starting with 3 faculty and 40 students, DoonAcademy has grown to 25+ expert educators serving 2,400+ students across CBSE, ICSE, and IB boards.",
                "Today, we are Dehradun most-reviewed coaching institute on Google, and our 92% students scoring above 90% speaks louder than any advertisement."].map((p,i) => (
                <p key={i} style={{ fontSize:15, color:'#475569', lineHeight:1.8, marginBottom:14 }}>{p}</p>
              ))}
            </div>
            {/* Timeline */}
            <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
              {TIMELINE.map((t, i) => (
                <div key={t.year} style={{ display:'flex', gap:18, paddingBottom: i<5?28:0, position:'relative' }}>
                  {i<5 && <div style={{ position:'absolute', left:19, top:44, bottom:0, width:2, background:'linear-gradient(180deg,#E2E8F0,transparent)' }} />}
                  <div style={{ width:40, height:40, borderRadius:'50%', background:t.color+'15', border:`2px solid ${t.color}`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora', fontWeight:700, fontSize:11, color:t.color, flexShrink:0, position:'relative', zIndex:1 }}>{t.year.slice(2)}</div>
                  <div style={{ paddingTop:6 }}>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:15, color:t.color, marginBottom:3 }}>{t.year}</div>
                    <p style={{ fontSize:14, color:'#475569', lineHeight:1.6 }}>{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Co-Founders */}
      <section className="section" style={{ background:'#F8FAFF' }}>
        <div className="container">
          <div style={{ textAlign:'center', marginBottom:52 }}>
            <div className="badge" style={{ marginBottom:14 }}>🌟 Leadership Team</div>
            <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(24px,3vw,40px)', color:'#0A1628', marginBottom:14 }}>
              Meet Our{" "}
              <span style={{ background:'linear-gradient(135deg,#1E3A8A,#C9920A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Co-Founders</span>
            </h2>
            <p style={{ fontSize:16, color:'#64748B', maxWidth:560, margin:'0 auto' }}>
              With a combined 5+ years of experience in education, our founders bring together technology, pedagogy, and passion to transform student outcomes.
            </p>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:32, maxWidth:1100, margin:'0 auto' }} className="founders-grid">

            {/* Shubham Goyal */}
            <div style={{ background:'#fff', borderRadius:24, overflow:'hidden', boxShadow:'0 8px 40px rgba(30,58,138,.10)', border:'1px solid #E2E8F0', display:'flex', flexDirection:'column' }}>
              <div style={{ background:'linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%)', padding:'36px 24px 20px', textAlign:'center', position:'relative' }}>
                <div style={{ width:88, height:88, borderRadius:'50%', background:'rgba(255,255,255,.15)', border:'3px solid rgba(255,255,255,.4)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', fontSize:34, backdropFilter:'blur(10px)' }}>👨‍💻</div>
                <div style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:20, color:'#fff', marginBottom:4 }}>Shubham Goyal</div>
                <div style={{ fontSize:12, color:'rgba(255,255,255,.75)', fontWeight:500, letterSpacing:'0.8px', textTransform:'uppercase' }}>Co-Founder</div>
              </div>
              <div style={{ padding:'24px 26px 28px', flex:1, display:'flex', flexDirection:'column', gap:14 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:'#EBF2FF', borderRadius:12 }}>
                  <span style={{ fontSize:18 }}>🏢</span>
                  <div>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:12, color:'#1E3A8A', textTransform:'uppercase', letterSpacing:'0.5px' }}>Organization</div>
                    <div style={{ fontSize:13, color:'#334155', fontWeight:600 }}>Co-Founder, Codewareit PVT LTD</div>
                  </div>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:'#F0FDF4', borderRadius:12 }}>
                  <span style={{ fontSize:18 }}>💻</span>
                  <div>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:12, color:'#166534', textTransform:'uppercase', letterSpacing:'0.5px' }}>Expertise</div>
                    <div style={{ fontSize:13, color:'#334155', fontWeight:600 }}>Computer Science Education</div>
                  </div>
                </div>
                <p style={{ fontSize:13, color:'#64748B', lineHeight:1.75, marginTop:4 }}>
                  A technology entrepreneur and educator, Shubham bridges the gap between modern tech and academic excellence, bringing cutting-edge computer science teaching to Doon Rankers.
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:7, marginTop:'auto' }}>
                  {['EdTech','Computer Science','Entrepreneurship'].map(tag => (
                    <span key={tag} style={{ padding:'4px 10px', background:'#EBF2FF', color:'#1E3A8A', borderRadius:20, fontSize:11, fontWeight:600 }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Akash Choudhary */}
            <div style={{ background:'#fff', borderRadius:24, overflow:'hidden', boxShadow:'0 8px 40px rgba(201,146,10,.12)', border:'1px solid #E2E8F0', display:'flex', flexDirection:'column' }}>
              <div style={{ background:'linear-gradient(135deg,#92400E 0%,#C9920A 100%)', padding:'36px 24px 20px', textAlign:'center', position:'relative' }}>
                <div style={{ width:88, height:88, borderRadius:'50%', background:'rgba(255,255,255,.15)', border:'3px solid rgba(255,255,255,.4)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', fontSize:34, backdropFilter:'blur(10px)' }}>🏆</div>
                <div style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:20, color:'#fff', marginBottom:4 }}>Akash Choudhary</div>
                <div style={{ fontSize:12, color:'rgba(255,255,255,.75)', fontWeight:500, letterSpacing:'0.8px', textTransform:'uppercase' }}>Co-Founder</div>
              </div>
              <div style={{ padding:'24px 26px 28px', flex:1, display:'flex', flexDirection:'column', gap:14 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:'#FFF7ED', borderRadius:12 }}>
                  <span style={{ fontSize:18 }}>🏢</span>
                  <div>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:12, color:'#92400E', textTransform:'uppercase', letterSpacing:'0.5px' }}>Organizations</div>
                    <div style={{ fontSize:13, color:'#334155', fontWeight:600 }}>Codewareit PVT LTD & Focus Academy</div>
                  </div>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:'#F0FDF4', borderRadius:12 }}>
                  <span style={{ fontSize:18 }}>📚</span>
                  <div>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:12, color:'#166534', textTransform:'uppercase', letterSpacing:'0.5px' }}>Specialty</div>
                    <div style={{ fontSize:13, color:'#334155', fontWeight:600 }}>Premium English & Uttarakhand Civil Services</div>
                  </div>
                </div>
                <p style={{ fontSize:13, color:'#64748B', lineHeight:1.75, marginTop:4 }}>
                  A serial education entrepreneur, Akash co-founded both Codewareit PVT LTD and Focus Academy Dehradun. He is a specialist in Premium English communication and Uttarakhand Civil Services preparation.
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:7, marginTop:'auto' }}>
                  {['Civil Services','Premium English','Leadership'].map(tag => (
                    <span key={tag} style={{ padding:'4px 10px', background:'#FFF7ED', color:'#92400E', borderRadius:20, fontSize:11, fontWeight:600 }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Shubhangini Rawat */}
            <div style={{ background:'#fff', borderRadius:24, overflow:'hidden', boxShadow:'0 8px 40px rgba(0,153,128,.10)', border:'1px solid #E2E8F0', display:'flex', flexDirection:'column' }}>
              <div style={{ background:'linear-gradient(135deg,#065F46 0%,#059669 100%)', padding:'36px 24px 20px', textAlign:'center', position:'relative' }}>
                <div style={{ width:88, height:88, borderRadius:'50%', background:'rgba(255,255,255,.15)', border:'3px solid rgba(255,255,255,.4)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', fontSize:34, backdropFilter:'blur(10px)' }}>🎓</div>
                <div style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:20, color:'#fff', marginBottom:4 }}>Shubhangini Rawat</div>
                <div style={{ fontSize:12, color:'rgba(255,255,255,.75)', fontWeight:500, letterSpacing:'0.8px', textTransform:'uppercase' }}>Co-Founder</div>
              </div>
              <div style={{ padding:'24px 26px 28px', flex:1, display:'flex', flexDirection:'column', gap:14 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:'#ECFDF5', borderRadius:12 }}>
                  <span style={{ fontSize:18 }}>🏢</span>
                  <div>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:12, color:'#065F46', textTransform:'uppercase', letterSpacing:'0.5px' }}>Organization</div>
                    <div style={{ fontSize:13, color:'#334155', fontWeight:600 }}>Co-Founder, Focus Academy Dehradun</div>
                  </div>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:'#F0FDF4', borderRadius:12 }}>
                  <span style={{ fontSize:18 }}>✨</span>
                  <div>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:12, color:'#166534', textTransform:'uppercase', letterSpacing:'0.5px' }}>Focus</div>
                    <div style={{ fontSize:13, color:'#334155', fontWeight:600 }}>Academic Excellence & Student Mentorship</div>
                  </div>
                </div>
                <p style={{ fontSize:13, color:'#64748B', lineHeight:1.75, marginTop:4 }}>
                  Shubhangini is the academic backbone of Focus Academy Dehradun — deeply committed to nurturing students with the right guidance, values, and study systems that deliver consistent results.
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:7, marginTop:'auto' }}>
                  {['Mentorship','Academic Strategy','Student Welfare'].map(tag => (
                    <span key={tag} style={{ padding:'4px 10px', background:'#ECFDF5', color:'#065F46', borderRadius:20, fontSize:11, fontWeight:600 }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Experience Banner */}
          <div style={{ marginTop:52, background:'linear-gradient(135deg,#1E3A8A,#C9920A)', borderRadius:20, padding:'32px 40px', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:20, maxWidth:1100, margin:'52px auto 0' }}>
            <div>
              <div style={{ fontFamily:'Sora', fontWeight:800, fontSize:28, color:'#fff' }}>5+ Years of Combined Excellence</div>
              <p style={{ fontSize:15, color:'rgba(255,255,255,.8)', marginTop:6 }}>Educating · Inspiring · Empowering the next generation of leaders from Dehradun</p>
            </div>
            <div style={{ display:'flex', gap:32 }}>
              {[{n:'3',l:'Co-Founders'},{n:'5+',l:'Years Experience'},{n:'2400+',l:'Students Impacted'}].map(s => (
                <div key={s.l} style={{ textAlign:'center' }}>
                  <div style={{ fontFamily:'Sora', fontWeight:800, fontSize:30, color:'#fff' }}>{s.n}</div>
                  <div style={{ fontSize:12, color:'rgba(255,255,255,.7)', marginTop:2 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background:'#fff' }}>
        <div className="container">
          <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(24px,3vw,38px)', color:'#0A1628', textAlign:'center', marginBottom:44 }}>Our Core Values</h2>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20, maxWidth:960, margin:'0 auto' }} className="val-grid">
            {VALUES.map(v => (
              <div key={v.title} style={{ padding:'24px 20px', borderRadius:18, background:'#F8FAFF', border:'1px solid #E2E8F0', textAlign:'center' }}>
                <div style={{ fontSize:36, marginBottom:12 }}>{v.icon}</div>
                <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:15, color:'#0A1628', marginBottom:8 }}>{v.title}</div>
                <p style={{ fontSize:13, color:'#64748B', lineHeight:1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:'60px 24px', background:'linear-gradient(135deg,#0A1628,#112240)', textAlign:'center' }}>
        <div style={{ maxWidth:560, margin:'0 auto' }}>
          <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:'clamp(24px,4vw,38px)', color:'#fff', marginBottom:14 }}>Join the DoonAcademy Family</h2>
          <p style={{ color:'#94A3B8', fontSize:16, marginBottom:28 }}>Experience the difference yourself. Book a free demo today.</p>
          <Link href="/free-demo" className="btn-blue" style={{ fontSize:16, padding:'15px 40px' }}>🎓 Book Free Demo Class</Link>
        </div>
      </section>

      <style>{`
        @media(max-width:900px){.story-grid{grid-template-columns:1fr!important}.founders-grid{grid-template-columns:repeat(2,1fr)!important}.val-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(max-width:600px){.founders-grid{grid-template-columns:1fr!important}.val-grid{grid-template-columns:1fr!important}}
      `}</style>
    </div>
  );
}
