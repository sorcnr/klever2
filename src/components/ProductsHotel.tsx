import {  useState } from 'react';
import Modal from 'react-modal';
import { LazyLoadImage } from 'react-lazy-load-image-component';

import mas1 from '../img/otel (1).jpg';
import mas2 from '../img/otel (2).jpg';
import mas3 from '../img/otel (3).jpg';
import mas4 from '../img/otel (4).jpg';
import mas5 from '../img/otel (5).jpg';

Modal.setAppElement('#root'); // Set the root element for accessibility


function ProductsHotel() {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
  

    const openModal = (image: string) => {
        setSelectedImage(image);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setSelectedImage(null);
        setModalIsOpen(false);
    };

    const images = [mas1, mas2, mas3, mas4, mas5];

    return (
        <div className='max-w-[1440px] h-auto m-auto py-16 px-4 flex flex-col-reverse lg:flex-row   gap-4 bg-web-50'>
            {/* ... your existing content */}
            <div className='flex flex-col w-full justify-center pr-2 lg:pr-5 lg:w-1/2' >
                <h2 className='font-menu font-bold text-4xl md:text-5xl text-web-200'>Rahatlığı ve Zarafeti Buluşturan Otel Tekstili</h2>
                <p className='font-medium my-6 pl-4 text-web-300'>Siz Misafirlerinizle İyi Bir İlk İzlenim Bırakın, Biz Tekstilin Zarafetini Taşıyoruz.</p>
                <p className='font-light text-justify pl-4 text-web-300'>Otelinizin konforunu ve estetiğini en üst seviyeye çıkarmak için buradayız. Her bir dikişimizde konuklarınıza hoş bir atmosfer sunmak, özel tasarımlarımızın temel amacıdır. Yatak örtüleri, havlu setleri ve diğer tekstil ürünlerimizde yüksek kalite ve şıklık, konuklarınıza unutulmaz bir deneyim yaşatmaya yönelik önceliklerimizdendir. Biz, otel tekstili dünyasında rahatlığı ve zarafeti bir araya getirerek, konuklarınızın kalmaktan keyif alacakları bir ortam oluşturmanıza yardımcı oluyoruz.</p>
            </div>
            <div className='grid grid-rows-2 grid-cols-1 w-full lg:w-1/2'>
                <div className='grid sm:grid-cols-2 grid-cols-1'>
                    {images.slice(0, 2).map((image, index) => (
                        <div key={index} className='relative text-center justify-center flex'>
                            
                            <LazyLoadImage
                                className='object-cover h-full w-full p-2 cursor-pointer'
                                src={image}
                                alt=''
                                
                                onClick={() => openModal(image)}
                                onLoad={() => {setModalIsOpen(false); }}
                            />
                        </div>
                    ))}
                </div>
                <div className='grid sm:grid-cols-3 grid-cols-1'>
                    {images.slice(2, 5).map((image, index) => (
                        <div key={index} className='relative'>
                            
                            <LazyLoadImage
                                className='object-cover h-full w-full p-2 cursor-pointer'
                                src={image}
                                alt=''
                                onClick={() => openModal(image)}
                                onLoad={() => setModalIsOpen(false)}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal for fullscreen image */}
            <Modal isOpen={modalIsOpen} onRequestClose={closeModal} contentLabel='Fullscreen Image Modal' className="bg-web-50 w-[80vw] g-modal z-10 rounded-xl">
                {selectedImage && (
                    <LazyLoadImage
                        className='object-contain max-h-full max-w-full cursor-pointer z-10 rounded-xl'
                        src={selectedImage}
                        alt=''
                        onClick={closeModal}
                    />
                )}
            </Modal>
        </div>
    );
}

export default ProductsHotel;
