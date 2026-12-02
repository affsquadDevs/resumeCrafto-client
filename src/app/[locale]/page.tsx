import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import LandingPage from '@/components/views/LandingPage';
import FAQSchema from '@/components/seo/FAQSchema';
import WebApplicationSchema from '@/components/seo/WebApplicationSchema';
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildPageMetadata("/", locale, t("homeTitle"), t("homeDescription"));
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <>
      <WebApplicationSchema locale={locale} />
      <FAQSchema />
      <LandingPage />
    </>
  );
}
