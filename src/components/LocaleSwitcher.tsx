import { useLocale } from "@/contexts/LocaleContext";
import { Globe, DollarSign } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LocaleSwitcher = () => {
  const { language, currency, setLanguage, setCurrency } = useLocale();

  return (
    <div className="flex items-center gap-1.5">
      <Select value={language} onValueChange={(v) => setLanguage(v as "en" | "ar")}>
        <SelectTrigger className="h-7 w-[70px] text-xs bg-muted border-border">
          <Globe className="h-3 w-3 mr-1 shrink-0" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">EN</SelectItem>
          <SelectItem value="ar">AR</SelectItem>
        </SelectContent>
      </Select>

      <Select value={currency} onValueChange={(v) => setCurrency(v as "DZD" | "USD" | "EUR")}>
        <SelectTrigger className="h-7 w-[75px] text-xs bg-muted border-border">
          <DollarSign className="h-3 w-3 mr-1 shrink-0" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="USD">USD $</SelectItem>
          <SelectItem value="EUR">EUR €</SelectItem>
          <SelectItem value="DZD">DZD د.ج</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default LocaleSwitcher;
