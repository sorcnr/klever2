import { siteCopy } from "../lib/siteCopy";
import { useTranslation } from "react-i18next";
import bg from '../img/masonry/masonry1.webp';

function HeroSection() {
    const { t, i18n } = useTranslation();
    const copy = siteCopy(i18n.resolvedLanguage || i18n.language);

    return (
        <section className="relative min-h-[85vh] bg-klever-primary flex flex-col lg:flex-row overflow-hidden transition-colors duration-300" id="hero">
            {/* Left Content */}
            <div className="flex-1 flex flex-col justify-center px-5 md:px-8 lg:px-20 py-16 lg:py-0 z-10">
                <div className="max-w-[540px] animate-in fade-in slide-in-from-left-8 duration-700">
                    <span className="eyebrow block mb-6">
                        {t("hero.eyebrow")}
                    </span>
                    <h1 className="text-[42px] md:text-[52px] lg:text-[64px] leading-[1.05] tracking-tight text-klever-text-primary mb-8 font-light font-serif">
                        {t("hero.head") || "Kurumsal kimliğinizi"} <br />
                        <span className="text-klever-gold-primary italic font-serif">{t("hero.head_italic") || "kumaşa taşıyoruz."}</span>
                    </h1>
                    <p className="text-klever-text-secondary text-sm md:text-base leading-relaxed max-w-[380px] mb-4">
                        {t("hero.subtext")}
                    </p>
                    <p className="text-klever-text-primary mb-8 font-medium">{copy.service}</p>
                    <div className="flex flex-wrap gap-5">
                        <button 
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            className="btn-primary"
                        >
                            {copy.quote}
                        </button>
                        <button 
                            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                            className="btn-ghost"
                        >
                            {copy.collections}
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Image */}
            <div className="flex-1 relative min-h-[40vh] lg:min-h-full overflow-hidden">
                <img 
                    src={bg} 
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover animate-in fade-in zoom-in-105 duration-1000"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-klever-primary via-klever-primary/40 to-transparent pointer-events-none lg:block hidden"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-klever-primary via-transparent to-transparent pointer-events-none lg:hidden block"></div>
            </div>
        </section>
    );
}

export default HeroSection;