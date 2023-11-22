
import { Pagination, Navigation, Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide,  } from 'swiper/react'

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
import s9 from '../img/logo/balcova.jpeg'
import s10 from '../img/logo/bornovakolejilogo.jpg'
import s11 from '../img/logo/cercis-murat.jpeg'
import s12 from '../img/logo/egesistem.gif'
import s13 from '../img/logo/emre-kara.png'
import s14 from '../img/logo/fethiye.jpeg'
import s15 from '../img/logo/foca.png'
import s16 from '../img/logo/kusadasi-yat.jpeg'
import s17 from '../img/logo/kusadasi.png'
import s18 from '../img/logo/lucky.jpeg'
import s19 from '../img/logo/mado.png'
import s20 from '../img/logo/piza-rucola.png'
import s21 from '../img/logo/port-yelken.jpeg'
import s22 from '../img/logo/seferihisar.png'
import s23 from '../img/logo/tnr-hotel.jpeg'
import s24 from '../img/logo/tugce.jpeg'

import { LazyLoadImage } from 'react-lazy-load-image-component';


function RefSlider() {
    const slides = [s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
    const slidesPerView = window.innerWidth > 960 ? 5 : 3;
    return (
        <div className='w-max-[1200px] flex flex-col h-[500px] mt-10 -z-3' id='ref'>
            <h2 className='px-5 font-menu text-3xl text-web-300 font-bold'>Referanslar</h2>
            <Swiper
                slidesPerView={slidesPerView}
                spaceBetween={10}
                loop  ={true}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Pagination, Navigation, Autoplay]}
                autoplay={{
                    delay: 500,
                    disableOnInteraction: false,

                }}

                className="w-full h-[30vh] p-5"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide className='bg-white' ><LazyLoadImage
                        src={slide}
                        alt={`${index} ${slide}`}
                        className="h-full w-full object-scale-down"
                    /></SwiperSlide>
                ))}


            </Swiper>
            <h2 className='px-5 font-menu text-3xl text-web-300 font-bold'>Başkalarının Deneyimleri, Size İlham Olabilir.</h2>
            <p className='font-thin px-8 text-justify font-web-300 pt-3'>Başkalarının giyim serüvenleri, tarz arayışları ve özel tasarım deneyimleri, size ilham verebilir. Her müşterimizin hikayesi, kendi benzersizliği ve stil yolculuğuyla dolu. Onların deneyimleri, sizin için özel tasarım dünyasına adım atarken, tarzınızı keşfetmeniz ve ifade etmeniz için bir kaynak olabilir. Kendi moda hikayenizi yazmaya başlamak için bu ilham verici referanslarla tanışın.</p>
        </div>
    )
}

export default RefSlider