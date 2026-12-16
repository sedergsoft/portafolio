import { Check, ChevronDown, Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLang } from "@/hooks/use-lang";
import { LANGS, setLang, t } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const lang = useLang();
  const active = LANGS.find((item) => item.code === lang) ?? LANGS[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 px-2.5 text-foreground"
          aria-label={t("nav.langAria", lang, "Seleccionar idioma")}
        >
          <Globe className="size-4 text-secondary" aria-hidden="true" />
          <span className="text-[12px] font-bold tracking-wide">{active.short}</span>
          <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuLabel>
          {t("nav.langAria", lang, "Seleccionar idioma")}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {LANGS.map((item) => (
          <DropdownMenuCheckItem
            key={item.code}
            checked={item.code === lang}
            onSelect={() => setLang(item.code)}
            aria-current={item.code === lang ? "true" : undefined}
          >
            <span aria-hidden="true">{item.flag}</span>
            <span className="flex-1">{item.label}</span>
            {item.code === lang ? (
              <Check className="size-4 text-primary" aria-hidden="true" />
            ) : null}
          </DropdownMenuCheckItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
