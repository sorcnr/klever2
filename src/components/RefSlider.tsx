import { useTranslation } from 'react-i18next';

// ── Logo imports ──
import s2 from '../img/logo/9bucuk.png';
import s3 from '../img/logo/dogus.jpeg';
import s4 from '../img/urla-enginar.png';
import s5 from '../img/logo/jojo-beach.png';
import s6 from '../img/logo/bisan.png';
import s7 from '../img/logo/TRANCHE .jpg';
import s8 from '../img/logo/bmw.png';
import s10 from '../img/logo/deca.jpeg';
import s12 from '../img/logo/egesistem.gif';
import s16 from '../img/logo/kusadasi-yat.jpeg';
import s18 from '../img/logo/lucky.png';
import s19 from '../img/logo/mado.png';
import s20 from '../img/logo/piza-rucola.png';
import s21 from '../img/logo/port-yelken.jpeg';
import s23 from '../img/logo/tnr-hotel.png';
import s25 from '../img/logo/Unique.jpg';
import s30 from '../img/logo/swiss-logo.jpeg';
import s31 from '../img/logo/qlusive.png';
import s32 from '../img/logo/qua.png';
import s33 from '../img/logo/330.jpg';
import s34 from '../img/logo/alacati-kafasi.jpg';
import s35 from '../img/logo/casa-mimas.jpg';
import s36 from '../img/logo/cercis-murat.jpeg';
import s37 from '../img/logo/opel.png';
import s38 from '../img/logo/BWA .png';
import s39 from '../img/logo/bahcesehir.png';
import s40 from '../img/logo/biblos.png';
import s41 from '../img/logo/emre-kara.png';
import s42 from '../img/logo/foca.png';
import s43 from '../img/logo/kusadasi.png';
import s44 from '../img/logo/lucky.jpg';
import s45 from '../img/logo/bornovakolejilogo.jpg';
import s46 from '../img/logo/fethiye.jpeg';
import s47 from '../img/logo/tugce.jpeg';
import s48 from '../img/logo/balcova.jpeg';
import sKempinski from '../img/logo/kempinski.png';

function RefSlider() {
    const { t } = useTranslation();

    // All reference logos
    const allLogos = [
        sKempinski, s31, s32, s30, s25, s33, s34, s18, s35,
        s2, s3, s10, s5, s7, s6, s8, s37,
        s36, s38, s39, s40, s41, s42, s43, s44,
        s12, s16, s19, s20, s21, s23, s4,
        s45, s46, s47, s48,
    ];

    return (
        <section className="bg-klever-primary section-padding border-t border-klever-border/10 transition-colors duration-300 scroll-mt-16" id="ref">
            <div className="container-max px-5 md:px-8 lg:px-20">
                {/* Section Header */}
                <div className="flex items-center gap-6 mb-16">
                    <div className="h-[1px] flex-1 bg-klever-border/10"></div>
                    <h2 className="text-[11px] uppercase tracking-[0.2em] text-klever-text-muted font-medium">
                        {t("ref.head")}
                    </h2>
                    <div className="h-[1px] flex-1 bg-klever-border/10"></div>
                </div>

                {/* Logo Grid */}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-[1px] bg-klever-border/10">
                    {allLogos.map((logo, index) => (
                        <div
                            key={index}
                            className="group bg-klever-surface/80 hover:bg-klever-surface transition-all duration-500 flex items-center justify-center p-6 sm:p-5 lg:p-6 aspect-square"
                        >
                            <img
                                src={logo}
                                alt=""
                                role="presentation"
                                className="max-h-14 sm:max-h-10 lg:max-h-12 w-auto object-contain grayscale opacity-60 dark:opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 contrast-125"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default RefSlider;