import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nathan Catapang | Creative Developer',
  description:
    'Persona 3 Reload–inspired interactive portfolio of Nathan Catapang, Creative Developer in the Philippines.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;0,800;0,900;1,700;1,800;1,900&family=JetBrains+Mono:wght@400;500;700&family=Montserrat:ital,wght@0,700;0,800;0,900;1,700;1,800;1,900&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-[#020B24] text-white antialiased">{children}</body>
    </html>
  );
}
