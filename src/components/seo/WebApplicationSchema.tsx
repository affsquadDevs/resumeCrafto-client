import { BASE_URL, localizedUrl } from "@/lib/seo";

export default function WebApplicationSchema({ locale }: { locale: string }) {
    const appUrl = localizedUrl("/resume-builder", locale);
    const schema = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "ResumeCraftor",
        "alternateName": "ResumeCraftor Resume & CV Builder",
        "url": appUrl,
        "applicationCategory": "BusinessApplication",
        "applicationSubCategory": "Resume Builder",
        "operatingSystem": "Web",
        "browserRequirements": "Requires JavaScript. Works in modern browsers (Chrome, Firefox, Safari, Edge).",
        "description": "ResumeCraftor is an easy-to-use online resume and CV builder that helps users create professional, ATS-optimized resumes in minutes.",
        "inLanguage": locale,
        "isAccessibleForFree": true,
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "category": "Free"
        },
        "featureList": [
            "Guided resume and CV builder",
            "ATS-friendly formatting",
            "Professional templates",
            "Section-by-section editor (experience, education, skills, etc.)",
            "Export and download options"
        ],
        "image": `${BASE_URL}/og/og-image.png`,
        "creator": {
            "@type": "Organization",
            "name": "ResumeCraftor",
            "url": `${BASE_URL}/`
        },
        "publisher": {
            "@type": "Organization",
            "name": "ResumeCraftor",
            "url": `${BASE_URL}/`
        },
        "potentialAction": [
            {
                "@type": "UseAction",
                "name": "Create My Resume",
                "target": {
                    "@type": "EntryPoint",
                    "urlTemplate": appUrl,
                    "actionPlatform": [
                        "http://schema.org/DesktopWebPlatform",
                        "http://schema.org/MobileWebPlatform"
                    ]
                }
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
