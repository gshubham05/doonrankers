import HeroSection from '@/components/sections/HeroSection';
import TrustMarquee from '@/components/sections/TrustMarquee';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import CoursesSection from '@/components/sections/CoursesSection';
import ResultsSection from '@/components/sections/ResultsSection';
import CTABanner from '@/components/sections/CTABanner';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';

export const metadata = {
  title: "Best Coaching Institute in Dehradun | CBSE ICSE IB Classes 6–12 | DoonAcademy",
  description: "DoonAcademy – Dehradun's #1 coaching institute for CBSE, ICSE & IB students (Class 6–12). 92%+ students score above 90%. Expert faculty, small batches, online & offline classes. Book FREE demo!",
  alternates: { canonical: 'https://www.doonacademy.in' },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustMarquee />
      <WhyChooseUs />
      <CoursesSection />
      <ResultsSection />
      <CTABanner />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}
