import { Search, ShoppingCart, User, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/logo.jpg";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      {/* Top bar */}
      <div className="border-b border-border">
        <div className="container flex h-8 items-center justify-between text-xs text-muted-foreground">
          <div className="flex gap-4">
            <span>🔥 Summer Sale — Up to 90% off!</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">Help</a>
            <a href="#" className="hover:text-foreground transition-colors">Sell on DivaLoot</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container flex h-16 items-center gap-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="DivaLoot Shop" className="h-10 w-10 rounded-lg object-cover" />
          <span className="font-display text-lg font-bold tracking-wider text-primary neon-glow hidden sm:inline">
            DIVALOOT
          </span>
        </a>

        {/* Search */}
        <div className="flex-1 max-w-2xl relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search games, software, gift cards..."
            className="pl-10 bg-muted border-border focus:border-primary"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
              0
            </span>
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
          <Button className="hidden md:flex bg-primary text-primary-foreground hover:bg-primary/80 font-display text-xs tracking-wider">
            Sign In
          </Button>
        </div>
      </div>

      {/* Categories bar */}
      <div className="border-t border-border bg-muted/30">
        <div className="container flex items-center gap-1 h-10 overflow-x-auto text-sm">
          {["Gaming", "Software", "Gift Cards", "Subscriptions", "In-Game Items", "E-Learning", "Deals"].map((cat) => (
            <a
              key={cat}
              href="#"
              className="px-3 py-1.5 rounded-md whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {cat}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
