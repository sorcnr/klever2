import { Typography } from "@material-tailwind/react"
import { useTranslation } from 'react-i18next'
import klever from '../img/klever-logo.png';

function InfoSection() {
    const {t} = useTranslation();

    return (
        <div className="bg-web-50 flex flex-col justify-center items-center pt-4 pb-7" id="info">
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

          

        </div>

    )
}

export default InfoSection