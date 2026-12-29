import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sanad Arc — سند آرك | One BIM program for every discipline',
  description:
    'Sanad Arc: a global, AI-supported BIM program uniting architecture, structure, civil, infrastructure, electrical, mechanical and plumbing in one project model.',
  icons: { icon: '/sanad-arc-site/logo.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
