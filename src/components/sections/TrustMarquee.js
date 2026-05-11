export default function TrustMarquee() {
  const items = ["🏆 Dehradun's #1 Coaching",'⭐ 4.9/5 Google Rating','🎓 2,400+ Students','📊 92% Score 90%+','👨‍🏫 5+ Years Expert Faculty','👥 Max 12 Students/Batch','💻 Online & Offline','📍 Rajpur Road Dehradun','✅ CBSE | ICSE | IB','🎯 Classes 6th to 12th','🎓 Free Demo Available','🏅 Best Results Uttarakhand'];
  const doubled = [...items,...items];
  return (
    <div style={{ background:'linear-gradient(135deg,#0A1628,#112240)', padding:'14px 0', overflow:'hidden', borderTop:'1px solid rgba(255,255,255,.05)', borderBottom:'1px solid rgba(255,255,255,.05)' }}>
      <div className="marquee" style={{ display:'flex', width:'max-content' }}>
        {doubled.map((item,i) => (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:32, paddingRight:48, whiteSpace:'nowrap' }}>
            <span style={{ fontSize:13, fontFamily:'Sora,sans-serif', fontWeight:600, color:'rgba(255,255,255,.85)' }}>{item}</span>
            <span style={{ color:'#1E6BFF', opacity:.6 }}>◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}