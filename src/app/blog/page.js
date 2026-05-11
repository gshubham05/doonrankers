import Link from 'next/link';

export const metadata = {
  title: "Education Blog | CBSE ICSE IB Study Tips | DoonAcademy Dehradun",
  description: "Expert study guides, board exam strategies and education insights for CBSE, ICSE & IB students in Dehradun. Written by DoonAcademy expert faculty.",
  alternates: { canonical: "https://www.doonacademy.in/blog" },
};

const POSTS = [
  { slug:"how-to-score-95-percent-cbse-class-10", title:"How to Score 95%+ in CBSE Class 10 Board Exams", excerpt:"Detailed preparation strategy for CBSE Class 10 students from DoonAcademy toppers.", category:"CBSE", color:"#1E6BFF", bg:"#EBF2FF", emoji:"📘", date:"January 15, 2025", read:"8 min read", featured:true },
  { slug:"ib-diploma-guide-dehradun", title:"IB Diploma Programme in Dehradun - Complete Guide", excerpt:"Everything parents and students need to know about the IB Diploma Programme.", category:"IB", color:"#009980", bg:"#E6FFF9", emoji:"📙", date:"January 10, 2025", read:"10 min read", featured:false },
  { slug:"icse-vs-cbse-which-is-better", title:"ICSE vs CBSE - Which Board is Better? (2025 Guide)", excerpt:"An honest comparison of ICSE and CBSE boards for Indian students and families.", category:"ICSE", color:"#E07B00", bg:"#FFF4E6", emoji:"📗", date:"January 5, 2025", read:"12 min read", featured:false },
  { slug:"best-coaching-dehradun-how-to-choose", title:"How to Choose the Best Coaching Institute in Dehradun", excerpt:"What parents look for: batch size, faculty quality, test frequency and transparency.", category:"Guide", color:"#7C3AED", bg:"#F3E8FF", emoji:"📝", date:"December 28, 2024", read:"7 min read", featured:false },
  { slug:"class-12-science-preparation-cbse", title:"CBSE Class 12 Science - Month-by-Month Preparation Calendar", excerpt:"A comprehensive 6-month calendar for CBSE Science students covering all subjects.", category:"CBSE", color:"#1E6BFF", bg:"#EBF2FF", emoji:"📘", date:"December 20, 2024", read:"9 min read", featured:false },
  { slug:"online-tuition-vs-offline-coaching", title:"Online Tuition vs Offline Coaching - Which Works Better?", excerpt:"We analysed results from 500+ students to compare both modes of learning.", category:"Guide", color:"#0891B2", bg:"#E0F7FF", emoji:"📝", date:"December 15, 2024", read:"6 min read", featured:false },
];

const featured = POSTS.find(p => p.featured);
const rest = POSTS.filter(p => !p.featured);

export default function BlogPage() {
  return (
    <div style={{ background:"#F8FAFF", minHeight:"100vh", paddingTop:90 }}>
      <section style={{ background:"radial-gradient(ellipse at 30% 50%,rgba(30,107,255,.07) 0%,transparent 55%),#F8FAFF", padding:"52px 24px", textAlign:"center" }}>
        <div className="badge" style={{ marginBottom:14 }}>📝 DoonAcademy Blog</div>
        <h1 style={{ fontFamily:"Sora", fontWeight:800, fontSize:"clamp(28px,4vw,48px)", color:"#0A1628", marginBottom:14 }}>
          Expert Tips for{" "}
          <span style={{ background:"linear-gradient(135deg,#1E6BFF,#00C9A7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>Academic Excellence</span>
        </h1>
        <p style={{ color:"#64748B", fontSize:17, maxWidth:520, margin:"0 auto" }}>Study strategies, board exam guides and education insights from our expert faculty.</p>
      </section>

      <section style={{ padding:"44px 24px 72px" }}>
        <div className="container">
          <Link href={"/blog/" + featured.slug} style={{ display:"block", marginBottom:28, borderRadius:24, background:"#fff", border:"1px solid #E2E8F0", overflow:"hidden", textDecoration:"none", boxShadow:"0 4px 24px rgba(30,107,255,.08)" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr" }} className="feat-grid">
              <div style={{ background:"linear-gradient(135deg," + featured.bg + ",#fff)", display:"flex", alignItems:"center", justifyContent:"center", minHeight:260, fontSize:80 }}>{featured.emoji}</div>
              <div style={{ padding:"38px 36px" }}>
                <span style={{ background:featured.bg, color:featured.color, padding:"5px 12px", borderRadius:50, fontSize:11, fontWeight:700, fontFamily:"Sora", display:"inline-block", marginBottom:14 }}>Featured - {featured.category}</span>
                <h2 style={{ fontFamily:"Sora", fontWeight:800, fontSize:"clamp(17px,2.5vw,24px)", color:"#0A1628", marginBottom:12, lineHeight:1.3 }}>{featured.title}</h2>
                <p style={{ fontSize:14, color:"#64748B", lineHeight:1.7, marginBottom:18 }}>{featured.excerpt}</p>
                <div style={{ display:"flex", gap:14, fontSize:13, color:"#94A3B8" }}>
                  <span>Date: {featured.date}</span><span>Read: {featured.read}</span>
                </div>
              </div>
            </div>
          </Link>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:22 }} className="blog-grid">
            {rest.map(post => (
              <Link key={post.slug} href={"/blog/" + post.slug} style={{ borderRadius:20, background:"#fff", border:"1px solid #E2E8F0", overflow:"hidden", textDecoration:"none", display:"flex", flexDirection:"column", boxShadow:"0 2px 12px rgba(30,107,255,.05)" }}>
                <div style={{ height:110, background:"linear-gradient(135deg," + post.bg + ",#fff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:44 }}>{post.emoji}</div>
                <div style={{ padding:"18px", flex:1, display:"flex", flexDirection:"column" }}>
                  <span style={{ background:post.bg, color:post.color, padding:"3px 10px", borderRadius:50, fontSize:11, fontWeight:700, fontFamily:"Sora", display:"inline-block", marginBottom:10, width:"fit-content" }}>{post.category}</span>
                  <h3 style={{ fontFamily:"Sora", fontWeight:700, fontSize:14, color:"#0A1628", marginBottom:8, lineHeight:1.4, flex:1 }}>{post.title}</h3>
                  <p style={{ fontSize:12, color:"#64748B", lineHeight:1.6, marginBottom:12 }}>{post.excerpt}</p>
                  <div style={{ display:"flex", gap:12, fontSize:12, color:"#94A3B8" }}>
                    <span>{post.date}</span><span>{post.read}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ marginTop:44, padding:28, background:"#fff", borderRadius:18, border:"1px solid #E2E8F0" }}>
            <h2 style={{ fontFamily:"Sora", fontWeight:700, fontSize:18, color:"#0A1628", marginBottom:10 }}>CBSE, ICSE and IB Education Resources for Dehradun Students</h2>
            <p style={{ fontSize:15, color:"#475569", lineHeight:1.8 }}>DoonAcademy blog provides free resources for board exam preparation, study strategies and education guidance written by our expert faculty who have coached 2,400+ students in Dehradun and Uttarakhand.</p>
          </div>
        </div>
      </section>
      <style>{`@media(max-width:900px){.feat-grid{grid-template-columns:1fr!important}.blog-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:600px){.blog-grid{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}
