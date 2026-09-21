import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import archImg from '../img/inspiration/1.png';
import texturesImg from '../img/inspiration/2.png';
import collectionImg from '../img/inspiration/3.png';

function InspirationSection() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);
    const { t } = useTranslation();

    const slides = [
        {
            subtitle: t("inspiration.slide1.subtitle"),
            title: t("inspiration.slide1.title"),
            description: t("inspiration.slide1.desc"),
            img: archImg
        },
        {
            subtitle: t("inspiration.slide2.subtitle"),
            title: t("inspiration.slide2.title"),
            description: t("inspiration.slide2.desc"),
            img: texturesImg
        },
        {
            subtitle: t("inspiration.slide3.subtitle"),
            title: t("inspiration.slide3.title"),
            description: t("inspiration.slide3.desc"),
            img: collectionImg
        }
    ];

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-klever-void transition-colors duration-300">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <motion.div style={{ x }} className="flex w-[300vw]">
                    {slides.map((slide, index) => (
                        <div key={index} className="w-screen h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 gap-10 md:gap-20">
                            {/* Text Content */}
                            <div className="w-full md:w-5/12 space-y-6 md:space-y-8 order-2 md:order-1">
                                <span className="text-[10px] uppercase tracking-[0.2em] text-klever-gold-primary block">
                                    {slide.subtitle}
                                </span>
                                <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif text-klever-text-primary leading-tight">
                                    {slide.title}
                                </h2>
                                <p className="text-klever-text-secondary text-base md:text-lg leading-relaxed font-light">
                                    {slide.description}
                                </p>
                                <div className="w-16 h-[1px] bg-klever-gold-primary/50 mt-8"></div>
                            </div>
                            
                            {/* Image Content */}
                            <div className="w-full md:w-7/12 h-[45vh] md:h-[70vh] relative overflow-hidden rounded-sm group order-1 md:order-2">
                                <img 
                                    src={slide.img} 
                                    alt={slide.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                                />
                                <div className="absolute inset-0 border border-klever-border/10 m-4 md:m-6 pointer-events-none"></div>
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                            </div>
                        </div>
                    ))}
                </motion.div>
                
                {/* Fixed Progress indicator */}
                <div className="absolute bottom-8 md:bottom-12 left-6 md:left-20 right-6 md:right-20 flex items-center gap-4">
                    <span className="text-[10px] tracking-widest text-klever-text-secondary uppercase">Scroll</span>
                    <div className="flex-1 h-[1px] bg-klever-border/15 relative">
                        <motion.div 
                            className="absolute inset-y-0 left-0 bg-klever-gold-primary origin-left"
                            style={{ right: 0, scaleX: scrollYProgress }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default InspirationSection;
