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
            className="w-full h-screen bg-cover bg-no-repeat bg-center bg-fit hidden md:block"
            style={{
                backgroundImage: `url(${bg})`,
                backgroundPositionY: offset * 0.5, // Adjust for parallax speed
            }}
        >
            <img src={klever} alt="Image" className=" right-[25vw] h-[400px] absolute top-1/2  -translate-y-1/2" />
            
        </div>
        <div className='w-full h-[30vh] bg-web-100 md:hidden'>
            asdasd
        </div>
        </>
    )
}

export default HeroSection