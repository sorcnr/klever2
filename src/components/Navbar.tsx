import React from 'react';
import {
    Navbar,
    Collapse,
    Typography,
    IconButton,
} from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useTranslation } from 'react-i18next';

function NavList({ onClose }: { onClose: () => void }) {
    function scrollToSection(sectionId: string) {
        const section = document.getElementById(sectionId);

        // Check if the current path is not the root
        if (window.location.pathname !== '/') {
            // Replace the current URL with the root URL
            window.location.replace(`/`);

            // Scroll to the section once the URL is replaced
            const handleUrlReplace = () => {
                if (window.location.pathname === '/') {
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

                    // Remove the event listener after scrolling
                    window.removeEventListener('popstate', handleUrlReplace);
                }
            };

            // Listen for the popstate event to detect when the URL is replaced
            window.addEventListener('popstate', handleUrlReplace);
            return;
        }

        // Scroll to the section if it exists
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
    }

    const langs = {
        en: { nativeName: "EN" },
        tr: { nativeName: "TR" },
        es: { nativeName: "ES" },
        de: { nativeName: "DE" },
        ru: { nativeName: "RU" },
    }
    const { t, i18n } = useTranslation();
    return (
        <ul className="my-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6 text-web-50 font-menu cursor-pointer">
            <li className="p-1 font-menu">
                 <a onClick={() => scrollToSection('info')} className="flex items-center hover:text-web-200 transition-colors text-xl">
                    {t("Nav.info")}
                </a>
            </li>
            <li className="p-1 font-menu">
                 <a onClick={() => scrollToSection('products')} className="flex items-center hover:text-web-200 transition-colors text-xl">
                    {t("Nav.products")}
                </a>
            </li>
            <li className="p-1 font-menu">
                 <a onClick={() => scrollToSection('ref')} className="flex items-center hover:text-web-200 transition-colors text-xl">
                    {t("Nav.ref")}
                </a>
            </li>
            <li className="p-1 font-menu">
                 <a onClick={() => scrollToSection('contact')} className="flex items-center hover:text-web-200 transition-colors text-xl">
                    {t("Nav.contact")}
                </a>
            </li>
            <li className='font-std font-thin text-center flex gap-2 justify-center items-center'>
                <a onClick={() => { onClose(); i18n.changeLanguage("en"); }}
                    className={`${i18n.resolvedLanguage === 'en' ? 'text-web-300 font-bold' : 'text-web-200'} bg-web-50 rounded-full border-[1px] border-web-100 p-1 hover:bg-web-100`}
                >
                    {langs.en.nativeName}
                </a>
               
                <a onClick={() => { onClose(); i18n.changeLanguage("tr"); }}
                    className={`${i18n.resolvedLanguage === 'tr' ? 'text-web-300 font-bold' : 'text-web-200'} bg-web-50 rounded-full border-[1px] border-web-100 p-1 hover:bg-web-100`}
                    >
                    {langs.tr.nativeName}
                </a>
                
                <a onClick={() => { onClose(); i18n.changeLanguage("es"); }}
                    className={`${i18n.resolvedLanguage === 'es' ? 'text-web-300 font-bold' : 'text-web-200'} bg-web-50 rounded-full border-[1px] border-web-100 p-1 hover:bg-web-100`}
                >
                    {langs.es.nativeName}
                </a>
                
                <a onClick={() => { onClose(); i18n.changeLanguage("de"); }}
                    className={`${i18n.resolvedLanguage === 'de' ? 'text-web-300 font-bold' : 'text-web-200'} bg-web-50 rounded-full border-[1px] border-web-100 p-1 hover:bg-web-100`}
                >
                    {langs.de.nativeName}
                </a>
                <a onClick={() => { onClose(); i18n.changeLanguage("ru"); }}
                    className={`${i18n.resolvedLanguage === 'ru' ? 'text-web-300 font-bold' : 'text-web-200'} bg-web-50 rounded-full border-[1px] border-web-100 p-1 hover:bg-web-100`}
                >
                    {langs.ru.nativeName}
                </a>
            </li>
        </ul>
    );
}

function NavbarComponent() {
    const [openNav, setOpenNav] = React.useState(false);

    const handleWindowResize = React.useCallback(() =>
        window.innerWidth >= 960 && setOpenNav(false), [setOpenNav]);

    const handleNavbarClickOutside = React.useCallback(() => {
        if (openNav) {
            setOpenNav(false);
        }
    }, [openNav, setOpenNav]);

    React.useEffect(() => {
        window.addEventListener("resize", handleWindowResize);
        window.addEventListener("click", handleNavbarClickOutside);

        return () => {
            window.removeEventListener("resize", handleWindowResize);
            window.removeEventListener("click", handleNavbarClickOutside);
        };
    }, [handleWindowResize, handleNavbarClickOutside]);

    return (
        <Navbar
            className="fixed !max-w-none top-0 z-10 mx-auto  px-6 py-3 m-0 rounded-none border-none drop-shadow-xl !bg-web-300"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="flex items-center justify-between text-web-50 ">
                <Typography
                    as="a"
                    href="/"
                    variant="h6"
                    className="mr-4 cursor-pointer py-1.5 text-4xl font-brand font-thin tracking-widest border-none"
                >
                    KLEVER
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
