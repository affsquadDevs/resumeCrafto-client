import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import TemplatesPage from '@/components/views/TemplatesPage';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Meta" });
    return buildPageMetadata("/templates", locale, t("templatesTitle"), t("templatesDescription"));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations("TemplatesIndexPage");
    return <TemplatesPage heading={t("srHeading")} />;
}
