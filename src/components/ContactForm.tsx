import { useRef, useState } from "react";
import  ReCAPTCHA   from "react-google-recaptcha"
import { useTranslation } from "react-i18next";
import emailjs from '@emailjs/browser';

function ContactForm() {
    const siteKey = import.meta.env.VITE_REACT_APP_SITE_KEY
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [capActivated, setCapActivated] = useState(false);
    const { t } = useTranslation();
    const form = useRef<HTMLFormElement>(null);
    const closeModal = () => {
        setIsModalOpen(false);
    };
    const sendEmail = (e: { preventDefault: () => void; })=>{
        e.preventDefault()
        
        if (form.current && capActivated) {
            emailjs
                .sendForm(
                    import.meta.env.VITE_EMAILJS_SERVICE_ID,
                    import.meta.env.VITE_EMAILJS_TEMP_ID,
                    form.current,
                    import.meta.env.VITE_EMAILJS_API_KEY
                )
                .then(
                    (result) => {
                        console.log(result.text);
                        setIsModalOpen(true); // Open the modal upon successful submission
                        // Reset the form after successful submission
                        form.current?.reset();
                    },
                    (error) => {
                        console.log(error.text);
                    }
                );
        }
    }
    function handleCaptcha(): void {
        setCapActivated(true)
    }

  return (
      <section className="bg-web-50 " id="contact">
          <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
              <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-center font-menu text-web-300 dark:text-white">{t("contact.head")}</h2>
              <p className="mb-8 lg:mb-16 font-thin text-justify text-web-300 dark:text-gray-400 ">{t("contact.alt")}</p>
              <form ref={form} onSubmit={sendEmail} className="space-y-8">
                  <div>
                      <label className="block mb-2 text-sm font-medium text-web-300">{t("contact.mail")}</label>
                      <input type="email" name="user_email" className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder={t("contact.mailAlt")} required />
                  </div>
                  <div>
                      <label className="block mb-2 text-sm font-medium text-web-300">{t("contact.subject")}</label>
                      <input type="text" name="user_subject" className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder={t("contact.subjectAlt")} required />
                  </div>
                  <div className="sm:col-span-2">
                      <label className="block mb-2 text-sm font-medium text-web-300">{t("contact.message")}</label>
                      <textarea name="message" rows={6} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder={t("contact.messageAlt")}></textarea>
                  </div>
                  <ReCAPTCHA
                      sitekey={siteKey}
                    onChange={handleCaptcha}

                  />
                  <button type="submit" className=" py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-web-300 sm:w-fit hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">{t("contact.send")}</button>
                  
              </form>
              
              {/* Modal */}
              {isModalOpen && (
                  <div className="fixed  inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none">
                      <div className="relative w-[70vw]  max-w-md mx-auto my-6">
                          {/* Modal content */}
                          <div className="relative flex flex-col w-full bg-white border-2 border-primary-500 rounded-lg shadow-lg">
                              <button
                                  onClick={closeModal}
                                  className="absolute top-0 right-0 mt-4 mr-4 text-primary-500 cursor-pointer focus:outline-none"
                              >
                                  <svg
                                      className="w-6 h-6"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                      xmlns="http://www.w3.org/2000/svg"
                                  >
                                      <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth="2"
                                          d="M6 18L18 6M6 6l12 12"
                                      ></path>
                                  </svg>
                              </button>
                              <div className="p-6">
                                  <p className="text-lg font-semibold text-web-300">
                                      {t("contact.modalTitle")}
                                  </p>
                                  <p className="mt-2 text-sm text-web-300/60">
                                      {t("contact.modalMessage")}
                                  </p>
                              </div>
                          </div>
                      </div>
                  </div>
              )}
          </div>
          
      </section>
  )
}

export default ContactForm