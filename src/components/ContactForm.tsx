import  { ReCAPTCHA }  from "react-google-recaptcha"
import { useTranslation } from "react-i18next";

function ContactForm() {
    const siteKey = import.meta.env.VITE_REACT_APP_SITE_KEY
    const { t } = useTranslation();
  return (
      <section className="bg-web-50 " id="contact">
          <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
              <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-center font-menu text-web-300 dark:text-white">{t("contact.head")}</h2>
              <p className="mb-8 lg:mb-16 font-thin text-justify text-web-300 dark:text-gray-400 ">{t("contact.alt")}</p>
              <form action="" className="space-y-8">
                  <div>
                      <label className="block mb-2 text-sm font-medium text-web-300">{t("contact.mail")}</label>
                      <input type="email" id="email" className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder={t("contact.mailAlt")} required />
                  </div>
                  <div>
                      <label className="block mb-2 text-sm font-medium text-web-300">{t("contact.subject")}</label>
                      <input type="text" id="subject" className="block p-3 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder={t("contact.subjectAlt")} required />
                  </div>
                  <div className="sm:col-span-2">
                      <label className="block mb-2 text-sm font-medium text-web-300">{t("contact.message")}</label>
                      <textarea id="message" rows={6} className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder={t("contact.messageAlt")}></textarea>
                  </div>
                 
                  <button type="submit" className="py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-web-300 sm:w-fit hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">Gönder</button>
              </form>
              <ReCAPTCHA
                  sitekey={siteKey}
                  size="compact"

              />
          </div>
      </section>
  )
}

export default ContactForm