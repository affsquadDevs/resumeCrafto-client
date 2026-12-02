import { BlogPreview } from '@/components/dashboard/BlogPreview';
import { CraftorNavbar } from '@/components/dashboard/CraftorNavbar';
import { DashboardFooter } from '@/components/dashboard/DashboardFooter';
import { DashboardHero } from '@/components/dashboard/DashboardHero';
import { FAQBlock } from '@/components/dashboard/FAQBlock';
import { FeaturesGrid } from '@/components/dashboard/FeaturesGrid';

export default function LandingPage() {
    return (
        <div className="min-h-screen w-full bg-white text-gray-900">
            <CraftorNavbar />
            <main className="bg-gray-50/30 pt-24 overflow-x-hidden">
                <DashboardHero />
                <FeaturesGrid />
                <BlogPreview />
                <FAQBlock />
            </main>
            <DashboardFooter />
        </div>
    );
}
