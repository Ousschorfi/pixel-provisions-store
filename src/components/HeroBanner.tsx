import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary/40 via-background to-primary/10 py-16 md:py-24">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="h-5 w-5 text-gold fill-gold" />
            <span className="text-gold font-display text-xs tracking-widest uppercase">Instant Digital Delivery</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            <span className="text-foreground">Your Digital</span>
            <br />
            <span className="text-primary neon-glow">Marketplace</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-8 max-w-lg">
            Game keys, software licenses, gift cards, and more — at unbeatable prices. 
            Instant delivery, 24/7.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/80 font-display text-sm tracking-wider gap-2">
              Browse Deals <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-muted font-display text-sm tracking-wider">
              Sell Your Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
