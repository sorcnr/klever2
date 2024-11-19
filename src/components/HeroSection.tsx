import { useEffect, useState } from 'react';
import bg from '../img/main-klever.jpg';
import klever from '../img/klever-logo.png';

function HeroSection() {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const handleScroll = () => setOffset(window.scrollY);
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (
        <>
        <div
            className="w-full h-screen bg-cover bg-no-repeat bg-center bg-fixed hidden md:block"
            style={{
                backgroundImage: `url(${bg})`,
                 // Adjust for parallax speed
            }}
        >
            <p className=" left-[65vw] w-[30vw] absolute top-2/3 font-bold bg-gray-50 bg-opacity-50 rounded-xl font-menu text-4xl text-web-300">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <img src={klever} alt="Image" className=" right-[25vw] h-[400px] absolute top-1/2  -translate-y-1/2" />
            
        </div>
        <div className='w-full h-[30vh] bg-web-100 md:hidden'>
            asdasd
        </div>
        </>
    )
}

export default HeroSection