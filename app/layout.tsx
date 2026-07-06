import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { SITE } from '@/lib/site';
import { DeckRoot } from '@/components/deck/DeckRoot';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Earl Grey — Habla HTTP · Protocol 418', template: '%s — Earl Grey' },
  description: 'De la petición al agente. El deck de la clase Earl Grey del Protocol 418.',
  applicationName: SITE.name,
  authors: [{ name: 'Protocol 418' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: SITE.url,
    siteName: SITE.name,
    title: 'Earl Grey — Habla HTTP · Protocol 418',
    description: 'De la petición al agente. El deck de la clase Earl Grey del Protocol 418.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <DeckRoot>{children}</DeckRoot>
      </body>
    </html>
  );
}
