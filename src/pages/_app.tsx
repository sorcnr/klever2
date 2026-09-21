import { Outlet, ScrollRestoration, useLocation } from "react-router-dom"
import { useEffect } from "react"
import { Footer, NavbarComponent } from "../components"
import { CartProvider } from "../context/CartContext"
import { CartDrawer } from "../components/shop/CartDrawer"

function ScrollToAnchor() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) return;

        const id = hash.replace("#", "");

        const scrollToElement = () => {
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "start" });
                return true;
            }
            return false;
        };

        // 1. If element is already present in DOM, scroll immediately
        if (scrollToElement()) {
            return;
        }

        // 2. If element is lazy-loaded or not yet mounted, observe DOM changes
        const observer = new MutationObserver(() => {
            if (scrollToElement()) {
                observer.disconnect();
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });

        const timeout = setTimeout(() => {
            observer.disconnect();
        }, 3000);

        return () => {
            observer.disconnect();
            clearTimeout(timeout);
        };
    }, [pathname, hash]);

    return null;
}

function App() {
    return (
        <CartProvider>
            <ScrollRestoration />
            <ScrollToAnchor />
            <div className="flex flex-col min-h-screen bg-klever-primary text-klever-text-primary select-none selection:bg-klever-gold-primary selection:text-klever-primary transition-colors duration-300">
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
