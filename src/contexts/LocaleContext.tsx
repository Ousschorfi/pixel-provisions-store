import React, { createContext, useContext, useState, useCallback } from "react";

type Language = "en" | "ar";
type Currency = "DZD" | "USD" | "EUR";

interface LocaleContextType {
  language: Language;
  currency: Currency;
  setLanguage: (lang: Language) => void;
  setCurrency: (cur: Currency) => void;
  t: (key: string) => string;
  formatPrice: (usdPrice: number) => string;
  dir: "ltr" | "rtl";
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.summer_sale": "🔥 Summer Sale — Up to 90% off!",
    "nav.help": "Help",
    "nav.sell": "Sell on DivaLoot",
    "nav.contact": "Contact",
    "nav.search": "Search games, software, gift cards...",
    "cat.gaming": "Gaming",
    "cat.software": "Software",
    "cat.gift_cards": "Gift Cards",
    "cat.subscriptions": "Subscriptions",
    "cat.in_game": "In-Game Items",
    "cat.elearning": "E-Learning",
    "cat.deals": "Deals",
    "hero.badge": "Instant Digital Delivery",
    "hero.title1": "Your Digital",
    "hero.title2": "Marketplace",
    "hero.desc": "Game keys, software licenses, gift cards, and more — at unbeatable prices. Instant delivery, 24/7.",
    "hero.browse": "Browse Deals",
    "hero.sell": "Sell Your Products",
    "categories.title": "Browse Categories",
    "products.title": "🔥 Hot Deals",
    "products.view_all": "View All →",
    "trust.instant": "Instant Delivery",
    "trust.instant_desc": "Get your keys within seconds",
    "trust.secure": "100% Secure",
    "trust.secure_desc": "Verified sellers & buyer protection",
    "trust.available": "24/7 Available",
    "trust.available_desc": "Shop anytime, anywhere",
    "trust.support": "Live Support",
    "trust.support_desc": "Expert help when you need it",
    "footer.desc": "Your trusted digital marketplace for games, software, and more.",
    "footer.marketplace": "Marketplace",
    "footer.support": "Support",
    "footer.company": "Company",
    "footer.games": "Games",
    "footer.software": "Software",
    "footer.gift_cards": "Gift Cards",
    "footer.subscriptions": "Subscriptions",
    "footer.help_center": "Help Center",
    "footer.contact_us": "Contact Us",
    "footer.refund": "Refund Policy",
    "footer.report": "Report Issue",
    "footer.about": "About Us",
    "footer.careers": "Careers",
    "footer.blog": "Blog",
    "footer.press": "Press",
    "footer.rights": "© 2026 DivaLoot Shop. All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
    "footer.cookies": "Cookie Policy",
    "cat_grid.games": "Games",
    "cat_grid.software": "Software",
    "cat_grid.gift_cards": "Gift Cards",
    "cat_grid.subscriptions": "Subscriptions",
    "cat_grid.in_game": "In-Game Items",
    "cat_grid.elearning": "E-Learning",
    "cat_grid.entertainment": "Entertainment",
    "cat_grid.audio": "Audio",
  },
  ar: {
    "nav.summer_sale": "🔥 تخفيضات الصيف — خصم يصل إلى 90%!",
    "nav.help": "مساعدة",
    "nav.sell": "بِع على ديفالوت",
    "nav.contact": "اتصل بنا",
    "nav.search": "ابحث عن ألعاب، برامج، بطاقات هدايا...",
    "cat.gaming": "ألعاب",
    "cat.software": "برامج",
    "cat.gift_cards": "بطاقات هدايا",
    "cat.subscriptions": "اشتراكات",
    "cat.in_game": "عناصر اللعبة",
    "cat.elearning": "تعلم إلكتروني",
    "cat.deals": "عروض",
    "hero.badge": "توصيل رقمي فوري",
    "hero.title1": "سوقك",
    "hero.title2": "الرقمي",
    "hero.desc": "مفاتيح الألعاب، تراخيص البرامج، بطاقات الهدايا والمزيد — بأسعار لا تُقاوم. توصيل فوري، على مدار الساعة.",
    "hero.browse": "تصفح العروض",
    "hero.sell": "بِع منتجاتك",
    "categories.title": "تصفح الفئات",
    "products.title": "🔥 عروض حارة",
    "products.view_all": "عرض الكل ←",
    "trust.instant": "توصيل فوري",
    "trust.instant_desc": "احصل على مفاتيحك في ثوانٍ",
    "trust.secure": "آمن 100%",
    "trust.secure_desc": "بائعون موثوقون وحماية المشتري",
    "trust.available": "متاح 24/7",
    "trust.available_desc": "تسوق في أي وقت وأي مكان",
    "trust.support": "دعم مباشر",
    "trust.support_desc": "مساعدة متخصصة عند الحاجة",
    "footer.desc": "سوقك الرقمي الموثوق للألعاب والبرامج والمزيد.",
    "footer.marketplace": "السوق",
    "footer.support": "الدعم",
    "footer.company": "الشركة",
    "footer.games": "ألعاب",
    "footer.software": "برامج",
    "footer.gift_cards": "بطاقات هدايا",
    "footer.subscriptions": "اشتراكات",
    "footer.help_center": "مركز المساعدة",
    "footer.contact_us": "اتصل بنا",
    "footer.refund": "سياسة الاسترداد",
    "footer.report": "الإبلاغ عن مشكلة",
    "footer.about": "من نحن",
    "footer.careers": "وظائف",
    "footer.blog": "المدونة",
    "footer.press": "الصحافة",
    "footer.rights": "© 2026 ديفالوت شوب. جميع الحقوق محفوظة.",
    "footer.privacy": "سياسة الخصوصية",
    "footer.terms": "شروط الخدمة",
    "footer.cookies": "سياسة ملفات تعريف الارتباط",
    "cat_grid.games": "ألعاب",
    "cat_grid.software": "برامج",
    "cat_grid.gift_cards": "بطاقات هدايا",
    "cat_grid.subscriptions": "اشتراكات",
    "cat_grid.in_game": "عناصر اللعبة",
    "cat_grid.elearning": "تعلم إلكتروني",
    "cat_grid.entertainment": "ترفيه",
    "cat_grid.audio": "صوتيات",
  },
};

const currencyRates: Record<Currency, { rate: number; symbol: string; position: "before" | "after" }> = {
  USD: { rate: 1, symbol: "$", position: "before" },
  EUR: { rate: 0.92, symbol: "€", position: "before" },
  DZD: { rate: 134.5, symbol: "د.ج", position: "after" },
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");
  const [currency, setCurrency] = useState<Currency>("USD");

  const t = useCallback(
    (key: string) => translations[language][key] || key,
    [language]
  );

  const formatPrice = useCallback(
    (usdPrice: number) => {
      const { rate, symbol, position } = currencyRates[currency];
      const converted = (usdPrice * rate).toFixed(2);
      return position === "before" ? `${symbol}${converted}` : `${converted} ${symbol}`;
    },
    [currency]
  );

  const dir = language === "ar" ? "rtl" : "ltr";

  return (
    <LocaleContext.Provider value={{ language, currency, setLanguage, setCurrency, t, formatPrice, dir }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
};
