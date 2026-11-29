import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import FadeInSection from '@/components/ui/FadeInSection';
import Image from 'next/image';

export const metadata: Metadata = {
  title: '個人学習塾のホームページ制作',
  description:
    '合同会社N-labが制作する、個人学習塾・小規模教室向けのホームページ制作。永田塾のホームページと同じ形で、制作費98,000円（税込）・月額3,000円（税込）です。',
};

export default function WebsitePage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader label="Website" title="個人学習塾のホームページ制作" />

        <section className="py-14 md:py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeInSection>
              <div className="flex flex-col gap-4 text-[15px] text-[#393939] leading-loose">
                <p>
                  この永田塾のホームページが実際の制作例です。制作と運用は合同会社N-labが行っています。N-labでは個人学習塾や小規模な教室を対象に、永田塾のホームページと同じ形での制作を承っています。
                </p>
                <p>
                  学習塾を実際に運営している者が制作致します。季節講習等の案内は出す時期に合わせて内容を差し替えるなど、塾のホームページに特有の運用にも対応致します。
                </p>
                <p>
                  公開したあとはサーバーとドメインの管理もこちらで行います。文面や写真の差し替えなどの軽い修正と、季節講習の案内の差し替えも、月額の範囲で対応します。
                </p>
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl border border-[#C7E5EB]/60">
                <Image
                  src="/images/website-web.jpg"
                  alt="ホームページ制作のイメージ"
                  width={1920}
                  height={1280}
                  className="h-auto w-full object-cover"
                  sizes="(min-width: 768px) 768px, 100vw"
                />
              </div>

              <div className="mt-10 border border-[#C7E5EB]/60 bg-[#F2F9FA] rounded-2xl p-6 md:p-8 text-sm text-[#393939] leading-loose">
                <p className="text-center font-bold mb-4">記</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex gap-3"><span className="font-bold shrink-0 w-14">制作費</span><span>98,000円（税込）</span></div>
                  <div className="flex gap-3"><span className="font-bold shrink-0 w-14">月額</span><span>3,000円（税込）</span></div>
                  <p className="pl-[4.25rem] text-[13px] text-[#555555]">月額には、サーバー・ドメイン代と、軽微な修正（月2回まで）、季節講習の案内ページの差し替えを含みます。</p>
                  <div className="flex gap-3"><span className="font-bold shrink-0 w-14">対象</span><span>個人学習塾・小規模教室</span></div>
                  <div className="flex gap-3"><span className="font-bold shrink-0 w-14">制作</span><span>合同会社N-lab</span></div>
                  <p>ページの追加や機能の追加をご希望の場合は、別途お見積り致します。</p>
                </div>
                <p className="text-center font-bold mt-4">以上</p>
              </div>

            </FadeInSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
