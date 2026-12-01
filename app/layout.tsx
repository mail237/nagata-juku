import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import LineFloatingButton from '@/components/LineFloatingButton';
import './globals.css';

/** next/font はビルド時に Google へ取りに行き、Cloudflare 上で落ちることがある */
const fontVars = {
  '--font-noto-sans': "'Noto Sans JP'",
  '--font-noto-serif': "'Noto Serif JP'",
} as CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL('https://nagata-juku.net'),
  title: {
    default: '永田塾｜大阪・八尾市の個別指導塾',
    template: '%s｜永田塾',
  },
  description:
    '永田塾（大阪・八尾市の個別指導塾）。塾長が全生徒を直接指導します。通いホーダイ・定額制、無料体験受付中。',
  keywords: ['個別指導塾', '八尾市', '大阪', '永田塾', '定期テスト対策', '受験対策', 'ICT', '基礎'],
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: '永田塾',
    title: '永田塾｜大阪・八尾市の個別指導塾',
    description:
      '永田塾（大阪・八尾市の個別指導塾）。塾長が全生徒を直接指導します。通いホーダイ・定額制、無料体験受付中。',
    images: [
      {
        url: '/images/hero-banner-megaphone.jpg',
        alt: '永田塾 机に向かって勉強する生徒',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    // 新URLでキャッシュ回避（旧 /favicon.ico の Vercel 既定アイコン対策）
    icon: [
      { url: '/nagata-juku-icon.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/nagata-juku-icon.ico', sizes: 'any' },
    ],
    shortcut: '/nagata-juku-icon.png',
    apple: '/apple-icon.png',
  },
  manifest: '/site.webmanifest',
};

/** 検索エンジン向けの塾情報（構造化データ） */
const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'EducationalOrganization'],
  name: '永田塾',
  url: 'https://nagata-juku.net/',
  telephone: '072-940-7683',
  email: 'mail@nagata-juku.net',
  description:
    '大阪・八尾市の個別指導塾。塾長が全生徒を直接指導します。通いホーダイ・定額制、無料体験受付中。',
  address: {
    '@type': 'PostalAddress',
    postalCode: '581-0071',
    addressCountry: 'JP',
    addressRegion: '大阪府',
    addressLocality: '八尾市',
    streetAddress: '北久宝寺1-4-80',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '15:00',
    closes: '22:00',
  },
  sameAs: ['https://www.instagram.com/nagatajuku.yao/'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" style={fontVars}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&family=Noto+Serif+JP:wght@400;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white font-sans text-[#393939] antialiased">
        {children}
        <LineFloatingButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
