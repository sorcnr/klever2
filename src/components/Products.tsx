import  { useState } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';


import Modal from 'react-modal';

import mas1 from '../img/masonry (1).jpg';
import mas2 from '../img/masonry (2).jpg';
import mas3 from '../img/masonry (3).jpg';
import mas4 from '../img/masonry (4).jpg';
import mas5 from '../img/masonry (5).jpg';

Modal.setAppElement('#root'); // Set the root element for accessibility


function Products() {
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
        <div className='max-w-[1440px] h-[auto] m-auto py-16 px-1 lg:px-4 grid lg:grid-cols-2 gap-4 bg-web-50' id='products'>
            <div className='flex items-center  justify-center sm:flex-row flex-col flex-wrap'>
                {images.map((image, index) => (
                    <div key={index} className={`${index %2 === 1 ? 'sm:w-[20vw]' : 'sm:w-[calc(20vw_*_0.66)]'} sm:h-[20vw]  object-fill  `}>
                        
                        <LazyLoadImage
                            key={index} 
                            className={`object-cover h-[100%]  w-full p-2 cursor-pointer  `}
                            src={image}
                            alt=''
                            onClick={() => openModal(image)}
                            onLoad={() => setModalIsOpen(false)}
                        />
                    </div>
                ))}
            </div>
            <div className='flex flex-col w-full justify-center gap-4 lg:pr-5'>
                <h2 className='font-menu font-bold text-4xl md:text-5xl text-web-200'>Şık ve Güçlü</h2>
                <p className='font-medium my-6 pl-4 text-web-300'>Tarzınızı Her Durumda Konuşturun.</p>
                <p className='font-light text-justify pl-4 text-web-300'>
                    Her durumda şıklığı ve gücü bir araya getiren tasarımlarımız, kendine güvenen ve stil sahibi bireyleri hedefler.
                    Gündelik hayatın koşturmacasında, özel anlarda veya iş hayatında; giydiğinizde sadece şık değil, aynı zamanda güçlü
                    hissetmenizi sağlıyoruz. Tarzınızı yansıtan parçalarımız, her durumda size özgüven ve zarafet katarken, güçlü
                    duruşunuzla öne çıkmanıza olanak tanır. Unutulmaz bir izlenim bırakmak için her detayı özenle düşündük ve "Her
                    Durumda Şık ve Güçlü" mottosuyla size özel koleksiyonlar oluşturduk.
                </p>
            </div>

            {/* Modal for fullscreen image */}
            <Modal isOpen={modalIsOpen} onRequestClose={closeModal} contentLabel='Fullscreen Image Modal' className="bg-web-50  g-modal">
                {selectedImage && (
                    <LazyLoadImage
                        className='object-contain max-h-full max-w-full cursor-pointer'
                        src={selectedImage}
                        alt=''
                        onClick={closeModal}
                    />
                )}
            </Modal>
        </div>
    );
}

export default Products;
