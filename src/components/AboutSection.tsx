import { useTranslation } from "react-i18next";
import burcakAvatar from '../img/burcak-avatar.jpg';
import burcuAvatar from '../img/burcu-avatar.jpg';

const approachCopy: Record<string, [string, string, string]> = {
    en: ['A design studio led by Burçak Yarın', 'I design bespoke uniform collections for hotels and restaurants. I start with the architecture, the identity of the space and what staff do on a busy shift. Those details guide the silhouette, the fabric and how each piece is built.', 'Commission the concept, fabric and colour selection, technical drawings, production-ready patterns and sample development. Take the approved package to your own manufacturer, have us oversee production with your supplier, or commission tailor-made series production from Klever Textile.'],
    tr: ['Burçak Yarın’ın tasarım stüdyosu', 'Otel ve restoranlar için mekâna özel üniforma koleksiyonları tasarlıyorum. Mekânın mimarisi, kimliği ve ekibin yoğun bir vardiyada nasıl çalıştığı; silüetten kumaşa ve dikiş detaylarına kadar tasarım kararlarımı belirliyor.', 'Konsept, kumaş ve renk seçimi, teknik çizim, üretime hazır kalıp ve numune geliştirme hizmeti alabilirsiniz. Onaylanan tasarım dosyasını kendi üreticinize verebilir, üretim takibini bize bırakabilir veya projenize özel seri üretimi Klever Textile’e yaptırabilirsiniz.'],
    de: ['Das Designstudio von Burçak Yarın', 'Ich entwerfe individuelle Uniformkollektionen für Hotels und Restaurants, abgestimmt auf die Architektur, den Charakter des Hauses und die Arbeitsabläufe der Teams.', 'Wir entwickeln Konzepte, wählen Stoffe und Farben aus und erstellen technische Zeichnungen, produktionsreife Schnitte und Muster. Sie können Ihren Hersteller einsetzen, uns mit der Produktionsbegleitung beauftragen oder die maßgeschneiderte Serienfertigung Klever Textile überlassen.'],
    es: ['El estudio de diseño de Burçak Yarın', 'Diseño colecciones de uniformes a medida para hoteles y restaurantes, a partir de su arquitectura, la identidad del espacio y el trabajo diario de sus equipos.', 'Desarrollamos el concepto, la selección de tejidos y colores, los dibujos técnicos, los patrones listos para producción y las muestras. Puede trabajar con su fabricante, encargarnos la supervisión de la producción o confiar la producción a medida a Klever Textile.'],
    ru: ['Дизайн-студия Бурчак Ярын', 'Я создаю индивидуальные коллекции униформы для отелей и ресторанов с учётом архитектуры, характера пространства и повседневной работы команды.', 'Мы разрабатываем концепцию, подбираем ткани и цвета, готовим технические эскизы, лекала и образцы. Вы можете передать комплект своему производителю, поручить нам сопровождение или заказать серийное производство в Klever Textile.'],
    ar: ['استوديو التصميم بقيادة بورشاك يارن', 'أصمّم مجموعات زي موحّد للفنادق والمطاعم تستلهم عمارة المكان وهويته وتراعي طريقة عمل الفرق خلال نوبات العمل.', 'نطوّر الفكرة ونختار الأقمشة والألوان ونعدّ الرسومات الفنية والباترونات وعينات ما قبل الإنتاج. يمكنكم العمل مع مصنعكم، أو تكليفنا بالإشراف على الإنتاج، أو إسناد التصنيع حسب الطلب إلى كليفر تكستايل.'],
};

function AboutSection() {
    const { t, i18n } = useTranslation();
    const locale = (i18n.resolvedLanguage || i18n.language || 'en').toLowerCase().split('-')[0];
    const [approachTitle, approach, options] = approachCopy[locale] ?? approachCopy.en;

    const team = [
        { id: 'burcak', avatar: burcakAvatar },
        { id: 'burcu', avatar: burcuAvatar }
    ];

    return (
        <section className="bg-klever-primary section-padding relative overflow-hidden transition-colors duration-300 scroll-mt-16" id="info">
            <div id="about" className="container-max px-5 md:px-8 lg:px-20 scroll-mt-16">
                {/* ── About Content ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-24 lg:mb-32">
                    {/* Sticky Sidebar */}
                    <div className="lg:col-span-4">
                        <span className="eyebrow block mb-6">{t("about.eyebrow")}</span>
                        <h2 className="text-3xl lg:text-4xl font-serif text-klever-text-primary leading-tight">
                            {approachTitle}
                        </h2>
                        {/* Decorative line */}
                        <div className="w-16 h-[2px] bg-klever-gold-primary mt-8"></div>
                    </div>

                    {/* Text Body */}
                    <div className="lg:col-span-8 space-y-6">
                        <p className="text-klever-text-primary text-base lg:text-lg leading-relaxed font-light font-serif italic border-l-2 border-klever-gold-primary pl-6">
                            {approach}
                        </p>
                        <p className="text-klever-text-secondary text-sm leading-relaxed">
                            {options}
                        </p>
                        <p className="text-klever-text-secondary text-sm leading-relaxed">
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 lg:gap-16 max-w-3xl mx-auto">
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
