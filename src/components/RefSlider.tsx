
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cube';
import 'swiper/css/pagination';


import s1 from '../img/Biblos-Resort-Alacati.png'
import s2 from '../img/buca-bel.jpg'
import s3 from '../img/gbahce-bel.jpg'
import s4 from '../img/urla-enginar.png'
import { LazyLoadImage } from 'react-lazy-load-image-component';


function RefSlider() {
    return (
        <div className='w-max-[1200px] flex flex-col h-[500px] mt-10 -z-3' id='ref'>
            <h2 className='px-5 font-menu text-3xl text-web-300 font-bold'>Referanslar</h2>
        <Swiper
            slidesPerView={3}
            spaceBetween={10}
            pagination={{
                clickable: true,
            }}
            modules={[Pagination]}
                autoplay={{
                    delay: 1500,
                    disableOnInteraction: false,

                }}
            
            className="w-full h-[30vh] p-5"
        >
                <SwiperSlide className='bg-web-200'><LazyLoadImage
                    src={s1}
                    alt="image 1"
                    className="h-full w-full object-scale-down"
                /></SwiperSlide>
                <SwiperSlide className='bg-white' ><LazyLoadImage
                    src={s2}
                    alt="image 2"
                    className="h-full w-full object-scale-down"
                /></SwiperSlide>
                <SwiperSlide><LazyLoadImage
                    src={s3}
                    alt="image 3"
                    className="h-full w-full object-cover"
                /></SwiperSlide>
                <SwiperSlide className='bg-web-200'><LazyLoadImage
                    src={s4}
                    alt="image 4"
                    className="h-full w-full object-scale-down"
                /></SwiperSlide>
        </Swiper>
            <h2 className='px-5 font-menu text-3xl text-web-300 font-bold'>Başkalarının Deneyimleri, Size İlham Olabilir.</h2>
            <p className='font-thin px-8 text-justify font-web-300 pt-3'>Başkalarının giyim serüvenleri, tarz arayışları ve özel tasarım deneyimleri, size ilham verebilir. Her müşterimizin hikayesi, kendi benzersizliği ve stil yolculuğuyla dolu. Onların deneyimleri, sizin için özel tasarım dünyasına adım atarken, tarzınızı keşfetmeniz ve ifade etmeniz için bir kaynak olabilir. Kendi moda hikayenizi yazmaya başlamak için bu ilham verici referanslarla tanışın.</p>
        </div>
    )
}

export default RefSlider