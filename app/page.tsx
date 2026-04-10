import HeroSection from '@/components/home/HeroSection';
import TopRestaurants from '@/components/home/TopRestaurants';
import DealsOffers from '@/components/home/DealsOffers';
import Categories from '@/components/home/Categories';
import RestaurantSections from '@/components/home/RestaurantSections';
import AppPromotion from '@/components/home/AppPromotion';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TopRestaurants />
      <DealsOffers />
      <Categories />
      <RestaurantSections />
      <AppPromotion />
      <Footer />
    </main>
  );
}
