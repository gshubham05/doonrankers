'use client';
import { useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';

const CAT_COLORS = {
  CBSE:  { bg:'#EBF2FF', text:'#1E6BFF' },
  ICSE:  { bg:'#FFF4E6', text:'#E07B00' },
  IB:    { bg:'#E6FFF9', text:'#009980' },
  Guide: { bg:'#F3E8FF', text:'#7C3AED' },
  News:  { bg:'#FEF3C7', text:'#D97706' },
};

function AdminDashboardInner() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab') || 'posts';

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    const p = new URLSearchParams();
    if (statusFilter !== 'all') p.set('status', statusFilter);
    if (catFilter !== 'all') p.set('category', catFilter);
    if (search) p.set('search', search);
    const res = await fetch(`/api/admin/posts?${p}`);
    const data = await res.json();
    setPosts(data.posts || []);
    setLoading(false);
  }, [statusFilter, catFilter, search]);

  useEffect(() => {
    if (tabParam === 'published') setStatusFilter('published');
    else if (tabParam === 'drafts') setStatusFilter('draft');
    else setStatusFilter('all');
  }, [tabParam]);

  useEffect(() => {
    const t = setTimeout(fetchPosts, 250);
    return () => clearTimeout(t);
  }, [fetchPosts]);

  function showToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  }

  async function toggleStatus(post) {
    const s = post.status === 'published' ? 'draft' : 'published';
    await fetch(`/api/admin/posts/${post.id}`, { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ status: s }) });
    showToast(s === 'published' ? '✅ Post published!' : '📋 Moved to drafts');
    fetchPosts();
  }

  async function confirmDelete() {
    if (!deleteId) return;
    setDeleting(true);
    await fetch(`/api/admin/posts/${deleteId}`, { method:'DELETE' });
    setDeleteId(null);
    setDeleting(false);
    showToast('🗑️ Post deleted');
    fetchPosts();
  }

  const total = posts.length;
  const pub = posts.filter(p => p.status === 'published').length;
  const drafts = posts.filter(p => p.status === 'draft').length;
  const views = posts.reduce((s,p) => s + (p.views||0), 0);

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#F1F5F9' }}>
      <AdminSidebar />
      <main style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        {/* Top bar */}
        <div style={{ background:'#fff', borderBottom:'1px solid #E2E8F0', padding:'15px 26px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16 }}>
          <div>
            <h1 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:21, color:'#0A1628', marginBottom:2 }}>Blog Dashboard</h1>
            <p style={{ fontSize:13, color:'#64748B' }}>Manage all blog posts and content</p>
          </div>
          <Link href="/admin/blog/new" style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'11px 20px', background:'linear-gradient(135deg,#1E6BFF,#0047CC)', color:'#fff', borderRadius:11, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:14, textDecoration:'none', boxShadow:'0 4px 14px rgba(30,107,255,.3)' }}>
            ✏️ New Post
          </Link>
        </div>

        <div style={{ flex:1, padding:'22px 26px', overflowY:'auto' }}>
          {/* Stats */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:24 }}>
            {[{l:'Total Posts',v:total,i:'📝',c:'#1E6BFF',bg:'#EBF2FF'},{l:'Published',v:pub,i:'✅',c:'#009980',bg:'#E6FFF9'},{l:'Drafts',v:drafts,i:'📋',c:'#E07B00',bg:'#FFF4E6'},{l:'Total Views',v:views.toLocaleString(),i:'👁️',c:'#7C3AED',bg:'#F3E8FF'}].map(s => (
              <div key={s.l} style={{ background:'#fff', borderRadius:14, padding:'18px 20px', border:'1px solid #E2E8F0', boxShadow:'0 1px 6px rgba(0,0,0,.04)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
                  <div style={{ width:34, height:34, borderRadius:9, background:s.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>{s.i}</div>
                  <span style={{ fontSize:12, color:'#64748B', fontWeight:500 }}>{s.l}</span>
                </div>
                <div style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:26, color:s.c }}>{s.v}</div>
              </div>
            ))}
          </div>

          {/* Table card */}
          <div style={{ background:'#fff', borderRadius:14, border:'1px solid #E2E8F0', boxShadow:'0 1px 6px rgba(0,0,0,.04)' }}>
            {/* Filters */}
            <div style={{ padding:'14px 18px', borderBottom:'1px solid #F1F5F9', display:'flex', gap:10, alignItems:'center', flexWrap:'wrap' }}>
              <div style={{ position:'relative', flex:1, minWidth:180 }}>
                <span style={{ position:'absolute', left:11, top:'50%', transform:'translateY(-50%)', color:'#94A3B8', fontSize:14 }}>🔍</span>
                <input type="text" placeholder="Search posts…" value={search} onChange={e => setSearch(e.target.value)}
                  style={{ width:'100%', padding:'9px 13px 9px 34px', border:'1.5px solid #E2E8F0', borderRadius:9, fontSize:14, fontFamily:'DM Sans,sans-serif', outline:'none', boxSizing:'border-box' }}
                  onFocus={e => e.target.style.borderColor='#1E6BFF'} onBlur={e => e.target.style.borderColor='#E2E8F0'} />
              </div>
              {[['Status','all','statusFilter',setStatusFilter,[['all','All Status'],['published','Published'],['draft','Draft']]],
                ['Category','all','catFilter',setCatFilter,[['all','All Categories'],['CBSE','CBSE'],['ICSE','ICSE'],['IB','IB'],['Guide','Guide'],['News','News']]]].map(([lbl,def,key,setter,opts]) => (
                <select key={key} value={key==='statusFilter'?statusFilter:catFilter} onChange={e => setter(e.target.value)}
                  style={{ padding:'9px 13px', border:'1.5px solid #E2E8F0', borderRadius:9, fontSize:14, fontFamily:'DM Sans,sans-serif', cursor:'pointer', outline:'none', background:'#fff' }}>
                  {opts.map(([v,l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              ))}
              <button onClick={fetchPosts} style={{ padding:'9px 14px', background:'#F8FAFF', border:'1.5px solid #E2E8F0', borderRadius:9, fontSize:13, fontWeight:600, cursor:'pointer', color:'#64748B', fontFamily:'Sora,sans-serif' }}>🔄</button>
            </div>

            {loading ? (
              <div style={{ padding:48, textAlign:'center', color:'#94A3B8' }}>
                <div style={{ fontSize:28, marginBottom:10 }}>⏳</div>Loading posts…
              </div>
            ) : posts.length === 0 ? (
              <div style={{ padding:52, textAlign:'center' }}>
                <div style={{ fontSize:44, marginBottom:14 }}>📭</div>
                <div style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:17, color:'#0A1628', marginBottom:8 }}>No posts found</div>
                <p style={{ color:'#64748B', marginBottom:18 }}>{search||statusFilter!=='all'||catFilter!=='all'?'Try adjusting your filters.':'Create your first blog post to get started.'}</p>
                <Link href="/admin/blog/new" style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'10px 20px', background:'linear-gradient(135deg,#1E6BFF,#0047CC)', color:'#fff', borderRadius:10, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:14, textDecoration:'none' }}>✏️ Write First Post</Link>
              </div>
            ) : (
              <div style={{ overflowX:'auto' }}>
                <table style={{ width:'100%', borderCollapse:'collapse', fontSize:14 }}>
                  <thead>
                    <tr style={{ background:'#F8FAFF' }}>
                      {['Title','Category','Status','Author','Views','Updated','Actions'].map(c => (
                        <th key={c} style={{ padding:'11px 15px', textAlign:'left', fontSize:11, fontWeight:700, color:'#64748B', fontFamily:'Sora,sans-serif', textTransform:'uppercase', letterSpacing:'0.5px', borderBottom:'1px solid #E2E8F0', whiteSpace:'nowrap' }}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {posts.map((post, i) => (
                      <tr key={post.id} style={{ background: i%2===0?'#fff':'#FAFBFC', borderBottom:'1px solid #F1F5F9' }}>
                        <td style={{ padding:'13px 15px', maxWidth:320 }}>
                          <div style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
                            {post.featured && <span title="Featured" style={{ fontSize:13, flexShrink:0, marginTop:1 }}>⭐</span>}
                            <div>
                              <div style={{ fontWeight:600, color:'#0A1628', lineHeight:1.4, marginBottom:2 }}>{post.title}</div>
                              <div style={{ fontSize:11, color:'#94A3B8' }}>/{post.slug}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding:'13px 15px', whiteSpace:'nowrap' }}>
                          <span style={{ padding:'4px 10px', borderRadius:50, fontSize:11, fontWeight:600, fontFamily:'Sora,sans-serif', background:CAT_COLORS[post.category]?.bg||'#F1F5F9', color:CAT_COLORS[post.category]?.text||'#475569' }}>{post.category}</span>
                        </td>
                        <td style={{ padding:'13px 15px', whiteSpace:'nowrap' }}>
                          <button onClick={() => toggleStatus(post)} style={{ padding:'5px 11px', borderRadius:50, fontSize:11, fontWeight:700, fontFamily:'Sora,sans-serif', border:'none', cursor:'pointer', background: post.status==='published'?'#D1FAE5':'#FEF3C7', color: post.status==='published'?'#065F46':'#92400E' }}>
                            {post.status==='published'?'✅ Live':'📋 Draft'}
                          </button>
                        </td>
                        <td style={{ padding:'13px 15px', color:'#475569', whiteSpace:'nowrap', fontSize:13 }}>{post.author}</td>
                        <td style={{ padding:'13px 15px', color:'#475569', whiteSpace:'nowrap', fontWeight:600 }}>👁 {(post.views||0).toLocaleString()}</td>
                        <td style={{ padding:'13px 15px', color:'#94A3B8', whiteSpace:'nowrap', fontSize:12 }}>{new Date(post.updatedAt).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</td>
                        <td style={{ padding:'13px 15px', whiteSpace:'nowrap' }}>
                          <div style={{ display:'flex', gap:6 }}>
                            <Link href={`/admin/blog/edit/${post.id}`} style={{ padding:'6px 11px', background:'#EBF2FF', color:'#1E6BFF', borderRadius:7, fontSize:12, fontWeight:600, textDecoration:'none' }}>✏️ Edit</Link>
                            {post.status==='published' && <Link href={`/blog/${post.slug}`} target="_blank" style={{ padding:'6px 9px', background:'#F3E8FF', color:'#7C3AED', borderRadius:7, fontSize:12, textDecoration:'none' }}>👁</Link>}
                            <button onClick={() => setDeleteId(post.id)} style={{ padding:'6px 9px', background:'#FEF2F2', color:'#DC2626', borderRadius:7, fontSize:12, border:'none', cursor:'pointer' }}>🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Delete confirm modal */}
      {deleteId && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:9999, padding:24 }}>
          <div style={{ background:'#fff', borderRadius:20, padding:'34px', maxWidth:400, width:'100%', textAlign:'center', boxShadow:'0 24px 60px rgba(0,0,0,.2)' }}>
            <div style={{ fontSize:44, marginBottom:14 }}>🗑️</div>
            <h2 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:19, color:'#0A1628', marginBottom:10 }}>Delete Post?</h2>
            <p style={{ color:'#64748B', fontSize:14, marginBottom:26, lineHeight:1.6 }}>This action cannot be undone. The post will be permanently deleted.</p>
            <div style={{ display:'flex', gap:12 }}>
              <button onClick={() => setDeleteId(null)} style={{ flex:1, padding:13, background:'#F1F5F9', border:'none', borderRadius:11, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:14, cursor:'pointer', color:'#64748B' }}>Cancel</button>
              <button onClick={confirmDelete} disabled={deleting} style={{ flex:1, padding:13, background: deleting?'#94A3B8':'linear-gradient(135deg,#EF4444,#DC2626)', border:'none', borderRadius:11, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:14, cursor: deleting?'not-allowed':'pointer', color:'#fff' }}>
                {deleting?'Deleting…':'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toastMsg && (
        <div style={{ position:'fixed', bottom:32, right:32, background:'#0A1628', color:'#fff', padding:'12px 20px', borderRadius:12, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:14, boxShadow:'0 8px 30px rgba(0,0,0,.3)', zIndex:9999 }}>{toastMsg}</div>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense fallback={<div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', fontSize:18, color:'#64748B', fontFamily:'Sora,sans-serif' }}>Loading dashboard...</div>}>
      <AdminDashboardInner />
    </Suspense>
  );
}
