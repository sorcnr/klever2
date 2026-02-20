import { Typography } from "@material-tailwind/react";
import { useTranslation } from 'react-i18next';
import banner from '../img/klever-zevq-banner.jpg'; // Adjust path if necessary, assuming it is in src/img

function ZevqTeaser() {
    const { t } = useTranslation();

    return (
         <div className="bg-web-50 flex flex-col justify-center items-center py-16 shadow-sm rounded-lg" id="zevq">
            <div className="lg:w-10/12 w-11/12 flex flex-col items-center gap-8">

                {/* Image Section */}
                <div className="w-full relative shadow-xl overflow-hidden rounded-xl">
                    <img
                        src={banner}
                        alt="ZEVQ Collection"
                        className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                    {/* Overlay for better text readability if we wanted text on image, but we'll stick to text below/above for cleaner look as per design patterns in Products.tsx */}
                </div>

                {/* Text Section */}
                <div className="flex flex-col gap-6 text-center max-w-4xl px-4 mt-4">
                    <Typography variant="h2" className="text-web-200 text-3xl md:text-4xl lg:text-5xl font-menu tracking-wider">
                        {t("Zevq.head")}
                    </Typography>
                    {/* Decorative divider */}
                    <div className="w-24 h-1 bg-web-200 mx-auto opacity-50"></div>

                    <Typography variant="paragraph" className="text-web-300 text-lg md:text-xl font-light font-family leading-relaxed">
                        {t("Zevq.body")}
                    </Typography>

                    <a href="https://zevq.co.uk" target="_blank" rel="noopener noreferrer" className="py-3 px-8 text-sm font-medium text-center text-white rounded-lg bg-web-300 hover:bg-web-200 transition-colors duration-300 shadow-md">
                        {t("Zevq.button")}
                    </a>
                </div>

            </div>
        </div>
    );
}

export default ZevqTeaser;
