import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { blogPosts, getLocalizedBlogPosts } from "@/lib/blog-data";
import { BlogListing, POSTS_PER_PAGE } from "@/components/dashboard/BlogListing";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

const totalPages = Math.max(1, Math.ceil(blogPosts.length / POSTS_PER_PAGE));

function getBlogPageNumber(page: string, locale: string) {
    const pageNum = Number(page);
    if (!/^\d+$/.test(page) || pageNum < 1 || pageNum > totalPages) {
        notFound();
    }

    if (pageNum === 1 || page !== String(pageNum)) {
        const href = pageNum === 1 ? "/blog" : `/blog/page/${pageNum}`;
        permanentRedirect(getPathname({ href, locale }));
    }

    return pageNum;
}

export function generateStaticParams() {
    // Page 1 lives at /blog; generate /blog/page/2 ... /blog/page/N
    return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
        page: String(i + 2),
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string; page: string }>;
}): Promise<Metadata> {
    const { locale, page } = await params;
    const pageNum = getBlogPageNumber(page, locale);
    const t = await getTranslations({ locale, namespace: "Meta" });
    return buildPageMetadata(
        `/blog/page/${pageNum}`,
        locale,
        t("blogPageTitle", { page: pageNum }),
        t("blogPageDescription", { page: pageNum }),
    );
}

export default async function BlogPaginatedPage({
    params,
}: {
    params: Promise<{ locale: string; page: string }>;
}) {
    const { locale, page } = await params;
    setRequestLocale(locale);
    const pageNum = getBlogPageNumber(page, locale);
    const [nav, meta] = await Promise.all([
        getTranslations("CraftorNavbar"),
        getTranslations("Meta"),
    ]);

    const start = (pageNum - 1) * POSTS_PER_PAGE;
    const posts = getLocalizedBlogPosts(locale).slice(start, start + POSTS_PER_PAGE);

    const breadcrumbSchema = buildBreadcrumbSchema(locale, [
        { name: nav("linkHome"), path: "/" },
        { name: nav("linkBlog"), path: "/blog" },
        { name: meta("blogPageTitle", { page: pageNum }), path: `/blog/page/${pageNum}` },
    ]);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <BlogListing posts={posts} currentPage={pageNum} totalPages={totalPages} />
        </>
    );
}
