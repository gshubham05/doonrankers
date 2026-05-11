'use client';
import { useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';

const TOOLBAR = [
  { action:'h1', icon:'H1', title:'Heading 1' },
  { action:'h2', icon:'H2', title:'Heading 2' },
  { action:'h3', icon:'H3', title:'Heading 3' },
  { action:'div' },
  { action:'bold', icon:'B', title:'Bold' },
  { action:'italic', icon:'I', title:'Italic' },
  { action:'div' },
  { action:'ul', icon:'• List', title:'Bullet List' },
  { action:'ol', icon:'1. List', title:'Numbered List' },
  { action:'quote', icon:'❝', title:'Blockquote' },
  { action:'div' },
  { action:'code', icon:'</ >', title:'Code Block' },
  { action:'hr', icon:'—', title:'Horizontal Rule' },
  { action:'table', icon:'⊞ Table', title:'Insert Table' },
  { action:'link', icon:'🔗 Link', title:'Insert Link' },
];

const AUTHORS = ['Admin','Dr. Rajesh Kumar','Mrs. Priya Nanda','Mr. Amit Singh','Ms. Kavita Rawat','Mr. Deepak Joshi'];
const CATEGORIES = ['CBSE','ICSE','IB','Guide','News'];

export default function PostEditor({ initialPost = {}, postId, mode }) {
  const router = useRouter();
  const taRef = useRef(null);

  const [form, setForm] = useState({
    title: '', slug: '', excerpt: '', content: '',
    category: 'CBSE', status: 'draft', featured: false,
    author: 'Admin', seoTitle: '', seoDescription: '',
    ...initialPost,
  });
  const [tagsInput, setTagsInput] = useState(initialPost?.tags?.join(', ') || '');
  const [tab, setTab] = useState('write');
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  function slug(title) {
    return title.toLowerCase().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-').trim();
  }

  function insert(pre, suf = '', placeholder = 'text') {
    const ta = taRef.current;
    if (!ta) return;
    const s = ta.selectionStart, e = ta.selectionEnd;
    const sel = ta.value.substring(s,e) || placeholder;
    const next = ta.value.substring(0,s) + pre + sel + suf + ta.value.substring(e);
    setForm(f => ({ ...f, content: next }));
    setTimeout(() => { ta.focus(); ta.setSelectionRange(s+pre.length, s+pre.length+sel.length); }, 10);
  }

  function linePrefix(pre) {
    const ta = taRef.current;
    if (!ta) return;
    const s = ta.selectionStart;
    const ls = ta.value.lastIndexOf('\n', s-1) + 1;
    const next = ta.value.substring(0,ls) + pre + ta.value.substring(ls);
    setForm(f => ({ ...f, content: next }));
    setTimeout(() => ta.focus(), 10);
  }

  function toolbar(action) {
    const ta = taRef.current;
    switch(action) {
      case 'h1': linePrefix('# '); break;
      case 'h2': linePrefix('## '); break;
      case 'h3': linePrefix('### '); break;
      case 'bold': insert('**','**','bold text'); break;
      case 'italic': insert('*','*','italic text'); break;
      case 'ul': linePrefix('- '); break;
      case 'ol': linePrefix('1. '); break;
      case 'quote': linePrefix('> '); break;
      case 'code': insert('\n```\n','\n```\n','your code here'); break;
      case 'hr': {
        const p = ta.selectionStart;
        setForm(f => ({ ...f, content: f.content.substring(0,p) + '\n\n---\n\n' + f.content.substring(p) }));
        break;
      }
      case 'table': {
        const tbl = '\n\n| Column 1 | Column 2 | Column 3 |\n|----------|----------|----------|\n| Row 1    | Data     | Data     |\n| Row 2    | Data     | Data     |\n\n';
        const p = ta.selectionStart;
        setForm(f => ({ ...f, content: f.content.substring(0,p) + tbl + f.content.substring(p) }));
        break;
      }
      case 'link': {
        const url = prompt('Enter URL:');
        if (url) insert('[',']('+url+')','link text');
        break;
      }
    }
  }

  function renderPreview(md) {
    return md
      .replace(/^### (.+)$/gm,'<h3 style="font-family:Sora;font-weight:700;font-size:18px;margin:20px 0 8px;color:#0A1628">$1</h3>')
      .replace(/^## (.+)$/gm,'<h2 style="font-family:Sora;font-weight:700;font-size:22px;margin:24px 0 10px;color:#0A1628">$1</h2>')
      .replace(/^# (.+)$/gm,'<h1 style="font-family:Sora;font-weight:800;font-size:28px;margin:28px 0 12px;color:#0A1628">$1</h1>')
      .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
      .replace(/\*(.+?)\*/g,'<em>$1</em>')
      .replace(/^> (.+)$/gm,'<blockquote style="border-left:3px solid #1E6BFF;padding:8px 16px;background:#EBF2FF;border-radius:4px;margin:14px 0;color:#1E6BFF">$1</blockquote>')
      .replace(/^- (.+)$/gm,'<li style="margin-bottom:5px">$1</li>')
      .replace(/^---$/gm,'<hr style="border:none;border-top:2px solid #E2E8F0;margin:22px 0"/>')
      .replace(/```[\s\S]*?```/g, m => `<pre style="background:#0A1628;color:#00C9A7;padding:14px;border-radius:10px;overflow-x:auto;font-family:monospace;font-size:13px"><code>${m.replace(/```\n?/g,'')}</code></pre>`)
      .replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2" target="_blank" style="color:#1E6BFF">$1</a>')
      .replace(/\|(.+)\|/g, row => {
        const cells = row.split('|').filter(Boolean);
        return '<tr>' + cells.map(c => `<td style="padding:9px 13px;border:1px solid #E2E8F0">${c.trim()}</td>`).join('') + '</tr>';
      })
      .replace(/(<li.*<\/li>)/g,'<ul style="padding-left:20px">$1</ul>')
      .replace(/(<tr>.*<\/tr>)/g,'<table style="width:100%;border-collapse:collapse;margin:14px 0">$1</table>')
      .replace(/\n\n/g,'</p><p style="margin-bottom:14px">')
      .replace(/\n/g,'<br/>');
  }

  function validate() {
    const e = {};
    if (!form.title?.trim()) e.title = 'Title is required';
    if (!form.content?.trim()) e.content = 'Content is required';
    if (!form.category) e.category = 'Category is required';
    return e;
  }

  async function save(status) {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSaving(true); setSaveStatus('saving');

    const payload = {
      ...form, status,
      tags: tagsInput.split(',').map(t => t.trim()).filter(Boolean),
      seoTitle: form.seoTitle || form.title,
      seoDescription: form.seoDescription || form.excerpt,
    };

    const url = mode === 'new' ? '/api/admin/posts' : `/api/admin/posts/${postId}`;
    const method = mode === 'new' ? 'POST' : 'PATCH';

    const res = await fetch(url, { method, headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    if (res.ok) {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2500);
      if (mode === 'new') {
        const data = await res.json();
        router.push(`/admin/blog/edit/${data.post.id}`);
      }
    } else {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
    setSaving(false);
  }

  const words = (form.content || '').split(/\s+/).filter(Boolean).length;
  const readMins = Math.max(1, Math.round(words / 200));

  const inp = { width:'100%', padding:'11px 14px', border:'1.5px solid #E2E8F0', borderRadius:9, fontFamily:'DM Sans,sans-serif', fontSize:14, outline:'none', boxSizing:'border-box', transition:'border .2s' };
  const focusIn = e => { e.target.style.borderColor='#1E6BFF'; e.target.style.boxShadow='0 0 0 3px rgba(30,107,255,.1)'; };
  const focusOut = e => { e.target.style.borderColor='#E2E8F0'; e.target.style.boxShadow=''; };

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'#F1F5F9' }}>
      <AdminSidebar />
      <main style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>
        {/* Top bar */}
        <div style={{ background:'#fff', borderBottom:'1px solid #E2E8F0', padding:'13px 22px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:14, flexWrap:'wrap' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <button onClick={() => router.push('/admin/dashboard')} style={{ background:'none', border:'none', cursor:'pointer', color:'#64748B', fontSize:20, padding:'0 6px' }}>←</button>
            <div>
              <h1 style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:17, color:'#0A1628' }}>{mode==='new'?'Create New Post':'Edit Post'}</h1>
              <div style={{ fontSize:11, color:'#94A3B8' }}>{words} words · ~{readMins} min read</div>
            </div>
          </div>
          <div style={{ display:'flex', gap:9, alignItems:'center' }}>
            {saveStatus==='saved'  && <span style={{ fontSize:13, color:'#009980', fontWeight:600 }}>✅ Saved!</span>}
            {saveStatus==='error'  && <span style={{ fontSize:13, color:'#DC2626', fontWeight:600 }}>❌ Failed</span>}
            {saveStatus==='saving' && <span style={{ fontSize:13, color:'#64748B' }}>⏳ Saving…</span>}
            <button onClick={() => save('draft')} disabled={saving} style={{ padding:'9px 17px', background:'#F1F5F9', border:'1.5px solid #E2E8F0', borderRadius:9, fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:13, cursor: saving?'not-allowed':'pointer', color:'#475569' }}>💾 Save Draft</button>
            <button onClick={() => save('published')} disabled={saving} style={{ padding:'10px 18px', background: saving?'#94A3B8':'linear-gradient(135deg,#1E6BFF,#0047CC)', border:'none', borderRadius:9, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:14, cursor: saving?'not-allowed':'pointer', color:'#fff', boxShadow: saving?'none':'0 4px 14px rgba(30,107,255,.3)' }}>🚀 Publish</button>
          </div>
        </div>

        <div style={{ flex:1, display:'flex', overflow:'hidden' }}>
          {/* Editor main */}
          <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0 }}>
            {/* Title + excerpt */}
            <div style={{ padding:'18px 26px 0', background:'#fff', borderBottom:'1px solid #F1F5F9' }}>
              <input type="text" placeholder="Post Title — make it compelling and SEO-rich…" value={form.title}
                onChange={e => { const t=e.target.value; setForm(f => ({...f, title:t, slug:f.slug||slug(t), seoTitle:f.seoTitle||t})); setErrors({...errors,title:''}); }}
                style={{ width:'100%', border:'none', outline:'none', fontSize:24, fontFamily:'Sora,sans-serif', fontWeight:700, color:'#0A1628', padding:'0 0 10px', background:'transparent', borderBottom: errors.title?'2px solid #EF4444':'2px solid transparent', boxSizing:'border-box' }} />
              {errors.title && <div style={{ color:'#EF4444', fontSize:11, marginBottom:6 }}>{errors.title}</div>}
              <textarea placeholder="Short excerpt (shown in blog listing and used for SEO meta description — ~160 chars)…" value={form.excerpt} rows={2}
                onChange={e => setForm(f => ({...f, excerpt:e.target.value}))}
                style={{ width:'100%', border:'none', outline:'none', fontSize:14, fontFamily:'DM Sans,sans-serif', color:'#64748B', padding:'0 0 14px', background:'transparent', resize:'none', lineHeight:1.6, boxSizing:'border-box' }} />
              {/* Tabs */}
              <div style={{ display:'flex', gap:0, borderBottom:'1px solid #E2E8F0' }}>
                {[['write','✏️ Write'],['preview','👁 Preview'],['seo','🔍 SEO']].map(([k,l]) => (
                  <button key={k} onClick={() => setTab(k)} style={{ padding:'9px 18px', border:'none', background:'none', cursor:'pointer', fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:12, color: tab===k?'#1E6BFF':'#94A3B8', borderBottom: tab===k?'2px solid #1E6BFF':'2px solid transparent', marginBottom:-1, transition:'all .15s' }}>{l}</button>
                ))}
              </div>
            </div>

            {/* Write tab */}
            {tab==='write' && (
              <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
                {/* Toolbar */}
                <div style={{ padding:'8px 14px', background:'#F8FAFF', borderBottom:'1px solid #E2E8F0', display:'flex', gap:3, flexWrap:'wrap', alignItems:'center' }}>
                  {TOOLBAR.map((btn, i) =>
                    btn.action==='div' ? (
                      <div key={i} style={{ width:1, height:20, background:'#E2E8F0', margin:'0 3px' }} />
                    ) : (
                      <button key={btn.action} title={btn.title} onClick={() => toolbar(btn.action)}
                        style={{ padding:'5px 9px', background:'#fff', border:'1px solid #E2E8F0', borderRadius:6, fontFamily: btn.action==='bold'?'Georgia,serif':btn.action==='italic'?'Georgia,serif':'Sora,sans-serif', fontWeight: btn.action==='bold'||btn.action.startsWith('h')?700:500, fontStyle: btn.action==='italic'?'italic':'normal', fontSize:11, color:'#334155', cursor:'pointer', transition:'all .15s', whiteSpace:'nowrap' }}
                        onMouseEnter={e => { e.target.style.background='#EBF2FF'; e.target.style.color='#1E6BFF'; e.target.style.borderColor='#1E6BFF'; }}
                        onMouseLeave={e => { e.target.style.background='#fff'; e.target.style.color='#334155'; e.target.style.borderColor='#E2E8F0'; }}>
                        {btn.icon}
                      </button>
                    )
                  )}
                </div>
                {/* Textarea */}
                <div style={{ flex:1, position:'relative', overflow:'hidden' }}>
                  <textarea ref={taRef} value={form.content}
                    placeholder={'Start writing in Markdown…\n\n# Use headings\n**Bold** and *italic* text\n- Bullet lists\n\nUse the toolbar above for quick formatting.'}
                    onChange={e => { setForm(f => ({...f, content:e.target.value})); setErrors({...errors,content:''}); }}
                    style={{ width:'100%', height:'100%', border:'none', outline:'none', resize:'none', padding:'22px 26px', fontFamily:"'Courier New', monospace", fontSize:14, lineHeight:1.8, color:'#1E293B', background:'#fff', overflowY:'auto', boxSizing:'border-box' }} />
                  {errors.content && <div style={{ position:'absolute', bottom:14, left:26, color:'#EF4444', fontSize:12, fontWeight:600, background:'#FEF2F2', padding:'3px 10px', borderRadius:6 }}>⚠️ {errors.content}</div>}
                </div>
              </div>
            )}

            {/* Preview tab */}
            {tab==='preview' && (
              <div style={{ flex:1, overflowY:'auto', padding:'30px 44px', background:'#fff' }}>
                <div style={{ maxWidth:680, margin:'0 auto' }}>
                  {form.category && <span style={{ display:'inline-block', padding:'4px 11px', background:'#EBF2FF', color:'#1E6BFF', borderRadius:50, fontSize:11, fontWeight:700, fontFamily:'Sora', marginBottom:18 }}>{form.category}</span>}
                  <h1 style={{ fontFamily:'Sora', fontWeight:800, fontSize:34, color:'#0A1628', lineHeight:1.2, marginBottom:14 }}>{form.title || 'Untitled Post'}</h1>
                  {form.excerpt && <p style={{ fontSize:17, color:'#475569', lineHeight:1.7, marginBottom:22, fontStyle:'italic', borderLeft:'3px solid #1E6BFF', paddingLeft:14 }}>{form.excerpt}</p>}
                  <div style={{ display:'flex', gap:14, fontSize:12, color:'#94A3B8', marginBottom:28, paddingBottom:22, borderBottom:'1px solid #E2E8F0' }}>
                    <span>By {form.author}</span><span>•</span><span>{readMins} min read</span><span>•</span><span>{words} words</span>
                  </div>
                  <div style={{ fontSize:15, lineHeight:1.8, color:'#334155' }} dangerouslySetInnerHTML={{ __html: '<p style="margin-bottom:14px">' + renderPreview(form.content || '') + '</p>' }} />
                </div>
              </div>
            )}

            {/* SEO tab */}
            {tab==='seo' && (
              <div style={{ flex:1, overflowY:'auto', padding:'26px', background:'#fff' }}>
                <div style={{ maxWidth:640 }}>
                  <h2 style={{ fontFamily:'Sora', fontWeight:700, fontSize:17, color:'#0A1628', marginBottom:22 }}>🔍 SEO Settings</h2>
                  {/* SERP preview */}
                  <div style={{ marginBottom:26, padding:18, background:'#F8FAFF', borderRadius:13, border:'1px solid #E2E8F0' }}>
                    <div style={{ fontSize:11, fontWeight:700, color:'#64748B', marginBottom:10, textTransform:'uppercase', letterSpacing:'0.5px' }}>Google Search Preview</div>
                    <div style={{ fontSize:19, color:'#1a0dab', marginBottom:3, fontFamily:'Arial,sans-serif', lineHeight:1.3 }}>{form.seoTitle||form.title||'Your Post Title'}</div>
                    <div style={{ fontSize:13, color:'#006621', marginBottom:3 }}>doonacademy.in › blog › {form.slug||'post-slug'}</div>
                    <div style={{ fontSize:13, color:'#545454', lineHeight:1.5 }}>{(form.seoDescription||form.excerpt||'Your meta description will appear here…').slice(0,160)}{(form.seoDescription||form.excerpt||'').length>160?'…':''}</div>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
                    <div>
                      <label style={{ fontSize:12, fontWeight:600, color:'#334155', fontFamily:'Sora', display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                        <span>SEO Title</span>
                        <span style={{ color:(form.seoTitle||'').length>60?'#EF4444':'#94A3B8' }}>{(form.seoTitle||'').length}/60</span>
                      </label>
                      <input value={form.seoTitle||''} placeholder={form.title||'SEO-optimised title…'} onChange={e => setForm(f=>({...f,seoTitle:e.target.value}))} style={inp} onFocus={focusIn} onBlur={focusOut} />
                    </div>
                    <div>
                      <label style={{ fontSize:12, fontWeight:600, color:'#334155', fontFamily:'Sora', display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                        <span>Meta Description</span>
                        <span style={{ color:(form.seoDescription||'').length>160?'#EF4444':'#94A3B8' }}>{(form.seoDescription||'').length}/160</span>
                      </label>
                      <textarea value={form.seoDescription||''} placeholder="Meta description (max 160 chars)…" rows={3} onChange={e => setForm(f=>({...f,seoDescription:e.target.value}))} style={{...inp,resize:'vertical'}} onFocus={focusIn} onBlur={focusOut} />
                    </div>
                    <div>
                      <label style={{ fontSize:12, fontWeight:600, color:'#334155', fontFamily:'Sora', display:'block', marginBottom:5 }}>URL Slug</label>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <span style={{ fontSize:12, color:'#94A3B8', whiteSpace:'nowrap' }}>doonacademy.in/blog/</span>
                        <input value={form.slug||''} onChange={e => setForm(f=>({...f,slug:e.target.value}))} style={{...inp,flex:1}} onFocus={focusIn} onBlur={focusOut} />
                      </div>
                    </div>
                    {/* Checklist */}
                    <div style={{ padding:18, background:'#F8FAFF', borderRadius:13, border:'1px solid #E2E8F0' }}>
                      <div style={{ fontSize:12, fontWeight:700, color:'#0A1628', fontFamily:'Sora', marginBottom:10 }}>SEO Checklist</div>
                      {[
                        ['Title is 40–60 chars', (form.seoTitle||form.title||'').length>=40 && (form.seoTitle||form.title||'').length<=60],
                        ['Meta description is 120–160 chars', (form.seoDescription||form.excerpt||'').length>=120],
                        ['Content is 500+ words (recommended)', words>=500],
                        ['Excerpt / description is filled', !!(form.excerpt?.trim())],
                        ['Tags are added', tagsInput.trim().length>0],
                      ].map(([l,ok]) => (
                        <div key={l} style={{ display:'flex', alignItems:'center', gap:9, padding:'6px 0', borderBottom:'1px solid #E2E8F0' }}>
                          <span style={{ fontSize:14 }}>{ok?'✅':'⭕'}</span>
                          <span style={{ fontSize:12, color: ok?'#065F46':'#64748B' }}>{l}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right settings panel */}
          <div style={{ width:265, background:'#fff', borderLeft:'1px solid #E2E8F0', overflowY:'auto', flexShrink:0 }}>
            {/* Status */}
            <div style={{ padding:'17px', borderBottom:'1px solid #F1F5F9' }}>
              <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:8 }}>Status</div>
              <div style={{ display:'flex', gap:7 }}>
                {['draft','published'].map(s => (
                  <button key={s} onClick={() => setForm(f=>({...f,status:s}))}
                    style={{ flex:1, padding:'8px 10px', borderRadius:8, border:'none', cursor:'pointer', fontFamily:'Sora,sans-serif', fontWeight:600, fontSize:11, background: form.status===s?(s==='published'?'linear-gradient(135deg,#1E6BFF,#0047CC)':'#F1F5F9'):'#F8FAFF', color: form.status===s?(s==='published'?'#fff':'#475569'):'#94A3B8', transition:'all .15s' }}>
                    {s==='published'?'✅ Published':'📋 Draft'}
                  </button>
                ))}
              </div>
            </div>
            {/* Category */}
            <div style={{ padding:'17px', borderBottom:'1px solid #F1F5F9' }}>
              <label style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.5px', display:'block', marginBottom:8 }}>Category *</label>
              <select value={form.category} onChange={e => setForm(f=>({...f,category:e.target.value}))} style={{ ...inp, cursor:'pointer' }} onFocus={focusIn} onBlur={focusOut}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            {/* Author */}
            <div style={{ padding:'17px', borderBottom:'1px solid #F1F5F9' }}>
              <label style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.5px', display:'block', marginBottom:8 }}>Author</label>
              <select value={form.author} onChange={e => setForm(f=>({...f,author:e.target.value}))} style={{ ...inp, cursor:'pointer' }} onFocus={focusIn} onBlur={focusOut}>
                {AUTHORS.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
            {/* Tags */}
            <div style={{ padding:'17px', borderBottom:'1px solid #F1F5F9' }}>
              <label style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.5px', display:'block', marginBottom:5 }}>Tags</label>
              <input placeholder="CBSE, Class 10, Tips…" value={tagsInput} onChange={e => setTagsInput(e.target.value)} style={inp} onFocus={focusIn} onBlur={focusOut} />
              <div style={{ fontSize:10, color:'#94A3B8', marginTop:5 }}>Comma-separated</div>
              {tagsInput && (
                <div style={{ display:'flex', gap:5, flexWrap:'wrap', marginTop:9 }}>
                  {tagsInput.split(',').map(t=>t.trim()).filter(Boolean).map(t => (
                    <span key={t} style={{ padding:'2px 9px', background:'#EBF2FF', color:'#1E6BFF', borderRadius:50, fontSize:10, fontWeight:600, fontFamily:'Sora' }}>{t}</span>
                  ))}
                </div>
              )}
            </div>
            {/* Featured toggle */}
            <div style={{ padding:'17px', borderBottom:'1px solid #F1F5F9' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:600, color:'#334155' }}>⭐ Featured Post</div>
                  <div style={{ fontSize:11, color:'#94A3B8', marginTop:2 }}>Shows first on blog</div>
                </div>
                <div onClick={() => setForm(f=>({...f,featured:!f.featured}))}
                  style={{ width:42, height:23, borderRadius:12, background: form.featured?'#1E6BFF':'#E2E8F0', position:'relative', cursor:'pointer', transition:'background .2s' }}>
                  <div style={{ position:'absolute', top:2, left: form.featured?21:2, width:19, height:19, borderRadius:'50%', background:'#fff', boxShadow:'0 1px 3px rgba(0,0,0,.2)', transition:'left .2s' }} />
                </div>
              </div>
            </div>
            {/* Stats */}
            <div style={{ padding:'17px' }}>
              <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:10 }}>Content Stats</div>
              {[{l:'Words',v:words,target:800,c:'#1E6BFF'},{l:'Read Time',v:`~${readMins} min`,c:'#009980'}].map(s => (
                <div key={s.l} style={{ marginBottom:12 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                    <span style={{ fontSize:12, color:'#64748B' }}>{s.l}</span>
                    <span style={{ fontSize:12, fontWeight:700, color:'#0A1628' }}>{s.v}</span>
                  </div>
                  {s.target && (
                    <div style={{ height:3, background:'#F1F5F9', borderRadius:2 }}>
                      <div style={{ height:'100%', width:`${Math.min(100,(words/s.target)*100)}%`, background: words>=s.target?'#00C9A7':s.c, borderRadius:2, transition:'width .3s' }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
