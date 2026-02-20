import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoriesGrid from "@/components/CategoriesGrid";
import FlashSales from "@/components/FlashSales";
import ShopTheLook from "@/components/ShopTheLook";
import Sustainability from "@/components/Sustainability";
import TrendingNow from "@/components/TrendingNow";
import JournalBlog from "@/components/JournalBlog";
import BrandSpotlight from "@/components/BrandSpotlight";
import CustomerReviews from "@/components/CustomerReviews";
import CuratedCollections from "@/components/CuratedCollections";
import BestSellers from "@/components/BestSellers";
import NewsletterSubscription from "@/components/NewsletterSubscription";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-background-light text-[#111817] antialiased">
      <Header />
      <Hero />
      <CategoriesGrid />
      <FlashSales />
      <ShopTheLook />
      <Sustainability />
      <TrendingNow />
      <JournalBlog />
      <BrandSpotlight />
      <CustomerReviews />
      <CuratedCollections />
      <BestSellers />
      <NewsletterSubscription />
      <Footer />
    </div>
  );
}
