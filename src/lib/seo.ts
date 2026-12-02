import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const BASE_URL = "https://resumecraftor.com";

// Open Graph locale codes (language_TERRITORY) per app locale.
const OG_LOCALES: Record<string, string> = {
    en: "en_US", pl: "pl_PL", es: "es_ES", pt: "pt_PT", fr: "fr_FR",
    it: "it_IT", de: "de_DE", uk: "uk_UA", sv: "sv_SE", cs: "cs_CZ", el: "el_GR",
};

function ogLocale(locale: string): string {
    return OG_LOCALES[locale] ?? "en_US";
}

// Absolute URL for a logical path ("/", "/about", "/blog/x") in a locale.
// The default locale (en) has no prefix; others are served under /<locale>.
export function localizedUrl(path: string, locale: string): string {
    const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
    return `${BASE_URL}${prefix}${path === "/" ? "" : path}`;
}

// metadata.alternates for a page: a self-referencing canonical for the active
// locale plus hreflang alternates for every locale (and x-default → en).
export function buildAlternates(path: string, locale: string) {
    const languages: Record<string, string> = {};
    for (const loc of routing.locales) {
        languages[loc] = localizedUrl(path, loc);
    }
    languages["x-default"] = localizedUrl(path, routing.defaultLocale);
    return {
        canonical: localizedUrl(path, locale),
        languages,
    };
}

export function buildPageMetadata(
    path: string,
    locale: string,
    title: string,
    description: string,
    image?: string,
): Metadata {
    const socialImage = image
        ? { url: image, alt: title }
        : { url: localizedUrl("/opengraph-image", locale), alt: "ResumeCraftor", width: 1200, height: 630 };
    const alternates = buildAlternates(path, locale);

    return {
        title,
        description,
        alternates,
        openGraph: {
            title,
            description,
            url: alternates.canonical,
            siteName: "ResumeCraftor",
            locale: ogLocale(locale),
            type: "website",
            images: [socialImage],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [socialImage],
        },
    };
}

export function buildBreadcrumbSchema(locale: string, items: { name: string; path: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map(({ name, path }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: localizedUrl(path, locale),
        })),
    };
}
