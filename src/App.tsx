import { NavbarComponent, InfoSection, Footer, Products, ImageSlider, SloganImage1, SloganImage2, SloganImage3, ContactForm, RefSlider, ProductsHotel } from "./components";
//import par1 from './img/par1.jpg';
//import InfoSection from './components/InfoSection.tsx';
import {
  Router,
  Route,
  Outlet,
  ReactLocation,

} from "react-location";

const routes: Route[] = [
  {
    path: "/",
    element: <HomePage />,
    errorElement: <div> Oooops</div>
  },

  {
    path: "cart",
    element: <InfoSection />,
  },
];


//import s1 from './img/slide (1).jpg'
//import { LazyLoadImage } from "react-lazy-load-image-component";
function HomePage() {
  return (
    <div>
      {/**
       * 
       * <div className="parallax">
        <div className="parallax__layer parallax__layer--back object-fill">
          
        </div>
        <div className=" parallax__layer parallax__layer--base  bg-opacity-75 pt-20 flex flex-col justify-end gap-2">
          <div className="bottom-1/2   bg-web-300/40 text-web-50 rounded-l-xl m-2 p-4 right-8 font-semibold text-3xl lg-max:text-2xl text-right font-menu">
            Sadece Kıyafet Değil, Hikayeler Üretiyoruz.
          </div>
        </div>

      </div>
       * 
       * 
       * 
       */}
      <ImageSlider />
      <SloganImage1 />
      


      <InfoSection />
      <SloganImage2 />
      <Products />
      <SloganImage3 />
      <ProductsHotel />
      <RefSlider />
      {/**
       * <RefImageGal />
       */}
      

      <ContactForm />
    </div>
  )
}

const location = new ReactLocation();
function App() {


  return (
    <>
      <div className="h-[100vh] bg-web-50">
        <Router routes={routes} location={location} >
          <NavbarComponent></NavbarComponent>

          <div className=" pt-[75px] bg-web-50">
            <Outlet />
          </div>
          <Footer />
        </Router>
      </div>
    </>
  )
}

export default App
