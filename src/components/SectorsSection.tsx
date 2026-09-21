import { useTranslation } from "react-i18next";

function SectorsSection() {
    const { t } = useTranslation();

    const sectors = [
        { id: 'otel', icon: '🏨' },
        { id: 'dining', icon: '🍽️' },
        { id: 'spa', icon: '💆' },
        { id: 'aviation', icon: '✈️' },
        { id: 'corp', icon: '👔' },
        { id: 'health', icon: '🩺' }
    ];

    return (
        <section className="bg-klever-primary section-padding relative overflow-hidden transition-colors duration-300" id="sectors">
            <div className="container-max px-5 md:px-8 lg:px-20 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                    {/* Sidebar Label */}
                    <div className="lg:w-1/4">
                        <span className="eyebrow block mb-6">{t("sectors_home.eyebrow")}</span>
                        <h2 className="text-3xl lg:text-4xl font-serif text-klever-text-primary leading-tight mb-8">
                            {t("sectors_home.title")}
                        </h2>
                        <a href="#contact" className="text-klever-gold-primary text-[11px] uppercase tracking-widest font-medium hover:tracking-[0.2em] transition-all duration-300">
                            {t("sectors_home.more")}
                        </a>
                    </div>

                    {/* Grid */}
                    <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
                        {sectors.map((sec) => (
                            <div key={sec.id} className="group p-8 border border-klever-border/10 bg-klever-surface hover:border-klever-gold-primary/40 transition-all duration-500 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 text-4xl grayscale transition-all">
                                    {sec.icon}
                                </div>
                                <h3 className="text-lg font-serif text-klever-text-primary mb-3 group-hover:text-klever-gold-primary transition-colors">
                                    {t(`sectors_home.items.${sec.id}.title`)}
                                </h3>
                                <p className="text-sm text-klever-text-secondary leading-relaxed font-light">
                                    {t(`sectors_home.items.${sec.id}.desc`)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default SectorsSection;
