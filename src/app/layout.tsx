import type { Metadata } from 'next';
import '../globals.css';

const hathorIconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="bg" x1="12" y1="10" x2="52" y2="56" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1f1030" />
      <stop offset="1" stop-color="#0b0612" />
    </linearGradient>
    <linearGradient id="stroke" x1="18" y1="16" x2="46" y2="48" gradientUnits="userSpaceOnUse">
      <stop stop-color="#e9d5ff" />
      <stop offset="0.5" stop-color="#c084fc" />
      <stop offset="1" stop-color="#7e22ce" />
    </linearGradient>
  </defs>
  <circle cx="32" cy="32" r="30" fill="url(#bg)" stroke="url(#stroke)" stroke-width="2" />
  <path d="M14 35C16.5 24 23.5 18 32 18C40.5 18 47.5 24 50 35" stroke="url(#stroke)" stroke-width="3.2" stroke-linecap="round" />
  <circle cx="32" cy="28" r="5.5" fill="#f5d0fe" />
  <path d="M19 40C23 44 27.2 46 32 46C36.8 46 41 44 45 40" stroke="#c084fc" stroke-width="2.5" stroke-linecap="round" />
  <path d="M25 48H39" stroke="#f5d0fe" stroke-width="2.2" stroke-linecap="round" />
  <path d="M22 20C24.5 16.5 28 14.5 32 14.5C36 14.5 39.5 16.5 42 20" stroke="#e9d5ff" stroke-width="2.2" stroke-linecap="round" />
</svg>`;

const hathorIconDataUri = `data:image/svg+xml,${encodeURIComponent(hathorIconSvg)}`;

export const metadata: Metadata = {
  title: 'Hathor - Entra-ID Certificate Management',
  description: 'Modern certificate management dashboard for Entra-ID applications',
  icons: {
    icon: hathorIconDataUri,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
