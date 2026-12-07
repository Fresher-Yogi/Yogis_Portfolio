import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import MotionProvider from '@/components/providers/MotionProvider';
import Navbar from '@/components/layout/Navbar';
import CustomCursor from '@/components/ui/CustomCursor';
import StructuredData from '@/components/seo/StructuredData';
import { PROFILE_DATA } from '@/data/projects';
import { SITE_URL } from '@/lib/site';
import '@/styles/globals.scss';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Yogi Bisht — Frontend Developer',
    template: '%s | Yogi Bisht',
  },
  description: PROFILE_DATA.hero.subheadline,
  applicationName: 'Yogi Bisht Portfolio',
  authors: [{ name: PROFILE_DATA.fullName, url: SITE_URL }],
  creator: PROFILE_DATA.brandName,
  keywords: [
    'Programmer',
    'React.js Developer',
    'Frontend Developer',
    'TypeScript',
    'Next.js',
    'Nainital',
    'India',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: `${PROFILE_DATA.brandName} — ${PROFILE_DATA.title}`,
    title: 'Yogi Bisht — Frontend Developer',
    description: PROFILE_DATA.hero.subheadline,
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yogi Bisht — Frontend Developer',
    description: PROFILE_DATA.hero.subheadline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <MotionProvider>
            <Navbar />
            <CustomCursor />
            {children}
          </MotionProvider>
        </SmoothScrollProvider>
        <StructuredData />
      </body>
    </html>
  );
}
