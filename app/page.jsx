import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import TestimonialsSection from '@/components/TestimonialsSection';

export const metadata = {
  title: 'Ahmad Autocenter | Genuine Bike Spare Parts at Best Prices in India',
  description:
    'Ahmad Autocenter - Your trusted source for genuine motorcycle spare parts in India. Engine parts, brake systems, chains, batteries, and more. Retail and wholesale available. Fast delivery guaranteed.',
  keywords:
    'bike spare parts, motorcycle parts, engine parts, brake pads, chains, batteries, India, retail, wholesale',
  openGraph: {
    title: 'Ahmad Autocenter | Genuine Bike Spare Parts',
    description: 'Premium motorcycle spare parts at best prices. Retail & wholesale.',
    type: 'website',
    url: 'https://ahmadautocenter.com',
    images: [
      {
        url: 'https://via.placeholder.com/1200x630?text=Ahmad+Autocenter',
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <CategoriesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
    </main>
  );
}
