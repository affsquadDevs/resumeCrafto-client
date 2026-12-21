import blogPl from "./content/blog/pl.json";
import blogEs from "./content/blog/es.json";
import blogPt from "./content/blog/pt.json";
import blogFr from "./content/blog/fr.json";
import blogIt from "./content/blog/it.json";
import blogDe from "./content/blog/de.json";
import blogUk from "./content/blog/uk.json";
import blogSv from "./content/blog/sv.json";
import blogCs from "./content/blog/cs.json";
import blogEl from "./content/blog/el.json";

export interface BlogPostMeta {
    id: string;
    title: string;
    excerpt: string;
    author: string;
    date: string;
    readTime: string;
    category: string;
    slug: string;
    image: string;
    englishOnly?: boolean;
}

export const blogPosts: BlogPostMeta[] = [
    {
        id: "20",
        title: "How to Write Resume Bullets for a Group Class Project",
        excerpt: "Writing a resume with no work experience? See two annotated before-and-after examples that show your part in a class project without inventing results.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-12-21",
        readTime: "4 min read",
        category: "Career Tips",
        slug: "group-class-project-resume-bullets",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
        englishOnly: true,
    },
    {
        id: "19",
        title: "ATS-Readable Resume Headings for Career Changers",
        excerpt: "Choose Project Experience, Research Experience, or Work Experience, see a before-and-after career change example, and check your exported headings.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-12-14",
        readTime: "4 min read",
        category: "Resume Formatting",
        slug: "ats-resume-headings-career-change",
        image: "/assets/photo/ATS%20resume%20formatting%20guide.png",
        englishOnly: true,
    },
    {
        id: "18",
        title: "How to Test if an ATS Can Read Your Resume",
        excerpt: "Test your resume PDF in plain text, compare a real before-and-after extraction, and check the fields an application fills in.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-12-07",
        readTime: "4 min read",
        category: "Resume Formatting",
        slug: "test-ats-resume-parsing",
        image: "/assets/photo/ATS%20resume%20formatting%20guide.png",
        englishOnly: true,
    },
    {
        id: "16",
        title: "Resume Formats Explained: Chronological vs. Functional vs. Combination",
        excerpt: "A practical breakdown of the three main resume formats, who each one suits, and how to choose the layout that survives ATS screening and wins interviews.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-06-22",
        readTime: "10 min read",
        category: "Resume Guide",
        slug: "resume-formats-chronological-functional-combination",
        image: "/assets/photo/ATS%20resume%20formatting%20guide.png",
    },
    {
        id: "17",
        title: "How to Write a Resume With No Experience: A Complete Guide",
        excerpt: "A step-by-step guide to writing a strong first resume with no work experience, using projects, school, and volunteering to prove you can do the job.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-06-21",
        readTime: "9 min read",
        category: "Career Tips",
        slug: "how-to-write-a-resume-with-no-experience",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
    },
    {
        id: "11",
        title: "How to Quantify Achievements on Your Resume (With Real Examples)",
        excerpt: "A practical guide to quantifying resume achievements with real before-and-after bullet rewrites, metric formulas, and ways to find numbers even when you never tracked them.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-06-18",
        readTime: "9 min read",
        category: "Resume Guide",
        slug: "how-to-quantify-achievements-on-your-resume",
        image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
        id: "12",
        title: "How to Explain Employment Gaps on Your Resume",
        excerpt: "A practical guide to explaining employment gaps on your resume with honest framing, smart formatting, and example wording that builds employer confidence.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-06-12",
        readTime: "8 min read",
        category: "Career Tips",
        slug: "how-to-explain-employment-gaps-on-your-resume",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
    },
    {
        id: "13",
        title: "How to Write a Professional Resume Summary (Summary vs. Objective)",
        excerpt: "A practical guide to writing a resume summary that earns attention in seconds, including how it differs from an objective and real before-and-after examples.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-06-05",
        readTime: "8 min read",
        category: "Resume Guide",
        slug: "how-to-write-a-professional-resume-summary",
        image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4",
    },
    {
        id: "14",
        title: "How to Tailor Your Resume to a Job Description",
        excerpt: "A practical, step-by-step method for tailoring your resume to each job description without rewriting it from scratch every time.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-05-28",
        readTime: "9 min read",
        category: "Resume Guide",
        slug: "how-to-tailor-your-resume-to-a-job-description",
        image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f",
    },
    {
        id: "15",
        title: "How Long Should a Resume Be? A Guide by Experience Level",
        excerpt: "A practical guide to ideal resume length by experience level, when two pages are acceptable, and how to cut content without weakening your impact.",
        author: "ResumeCraftor Editorial Team",
        date: "2026-05-20",
        readTime: "7 min read",
        category: "Resume Guide",
        slug: "how-long-should-a-resume-be",
        image: "/assets/photo/ATS%20resume%20guide%20in%20a%20modern%20office.png",
    },
    {
        id: '10',
        title: 'How to Write a Resume That Sounds More Strategic, Not Just Operational',
        excerpt: 'Learn how to present your work in a more strategic way so your resume shows business thinking, prioritization, and professional maturity.',
        author: 'ResumeCraftor Editorial Team',
        date: '2026-04-15',
        readTime: '8 min read',
        category: 'Career Tips',
        slug: 'how-to-write-a-strategic-resume',
        image: '/assets/photo/Resume%20comparison_%20operational%20vs%20strategic.png',
    },
    {
        id: '9',
        title: 'How to Make Your Resume Sound More Senior Without Exaggerating',
        excerpt: 'Learn how to present your experience in stronger, more senior language without exaggerating achievements or overstating your role.',
        author: 'ResumeCraftor Editorial Team',
        date: '2026-04-02',
        readTime: '9 min read',
        category: 'Career Tips',
        slug: 'how-to-make-your-resume-sound-more-senior',
        image: '/assets/photo/Resume%20comparison%20for%20career%20progression.png',
    },
    {
        id: '8',
        title: 'Resume Keywords for ATS: How to Use Them Naturally',
        excerpt: 'Learn how to use ATS resume keywords naturally so applicant tracking systems recognize your relevance without keyword stuffing.',
        author: 'ResumeCraftor Editorial Team',
        date: '2026-03-20',
        readTime: '8 min read',
        category: 'Resume Guide',
        slug: 'resume-keywords-for-ats',
        image: '/assets/photo/Job%20search%20with%20ATS%20keywords%20analysis.png',
    },
    {
        id: '7',
        title: 'ATS Resume Formatting Tips: What to Use and What to Avoid',
        excerpt: 'Learn which resume formatting choices help applicant tracking systems parse your resume correctly and which design mistakes often reduce ATS compatibility.',
        author: 'ResumeCraftor Editorial Team',
        date: '2026-03-10',
        readTime: '9 min read',
        category: 'Resume Formatting',
        slug: 'ats-resume-formatting-tips',
        image: '/assets/photo/ATS%20resume%20formatting%20guide.png',
    },
    {
        id: '6',
        title: 'What Is an ATS Resume? Meaning, Format, and Best Practices',
        excerpt: 'Learn what an ATS resume really is, how applicant tracking systems read resumes, and which formatting, file types, and best practices improve compatibility and readability.',
        author: 'ResumeCraftor Editorial Team',
        date: '2026-02-25',
        readTime: '10 min read',
        category: 'Resume Guide',
        slug: 'what-is-an-ats-resume',
        image: '/assets/photo/ATS%20resume%20guide%20in%20a%20modern%20office.png',
    },
    {
        id: '5',
        title: 'How to Make Your Resume Reflect Leadership Even If You Never Managed a Team',
        excerpt: 'Learn how to show leadership on your resume through ownership, initiative, judgment, and influence, even without formal management experience.',
        author: 'ResumeCraftor Editorial Team',
        date: '2026-02-10',
        readTime: '9 min read',
        category: 'Leadership',
        slug: 'how-to-make-your-resume-reflect-leadership',
        image: '/assets/photo/Resume%20strategy%20for%20leadership%20success.png',
    },
    {
        id: '1',
        title: 'ATS Optimization Explained: How Applicant Tracking Systems Work',
        excerpt: 'Learn how ATS (Applicant Tracking Systems) process resumes, common compatibility issues, and practical ways to improve ATS optimization without sacrificing readability.',
        author: 'ResumeCraftor Editorial Team',
        date: '2026-01-20',
        readTime: '10 min read',
        category: 'Career Tips',
        slug: 'ats-optimization-getting-past-the-robots',
        image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
    },
    {
        id: '2',
        title: 'Building Your Personal Brand Through Your Resume (Practical Guide)',
        excerpt: 'Learn how to build a clear personal brand through your resume using focused messaging, consistent structure, and evidence-based experience—without sounding generic.',
        author: 'ResumeCraftor Editorial Team',
        date: '2026-01-05',
        readTime: '8 min read',
        category: 'Branding',
        slug: 'building-your-personal-brand-through-your-resume',
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173',
    },
    {
        id: '3',
        title: 'How to Choose the Right Resume Template for Your Career',
        excerpt: 'Learn how to choose the right resume template based on your role, experience level, and professional goals without sacrificing clarity or compatibility.',
        author: 'ResumeCraftor Editorial Team',
        date: '2025-12-15',
        readTime: '7 min read',
        category: 'Resume Guide',
        slug: 'how-to-choose-the-perfect-resume-template',
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4',
    },
    {
        id: '4',
        title: 'How to Build a Professional Resume: Step-by-Step Guide',
        excerpt: 'A clear, step-by-step guide to building a professional resume—from structure and summaries to experience, skills, and formatting best practices.',
        author: 'ResumeCraftor Editorial Team',
        date: '2025-11-20',
        readTime: '12 min read',
        category: 'Resume Guide',
        slug: 'how-to-build-a-professional-resume-step-by-step',
        image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f',
    }
];

// Per-locale, per-slug overrides of the translatable post metadata.
type BlogTranslation = Partial<Pick<BlogPostMeta, "title" | "excerpt" | "category" | "readTime">>;

const BLOG_TRANSLATIONS = {
    pl: blogPl, es: blogEs, pt: blogPt, fr: blogFr, it: blogIt,
    de: blogDe, uk: blogUk, sv: blogSv, cs: blogCs, el: blogEl,
} as Record<string, Record<string, BlogTranslation>>;

export function getLocalizedBlogPosts(locale: string): BlogPostMeta[] {
    const newestFirst = blogPosts
        .filter((post) => !post.englishOnly || locale === "en")
        .sort((a, b) => b.date.localeCompare(a.date));
    const tr = BLOG_TRANSLATIONS[locale];
    if (!tr) return newestFirst;
    return newestFirst.map((post) => ({ ...post, ...tr[post.slug] }));
}

export function getLocalizedBlogPost(slug: string, locale: string): BlogPostMeta | undefined {
    const base = blogPosts.find((p) => p.slug === slug);
    if (!base || (base.englishOnly && locale !== "en")) return undefined;
    const t = BLOG_TRANSLATIONS[locale]?.[slug];
    return t ? { ...base, ...t } : base;
}
