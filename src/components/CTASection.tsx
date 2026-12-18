import { useTranslation } from "react-i18next";

function CTASection() {
    const { t, i18n } = useTranslation();

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative overflow-hidden py-24 text-center">
            {/* Soft Metallic Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-klever-gold-primary via-[#D8C085] to-klever-gold-dark opacity-100" />
            
            {/* Decorative Noise or subtle pattern could go here, but keeping it clean for now */}
            
            <div className="container-max relative z-10 px-5 md:px-8 lg:px-20">
                {/* Eyebrow */}
                <span className="inline-block text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-klever-text-dark/60 mb-8 font-medium">
                    {(i18n.resolvedLanguage || i18n.language || "en").startsWith("en") ? "Bespoke Projects" : t("cta_home.eyebrow")}
                </span>

                {/* Combined Typography Heading */}
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-klever-text-dark leading-[1.1] mb-8 max-w-4xl mx-auto">
                    {t("cta_home.title_main")}{' '}
                    <span className="italic opacity-90">{t("cta_home.title_highlight")}</span>{' '}
                    {t("cta_home.title_end")}
                </h2>

                {/* Refined Subtext */}
                <p className="text-klever-text-dark/70 text-base md:text-lg max-w-[540px] mx-auto mb-12 font-medium leading-relaxed">
                    {t("cta_home.sub")}
                </p>

                {/* Premium Button */}
                <button 
                    onClick={scrollToContact}
                    className="group relative inline-flex items-center justify-center px-12 py-5 bg-klever-text-dark text-klever-gold-primary text-[11px] uppercase tracking-[0.15em] font-medium transition-all duration-500 hover:bg-klever-text-dark/90 hover:scale-105 active:scale-95 overflow-hidden"
                >
                    <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                        {t("cta_home.btn")}
                    </span>
                    <div className="absolute inset-0 bg-klever-gold-primary translate-y-[101%] transition-transform duration-500 ease-out group-hover:translate-y-0" />
                </button>
            </div>
        </section>
    );
}

export default CTASection;
