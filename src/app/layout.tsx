import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AcademyProvider } from '@/components/providers/AcademyProvider';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'Qaloon Academy — Master Riwayat Qaloon \'an Nafi\' al-Madani',
  description:
    'Interactive course, biographies of Imam Nafi\' & Imam Qaloon, Tariq al-Shatibiyyah recitation guide with inline [brackets] & footnotes, Tahrirat Simulator, 114-Surah Farsh Explorer, and Qaloon Matn.',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Qaloon Academy',
  },
};

export const viewport: Viewport = {
  themeColor: '#1b5e4a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className="antialiased">
        <AcademyProvider>
          <AppShell>{children}</AppShell>
        </AcademyProvider>
      </body>
    </html>
  );
}
