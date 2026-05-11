import Link from 'next/link';
import { RESULTS } from '@/lib/constants';

const bcolors = { CBSE:'#1E6BFF', ICSE:'#E07B00', IB:'#009980' };
const toppers = [
  { name:'Priya Sharma', score:'96.8%', board:'CBSE XII', avatar:'PS', color:'#1E6BFF' },
  { name:'Ananya Joshi', score:'98%', board:'CBSE XII', avatar:'AJ', color:'#1E6BFF' },
  { name:'Aryan Negi', score:'94.2%', board:'ICSE X', avatar:'AN', color:'#E07B00' },
  { name:'Ishaan Bisht', score:'44/45 IB', board:'IB Diploma', avatar:'IB', color:'#009980' },
  { name:'Rohan Mehta', score:'95%', board:'CBSE X', avatar:'RM', color:'#1E6BFF' },
  { name:'Sneha Rawat', score:'93%', board:'ICSE XII', avatar:'SR', color:'#E07B00' },
];

export default function ResultsSection() {
  return (
    <section id="results" className="section" style={{ background:'linear-gradient(180deg,#0A1628,#112240)', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:'10%', right:'-5%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(30,107,255,.1) 0%,transparent 70%)', pointerEvents:'none' }} />
      <div className="container" style={{ position:'relative', zIndex:1 }}>
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(245,166,35,.15)', color:'#F5A623', padding:'8px 16px', borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:13, marginBottom:16, border:'1px solid rgba(245,166,35,.2)' }}>🏆 Student Achievements</div>
          <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(26px,4vw,42px)', color:'#fff', marginBottom:14 }}>
            Results That Speak{" "}
            <span style={{ background:'linear-gradient(135deg,#F5A623,#FFD07A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>For Themselves</span>
          </h2>
          <p style={{ color:'#94A3B8', fontSize:17 }}>92% of DoonAcademy students score above 90% in their board exams.</p>
        </div>
        {/* Big stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20, marginBottom:44 }} className="res-stats">
          {[{n:'92%',l:'Score 90%+',s:'Board Exams'},{n:'2,400+',l:'Students Taught',s:'Since 2019'},{n:'4.9★',l:'Google Rating',s:'312+ Reviews'}].map(s => (
            <div key={s.l} style={{ textAlign:'center', padding:'28px 20px', borderRadius:20, background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.08)' }}>
              <div style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(30px,5vw,46px)', background:'linear-gradient(135deg,#F5A623,#FFD07A)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', lineHeight:1, marginBottom:8 }}>{s.n}</div>
              <div style={{ fontFamily:'Sora', fontWeight:600, fontSize:15, color:'#fff', marginBottom:3 }}>{s.l}</div>
              <div style={{ fontSize:12, color:'#64748B' }}>{s.s}</div>
            </div>
          ))}
        </div>
        {/* Toppers */}
        <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:19, color:'#fff', marginBottom:20, textAlign:'center' }}>🌟 Our Recent Toppers</h3>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:18, marginBottom:40 }} className="top-grid">
          {toppers.map(t => (
            <div key={t.name} style={{ padding:'18px 20px', borderRadius:14, background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.1)', display:'flex', alignItems:'center', gap:14 }}>
              <div style={{ width:46, height:46, borderRadius:'50%', background:`linear-gradient(135deg,${t.color},${t.color}99)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora', fontWeight:700, color:'#fff', fontSize:15, flexShrink:0 }}>{t.avatar}</div>
              <div>
                <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:14, color:'#fff', marginBottom:2 }}>{t.name}</div>
                <div style={{ fontSize:11, color:'#94A3B8', marginBottom:4 }}>{t.board}</div>
                <div style={{ display:'inline-block', background:`${t.color}25`, color:t.color, padding:'2px 8px', borderRadius:20, fontSize:12, fontWeight:700 }}>🎯 {t.score}</div>
              </div>
            </div>
          ))}
        </div>
        {/* Before/after */}
        <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:19, color:'#fff', marginBottom:20, textAlign:'center' }}>📈 Score Improvements</h3>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:40 }} className="imp-grid">
          {RESULTS.map(r => (
            <div key={r.name} style={{ padding:18, borderRadius:14, background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.08)' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:12 }}>
                <div>
                  <div style={{ fontFamily:'Sora', fontWeight:600, fontSize:14, color:'#fff' }}>{r.name}</div>
                  <div style={{ fontSize:11, color:'#64748B' }}>{r.board} Class {r.class}</div>
                </div>
                <span style={{ background:`${bcolors[r.board]}25`, color:bcolors[r.board], padding:'2px 9px', borderRadius:20, fontSize:10, fontWeight:700 }}>{r.board}</span>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontSize:9, color:'#64748B', marginBottom:2 }}>BEFORE</div>
                  <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:16, color:'#EF4444' }}>{r.before}</div>
                </div>
                <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', color:'#94A3B8', fontSize:16 }}>→</div>
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontSize:9, color:'#64748B', marginBottom:2 }}>AFTER</div>
                  <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:16, color:'#00C9A7' }}>{r.after}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign:'center' }}>
          <Link href="/free-demo" className="btn-blue" style={{ fontSize:16, padding:'16px 40px' }}>🎓 Start Your Success Journey</Link>
        </div>
      </div>
      <style>{`@media(max-width:900px){.res-stats{grid-template-columns:1fr!important}.top-grid{grid-template-columns:repeat(2,1fr)!important}.imp-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:600px){.top-grid{grid-template-columns:1fr!important}.imp-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}