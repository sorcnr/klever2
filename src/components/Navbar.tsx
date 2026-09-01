import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const LANGUAGES = [
    { code: 'en', label: 'EN' },
    { code: 'tr', label: 'TR' },
    { code: 'es', label: 'ES' },
    { code: 'de', label: 'DE' },
    { code: 'ru', label: 'RU' },
    { code: 'ar', label: 'AR' },
];

function NavbarComponent() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { t, i18n } = useTranslation();

    const handleScroll = useCallback(() => {
        setScrolled(window.scrollY > 20);
    }, []);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    const scrollToSection = (sectionId: string) => {
        setIsMenuOpen(false);
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (window.location.pathname !== '/') {
            window.location.href = `/#${sectionId}`;
        }
    };

    const navLinks = [
        { id: 'info', label: t("Nav.info") },
        { id: 'products', label: t("Nav.products") },
        { id: 'ref', label: t("Nav.ref") },
    ];

    const navRoutes = [
        { href: '/blog', label: 'Blog' },
    ];

    return (
        <nav 
            className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 h-16 flex items-center border-b border-white/5 ${
                isMenuOpen 
                    ? 'bg-klever-void' 
                    : scrolled 
                        ? 'bg-klever-void/95 backdrop-blur-md' 
                        : 'bg-klever-void'
            }`}
        >
            <div className="container-max px-5 md:px-8 lg:px-20 flex items-center justify-between">
                {/* Logo */}
                <a 
                    href="/" 
                    className="text-klever-text-primary text-2xl font-light tracking-logo uppercase transition-opacity hover:opacity-80"
                >
                    KLEVER
                </a>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-12">
                    <ul className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <button
                                    onClick={() => scrollToSection(link.id)}
                                    className="text-klever-text-muted hover:text-klever-text-primary text-[11px] tracking-nav uppercase transition-colors"
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                        {navRoutes.map((route) => (
                            <li key={route.href}>
                                <Link
                                    to={route.href}
                                    className="text-klever-text-muted hover:text-klever-text-primary text-[11px] tracking-nav uppercase transition-colors"
                                >
                                    {route.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Language Switcher */}
                    <div className="flex items-center gap-4 border-l border-white/10 pl-8">
                        {LANGUAGES.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => i18n.changeLanguage(lang.code)}
                            className={`text-[10px] tracking-widest transition-colors ${
                              i18n.resolvedLanguage === lang.code 
                                ? 'text-klever-gold-primary' 
                                : 'text-klever-text-muted hover:text-klever-text-primary'
                            }`}
                          >
                            {lang.label}
                          </button>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <button 
                        onClick={() => scrollToSection('contact')}
                        className="btn-secondary !px-6 !py-2"
                    >
                        {t("Nav.contact")}
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                    className="lg:hidden text-klever-text-primary"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 top-16 bg-klever-void z-[99] lg:hidden flex flex-col p-8 gap-8 animate-in fade-in slide-in-from-top-4 duration-300">
                    <ul className="flex flex-col gap-6">
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <button
                                    onClick={() => scrollToSection(link.id)}
                                    className="text-klever-text-primary text-xl font-serif text-left"
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                        {navRoutes.map((route) => (
                            <li key={route.href}>
                                <Link
                                    to={route.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-klever-text-primary text-xl font-serif"
                                >
                                    {route.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                        {LANGUAGES.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                                i18n.changeLanguage(lang.code);
                                setIsMenuOpen(false);
                            }}
                            className={`text-xs tracking-widest ${
                              i18n.resolvedLanguage === lang.code 
                                ? 'text-klever-gold-primary' 
                                : 'text-klever-text-muted'
                            }`}
                          >
                            {lang.label}
                          </button>
                        ))}
                    </div>

                    <button 
                        onClick={() => scrollToSection('contact')}
                        className="btn-primary w-full mt-auto"
                    >
                        {t("Nav.contact")}
                    </button>
                </div>
            )}
        </nav>
    );
}

export default NavbarComponent;
