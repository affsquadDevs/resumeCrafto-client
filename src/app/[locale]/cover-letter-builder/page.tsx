import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CraftorNavbar } from "@/components/dashboard/CraftorNavbar";
import { DashboardFooter } from "@/components/dashboard/DashboardFooter";
import { CheckCircle2 } from "lucide-react";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Meta" });
    return buildPageMetadata("/cover-letter-builder", locale, t("coverLetterTitle"), t("coverLetterDescription"));
}

export default async function CoverLetterGuidePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const [t, meta, nav] = await Promise.all([
        getTranslations("CoverLetterBuilderPage"),
        getTranslations("Meta"),
        getTranslations("CraftorNavbar"),
    ]);

    const steps = [
        { titleKey: "step1Title", descKey: "step1Desc" },
        { titleKey: "step2Title", descKey: "step2Desc" },
        { titleKey: "step3Title", descKey: "step3Desc" },
        { titleKey: "step4Title", descKey: "step4Desc" },
    ];

    const includeItems = [
        { labelKey: "includeHeaderLabel", detailKey: "includeHeaderDetail" },
        { labelKey: "includeOpeningLabel", detailKey: "includeOpeningDetail" },
        { labelKey: "includeBodyLabel", detailKey: "includeBodyDetail" },
        { labelKey: "includeClosingLabel", detailKey: "includeClosingDetail" },
    ];

    const faqItems = [
        { questionKey: "faq2Question", answerKey: "faq2Answer" },
        { questionKey: "faq3Question", answerKey: "faq3Answer" },
        { questionKey: "faq4Question", answerKey: "faq4Answer" },
        { questionKey: "faq5Question", answerKey: "faq5Answer" },
    ];

    const breadcrumbSchema = buildBreadcrumbSchema(locale, [
        { name: nav("linkHome"), path: "/" },
        { name: meta("coverLetterTitle"), path: "/cover-letter-builder" },
    ]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white selection:bg-purple-100 selection:text-purple-700">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <CraftorNavbar />

            <main className="container mx-auto px-4 py-32 max-w-4xl">
                {/* Hero / Intro */}
                <section className="text-center mb-16 md:mb-24 px-2 md:px-0">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 bg-gradient-to-r from-gray-900 via-purple-800 to-gray-900 bg-clip-text text-transparent">
                        {meta("coverLetterTitle")}
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        {meta("coverLetterDescription")}
                    </p>
                </section>

                {/* Why your cover letter matters */}
                <section className="mb-16 md:mb-24">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-6 text-gray-900">
                        {t("whyTitle")}
                    </h2>
                    <div className="space-y-4 text-gray-600 text-base md:text-lg leading-relaxed">
                        <p>{t("whyParagraph1")}</p>
                        <p>{t("whyParagraph2")}</p>
                        <p>{t("whyParagraph3")}</p>
                    </div>
                </section>

                {/* How to write a cover letter in 4 steps */}
                <section className="bg-gradient-to-br from-purple-50 to-white rounded-3xl p-6 md:p-12 mb-16 md:mb-24 border border-purple-100">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-8 md:mb-10 text-gray-900">
                        {t("stepsTitle")}
                    </h2>
                    <ol className="space-y-6 md:space-y-8">
                        {steps.map((step, i) => (
                            <li key={i} className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
                                <div className="flex-shrink-0 w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-black text-sm sm:text-base">
                                    {i + 1}
                                </div>
                                <div>
                                    <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2 text-gray-900">
                                        {t(step.titleKey)}
                                    </h3>
                                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                                        {t(step.descKey)}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </section>

                {/* What to include */}
                <section className="mb-16 md:mb-24">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-6 text-gray-900">
                        {t("includeTitle")}
                    </h2>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                        {t("includeIntro")}
                    </p>
                    <ul className="space-y-4">
                        {includeItems.map((item, i) => (
                            <li
                                key={i}
                                className="flex gap-4 items-start bg-white rounded-2xl p-5 md:p-6 border border-gray-100 hover:shadow-lg hover:border-purple-200 transition-all"
                            >
                                <CheckCircle2 className="flex-shrink-0 text-purple-600 mt-0.5" size={22} />
                                <div>
                                    <span className="font-bold text-gray-900">{t(item.labelKey)}.</span>{" "}
                                    <span className="text-gray-600 text-sm md:text-base leading-relaxed">
                                        {t(item.detailKey)}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Cover letter tips that get interviews */}
                <section className="mb-16 md:mb-24">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-6 text-gray-900">
                        {t("tipsTitle")}
                    </h2>
                    <div className="space-y-5 text-gray-600 text-base md:text-lg leading-relaxed">
                        <p>
                            <span className="font-bold text-gray-900">{t("tipTailorLabel")}</span>{" "}
                            {t("tipTailorText")}
                        </p>
                        <p>
                            <span className="font-bold text-gray-900">{t("tipAtsLabel")}</span>{" "}
                            {t("tipAtsText")}
                        </p>
                        <p>
                            <span className="font-bold text-gray-900">{t("tipResultsLabel")}</span>{" "}
                            {t("tipResultsText")}
                        </p>
                        <p>
                            <span className="font-bold text-gray-900">{t("tipMatchLabel")}</span>{" "}
                            {t.rich("tipMatchText", {
                                link: (chunks) => (
                                    <Link href="/templates" className="font-bold text-purple-600 underline hover:text-purple-700">
                                        {chunks}
                                    </Link>
                                ),
                            })}
                        </p>
                        <p>
                            <span className="font-bold text-gray-900">{t("tipShortLabel")}</span>{" "}
                            {t("tipShortText")}
                        </p>
                    </div>
                </section>

                {/* FAQ */}
                <section className="mb-16 md:mb-24">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-black mb-8 text-gray-900">
                        {t("faqTitle")}
                    </h2>
                    <div className="space-y-6">
                        {faqItems.map((faq, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 hover:shadow-lg transition-all"
                            >
                                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-gray-900">
                                    {t(faq.questionKey)}
                                </h3>
                                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                                    {t(faq.answerKey)}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <DashboardFooter />
        </div>
    );
}
