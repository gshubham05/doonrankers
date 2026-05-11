import Link from 'next/link';
import LeadForm from '@/components/forms/LeadForm';

export const metadata = {
  title: 'CBSE Class 11 Coaching in Dehradun | Expert Tuition | DoonAcademy',
  description: 'Best CBSE Class 11 coaching in Dehradun. Expert faculty, small batches, 90%+ results. Online & offline classes for CBSE Class 11 in Uttarakhand. Book FREE demo class today!',
  alternates: { canonical: 'https://www.doonacademy.in/cbse/class-11' },
};

const SUBJECTS = ["Physics", "Chemistry", "Mathematics", "Biology", "English", "Accountancy", "Economics", "Business Studies"];
const EMOJIS = ["📐","🔬","📝","🌍","💹","⚗️","🧬","🖥️"];
const BOARD = { name: 'CBSE', color: '#1E6BFF', bg: '#EBF2FF', light: '#F0F6FF', icon: '📘', accent: '#0047CC' };
const OTHER_CLASSES = [6, 7, 8, 9, 10, 12];
const OTHER_BOARDS = [{'key': 'icse', 'name': 'ICSE', 'color': '#E07B00', 'bg': '#FFF4E6', 'icon': '📗'}, {'key': 'ib', 'name': 'IB', 'color': '#009980', 'bg': '#E6FFF9', 'icon': '📙'}];

const FACULTY = [
  { name: 'Dr. Rajesh Kumar', subject: 'Mathematics & Physics', exp: '12 yrs', qual: 'IIT Roorkee Alumni', avatar: 'RK' },
  { name: 'Mrs. Priya Nanda', subject: 'Chemistry & Biology', exp: '9 yrs', qual: 'MSc Chemistry, DU', avatar: 'PN' },
  { name: 'Mr. Amit Singh', subject: 'CBSE Expert', exp: '8 yrs', qual: 'Certified Educator', avatar: 'AS' },
  { name: 'Ms. Kavita Rawat', subject: 'Commerce & Economics', exp: '7 yrs', qual: 'CA Inter + MBA', avatar: 'KR' },
];

const TESTIMONIALS = [
  { name: "Priya S.", role: "Class 12 CBSE - 96%", text: "The CBSE coaching here is exceptional. My scores improved dramatically in just 3 months.", avatar: "PS" },
  { name: "Rohan M.", role: "Class 10 CBSE - 95%", text: "Best CBSE coaching in Dehradun. Small batches mean every doubt gets resolved.", avatar: "RM" },
  { name: "Mrs. Sharma", role: "Parent", text: "The faculty dedication and weekly tests made all the difference. Highly recommend!", avatar: "SS" },
];

