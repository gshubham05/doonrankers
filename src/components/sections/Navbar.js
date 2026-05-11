'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { WA, CLASSES } from '@/lib/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const boards = [
    { key: 'cbse', label: 'CBSE', color: '#1E6BFF' },
    { key: 'icse', label: 'ICSE', color: '#E07B00' },
    { key: 'ib',   label: 'IB',   color: '#009980' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.90)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid #E2E8F0' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 24px rgba(30,107,255,0.08)' : 'none',
        transition: 'all 0.3s',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <img src="/logo.png" alt="DoonRankers" style={{ height: 56, width: 'auto', objectFit: 'contain' }} />
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desk-nav">
            {[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Results', href: '/#results' }, { label: 'Contact', href: '/contact' }].map(l => (
              <Link key={l.href} href={l.href} style={{ padding: '8px 12px', borderRadius: 8, fontFamily: 'DM Sans,sans-serif', fontWeight: 500, fontSize: 15, color: '#0A1628', textDecoration: 'none' }}
                onMouseEnter={e => { e.target.style.background = '#EBF2FF'; e.target.style.color = '#1E6BFF'; }}
                onMouseLeave={e => { e.target.style.background = ''; e.target.style.color = '#0A1628'; }}>
                {l.label}
              </Link>
            ))}
            {/* Courses dropdown */}
            <div style={{ position: 'relative' }} onMouseEnter={() => setCoursesOpen(true)} onMouseLeave={() => setCoursesOpen(false)}>
              <button style={{ padding: '8px 12px', borderRadius: 8, fontFamily: 'DM Sans,sans-serif', fontWeight: 500, fontSize: 15, color: '#0A1628', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                Courses <span style={{ fontSize: 10, transition: 'transform .2s', transform: coursesOpen ? 'rotate(180deg)' : '' }}>▼</span>
              </button>
              {coursesOpen && (
                <div style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', background: '#fff', border: '1px solid #E2E8F0', borderRadius: 16, padding: '20px 24px', boxShadow: '0 20px 60px rgba(10,22,40,.15)', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28, minWidth: 500, zIndex: 100, marginTop: 4 }}>
                  {boards.map(b => (
                    <div key={b.key}>
                      <div style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 12, color: b.color, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{b.label}</div>
                      {CLASSES.map(c => (
                        <Link key={c} href={`/${b.key}/class-${c}`} style={{ display: 'block', padding: '5px 8px', fontSize: 13, color: '#475569', textDecoration: 'none', borderRadius: 6 }}
                          onMouseEnter={e => { e.target.style.background = '#F8FAFF'; e.target.style.color = b.color; }}
                          onMouseLeave={e => { e.target.style.background = ''; e.target.style.color = '#475569'; }}>
                          Class {c}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: 10 }} className="desk-nav">
            <a href={WA('Hi! I want to know more about DoonAcademy coaching.')} target="_blank" rel="noreferrer" className="btn-green" style={{ padding: '10px 18px', fontSize: 13 }}>
              <WAIcon /> WhatsApp
            </a>
            <Link href="/free-demo" className="btn-blue" style={{ padding: '10px 18px', fontSize: 13 }}>🎓 Free Demo</Link>
          </div>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'none', flexDirection: 'column', gap: 5 }} className="mob-menu">
            <span style={{ display: 'block', width: 22, height: 2, background: '#0A1628', transition: 'all .3s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : '' }} />
            <span style={{ display: 'block', width: 22, height: 2, background: '#0A1628', transition: 'all .3s', opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: 'block', width: 22, height: 2, background: '#0A1628', transition: 'all .3s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background: '#fff', borderTop: '1px solid #E2E8F0', padding: '16px 24px 24px' }}>
            {[{l:'Home',h:'/'},{l:'About',h:'/about'},{l:'Results',h:'/#results'},{l:'Contact',h:'/contact'},{l:'Free Demo 🎓',h:'/free-demo'}].map(item => (
              <Link key={item.h} href={item.h} onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '12px 0', color: '#0A1628', fontWeight: 500, textDecoration: 'none', borderBottom: '1px solid #F1F5F9' }}>{item.l}</Link>
            ))}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 12, color: '#1E6BFF', marginBottom: 8, textTransform: 'uppercase' }}>CBSE Classes</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                {CLASSES.map(c => <Link key={c} href={`/cbse/class-${c}`} onClick={() => setMenuOpen(false)} style={{ padding: '6px 12px', background: '#EBF2FF', color: '#1E6BFF', borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Cl.{c}</Link>)}
              </div>
              <div style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 12, color: '#E07B00', marginBottom: 8, textTransform: 'uppercase' }}>ICSE Classes</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
                {CLASSES.map(c => <Link key={c} href={`/icse/class-${c}`} onClick={() => setMenuOpen(false)} style={{ padding: '6px 12px', background: '#FFF4E6', color: '#E07B00', borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Cl.{c}</Link>)}
              </div>
              <div style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: 12, color: '#009980', marginBottom: 8, textTransform: 'uppercase' }}>IB Classes</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {CLASSES.map(c => <Link key={c} href={`/ib/class-${c}`} onClick={() => setMenuOpen(false)} style={{ padding: '6px 12px', background: '#E6FFF9', color: '#009980', borderRadius: 8, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Cl.{c}</Link>)}
              </div>
            </div>
          </div>
        )}
      </nav>

      <style>{`
        @media(max-width:900px){ .desk-nav{display:none!important} .mob-menu{display:flex!important} }
        @media(min-width:901px){ .mob-menu{display:none!important} }
      `}</style>
    </>
  );
}

function WAIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.558 4.135 1.535 5.875L0 24l6.302-1.513A11.962 11.962 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.804a9.797 9.797 0 01-5.014-1.374l-.358-.214-3.742.897.929-3.642-.236-.374A9.803 9.803 0 012.196 12c0-5.407 4.397-9.804 9.804-9.804 5.406 0 9.804 4.397 9.804 9.804 0 5.406-4.398 9.804-9.804 9.804z"/></svg>;
}
