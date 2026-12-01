import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import MarqueeSection from '@/components/sections/MarqueeSection';
import KisoKozaSection from '@/components/sections/KisoKozaSection';
import ProblemSection from '@/components/sections/ProblemSection';
import SolutionSection from '@/components/sections/SolutionSection';
import HabitConceptSection from '@/components/sections/HabitConceptSection';
import CommitmentStripSection from '@/components/sections/CommitmentStripSection';
import HighlightsSection from '@/components/sections/HighlightsSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import VacancyProgrammingSection from '@/components/sections/VacancyProgrammingSection';
import OsakaSubsidySection from '@/components/sections/OsakaSubsidySection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import ContactCTASection from '@/components/sections/ContactCTASection';
import HomePlayfulness from '@/components/home/HomePlayfulness';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: '永田塾',
    title: '永田塾｜大阪・八尾市の個別指導塾',
    description:
      '永田塾（大阪・八尾市の個別指導塾）。塾長が全生徒を直接指導します。通いホーダイ・定額制、無料体験受付中。',
    url: 'https://nagata-juku.net/',
    images: [
      {
        url: '/images/hero-banner-megaphone.jpg',
        alt: '永田塾 机に向かって勉強する生徒',
      },
    ],
  },
};

/**
 * トップページの縦順（保護者の検討フロー）
 * ① 第一印象 → ② 共感 → ③ 解決策 → ④ 塾の約束・魅力 → ⑤ 特長・理由
 * → ⑥ 空席・関連案内 → ⑦ 信頼（声） → ⑧ 不安解消 → ⑨ 申し込み
 */
export default function HomePage() {
  return (
    <>
      <Header />
      <HomePlayfulness />
      <main className="scroll-pt-24">
        <HeroSection />
        <MarqueeSection />
        <KisoKozaSection />
        <ProblemSection />
        <SolutionSection />
        <HabitConceptSection />
        <CommitmentStripSection />
        <HighlightsSection />
        <FeaturesSection />
        <VacancyProgrammingSection hideVacancy />
        <OsakaSubsidySection />
        <TestimonialsSection />
        <FAQSection />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
