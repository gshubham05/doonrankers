import Link from 'next/link';
export default function StickyBar() {
  return (
    <div className="sticky-bar">
      <a href="https://wa.me/919876543210?text=Hi!%20I%20want%20to%20book%20a%20free%20demo%20class." target="_blank" rel="noreferrer"
        style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, padding:'13px', background:'linear-gradient(135deg,#25D366,#128C7E)', color:'#fff', borderRadius:12, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:14, textDecoration:'none' }}>
        💬 WhatsApp
      </a>
      <Link href="/free-demo"
        style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, padding:'13px', background:'linear-gradient(135deg,#1E6BFF,#0047CC)', color:'#fff', borderRadius:12, fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:14, textDecoration:'none' }}>
        🎓 Free Demo
      </Link>
    </div>
  );
}
