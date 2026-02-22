import Head from 'next/head';

export const metadata = {
  title: 'Ahmed Autoparts | Genuine Bike Spare Parts at Best Prices',
  description:
    'Ahmed Autoparts - Your trusted source for genuine motorcycle spare parts in India. Engine parts, brake systems, chains, batteries, and more. Retail and wholesale available.',
  keywords:
    'bike spare parts, motorcycle parts, engine parts, brake pads, chains, batteries, India',
  author: 'Ahmed Autoparts',
  robots: 'index, follow',
  viewport: 'width=device-width, initial-scale=1',
  ogTitle: 'Ahmed Autoparts | Genuine Bike Spare Parts',
  ogDescription: 'Genuine motorcycle spare parts at best prices. Retail & wholesale.',
  ogImage: 'https://via.placeholder.com/1200x630?text=Ahmed+Autoparts',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  locale: 'en_IN',
};

export default function CustomHead({ title = metadata.title, description = metadata.description }) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={metadata.keywords} />
      <meta name="author" content={metadata.author} />
      <meta name="robots" content={metadata.robots} />
      <meta name="viewport" content={metadata.viewport} />
      <meta property="og:title" content={metadata.ogTitle} />
      <meta property="og:description" content={metadata.ogDescription} />
      <meta property="og:image" content={metadata.ogImage} />
      <meta property="og:type" content={metadata.ogType} />
      <meta name="twitter:card" content={metadata.twitterCard} />
      <meta property="og:locale" content={metadata.locale} />
      <link rel="canonical" href="https://ahmedautoparts.com" />
    </Head>
  );
}
