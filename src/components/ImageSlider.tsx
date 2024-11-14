

import s1 from '../img/main-klever.jpg'
import s2 from '../img/slide (2).jpg'
import s3 from '../img/slide (3).jpg'
import s4 from '../img/slide (4).jpg'
import s5 from '../img/slide (5).jpg'
import s6 from '../img/slide (6).jpg'
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Navigation, EffectFade, Autoplay } from 'swiper/modules';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { motion } from "framer-motion";


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
import { useTranslation } from 'react-i18next'



function ImageSlider() {


    const { t } = useTranslation();

    return (
        <div className='-z-3'>

            <Swiper
                loop={true}
                navigation={false}

                grabCursor={true}

                effect='fade'
                fadeEffect={{
                    crossFade: true

                }}
                modules={[Navigation, EffectFade, Autoplay]}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}

                className="bg-web-50 w-full max-w-6xl lg:mt-5 lg:rounded-3xl lg:drop-shadow-lg h-[80%] lg:mb-2"
            >
                <motion.h1 className='absolute  ml-1 px-2  capitalize bottom-[2vh] lg:text-5xl lg:bottom-[10vh] font-menu text-xl px-1 text-web-50  z-10 bg-web-300/40'
                    initial={{
                        x: "-100vw",
                        opacity: 0
                    }}
                    animate={{
                        x: "0",
                        opacity: 1
                    }}
                    transition={{ 
                        type: "spring",
                        duration: 2,
                        x: { duration: 1 }
                    }}
                >{t("hero")}</motion.h1>
                <SwiperSlide><LazyLoadImage
                    src={s1}
                    alt="image 1"
                    className="h-full w-full object-cover"
                /></SwiperSlide>
                <SwiperSlide><LazyLoadImage
                    src={s2}
                    alt="image 2"
                    className="h-full w-full object-cover"
                /></SwiperSlide>
                <SwiperSlide><LazyLoadImage
                    src={s3}
                    alt="image 3"
                    className="h-full w-full object-cover"
                /></SwiperSlide>
                <SwiperSlide><LazyLoadImage
                    src={s4}
                    alt="image 4"
                    className="h-full w-full object-cover"
                /></SwiperSlide>
                <SwiperSlide><LazyLoadImage
                    src={s5}
                    alt="image 5"
                    className="h-full w-full object-cover"
                /></SwiperSlide>
                <SwiperSlide><LazyLoadImage
                    src={s6}
                    alt="image 6"
                    className="h-full w-full object-cover"
                /></SwiperSlide>

            </Swiper>


        </div >
    )
}

export default ImageSlider