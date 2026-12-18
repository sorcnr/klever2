import { siteCopy } from "../lib/siteCopy";
import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import { useTranslation } from "react-i18next";
import emailjs from '@emailjs/browser';
import { useTheme } from "../context/ThemeContext";

function ContactForm() {
    const siteKey = import.meta.env.VITE_REACT_APP_SITE_KEY;
    const [step, setStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [capActivated, setCapActivated] = useState(false);
    const [sector, setSector] = useState('otel');
    const [productType, setProductType] = useState('mix');
    const [quantity, setQuantity] = useState(50);
    const [params] = useSearchParams();
    const [message, setMessage] = useState(() => (params.get("product") || "").slice(0, 250));
    const [sending, setSending] = useState(false);
    const [sendFailed, setSendFailed] = useState(false);
    const { t, i18n } = useTranslation();
    const copy = siteCopy(i18n.resolvedLanguage || i18n.language);
    const productOptions = ['mix', 'uniform', 'textile', 'custom'];
    const { theme } = useTheme();
    const form = useRef<HTMLFormElement>(null);

    const steps = [
        { id: 1, title: t("form_wizard.steps.sector") },
        { id: 2, title: t("form_wizard.steps.product") },
        { id: 3, title: t("form_wizard.steps.details") },
        { id: 4, title: t("form_wizard.steps.contact") }
    ];

    const sectors = [
        { id: 'otel', label: t("sectors_home.items.otel.title"), desc: t("sectors_home.items.otel.desc") },
        { id: 'dining', label: t("sectors_home.items.dining.title"), desc: t("sectors_home.items.dining.desc") },
        { id: 'spa', label: t("sectors_home.items.spa.title"), desc: t("sectors_home.items.spa.desc") },
        { id: 'aviation', label: t("sectors_home.items.aviation.title"), desc: t("sectors_home.items.aviation.desc") },
        { id: 'corp', label: t("sectors_home.items.corp.title"), desc: t("sectors_home.items.corp.desc") },
        { id: 'health', label: t("sectors_home.items.health.title"), desc: t("sectors_home.items.health.desc") }
    ];

    const sendEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        if (step !== 4 || !form.current || !capActivated || sending) return;
        setSending(true);
        setSendFailed(false);
        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMP_ID,
                form.current,
                import.meta.env.VITE_EMAILJS_API_KEY
            );
            setIsSubmitted(true);
        } catch {
            setSendFailed(true);
        } finally {
            setSending(false);
        }
    };

    return (
        <section className="bg-klever-primary section-padding border-t border-klever-border/10 transition-colors duration-300 scroll-mt-16" id="contact">
            <div className="container-max max-w-[640px] mx-auto animate-in fade-in duration-700">
                {/* Step Indicator */}
                <div className="flex items-center justify-between mb-16 relative">
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-klever-border/10 -translate-y-1/2"></div>
                    {steps.map((s) => (
                        <div key={s.id} className="relative z-10 flex flex-col items-center gap-3">
                            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                step >= s.id ? 'bg-klever-gold-primary scale-125' : 'bg-klever-surface'
                            }`}></div>
                            <span className={`text-[10px] uppercase tracking-widest ${
                                step === s.id ? 'text-klever-text-primary' : 'text-klever-text-disabled'
                            }`}>
                                {s.title}
                            </span>
                        </div>
                    ))}
                </div>

                {!isSubmitted ? (
                    <form ref={form} onSubmit={sendEmail} className="min-h-[400px] flex flex-col">
                        {/* Step 1: Sektör */}
                        {step === 1 && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-xl font-serif text-klever-text-primary mb-8 border-l-2 border-klever-gold-primary pl-4">{t("form_wizard.questions.sector")}</h2>
                                <div className="grid grid-cols-2 gap-3">
                                    {sectors.map((sec) => (
                                        <label key={sec.id} className="cursor-pointer">
                                            <input type="radio" name="sector" value={sec.id} className="peer sr-only" checked={sector === sec.id} onChange={() => setSector(sec.id)} />
                                            <div className="p-5 border border-klever-border/15 bg-klever-surface peer-checked:border-klever-gold-primary peer-focus-visible:ring-2 peer-focus-visible:ring-klever-gold-primary transition-all hover:border-klever-gold-primary/50">
                                                <span className="text-[13px] font-medium text-klever-text-primary block mb-1">{sec.label}</span>
                                                <span className="text-[10px] text-klever-text-muted uppercase tracking-widest">{sec.desc}</span>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Step 2: Ürün */}
                        {step === 2 && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                                <h2 className="text-xl font-serif text-klever-text-primary mb-8 border-l-2 border-klever-gold-primary pl-4">{t("form_wizard.questions.product")}</h2>
                                <select className="w-full bg-klever-surface border border-klever-border/15 text-klever-text-primary p-4 text-sm outline-none focus:border-klever-gold-primary" aria-label={t("form_wizard.questions.product")} value={productType} onChange={(e) => setProductType(e.target.value)}>
                                    {productOptions.map((option) => <option key={option} value={option}>{t(`form_wizard.options.${option}`)}</option>)}
                                </select>
                            </div>
                        )}

                        {/* Step 3: Detaylar */}
                        {step === 3 && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
                                <h2 className="text-xl font-serif text-klever-text-primary mb-8 border-l-2 border-klever-gold-primary pl-4">{t("form_wizard.questions.details")}</h2>
                                <div>
                                    <label htmlFor="quote-quantity" className="text-[10px] uppercase tracking-widest text-klever-text-disabled block mb-3">{t("form_wizard.placeholders.quantity")}: {quantity}</label>
                                    <input id="quote-quantity" type="range" min="50" max="5000" step="50" className="w-full accent-klever-gold-primary" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
                                </div>
                                <textarea 
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    aria-label={t("form_wizard.placeholders.note")}
                                    placeholder={t("form_wizard.placeholders.note")} 
                                    className="w-full h-32 bg-klever-surface border border-klever-border/15 text-klever-text-primary p-4 text-sm outline-none focus:border-klever-gold-primary resize-none"
                                ></textarea>
                            </div>
                        )}

                        {/* Step 4: İletişim */}
                        {step === 4 && (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-4">
                                <h2 className="text-xl font-serif text-klever-text-primary mb-8 border-l-2 border-klever-gold-primary pl-4">{t("form_wizard.questions.contact")}</h2>
                                <input type="hidden" name="sector" value={sector} />
                                <input type="hidden" name="product_type" value={t(`form_wizard.options.${productType}`)} />
                                <input type="hidden" name="quantity" value={quantity} />
                                <input type="hidden" name="message" value={message} />
                                <input type="text" name="user_name" aria-label={t("form_wizard.placeholders.name")} autoComplete="name" placeholder={t("form_wizard.placeholders.name")} required className="w-full bg-klever-surface border border-klever-border/15 text-klever-text-primary p-4 text-sm outline-none focus:border-klever-gold-primary" />
                                <input type="email" name="user_email" aria-label={t("form_wizard.placeholders.email")} autoComplete="email" placeholder={t("form_wizard.placeholders.email")} required className="w-full bg-klever-surface border border-klever-border/15 text-klever-text-primary p-4 text-sm outline-none focus:border-klever-gold-primary" />
                                <p className="text-xs leading-relaxed text-klever-text-secondary">
                                    {copy.privacyNote}{' '}
                                    <a href="mailto:info@klevertextile.com?subject=Privacy%20enquiry" className="underline underline-offset-2">{copy.privacy}</a>
                                </p>
                                {sendFailed && <p role="alert" className="text-sm text-klever-text-primary">{copy.formError}{' '}<a href="mailto:info@klevertextile.com" className="underline">info@klevertextile.com</a></p>}
                                <div className="py-4">
                                    <ReCAPTCHA key={theme} sitekey={siteKey} onChange={(token) => setCapActivated(Boolean(token))} onExpired={() => setCapActivated(false)} onErrored={() => setCapActivated(false)} theme={theme === 'light' ? 'light' : 'dark'} />
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="mt-12 flex justify-between items-center pt-8 border-t border-klever-border/10">
                            {step > 1 ? (
                                <button type="button" disabled={sending} onClick={() => { setCapActivated(false); setStep(s => s - 1); }} className="text-klever-text-muted text-[11px] uppercase tracking-widest hover:text-klever-text-primary">
                                    {t("form_wizard.btns.back")}
                                </button>
                            ) : <div></div>}
                            
                            {step < 4 ? (
                                <button type="button" onClick={() => setStep(s => s + 1)} className="btn-primary">
                                    {t("form_wizard.btns.next")}
                                </button>
                            ) : (
                                <button type="submit" className="btn-primary" disabled={!capActivated || sending} aria-busy={sending}>
                                    {t("form_wizard.btns.submit")}
                                </button>
                            )}
                        </div>
                    </form>
                ) : (
                    <div className="text-center py-20 animate-in fade-in zoom-in-95 duration-500">
                        <div className="w-16 h-16 bg-klever-gold-primary mx-auto mb-8 flex items-center justify-center">
                            <svg className="w-8 h-8 text-klever-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        <h2 className="text-3xl font-serif text-klever-text-primary mb-4">{t("form_wizard.success.title")}</h2>
                        <p className="text-klever-text-secondary text-sm mb-10">{t("form_wizard.success.sub")}</p>
                        <button onClick={() => window.location.reload()} className="btn-secondary">{t("form_wizard.success.btn")}</button>
                    </div>
                )}
            </div>
        </section>
    );
}

export default ContactForm;