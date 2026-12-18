import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="bg-klever-void py-12 lg:py-16 border-t border-klever-border/10 transition-colors duration-300">
            <div className="container-max px-5 md:px-8 lg:px-20">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
                    {/* Brand & Info */}
                    <div className="max-w-md">
                        <div className="text-klever-text-muted text-sm font-medium tracking-logo uppercase mb-8 select-none">
                            KLEVER
                        </div>
                        <div className="space-y-4 text-klever-text-muted text-[11px] leading-relaxed tracking-wide">
                            <p className="text-klever-text-secondary font-medium uppercase tracking-widest mb-2">Klever Textile LTD</p>
                            <p>
                                <span className="text-klever-text-disabled uppercase text-[9px] block mb-1">Headquarters</span>
                                71-75, Shelton Street, Covent Garden, London, WC2H 9JQ England & Wales
                            </p>
                            <p>
                                <span className="text-klever-text-disabled uppercase text-[9px] block mb-1">Atelier</span>
                                Meriç Mah. 5745/1 Sok. NO:16/1 Bornova / İzmir / Türkiye
                            </p>
                            <div className="pt-4 flex flex-col gap-2 border-t border-klever-border/10">
                                <a href='tel:+905396193582' className="hover:text-klever-gold-primary transition-colors flex items-center gap-2">
                                    +90 539 619 35 82
                                </a>
                                <a href='mailto:info@klevertextile.com' className="hover:text-klever-gold-primary transition-colors flex items-center gap-2">
                                    info@klevertextile.com
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex gap-16 lg:gap-24">
                        <div className="flex flex-col gap-4">
                            <span className="text-[10px] uppercase tracking-widest text-klever-text-disabled">Navigate</span>
                            <ul className="space-y-2 text-[11px] text-klever-text-muted">
                                <li><Link to="/#info" className="hover:text-klever-text-primary transition-colors">{t("Nav.info")}</Link></li>
                                <li><Link to="/#products" className="hover:text-klever-text-primary transition-colors">{t("Nav.products")}</Link></li>
                                <li><Link to="/#ref" className="hover:text-klever-text-primary transition-colors">{t("Nav.ref")}</Link></li>
                                <li><Link to="/#contact" className="hover:text-klever-text-primary transition-colors">{t("Nav.contact")}</Link></li>
                                <li><Link to="/shop" className="hover:text-klever-gold-primary transition-colors font-medium">Shop</Link></li>
                                <li><Link to="/shop/track" className="hover:text-klever-gold-primary transition-colors">Sipariş Takibi</Link></li>
                                <li><Link to="/blog" className="hover:text-klever-text-primary transition-colors">Blog</Link></li>
                                <li><Link to="/admin" className="hover:text-klever-gold-primary transition-colors text-[10px] text-klever-text-disabled">Yönetici Paneli</Link></li>
                            </ul>
                        </div>
                        
                        <div className="flex flex-col gap-4">
                            <span className="text-[10px] uppercase tracking-widest text-klever-text-disabled">Social</span>
                            <ul className="space-y-2 text-[11px] text-klever-text-muted">
                                <li>
                                    <a 
                                        href="https://www.instagram.com/klevertextileartstudio/" 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="hover:text-klever-text-primary transition-colors"
                                    >
                                        Instagram
                                    </a>
                                </li>
                                <li>
                                    <a 
                                        href="https://www.linkedin.com" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="hover:text-klever-text-primary transition-colors"
                                    >
                                        LinkedIn
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 md:mt-24 pt-8 border-t border-klever-border/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[10px] text-klever-text-disabled tracking-widest uppercase">
                        &copy; {currentYear} KLEVER TEXTILE. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link to="/shop/track" className="text-[10px] text-klever-text-disabled hover:text-klever-gold-primary uppercase tracking-widest transition-colors">Sipariş Takibi</Link>
                        <Link to="/admin" className="text-[10px] text-klever-text-disabled hover:text-klever-gold-primary uppercase tracking-widest transition-colors">Admin</Link>
                        <span className="text-[10px] text-klever-text-disabled uppercase tracking-widest">Privacy Policy</span>
                        <span className="text-[10px] text-klever-text-disabled uppercase tracking-widest">Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
