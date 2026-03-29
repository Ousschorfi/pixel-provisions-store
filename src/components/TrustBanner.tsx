import { Shield, Zap, Clock, Headphones } from "lucide-react";

const features = [
  { icon: Zap, title: "Instant Delivery", desc: "Get your keys within seconds" },
  { icon: Shield, title: "100% Secure", desc: "Verified sellers & buyer protection" },
  { icon: Clock, title: "24/7 Available", desc: "Shop anytime, anywhere" },
  { icon: Headphones, title: "Live Support", desc: "Expert help when you need it" },
];

const TrustBanner = () => (
  <section className="py-12 border-y border-border bg-muted/30">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {features.map((f) => (
          <div key={f.title} className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <f.icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{f.title}</p>
              <p className="text-xs text-muted-foreground">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBanner;
