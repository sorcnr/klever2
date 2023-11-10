
import { Carousel } from "@material-tailwind/react";
import s1 from '../img/slide (1).png'
import s2 from '../img/slide (2).png'
import s3 from '../img/slide (3).png'
import s4 from '../img/slide (4).png'
import { LazyLoadImage } from "react-lazy-load-image-component";

function ImageSlider() {
    return (
        <Carousel transition={{ duration: 1 }} className=""
            navigation={({ setActiveIndex, activeIndex, length }) => (
                <div className="absolute bottom-4 left-2/4 z-50 flex -translate-x-2/4 gap-2">
                    {new Array(length).fill("").map((_, i) => (
                        <span
                            key={i}
                            className={`block h-1 cursor-pointer rounded-2xl transition-all content-[''] ${activeIndex === i ? "w-8 bg-web-50" : "w-4 bg-white/50"
                                }`}
                            onClick={() => setActiveIndex(i)}
                        />
                    ))} </div>
            )}
        >
            <LazyLoadImage
                src={s1}
                alt="image 1"
                className="h-full w-full object-cover"
            />
            <LazyLoadImage
                src={s2}
                alt="image 2"
                className="h-full w-full object-cover"
            />
            <LazyLoadImage
                src={s3}
                alt="image 3"
                className="h-full w-full object-cover"
            />
            <LazyLoadImage
                src={s4}
                alt="image 4"
                className="h-full w-full object-cover"
            />

        </Carousel>
    )
}

export default ImageSlider