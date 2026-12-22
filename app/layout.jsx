import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Law SEO Service — SEO for Lawyers',
  description: 'SEO strategies designed to help law firms attract more qualified clients.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
