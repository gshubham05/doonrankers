'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LeadForm({ board = '', title = 'Book My FREE Demo Class' }) {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', class: '', board: board, subject: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.class) e.class = 'Select class';
    if (!form.board) e.board = 'Select board';
    if (!form.phone || form.phone.length < 10) e.phone = 'Valid phone required';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);

    // Fire conversion tracking
    if (typeof window !== 'undefined') {
      window.gtag?.('event', 'generate_lead', { value: 1, currency: 'INR', board: form.board });
      window.fbq?.('track', 'Lead', { content_name: 'Demo Booking', content_category: form.board });
      window.dataLayer?.push({ event: 'demo_booked', board: form.board, class: form.class });
    }

    const msg = `Hi DoonAcademy! 🎓\n\nI'd like to book a FREE Demo Class.\n\n👤 Name: ${form.name}\n📚 Class: ${form.class}\n🏫 Board: ${form.board}\n📖 Subject: ${form.subject || 'All Subjects'}\n📞 Phone: ${form.phone}\n\nPlease confirm my demo slot. Thank you!`;
    const waUrl = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;

    setTimeout(() => {
      window.open(waUrl, '_blank');
      router.push(`/thank-you/${(form.board || 'general').toLowerCase()}`);
    }, 300);
  }

  const inp = (field) => ({
    width: '100%', padding: '13px 16px',
    border: `1.5px solid ${errors[field] ? '#EF4444' : '#E2E8F0'}`,
    borderRadius: 10, fontFamily: 'DM Sans,sans-serif', fontSize: 15,
    color: '#0A1628', background: '#fff', outline: 'none',
    transition: 'border .2s, box-shadow .2s', boxSizing: 'border-box',
  });

  return (
    <div style={{ background: '#fff', borderRadius: 20, padding: 28, boxShadow: '0 20px 60px rgba(30,107,255,.14)', border: '1px solid rgba(30,107,255,.1)' }}>
      {title && (
        <div style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 20, color: '#0A1628', marginBottom: 4 }}>{title}</div>
          <div style={{ fontSize: 12, color: '#64748B' }}>100% Free · No Commitment</div>
        </div>
      )}

      {/* Trust bar */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 18, padding: '10px 14px', background: '#EBF2FF', borderRadius: 10, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, color: '#1E6BFF', fontWeight: 600 }}>✅ 2,400+ Students</span>
        <span style={{ fontSize: 12, color: '#94A3B8' }}>•</span>
        <span style={{ fontSize: 12, color: '#1E6BFF', fontWeight: 600 }}>⭐ 4.9 Google Rating</span>
        <span style={{ fontSize: 12, color: '#94A3B8' }}>•</span>
        <span style={{ fontSize: 12, color: '#1E6BFF', fontWeight: 600 }}>🎓 Free Demo</span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Name */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#334155', fontFamily: 'Sora,sans-serif', display: 'block', marginBottom: 6 }}>Student Name *</label>
            <input type="text" placeholder="Enter student's name" value={form.name}
              onChange={e => { setForm({ ...form, name: e.target.value }); setErrors({ ...errors, name: '' }); }}
              style={inp('name')}
              onFocus={e => { e.target.style.borderColor = '#1E6BFF'; e.target.style.boxShadow = '0 0 0 3px rgba(30,107,255,.12)'; }}
              onBlur={e => { e.target.style.borderColor = errors.name ? '#EF4444' : '#E2E8F0'; e.target.style.boxShadow = ''; }} />
            {errors.name && <div style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>{errors.name}</div>}
          </div>

          {/* Class + Board */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#334155', fontFamily: 'Sora,sans-serif', display: 'block', marginBottom: 6 }}>Class *</label>
              <select value={form.class} onChange={e => { setForm({ ...form, class: e.target.value }); setErrors({ ...errors, class: '' }); }} style={{ ...inp('class'), cursor: 'pointer' }}
                onFocus={e => { e.target.style.borderColor = '#1E6BFF'; }} onBlur={e => { e.target.style.borderColor = errors.class ? '#EF4444' : '#E2E8F0'; }}>
                <option value="">Select</option>
                {[6,7,8,9,10,11,12].map(c => <option key={c} value={`Class ${c}`}>Class {c}</option>)}
              </select>
              {errors.class && <div style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>{errors.class}</div>}
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#334155', fontFamily: 'Sora,sans-serif', display: 'block', marginBottom: 6 }}>Board *</label>
              <select value={form.board} onChange={e => { setForm({ ...form, board: e.target.value }); setErrors({ ...errors, board: '' }); }} style={{ ...inp('board'), cursor: 'pointer' }}
                onFocus={e => { e.target.style.borderColor = '#1E6BFF'; }} onBlur={e => { e.target.style.borderColor = errors.board ? '#EF4444' : '#E2E8F0'; }}>
                <option value="">Select</option>
                <option>CBSE</option><option>ICSE</option><option>IB</option><option>Other</option>
              </select>
              {errors.board && <div style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>{errors.board}</div>}
            </div>
          </div>

          {/* Subject */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#334155', fontFamily: 'Sora,sans-serif', display: 'block', marginBottom: 6 }}>Subject (optional)</label>
            <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} style={{ ...inp('subject'), cursor: 'pointer' }}>
              <option value="">All Subjects</option>
              {['Mathematics','Physics','Chemistry','Biology','English','Social Science','Accountancy','Economics'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          {/* Phone */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#334155', fontFamily: 'Sora,sans-serif', display: 'block', marginBottom: 6 }}>Phone Number *</label>
            <input type="tel" placeholder="+91 98765 43210" value={form.phone}
              onChange={e => { setForm({ ...form, phone: e.target.value }); setErrors({ ...errors, phone: '' }); }}
              style={inp('phone')}
              onFocus={e => { e.target.style.borderColor = '#1E6BFF'; e.target.style.boxShadow = '0 0 0 3px rgba(30,107,255,.12)'; }}
              onBlur={e => { e.target.style.borderColor = errors.phone ? '#EF4444' : '#E2E8F0'; e.target.style.boxShadow = ''; }} />
            {errors.phone && <div style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>{errors.phone}</div>}
          </div>

          <button type="submit" disabled={loading} style={{ width: '100%', padding: 15, background: loading ? '#94A3B8' : 'linear-gradient(135deg,#1E6BFF,#0047CC)', color: '#fff', border: 'none', borderRadius: 50, fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 16, cursor: loading ? 'not-allowed' : 'pointer', boxShadow: loading ? 'none' : '0 4px 20px rgba(30,107,255,.4)' }}>
            {loading ? 'Booking…' : '🎓 Book My FREE Demo Class'}
          </button>

          <div style={{ textAlign: 'center', fontSize: 12, color: '#94A3B8' }}>🔒 100% secure · No spam</div>
        </div>
      </form>

      <div style={{ marginTop: 16, textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: '#64748B', marginBottom: 10 }}>Or connect directly</div>
        <a href="https://wa.me/919876543210?text=Hi%21%20I%20want%20to%20book%20a%20free%20demo%20class." target="_blank" rel="noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px', background: '#25D366', color: '#fff', borderRadius: 50, fontSize: 14, fontWeight: 600, fontFamily: 'Sora,sans-serif', textDecoration: 'none' }}>
          💬 Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
