import { useTranslation } from "react-i18next";
import burcakAvatar from '../img/burcak-avatar.jpg';
import cagilAvatar from '../img/cagil-avatar.jpg';
import burcuAvatar from '../img/burcu-avatar.jpg';

function AboutSection() {
    const { t } = useTranslation();

    const team = [
        { id: 'burcak', avatar: burcakAvatar },
        { id: 'cagil', avatar: cagilAvatar },
        { id: 'burcu', avatar: burcuAvatar }
    ];

    return (
        <section className="bg-klever-primary section-padding relative overflow-hidden transition-colors duration-300" id="about">
            <div className="container-max px-5 md:px-8 lg:px-20">
                {/* ── About Content ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-24 lg:mb-32">
                    {/* Sticky Sidebar */}
                    <div className="lg:col-span-4">
                        <span className="eyebrow block mb-6">{t("about.eyebrow")}</span>
                        <h2 className="text-3xl lg:text-4xl font-serif text-klever-text-primary leading-tight">
                            {t("about.title")}
                        </h2>
                        {/* Decorative line */}
                        <div className="w-16 h-[2px] bg-klever-gold-primary mt-8"></div>
                    </div>

                    {/* Text Body */}
                    <div className="lg:col-span-8 space-y-6">
                        <p className="text-klever-text-primary text-base lg:text-lg leading-relaxed font-light font-serif italic border-l-2 border-klever-gold-primary pl-6">
                            {t("about.lead")}
                        </p>
                        <p className="text-klever-text-secondary text-sm leading-relaxed">
                            {t("about.p1")}
                        </p>
                        <p className="text-klever-text-secondary text-sm leading-relaxed">
                            {t("about.p2")}
                        </p>
                        <p className="text-klever-text-primary text-sm leading-relaxed font-medium italic">
                            {t("about.p3")}
                        </p>
                    </div>
                </div>

                {/* ── Team Grid ── */}
                <div>
                    <div className="flex items-center gap-6 mb-16">
                        <div className="h-[1px] flex-1 bg-klever-border/10"></div>
                        <h3 className="text-[11px] uppercase tracking-[0.2em] text-klever-text-muted font-medium">
                            {t("about.team_title")}
                        </h3>
                        <div className="h-[1px] flex-1 bg-klever-border/10"></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 lg:gap-16 max-w-3xl mx-auto">
                        {team.map((member) => (
                            <div key={member.id} className="group flex flex-col items-center text-center">
                                {/* Avatar */}
                                <div className="relative w-32 h-32 lg:w-36 lg:h-36 mb-6 overflow-hidden">
                                    {/* Gold corner accents */}
                                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-klever-gold-primary z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-klever-gold-primary z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <img
                                        src={member.avatar}
                                        alt={t(`about.team.${member.id}.name`)}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                    />
                                    {/* Subtle overlay */}
                                    <div className="absolute inset-0 bg-klever-gold-primary/0 group-hover:bg-klever-gold-primary/10 transition-colors duration-500"></div>
                                </div>

                                {/* Info */}
                                <h4 className="text-sm font-serif text-klever-text-primary mb-1 group-hover:text-klever-gold-primary transition-colors duration-300">
                                    {t(`about.team.${member.id}.name`)}
                                </h4>
                                <span className="text-[10px] uppercase tracking-[0.16em] text-klever-text-muted">
                                    {t(`about.team.${member.id}.role`)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;
