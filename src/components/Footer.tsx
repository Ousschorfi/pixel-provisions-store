import logo from "@/assets/logo.jpg";

const Footer = () => (
  <footer className="border-t border-border bg-card py-12">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="DivaLoot Shop" className="h-8 w-8 rounded-lg object-cover" />
            <span className="font-display text-sm font-bold text-primary tracking-wider">DIVALOOT</span>
          </div>
          <p className="text-sm text-muted-foreground">Your trusted digital marketplace for games, software, and more.</p>
        </div>
        {[
          { title: "Marketplace", links: ["Games", "Software", "Gift Cards", "Subscriptions"] },
          { title: "Support", links: ["Help Center", "Contact Us", "Refund Policy", "Report Issue"] },
          { title: "Company", links: ["About Us", "Careers", "Blog", "Press"] },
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
        <p>© 2026 DivaLoot Shop. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
