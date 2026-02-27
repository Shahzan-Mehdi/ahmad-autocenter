import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AuthProvider } from '@/context/AuthContext';
import '@/styles/globals.css';

export const metadata = {
  title: 'Ahmad Autocenter | Genuine Bike Spare Parts at Best Prices in India',
  description:
    'Ahmad Autocenter - Your trusted source for genuine motorcycle spare parts in India. Engine parts, brake systems, chains, batteries, and more. Retail and wholesale available. Fast delivery guaranteed.',
  keywords:
    'bike spare parts, motorcycle parts, engine parts, brake pads, chains, batteries, India, retail, wholesale',
  creator: 'Ahmad Autocenter',
  metadataBase: new URL('https://ahmedautocenter.com'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://ahmedautocenter.com',
    title: 'Ahmad Autocenter | Genuine Bike Spare Parts',
    description: 'Premium motorcycle spare parts at best prices. Retail & wholesale.',
    images: [
      {
        url: 'https://via.placeholder.com/1200x630?text=Ahmad+Autocenter',
        width: 1200,
        height: 630,
        alt: 'Ahmad Autocenter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmad Autocenter',
    description: 'Genuine bike spare parts at best prices',
    images: ['https://via.placeholder.com/1200x630?text=Ahmad+Autocenter'],
  },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://ahmedautoparts.com" />
        <meta name="theme-color" content="#DC2626" />
        <link rel="icon" href="/images/logos/ahmad-autocenter-logo.png" />
        
        {/* Structured Data for Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Ahmed Autoparts',
              image: 'https://via.placeholder.com/1200x630?text=Ahmed+Autoparts',
              description: 'Genuine motorcycle spare parts retail and wholesale',
              url: 'https://ahmedautoparts.com',
              telephone: '+919876543210',
              email: 'info@ahmedautocenter.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '123 Main Street',
                addressLocality: 'Delhi',
                addressRegion: 'DL',
                postalCode: '110001',
                addressCountry: 'IN',
              },
              sameAs: [
                'https://facebook.com/ahmedautoparts',
                'https://instagram.com/ahmedautoparts',
                'https://wa.me/919876543210',
              ],
              priceRange: '₹100-₹50000',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.8',
                ratingCount: '2500',
              },
            }),
          }}
        />
      </head>
      <body className="bg-light">
        <AuthProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
