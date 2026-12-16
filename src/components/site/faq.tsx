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
  const items = FAQ[lang] ?? FAQ.es;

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
