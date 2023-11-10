import { NavbarComponent,InfoSection,Footer, Products, ImageSlider } from "./components";
import par1 from "./img/burcakyarin_a_group_of_people_working_on_construction_with_unif_2e92bc52-87ac-4bca-a388-311521e5d7c4.png";
//import InfoSection from './components/InfoSection.tsx';
import { useState } from "react";

function App() {
  
  const [fade, setFade] = useState(false)
  return (
    <>
      
    
      <NavbarComponent></NavbarComponent>
    <div className="bg-fixed bg-top bg-cover " style={{backgroundImage : `url(${par1})`}}>
      
      <div className="w-screen h-[500px] bg-opacity-75 pt-20">
          
      </div>
    </div>
    <InfoSection />
    <Products />
    <ImageSlider />
    <Footer />
    </>
  )
}

export default App
