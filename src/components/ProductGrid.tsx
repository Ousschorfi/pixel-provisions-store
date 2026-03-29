import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

interface Product {
  id: number;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  platform?: string;
  tag?: string;
}

const products: Product[] = [
  { id: 1, name: "Elden Ring", image: "🗡️", price: 24.99, originalPrice: 59.99, discount: 58, rating: 4.9, reviews: 12340, platform: "Steam", tag: "Bestseller" },
  { id: 2, name: "Windows 11 Pro Key", image: "💻", price: 12.49, originalPrice: 199.99, discount: 94, rating: 4.7, reviews: 8920, platform: "Microsoft" },
  { id: 3, name: "PlayStation Plus 12M", image: "🎮", price: 42.99, originalPrice: 59.99, discount: 28, rating: 4.8, reviews: 5430, platform: "PSN" },
  { id: 4, name: "Spotify Premium 6M", image: "🎵", price: 29.99, originalPrice: 53.94, discount: 44, rating: 4.6, reviews: 3210, platform: "Spotify" },
  { id: 5, name: "Cyberpunk 2077", image: "🌆", price: 19.99, originalPrice: 49.99, discount: 60, rating: 4.5, reviews: 9870, platform: "Steam", tag: "Hot" },
  { id: 6, name: "Xbox Game Pass Ultimate", image: "🟢", price: 34.99, originalPrice: 44.99, discount: 22, rating: 4.8, reviews: 15230, platform: "Xbox" },
  { id: 7, name: "Adobe Creative Suite", image: "🎨", price: 49.99, originalPrice: 89.99, discount: 44, rating: 4.4, reviews: 2340, platform: "Adobe" },
  { id: 8, name: "Steam Wallet $50", image: "💰", price: 44.99, originalPrice: 50.00, discount: 10, rating: 4.9, reviews: 18900, platform: "Steam" },
  { id: 9, name: "FIFA 25 Ultimate", image: "⚽", price: 29.99, originalPrice: 69.99, discount: 57, rating: 4.3, reviews: 6540, platform: "EA", tag: "New" },
  { id: 10, name: "Norton 360 Deluxe", image: "🛡️", price: 14.99, originalPrice: 49.99, discount: 70, rating: 4.2, reviews: 4320, platform: "Norton" },
  { id: 11, name: "Netflix Gift Card $100", image: "🎬", price: 89.99, originalPrice: 100.00, discount: 10, rating: 4.8, reviews: 7650, platform: "Netflix" },
  { id: 12, name: "Hogwarts Legacy", image: "🧙", price: 22.99, originalPrice: 59.99, discount: 62, rating: 4.7, reviews: 11200, platform: "Steam" },
];

const ProductCard = ({ product }: { product: Product }) => {
  const { formatPrice } = useLocale();

  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all card-glow">
      <div className="relative h-36 bg-muted flex items-center justify-center text-5xl">
        {product.tag && (
          <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] font-display tracking-wider">
            {product.tag}
          </Badge>
        )}
        {product.discount && product.discount >= 50 && (
          <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-[10px]">
            -{product.discount}%
          </Badge>
        )}
        <span>{product.image}</span>
      </div>

      <div className="p-3">
        {product.platform && (
          <span className="text-[10px] text-accent font-display tracking-wider uppercase">{product.platform}</span>
        )}
        <h3 className="text-sm font-medium text-foreground mt-1 line-clamp-2 leading-tight">{product.name}</h3>

        <div className="flex items-center gap-1 mt-2">
          <Star className="h-3 w-3 fill-gold text-gold" />
          <span className="text-xs text-muted-foreground">{product.rating} ({product.reviews.toLocaleString()})</span>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-lg font-bold text-foreground">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through ml-1">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-primary/10 hover:text-primary">
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

const ProductGrid = () => {
  const { t } = useLocale();

  return (
    <section className="py-12">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl font-bold text-foreground">{t("products.title")}</h2>
          <Button variant="link" className="text-primary font-display text-xs tracking-wider">
            {t("products.view_all")}
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
