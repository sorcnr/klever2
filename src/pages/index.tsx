import { lazy, Suspense } from 'react';

const HeroSection = lazy(() => import('../components/HeroSection'));
const StatBand = lazy(() => import('../components/StatBand'));
const InspirationSection = lazy(() => import('../components/InspirationSection'));
const AboutSection = lazy(() => import('../components/AboutSection'));
const SectorsSection = lazy(() => import('../components/SectorsSection'));
const Products = lazy(() => import('../components/Products'));
const RefSlider = lazy(() => import('../components/RefSlider'));
const CTASection = lazy(() => import('../components/CTASection'));
const ContactForm = lazy(() => import('../components/ContactForm'));

function HomePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-klever-primary"><div className="w-10 h-10 border-4 border-klever-gold-primary border-t-transparent rounded-full animate-spin"></div></div>}>
      <main>
        {/* 1. HERO */}
        <HeroSection />

        {/* 2. STAT BANDI */}
        <StatBand />

        {/* INSPIRATION SCROLL */}
        <InspirationSection />

        {/* 3. HAKKIMIZDA */}
        <AboutSection />

        {/* 4. SEKTÖRLER */}
        <SectorsSection />

        {/* 5. KOLEKSİYONLAR */}
        <Products />

        {/* 6. REFERANSLAR */}
        <RefSlider />

        {/* 6. CTA BANDI */}
        <CTASection />

        {/* 7. TEKLİF FORMU */}
        <ContactForm />
      </main>
    </Suspense>
  )
}

export default HomePage