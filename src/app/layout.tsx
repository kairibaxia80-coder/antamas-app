import type { Metadata } from 'next';
import { Noto_Serif, Manrope } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import WhatsAppFab from '@/components/shared/whatsapp-fab';

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Antamas.id - The Digital Private Vault',
    template: '%s | Antamas.id',
  },
  description:
    'Experience the zenith of precious metals trading. Antamas.id offers curated access to investment-grade gold, silver, and diamonds through a bespoke digital concierge.',
  keywords: [
    'gold',
    'antam',
    'silver',
    'diamond',
    'investment',
    'precious metals',
    'emas',
    'perak',
    'berlian',
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Antamas.id',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${manrope.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-[72px]">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
