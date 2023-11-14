

function ContactForm() {
  return (
      <section className="bg-web-50 " id="contact">
          <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
              <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-center font-menu text-web-300 dark:text-white">Bize Ulaşın!</h2>
              <p className="mb-8 lg:mb-16 font-thin text-center text-web-300 dark:text-gray-400 ">Sizi dinlemek ve sizin için özel tasarımlar hayata geçirmek için buradayız. İletişim formumuz aracılığıyla bize ulaşın ve isteklerinizi bizimle paylaşın. Her bir talebiniz, özel bir ilgiyle karşılanacak ve sizin için en uygun giyim çözümleriyle buluşturulacaktır. Bizimle iletişime geçin, tarzınıza ve ihtiyaçlarınıza uygun giyim deneyimine adım atın.</p>
              <form action="#" className="space-y-8">
                  <div>
                      <label  className="block mb-2 text-sm font-medium text-web-300">E-mail Adresi</label>
                      <input type="email" id="email" className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder="isim@burcha.co" required />
                  </div>
                  <div>
                      <label  className="block mb-2 text-sm font-medium text-web-300">Konu</label>
                      <input type="text" id="subject" className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder="Nasıl yardımcı olabiliriz ?" required />
                  </div>
                  <div className="sm:col-span-2">
                      <label className="block mb-2 text-sm font-medium text-web-300">Mesaj</label>
                      <textarea id="message" rows={6} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder="Mesaj bırakın ..."></textarea>
                  </div>
                  <button type="submit" className="py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-web-300 sm:w-fit hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">Gönder</button>
              </form>
          </div>
      </section>
  )
}

export default ContactForm