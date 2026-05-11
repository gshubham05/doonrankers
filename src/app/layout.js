import './globals.css';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import WhatsAppFloat from '@/components/ui/WhatsAppFloat';
import StickyBar from '@/components/ui/StickyBar';
import Script from 'next/script';
import { SITE } from '@/lib/constants';

export const metadata = {
  metadataBase: new URL('https://www.doonacademy.in'),
  title: {
    default: 'Best Coaching Institute in Dehradun | CBSE ICSE IB Classes 6–12 | DoonAcademy',
    template: '%s | DoonAcademy Dehradun',
  },
  description: "DoonAcademy – Dehradun's #1 coaching institute for CBSE, ICSE & IB students (Class 6–12). 92%+ students score above 90% in boards. Expert faculty, small batches, online & offline classes. Book FREE demo!",
  keywords: ['best coaching institute in Dehradun','CBSE coaching Dehradun','ICSE tuition Dehradun','IB coaching Dehradun','online tuition Uttarakhand','90% result coaching Dehradun'],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'DoonAcademy',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://www.doonacademy.in' },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'DoonAcademy',
  url: 'https://www.doonacademy.in',
  description: "Dehradun's best coaching institute for CBSE, ICSE and IB students from Class 6 to 12.",
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123, Rajpur Road',
    addressLocality: 'Dehradun',
    addressRegion: 'Uttarakhand',
    postalCode: '248001',
    addressCountry: 'IN',
  },
  telephone: SITE.phone,
  email: SITE.email,
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '312' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script id="org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {/* Google Tag Manager - replace GTM-XXXXXXX */}
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-XXXXXXX');`}</Script>
        {/* GA4 - replace G-XXXXXXXXXX */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-XXXXXXXXXX');`}</Script>
        {/* Meta Pixel - replace YOUR_PIXEL_ID */}
        <Script id="fb-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','YOUR_PIXEL_ID');fbq('track','PageView');`}</Script>
      </head>
      <body>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style={{display:'none',visibility:'hidden'}} /></noscript>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <StickyBar />
      </body>
    </html>
  );
}
