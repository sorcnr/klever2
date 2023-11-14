import { NavbarComponent, InfoSection, Footer, Products, ImageSlider, SloganImage1, SloganImage2, SloganImage3, ContactForm, RefSlider, ProductsHotel } from "./components";
import par1 from "./img/burcakyarin_a_group_of_people_working_on_construction_with_unif_2e92bc52-87ac-4bca-a388-311521e5d7c4.jpg";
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



function HomePage() {
  return (
    <div>
      
      <div className="bg-fixed bg-top bg-cover  overflow-x-clip " style={{ backgroundImage: `url(${par1})` }}>

        <div className="w-screen h-[500px] bg-opacity-75 pt-20 flex flex-col justify-end gap-2">
          <div className="bottom-1/2   bg-web-300/40 text-web-50 rounded-l-xl m-2 p-4 right-8 font-semibold text-3xl lg-max:text-2xl text-right font-menu">
            Sadece Kıyafet Değil, Hikayeler Üretiyoruz.
          </div>
        </div>

      </div>
      <SloganImage1 />
      
      
      <InfoSection />
      <SloganImage2 />
      <Products />
      <SloganImage3 />
      <ProductsHotel />
      <RefSlider />
      {/****  */}<ImageSlider />
      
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
