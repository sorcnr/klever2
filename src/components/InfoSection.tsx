import { Typography } from "@material-tailwind/react"
import { useTranslation } from 'react-i18next'
import klever from '../img/klever-logo.png';
import burcu from '../img/burcu-avatar.jpg';
import burcak from '../img/burcak-avatar.jpg';
import cagil from '../img/cagil-avatar.jpg'
import { LazyLoadImage } from 'react-lazy-load-image-component';

function InfoSection() {
    const { t } = useTranslation();

    return (
        <div className="bg-web-50 flex flex-col justify-center items-center pt-4 pb-7 shadow-sm rounded-lg" id="info">
            <img src={klever} alt="Image" className="opacity-10 absolute not-selectable" style={{
                pointerEvents: "none",
                userSelect: "none"
            }} />
            <div className="lg:w-10/12 w-11/12 h-auto flex flex-col gap-4 mt-14">
                <Typography variant="h1" className="text-web-200 text-left text-4xl font-menu">{t("Info.head")}</Typography>
                <Typography variant="lead" className="text-web-300 text-justify  ml-6 lg:ml-24 font-family">{t("Info.h2")}</Typography>
                <Typography variant="paragraph" className="text-web-300 text-justify ml-6 lg:ml-24 font-light font-family">
                    {t("Info.p1")}
                    <br /><br />{t("Info.p2")}
                    <br /><br />{t("Info.p3")}
                    <br /><br />{t("Info.p4")}

                </Typography>

            </div>
            <Typography variant="h1" className="text-web-200 text-left text-4xl font-menu mt-4 pt-4">Biz</Typography>
            <div className="flex flex-col lg:flex-row justify-center items-center gap-20 mt-10">
                <div>
                    <LazyLoadImage src={burcak} alt="Image" className="rounded-full h-52 w-52 mx-auto mt-10 border-web-200 border-4 grayscale" />
                    <Typography variant="h4" className="text-web-200 text-center mt-4 font-menu">Burçak Yarın</Typography>
                    <Typography variant="h6" className="text-web-200 text-center mt-4 font-menu">Founder & CEO</Typography>
                </div>

                <div>
                    <LazyLoadImage src={cagil} alt="Image" className="rounded-full h-52 w-52 mx-auto mt-10 border-web-200 border-4 grayscale" />
                    <Typography variant="h4" className="text-web-200 text-center mt-4 font-menu">Çağıl Çınar</Typography>
                    <Typography variant="h6" className="text-web-200 text-center mt-4 font-menu">CTO</Typography>
                </div>
                <div>
                    <LazyLoadImage src={burcu} alt="Image" className="rounded-full h-52 w-52 mx-auto mt-10 border-web-200 border-4 grayscale" />
                    <Typography variant="h4" className="text-web-200 text-center mt-4 font-menu">Burcu Yarın</Typography>
                    <Typography variant="h6" className="text-web-200 text-center mt-4 font-menu">CMO</Typography>
                </div>

            </div>


        </div>

    )
}

export default InfoSection