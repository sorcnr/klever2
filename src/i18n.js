import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import global_tr from "./translations/tr/global.json";
import global_en from "./translations/en/global.json";
import global_es from "./translations/es/global.json";
import global_de from "./translations/de/global.json";
import global_ru from "./translations/ru/global.json";

import global_ar from "./translations/ar/global.json";

i18n
    // detect user language
    // learn more: https://github.com/i18next/i18next-browser-languageDetector
    .use(LanguageDetector)
    // pass the i18n instance to react-i18next.
    .use(initReactI18next)
    // init i18next
    // for all options read: https://www.i18next.com/overview/configuration-options
    .init({
        debug: false,
        fallbackLng: 'en',
        detection: {
            order: ['localStorage', 'cookie'],
            caches: ['localStorage'],
            lookupLocalStorage: 'i18nextLng',
        },
        interpolation: {
            escapeValue: false, // not needed for react as it escapes by default
        },
        returnObjects: true,
        resources: {
            en: {translation: global_en},
            tr: {translation: global_tr},
            es: { translation: global_es },
            de: { translation: global_de },
            ru: { translation: global_ru },
            ar: { translation: global_ar },
        }
    });

i18n.on('languageChanged', (lng) => {
    document.documentElement.lang = lng;
    document.documentElement.dir = i18n.dir(lng);
});

export default i18n;