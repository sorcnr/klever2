import { Typography } from "@material-tailwind/react"


function InfoSection() {
    return (
        <div className="bg-web-50 flex flex-col justify-center items-center pt-4 pb-7" id="info">
            <div className="lg:w-10/12 w-11/12 h-auto flex flex-col gap-4 mt-14">
            <Typography variant="h1" className="text-web-200 text-left text-4xl font-menu">Hakkımızda</Typography>
                <Typography variant="lead" className="text-web-300 text-justify  ml-6 lg:ml-24 font-family">Personel giyim, okul üniformaları & kostümleri alanında on yılı aşkın süredir hizmet veren bir ekibiz. Tecrübemiz, özgün ve özel tasarımlar oluşturarak sektördeki yerimizi sağlamlaştırmamıza yardımcı oldu. Farklılık yaratarak, sadece giysi üretmiyor, aynı zamanda her bir parçanın özel bir hikayesi olduğuna inanıyoruz.</Typography>
                <Typography variant="paragraph" className="text-web-300 text-justify ml-6 lg:ml-24 font-light font-family">
                    Atölyemiz, geleneksel kıyafet üretimi yerine, alışılmışın dışında tasarımlar ve özel terzilik hizmetleri sunuyor. Uzman terzilerimiz, ölçüye göre kişiye özel kıyafetler üretmede uzmanlaşmıştır. Her detayı özenle işleyerek, müşterilerimizin isteklerini karşılayacak ve beklentilerini aşacak ürünler sunuyoruz.
                    <br /><br />Başarımız, sadece görsellikle sınırlı değil. Ürün kalitesine verdiğimiz önem ve çalışanların ihtiyaçlarına uygun kumaşlar ve modeller seçmemiz, ortaya çıkan ürünlerin sadece dış görünüşleriyle değil aynı zamanda işlevsellikleriyle de öne çıkmasını sağlıyor.
                    <br /><br />Markalara ve bireylere özel tasarımlarımızla, her bir kişi veya firma için özel anlam taşıyan giysi koleksiyonları oluşturuyoruz. Sunduğumuz ürünlerin, çalışanların rahatlığını, güvenini ve performansını artırmaya yönelik olduğuna inanıyoruz.
                    <br /><br />Bizler, sadece kıyafet üreticisi değil, aynı zamanda insanların hayatlarını ve işlerini olumlu yönde etkileyecek giysi tasarımlarını hayata geçiren bir ekibiz. Her detayda özgünlüğe ve kaliteye odaklanarak, sektördeki yerimizi güçlendiriyor ve müşterilerimize en iyi hizmeti sunmaya devam ediyoruz.

                </Typography>
                
            </div>

          

        </div>

    )
}

export default InfoSection