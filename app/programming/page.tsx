import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FadeInSection from '@/components/ui/FadeInSection';
import VacancyProgrammingSection from '@/components/sections/VacancyProgrammingSection';
import ContactCTASection from '@/components/sections/ContactCTASection';

export const metadata: Metadata = {
  title: 'プログラミングコース（コードアドベンチャー八尾校）',
  description:
    '永田塾のプログラミングコース「コードアドベンチャー八尾校」のご案内です。マインクラフトで学ぶ小・中学生向けのコースで、無料体験会を開催しています。',
  alternates: {
    canonical: '/programming',
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: '永田塾',
    title: 'プログラミングコース（コードアドベンチャー八尾校）｜永田塾',
    description:
      '永田塾のプログラミングコース「コードアドベンチャー八尾校」のご案内です。マインクラフトで学ぶ小・中学生向けのコースで、無料体験会を開催しています。',
    url: 'https://nagata-juku.net/programming',
    images: [
      {
        url: '/images/hero-banner-megaphone.jpg',
        alt: '永田塾 机に向かって勉強する生徒',
      },
    ],
  },
};

export default function ProgrammingPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-gradient-to-br from-[#EBF6F8] via-[#F2F9FA] to-[#F2F9FA] pt-32 pb-16 md:pb-20 relative overflow-hidden border-b border-[#C7E5EB]/60">
          <div aria-hidden className="absolute right-0 top-0 w-1/2 h-full pointer-events-none opacity-[0.06]"
            style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #45B1C7 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <FadeInSection>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#45B1C7] uppercase mb-4">
                <span className="w-6 h-px bg-[#45B1C7]" />Programming
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-black text-[#1C4A52] leading-tight mb-4">
                プログラミングコース
              </h1>
              <p className="text-[#555555] text-base max-w-xl leading-relaxed">
                コードアドベンチャー八尾校のご案内です。
              </p>
            </FadeInSection>
          </div>
        </section>

        <VacancyProgrammingSection hideVacancy />
        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