const FAQS = [
  { q: 'Is DoonAcademy the best CBSE Class 11 coaching in Dehradun?', a: 'Yes! DoonAcademy is consistently rated the best CBSE Class 11 coaching institute in Dehradun. Our 92%+ students score above 90% in board exams with our proven teaching method.' },
  { q: 'Do you offer free demo for CBSE Class 11?', a: 'Absolutely! We offer a 100% free demo class for CBSE Class 11 with no commitment required. Book via the form above or WhatsApp us.' },
  { q: 'Are online and offline classes available for CBSE Class 11?', a: 'Yes, both modes are available. Offline at Rajpur Road Dehradun, and live online classes for students across Uttarakhand.' },
  { q: 'What is the batch size for CBSE Class 11?', a: 'We maintain a strict maximum of 12 students per batch to ensure every student gets individual attention from the teacher.' },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'CBSE Class 11 Coaching',
  description: 'Expert CBSE Class 11 coaching in Dehradun by DoonAcademy',
  provider: { '@type': 'EducationalOrganization', name: 'DoonAcademy', url: 'https://www.doonacademy.in' },
  hasCourseInstance: { '@type': 'CourseInstance', courseMode: ['online','offline'], location: { '@type': 'Place', name: 'Rajpur Road, Dehradun' } },
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.doonacademy.in' },
    { '@type': 'ListItem', position: 2, name: 'CBSE Coaching', item: 'https://www.doonacademy.in/cbse/class-10' },
    { '@type': 'ListItem', position: 3, name: 'Class 11', item: 'https://www.doonacademy.in/cbse/class-11' },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <div style={{ paddingTop: 90 }}>

        {/* ── HERO ── */}
        <section style={{ padding: '60px 0 70px', background: `radial-gradient(ellipse at 20% 50%,${BOARD.color}12 0%,transparent 55%),#F8FAFF` }}>
          <div className="container">
            {/* Breadcrumb */}
            <nav style={{ display:'flex', gap:8, fontSize:13, color:'#94A3B8', marginBottom:20, alignItems:'center' }}>
              <Link href="/" style={{ color:'#94A3B8', textDecoration:'none' }}>Home</Link>
              <span>›</span>
              <Link href={`/cbse/class-10`} style={{ color: BOARD.color, textDecoration:'none', fontWeight:600 }}>CBSE Coaching</Link>
              <span>›</span>
              <span style={{ color:'#0A1628', fontWeight:600 }}>Class 11</span>
            </nav>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 420px', gap:48, alignItems:'start' }} className="hero-grid">
              {/* Content */}
              <div>
                <div style={{ display:'inline-flex', alignItems:'center', gap:8, background: BOARD.bg, color: BOARD.color, padding:'8px 16px', borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:13, marginBottom:20, border:`1px solid ${BOARD.color}25` }}>
                  {BOARD.icon} {BOARD.name} Coaching · Class 11 · Dehradun
                </div>
                <h1 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(28px,4vw,50px)', color:'#0A1628', lineHeight:1.1, marginBottom:18 }}>
                  Best {BOARD.name} Class 11 <span style={{ color: BOARD.color }}>Coaching</span> in Dehradun
                </h1>
                <p style={{ fontSize:17, color:'#475569', lineHeight:1.7, marginBottom:28 }}>
                  Expert {BOARD.name} Class 11 tuition in Dehradun with experienced faculty, small batches of max 12 students, weekly tests and proven 90%+ board results. Available online &amp; offline.
                </p>
                {/* Quick facts */}
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:32 }}>
                  {[['👥','Max 12 students/batch'],['📊','92% score above 90%'],['💻','Online & Offline classes'],['🆓','Free demo available'],['📱','Weekly parent reports'],['🎯','Personalised study plan']].map(([ic,tx]) => (
                    <div key={tx} style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 14px', background:'#fff', borderRadius:10, border:`1px solid ${BOARD.color}18`, fontSize:14, color:'#334155' }}>
                      <span>{ic}</span><span>{tx}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
                  <Link href="/free-demo" className="btn-blue">🎓 Book Free Demo</Link>
                  <a href="tel:+919837218345" className="btn-outline">📞 Call Now</a>
                </div>
              </div>
              {/* Form */}
              <div style={{ position:'sticky', top:90 }}>
                <LeadForm board={BOARD.name} title={`Book Free ${BOARD.name} Class 11 Demo`} />
              </div>
            </div>
          </div>
        </section>

        {/* ── SUBJECTS ── */}
        <section className="section" style={{ background:'#fff' }}>
          <div className="container">
            <div style={{ textAlign:'center', marginBottom:40 }}>
              <div className="badge" style={{ marginBottom:14, background: BOARD.bg, color: BOARD.color }}>📚 Subjects Covered</div>
              <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(22px,3vw,36px)', color:'#0A1628' }}>
                {BOARD.name} Class 11 — Complete Syllabus Coverage
              </h2>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }} className="sub-grid">
              {SUBJECTS.map((sub, i) => (
                <div key={sub} className="card" style={{ padding:'20px', textAlign:'center', background: i%2===0 ? BOARD.bg : '#fff', border:`1.5px solid ${BOARD.color}20` }}>
                  <div style={{ fontSize:28, marginBottom:10 }}>{EMOJIS[i%EMOJIS.length]}</div>
                  <div style={{ fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:14, color:'#0A1628' }}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FACULTY ── */}
        <section className="section" style={{ background:'#F8FAFF' }}>
          <div className="container">
            <div style={{ textAlign:'center', marginBottom:40 }}>
              <div className="badge" style={{ marginBottom:14 }}>👨‍🏫 Expert Faculty</div>
              <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(22px,3vw,36px)', color:'#0A1628' }}>
                Meet Your {BOARD.name} Class 11 Teachers
              </h2>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24 }} className="fac-grid">
              {FACULTY.map(f => (
                <div key={f.name} className="card" style={{ padding:'24px 20px', textAlign:'center' }}>
                  <div style={{ width:60, height:60, borderRadius:'50%', background:`linear-gradient(135deg,${BOARD.color},${BOARD.color}88)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora,sans-serif', fontWeight:700, color:'#fff', fontSize:20, margin:'0 auto 14px' }}>{f.avatar}</div>
                  <div style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:15, color:'#0A1628', marginBottom:4 }}>{f.name}</div>
                  <div style={{ fontSize:13, color: BOARD.color, fontWeight:600, marginBottom:6 }}>{f.subject}</div>
                  <div style={{ fontSize:12, color:'#64748B' }}>{f.qual}</div>
                  <div style={{ fontSize:12, color:'#94A3B8', marginTop:3 }}>{f.exp} experience</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BENEFITS ── */}
        <section className="section" style={{ background:'#fff' }}>
          <div className="container">
            <div style={{ maxWidth:900, margin:'0 auto' }}>
              <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(22px,3vw,36px)', color:'#0A1628', textAlign:'center', marginBottom:36 }}>
                Why Choose DoonAcademy for {BOARD.name} Class 11?
              </h2>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }} className="ben-grid">
                {[`Expert ${BOARD.name} faculty with 5+ years specialised experience`,`Small batches of max 12 students for individual attention`,`Weekly chapter tests with detailed performance reports`,`Dedicated doubt-clearing sessions every week`,`Previous year papers and board exam strategy sessions`,`Online live classes + offline centre at Rajpur Road Dehradun`,`Transparent monthly progress reports sent to parents`,`Motivational sessions and exam stress management`].map((b,i) => (
                  <div key={i} style={{ display:'flex', gap:12, padding:'15px 18px', borderRadius:12, background:'#F8FAFF', border:'1px solid #E2E8F0' }}>
                    <div style={{ width:22, height:22, borderRadius:'50%', background: BOARD.color, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:1 }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                    </div>
                    <span style={{ fontSize:14, color:'#334155', lineHeight:1.6 }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="section" style={{ background:'#F8FAFF' }}>
          <div className="container">
            <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(22px,3vw,36px)', color:'#0A1628', textAlign:'center', marginBottom:36 }}>What {BOARD.name} Students Say</h2>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }} className="test-grid">
              {TESTIMONIALS.map(t => (
                <div key={t.name} className="card" style={{ padding:'24px' }}>
                  <div style={{ color:'#F5A623', fontSize:15, marginBottom:12 }}>★★★★★</div>
                  <p style={{ fontSize:14, color:'#475569', lineHeight:1.7, marginBottom:16, fontStyle:'italic' }}>&ldquo;{t.text}&rdquo;</p>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div style={{ width:38, height:38, borderRadius:'50%', background:`linear-gradient(135deg,${BOARD.color},${BOARD.color}88)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora,sans-serif', fontWeight:700, color:'#fff', fontSize:13 }}>{t.avatar}</div>
                    <div>
                      <div style={{ fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:14, color:'#0A1628' }}>{t.name}</div>
                      <div style={{ fontSize:12, color:'#94A3B8' }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MID CTA ── */}
        <section style={{ background:'linear-gradient(135deg,#0A1628,#112240)', padding:'60px 24px', textAlign:'center' }}>
          <div style={{ maxWidth:700, margin:'0 auto' }}>
            <div style={{ fontSize:12, fontWeight:700, color:'#F5A623', letterSpacing:'1px', textTransform:'uppercase', marginBottom:16 }}>🎓 LIMITED SEATS AVAILABLE</div>
            <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(24px,4vw,40px)', color:'#fff', marginBottom:14 }}>
              Book Your <span style={{ background:'linear-gradient(135deg,#F5A623,#FFD07A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Free Demo Class</span> Today
            </h2>
            <p style={{ color:'rgba(255,255,255,.75)', fontSize:16, marginBottom:32 }}>Experience our {BOARD.name} Class 11 teaching — completely free, zero obligation.</p>
            <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
              <Link href="/free-demo" className="btn-blue" style={{ background:'#fff', color:'#1E6BFF', boxShadow:'0 8px 30px rgba(0,0,0,.2)' }}>🎓 Book Free Demo</Link>
              <a href="https://wa.me/919837218345?text=Hi%20DoonAcademy!%20I%20want%20to%20book%20a%20free%20demo%20for%20CBSE%20Class%2011." target="_blank" rel="noreferrer" className="btn-green">💬 WhatsApp Now</a>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="section" style={{ background:'#fff' }}>
          <div className="container">
            <div style={{ maxWidth:780, margin:'0 auto' }}>
              <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(22px,3vw,36px)', color:'#0A1628', textAlign:'center', marginBottom:36 }}>{BOARD.name} Class 11 Coaching — FAQs</h2>
              <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                {FAQS.map((f, i) => (
                  <div key={i} style={{ padding:'20px 22px', borderRadius:14, border:'1.5px solid #E2E8F0', background:'#fff' }}>
                    <div style={{ fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:15, color:'#0A1628', marginBottom:8 }}>Q: {f.q}</div>
                    <div style={{ fontSize:14, color:'#475569', lineHeight:1.6 }}>A: {f.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── INTERNAL LINKS ── */}
        <section style={{ background:'#F8FAFF', padding:'40px 24px' }}>
          <div className="container">
            <h3 style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:17, color:'#0A1628', marginBottom:16 }}>Explore Other {BOARD.name} Classes</h3>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:28 }}>
              {OTHER_CLASSES.map(c => (
                <Link key={c} href={`/cbse/class-${c}`} style={{ padding:'8px 18px', background: BOARD.bg, color: BOARD.color, borderRadius:50, fontSize:13, fontWeight:600, fontFamily:'Sora,sans-serif', textDecoration:'none', border:`1px solid ${BOARD.color}25` }}>
                  {BOARD.name} Class {c}
                </Link>
              ))}
            </div>
            <h3 style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:17, color:'#0A1628', marginBottom:16 }}>Also Available: Other Boards</h3>
            <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
              {OTHER_BOARDS.map(b => (
                <Link key={b.key} href={`/${b.key}/class-11`} style={{ padding:'8px 18px', background: b.bg, color: b.color, borderRadius:50, fontSize:13, fontWeight:600, fontFamily:'Sora,sans-serif', textDecoration:'none', border:`1px solid ${b.color}25` }}>
                  {b.icon} {b.name} Class 11
                </Link>
              ))}
            </div>
          </div>
        </section>

      </div>

      <style>{`
        @media(max-width:900px){
          .hero-grid{grid-template-columns:1fr!important}
          .sub-grid{grid-template-columns:repeat(2,1fr)!important}
          .fac-grid{grid-template-columns:repeat(2,1fr)!important}
          .ben-grid{grid-template-columns:1fr!important}
          .test-grid{grid-template-columns:1fr!important}
        }
      `}</style>
    </>
  );
}
