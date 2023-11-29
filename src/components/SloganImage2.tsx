
import { useTranslation } from 'react-i18next';
import s1 from '../img/slogan1.jpg'
function SloganImage2() {
  const { t } = useTranslation();
  return (
      <div className="relative lg-max:flex-col-reverse flex items-center justify-center">
          <div className="w-1/2 p-4 relative lg-max:w-full flex gap-4 flex-col  lg-max:p-4 lg-max:text-center text-web-300">
        <p className="text-3xl font-semibold font-menu">{t("slogan.s2.message")}</p>
        <p className='font-thin text-sm text-justify lg:w-[40vw]'>{t("slogan.s2.alt")}</p>

          </div>
          <div className="w-1/2 lg-max:w-full">
              <img src={s1} alt="Image" className="w-full h-auto rounded-none" />
        <div className="absolute top-0 left-[46vw] h-full w-[8vw] bg-web-200 border-l-web-300 border-l-[1vw]  transform -skew-x-12 lg-max:hidden"></div>
          </div>
    </div>
  )
}

export default SloganImage2