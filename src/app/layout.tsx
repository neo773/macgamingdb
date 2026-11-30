import type { Metadata, Viewport } from 'next';
import { TRPCProvider } from '@/modules/trpc/components/TRPCProvider';
import { Toaster } from 'macgamingdb-ui/feedback/Toaster';
import Script from 'next/script';
import { BackgroundGradient } from '@/modules/layout/components/BackgroundGradient';
import { CrossOverSaleBanner } from '@/modules/promotion/components/CrossOverSaleBanner';
import { CrossOverSalePopup } from '@/modules/promotion/components/CrossOverSalePopup';
import './tailwind.css';

export const metadata: Metadata = {
  title: 'MacGamingDB | Apple Silicon Mac Games – Compatibility & Benchmarks',
  description:
    'Mac compatible games list with Apple Silicon benchmarks for M1–M4. Check FPS via Rosetta, CrossOver, Parallels & GPTK.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
  itunes: {
    appId: '6777818274',
    appArgument: 'https://macgamingdb.app',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <link
        rel="preload"
        href="/fonts/geist-latin.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <meta
        name="google-site-verification"
        content="ZHuErRXhH2hBeyHfh9ieBXRVc6W19dktrLaCK-_dmDc"
      />
      <meta name="google-adsense-account" content="ca-pub-4009451848051361" />
      <body className="font-sans dark">
        <BackgroundGradient />
        <CrossOverSaleBanner />
        <TRPCProvider>{children}</TRPCProvider>
        <CrossOverSalePopup />
        <Toaster />
      </body>
      {/* <!-- Cloudflare Web Analytics --> */}
      <Script
        defer
        src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon='{"token": "063dd3764d5a4005a9d6807bd95fc60b"}'
      />
      {/* <!-- End Cloudflare Web Analytics --> */}
      {/* <!-- Umami Web Analytics --> */}
      <Script
        defer
        src="https://dlso-ap96.macgamingdb.app/app.js"
        data-website-id="b4003a2d-153d-492c-bf43-0150ba704213"
      />
      {/* <!-- End Umami Web Analytics --> */}
    </html>
  );
};

export default RootLayout;
