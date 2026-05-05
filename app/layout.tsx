import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'OCR Label Scanner POC',
  description: 'Mobile-first OCR proof of concept for carton labels using Gemini 2.5 Flash Lite.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
