import React from 'react'
import s1 from '../img/burcakyarin_Tailors_meticulously_creating_uniforms_in_a_retro-f_34809a56-6cd1-409b-9507-5cc7058865a4.jpg'
function SloganImage1() {
  return (
      <div className="relative lg-max:flex-col flex items-center justify-center">
          {/* Image column */}
          <div className="w-1/2 lg-max:w-full">
              <img src={s1} alt="Image" className="w-full h-auto rounded-none" />
              <div className="absolute top-0 left-[46vw] h-full w-[75px] bg-web-200 border-r-web-300 border-r-[10px] transform -skew-x-12 lg-max:hidden"></div>
          </div>

          {/* Line with 75-degree angle using ::after */}
          <div className="w-1/2 p-4 relative lg-max:w-full flex gap-4 flex-col lg:pl-[10vw] lg-max:p-4 lg-max:text-center text-web-300">
              <p className="text-3xl font-semibold font-menu capitalize">Dikişte sanat, kumaşta hikaye; her parça anlam taşır.</p>
              <p className='font-thin text-sm text-justify'>Her dikişte, sanatın izlerini taşıyan parçalarımızla kumaşın ötesine geçiyoruz. Her bir kumaşın dokusunda anlam bulan hikayeler, bizim özenle işlediğimiz detaylarla hayat buluyor. Bizce, giyim sadece bir stil değil, aynı zamanda duygu ve öykülerle dokunan bir sanat eseridir. Her parça, bir sanat eseri; her kumaş, bir hikaye anlatır. Bu, modayı sadece giyimden öte, bir yaşam tarzı ve ifade biçimi haline getirmemizin özüdür.</p>
              
          </div>
      </div>
  )
}

export default SloganImage1