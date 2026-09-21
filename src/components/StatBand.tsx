import { useTranslation } from "react-i18next";

function StatBand() {
    const { t } = useTranslation();
    
    const stats = [
        { id: 1, val: '50+', label: t("stats.projects") },
        { id: 2, val: '12', label: t("stats.experience") },
        { id: 3, val: '20+', label: t("stats.export") },
        { id: 4, val: '5*', label: t("stats.hotels") }
    ];

    return (
        <section className="bg-klever-gold-primary py-5 lg:py-6 relative z-10 transition-colors duration-300">
            <div className="container-max px-5 md:px-8 lg:px-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 md:gap-y-0 text-klever-text-dark">
                    {stats.map((stat, index) => (
                        <div 
                            key={index} 
                            className={`flex flex-col items-center md:items-start px-4 ${
                                index !== stats.length - 1 ? 'md:border-r border-klever-text-dark/20' : ''
                            }`}
                        >
                            <span className="text-xl lg:text-2xl font-medium mb-1">
                                {stat.val}
                            </span>
                            <span className="text-[9px] uppercase tracking-[0.12em] opacity-65 text-center md:text-left">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default StatBand;
