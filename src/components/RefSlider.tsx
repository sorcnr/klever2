
import { Pagination, Navigation, Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide,  } from 'swiper/react'
import { useMediaQuery } from 'react-responsive';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

//import s1 from '../img/Biblos-Resort-Alacati.png'
import s2 from '../img/buca-bel.jpg'
import s3 from '../img/logo/opel.png'
import s4 from '../img/urla-enginar.png'
import s5 from '../img/logo/jojo-beach.png'
import s6 from '../img/logo/bisan.png'
import s7 from '../img/logo/TRANCHE .jpg'
import s8 from '../img/logo/bahcesehir.png'
import s9 from '../img/logo/balcova.png'
import s10 from '../img/logo/bornovakolejilogo.jpg'
import s11 from '../img/logo/cercis-murat.jpeg'
import s12 from '../img/logo/egesistem.gif'
import s13 from '../img/logo/emre-kara.png'
import s14 from '../img/logo/fethiye.png'
import s15 from '../img/logo/foca.png'
import s16 from '../img/logo/kusadasi-yat.jpeg'
import s17 from '../img/logo/kusadasi.png'
import s18 from '../img/logo/lucky.png'
import s19 from '../img/logo/mado.png'
import s20 from '../img/logo/piza-rucola.png'
import s21 from '../img/logo/port-yelken.jpeg'
import s22 from '../img/logo/seferihisar.png'
import s23 from '../img/logo/tnr-hotel.png'
import s24 from '../img/logo/tugce.jpeg'
import s25 from '../img/logo/Unique.jpg'
import s26 from '../img/logo/330.jpg'
import s27 from '../img/logo/alacati-kafasi.jpg'
import s28 from '../img/logo/lucky.jpg'
import s29 from '../img/logo/casa-mimas.jpg'
import s30 from '../img/logo/swiss-logo.jpeg'
import s31 from '../img/logo/qlusive.png'
import s32 from '../img/logo/qua.png'

import { LazyLoadImage } from 'react-lazy-load-image-component';
import { useTranslation } from 'react-i18next';


function RefSlider() {
    const slides = [s31,s32,s30,s25,s26,s27,s28,s29,s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, ];
    const slidesPerView = window.innerWidth > 960 ? 5 : 3;
    const { t } = useTranslation();
    const isMobile = useMediaQuery({ minWidth: 768 });
    return (
        <div className='w-max-[1200px] flex flex-col h-auto mt-10 -z-3' id='ref'>
            <h2 className='px-5 font-menu text-3xl text-web-300 font-bold'>{t("ref.head")}</h2>
            {isMobile && <Swiper
                slidesPerView={slidesPerView}
                spaceBetween={0}
                loop  ={true}
                
                navigation={true}
                modules={[Pagination, Navigation, Autoplay]}
                autoplay={{
                    delay: 1500,
                    disableOnInteraction: false,


                }}

                className="w-full  h-[30vh] p-5 "
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index} className='bg-white' ><LazyLoadImage
                        src={slide}
                        alt={`${index} ${slide}`}
                        className="h-full w-full object-scale-down "
                    /></SwiperSlide>
                ))}


            </Swiper>}
            
            <div className='flex flex-row flex-wrap justify-center items-center gap-4 bg-white w-[700px]} py-4 px-4 '>
            {slides.map((slide, index) => (
                <LazyLoadImage
                    src={slide}
                    alt={`${index} ${slide}`}
                    className=" lg:w-[9vh] w-[15vh] opacity-50 object-scale-down grayscale sepia-0 hover:grayscale-0 hover:opacity-100 hover:sepia-0 transition-all hover:scale-[1.2] hover:z-10"
                />
            ))}
            </div> 
            <h2 className='px-5 font-menu text-3xl text-web-300 font-bold'>{t("ref.message")}</h2>
            <p className='font-thin px-8 text-justify font-web-300 pt-3'>{t("ref.alt")}</p>
        </div>
    )
}

export default RefSlider