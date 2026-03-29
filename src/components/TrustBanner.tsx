import { Shield, Zap, Clock, Headphones } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";

const TrustBanner = () => {
  const { t } = useLocale();

  const features = [
    { icon: Zap, title: t("trust.instant"), desc: t("trust.instant_desc") },
    { icon: Shield, title: t("trust.secure"), desc: t("trust.secure_desc") },
    { icon: Clock, title: t("trust.available"), desc: t("trust.available_desc") },
    { icon: Headphones, title: t("trust.support"), desc: t("trust.support_desc") },
  ];

  return (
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
};

export default TrustBanner;
