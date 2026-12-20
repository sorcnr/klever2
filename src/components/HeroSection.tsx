import { siteCopy } from "../lib/siteCopy";
import { useTranslation } from "react-i18next";
import bg from '../img/masonry/masonry1.webp';

const heroCopy: Record<string, [string, string, string, string]> = {
    en: ['Bespoke uniform design', 'for hotels and restaurants.', 'Burçak Yarın designs uniform collections around your architecture and how your teams work.', 'Design only, production oversight with your supplier, or tailor-made production by Klever.'],
    tr: ['Otel ve restoranlara özel', 'üniforma tasarımı.', 'Burçak Yarın, mekânınızın mimarisine ve ekiplerinizin çalışma biçimine özel üniforma koleksiyonları tasarlar.', 'Sadece tasarım, kendi üreticinizle üretim takibi veya Klever ile projenize özel üretim.'],
    de: ['Individuelles Uniformdesign', 'für Hotels und Restaurants.', 'Burçak Yarın entwirft Uniformkollektionen, die zur Architektur und zu den Arbeitsabläufen Ihrer Teams passen.', 'Nur Design, Produktionsbegleitung bei Ihrem Hersteller oder maßgeschneiderte Fertigung durch Klever.'],
    es: ['Diseño de uniformes a medida', 'para hoteles y restaurantes.', 'Burçak Yarın diseña colecciones de uniformes a partir de la arquitectura del espacio y de cómo trabajan sus equipos.', 'Solo diseño, supervisión con su proveedor o producción a medida con Klever.'],
    ru: ['Индивидуальный дизайн униформы', 'для отелей и ресторанов.', 'Бурчак Ярын разрабатывает коллекции униформы с учётом архитектуры пространства и работы команды.', 'Только дизайн, сопровождение производства у вашего поставщика или изготовление на заказ от Klever.'],
    ar: ['تصميم زي موحد حسب الطلب', 'للفنادق والمطاعم.', 'تصمّم بورشاك يارن مجموعات زي موحّد تنسجم مع عمارة المكان وطريقة عمل فرقكم.', 'تصميم فقط، أو إشراف على الإنتاج مع مورّدكم، أو تصنيع حسب الطلب من كليفر.'],
};

function HeroSection() {
    const { i18n } = useTranslation();
    const locale = (i18n.resolvedLanguage || i18n.language || 'en').toLowerCase().split('-')[0];
    const copy = siteCopy(locale);
    const [heading, emphasis, designer, service] = heroCopy[locale] ?? heroCopy.en;

    return (
        <section className="relative min-h-[85vh] bg-klever-primary flex flex-col lg:flex-row overflow-hidden transition-colors duration-300" id="hero">
            {/* Left Content */}
            <div className="flex-1 flex flex-col justify-center px-5 md:px-8 lg:px-20 py-16 lg:py-0 z-10">
                <div className="max-w-[540px] animate-in fade-in slide-in-from-left-8 duration-700">
                    <span className="eyebrow block mb-6">
                        Burçak Yarın · Klever Textile
                    </span>
                    <h1 className="text-[42px] md:text-[52px] lg:text-[64px] leading-[1.05] tracking-tight text-klever-text-primary mb-8 font-light font-serif">
                        {heading}{' '}
                        <span className="block text-klever-gold-primary italic font-serif">{emphasis}</span>
                    </h1>
                    <p className="text-klever-text-secondary text-sm md:text-base leading-relaxed max-w-[380px] mb-4">
                        {designer}
                    </p>
                    <p className="text-klever-text-primary mb-8 font-medium">{service}</p>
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
