import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FadeInSection from '@/components/ui/FadeInSection';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '個人学習塾のホームページ制作',
  description:
    '個人学習塾・小規模教室向けのホームページ制作。制作費98,000円（税込）、月額3,000円（税込）で、サーバー・ドメイン代、軽微な修正、季節講習の案内ページの差し替えを含みます。永田塾のホームページを制作した合同会社N-labが承ります。',
  keywords: ['学習塾 ホームページ制作', '個人塾 ホームページ', '塾 ホームページ作成', 'ホームページ制作 費用'],
};

const features = [
  {
    title: 'スマートフォン対応',
    body: '保護者の方の多くはスマートフォンで塾を探します。スマートフォンで読みやすい表示を前提に作ります。',
  },
  {
    title: 'お問合せフォーム',
    body: '体験や入塾のお問合せを受け付けるフォームを備えます。届いたお問合せはメールで通知されます。',
  },
  {
    title: '季節講習の案内の差し替え',
    body: '夏期・冬期などの講習案内の差し替えは、月額の範囲で対応します。',
  },
  {
    title: '軽微な修正',
    body: '文章や写真の差し替えなど、軽微な修正は月2回まで月額の範囲で対応します。',
  },
];

export default function WebsitePage() {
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
                <span className="w-6 h-px bg-[#45B1C7]" />Website
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-black text-[#1C4A52] leading-tight mb-4">
                個人学習塾のホームページ制作
              </h1>
              <div className="text-[#555555] text-base max-w-xl space-y-2">
                <p>この永田塾のホームページが、制作例です。</p>
              </div>
            </FadeInSection>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInSection>
              <div className="space-y-5 text-[#393939] leading-relaxed">
                <p>
                  このページでご覧いただいている永田塾のホームページは、合同会社N-labが制作したものです。同じ形のホームページ制作を、個人学習塾・小規模教室向けに承ります。
                </p>
                <p>
                  制作するのは、学習塾を運営しながら自塾のホームページを運用している者です。季節講習の案内の差し替えや空席状況の更新など、塾のホームページに必要な更新の形を前提に作ります。
                </p>
                <p>
                  スマートフォンでの表示に対応し、お問合せフォームを備えます。公開後の軽い修正と、季節講習の案内ページの差し替えは、下記の月額に含みます。
                </p>
              </div>
            </FadeInSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12">
              {features.map((feature, i) => (
                <FadeInSection key={feature.title} delay={i * 0.08}>
                  <div className="bg-[#F2F9FA] rounded-2xl p-6 border border-[#E0F2F4] h-full">
                    <h2 className="font-bold text-[#1C4A52] text-base mb-2">{feature.title}</h2>
                    <p className="text-sm text-[#393939] leading-relaxed">{feature.body}</p>
                  </div>
                </FadeInSection>
              ))}
            </div>

            <FadeInSection delay={0.2}>
              <div className="bg-white rounded-2xl border border-[#C7E5EB] p-7 md:p-10 mt-12">
                <h2 className="font-serif font-black text-xl text-[#1C4A52] mb-6">料金</h2>
                <dl className="divide-y divide-[#E0F2F4]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-4">
                    <dt className="text-sm font-bold text-[#1C4A52] sm:w-24 shrink-0">制作費</dt>
                    <dd className="text-[#393939]">
                      <span className="font-serif font-black text-2xl text-[#1C4A52]">98,000円</span>
                      <span className="text-sm text-[#666666]">（税込）</span>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-4">
                    <dt className="text-sm font-bold text-[#1C4A52] sm:w-24 shrink-0">月額</dt>
                    <dd className="text-[#393939]">
                      <span className="font-serif font-black text-2xl text-[#1C4A52]">3,000円</span>
                      <span className="text-sm text-[#666666]">（税込）</span>
                      <span className="block text-sm text-[#666666] mt-1">
                        サーバー・ドメイン代、軽微な修正（月2回まで）、季節講習の案内ページの差し替えを含みます。
                      </span>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-4">
                    <dt className="text-sm font-bold text-[#1C4A52] sm:w-24 shrink-0">対象</dt>
                    <dd className="text-sm text-[#393939]">個人学習塾・小規模教室</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-4">
                    <dt className="text-sm font-bold text-[#1C4A52] sm:w-24 shrink-0">制作</dt>
                    <dd className="text-sm text-[#393939]">合同会社N-lab</dd>
                  </div>
                </dl>
                <p className="text-sm text-[#666666] leading-relaxed mt-4">
                  ページ数や機能の追加をご希望の場合は、別途お見積り致します。
                </p>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.3} className="mt-12 text-center">
              <p className="text-sm text-[#666666] leading-relaxed mb-5">
                制作のご相談は、お問合せフォームからお送りください。お問合せ内容は「その他」をお選びいただき、ご相談欄に「ホームページ制作の件」とご記入ください。
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#45B1C7] px-8 py-4 text-sm font-black text-white transition-all duration-300 ease-out hover:bg-[#2D8FA4] hover:shadow-cta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#45B1C7]"
              >
                お問合せフォームへ
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </FadeInSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
