import { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog-data';
import { roles } from '@/lib/roles';
import { authors } from '@/lib/authors';
import { POSTS_PER_PAGE } from '@/components/dashboard/BlogListing';
import { routing } from '@/i18n/routing';
import { buildAlternates, localizedUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
    // Emit one entry per locale for each logical path, each carrying the full
    // set of hreflang alternates. Listing every localized URL also means the
    // IndexNow cron (which reads sitemap().url) submits all locale variants.
    const entriesFor = (path: string, lastModified?: string): MetadataRoute.Sitemap => {
        const { languages } = buildAlternates(path, routing.defaultLocale);

        return routing.locales.map((loc) => ({
            url: localizedUrl(path, loc),
            ...(lastModified && { lastModified }),
            alternates: { languages },
        }));
    };

    const staticPaths = [
        '/', '/how-it-works', '/about', '/contact', '/blog', '/privacy-policy',
        '/terms-of-service', '/resume-builder', '/templates', '/resume-examples',
        '/cover-letter-builder',
    ];
    const staticRoutes = staticPaths.flatMap((path) => entriesFor(path));

    const blogRoutes = blogPosts.flatMap((post) =>
        post.englishOnly
            ? [{ url: localizedUrl(`/blog/${post.slug}`, routing.defaultLocale), lastModified: post.date }]
            : entriesFor(`/blog/${post.slug}`, post.date)
    );

    const totalBlogPages = Math.max(1, Math.ceil(blogPosts.length / POSTS_PER_PAGE));
    const blogPageRoutes = Array.from({ length: Math.max(0, totalBlogPages - 1) }, (_, i) =>
        entriesFor(`/blog/page/${i + 2}`)
    ).flat();

    const roleRoutes = roles.flatMap((role) =>
        entriesFor(`/resume-templates/${role.slug}`)
    );

    const authorRoutes = authors.flatMap((author) =>
        entriesFor(`/author/${author.slug}`)
    );

    return [
        ...staticRoutes,
        ...blogRoutes,
        ...blogPageRoutes,
        ...roleRoutes,
        ...authorRoutes,
    ];
}
