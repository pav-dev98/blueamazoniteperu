import type { Metadata, Viewport } from 'next';
import './globals.css';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://web.blueamazoniteperu.com/#organization',
      name: 'Blue Amazonite Peru',
      url: 'https://web.blueamazoniteperu.com/',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+56928260797',
        contactType: 'commercial enquiries',
        availableLanguage: 'en',
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://web.blueamazoniteperu.com/#website',
      name: 'Blue Amazonite Peru',
      url: 'https://web.blueamazoniteperu.com/',
      inLanguage: 'en',
      publisher: { '@id': 'https://web.blueamazoniteperu.com/#organization' },
    },
    {
      '@type': 'Product',
      '@id': 'https://web.blueamazoniteperu.com/#product',
      name: 'Natural Peruvian Amazonite — Rough / Unpolished',
      description: 'Natural Peruvian amazonite in rough, unpolished form for wholesale and commercial enquiries.',
      image: 'https://web.blueamazoniteperu.com/images/WhatsApp%20Image%202026-09-11%20at%2012.46.59.jpeg',
      material: 'Natural amazonite',
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Origin', value: 'Peru' },
        { '@type': 'PropertyValue', name: 'Condition', value: 'Rough / unpolished' },
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://web.blueamazoniteperu.com'),
  verification: {
    google: '4jVGXmqSkZVd2vYhFp15piVoF8MkbLi3gb1AzyjGbq4',
  },
  title: 'Blue Amazonite Peru | Natural Rough Amazonite',
  description: 'Blue Amazonite Peru presents natural Peruvian amazonite in rough, unpolished form for wholesale and commercial enquiries.',
  keywords: ['Peruvian Amazonite', 'Amazonite Peru', 'Rough Amazonite', 'Natural Amazonite', 'Amazonite Wholesale', 'Peruvian Amazonite Supplier'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Blue Amazonite Peru | Natural Rough Amazonite',
    description: 'Natural Peruvian amazonite in rough, unpolished form. Commercial and wholesale enquiries.',
    url: '/',
    images: [{ url: '/images/WhatsApp%20Image%202026-09-11%20at%2012.46.59.jpeg' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#f7f7f3' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
