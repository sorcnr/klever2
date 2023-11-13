import React from 'react'
import s1 from '../img/slogan3.jpg'
function SloganImage3() {
  return (
      <div className="relative lg-max:flex-col flex items-center justify-center">
          {/* Image column */}
          <div className="w-1/2 lg-max:w-full">
              <img src={s1} alt="Image" className="w-full h-auto rounded-none" />
              <div className="absolute top-0 left-[46vw] h-full w-[75px]  bg-web-200 border-r-web-300 border-r-[10px]  transform -skew-x-12 lg-max:hidden"></div>
          </div>

          {/* Line with 75-degree angle using ::after */}
          <div className="w-1/2 p-4 relative lg-max:w-full flex gap-4 flex-col lg:pl-[10vw] lg-max:p-4 lg-max:text-center text-web-300">
              <p className="text-3xl font-semibold font-menu">Tasarımda Ustalık, Atölyemizin İmzasıdır.</p>
              <p className='font-thin text-sm text-justify'>Atölyemizin kalbinde yatan, tasarımda ustalığın izini sürebilirsiniz. Her bir terzi, el becerisi ve zanaatkarlığıyla öne çıkar, kumaşı sadece bir malzeme olmaktan çıkarır. İşte bu ustalık, her parçaya imza atan özel bir dokunuştur. Tasarım sürecimizdeki her adım, bir sanat eseri oluşturma yolundaki ustalığımızı yansıtır. Biz, sadece kıyafet değil, aynı zamanda tasarımın inceliklerini, detaylarını ve sanatını hissetmeniz için bir davetiye sunuyoruz. "Tasarımda Ustalık, Atölyemizin İmzasıdır" ilkesi, bizimle giyim dünyasında bir ustalık seviyesine adım atmanın bir ayrıcalık olduğunu belirtir.</p>

          </div>
      </div>
  )
}

export default SloganImage3