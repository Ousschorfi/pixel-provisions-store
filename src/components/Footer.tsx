import logo from "@/assets/logo.jpg";
import { useLocale } from "@/contexts/LocaleContext";

const Footer = () => {
  const { t } = useLocale();

  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="DivaLoot Shop" className="h-8 w-8 rounded-lg object-cover" />
              <span className="font-display text-sm font-bold text-primary tracking-wider">DIVALOOT</span>
            </div>
            <p className="text-sm text-muted-foreground">{t("footer.desc")}</p>
          </div>
          {[
            { title: t("footer.marketplace"), links: [t("footer.games"), t("footer.software"), t("footer.gift_cards"), t("footer.subscriptions")] },
            { title: t("footer.support"), links: [t("footer.help_center"), t("footer.contact_us"), t("footer.refund"), t("footer.report")] },
            { title: t("footer.company"), links: [t("footer.about"), t("footer.careers"), t("footer.blog"), t("footer.press")] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-xs tracking-wider uppercase text-foreground mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>{t("footer.rights")}</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">{t("footer.privacy")}</a>
            <a href="#" className="hover:text-primary transition-colors">{t("footer.terms")}</a>
            <a href="#" className="hover:text-primary transition-colors">{t("footer.cookies")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
