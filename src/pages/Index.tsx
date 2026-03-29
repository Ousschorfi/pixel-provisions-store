import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import CategoryGrid from "@/components/CategoryGrid";
import ProductGrid from "@/components/ProductGrid";
import TrustBanner from "@/components/TrustBanner";
import Footer from "@/components/Footer";
import { useLocale } from "@/contexts/LocaleContext";

const Index = () => {
  const { dir } = useLocale();

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Navbar />
      <HeroBanner />
      <TrustBanner />
      <CategoryGrid />
      <ProductGrid />
      <Footer />
    </div>
  );
};

export default Index;
