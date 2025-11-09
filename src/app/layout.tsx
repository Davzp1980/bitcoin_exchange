import type { Metadata } from 'next';

import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Bitcoin',
  description: 'Bitcoin exchange',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="p-[50px]">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
