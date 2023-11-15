import React from 'react';
import {
    Navbar,
    Collapse,
    Typography,
    IconButton,
} from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

function NavList({ onClose }: { onClose: () => void }) {
    const scrollToSection = (sectionId: string) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
                
            });

            // Delay the collapse until after the scroll animation completes
            setTimeout(() => {
                onClose(); // Close the navigation after clicking a link
            }, 1000); // Adjust the timeout duration as needed
        }
    };

    return (
        <ul className="my-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6 text-web-50 font-menu cursor-pointer">
            <li className="p-1 font-menu">
                <a  onClick={() => scrollToSection('info')} className="flex items-center hover:text-web-300 transition-colors text-xl">
                    Hakkımızda
                </a>
            </li>
            <li className="p-1 font-menu">
                <a onClick={() => scrollToSection('products')} className="flex items-center hover:text-web-300 transition-colors text-xl">
                    Ürünler
                </a>
            </li>
            <li className="p-1 font-menu">
                <a onClick={() => scrollToSection('ref')} className="flex items-center hover:text-web-300 transition-colors text-xl">
                    Referanslar
                </a>
            </li>
            <li className="p-1 font-menu">
                <a onClick={() => scrollToSection('contact')} className="flex items-center hover:text-web-300 transition-colors text-xl">
                    İletişim
                </a>
            </li>
        </ul>
    );
}

function NavbarComponent() {
    const [openNav, setOpenNav] = React.useState(false);

    const handleWindowResize = () =>
        window.innerWidth >= 960 && setOpenNav(false);

    const handleNavbarClickOutside = () => {
        if (openNav) {
            setOpenNav(false);
        }
    };

    React.useEffect(() => {
        window.addEventListener("resize", handleWindowResize);
        window.addEventListener("click", handleNavbarClickOutside);

        return () => {
            window.removeEventListener("resize", handleWindowResize);
            window.removeEventListener("click", handleNavbarClickOutside);
        };
    }, [openNav]);

    return (
        <Navbar
            className="fixed !max-w-none top-0 z-10 mx-auto  px-6 py-3 m-0 rounded-none border-none drop-shadow-xl !bg-web-200"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="flex items-center justify-between text-web-50 ">
                <Typography
                    as="a"
                    href="/"
                    variant="h6"
                    className="mr-4 cursor-pointer py-1.5 text-4xl font-brand border-none"
                >
                    BURCHA
                </Typography>
                <div className="hidden lg:block">
                    <NavList onClose={() => setOpenNav(false)} />
                </div>
                <IconButton
                    variant="text"
                    className="ml-auto h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
                    ripple={false}
                    onClick={() => setOpenNav(!openNav)}
                >
                    {openNav ? (
                        <XMarkIcon className="h-6 w-6" strokeWidth={2} />
                    ) : (
                        <Bars3Icon className="h-6 w-6" strokeWidth={2} />
                    )}
                </IconButton>
            </div>
            <Collapse open={openNav}>
                <NavList onClose={() => setOpenNav(false)} />
            </Collapse>
        </Navbar>
    );
}

export default NavbarComponent;
