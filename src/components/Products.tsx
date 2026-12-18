import { siteCopy } from "../lib/siteCopy";
import { useTranslation } from "react-i18next";
import mas1 from '../img/masonry/masonry1.webp';
import mas2 from '../img/masonry/masonry2.webp';
import mas3 from '../img/masonry/masonry3.webp';
import mas4 from '../img/masonry/masonry4.webp';

function Products() {
    const { t, i18n } = useTranslation();
    const copy = siteCopy(i18n.resolvedLanguage || i18n.language);

    const collections = [
        { id: '1', name: t("products.home.1"), category: t("sectors_home.items.otel.title"), img: mas1 },
        { id: '2', name: t("products.home.2"), category: t("sectors_home.items.dining.title"), img: mas2 },
        { id: '3', name: t("products.home.3"), category: t("sectors_home.items.spa.title"), img: mas3 },
        { id: '4', name: t("products.home.4"), category: t("sectors_home.items.corp.title"), img: mas4 },
    ];

    return (
        <section className="bg-klever-cream section-padding transition-colors duration-300 scroll-mt-16" id="products">
            <div className="container-max">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-5 mb-12">
                    <div>
                        <span className="eyebrow block mb-2 !text-klever-text-muted">{t("products.eyebrow")}</span>
                        <h2 className="text-2xl lg:text-3xl font-serif text-klever-text-dark">
                            {t("products.title")}
                        </h2>
                    </div>
                    <div className="flex flex-wrap gap-4 text-[11px] text-klever-text-dark tracking-widest uppercase font-medium">
                        <a href="/klever-catalogue.pdf" className="underline underline-offset-4">{copy.catalogue}</a>
                        <a href="/dubai-uniform.pdf" className="underline underline-offset-4">{copy.gulfCatalogue}</a>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
                    {collections.map((item) => (
                        <div 
                            key={item.id} 
                            className="group border border-klever-border/10 bg-klever-surface transition-all duration-300 hover:border-klever-gold-primary/40 shadow-sm"
                        >
                            {/* Image Area */}
                            <div className="aspect-[2/3] overflow-hidden bg-klever-product relative">
                                <img 
                                    src={item.img} 
                                    alt={item.name} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-klever-primary/0 group-hover:bg-klever-primary/20 transition-colors duration-300"></div>
                            </div>

                            {/* Info Area */}
                            <div className="p-4 bg-klever-surface">
                                <span className="text-[9px] uppercase tracking-widest text-klever-gold-primary block mb-1">
                                    {item.category}
                                </span>
                                <h3 className="text-sm font-medium text-klever-text-primary group-hover:text-klever-gold-primary transition-colors italic font-serif">
                                    {item.name}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Products;
