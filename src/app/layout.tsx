import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://tk9157-portfolio.vercel.app'),
  title: 'RJ Roshan Dev | TK9157',
  description:
    'Ethical Hacker, CTF Player, Full-Stack & IoT Builder, and Multi-Cam Event Streamer in Thiruvananthapuram, Kerala. Plus One CS at GMHSS Thycaud · Little KITEs — State Level.',
  keywords: [
    'RJ Roshan Dev',
    'TK9157',
    'GMHSS Thycaud',
    'Little KITEs',
    'Cybersecurity',
    'Ethical Hacker',
    'CTF',
    'Next.js Portfolio',
    'IoT',
    'Thiruvananthapuram',
  ],
  authors: [{ name: 'RJ Roshan Dev', url: 'https://github.com/TK9157' }],
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: 'RJ Roshan Dev | TK9157',
    description:
      'Ethical Hacker | CTF Player | Full-Stack & IoT Builder | Multi-Cam Event Streamer',
    url: 'https://tk9157-portfolio.vercel.app',
    siteName: 'RJ Roshan Dev | TK9157',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'RJ Roshan Dev | TK9157 — Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RJ Roshan Dev | TK9157',
    description:
      'Ethical Hacker | CTF Player | Full-Stack & IoT Builder | Multi-Cam Event Streamer',
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen overflow-x-hidden bg-obsidian font-sans text-zinc-200 antialiased selection:bg-neon selection:text-obsidian">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-neon/[0.06] blur-[110px]" />
          <div className="absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-400/[0.05] blur-[120px]" />
          <div className="bg-cyber-grid absolute inset-0 opacity-[0.22]" />
        </div>
        {children}
      </body>
    </html>
  );
}
