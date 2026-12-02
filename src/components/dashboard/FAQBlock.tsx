import { getFaqs } from '@/lib/faq-data';
import { ChevronDown } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

export const FAQBlock = () => {
    const t = useTranslations('FAQBlock');
    const faqs = getFaqs(useLocale());

    return (
        <section className="px-6 md:px-10 py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10 md:mb-16 px-4 md:px-0">
                    <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-2 md:mb-4 text-gray-900">
                        {t('heading')}
                    </h2>
                    <p className="text-sm sm:text-base md:text-xl text-gray-600">
                        {t('subheading')}
                    </p>
                </div>

                <div className="space-y-3 sm:space-y-4">
                    {faqs.map(([question, answer], index) => (
                        <details
                            key={question}
                            name="home-faq"
                            open={index === 0}
                            className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
                        >
                            <summary className="flex items-center justify-between w-full px-4 sm:px-6 py-4 sm:py-5 text-left gap-3 sm:gap-4 cursor-pointer [&::-webkit-details-marker]:hidden hover:bg-gray-50 transition-colors">
                                <span className="text-base sm:text-lg font-bold text-gray-900 pr-2 sm:pr-4">
                                    {question}
                                </span>
                                <ChevronDown
                                    aria-hidden
                                    className="shrink-0 text-purple-600 transition-transform group-open:rotate-180"
                                    size={20}
                                />
                            </summary>
                            <p className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                                {answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};
