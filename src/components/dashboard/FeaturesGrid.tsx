import { Link } from "@/i18n/navigation";
import { useTranslations } from 'next-intl';
import { Zap, Shield, Palette, Cloud, Download, Users, Clock, Star } from 'lucide-react';

export const FeaturesGrid = () => {
    const t = useTranslations('FeaturesGrid');
    const examples = useTranslations('ResumeExamplesPage');

    const features = [
        {
            icon: Zap,
            title: t('lightningFastTitle'),
            description: t('lightningFastDescription'),
            color: "from-yellow-500 to-orange-500"
        },
        {
            icon: Shield,
            title: t('atsOptimizedTitle'),
            description: t('atsOptimizedDescription'),
            color: "from-green-500 to-emerald-500"
        },
        {
            icon: Palette,
            title: t('customizableTitle'),
            description: t('customizableDescription'),
            color: "from-purple-500 to-pink-500"
        },
        {
            icon: Cloud,
            title: t('cloudSyncTitle'),
            description: t('cloudSyncDescription'),
            color: "from-blue-500 to-cyan-500"
        },
        {
            icon: Download,
            title: t('pdfExportTitle'),
            description: t('pdfExportDescription'),
            color: "from-indigo-500 to-purple-500"
        },
        {
            icon: Users,
            title: t('multipleResumesTitle'),
            description: t('multipleResumesDescription'),
            color: "from-pink-500 to-rose-500"
        },
        {
            icon: Clock,
            title: t('autoSaveTitle'),
            description: t('autoSaveDescription'),
            color: "from-teal-500 to-green-500"
        },
        {
            icon: Star,
            title: t('professionalTemplatesTitle'),
            description: t('professionalTemplatesDescription'),
            color: "from-amber-500 to-yellow-500"
        }
    ];

    return (
        <section className="px-6 md:px-10 py-20 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 text-gray-900">
                        {t('heading')}
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        {t('subheading')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-purple-200 hover:shadow-xl transition-all duration-300"
                        >
                            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                <feature.icon className="text-white" size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-3 text-center text-base md:text-lg">
                    <Link href="/templates" className="font-semibold text-purple-600 hover:text-purple-700 underline underline-offset-4">
                        {t('seeAllTemplates')}
                    </Link>
                    <Link href="/resume-examples" className="font-semibold text-purple-600 hover:text-purple-700 underline underline-offset-4">
                        {examples('heroTitle')}
                    </Link>
                    <Link href="/blog" className="font-semibold text-purple-600 hover:text-purple-700 underline underline-offset-4">
                        {t('readGuides')}
                    </Link>
                </div>
            </div>
        </section>
    );
};
