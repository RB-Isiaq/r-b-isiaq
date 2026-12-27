import type { Metadata } from 'next';
import { Inter, Poppins, DM_Sans } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { Toaster } from 'sonner';
import Container from '@/components/Container/Container';
import Navbar from '@/components/Navbar/Navbar';
import './globals.scss';
import styles from './page.module.scss';

const inter = Inter({ subsets: ['latin'] });
const poppins = Poppins({ weight: '400', subsets: ['latin'] });
const dm_sans = DM_Sans({ subsets: ['latin'] });

const siteTitle =
  'Ridwan Bukola Isiaq — Senior Software Engineer (Frontend & AI)';
const siteDescription =
  'Senior Software Engineer with 4+ years shipping production AI, fintech and SaaS platforms — real-time AI streaming for a London Stock Exchange Group partner platform, Banking-as-a-Service wallets, and full-stack NestJS, Next.js and React Native products.';

export const metadata: Metadata = {
  metadataBase: new URL('https://r-b-isiaq.vercel.app'),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    'Senior Software Engineer',
    'Senior Frontend Engineer',
    'AI Engineer',
    'LLM integration',
    'React',
    'Next.js',
    'TypeScript',
    'NestJS',
    'React Native',
    'Fintech',
    'Remote',
  ],
  authors: [{ name: 'Ridwan Bukola Isiaq' }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    images: ['/myself-bg.png'],
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
    images: ['/myself-bg.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${poppins.className} ${dm_sans.className}`}
      >
        <main className={styles.main}>
          <Container>
            <Navbar />
            {children}
          </Container>
        </main>
        <Toaster theme="dark" richColors position="top-center" />
        <Analytics />
      </body>
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-31S01YWQKM"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-31S01YWQKM');
        `}
      </Script>
    </html>
  );
}
