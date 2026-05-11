import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getPublishedPosts } from '@/lib/blog-store';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `https://www.doonacademy.in/blog/${post.slug}` },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
  };
}

export async function generateStaticParams() {
  const posts = getPublishedPosts();
  return posts.map(p => ({ slug: p.slug }));
}

const CAT = {
  CBSE:  { color:'#1E6BFF', bg:'#EBF2FF' },
  ICSE:  { color:'#E07B00', bg:'#FFF4E6' },
  IB:    { color:'#009980', bg:'#E6FFF9' },
  Guide: { color:'#7C3AED', bg:'#F3E8FF' },
  News:  { color:'#D97706', bg:'#FEF3C7' },
};

function renderMd(md) {
  return md
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm,  '<h2>$1</h2>')
    .replace(/^# (.+)$/gm,   '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/^---$/gm, '<hr/>')
    .replace(/```[\s\S]*?```/g, m => `<pre><code>${m.replace(/```\n?/g,'')}</code></pre>`)
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank">$1</a>')
    .replace(/\|(.+)\|/g, row => {
      const cells = row.split('|').filter(Boolean);
      return '<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
    })
    .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
    .replace(/(<tr>.*<\/tr>)/gs, '<table>$1</table>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>');
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const allPosts = getPublishedPosts();
  const related = allPosts.filter(p => p.id !== post.id && p.category === post.category).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'DoonAcademy', url: 'https://www.doonacademy.in' },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    url: `https://www.doonacademy.in/blog/${post.slug}`,
  };

  const cat = CAT[post.category] || CAT.Guide;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div style={{ background: '#F8FAFF', paddingTop: 90 }}>

        {/* Hero */}
        <section style={{ background: `linear-gradient(135deg,${cat.bg},#fff)`, padding: '52px 24px 60px', borderBottom: '1px solid #E2E8F0' }}>
          <div className="container" style={{ maxWidth: 780 }}>
            {/* Breadcrumb */}
            <nav style={{ display:'flex', gap:8, fontSize:12, color:'#94A3B8', marginBottom:20, alignItems:'center' }}>
              <Link href="/" style={{ color:'#94A3B8', textDecoration:'none' }}>Home</Link>
              <span>›</span>
              <Link href="/blog" style={{ color:'#94A3B8', textDecoration:'none' }}>Blog</Link>
              <span>›</span>
              <span style={{ color:'#0A1628' }}>{post.category}</span>
            </nav>

            <span style={{ display:'inline-block', padding:'5px 12px', background: cat.bg, color: cat.color, borderRadius:50, fontSize:12, fontWeight:700, fontFamily:'Sora,sans-serif', marginBottom:18, border:`1px solid ${cat.color}25` }}>
              {post.category}
            </span>
            <h1 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'clamp(24px,4vw,42px)', color:'#0A1628', lineHeight:1.15, marginBottom:18 }}>
              {post.title}
            </h1>
            {post.excerpt && (
              <p style={{ fontSize:18, color:'#475569', lineHeight:1.7, marginBottom:24, borderLeft:`3px solid ${cat.color}`, paddingLeft:16 }}>
                {post.excerpt}
              </p>
            )}
            <div style={{ display:'flex', gap:18, alignItems:'center', flexWrap:'wrap' }}>
              <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                <div style={{ width:36, height:36, borderRadius:'50%', background:`linear-gradient(135deg,${cat.color},${cat.color}88)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora', fontWeight:700, color:'#fff', fontSize:13 }}>
                  {post.author.split(' ').map(w => w[0]).slice(0,2).join('')}
                </div>
                <div>
                  <div style={{ fontFamily:'Sora', fontWeight:600, fontSize:13, color:'#0A1628' }}>{post.author}</div>
                  <div style={{ fontSize:11, color:'#94A3B8' }}>DoonAcademy Faculty</div>
                </div>
              </div>
              <span style={{ color:'#E2E8F0' }}>|</span>
              <span style={{ fontSize:13, color:'#64748B' }}>📅 {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-IN',{day:'2-digit',month:'long',year:'numeric'})}</span>
              <span style={{ fontSize:13, color:'#64748B' }}>⏱️ {post.readTime}</span>
              <span style={{ fontSize:13, color:'#64748B' }}>👁 {(post.views||0).toLocaleString()} views</span>
            </div>
          </div>
        </section>

        {/* Content + Sidebar */}
        <section style={{ padding:'48px 24px 72px' }}>
          <div className="container" style={{ maxWidth:1100 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 300px', gap:44 }} className="post-grid">
              {/* Article */}
              <article>
                <div className="post-content" dangerouslySetInnerHTML={{ __html: '<p>' + renderMd(post.content) + '</p>' }} />

                {/* Tags */}
                {post.tags?.length > 0 && (
                  <div style={{ marginTop:36, paddingTop:24, borderTop:'1px solid #E2E8F0' }}>
                    <div style={{ fontFamily:'Sora', fontWeight:600, fontSize:13, color:'#64748B', marginBottom:12 }}>Tags:</div>
                    <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                      {post.tags.map(tag => (
                        <span key={tag} style={{ padding:'5px 13px', background:'#EBF2FF', color:'#1E6BFF', borderRadius:50, fontSize:12, fontWeight:600, fontFamily:'Sora' }}>#{tag}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Author card */}
                <div style={{ marginTop:36, padding:'24px', background:'#F8FAFF', borderRadius:18, border:'1px solid #E2E8F0', display:'flex', gap:18, alignItems:'flex-start' }}>
                  <div style={{ width:56, height:56, borderRadius:'50%', background:`linear-gradient(135deg,${cat.color},${cat.color}88)`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora', fontWeight:700, color:'#fff', fontSize:18, flexShrink:0 }}>
                    {post.author.split(' ').map(w=>w[0]).slice(0,2).join('')}
                  </div>
                  <div>
                    <div style={{ fontFamily:'Sora', fontWeight:700, fontSize:16, color:'#0A1628', marginBottom:4 }}>{post.author}</div>
                    <div style={{ fontSize:13, color:'#64748B', lineHeight:1.6 }}>Expert faculty at DoonAcademy Dehradun, teaching thousands of CBSE, ICSE and IB students since 2019.</div>
                  </div>
                </div>

                {/* CTA */}
                <div style={{ marginTop:36, padding:'32px', borderRadius:20, background:'linear-gradient(135deg,#0A1628,#112240)', textAlign:'center' }}>
                  <h3 style={{ fontFamily:'Sora', fontWeight:800, fontSize:22, color:'#fff', marginBottom:10 }}>Ready to Score 90%+? 🎯</h3>
                  <p style={{ color:'#94A3B8', fontSize:14, marginBottom:22, lineHeight:1.6 }}>Book a free demo class and experience DoonAcademy expert coaching first-hand.</p>
                  <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
                    <Link href="/free-demo" className="btn-blue" style={{ fontSize:14, padding:'12px 28px' }}>🎓 Book Free Demo</Link>
                    <a href="https://wa.me/919876543210?text=Hi!%20I%20read%20your%20blog%20and%20want%20to%20book%20a%20free%20demo." target="_blank" rel="noreferrer" className="btn-green" style={{ fontSize:14, padding:'12px 28px' }}>💬 WhatsApp</a>
                  </div>
                </div>
              </article>

              {/* Sidebar */}
              <aside>
                {/* Quick Demo Form */}
                <div style={{ background:'#fff', borderRadius:18, padding:'22px', border:'1px solid #E2E8F0', boxShadow:'0 4px 20px rgba(30,107,255,.08)', marginBottom:24, position:'sticky', top:90 }}>
                  <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:16, color:'#0A1628', marginBottom:4 }}>🎓 Book Free Demo</h3>
                  <p style={{ fontSize:13, color:'#64748B', marginBottom:18 }}>Join 2,400+ students who transformed their scores.</p>
                  <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                    <a href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20book%20a%20free%20demo%20class." target="_blank" rel="noreferrer" className="btn-green" style={{ justifyContent:'center', fontSize:14, padding:'12px' }}>💬 WhatsApp Us</a>
                    <Link href="/free-demo" className="btn-blue" style={{ justifyContent:'center', fontSize:14, padding:'12px' }}>Book Demo Form</Link>
                  </div>
                  <div style={{ marginTop:14, display:'flex', flexDirection:'column', gap:6 }}>
                    {['⭐ 4.9/5 Google Rating','👥 Max 12 students/batch','✅ 92% score 90%+'].map(t => (
                      <div key={t} style={{ fontSize:12, color:'#475569', display:'flex', alignItems:'center', gap:6 }}>{t}</div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        {related.length > 0 && (
          <section style={{ padding:'0 24px 72px' }}>
            <div className="container" style={{ maxWidth:1100 }}>
              <h2 style={{ fontFamily:'Sora', fontWeight:800, fontSize:24, color:'#0A1628', marginBottom:28 }}>Related Articles</h2>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }} className="rel-grid">
                {related.map(rp => {
                  const rc = CAT[rp.category] || CAT.Guide;
                  return (
                    <Link key={rp.id} href={`/blog/${rp.slug}`} style={{ borderRadius:18, background:'#fff', border:'1px solid #E2E8F0', overflow:'hidden', textDecoration:'none', display:'flex', flexDirection:'column', boxShadow:'0 2px 12px rgba(30,107,255,.05)' }}>
                      <div style={{ height:100, background:`linear-gradient(135deg,${rc.bg},#fff)`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:44 }}>
                        {rp.category==='CBSE'?'📘':rp.category==='ICSE'?'📗':rp.category==='IB'?'📙':'📝'}
                      </div>
                      <div style={{ padding:'16px', flex:1 }}>
                        <span style={{ display:'inline-block', padding:'3px 9px', background:rc.bg, color:rc.color, borderRadius:50, fontSize:10, fontWeight:700, fontFamily:'Sora', marginBottom:8 }}>{rp.category}</span>
                        <h3 style={{ fontFamily:'Sora', fontWeight:700, fontSize:14, color:'#0A1628', lineHeight:1.4 }}>{rp.title}</h3>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>

      <style>{`
        .post-content { font-family:'DM Sans',sans-serif; font-size:16px; line-height:1.8; color:#334155; }
        .post-content h1 { font-family:Sora,sans-serif; font-size:28px; font-weight:800; margin:28px 0 12px; color:#0A1628; }
        .post-content h2 { font-family:Sora,sans-serif; font-size:22px; font-weight:700; margin:24px 0 10px; color:#0A1628; }
        .post-content h3 { font-family:Sora,sans-serif; font-size:18px; font-weight:600; margin:20px 0 8px; color:#0A1628; }
        .post-content p { margin-bottom:14px; }
        .post-content ul { padding-left:22px; margin:12px 0; }
        .post-content li { margin-bottom:6px; }
        .post-content blockquote { border-left:3px solid #1E6BFF; padding:10px 16px; background:#EBF2FF; border-radius:4px; margin:16px 0; color:#1E6BFF; }
        .post-content pre { background:#0A1628; color:#00C9A7; padding:18px; border-radius:12px; overflow-x:auto; font-size:13px; margin:16px 0; }
        .post-content code { font-family:monospace; }
        .post-content table { width:100%; border-collapse:collapse; margin:16px 0; }
        .post-content td { padding:10px 14px; border:1px solid #E2E8F0; font-size:14px; }
        .post-content tr:nth-child(even) { background:#F8FAFF; }
        .post-content a { color:#1E6BFF; }
        .post-content hr { border:none; border-top:2px solid #E2E8F0; margin:24px 0; }
        .post-content strong { font-weight:700; }
        .post-content em { font-style:italic; }
        @media(max-width:900px){ .post-grid{grid-template-columns:1fr!important} .rel-grid{grid-template-columns:1fr!important} }
      `}</style>
    </>
  );
}
