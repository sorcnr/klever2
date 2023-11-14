

import s1 from '../img/slide (1).jpg'
import s2 from '../img/slide (2).jpg'
import s3 from '../img/slide (3).jpg'
import s4 from '../img/slide (4).jpg'
import s5 from '../img/slide (5).jpg'
import s6 from '../img/slide (6).jpg'
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Navigation, EffectCube } from 'swiper/modules';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import 'swiper/css/navigation';



function ImageSlider() {




    return (
        <div className='-z-3'>

            <Swiper
                loop={true}
                navigation={true}
                effect={'cube'}
                grabCursor={true}
                cubeEffect={{
                    shadow: true,
                    slideShadows: true,
                    shadowOffset: 20,
                    shadowScale: 0.94,
                }}

                modules={[Navigation, EffectCube]}
                autoplay={{
                    delay: 1500,
                    disableOnInteraction: false,
                }}
                className="bg-web-50 w-full"
            >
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