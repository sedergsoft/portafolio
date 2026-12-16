import { useEffect, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLang } from "@/hooks/use-lang";
import faqData from "@/data/faq.json";
import type { Lang } from "@/lib/i18n";

const FAQ = faqData as Record<Lang, [string, string][]>;

export default function Faq() {
  const lang = useLang();
  const [, setTick] = useState(0);

  useEffect(() => {
    const bump = () => setTick((n) => n + 1);
    window.addEventListener("sederg:currency", bump);
    return () => window.removeEventListener("sederg:currency", bump);
  }, []);

  const raw = FAQ[lang] ?? FAQ.es;
  const cur = (globalThis as any).window?.SEDERG_CURRENCY;
  const items = (lang === "ru" && cur?.replacePricesInText)
    ? raw.map(([q, a]) => [q, cur.replacePricesInText(a, "ru")] as [string, string])
    : raw;

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="faq-0"
      className="mx-auto grid w-full max-w-3xl gap-3"
    >
      {items.map(([question, answer], index) => (
        <AccordionItem key={question} value={`faq-${index}`}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent>
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              {answer}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
