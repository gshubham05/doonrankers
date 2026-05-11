'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { STATS } from '@/lib/constants';
import LeadForm from '@/components/forms/LeadForm';

function Counter({ target, suffix, label }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setStarted(true), 600); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (!started) return;
    let s = null;
    const step = (ts) => {
      if (!s) s = ts;
      const p = Math.min((ts - s) / 2200, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target]);
  return (
    <div style={{ textAlign:'center', padding:'16px 20px' }}>
      <div style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(28px,4vw,40px)', background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', lineHeight:1.1 }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize:13, color:'#64748B', fontWeight:500, marginTop:4 }}>{label}</div>
    </div>
  );
}

export default function HeroSection() {
  const [vis, setVis] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVis(true), 100); return () => clearTimeout(t); }, []);

  const boards = [
    { label:'CBSE Coaching', href:'/cbse/class-10', color:'#1E6BFF', bg:'#EBF2FF' },
    { label:'ICSE Coaching', href:'/icse/class-10', color:'#E07B00', bg:'#FFF4E6' },
    { label:'IB Coaching',   href:'/ib/class-10',   color:'#009980', bg:'#E6FFF9' },
  ];

  return (
    <section style={{ minHeight:'100vh', paddingTop:90, paddingBottom:60, background:'radial-gradient(ellipse at 15% 50%,rgba(30,107,255,.08) 0%,transparent 55%),radial-gradient(ellipse at 85% 15%,rgba(0,201,167,.07) 0%,transparent 50%),#F8FAFF', display:'flex', alignItems:'center', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', width:500, height:500, borderRadius:'50%', border:'1px solid rgba(30,107,255,.07)', top:'50%', left:'3%', transform:'translateY(-50%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', width:300, height:300, borderRadius:'50%', border:'1px solid rgba(0,201,167,.1)', top:'15%', right:'8%', pointerEvents:'none' }} />

      <div className="container" style={{ position:'relative', zIndex:1, width:'100%' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 420px', gap:48, alignItems:'center' }} className="hero-grid">

          {/* Left */}
          <div style={{ opacity:vis?1:0, transform:vis?'translateY(0)':'translateY(30px)', transition:'all .8s cubic-bezier(.16,1,.3,1)' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#EBF2FF', color:'#1E6BFF', padding:'8px 16px', borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:13, marginBottom:24, border:'1px solid rgba(30,107,255,.15)' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'#1E6BFF', display:'inline-block', animation:'wa-pulse 2s infinite' }} />
              Dehradun&apos;s Most Trusted Coaching Since 2019
            </div>

            <h1 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(32px,5vw,58px)', lineHeight:1.1, color:'#0A1628', marginBottom:20, letterSpacing:'-0.5px' }}>
              <span style={{ display:'block' }}>90%+ Results for</span>
              <span style={{ background:'linear-gradient(135deg,#1E6BFF,#00C9A7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>CBSE, ICSE &amp; IB</span>
              <span style={{ display:'block' }}>Students in Dehradun</span>
            </h1>

            <p style={{ fontSize:'clamp(15px,2vw,18px)', color:'#475569', lineHeight:1.7, marginBottom:32, maxWidth:560 }}>
              Expert Faculty · Personalised Mentorship · Small Batches of 12 · Online &amp; Offline Classes · Weekly Tests &amp; Parent Reports
            </p>

            <div style={{ display:'flex', gap:10, flexWrap:'wrap', marginBottom:36 }}>
              {boards.map(b => (
                <Link key={b.href} href={b.href} style={{ padding:'10px 20px', background:b.bg, color:b.color, borderRadius:50, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:14, textDecoration:'none', border:'1.5px solid '+b.color+'20' }}>
                  {b.label} →
                </Link>
              ))}
            </div>

            <div style={{ display:'flex', gap:14, flexWrap:'wrap', marginBottom:40 }}>
              <Link href="/free-demo" className="btn-blue">🎓 Book Free Demo Class</Link>
              <a href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20know%20more%20about%20DoonAcademy." target="_blank" rel="noreferrer" className="btn-green">💬 WhatsApp Now</a>
            </div>

            <div style={{ display:'flex', gap:20, flexWrap:'wrap' }}>
              {['⭐ 4.9/5 Google Rating','🎓 2,400+ Students','📍 Rajpur Road, Dehradun'].map(b => (
                <span key={b} style={{ fontSize:13, color:'#475569', fontWeight:500 }}>{b}</span>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div style={{ opacity:vis?1:0, transform:vis?'translateY(0)':'translateY(30px)', transition:'all .8s .2s cubic-bezier(.16,1,.3,1)' }}>
            <LeadForm title="Book Your FREE Demo Class" />
          </div>
        </div>

        {/* Stats bar */}
        <div style={{ marginTop:60, display:'grid', gridTemplateColumns:'repeat(4,1fr)', background:'#fff', borderRadius:20, boxShadow:'0 8px 40px rgba(30,107,255,.1)', border:'1px solid rgba(30,107,255,.08)', overflow:'hidden', opacity:vis?1:0, transform:vis?'translateY(0)':'translateY(20px)', transition:'all .8s ease .4s' }} className="stats-grid">
          {STATS.map((s, i) => (
            <div key={s.label} style={{ borderRight:i<3?'1px solid #F1F5F9':'none' }}>
              <Counter target={s.value} suffix={s.suffix} label={s.label} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          .hero-grid{grid-template-columns:1fr!important;gap:32px!important}
          .stats-grid{grid-template-columns:repeat(2,1fr)!important}
        }
      `}</style>
    </section>
  );
}
