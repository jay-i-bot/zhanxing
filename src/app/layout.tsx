import type { Metadata } from 'next';
import { Sarabun } from 'next/font/google';
import './globals.css';

const sarabun = Sarabun({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sarabun',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: 'เพื่อนใจ',
  description: 'เพื่อนที่รับฟังคุณเสมอ',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="dark">
      <body className={`${sarabun.variable} font-thai antialiased`}>
        {children}
      </body>
    </html>
  );
}
