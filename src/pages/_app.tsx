import { Outlet } from "react-router-dom"
import { Footer, NavbarComponent } from "../components"
import { CartProvider } from "../context/CartContext"
import { CartDrawer } from "../components/shop/CartDrawer"

function App() {
    return (
        <CartProvider>
            <div className="flex flex-col min-h-screen bg-klever-primary select-none selection:bg-klever-gold-primary selection:text-klever-primary">
                <NavbarComponent />
                
                <div className="flex-1 mt-16">
                    <Outlet />
                </div>

                <Footer />
                <CartDrawer />
            </div>
        </CartProvider>
    )
}

export default App
