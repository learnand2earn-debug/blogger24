import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { db } from '@/lib/db';
import { mergeAdsterraConfig } from '@/lib/adsterra';
import { AdsterraProvider } from '@/components/ads/AdsterraContext';
import { AdsterraGlobalScripts } from '@/components/ads/AdsterraGlobalScripts';
import { ResponsiveAdBanner } from '@/components/ads/AdsterraBanner';
import { ScrollToTop } from '@/components/common/ScrollToTop';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#07090D',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://ubaidblogs.site'),
  title: {
    default: 'UbaidBlogs — Knowledge • Technology • Success',
    template: '%s | UbaidBlogs'
  },
  description: 'Your premier tech destination for Artificial Intelligence, Web Development, SEO, Digital Marketing, and Productivity tutorials. Dream Big, Build Smart.',
  keywords: [
    'UbaidBlogs',
    'AI Tools 2026',
    'Autonomous AI Agents',
    'Next.js 15 Tutorials',
    'Programmatic SEO',
    'Web Development',
    'Cybersecurity Architecture',
    'Digital Marketing'
  ],
  authors: [{ name: 'UbaidBlogs Team' }],
  creator: 'UbaidBlogs',
  publisher: 'UbaidBlogs',
  verification: {
    google: 'j_-lcUGZ-95o4_DksQZx615LpMNOCePXJjDn0KtYbcI',
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: [{ url: '/favicon.ico' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ubaidblogs.site',
    siteName: 'UbaidBlogs',
    title: 'UbaidBlogs — Learn New Skills, Grow Your Future',
    description: 'Discover the latest in AI, Web Development, SEO, Digital Marketing and technology tutorials.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'UbaidBlogs — Knowledge • Technology • Success',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UbaidBlogs — Knowledge • Technology • Success',
    description: 'Learn New Skills, Grow Your Future with UbaidBlogs.',
    creator: '@ubaidblogs',
    images: ['https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80'],
  },
  alternates: {
    canonical: 'https://ubaidblogs.site',
    types: {
      'application/rss+xml': 'https://ubaidblogs.site/feed.xml',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = db.getSettings();
  const adsterraConfig = mergeAdsterraConfig(settings.adsterra);

  const globalSchemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'UbaidBlogs',
      alternateName: 'Ubaid Blogs',
      url: 'https://ubaidblogs.site',
      logo: {
        '@type': 'ImageObject',
        url: 'https://ubaidblogs.site/icon-512.png',
        width: 512,
        height: 512,
      },
      publishingPrinciples: 'https://ubaidblogs.site/about',
      knowsAbout: [
        'Artificial Intelligence',
        'Autonomous AI Agents',
        'Web Development',
        'Next.js Performance Optimization',
        'Technical SEO',
        'Programmatic SEO',
        'Digital Marketing',
        'Zero-Trust Cybersecurity',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'editorial',
        url: 'https://ubaidblogs.site/contact',
        availableLanguage: ['English'],
      },
      sameAs: [
        settings.socialLinks.facebook,
        settings.socialLinks.youtube,
        settings.socialLinks.twitter,
        settings.socialLinks.linkedin,
        settings.socialLinks.instagram,
      ].filter(Boolean),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'UbaidBlogs',
      url: 'https://ubaidblogs.site',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://ubaidblogs.site/search?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return (
    <html lang="en" className="dark">
      <head>
        {/* Google Tag Manager (GTM-58XLTZ3N) */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-58XLTZ3N"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <link rel="alternate" type="application/rss+xml" title="UbaidBlogs RSS Feed" href="/feed.xml" />
        {globalSchemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className="bg-[#07090D] text-[#F5F7FA] min-h-screen flex flex-col antialiased overflow-x-hidden selection:bg-[#FFD21F]/30 selection:text-[#FFD21F]">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-58XLTZ3N"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <AdsterraProvider config={adsterraConfig}>
          <AdsterraGlobalScripts />
          <Header />
          <div className="flex-1 w-full overflow-x-hidden">
            {children}
          </div>
          <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-4">
            <ResponsiveAdBanner />
          </div>
          <Footer />
          <ScrollToTop />
        </AdsterraProvider>
      </body>
    </html>
  );
}
