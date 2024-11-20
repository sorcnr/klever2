
import bg from '../img/main-klever.jpg';
import klever from '../img/klever-logo.png';

function HeroSection() {
    

   
    return (
        <>
            <div
                className="w-full h-screen bg-cover bg-no-repeat bg-center bg-fixed hidden md:block hero-section"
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
            <div className="header md:hidden">
                <h1>Parallax using ViewTimeline</h1>
                <div className="background"></div>
            </div>
            
        </>
    )
}
export default HeroSection