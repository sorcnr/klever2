
import mas1 from '../img/masonry (1).jpg'
import mas2 from '../img/masonry (2).jpg'
import mas3 from '../img/masonry (3).jpg'
import mas4 from '../img/masonry (4).jpg'
import mas5 from '../img/masonry (5).jpg'
import { LazyLoadImage } from "react-lazy-load-image-component";

function Products() {
    return (
        <div className='max-w-[1440px] h-auto m-auto py-16 px-4 grid lg:grid-cols-2 gap-4 bg-web-50' id='products'>
            <div className='grid grid-cols-2 grid-rows-6 h-[80vh]'> 
                <LazyLoadImage className='row-span-3 object-cover h-full w-full p-2' src={mas1} alt="" />
                <LazyLoadImage className='row-span-2 object-cover h-full w-full p-2' src={mas2} alt="" />
                <LazyLoadImage className='row-span-2 object-cover h-full w-full p-2' src={mas3} alt="" />
                <LazyLoadImage className='row-span-3 object-cover h-full w-full p-2' src={mas4} alt="" />
                <LazyLoadImage className='row-span-2 object-cover h-full w-full p-2' src={mas5} alt="" />
            </div>
            <div className='flex flex-col w-full justify-center lg:pr-5'>
                <h2 className='font-menu font-bold text-3xl md:text-5xl text-web-200'>Her Durumda Şık ve Güçlü</h2>
                <p className='font-medium my-6 pl-4 text-web-300'>Tarzınızı Her Durumda Konuşturun.</p>
                <p className='font-light text-justify pl-4 text-web-300'>Her durumda şıklığı ve gücü bir araya getiren tasarımlarımız, kendine güvenen ve stil sahibi bireyleri hedefler. Gündelik hayatın koşturmacasında, özel anlarda veya iş hayatında; giydiğinizde sadece şık değil, aynı zamanda güçlü hissetmenizi sağlıyoruz. Tarzınızı yansıtan parçalarımız, her durumda size özgüven ve zarafet katarken, güçlü duruşunuzla öne çıkmanıza olanak tanır. Unutulmaz bir izlenim bırakmak için her detayı özenle düşündük ve "Her Durumda Şık ve Güçlü" mottosuyla size özel koleksiyonlar oluşturduk.</p>
            </div>
        </div>
    )
}

export default Products