
import { Carousel } from "@material-tailwind/react";
import s1 from '../img/slide (1).jpg'
import s2 from '../img/slide (2).jpg'
import s3 from '../img/slide (3).jpg'
import s4 from '../img/slide (4).jpg'
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Navigation, EffectCube } from 'swiper/modules';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useState } from "react";


function ImageSlider() {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

    const handleThumbsSwiper = (swiper: SwiperType) => {
        if (swiper && swiper !== thumbsSwiper) {
            setThumbsSwiper(swiper);
        }
    };
    return (
        <div>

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
                pagination={true}
                modules={[Navigation, EffectCube]}
                autoplay={{
                    delay: 2500,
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

            </Swiper>

           
        </div >
    )
}

export default ImageSlider