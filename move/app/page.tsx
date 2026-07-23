import Hero from '@/components/sections/Hero';
import MarqueeBanner from '@/components/ui/MarqueeBanner';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import BrandStory from '@/components/sections/BrandStory';
import Benefits from '@/components/sections/Benefits';
import Newsletter from '@/components/sections/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      {/* Promo strip immediately below the Hero */}
      <MarqueeBanner />
      <FeaturedProducts />
      <BrandStory />
      <Benefits />
      <Newsletter />
    </>
  );
}
