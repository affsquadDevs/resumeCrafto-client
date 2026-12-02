import { useLocale } from "next-intl";
import { getFaqs } from "@/lib/faq-data";

export default function FAQSchema() {
    const locale = useLocale();
    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "inLanguage": locale,
        "mainEntity": getFaqs(locale).map(([question, answer]) => ({
            "@type": "Question",
            "name": question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": answer
            }
        }))
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
