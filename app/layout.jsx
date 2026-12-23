
import './globals.css';
import { Manrope } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SectionNavigation from '../components/SectionNavigation';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata = {
  title: 'Law SEO Service — SEO for Lawyers',
  description: 'SEO strategies designed to help law firms attract more qualified clients.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={manrope.variable}>
        <SectionNavigation />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}


