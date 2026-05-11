export const metadata = {
  title: { default: 'Admin | DoonAcademy', template: '%s | Admin' },
  robots: { index: false, follow: false },
};
export default function AdminLayout({ children }) {
  return <div style={{ fontFamily:"'DM Sans', sans-serif", background:'#F1F5F9', minHeight:'100vh' }}>{children}</div>;
}
