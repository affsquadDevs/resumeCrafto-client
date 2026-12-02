import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildPageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import EditorPage from '@/components/views/EditorPage';
import WebApplicationSchema from '@/components/seo/WebApplicationSchema';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildPageMetadata("/resume-builder", locale, t("resumeBuilderTitle"), t("resumeBuilderDescription"));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("ResumeBuilderPage");
  return (
    <>
      <WebApplicationSchema locale={locale} />
      <section className="sr-only">
        <h1>{t("srHeading")}</h1>
        <p>
          {t.rich("srDescription", {
            templatesLink: (chunks) => <Link href="/templates">{chunks}</Link>,
            blogLink: (chunks) => <Link href="/blog">{chunks}</Link>,
          })}
        </p>
      </section>
      <EditorPage />
    </>
  );
}
