
import s1 from '../img/burcakyarin_a_group_of_tailors_working_on_a_project_in_a_minima_6f37e8ab-4683-4682-853a-e7a5346968cd.jpg'
function SloganImage1() {
  return (
      <div className="relative  flex lg-max:flex-col-reverse items-center justify-center">
          {/* Image column */}
          <div className="w-1/2 lg-max:w-full">
              <img src={s1} alt="Image" className="w-full h-auto rounded-none" />
              <div className="absolute top-0 left-[46vw] h-full w-[8vw] bg-web-200 border-r-web-300 border-r-[1vw] transform -skew-x-12 lg-max:hidden"></div>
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