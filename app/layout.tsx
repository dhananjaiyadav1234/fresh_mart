import type { Metadata } from 'next';
import { Fraunces, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'FreshMart — Farm Fresh, Delivered Fresh',
    template: '%s | FreshMart',
  },
  description:
    'FreshMart delivers fresh fruits, vegetables, dairy, and groceries straight from 200+ partner farms to your doorstep. Free delivery on orders above ₹499.',
  keywords: ['fresh groceries', 'online supermarket', 'farm fresh', 'organic vegetables', 'grocery delivery India'],
  authors: [{ name: 'FreshMart' }],
  creator: 'FreshMart India',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://freshmart.in',
    siteName: 'FreshMart',
    title: 'FreshMart — Farm Fresh, Delivered Fresh',
    description: 'Fresh fruits, vegetables, dairy and more — delivered from local farms to your home.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FreshMart — Farm Fresh, Delivered Fresh',
    description: 'Fresh groceries delivered from 200+ partner farms across India.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
