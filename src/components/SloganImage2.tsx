import React from 'react'
import s1 from '../img/slogan1.jpg'
function SloganImage2() {
  return (
      <div className="relative lg-max:flex-col-reverse flex items-center justify-center">
          <div className="w-1/2 p-4 relative lg-max:w-full flex gap-4 flex-col  lg-max:p-4 lg-max:text-center text-web-300">
              <p className="text-3xl font-semibold font-menu">Her Dikişte, Deneyimle Dokunan Özel Tasarımlar.</p>
              <p className='font-thin text-sm text-justify lg:w-[40vw]'>Atölyemizdeki her dikiş, ustalığın ve özenin izini taşır. Terzilerimiz, kumaşla buluşurken sadece iğne ve iplik değil, aynı zamanda bir deneyimin içine dalışı temsil eder. Her parça, el işçiliğinin ve tasarımın birleşimiyle özgünlük kazanır. Kumaşın yumuşak dokusu ve dikişlerin inceliği, sizi giydiğiniz her an özel kılacak detaylardır. "Her Dikişte, Deneyimle Dokunan Özel Tasarımlar" anlayışımız, giyimde sanatın ve zanaatin bir araya geldiği bir yolculuğa davet eder.</p>

          </div>
          <div className="w-1/2 lg-max:w-full">
              <img src={s1} alt="Image" className="w-full h-auto rounded-none" />
              <div className="absolute top-0 left-[46vw] h-full w-[75px] bg-web-200 border-l-web-300 border-l-[10px]  transform -skew-x-12 lg-max:hidden"></div>
          </div>
    </div>
  )
}

export default SloganImage2