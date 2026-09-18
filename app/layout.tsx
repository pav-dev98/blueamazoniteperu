import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://blueamazoniteperu.com'),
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
      </head>
      <body>{children}</body>
    </html>
  );
}
