import { Gamepad2, Monitor, Gift, CreditCard, Swords, GraduationCap, Headphones, Film } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

const CategoryGrid = () => {
  const { t } = useLocale();

  const categories = [
    { name: t("cat_grid.games"), icon: Gamepad2, count: "12,400+" },
    { name: t("cat_grid.software"), icon: Monitor, count: "3,200+" },
    { name: t("cat_grid.gift_cards"), icon: Gift, count: "1,800+" },
    { name: t("cat_grid.subscriptions"), icon: CreditCard, count: "950+" },
    { name: t("cat_grid.in_game"), icon: Swords, count: "8,600+" },
    { name: t("cat_grid.elearning"), icon: GraduationCap, count: "2,100+" },
    { name: t("cat_grid.entertainment"), icon: Film, count: "1,500+" },
    { name: t("cat_grid.audio"), icon: Headphones, count: "600+" },
  ];

  return (
    <section className="py-12">
      <div className="container">
        <h2 className="font-display text-2xl font-bold mb-8 text-foreground">{t("categories.title")}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((cat) => (
            <a key={cat.name} href="#" className="group flex flex-col items-center gap-3 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-all card-glow">
              <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <cat.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground">{cat.name}</p>
                <p className="text-xs text-muted-foreground">{cat.count}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
