import { lazy, Suspense } from 'react';

//const ImageSlider = lazy(() => import('../components/ImageSlider'));
const HeroSection = lazy(() => import('../components/HeroSection'));
const SloganImage1 = lazy(() => import('../components/SloganImage1'));
const InfoSection = lazy(() => import('../components/InfoSection'));
const SloganImage2 = lazy(() => import('../components/SloganImage2'));
const Products = lazy(() => import('../components/Products'));
const ZevqTeaser = lazy(() => import('../components/ZevqTeaser'));
const SloganImage3 = lazy(() => import('../components/SloganImage3'));
//const ProductsHotel = lazy(() => import('../components/ProductsHotel'));
const RefSlider = lazy(() => import('../components/RefSlider'));
const ContactForm = lazy(() => import('../components/ContactForm'));

function HomePage() {
  return (
    <Suspense fallback={<div className="w-10 h-10 border-4 border-dashed border-web-200 rounded-full animate-spin"></div>}>
      <div>

        <HeroSection />
        <SloganImage1 />



        <InfoSection />
        <SloganImage2 />
        <Products />
        <ZevqTeaser />
        <SloganImage3 />

        <RefSlider />


        <ContactForm />



      </div>
    </Suspense>
  )
}

export default HomePage