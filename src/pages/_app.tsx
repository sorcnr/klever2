import { Outlet } from "react-router-dom"
import { Footer, NavbarComponent } from "../components"

function App() {


    return (
        <>
            <div className="h-[100vh] bg-web-50">
                
                    <NavbarComponent></NavbarComponent>

                    <div className=" pt-[75px] bg-web-50">
                        <Outlet />
                    </div>
                    <Footer />
               
            </div>
        </>
    )
}

export default App
